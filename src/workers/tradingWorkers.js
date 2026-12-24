// Trading & Investment Background Workers for Mainstreet Capital Exchange
const { getLivePrices } = require('../services/livePriceService');

let copyTradingTimer = null;
let tpSlTimer = null;

/**
 * Evaluates a ring-fenced copy subscription stop-loss guardrail and auto-settles if breached.
 * Returns true if the subscription was auto-stopped and settled.
 */
function evaluateCopyStopLoss(db, sub, currentProfit) {
  if (!sub || sub.status !== 'active') return false;
  const slPct = Number(sub.stop_loss_pct);
  if (!Number.isFinite(slPct) || slPct <= 0) return false;

  const alloc = Number(sub.allocated_amount || 0);
  const profit = Number(currentProfit || 0);
  const maxDrawdown = -(alloc * (slPct / 100));
  if (profit > maxDrawdown) return false;

  const settle = db.transaction(() => {
    const subRes = db.prepare("UPDATE copy_subscriptions SET status = 'stopped', stopped_at = CURRENT_TIMESTAMP WHERE id = ? AND status = 'active'").run(sub.id);
    if (subRes.changes === 0) return false;

    const returnAmount = Math.max(0, +(alloc + profit).toFixed(2));
    db.prepare('UPDATE users SET balance = balance + ?, equity = equity + ? WHERE id = ?').run(returnAmount, returnAmount, sub.user_id);

    const usdUpd = db.prepare("UPDATE user_crypto_balances SET balance = (SELECT balance FROM users WHERE id = ?), updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND asset_symbol = 'USD'").run(sub.user_id, sub.user_id);
    if (usdUpd.changes === 0) {
      db.prepare("INSERT INTO user_crypto_balances (user_id, asset_symbol, asset_name, asset_type, balance, icon, rate_usd, updated_at) VALUES (?, 'USD', 'US Dollar', 'fiat', (SELECT balance FROM users WHERE id = ?), '', 1.0, CURRENT_TIMESTAMP)").run(sub.user_id, sub.user_id);
    }

    db.prepare(`
      INSERT INTO transactions (user_id, type, amount, currency, method, status, reference, description)
      VALUES (?, 'copy_settle', ?, 'USD', 'Internal', 'completed', ?, ?)
    `).run(
      sub.user_id,
      returnAmount,
      'CPY-SL-' + Date.now(),
      `Auto Stop-Loss (-${slPct}%) triggered: Capital ($${alloc.toFixed(2)}) + P&L ($${profit.toFixed(2)}) settled`
    );

    try {
      db.prepare('INSERT INTO notifications (user_id, title, message, type, is_read, created_at) VALUES (?, ?, ?, ?, 0, CURRENT_TIMESTAMP)')
        .run(
          sub.user_id,
          'Copy Stop-Loss Triggered',
          `Copy subscription #${sub.id} hit your -${slPct}% drawdown guardrail and auto-settled $${returnAmount.toFixed(2)} USD back to your brokerage cash balance.`,
          'trade'
        );
    } catch (ne) {}

    return true;
  });

  return settle();
}

/**
 * Accrues realistic micro-returns (+0.02% to +0.08%) on active copy trading allocations
 */
function initCopyTradingWorker(db, intervalMs = 45000) {
  if (copyTradingTimer) clearInterval(copyTradingTimer);

  copyTradingTimer = setInterval(() => {
    try {
      const activeSubs = db.prepare("SELECT * FROM copy_subscriptions WHERE status = 'active'").all();
      if (activeSubs && activeSubs.length > 0) {
        const updateStmt = db.prepare('UPDATE copy_subscriptions SET current_profit = current_profit + ? WHERE id = ?');
        activeSubs.forEach(sub => {
          if (evaluateCopyStopLoss(db, sub, Number(sub.current_profit || 0))) {
            return;
          }
          const microRate = (Math.random() * 0.0006 + 0.0002);
          const profitGain = +(sub.allocated_amount * microRate).toFixed(2);
          updateStmt.run(profitGain, sub.id);
        });
      }
    } catch (err) {
      console.error('[WORKER ERROR: CopyTrading]:', err.message);
    }
  }, intervalMs);
}

/**
 * Continuously evaluates open trades against live market feeds to execute Take-Profit (TP)
 * and Stop-Loss (SL) auto-liquidations and settlements
 */
function initLiquidationWorker(db, intervalMs = 2500) {
  if (tpSlTimer) clearInterval(tpSlTimer);

  tpSlTimer = setInterval(() => {
    try {
      const openTrades = db.prepare("SELECT * FROM trades WHERE status = 'OPEN'").all();
      if (!openTrades || openTrades.length === 0) return;

      const prices = getLivePrices();

      openTrades.forEach(trade => {
        if (!trade || !trade.symbol) return;
        const sym = (trade.symbol || '').toUpperCase().trim();
        const cleanSym = sym.replace('/USDT', '').replace('/USD', '').trim();
        let currentPrice = trade.current_price;
        if (prices[sym] && prices[sym].price) currentPrice = prices[sym].price;
        else if (prices[cleanSym] && prices[cleanSym].price) currentPrice = prices[cleanSym].price;

        // Update current price in DB
        db.prepare('UPDATE trades SET current_price = ? WHERE id = ?').run(currentPrice, trade.id);

        let shouldClose = false;
        let closeReason = '';

        if (trade.type === 'BUY') {
          if (trade.take_profit && currentPrice >= trade.take_profit) {
            shouldClose = true;
            closeReason = 'TAKE_PROFIT_TRIGGER';
          } else if (trade.stop_loss && currentPrice <= trade.stop_loss) {
            shouldClose = true;
            closeReason = 'STOP_LOSS_TRIGGER';
          }
        } else if (trade.type === 'SELL') {
          if (trade.take_profit && currentPrice <= trade.take_profit) {
            shouldClose = true;
            closeReason = 'TAKE_PROFIT_TRIGGER';
          } else if (trade.stop_loss && currentPrice >= trade.stop_loss) {
            shouldClose = true;
            closeReason = 'STOP_LOSS_TRIGGER';
          }
        }

        if (shouldClose) {
          const diff = trade.type === 'BUY' ? (currentPrice - trade.open_price) : (trade.open_price - currentPrice);
          const isForex = sym.includes('/') && !sym.includes('BTC') && !sym.includes('ETH') && !sym.includes('SOL') && !sym.includes('XAU') && !sym.includes('XAG');
          const multiplier = isForex ? 100000 : 1;
          const finalPnL = +(diff * trade.lot_size * multiplier).toFixed(2);

          // Settle Trade atomically with status='OPEN' guard
          const settleRes = db.prepare(`
            UPDATE trades 
            SET status = 'CLOSED', close_price = ?, profit_loss = ?, closed_at = CURRENT_TIMESTAMP 
            WHERE id = ? AND status = 'OPEN'
          `).run(currentPrice, finalPnL, trade.id);

          if (settleRes.changes > 0) {
            // Update User Balance and Equity
            const u = db.prepare('SELECT balance, equity FROM users WHERE id = ?').get(trade.user_id);
            if (u) {
              const newBal = u.balance + finalPnL;
              const newEq = (u.equity || u.balance) + finalPnL;
              db.prepare('UPDATE users SET balance = ?, equity = ? WHERE id = ?').run(newBal, newEq, trade.user_id);
              db.prepare("UPDATE user_crypto_balances SET balance = MAX(0, balance + ?), updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND asset_symbol = 'USD'").run(finalPnL, trade.user_id);
            }

            // Insert real-time notification
            try {
              const isTp = closeReason === 'TAKE_PROFIT_TRIGGER';
              const notifTitle = isTp ? 'Take-Profit Executed' : 'Stop-Loss Triggered';
              const sign = finalPnL >= 0 ? '+$' : '-$';
              const notifMsg = `Trade #${trade.id} (${trade.symbol} ${trade.type}) auto-settled @ $${currentPrice}. Realized P&L: ${sign}${Math.abs(finalPnL).toFixed(2)} USD.`;
              db.prepare('INSERT INTO notifications (user_id, title, message, type, is_read, created_at) VALUES (?, ?, ?, ?, 0, CURRENT_TIMESTAMP)')
                .run(trade.user_id, notifTitle, notifMsg, 'trade');
            } catch (ne) {}

            console.log(`[TP/SL Engine] Auto-closed Trade #${trade.id} (${trade.symbol} ${trade.type}) @ $${currentPrice} [${closeReason}] -> P&L: $${finalPnL}`);
          }
        }
      });
    } catch (err) {
      console.error('[WORKER ERROR: TP/SL Engine]:', err.message);
    }
  }, intervalMs);
}

function startWorkers(db) {
  initCopyTradingWorker(db);
  initLiquidationWorker(db);
  console.log('[System Workers] Copy trading accrual & TP/SL liquidation engines initialized.');
}

function stopWorkers() {
  if (copyTradingTimer) clearInterval(copyTradingTimer);
  if (tpSlTimer) clearInterval(tpSlTimer);
}

module.exports = {
  startWorkers,
  stopWorkers,
  initCopyTradingWorker,
  initLiquidationWorker,
  evaluateCopyStopLoss
};
