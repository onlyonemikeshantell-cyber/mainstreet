const express = require('express');
const router = express.Router();
const db = require('../db');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const { distributeQuarterlyDividends } = require('../services/dripService');
const { STOCK_BASKETS } = require('../services/stockBasketService');
const { getLivePrices } = require('../services/livePriceService');

// Metadata for supported retirement & custodial subaccount structures
const RETIREMENT_ACCOUNT_META = {
  roth_ira: {
    label: 'Roth IRA',
    prefix: 'IRA-',
    defaultLimit: 7000.00,
    isTaxable: false,
    isUnlimited: false,
    taxForm: 'IRS Form 5498',
    taxBadge: 'Tax-Free Compounding',
    taxNotice: 'All earnings and capital gains within this custodial account qualify for 100% tax-free compounding under IRS Section 408A.'
  },
  traditional_ira: {
    label: 'Traditional IRA',
    prefix: 'IRA-',
    defaultLimit: 7000.00,
    isTaxable: false,
    isUnlimited: false,
    taxForm: 'IRS Form 5498',
    taxBadge: 'Tax-Deferred',
    taxNotice: 'Contributions may be tax-deductible and earnings compound tax-deferred until distribution under IRS Section 408.'
  },
  sep_ira: {
    label: 'SEP / Solo 401(k)',
    prefix: 'SEP-',
    defaultLimit: 69000.00,
    isTaxable: false,
    isUnlimited: false,
    taxForm: 'IRS Form 5498',
    taxBadge: 'Employer Deductible',
    taxNotice: 'Employer-deductible retirement vehicle with elevated annual contribution limits under IRS Section 408(k).'
  },
  rollover_401k: {
    label: '401(k) Rollover IRA',
    prefix: 'RLV-',
    defaultLimit: 7000.00,
    isTaxable: false,
    isUnlimited: false,
    taxForm: 'IRS Form 5498',
    taxBadge: 'Direct Rollover',
    taxNotice: 'Qualified direct 401(k) rollover custodial vault preserving tax-deferred retirement status.'
  },
  taxable_brokerage: {
    label: 'Retirement Taxable Brokerage',
    prefix: 'RTB-',
    defaultLimit: 0.00,
    isTaxable: true,
    isUnlimited: true,
    taxForm: 'IRS Form 1099-B / 1099-DIV',
    taxBadge: 'Taxable · Unlimited Cap',
    taxNotice: 'This segregated Retirement Taxable Brokerage account has no IRS annual contribution cap, no age-based withdrawal penalties, and no RMDs. Realized gains and dividends are subject to standard capital gains and dividend tax reporting (Form 1099-B / 1099-DIV).'
  }
};

const getAccountMeta = (accountType) => {
  return RETIREMENT_ACCOUNT_META[accountType] || RETIREMENT_ACCOUNT_META.roth_ira;
};

const isUnlimitedContributionAccount = (account) => {
  return Boolean(account && (account.account_type === 'taxable_brokerage' || Number(account.annual_limit || 0) <= 0));
};

const syncUserUsdBalance = (userId) => {
  const upd = db.prepare("UPDATE user_crypto_balances SET balance = (SELECT balance FROM users WHERE id = ?), updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND asset_symbol = 'USD'").run(userId, userId);
  if (upd.changes === 0) {
    db.prepare("INSERT INTO user_crypto_balances (user_id, asset_symbol, asset_name, asset_type, balance, icon, rate_usd, updated_at) VALUES (?, 'USD', 'US Dollar', 'fiat', (SELECT balance FROM users WHERE id = ?), '', 1.0, CURRENT_TIMESTAMP)").run(userId, userId);
  }
};

const resolveUserRetirementAccount = (userId, accountId, autoProvision = true) => {
  const parsedId = Number(accountId);
  if (Number.isInteger(parsedId) && parsedId > 0) {
    return db.prepare('SELECT * FROM retirement_accounts WHERE id = ? AND user_id = ?').get(parsedId, userId) || null;
  }

  let account = db.prepare('SELECT * FROM retirement_accounts WHERE user_id = ? ORDER BY id ASC LIMIT 1').get(userId);
  if (!account && autoProvision) {
    const accNum = 'IRA-' + (80000 + Number(userId)) + '-' + Math.floor(1000 + Math.random() * 9000);
    db.prepare(`
      INSERT INTO retirement_accounts (user_id, account_type, account_number, balance, equity, total_contributed, annual_limit, drip_enabled, status)
      VALUES (?, 'roth_ira', ?, 0.00, 0.00, 0.00, 7000.00, 1, 'active')
    `).run(userId, accNum);
    account = db.prepare('SELECT * FROM retirement_accounts WHERE user_id = ? ORDER BY id ASC LIMIT 1').get(userId);
  }
  return account || null;
};

// Helper to get live or cached asset price for retirement valuations & trades
const getRetirementAssetRate = (symbol) => {
  if (!symbol || symbol === 'USD' || symbol === 'USDT') return 1.0;
  const clean = (symbol || '').replace('/USDT', '').replace('/USD', '').trim();
  const live = getLivePrices();
  if (live[clean] && live[clean].price) return Number(live[clean].price);
  if (live[symbol] && live[symbol].price) return Number(live[symbol].price);
  if (spotPrices[clean]) return Number(spotPrices[clean]);
  if (spotPrices[symbol]) return Number(spotPrices[symbol]);
  return 100.0;
};

// Live spot price quotes reference
const spotPrices = {
  'AAPL': 224.20,
  'MSFT': 418.50,
  'NVDA': 128.50,
  'TSLA': 218.40,
  'AMZN': 178.60,
  'GOOGL': 164.80,
  'META': 512.30,
  'PLTR': 31.80,
  'AMD': 152.40,
  'NFLX': 684.20,
  'AVGO': 176.80,
  'ORCL': 168.40,
  'CRM': 288.50,
  'INTC': 24.60,
  'QCOM': 172.30,
  'ARM': 144.80,
  'MU': 108.40,
  'TSM': 168.40,
  'ASML': 842.50,
  'JPM': 214.50,
  'V': 268.90,
  'MA': 492.40,
  'BRK.B': 448.20,
  'BAC': 41.80,
  'GS': 512.60,
  'MS': 114.20,
  'WMT': 80.40,
  'COST': 892.30,
  'HD': 394.50,
  'KO': 69.80,
  'PEP': 172.40,
  'PG': 174.20,
  'MCD': 298.60,
  'NKE': 82.40,
  'DIS': 92.40,
  'UBER': 72.80,
  'BABA': 82.50,
  'LLY': 942.50,
  'JNJ': 162.80,
  'UNH': 584.20,
  'ABBV': 194.60,
  'MRK': 114.80,
  'PFE': 28.90,
  'ISRG': 486.40,
  'VRTX': 472.80,
  'REGN': 998.50,
  'XOM': 121.40,
  'CVX': 152.80,
  'NEE': 84.20,
  'ENPH': 96.40,
  'FSLR': 218.60,
  'CAT': 384.20,
  'BA': 156.40,
  'LMT': 586.40,
  'GE': 188.60,
  'BTC': 68650.00,
  'ETH': 3645.00,
  'SOL': 156.20
};

// GET /retirement (Public Showcase & Retirement Vehicles)
router.get('/retirement', (req, res) => {
  res.render('public/retirement', {
    title: 'Institutional Retirement Accounts (IRAs, 401k & Taxable) | Mainstreet Capital Exchange',
    user: res.locals.user || null
  });
});

// GET /api/retirement/account (Fetch active user's retirement portfolio(s))
router.get('/api/retirement/account', requireAuth, (req, res) => {
  try {
    const userId = req.session.userId;
    let allAccounts = db.prepare('SELECT * FROM retirement_accounts WHERE user_id = ? ORDER BY id ASC').all(userId);

    if (!allAccounts || allAccounts.length === 0) {
      resolveUserRetirementAccount(userId, null, true);
      allAccounts = db.prepare('SELECT * FROM retirement_accounts WHERE user_id = ? ORDER BY id ASC').all(userId);
    }

    // Sync mark-to-market equity across all retirement subaccounts
    const syncedAccounts = allAccounts.map(acc => {
      const rawHoldings = db.prepare('SELECT * FROM retirement_holdings WHERE account_id = ?').all(acc.id);
      let totalHoldingsVal = 0;
      const evaluatedHoldings = rawHoldings.map(h => {
        const liveRate = getRetirementAssetRate(h.asset_symbol) || (h.cost_basis / (h.shares_or_units || 1));
        const marketVal = Number((h.shares_or_units * liveRate).toFixed(2));
        const pnlDollar = Number((marketVal - h.cost_basis).toFixed(2));
        const pnlPercent = h.cost_basis > 0 ? Number(((pnlDollar / h.cost_basis) * 100).toFixed(2)) : 0;
        totalHoldingsVal += marketVal;
        return { ...h, liveRate, marketVal, pnlDollar, pnlPercent };
      });
      const totalEquity = Number((acc.balance + totalHoldingsVal).toFixed(2));
      if (Number(acc.equity || 0) !== totalEquity) {
        db.prepare('UPDATE retirement_accounts SET equity = ? WHERE id = ?').run(totalEquity, acc.id);
      }
      return {
        ...acc,
        equity: totalEquity,
        holdings: evaluatedHoldings
      };
    });

    const reqId = Number(req.query.account_id);
    const active = (Number.isInteger(reqId) && reqId > 0)
      ? (syncedAccounts.find(a => Number(a.id) === reqId) || null)
      : syncedAccounts[0];

    if (!active) {
      return res.status(404).json({ success: false, error: 'Retirement account not found.' });
    }

    const contributions = db.prepare('SELECT * FROM retirement_contributions WHERE account_id = ? ORDER BY created_at DESC').all(active.id);

    res.json({
      success: true,
      account: active,
      accounts: syncedAccounts,
      holdings: active.holdings,
      contributions,
      spotPrices
    });
  } catch (err) {
    console.error('Error fetching retirement account:', err);
    res.status(500).json({ success: false, error: 'Failed to retrieve retirement portfolio.' });
  }
});

// POST /api/retirement/open (Open a new retirement or taxable brokerage subaccount)
router.post('/api/retirement/open', requireAuth, (req, res) => {
  try {
    const userId = req.session.userId;
    const { account_type, beneficiary_name } = req.body;

    const allowedTypes = Object.keys(RETIREMENT_ACCOUNT_META);
    const type = allowedTypes.includes(account_type) ? account_type : 'roth_ira';
    const meta = getAccountMeta(type);

    const existing = db.prepare("SELECT * FROM retirement_accounts WHERE user_id = ? AND account_type = ? AND status = 'active' LIMIT 1").get(userId, type);
    if (existing) {
      return res.status(400).json({
        success: false,
        alreadyExists: true,
        accountId: existing.id,
        error: `You already have an active ${meta.label} account (#${existing.account_number}).`
      });
    }

    const accNum = meta.prefix + (80000 + Number(userId)) + '-' + Math.floor(1000 + Math.random() * 9000);
    const annualLimit = meta.defaultLimit;

    const result = db.prepare(`
      INSERT INTO retirement_accounts (user_id, account_type, account_number, balance, equity, total_contributed, annual_limit, drip_enabled, beneficiary_name, status)
      VALUES (?, ?, ?, 0.00, 0.00, 0.00, ?, 1, ?, 'active')
    `).run(userId, type, accNum, annualLimit, beneficiary_name ? String(beneficiary_name).trim().slice(0, 120) : null);

    const createdAccount = db.prepare('SELECT * FROM retirement_accounts WHERE id = ?').get(result.lastInsertRowid);

    res.json({
      success: true,
      accountId: result.lastInsertRowid,
      accountNumber: accNum,
      accountType: type,
      account: createdAccount,
      message: `Successfully opened your ${meta.label} Account (#${accNum}).`
    });
  } catch (err) {
    console.error('Error opening retirement account:', err);
    res.status(500).json({ success: false, error: 'Failed to create retirement account.' });
  }
});

// POST /api/retirement/contribute (Contribute/fund from main USD balance into selected retirement subaccount)
router.post('/api/retirement/contribute', requireAuth, (req, res) => {
  try {
    const userId = req.session.userId;
    const { amount, source_type, account_id } = req.body;
    const contributeAmount = parseFloat(amount);

    if (!Number.isFinite(contributeAmount) || contributeAmount <= 0) {
      return res.status(400).json({ success: false, error: 'Please specify a valid contribution amount.' });
    }

    const executeContribution = db.transaction(() => {
      const account = resolveUserRetirementAccount(userId, account_id, false);
      if (!account) {
        throw new Error('Retirement account not found.');
      }
      const meta = getAccountMeta(account.account_type);

      // Enforce IRS Annual Contribution Cap only for capped tax-advantaged IRAs
      if (!isUnlimitedContributionAccount(account)) {
        const remainingLimit = Number(account.annual_limit || 0) - Number(account.total_contributed || 0);
        if (contributeAmount > remainingLimit) {
          throw new Error(`Contribution of $${contributeAmount.toLocaleString()} exceeds your remaining 2026 tax-year limit ($${Math.max(0, remainingLimit).toLocaleString()}).`);
        }
      }

      // Atomic conditional balance deduction
      const updUser = db.prepare('UPDATE users SET balance = balance - ?, equity = equity - ? WHERE id = ? AND balance >= ?')
        .run(contributeAmount, contributeAmount, userId, contributeAmount);
      if (updUser.changes === 0) {
        const user = db.prepare('SELECT balance FROM users WHERE id = ?').get(userId);
        throw new Error(`Insufficient available cash ($${user ? Number(user.balance).toFixed(2) : '0.00'} USD). Please fund your trading balance first.`);
      }

      syncUserUsdBalance(userId);
      db.prepare('UPDATE retirement_accounts SET balance = balance + ?, equity = equity + ?, total_contributed = total_contributed + ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
        .run(contributeAmount, contributeAmount, contributeAmount, account.id);

      const note = meta.isTaxable ? 'Taxable Retirement Brokerage Funding' : 'Annual IRA Contribution';
      db.prepare(`
        INSERT INTO retirement_contributions (account_id, user_id, amount, source_type, tax_year, notes)
        VALUES (?, ?, ?, ?, 2026, ?)
      `).run(account.id, userId, contributeAmount, source_type || 'cash_balance', note);

      const refPrefix = meta.isTaxable ? 'TXE-RTB-' : 'TXE-IRA-';
      db.prepare(`
        INSERT INTO transactions (user_id, type, amount, currency, status, method, reference, description)
        VALUES (?, 'transfer', ?, 'USD', 'completed', 'Internal Transfer', ?, ?)
      `).run(userId, contributeAmount, refPrefix + Date.now(), `Funding to ${meta.label} #${account.account_number}`);

      const freshAcc = db.prepare('SELECT balance, equity, total_contributed FROM retirement_accounts WHERE id = ?').get(account.id);
      const freshUser = db.prepare('SELECT balance FROM users WHERE id = ?').get(userId);
      return {
        accountId: account.id,
        accountNumber: account.account_number,
        accountLabel: meta.label,
        newPrimaryBalance: Number(freshUser.balance),
        newRetirementBalance: Number(freshAcc.balance),
        newRetirementEquity: Number(freshAcc.equity),
        newTotalContributed: Number(freshAcc.total_contributed)
      };
    });

    const result = executeContribution();

    res.json({
      success: true,
      message: `Successfully funded $${contributeAmount.toLocaleString()} USD into your ${result.accountLabel} (#${result.accountNumber}).`,
      ...result
    });
  } catch (err) {
    console.error('Error contributing to retirement:', err.message);
    res.status(400).json({ success: false, error: err.message || 'Internal error processing retirement funding.' });
  }
});

// POST /api/retirement/transfer (Bi-directional Subaccount Internal Transfer)
router.post('/api/retirement/transfer', requireAuth, (req, res) => {
  try {
    const userId = req.session.userId;
    const { direction, amount, account_id } = req.body;
    const transferAmount = parseFloat(amount);

    if (!Number.isFinite(transferAmount) || transferAmount <= 0) {
      return res.status(400).json({ success: false, error: 'Please enter a valid transfer amount.' });
    }

    const executeTransfer = db.transaction(() => {
      const account = resolveUserRetirementAccount(userId, account_id, !account_id);
      if (!account) {
        throw new Error('Selected retirement subaccount was not found.');
      }
      const meta = getAccountMeta(account.account_type);

      const user = db.prepare('SELECT balance, equity FROM users WHERE id = ?').get(userId);
      if (!user) throw new Error('User record not found.');

      if (direction === 'retirement_to_primary') {
        const updRet = db.prepare('UPDATE retirement_accounts SET balance = balance - ?, equity = equity - ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND balance >= ?')
          .run(transferAmount, transferAmount, account.id, transferAmount);
        if (updRet.changes === 0) {
          throw new Error(`Insufficient unallocated cash ($${Number(account.balance || 0).toFixed(2)} USD) in ${meta.label}.`);
        }

        db.prepare('UPDATE users SET balance = balance + ?, equity = equity + ? WHERE id = ?').run(transferAmount, transferAmount, userId);
        syncUserUsdBalance(userId);

        db.prepare(`
          INSERT INTO transactions (user_id, type, amount, currency, status, method, reference, description)
          VALUES (?, 'transfer', ?, 'USD', 'completed', 'Subaccount Transfer', ?, ?)
        `).run(userId, transferAmount, 'TXE-SUB-' + Date.now(), `Internal Transfer from ${meta.label} #${account.account_number} to Primary Brokerage`);

        const freshAcc = db.prepare('SELECT balance, equity, total_contributed FROM retirement_accounts WHERE id = ?').get(account.id);
        const freshUser = db.prepare('SELECT balance FROM users WHERE id = ?').get(userId);
        return {
          direction: 'retirement_to_primary',
          accountId: account.id,
          accountNumber: account.account_number,
          newPrimaryBalance: Number(freshUser.balance),
          newRetirementBalance: Number(freshAcc.balance),
          newRetirementEquity: Number(freshAcc.equity),
          newTotalContributed: Number(freshAcc.total_contributed),
          message: `Transferred $${transferAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })} from ${meta.label} (#${account.account_number}) to Primary Brokerage Account.`
        };
      } else {
        if (!isUnlimitedContributionAccount(account)) {
          const remainingLimit = Number(account.annual_limit || 0) - Number(account.total_contributed || 0);
          if (transferAmount > remainingLimit) {
            throw new Error(`Contribution of $${transferAmount.toLocaleString()} exceeds your remaining 2026 tax-year limit ($${Math.max(0, remainingLimit).toLocaleString()}).`);
          }
        }

        const updUser = db.prepare('UPDATE users SET balance = balance - ?, equity = equity - ? WHERE id = ? AND balance >= ?')
          .run(transferAmount, transferAmount, userId, transferAmount);
        if (updUser.changes === 0) {
          throw new Error(`Insufficient available cash ($${Number(user.balance || 0).toFixed(2)} USD) in Primary Brokerage Account.`);
        }

        syncUserUsdBalance(userId);
        db.prepare('UPDATE retirement_accounts SET balance = balance + ?, equity = equity + ?, total_contributed = total_contributed + ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
          .run(transferAmount, transferAmount, transferAmount, account.id);

        const contribNote = meta.isTaxable ? 'Subaccount Transfer into Taxable Retirement Brokerage' : 'Subaccount Transfer into IRA';
        db.prepare(`
          INSERT INTO retirement_contributions (account_id, user_id, amount, source_type, tax_year, notes)
          VALUES (?, ?, ?, 'primary_brokerage', 2026, ?)
        `).run(account.id, userId, transferAmount, contribNote);

        db.prepare(`
          INSERT INTO transactions (user_id, type, amount, currency, status, method, reference, description)
          VALUES (?, 'transfer', ?, 'USD', 'completed', 'Subaccount Transfer', ?, ?)
        `).run(userId, transferAmount, 'TXE-SUB-' + Date.now(), `Internal Transfer from Primary Brokerage to ${meta.label} #${account.account_number}`);

        const freshAcc = db.prepare('SELECT balance, equity, total_contributed FROM retirement_accounts WHERE id = ?').get(account.id);
        const freshUser = db.prepare('SELECT balance FROM users WHERE id = ?').get(userId);
        return {
          direction: 'primary_to_retirement',
          accountId: account.id,
          accountNumber: account.account_number,
          newPrimaryBalance: Number(freshUser.balance),
          newRetirementBalance: Number(freshAcc.balance),
          newRetirementEquity: Number(freshAcc.equity),
          newTotalContributed: Number(freshAcc.total_contributed),
          message: `Transferred $${transferAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })} from Primary Brokerage to ${meta.label} (#${account.account_number}).`
        };
      }
    });

    const result = executeTransfer();
    res.json({ success: true, ...result });
  } catch (err) {
    console.error('Error processing subaccount transfer:', err.message);
    res.status(400).json({ success: false, error: err.message || 'Failed to process internal subaccount transfer.' });
  }
});

// POST /api/retirement/invest (Allocate retirement cash into stocks or crypto)
router.post('/api/retirement/invest', requireAuth, (req, res) => {
  try {
    const userId = req.session.userId;
    const { asset_symbol, asset_name, asset_type, amount, icon, account_id } = req.body;
    const investAmount = parseFloat(amount);

    if (!Number.isFinite(investAmount) || investAmount <= 0) {
      return res.status(400).json({ success: false, error: 'Please enter a valid allocation amount.' });
    }

    const executeInvest = db.transaction(() => {
      const account = resolveUserRetirementAccount(userId, account_id, false);
      if (!account) {
        throw new Error('Retirement account not found.');
      }
      const meta = getAccountMeta(account.account_type);

      const updBal = db.prepare('UPDATE retirement_accounts SET balance = balance - ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND balance >= ?')
        .run(investAmount, account.id, investAmount);
      if (updBal.changes === 0) {
        throw new Error(`Insufficient unallocated cash ($${Number(account.balance || 0).toFixed(2)} USD) in ${meta.label}. Please fund this account first.`);
      }

      const price = getRetirementAssetRate(asset_symbol) || 100.0;
      const units = investAmount / price;

      const existingHolding = db.prepare('SELECT * FROM retirement_holdings WHERE account_id = ? AND asset_symbol = ?').get(account.id, asset_symbol);
      if (existingHolding) {
        db.prepare(`
          UPDATE retirement_holdings
          SET shares_or_units = shares_or_units + ?, cost_basis = cost_basis + ?, updated_at = CURRENT_TIMESTAMP
          WHERE id = ?
        `).run(units, investAmount, existingHolding.id);
      } else {
        db.prepare(`
          INSERT INTO retirement_holdings (account_id, asset_symbol, asset_name, asset_type, shares_or_units, cost_basis, icon)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `).run(account.id, asset_symbol, asset_name || asset_symbol, asset_type || 'stock', units, investAmount, icon || '');
      }

      return { accountLabel: meta.label, accountNumber: account.account_number };
    });

    const result = executeInvest();

    res.json({
      success: true,
      message: `Successfully allocated $${investAmount.toLocaleString()} USD into ${asset_name || asset_symbol} for your ${result.accountLabel} (#${result.accountNumber}).`
    });
  } catch (err) {
    console.error('Error allocating retirement capital:', err.message);
    res.status(400).json({ success: false, error: err.message || 'Failed to allocate retirement investment.' });
  }
});

// POST /api/retirement/sell (Liquidate holding back to unallocated cash inside its owning retirement subaccount)
router.post('/api/retirement/sell', requireAuth, (req, res) => {
  try {
    const userId = req.session.userId;
    const { holding_id, shares } = req.body;
    const sharesToSell = parseFloat(shares);

    if (!Number.isFinite(sharesToSell) || sharesToSell <= 0) {
      return res.status(400).json({ success: false, error: 'Please enter a valid number of shares/units to liquidate.' });
    }

    const executeLiquidation = db.transaction(() => {
      const holding = db.prepare(`
        SELECT rh.*, ra.user_id, ra.account_type, ra.account_number, ra.balance as acc_balance
        FROM retirement_holdings rh
        JOIN retirement_accounts ra ON rh.account_id = ra.id
        WHERE rh.id = ? AND ra.user_id = ?
      `).get(holding_id, userId);

      if (!holding) {
        throw new Error('Retirement holding position not found.');
      }

      if (sharesToSell > holding.shares_or_units + 0.00001) {
        throw new Error(`Cannot liquidate ${sharesToSell} shares. You currently own ${holding.shares_or_units} shares of ${holding.asset_symbol}.`);
      }

      const meta = getAccountMeta(holding.account_type);
      const livePrice = getRetirementAssetRate(holding.asset_symbol);
      const proceeds = Number((sharesToSell * livePrice).toFixed(2));
      const costBasisReduction = Number(((sharesToSell / holding.shares_or_units) * holding.cost_basis).toFixed(2));
      const remainingShares = Number((holding.shares_or_units - sharesToSell).toFixed(6));

      if (remainingShares <= 0.0001) {
        db.prepare('DELETE FROM retirement_holdings WHERE id = ?').run(holding.id);
      } else {
        db.prepare(`
          UPDATE retirement_holdings
          SET shares_or_units = ?, cost_basis = MAX(0, cost_basis - ?), updated_at = CURRENT_TIMESTAMP
          WHERE id = ?
        `).run(remainingShares, costBasisReduction, holding.id);
      }

      // Add proceeds to unallocated cash inside the owning subaccount
      db.prepare('UPDATE retirement_accounts SET balance = balance + ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(proceeds, holding.account_id);

      const allHoldings = db.prepare('SELECT * FROM retirement_holdings WHERE account_id = ?').all(holding.account_id);
      let holdingsTotal = 0;
      allHoldings.forEach(h => {
        const rate = getRetirementAssetRate(h.asset_symbol);
        holdingsTotal += (h.shares_or_units * rate);
      });
      const updatedAcc = db.prepare('SELECT balance FROM retirement_accounts WHERE id = ?').get(holding.account_id);
      const newEquity = Number((Number(updatedAcc.balance) + holdingsTotal).toFixed(2));
      db.prepare('UPDATE retirement_accounts SET equity = ? WHERE id = ?').run(newEquity, holding.account_id);

      const taxTag = meta.isTaxable
        ? `Taxable Proceeds — Form 1099-B Reportable: $${proceeds.toFixed(2)}`
        : `Tax-Free Proceeds: $${proceeds.toFixed(2)}`;

      db.prepare(`
        INSERT INTO retirement_contributions (account_id, user_id, amount, source_type, tax_year, notes)
        VALUES (?, ?, ?, 'position_liquidation', 2026, ?)
      `).run(holding.account_id, userId, proceeds, `Liquidated ${sharesToSell} shares of ${holding.asset_symbol} @ $${livePrice.toFixed(2)} (${taxTag})`);

      return {
        symbol: holding.asset_symbol,
        accountId: holding.account_id,
        accountLabel: meta.label,
        proceeds,
        newBalance: Number(updatedAcc.balance),
        newEquity,
        remainingShares
      };
    });

    const result = executeLiquidation();

    res.json({
      success: true,
      message: `Successfully liquidated ${sharesToSell} shares of ${result.symbol} for $${result.proceeds.toLocaleString(undefined, { minimumFractionDigits: 2 })} USD inside your ${result.accountLabel}.`,
      accountId: result.accountId,
      proceeds: result.proceeds,
      newRetirementBalance: result.newBalance,
      newRetirementEquity: result.newEquity,
      remainingShares: result.remainingShares
    });
  } catch (err) {
    console.error('Error liquidating retirement holding:', err.message);
    res.status(400).json({ success: false, error: err.message || 'Failed to liquidate retirement position.' });
  }
});

// POST /api/retirement/toggle-drip (Toggle Dividend Reinvestment Program)
router.post('/api/retirement/toggle-drip', requireAuth, (req, res) => {
  try {
    const userId = req.session.userId;
    const account = resolveUserRetirementAccount(userId, req.body?.account_id, false);
    if (!account) return res.status(404).json({ success: false, error: 'Retirement account not found.' });

    const newStatus = account.drip_enabled ? 0 : 1;
    db.prepare('UPDATE retirement_accounts SET drip_enabled = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(newStatus, account.id);

    res.json({
      success: true,
      accountId: account.id,
      drip_enabled: newStatus,
      message: newStatus ? 'Dividend Reinvestment (DRIP) activated: all payouts automatically buy fractional shares.' : 'DRIP deactivated: dividends credited as unallocated cash.'
    });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to toggle DRIP setting.' });
  }
});

// POST /api/retirement/invest-basket (Allocate retirement cash into Thematic Baskets)
router.post('/api/retirement/invest-basket', requireAuth, (req, res) => {
  try {
    const userId = req.session.userId;
    const { basket_id, amount, account_id } = req.body;
    const numAmount = parseFloat(amount);

    const basket = STOCK_BASKETS[basket_id];
    if (!basket) {
      return res.status(400).json({ success: false, error: 'Thematic basket not found.' });
    }

    if (!Number.isFinite(numAmount) || numAmount < basket.minInvestment) {
      return res.status(400).json({ success: false, error: `Minimum allocation for this basket is $${basket.minInvestment}.` });
    }

    const executeBasket = db.transaction(() => {
      const account = resolveUserRetirementAccount(userId, account_id, false);
      if (!account) {
        throw new Error('Retirement account not found.');
      }
      const meta = getAccountMeta(account.account_type);

      const updBal = db.prepare('UPDATE retirement_accounts SET balance = balance - ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND balance >= ?')
        .run(numAmount, account.id, numAmount);
      if (updBal.changes === 0) {
        throw new Error(`Insufficient unallocated cash balance ($${Number(account.balance || 0).toLocaleString()} available) in ${meta.label}. Please fund this account first.`);
      }

      basket.holdings.forEach(holding => {
        const stockAlloc = Number((numAmount * holding.weight).toFixed(2));
        const stockPrice = getRetirementAssetRate(holding.symbol) || 150.0;
        const shares = Number((stockAlloc / stockPrice).toFixed(4));

        const existingHolding = db.prepare('SELECT * FROM retirement_holdings WHERE account_id = ? AND asset_symbol = ?').get(account.id, holding.symbol);
        if (existingHolding) {
          db.prepare(`
            UPDATE retirement_holdings
            SET shares_or_units = shares_or_units + ?, cost_basis = cost_basis + ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
          `).run(shares, stockAlloc, existingHolding.id);
        } else {
          db.prepare(`
            INSERT INTO retirement_holdings (account_id, asset_symbol, asset_name, asset_type, shares_or_units, cost_basis, icon)
            VALUES (?, ?, ?, 'stock', ?, ?, '')
          `).run(account.id, holding.symbol, holding.name, shares, stockAlloc);
        }
      });

      db.prepare(`
        INSERT INTO retirement_contributions (account_id, user_id, amount, source_type, tax_year, notes)
        VALUES (?, ?, ?, 'basket_allocation', 2026, ?)
      `).run(account.id, userId, numAmount, `Allocated $${numAmount.toLocaleString()} into ${basket.name} thematic basket`);

      return { accountLabel: meta.label };
    });

    const result = executeBasket();

    res.json({
      success: true,
      message: `Successfully allocated $${numAmount.toLocaleString()} USD across ${basket.holdings.length} stocks in the ${basket.name} basket (${result.accountLabel}).`,
      basketName: basket.name
    });
  } catch (err) {
    console.error('Error allocating retirement basket:', err.message);
    res.status(400).json({ success: false, error: err.message || 'Failed to allocate thematic basket inside retirement account.' });
  }
});

// GET /api/retirement/statement (Generate official Tax-Year 2026 / Form 5498 or Form 1099-B/1099-DIV Report)
router.get('/api/retirement/statement', requireAuth, (req, res) => {
  try {
    const userId = req.session.userId;
    const user = db.prepare('SELECT id, name, email, country FROM users WHERE id = ?').get(userId);
    const account = resolveUserRetirementAccount(userId, req.query.account_id, false);
    if (!account) return res.status(404).json({ success: false, error: 'Retirement account not found.' });

    const meta = getAccountMeta(account.account_type);
    const contributions = db.prepare('SELECT * FROM retirement_contributions WHERE account_id = ? ORDER BY created_at ASC').all(account.id);
    const holdings = db.prepare('SELECT * FROM retirement_holdings WHERE account_id = ?').all(account.id);

    let totalHoldingsValuation = 0;
    const evaluatedHoldings = holdings.map(h => {
      const liveRate = getRetirementAssetRate(h.asset_symbol) || (h.cost_basis / (h.shares_or_units || 1));
      const marketVal = Number((h.shares_or_units * liveRate).toFixed(2));
      const unrealizedPnl = Number((marketVal - h.cost_basis).toFixed(2));
      totalHoldingsValuation += marketVal;
      return {
        symbol: h.asset_symbol,
        name: h.asset_name,
        shares: h.shares_or_units,
        costBasis: h.cost_basis,
        marketValue: marketVal,
        unrealizedPnl
      };
    });

    const fmv = Number((account.balance + totalHoldingsValuation).toFixed(2));
    const totalDripReinvested = contributions
      .filter(c => c.source_type === 'drip_reinvest' || c.source_type === 'dividend_cash')
      .reduce((sum, c) => sum + Number(c.amount || 0), 0);

    const statement = {
      institution: 'Mainstreet Capital Exchange Prime Custody Ltd',
      regulatoryJurisdiction: 'Institutional Segregated Custodial Depository',
      custodianCode: meta.isTaxable ? 'MCE-RTB-1099' : 'MCE-IRA-SEC-5498',
      statementTitle: meta.isTaxable ? 'Taxable Retirement Brokerage Statement' : 'Custodial IRA Statement',
      statementDate: new Date().toISOString().split('T')[0],
      taxYear: 2026,
      accountInfo: {
        accountId: account.id,
        accountNumber: account.account_number,
        accountType: meta.label.toUpperCase(),
        rawAccountType: account.account_type,
        isTaxable: meta.isTaxable,
        taxForm: meta.taxForm,
        beneficiary: user.name,
        beneficiaryEmail: user.email,
        country: user.country || 'United States',
        status: account.status.toUpperCase(),
        dripActive: Boolean(account.drip_enabled)
      },
      valuationSummary: {
        unallocatedCashBalance: account.balance,
        investedHoldingsFairMarketValue: totalHoldingsValuation,
        totalAccountFairMarketValue: fmv,
        totalLifetimeContributions: account.total_contributed,
        totalDripDividendsReinvested: Number(totalDripReinvested.toFixed(2)),
        annualLimit2026: meta.isTaxable ? null : account.annual_limit,
        remaining2026ContributionRoom: meta.isTaxable ? null : Math.max(0, account.annual_limit - account.total_contributed)
      },
      irsForm5498Simulation: {
        box1_IraContributions: account.total_contributed,
        box2_RolloverContributions: contributions.filter(c => c.source_type === 'rollover_transfer').reduce((s, c) => s + c.amount, 0),
        box3_RothConversion: 0.00,
        box4_RecharacterizedContribs: 0.00,
        box5_FairMarketValueDec31: fmv,
        taxExemptionNotice: meta.taxNotice
      },
      portfolioHoldings: evaluatedHoldings,
      transactionHistory: contributions
    };

    if (req.query.format !== 'json' && !req.xhr && (req.headers.accept?.includes('text/html') || !req.headers.accept?.includes('application/json'))) {
      return res.render('app/retirement-statement', {
        title: `Tax-Year ${statement.taxYear} ${meta.taxForm} Report | Mainstreet Capital Exchange`,
        statement,
        user
      });
    }

    res.json({ success: true, statement });
  } catch (err) {
    console.error('Error generating retirement statement:', err);
    res.status(500).json({ success: false, error: 'Failed to generate custodial statement.' });
  }
});

// POST /api/retirement/drip/trigger (Admin Only - Trigger quarterly dividend accrual and automated DRIP)
router.post('/api/retirement/drip/trigger', requireAdmin, (req, res) => {
  try {
    const userId = req.session.userId;
    const account = resolveUserRetirementAccount(userId, req.body?.account_id, false);
    if (!account) return res.status(404).json({ success: false, error: 'Retirement account not found.' });

    const results = distributeQuarterlyDividends(account.id);
    const accountResult = results[0] || {};

    res.json({
      success: true,
      message: `Quarterly dividend cycle executed. Total dividends accrued: $${(accountResult.totalDividends || 0).toFixed(2)} USD.`,
      details: accountResult
    });
  } catch (err) {
    console.error('Error executing DRIP cycle:', err);
    res.status(500).json({ success: false, error: 'Failed to execute dividend cycle.' });
  }
});

// GET /api/retirement/dividends (Fetch dividend accrual history)
router.get('/api/retirement/dividends', requireAuth, (req, res) => {
  try {
    const userId = req.session.userId;
    const account = resolveUserRetirementAccount(userId, req.query.account_id, false);
    if (!account) return res.status(404).json({ success: false, error: 'Retirement account not found.' });

    const dividends = db.prepare(`
      SELECT * FROM retirement_contributions
      WHERE account_id = ? AND source_type IN ('drip_reinvest', 'dividend_cash')
      ORDER BY created_at DESC
    `).all(account.id);

    const totalDividendsAccrued = dividends.reduce((s, d) => s + d.amount, 0);

    res.json({
      success: true,
      accountId: account.id,
      dripEnabled: Boolean(account.drip_enabled),
      totalDividendsAccrued: Number(totalDividendsAccrued.toFixed(2)),
      dividends
    });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch dividend records.' });
  }
});

module.exports = router;
