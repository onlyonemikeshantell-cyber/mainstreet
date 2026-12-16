const db = require('../db');

// Real-Time Asset Baseline & Live Market Registry (Updated exclusively from live external feeds)
const assetPrices = {
  // Crypto 24/7 Majors & Narratives
  'BTC': { symbol: 'BTC', name: 'Bitcoin', price: 77960.00, change24h: 0, prevPrice: 77960.00, bid: 77960.00, ask: 77960.00, spread: 0, high24h: 77960.00, low24h: 77960.00, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'ETH': { symbol: 'ETH', name: 'Ethereum', price: 2445.00, change24h: 0, prevPrice: 2445.00, bid: 2445.00, ask: 2445.00, spread: 0, high24h: 2445.00, low24h: 2445.00, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'USDT': { symbol: 'USDT', name: 'Tether USD', price: 1.00, change24h: 0, prevPrice: 1.00, bid: 1.00, ask: 1.00, spread: 0, high24h: 1.00, low24h: 1.00, direction: 'flat', isLive: true, lastSyncedAt: Date.now(), marketState: 'REGULAR', source: 'USD Peg' },
  'SOL': { symbol: 'SOL', name: 'Solana', price: 102.50, change24h: 0, prevPrice: 102.50, bid: 102.50, ask: 102.50, spread: 0, high24h: 102.50, low24h: 102.50, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'BNB': { symbol: 'BNB', name: 'BNB Chain', price: 686.80, change24h: 0, prevPrice: 686.80, bid: 686.80, ask: 686.80, spread: 0, high24h: 686.80, low24h: 686.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'XRP': { symbol: 'XRP', name: 'Ripple', price: 1.3640, change24h: 0, prevPrice: 1.3640, bid: 1.3640, ask: 1.3640, spread: 0, high24h: 1.3640, low24h: 1.3640, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'ADA': { symbol: 'ADA', name: 'Cardano', price: 0.1944, change24h: 0, prevPrice: 0.1944, bid: 0.1944, ask: 0.1944, spread: 0, high24h: 0.1944, low24h: 0.1944, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'AVAX': { symbol: 'AVAX', name: 'Avalanche', price: 7.1670, change24h: 0, prevPrice: 7.1670, bid: 7.1670, ask: 7.1670, spread: 0, high24h: 7.1670, low24h: 7.1670, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'DOGE': { symbol: 'DOGE', name: 'Dogecoin', price: 0.0824, change24h: 0, prevPrice: 0.0824, bid: 0.0824, ask: 0.0824, spread: 0, high24h: 0.0824, low24h: 0.0824, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'TAO': { symbol: 'TAO', name: 'Bittensor', price: 348.50, change24h: 0, prevPrice: 348.50, bid: 348.50, ask: 348.50, spread: 0, high24h: 348.50, low24h: 348.50, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'RENDER': { symbol: 'RENDER', name: 'Render Network', price: 6.85, change24h: 0, prevPrice: 6.85, bid: 6.85, ask: 6.85, spread: 0, high24h: 6.85, low24h: 6.85, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'NEAR': { symbol: 'NEAR', name: 'Near Protocol', price: 1.8460, change24h: 0, prevPrice: 1.8460, bid: 1.8460, ask: 1.8460, spread: 0, high24h: 1.8460, low24h: 1.8460, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'FET': { symbol: 'FET', name: 'Artificial Superintelligence', price: 1.35, change24h: 0, prevPrice: 1.35, bid: 1.35, ask: 1.35, spread: 0, high24h: 1.35, low24h: 1.35, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'LINK': { symbol: 'LINK', name: 'Chainlink', price: 11.20, change24h: 0, prevPrice: 11.20, bid: 11.20, ask: 11.20, spread: 0, high24h: 11.20, low24h: 11.20, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'UNI': { symbol: 'UNI', name: 'Uniswap', price: 7.60, change24h: 0, prevPrice: 7.60, bid: 7.60, ask: 7.60, spread: 0, high24h: 7.60, low24h: 7.60, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'AAVE': { symbol: 'AAVE', name: 'Aave', price: 142.50, change24h: 0, prevPrice: 142.50, bid: 142.50, ask: 142.50, spread: 0, high24h: 142.50, low24h: 142.50, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'ARB': { symbol: 'ARB', name: 'Arbitrum', price: 0.5420, change24h: 0, prevPrice: 0.5420, bid: 0.5420, ask: 0.5420, spread: 0, high24h: 0.5420, low24h: 0.5420, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'OP': { symbol: 'OP', name: 'Optimism', price: 1.4500, change24h: 0, prevPrice: 1.4500, bid: 1.4500, ask: 1.4500, spread: 0, high24h: 1.4500, low24h: 1.4500, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'MATIC': { symbol: 'MATIC', name: 'Polygon', price: 0.4250, change24h: 0, prevPrice: 0.4250, bid: 0.4250, ask: 0.4250, spread: 0, high24h: 0.4250, low24h: 0.4250, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'SUI': { symbol: 'SUI', name: 'Sui Network', price: 0.7201, change24h: 0, prevPrice: 0.7201, bid: 0.7201, ask: 0.7201, spread: 0, high24h: 0.7201, low24h: 0.7201, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'APT': { symbol: 'APT', name: 'Aptos', price: 6.75, change24h: 0, prevPrice: 6.75, bid: 6.75, ask: 6.75, spread: 0, high24h: 6.75, low24h: 6.75, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'TON': { symbol: 'TON', name: 'Toncoin', price: 5.65, change24h: 0, prevPrice: 5.65, bid: 5.65, ask: 5.65, spread: 0, high24h: 5.65, low24h: 5.65, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'PEPE': { symbol: 'PEPE', name: 'Pepe', price: 0.00000356, change24h: 0, prevPrice: 0.00000356, bid: 0.00000356, ask: 0.00000356, spread: 0, high24h: 0.00000356, low24h: 0.00000356, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'SHIB': { symbol: 'SHIB', name: 'Shiba Inu', price: 0.00000502, change24h: 0, prevPrice: 0.00000502, bid: 0.00000502, ask: 0.00000502, spread: 0, high24h: 0.00000502, low24h: 0.00000502, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'LTC': { symbol: 'LTC', name: 'Litecoin', price: 65.40, change24h: 0, prevPrice: 65.40, bid: 65.40, ask: 65.40, spread: 0, high24h: 65.40, low24h: 65.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'HYPE': { symbol: 'HYPE', name: 'Hyperliquid', price: 26.8, change24h: 0, prevPrice: 26.8, bid: 26.8, ask: 26.8, spread: 0, high24h: 26.8, low24h: 26.8, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'ONDO': { symbol: 'ONDO', name: 'Ondo Finance', price: 1.42, change24h: 0, prevPrice: 1.42, bid: 1.42, ask: 1.42, spread: 0, high24h: 1.42, low24h: 1.42, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'BGB': { symbol: 'BGB', name: 'Bitget Token', price: 5.85, change24h: 0, prevPrice: 5.85, bid: 5.85, ask: 5.85, spread: 0, high24h: 5.85, low24h: 5.85, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'HBAR': { symbol: 'HBAR', name: 'Hedera Hashgraph', price: 0.285, change24h: 0, prevPrice: 0.285, bid: 0.285, ask: 0.285, spread: 0, high24h: 0.285, low24h: 0.285, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'XLM': { symbol: 'XLM', name: 'Stellar Lumens', price: 0.395, change24h: 0, prevPrice: 0.395, bid: 0.395, ask: 0.395, spread: 0, high24h: 0.395, low24h: 0.395, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'ENA': { symbol: 'ENA', name: 'Ethena', price: 0.84, change24h: 0, prevPrice: 0.84, bid: 0.84, ask: 0.84, spread: 0, high24h: 0.84, low24h: 0.84, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'VIRTUAL': { symbol: 'VIRTUAL', name: 'Virtuals Protocol', price: 2.15, change24h: 0, prevPrice: 2.15, bid: 2.15, ask: 2.15, spread: 0, high24h: 2.15, low24h: 2.15, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'WIF': { symbol: 'WIF', name: 'dogwifhat', price: 1.65, change24h: 0, prevPrice: 1.65, bid: 1.65, ask: 1.65, spread: 0, high24h: 1.65, low24h: 1.65, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'BONK': { symbol: 'BONK', name: 'Bonk', price: 0.000028, change24h: 0, prevPrice: 0.000028, bid: 0.000028, ask: 0.000028, spread: 0, high24h: 0.000028, low24h: 0.000028, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'KAS': { symbol: 'KAS', name: 'Kaspa', price: 0.142, change24h: 0, prevPrice: 0.142, bid: 0.142, ask: 0.142, spread: 0, high24h: 0.142, low24h: 0.142, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'OM': { symbol: 'OM', name: 'MANTRA', price: 4.25, change24h: 0, prevPrice: 4.25, bid: 4.25, ask: 4.25, spread: 0, high24h: 4.25, low24h: 4.25, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'SEI': { symbol: 'SEI', name: 'Sei Network', price: 0.44, change24h: 0, prevPrice: 0.44, bid: 0.44, ask: 0.44, spread: 0, high24h: 0.44, low24h: 0.44, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'INJ': { symbol: 'INJ', name: 'Injective', price: 22.4, change24h: 0, prevPrice: 22.4, bid: 22.4, ask: 22.4, spread: 0, high24h: 22.4, low24h: 22.4, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'PENDLE': { symbol: 'PENDLE', name: 'Pendle Finance', price: 4.85, change24h: 0, prevPrice: 4.85, bid: 4.85, ask: 4.85, spread: 0, high24h: 4.85, low24h: 4.85, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'JUP': { symbol: 'JUP', name: 'Jupiter', price: 0.96, change24h: 0, prevPrice: 0.96, bid: 0.96, ask: 0.96, spread: 0, high24h: 0.96, low24h: 0.96, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'AERO': { symbol: 'AERO', name: 'Aerodrome Finance', price: 1.28, change24h: 0, prevPrice: 1.28, bid: 1.28, ask: 1.28, spread: 0, high24h: 1.28, low24h: 1.28, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'WLD': { symbol: 'WLD', name: 'Worldcoin', price: 2.35, change24h: 0, prevPrice: 2.35, bid: 2.35, ask: 2.35, spread: 0, high24h: 2.35, low24h: 2.35, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'TRX': { symbol: 'TRX', name: 'TRON Network', price: 0.248, change24h: 0, prevPrice: 0.248, bid: 0.248, ask: 0.248, spread: 0, high24h: 0.248, low24h: 0.248, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },

  // Crypto Futures & Crypto Equities
  'FBTC': { symbol: 'FBTC', name: 'Fidelity Bitcoin', category: 'etf', price: 62.10, change24h: 0, prevPrice: 62.10, bid: 62.10, ask: 62.10, spread: 0, high24h: 62.10, low24h: 62.10, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'GBTC': { symbol: 'GBTC', name: 'Grayscale Bitcoin', category: 'etf', price: 54.75, change24h: 0, prevPrice: 54.75, bid: 54.75, ask: 54.75, spread: 0, high24h: 54.75, low24h: 54.75, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'BTC-FUT': { symbol: 'BTC-FUT', name: 'CME Bitcoin Futures', price: 78120.00, change24h: 0, prevPrice: 78120.00, bid: 78120.00, ask: 78120.00, spread: 0, high24h: 78120.00, low24h: 78120.00, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'ETH-FUT': { symbol: 'ETH-FUT', name: 'CME Ether Futures', price: 2455.00, change24h: 0, prevPrice: 2455.00, bid: 2455.00, ask: 2455.00, spread: 0, high24h: 2455.00, low24h: 2455.00, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'MSTR': { symbol: 'MSTR', name: 'MicroStrategy', price: 142.80, change24h: 0, prevPrice: 142.80, bid: 142.80, ask: 142.80, spread: 0, high24h: 142.80, low24h: 142.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'COIN': { symbol: 'COIN', name: 'Coinbase Global', price: 218.60, change24h: 0, prevPrice: 218.60, bid: 218.60, ask: 218.60, spread: 0, high24h: 218.60, low24h: 218.60, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'MARA': { symbol: 'MARA', name: 'Marathon Digital', price: 18.90, change24h: 0, prevPrice: 18.90, bid: 18.90, ask: 18.90, spread: 0, high24h: 18.90, low24h: 18.90, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'RIOT': { symbol: 'RIOT', name: 'Riot Platforms', price: 10.45, change24h: 0, prevPrice: 10.45, bid: 10.45, ask: 10.45, spread: 0, high24h: 10.45, low24h: 10.45, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },

  // Forex Majors
  'EUR/USD': { symbol: 'EUR/USD', name: 'Euro / USD', price: 1.0717, change24h: 0, prevPrice: 1.0717, bid: 1.0717, ask: 1.0717, spread: 0, high24h: 1.0717, low24h: 1.0717, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'GBP/USD': { symbol: 'GBP/USD', name: 'GBP / USD', price: 1.2777, change24h: 0, prevPrice: 1.2777, bid: 1.2777, ask: 1.2777, spread: 0, high24h: 1.2777, low24h: 1.2777, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'USD/JPY': { symbol: 'USD/JPY', name: 'USD / JPY', price: 162.08, change24h: 0, prevPrice: 162.08, bid: 162.08, ask: 162.08, spread: 0, high24h: 162.08, low24h: 162.08, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'USD/CHF': { symbol: 'USD/CHF', name: 'USD / CHF', price: 0.8723, change24h: 0, prevPrice: 0.8723, bid: 0.8723, ask: 0.8723, spread: 0, high24h: 0.8723, low24h: 0.8723, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'AUD/USD': { symbol: 'AUD/USD', name: 'AUD / USD', price: 0.6401, change24h: 0, prevPrice: 0.6401, bid: 0.6401, ask: 0.6401, spread: 0, high24h: 0.6401, low24h: 0.6401, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'USD/CAD': { symbol: 'USD/CAD', name: 'USD / CAD', price: 1.4466, change24h: 0, prevPrice: 1.4466, bid: 1.4466, ask: 1.4466, spread: 0, high24h: 1.4466, low24h: 1.4466, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },

  // Commodities & Metals
  'XAU/USD': { symbol: 'XAU/USD', name: 'Gold Bullion', price: 3680.60, change24h: 0, prevPrice: 3680.60, bid: 3680.60, ask: 3680.60, spread: 0, high24h: 3680.60, low24h: 3680.60, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'XAG/USD': { symbol: 'XAG/USD', name: 'Silver Bullion', price: 66.85, change24h: 0, prevPrice: 66.85, bid: 66.85, ask: 66.85, spread: 0, high24h: 66.85, low24h: 66.85, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },
  'USOIL': { symbol: 'USOIL', name: 'WTI Crude Oil', price: 85.70, change24h: 0, prevPrice: 85.70, bid: 85.70, ask: 85.70, spread: 0, high24h: 85.70, low24h: 85.70, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'REGULAR', source: 'Pending Sync' },

  // Indices & Equities
  'US30': { symbol: 'US30', name: 'Dow Jones 30', price: 53138.20, change24h: 0, prevPrice: 53138.20, bid: 53138.20, ask: 53138.20, spread: 0, high24h: 53138.20, low24h: 53138.20, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'NAS100': { symbol: 'NAS100', name: 'Nasdaq 100', price: 26270.15, change24h: 0, prevPrice: 26270.15, bid: 26270.15, ask: 26270.15, spread: 0, high24h: 26270.15, low24h: 26270.15, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'SPX500': { symbol: 'SPX500', name: 'S&P 500', price: 7667.40, change24h: 0, prevPrice: 7667.40, bid: 7667.40, ask: 7667.40, spread: 0, high24h: 7667.40, low24h: 7667.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },

  // Global Equities & Blue-Chip Stocks
  'AAPL': { symbol: 'AAPL', name: 'Apple Inc', price: 314.60, change24h: 0, prevPrice: 314.60, bid: 314.60, ask: 314.60, spread: 0, high24h: 314.60, low24h: 314.60, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'MSFT': { symbol: 'MSFT', name: 'Microsoft Corp', price: 509.14, change24h: 0, prevPrice: 509.14, bid: 509.14, ask: 509.14, spread: 0, high24h: 509.14, low24h: 509.14, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'NVDA': { symbol: 'NVDA', name: 'Nvidia Corp', price: 220.30, change24h: 0, prevPrice: 220.30, bid: 220.30, ask: 220.30, spread: 0, high24h: 220.30, low24h: 220.30, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'TSLA': { symbol: 'TSLA', name: 'Tesla Inc', price: 364.34, change24h: 0, prevPrice: 364.34, bid: 364.34, ask: 364.34, spread: 0, high24h: 364.34, low24h: 364.34, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'AMZN': { symbol: 'AMZN', name: 'Amazon.com Inc', price: 260.13, change24h: 0, prevPrice: 260.13, bid: 260.13, ask: 260.13, spread: 0, high24h: 260.13, low24h: 260.13, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'GOOGL': { symbol: 'GOOGL', name: 'Alphabet Google', price: 337.74, change24h: 0, prevPrice: 337.74, bid: 337.74, ask: 337.74, spread: 0, high24h: 337.74, low24h: 337.74, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'META': { symbol: 'META', name: 'Meta Platforms', price: 570.30, change24h: 0, prevPrice: 570.30, bid: 570.30, ask: 570.30, spread: 0, high24h: 570.30, low24h: 570.30, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'AMD': { symbol: 'AMD', name: 'Advanced Micro Devices', price: 152.40, change24h: 0, prevPrice: 152.40, bid: 152.40, ask: 152.40, spread: 0, high24h: 152.40, low24h: 152.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'NFLX': { symbol: 'NFLX', name: 'Netflix Inc', price: 684.20, change24h: 0, prevPrice: 684.20, bid: 684.20, ask: 684.20, spread: 0, high24h: 684.20, low24h: 684.20, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'PLTR': { symbol: 'PLTR', name: 'Palantir Tech', price: 31.80, change24h: 0, prevPrice: 31.80, bid: 31.80, ask: 31.80, spread: 0, high24h: 31.80, low24h: 31.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'JPM': { symbol: 'JPM', name: 'JPMorgan Chase', price: 214.50, change24h: 0, prevPrice: 214.50, bid: 214.50, ask: 214.50, spread: 0, high24h: 214.50, low24h: 214.50, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'V': { symbol: 'V', name: 'Visa Inc', price: 268.90, change24h: 0, prevPrice: 268.90, bid: 268.90, ask: 268.90, spread: 0, high24h: 268.90, low24h: 268.90, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'BRK.B': { symbol: 'BRK.B', name: 'Berkshire Hathaway', price: 448.20, change24h: 0, prevPrice: 448.20, bid: 448.20, ask: 448.20, spread: 0, high24h: 448.20, low24h: 448.20, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'LLY': { symbol: 'LLY', name: 'Eli Lilly and Co', price: 942.50, change24h: 0, prevPrice: 942.50, bid: 942.50, ask: 942.50, spread: 0, high24h: 942.50, low24h: 942.50, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'DIS': { symbol: 'DIS', name: 'Walt Disney Co', price: 92.40, change24h: 0, prevPrice: 92.40, bid: 92.40, ask: 92.40, spread: 0, high24h: 92.40, low24h: 92.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'BABA': { symbol: 'BABA', name: 'Alibaba Group', price: 82.50, change24h: 0, prevPrice: 82.50, bid: 82.50, ask: 82.50, spread: 0, high24h: 82.50, low24h: 82.50, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'TSM': { symbol: 'TSM', name: 'Taiwan Semi Mfg', price: 168.40, change24h: 0, prevPrice: 168.40, bid: 168.40, ask: 168.40, spread: 0, high24h: 168.40, low24h: 168.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'UBER': { symbol: 'UBER', name: 'Uber Tech', price: 72.80, change24h: 0, prevPrice: 72.80, bid: 72.80, ask: 72.80, spread: 0, high24h: 72.80, low24h: 72.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'AVGO': { symbol: 'AVGO', name: 'Broadcom Inc.', price: 176.80, change24h: 0, prevPrice: 176.80, bid: 176.80, ask: 176.80, spread: 0, high24h: 176.80, low24h: 176.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'ORCL': { symbol: 'ORCL', name: 'Oracle Corp', price: 168.40, change24h: 0, prevPrice: 168.40, bid: 168.40, ask: 168.40, spread: 0, high24h: 168.40, low24h: 168.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'CRM': { symbol: 'CRM', name: 'Salesforce Inc', price: 288.50, change24h: 0, prevPrice: 288.50, bid: 288.50, ask: 288.50, spread: 0, high24h: 288.50, low24h: 288.50, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'INTC': { symbol: 'INTC', name: 'Intel Corp', price: 24.60, change24h: 0, prevPrice: 24.60, bid: 24.60, ask: 24.60, spread: 0, high24h: 24.60, low24h: 24.60, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'QCOM': { symbol: 'QCOM', name: 'QUALCOMM Inc', price: 172.30, change24h: 0, prevPrice: 172.30, bid: 172.30, ask: 172.30, spread: 0, high24h: 172.30, low24h: 172.30, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'ARM': { symbol: 'ARM', name: 'Arm Holdings plc', price: 144.80, change24h: 0, prevPrice: 144.80, bid: 144.80, ask: 144.80, spread: 0, high24h: 144.80, low24h: 144.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'MU': { symbol: 'MU', name: 'Micron Technology', price: 108.40, change24h: 0, prevPrice: 108.40, bid: 108.40, ask: 108.40, spread: 0, high24h: 108.40, low24h: 108.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'ASML': { symbol: 'ASML', name: 'ASML Holding N.V.', price: 842.50, change24h: 0, prevPrice: 842.50, bid: 842.50, ask: 842.50, spread: 0, high24h: 842.50, low24h: 842.50, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'MA': { symbol: 'MA', name: 'Mastercard Inc', price: 492.40, change24h: 0, prevPrice: 492.40, bid: 492.40, ask: 492.40, spread: 0, high24h: 492.40, low24h: 492.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'BAC': { symbol: 'BAC', name: 'Bank of America', price: 41.80, change24h: 0, prevPrice: 41.80, bid: 41.80, ask: 41.80, spread: 0, high24h: 41.80, low24h: 41.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'GS': { symbol: 'GS', name: 'Goldman Sachs', price: 512.60, change24h: 0, prevPrice: 512.60, bid: 512.60, ask: 512.60, spread: 0, high24h: 512.60, low24h: 512.60, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'MS': { symbol: 'MS', name: 'Morgan Stanley', price: 114.20, change24h: 0, prevPrice: 114.20, bid: 114.20, ask: 114.20, spread: 0, high24h: 114.20, low24h: 114.20, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'WMT': { symbol: 'WMT', name: 'Walmart Inc', price: 80.40, change24h: 0, prevPrice: 80.40, bid: 80.40, ask: 80.40, spread: 0, high24h: 80.40, low24h: 80.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'COST': { symbol: 'COST', name: 'Costco Wholesale', price: 892.30, change24h: 0, prevPrice: 892.30, bid: 892.30, ask: 892.30, spread: 0, high24h: 892.30, low24h: 892.30, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'HD': { symbol: 'HD', name: 'The Home Depot', price: 394.50, change24h: 0, prevPrice: 394.50, bid: 394.50, ask: 394.50, spread: 0, high24h: 394.50, low24h: 394.50, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'KO': { symbol: 'KO', name: 'Coca-Cola Co', price: 69.80, change24h: 0, prevPrice: 69.80, bid: 69.80, ask: 69.80, spread: 0, high24h: 69.80, low24h: 69.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'PEP': { symbol: 'PEP', name: 'PepsiCo Inc', price: 172.40, change24h: 0, prevPrice: 172.40, bid: 172.40, ask: 172.40, spread: 0, high24h: 172.40, low24h: 172.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'PG': { symbol: 'PG', name: 'Procter & Gamble', price: 174.20, change24h: 0, prevPrice: 174.20, bid: 174.20, ask: 174.20, spread: 0, high24h: 174.20, low24h: 174.20, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'MCD': { symbol: 'MCD', name: "McDonald's Corp", price: 298.60, change24h: 0, prevPrice: 298.60, bid: 298.60, ask: 298.60, spread: 0, high24h: 298.60, low24h: 298.60, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'NKE': { symbol: 'NKE', name: 'NIKE Inc', price: 82.40, change24h: 0, prevPrice: 82.40, bid: 82.40, ask: 82.40, spread: 0, high24h: 82.40, low24h: 82.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'JNJ': { symbol: 'JNJ', name: 'Johnson & Johnson', price: 162.80, change24h: 0, prevPrice: 162.80, bid: 162.80, ask: 162.80, spread: 0, high24h: 162.80, low24h: 162.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'UNH': { symbol: 'UNH', name: 'UnitedHealth Group', price: 584.20, change24h: 0, prevPrice: 584.20, bid: 584.20, ask: 584.20, spread: 0, high24h: 584.20, low24h: 584.20, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'ABBV': { symbol: 'ABBV', name: 'AbbVie Inc', price: 194.60, change24h: 0, prevPrice: 194.60, bid: 194.60, ask: 194.60, spread: 0, high24h: 194.60, low24h: 194.60, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'MRK': { symbol: 'MRK', name: 'Merck & Co', price: 114.80, change24h: 0, prevPrice: 114.80, bid: 114.80, ask: 114.80, spread: 0, high24h: 114.80, low24h: 114.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'PFE': { symbol: 'PFE', name: 'Pfizer Inc', price: 28.90, change24h: 0, prevPrice: 28.90, bid: 28.90, ask: 28.90, spread: 0, high24h: 28.90, low24h: 28.90, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'ISRG': { symbol: 'ISRG', name: 'Intuitive Surgical', price: 486.40, change24h: 0, prevPrice: 486.40, bid: 486.40, ask: 486.40, spread: 0, high24h: 486.40, low24h: 486.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'VRTX': { symbol: 'VRTX', name: 'Vertex Pharma', price: 472.80, change24h: 0, prevPrice: 472.80, bid: 472.80, ask: 472.80, spread: 0, high24h: 472.80, low24h: 472.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'REGN': { symbol: 'REGN', name: 'Regeneron Pharma', price: 998.50, change24h: 0, prevPrice: 998.50, bid: 998.50, ask: 998.50, spread: 0, high24h: 998.50, low24h: 998.50, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'XOM': { symbol: 'XOM', name: 'Exxon Mobil Corp', price: 121.40, change24h: 0, prevPrice: 121.40, bid: 121.40, ask: 121.40, spread: 0, high24h: 121.40, low24h: 121.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'CVX': { symbol: 'CVX', name: 'Chevron Corp', price: 152.80, change24h: 0, prevPrice: 152.80, bid: 152.80, ask: 152.80, spread: 0, high24h: 152.80, low24h: 152.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'NEE': { symbol: 'NEE', name: 'NextEra Energy', price: 84.20, change24h: 0, prevPrice: 84.20, bid: 84.20, ask: 84.20, spread: 0, high24h: 84.20, low24h: 84.20, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'ENPH': { symbol: 'ENPH', name: 'Enphase Energy', price: 96.40, change24h: 0, prevPrice: 96.40, bid: 96.40, ask: 96.40, spread: 0, high24h: 96.40, low24h: 96.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'FSLR': { symbol: 'FSLR', name: 'First Solar Inc', price: 218.60, change24h: 0, prevPrice: 218.60, bid: 218.60, ask: 218.60, spread: 0, high24h: 218.60, low24h: 218.60, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'CAT': { symbol: 'CAT', name: 'Caterpillar Inc', price: 384.20, change24h: 0, prevPrice: 384.20, bid: 384.20, ask: 384.20, spread: 0, high24h: 384.20, low24h: 384.20, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'BA': { symbol: 'BA', name: 'The Boeing Company', price: 156.40, change24h: 0, prevPrice: 156.40, bid: 156.40, ask: 156.40, spread: 0, high24h: 156.40, low24h: 156.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'LMT': { symbol: 'LMT', name: 'Lockheed Martin', price: 586.40, change24h: 0, prevPrice: 586.40, bid: 586.40, ask: 586.40, spread: 0, high24h: 586.40, low24h: 586.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'GE': { symbol: 'GE', name: 'GE Aerospace', price: 188.60, change24h: 0, prevPrice: 188.60, bid: 188.60, ask: 188.60, spread: 0, high24h: 188.60, low24h: 188.60, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },

  // Growth Leaders
  'APP': { symbol: 'APP', name: 'AppLovin Corporation', price: 368.50, change24h: 0, prevPrice: 368.50, bid: 368.50, ask: 368.50, spread: 0, high24h: 368.50, low24h: 368.50, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'VST': { symbol: 'VST', name: 'Vistra Corp.', price: 158.40, change24h: 0, prevPrice: 158.40, bid: 158.40, ask: 158.40, spread: 0, high24h: 158.40, low24h: 158.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'CEG': { symbol: 'CEG', name: 'Constellation Energy Corp.', price: 274.20, change24h: 0, prevPrice: 274.20, bid: 274.20, ask: 274.20, spread: 0, high24h: 274.20, low24h: 274.20, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'GEV': { symbol: 'GEV', name: 'GE Vernova Inc.', price: 382.60, change24h: 0, prevPrice: 382.60, bid: 382.60, ask: 382.60, spread: 0, high24h: 382.60, low24h: 382.60, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'HOOD': { symbol: 'HOOD', name: 'Robinhood Markets, Inc.', price: 54.80, change24h: 0, prevPrice: 54.80, bid: 54.80, ask: 54.80, spread: 0, high24h: 54.80, low24h: 54.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'RKLB': { symbol: 'RKLB', name: 'Rocket Lab USA, Inc.', price: 28.40, change24h: 0, prevPrice: 28.40, bid: 28.40, ask: 28.40, spread: 0, high24h: 28.40, low24h: 28.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'HIMS': { symbol: 'HIMS', name: 'Hims & Hers Health, Inc.', price: 42.60, change24h: 0, prevPrice: 42.60, bid: 42.60, ask: 42.60, spread: 0, high24h: 42.60, low24h: 42.60, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'CVNA': { symbol: 'CVNA', name: 'Carvana Co.', price: 248.90, change24h: 0, prevPrice: 248.90, bid: 248.90, ask: 248.90, spread: 0, high24h: 248.90, low24h: 248.90, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'AXON': { symbol: 'AXON', name: 'Axon Enterprise, Inc.', price: 618.40, change24h: 0, prevPrice: 618.40, bid: 618.40, ask: 618.40, spread: 0, high24h: 618.40, low24h: 618.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'RDDT': { symbol: 'RDDT', name: 'Reddit, Inc.', price: 164.50, change24h: 0, prevPrice: 164.50, bid: 164.50, ask: 164.50, spread: 0, high24h: 164.50, low24h: 164.50, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'VRT': { symbol: 'VRT', name: 'Vertiv Holdings Co', price: 126.80, change24h: 0, prevPrice: 126.80, bid: 126.80, ask: 126.80, spread: 0, high24h: 126.80, low24h: 126.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'SPOT': { symbol: 'SPOT', name: 'Spotify Technology S.A.', price: 542.30, change24h: 0, prevPrice: 542.30, bid: 542.30, ask: 542.30, spread: 0, high24h: 542.30, low24h: 542.30, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'CRWD': { symbol: 'CRWD', name: 'CrowdStrike Holdings', price: 392.50, change24h: 0, prevPrice: 392.50, bid: 392.50, ask: 392.50, spread: 0, high24h: 392.50, low24h: 392.50, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'ASTS': { symbol: 'ASTS', name: 'AST SpaceMobile, Inc.', price: 31.20, change24h: 0, prevPrice: 31.20, bid: 31.20, ask: 31.20, spread: 0, high24h: 31.20, low24h: 31.20, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'IONQ': { symbol: 'IONQ', name: 'IonQ, Inc.', price: 34.80, change24h: 0, prevPrice: 34.80, bid: 34.80, ask: 34.80, spread: 0, high24h: 34.80, low24h: 34.80, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'ALAB': { symbol: 'ALAB', name: 'Astera Labs, Inc.', price: 112.40, change24h: 0, prevPrice: 112.40, bid: 112.40, ask: 112.40, spread: 0, high24h: 112.40, low24h: 112.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'SMCI': { symbol: 'SMCI', name: 'Super Micro Computer', price: 48.60, change24h: 0, prevPrice: 48.60, bid: 48.60, ask: 48.60, spread: 0, high24h: 48.60, low24h: 48.60, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'SOFI': { symbol: 'SOFI', name: 'SoFi Technologies, Inc.', price: 16.40, change24h: 0, prevPrice: 16.40, bid: 16.40, ask: 16.40, spread: 0, high24h: 16.40, low24h: 16.40, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'TPL': { symbol: 'TPL', name: 'Texas Pacific Land Corp.', price: 1340.00, change24h: 0, prevPrice: 1340.00, bid: 1340.00, ask: 1340.00, spread: 0, high24h: 1340.00, low24h: 1340.00, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'FIX': { symbol: 'FIX', name: 'Comfort Systems USA, Inc.', price: 462.50, change24h: 0, prevPrice: 462.50, bid: 462.50, ask: 462.50, spread: 0, high24h: 462.50, low24h: 462.50, direction: 'flat', isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'USD': { symbol: 'USD', name: 'US Dollar', price: 1.00, change24h: 0, prevPrice: 1.00, bid: 1.00, ask: 1.00, spread: 0, high24h: 1.00, low24h: 1.00, direction: 'flat', isLive: true, lastSyncedAt: Date.now(), marketState: 'REGULAR', source: 'Fiat Peg' },

  // Premier Real Estate Investment Trusts (REITs)
  'PLD': { symbol: 'PLD', name: 'Prologis Inc', category: 'reit', price: 124.50, prevPrice: 124.50, bid: 124.50, ask: 124.50, change24h: 0, direction: 'flat', spread: 0, high24h: 124.50, low24h: 124.50, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'O': { symbol: 'O', name: 'Realty Income Corp', category: 'reit', price: 56.80, prevPrice: 56.80, bid: 56.80, ask: 56.80, change24h: 0, direction: 'flat', spread: 0, high24h: 56.80, low24h: 56.80, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'EQIX': { symbol: 'EQIX', name: 'Equinix Inc', category: 'reit', price: 875.20, prevPrice: 875.20, bid: 875.20, ask: 875.20, change24h: 0, direction: 'flat', spread: 0, high24h: 875.20, low24h: 875.20, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'AMT': { symbol: 'AMT', name: 'American Tower Corp', category: 'reit', price: 225.40, prevPrice: 225.40, bid: 225.40, ask: 225.40, change24h: 0, direction: 'flat', spread: 0, high24h: 225.40, low24h: 225.40, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'SPG': { symbol: 'SPG', name: 'Simon Property Group', category: 'reit', price: 158.30, prevPrice: 158.30, bid: 158.30, ask: 158.30, change24h: 0, direction: 'flat', spread: 0, high24h: 158.30, low24h: 158.30, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'PSA': { symbol: 'PSA', name: 'Public Storage', category: 'reit', price: 312.60, prevPrice: 312.60, bid: 312.60, ask: 312.60, change24h: 0, direction: 'flat', spread: 0, high24h: 312.60, low24h: 312.60, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'DLR': { symbol: 'DLR', name: 'Digital Realty Trust', category: 'reit', price: 154.20, prevPrice: 154.20, bid: 154.20, ask: 154.20, change24h: 0, direction: 'flat', spread: 0, high24h: 154.20, low24h: 154.20, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'WELL': { symbol: 'WELL', name: 'Welltower Inc', category: 'reit', price: 118.90, prevPrice: 118.90, bid: 118.90, ask: 118.90, change24h: 0, direction: 'flat', spread: 0, high24h: 118.90, low24h: 118.90, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'VICI': { symbol: 'VICI', name: 'VICI Properties Inc', category: 'reit', price: 32.40, prevPrice: 32.40, bid: 32.40, ask: 32.40, change24h: 0, direction: 'flat', spread: 0, high24h: 32.40, low24h: 32.40, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'VNQ': { symbol: 'VNQ', name: 'Vanguard Real Estate ETF', category: 'reit', price: 92.10, prevPrice: 92.10, bid: 92.10, ask: 92.10, change24h: 0, direction: 'flat', spread: 0, high24h: 92.10, low24h: 92.10, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },

  // Institutional Exchange-Traded Funds (ETFs)
  'SPY': { symbol: 'SPY', name: 'SPDR S&P 500 ETF Trust', category: 'etf', price: 766.15, prevPrice: 766.15, bid: 766.15, ask: 766.15, change24h: 0, direction: 'flat', spread: 0, high24h: 766.15, low24h: 766.15, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'QQQ': { symbol: 'QQQ', name: 'Invesco QQQ Trust (Nasdaq 100)', category: 'etf', price: 714.78, prevPrice: 714.78, bid: 714.78, ask: 714.78, change24h: 0, direction: 'flat', spread: 0, high24h: 714.78, low24h: 714.78, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'VOO': { symbol: 'VOO', name: 'Vanguard S&P 500 ETF', category: 'etf', price: 704.30, prevPrice: 704.30, bid: 704.30, ask: 704.30, change24h: 0, direction: 'flat', spread: 0, high24h: 704.30, low24h: 704.30, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'VTI': { symbol: 'VTI', name: 'Vanguard Total Stock Market ETF', category: 'etf', price: 377.68, prevPrice: 377.68, bid: 377.68, ask: 377.68, change24h: 0, direction: 'flat', spread: 0, high24h: 377.68, low24h: 377.68, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'DIA': { symbol: 'DIA', name: 'SPDR Dow Jones Industrial Average ETF', category: 'etf', price: 531.98, prevPrice: 531.98, bid: 531.98, ask: 531.98, change24h: 0, direction: 'flat', spread: 0, high24h: 531.98, low24h: 531.98, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'IWM': { symbol: 'IWM', name: 'iShares Russell 2000 ETF', category: 'etf', price: 293.45, prevPrice: 293.45, bid: 293.45, ask: 293.45, change24h: 0, direction: 'flat', spread: 0, high24h: 293.45, low24h: 293.45, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'SMH': { symbol: 'SMH', name: 'VanEck Semiconductor ETF', category: 'etf', price: 555.21, prevPrice: 555.21, bid: 555.21, ask: 555.21, change24h: 0, direction: 'flat', spread: 0, high24h: 555.21, low24h: 555.21, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'SOXX': { symbol: 'SOXX', name: 'iShares Semiconductor ETF', category: 'etf', price: 282.10, prevPrice: 282.10, bid: 282.10, ask: 282.10, change24h: 0, direction: 'flat', spread: 0, high24h: 282.10, low24h: 282.10, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'XLK': { symbol: 'XLK', name: 'Technology Select Sector SPDR', category: 'etf', price: 185.77, prevPrice: 185.77, bid: 185.77, ask: 185.77, change24h: 0, direction: 'flat', spread: 0, high24h: 185.77, low24h: 185.77, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'XLF': { symbol: 'XLF', name: 'Financial Select Sector SPDR', category: 'etf', price: 57.84, prevPrice: 57.84, bid: 57.84, ask: 57.84, change24h: 0, direction: 'flat', spread: 0, high24h: 57.84, low24h: 57.84, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'XLE': { symbol: 'XLE', name: 'Energy Select Sector SPDR', category: 'etf', price: 63.49, prevPrice: 63.49, bid: 63.49, ask: 63.49, change24h: 0, direction: 'flat', spread: 0, high24h: 63.49, low24h: 63.49, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'ARKK': { symbol: 'ARKK', name: 'ARK Innovation ETF', category: 'etf', price: 84.27, prevPrice: 84.27, bid: 84.27, ask: 84.27, change24h: 0, direction: 'flat', spread: 0, high24h: 84.27, low24h: 84.27, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'GLD': { symbol: 'GLD', name: 'SPDR Gold Shares', category: 'etf', price: 406.60, prevPrice: 406.60, bid: 406.60, ask: 406.60, change24h: 0, direction: 'flat', spread: 0, high24h: 406.60, low24h: 406.60, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'SLV': { symbol: 'SLV', name: 'iShares Silver Trust', category: 'etf', price: 59.96, prevPrice: 59.96, bid: 59.96, ask: 59.96, change24h: 0, direction: 'flat', spread: 0, high24h: 59.96, low24h: 59.96, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'TLT': { symbol: 'TLT', name: 'iShares 20+ Year Treasury Bond ETF', category: 'etf', price: 82.32, prevPrice: 82.32, bid: 82.32, ask: 82.32, change24h: 0, direction: 'flat', spread: 0, high24h: 82.32, low24h: 82.32, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'BND': { symbol: 'BND', name: 'Vanguard Total Bond Market ETF', category: 'etf', price: 72.22, prevPrice: 72.22, bid: 72.22, ask: 72.22, change24h: 0, direction: 'flat', spread: 0, high24h: 72.22, low24h: 72.22, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'IBIT': { symbol: 'IBIT', name: 'iShares Bitcoin Trust ETF', category: 'etf', price: 44.50, prevPrice: 44.50, bid: 44.50, ask: 44.50, change24h: 0, direction: 'flat', spread: 0, high24h: 44.50, low24h: 44.50, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' },
  'ETHA': { symbol: 'ETHA', name: 'iShares Ethereum Trust ETF', category: 'etf', price: 18.63, prevPrice: 18.63, bid: 18.63, ask: 18.63, change24h: 0, direction: 'flat', spread: 0, high24h: 18.63, low24h: 18.63, isLive: false, lastSyncedAt: null, marketState: 'CLOSED', source: 'Pending Sync' }
};

function getPrecision(symbol, price) {
  if (symbol === 'PEPE' || symbol === 'SHIB' || price < 0.001) return 8;
  if (price < 0.05) return 6;
  if (symbol.includes('/') && !symbol.includes('JPY') && !symbol.includes('XAU') && !symbol.includes('XAG')) return 4;
  if (price < 2) return 4;
  return 2;
}

// Rolling real-time price snapshots (1 sample/minute, max 25 hours) for genuine 1h/6h/12h lookback deltas
const priceHistory = {};

function recordHistory(sym, price, nowMs) {
  if (!priceHistory[sym]) priceHistory[sym] = [];
  const arr = priceHistory[sym];
  if (arr.length === 0 || nowMs - arr[arr.length - 1].ts >= 60000) {
    arr.push({ ts: nowMs, price });
    const cutoff = nowMs - (25 * 3600 * 1000);
    while (arr.length > 0 && arr[0].ts < cutoff) {
      arr.shift();
    }
  }
}

function computeLookbackChange(arr, currentPrice, nowMs, lookbackMs, fallbackChange) {
  if (!arr || arr.length === 0 || !currentPrice) return fallbackChange;
  const targetTs = nowMs - lookbackMs;
  let ref = null;
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i].ts <= targetTs) {
      ref = arr[i];
      break;
    }
  }
  if (!ref || !ref.price || ref.price <= 0) return fallbackChange;
  return +(((currentPrice - ref.price) / ref.price) * 100).toFixed(2);
}

// Initialize multi-timeframe defaults cleanly
Object.keys(assetPrices).forEach(sym => {
  const item = assetPrices[sym];
  item.change12h = item.change24h || 0;
  item.change6h = item.change24h || 0;
  item.change1h = item.change24h || 0;
});

// ==============================================================================
// 1. LIVE CRYPTO SPOT SYNC (MEXC 24hr Tickers + Binance Vision Fallback)
// ==============================================================================
const CRYPTO_SYMBOL_MAP = {
  'BTCUSDT': 'BTC',
  'ETHUSDT': 'ETH',
  'SOLUSDT': 'SOL',
  'BNBUSDT': 'BNB',
  'XRPUSDT': 'XRP',
  'ADAUSDT': 'ADA',
  'AVAXUSDT': 'AVAX',
  'DOGEUSDT': 'DOGE',
  'LINKUSDT': 'LINK',
  'UNIUSDT': 'UNI',
  'NEARUSDT': 'NEAR',
  'SUIUSDT': 'SUI',
  'PEPEUSDT': 'PEPE',
  'SHIBUSDT': 'SHIB',
  'LTCUSDT': 'LTC',
  'TAOUSDT': 'TAO',
  'RENDERUSDT': 'RENDER',
  'FETUSDT': 'FET',
  'AAVEUSDT': 'AAVE',
  'ARBUSDT': 'ARB',
  'OPUSDT': 'OP',
  'POLUSDT': 'MATIC',
  'APTUSDT': 'APT',
  'PEPE': null,
  'HYPEUSDT': 'HYPE',
  'ONDOUSDT': 'ONDO',
  'BGBUSDT': 'BGB',
  'HBARUSDT': 'HBAR',
  'XLMUSDT': 'XLM',
  'ENAUSDT': 'ENA',
  'VIRTUALUSDT': 'VIRTUAL',
  'WIFUSDT': 'WIF',
  'BONKUSDT': 'BONK',
  'KASUSDT': 'KAS',
  'MANTRAUSDT': 'OM',
  'SEIUSDT': 'SEI',
  'INJUSDT': 'INJ',
  'PENDLEUSDT': 'PENDLE',
  'JUPUSDT': 'JUP',
  'AEROUSDT': 'AERO',
  'WLDUSDT': 'WLD',
  'TRXUSDT': 'TRX'
};

let cryptoSyncPromise = null;

function applyCryptoTicker(target, { last, bid, ask, high, low, chg24, source, nowMs }) {
  const item = assetPrices[target];
  if (!item || !last || isNaN(last) || last <= 0) return;

  const dec = getPrecision(target, last);
  const roundedLast = +last.toFixed(dec);
  const realBid = (bid > 0 && !isNaN(bid)) ? +bid.toFixed(dec) : roundedLast;
  const realAsk = (ask > 0 && !isNaN(ask) && ask >= bid) ? +ask.toFixed(dec) : roundedLast;
  const realHigh = (high > 0 && !isNaN(high)) ? +high.toFixed(dec) : roundedLast;
  const realLow = (low > 0 && !isNaN(low)) ? +low.toFixed(dec) : roundedLast;

  item.prevPrice = item.price;
  item.price = roundedLast;
  item.bid = realBid;
  item.ask = realAsk;
  item.spread = (realAsk >= realBid) ? +(realAsk - realBid).toFixed(dec) : 0;
  item.high24h = realHigh;
  item.low24h = realLow;
  item.change24h = isNaN(chg24) ? 0 : +chg24.toFixed(2);
  item.direction = roundedLast > item.prevPrice ? 'up' : (roundedLast < item.prevPrice ? 'down' : (item.change24h >= 0 ? 'up' : 'down'));
  item.isLive = true;
  item.lastSyncedAt = nowMs;
  item.marketState = 'REGULAR';
  item.source = source;

  recordHistory(target, roundedLast, nowMs);
  const hist = priceHistory[target];
  item.change1h = computeLookbackChange(hist, roundedLast, nowMs, 3600 * 1000, item.change24h);
  item.change6h = computeLookbackChange(hist, roundedLast, nowMs, 6 * 3600 * 1000, item.change24h);
  item.change12h = computeLookbackChange(hist, roundedLast, nowMs, 12 * 3600 * 1000, item.change24h);
}

async function syncRealCryptoPrices() {
  if (cryptoSyncPromise) return cryptoSyncPromise;
  cryptoSyncPromise = (async () => {
    const nowMs = Date.now();
    let updatedCount = 0;

    try {
      const res = await fetch('https://api.mexc.com/api/v3/ticker/24hr', { signal: AbortSignal.timeout(6000) });
      if (res.ok) {
        const tickers = await res.json();
        if (Array.isArray(tickers)) {
          for (const t of tickers) {
            const target = CRYPTO_SYMBOL_MAP[t.symbol];
            if (!target) continue;
            const last = parseFloat(t.lastPrice);
            if (!isNaN(last) && last > 0) {
              applyCryptoTicker(target, {
                last,
                bid: parseFloat(t.bidPrice),
                ask: parseFloat(t.askPrice),
                high: parseFloat(t.highPrice),
                low: parseFloat(t.lowPrice),
                chg24: parseFloat(t.priceChangePercent) * 100, // MEXC reports ratio (-0.0148 -> -1.48%)
                source: 'MEXC Spot',
                nowMs
              });
              updatedCount++;
            }
          }
        }
      }
    } catch (e) {
      // Fallback below if primary exchange timed out or failed
    }

    // Fallback to Binance Vision only if MEXC failed to deliver quotes
    if (updatedCount === 0) {
      try {
        const res = await fetch('https://data-api.binance.vision/api/v3/ticker/24hr', { signal: AbortSignal.timeout(6000) });
        if (res.ok) {
          const tickers = await res.json();
          if (Array.isArray(tickers)) {
            for (const t of tickers) {
              const symKey = t.symbol === 'MATICUSDT' ? 'POLUSDT' : t.symbol;
              const target = CRYPTO_SYMBOL_MAP[symKey];
              if (!target) continue;
              const last = parseFloat(t.lastPrice);
              if (!isNaN(last) && last > 0) {
                applyCryptoTicker(target, {
                  last,
                  bid: parseFloat(t.bidPrice),
                  ask: parseFloat(t.askPrice),
                  high: parseFloat(t.highPrice),
                  low: parseFloat(t.lowPrice),
                  chg24: parseFloat(t.priceChangePercent), // Binance reports percentage (-1.48)
                  source: 'Binance Spot',
                  nowMs
                });
                updatedCount++;
              }
            }
          }
        }
      } catch (e) {}
    }
  })().finally(() => {
    cryptoSyncPromise = null;
  });
  return cryptoSyncPromise;
}

// ==============================================================================
// 2. LIVE EQUITIES, ETFs, REITs, FOREX, INDICES, FUTURES & TON (Yahoo Finance)
// ==============================================================================
const YAHOO_MAP = {
  // Intraday Forex Pairs
  'EURUSD=X': 'EUR/USD',
  'GBPUSD=X': 'GBP/USD',
  'JPY=X': 'USD/JPY',
  'CHF=X': 'USD/CHF',
  'AUDUSD=X': 'AUD/USD',
  'CAD=X': 'USD/CAD',

  // Toncoin USD Spot (not listed on MEXC spot)
  'TON11419-USD': 'TON',

  // Crypto Futures & Spot ETFs / Miners
  'FBTC': 'FBTC',
  'GBTC': 'GBTC',
  'BTC=F': 'BTC-FUT',
  'ETH=F': 'ETH-FUT',
  'MSTR': 'MSTR',
  'COIN': 'COIN',
  'MARA': 'MARA',
  'RIOT': 'RIOT',
  'IBIT': 'IBIT',
  'ETHA': 'ETHA',

  // Commodities & Metals
  'GC=F': 'XAU/USD',
  'SI=F': 'XAG/USD',
  'CL=F': 'USOIL',

  // Indices
  '^DJI': 'US30',
  '^IXIC': 'NAS100',
  '^GSPC': 'SPX500',

  // REITs
  'PLD': 'PLD',
  'O': 'O',
  'EQIX': 'EQIX',
  'AMT': 'AMT',
  'SPG': 'SPG',
  'PSA': 'PSA',
  'DLR': 'DLR',
  'WELL': 'WELL',
  'VICI': 'VICI',
  'VNQ': 'VNQ',

  // Stocks
  'AAPL': 'AAPL',
  'MSFT': 'MSFT',
  'NVDA': 'NVDA',
  'TSLA': 'TSLA',
  'AMZN': 'AMZN',
  'GOOGL': 'GOOGL',
  'META': 'META',
  'AMD': 'AMD',
  'NFLX': 'NFLX',
  'PLTR': 'PLTR',
  'JPM': 'JPM',
  'V': 'V',
  'BRK-B': 'BRK.B',
  'LLY': 'LLY',
  'DIS': 'DIS',
  'BABA': 'BABA',
  'TSM': 'TSM',
  'UBER': 'UBER',
  'AVGO': 'AVGO',
  'ORCL': 'ORCL',
  'CRM': 'CRM',
  'INTC': 'INTC',
  'QCOM': 'QCOM',
  'ARM': 'ARM',
  'MU': 'MU',
  'ASML': 'ASML',
  'MA': 'MA',
  'BAC': 'BAC',
  'GS': 'GS',
  'MS': 'MS',
  'WMT': 'WMT',
  'COST': 'COST',
  'HD': 'HD',
  'KO': 'KO',
  'PEP': 'PEP',
  'PG': 'PG',
  'MCD': 'MCD',
  'NKE': 'NKE',
  'JNJ': 'JNJ',
  'UNH': 'UNH',
  'ABBV': 'ABBV',
  'MRK': 'MRK',
  'PFE': 'PFE',
  'ISRG': 'ISRG',
  'VRTX': 'VRTX',
  'REGN': 'REGN',
  'XOM': 'XOM',
  'CVX': 'CVX',
  'NEE': 'NEE',
  'ENPH': 'ENPH',
  'FSLR': 'FSLR',
  'CAT': 'CAT',
  'BA': 'BA',
  'LMT': 'LMT',
  'GE': 'GE',
  'APP': 'APP',
  'VST': 'VST',
  'CEG': 'CEG',
  'GEV': 'GEV',
  'HOOD': 'HOOD',
  'RKLB': 'RKLB',
  'HIMS': 'HIMS',
  'CVNA': 'CVNA',
  'AXON': 'AXON',
  'RDDT': 'RDDT',
  'VRT': 'VRT',
  'SPOT': 'SPOT',
  'CRWD': 'CRWD',
  'ASTS': 'ASTS',
  'IONQ': 'IONQ',
  'ALAB': 'ALAB',
  'SMCI': 'SMCI',
  'SOFI': 'SOFI',
  'TPL': 'TPL',
  'FIX': 'FIX',

  // ETFs
  'SPY': 'SPY',
  'QQQ': 'QQQ',
  'VOO': 'VOO',
  'VTI': 'VTI',
  'DIA': 'DIA',
  'IWM': 'IWM',
  'SMH': 'SMH',
  'SOXX': 'SOXX',
  'XLK': 'XLK',
  'XLF': 'XLF',
  'XLE': 'XLE',
  'ARKK': 'ARKK',
  'GLD': 'GLD',
  'SLV': 'SLV',
  'TLT': 'TLT',
  'BND': 'BND'
};

function computeYahooLookbackChange(timestamps, closes, currentPrice, lookbackSec, fallbackChange) {
  if (!Array.isArray(timestamps) || !Array.isArray(closes) || timestamps.length === 0) {
    return fallbackChange;
  }
  const latestTs = timestamps[timestamps.length - 1];
  const cutoff = Math.min(Math.floor(Date.now() / 1000), latestTs) - lookbackSec;
  let refPrice = null;
  for (let i = timestamps.length - 1; i >= 0; i--) {
    const c = closes[i];
    if (timestamps[i] <= cutoff && c != null && !isNaN(c) && c > 0) {
      refPrice = c;
      break;
    }
  }
  if (!refPrice) return fallbackChange;
  return +(((currentPrice - refPrice) / refPrice) * 100).toFixed(2);
}

async function fetchYahooChart(ySym) {
  const path = `/v8/finance/chart/${encodeURIComponent(ySym)}?interval=1h&range=2d`;
  const headers = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' };
  for (const host of ['https://query1.finance.yahoo.com', 'https://query2.finance.yahoo.com']) {
    try {
      const res = await fetch(host + path, { headers, signal: AbortSignal.timeout(4500) });
      if (!res.ok) continue;
      const data = await res.json();
      const result = data.chart?.result?.[0];
      if (result && result.meta && result.meta.regularMarketPrice) {
        return result;
      }
    } catch (e) {}
  }
  return null;
}

let yahooSyncPromise = null;

async function syncRealMarketQuotes() {
  if (yahooSyncPromise) return yahooSyncPromise;
  yahooSyncPromise = (async () => {
    const yahooKeys = Object.keys(YAHOO_MAP);
    const CHUNK_SIZE = 8;

    for (let i = 0; i < yahooKeys.length; i += CHUNK_SIZE) {
      const chunk = yahooKeys.slice(i, i + CHUNK_SIZE);
      await Promise.allSettled(chunk.map(async (ySym) => {
        const result = await fetchYahooChart(ySym);
        if (!result) return;

        const target = YAHOO_MAP[ySym];
        const item = assetPrices[target];
        if (!item) return;

        const meta = result.meta;
        const rawPrice = Number(meta.regularMarketPrice);
        if (!rawPrice || isNaN(rawPrice) || rawPrice <= 0) return;

        const dec = getPrecision(target, rawPrice);
        const price = +rawPrice.toFixed(dec);
        const prevClose = Number(meta.regularMarketPreviousClose || meta.previousClose || meta.chartPreviousClose || price);
        const chg24 = prevClose > 0 ? +(((rawPrice - prevClose) / prevClose) * 100).toFixed(2) : 0;

        const dayHigh = Number(meta.regularMarketDayHigh);
        const dayLow = Number(meta.regularMarketDayLow);
        const realHigh = (!isNaN(dayHigh) && dayHigh > 0) ? +dayHigh.toFixed(dec) : price;
        const realLow = (!isNaN(dayLow) && dayLow > 0) ? +dayLow.toFixed(dec) : price;

        const rawBid = Number(meta.bid);
        const rawAsk = Number(meta.ask);
        const hasRealBook = !isNaN(rawBid) && !isNaN(rawAsk) && rawBid > 0 && rawAsk > 0 && rawAsk >= rawBid;
        const realBid = hasRealBook ? +rawBid.toFixed(dec) : price;
        const realAsk = hasRealBook ? +rawAsk.toFixed(dec) : price;
        const realSpread = hasRealBook ? +(realAsk - realBid).toFixed(dec) : 0;

        const timestamps = result.timestamp || [];
        const closes = result.indicators?.quote?.[0]?.close || [];

        item.prevPrice = item.price;
        item.price = price;
        item.bid = realBid;
        item.ask = realAsk;
        item.spread = realSpread;
        item.high24h = realHigh;
        item.low24h = realLow;
        item.change24h = chg24;
        item.change1h = computeYahooLookbackChange(timestamps, closes, rawPrice, 3600, chg24);
        item.change6h = computeYahooLookbackChange(timestamps, closes, rawPrice, 21600, chg24);
        item.change12h = computeYahooLookbackChange(timestamps, closes, rawPrice, 43200, chg24);
        item.direction = price > item.prevPrice ? 'up' : (price < item.prevPrice ? 'down' : (chg24 >= 0 ? 'up' : 'down'));
        item.isLive = true;
        item.lastSyncedAt = Date.now();
        item.marketState = meta.marketState || 'REGULAR';
        item.source = 'Yahoo Finance';
      }));
    }
  })().finally(() => {
    yahooSyncPromise = null;
  });
  return yahooSyncPromise;
}

// Emergency ECB fallback ONLY for Forex pairs if Yahoo intraday feed is not yet live
async function syncRealForexFallback() {
  const fxPairs = ['EUR/USD', 'GBP/USD', 'USD/JPY', 'USD/CHF', 'AUD/USD', 'USD/CAD'];
  const needsFallback = fxPairs.some(sym => assetPrices[sym] && !assetPrices[sym].isLive);
  if (!needsFallback) return;

  try {
    const res = await fetch('https://api.frankfurter.app/latest?from=USD', { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return;
    const data = await res.json();
    const rates = data.rates || {};
    const nowMs = Date.now();

    const applyFx = (sym, val, dec) => {
      const item = assetPrices[sym];
      if (!item || item.isLive || !val || isNaN(val) || val <= 0) return;
      const p = +val.toFixed(dec);
      item.prevPrice = item.price;
      item.price = p;
      item.bid = p;
      item.ask = p;
      item.spread = 0;
      item.high24h = p;
      item.low24h = p;
      item.isLive = true;
      item.lastSyncedAt = nowMs;
      item.source = 'ECB Daily Fallback';
    };

    if (rates.EUR) applyFx('EUR/USD', 1 / rates.EUR, 4);
    if (rates.GBP) applyFx('GBP/USD', 1 / rates.GBP, 4);
    if (rates.JPY) applyFx('USD/JPY', rates.JPY, 2);
    if (rates.CHF) applyFx('USD/CHF', rates.CHF, 4);
    if (rates.AUD) applyFx('AUD/USD', 1 / rates.AUD, 4);
    if (rates.CAD) applyFx('USD/CAD', rates.CAD, 4);
  } catch (e) {}
}

async function syncAllRealFeeds() {
  await Promise.allSettled([
    syncRealCryptoPrices(),
    syncRealMarketQuotes()
  ]);
  await syncRealForexFallback();
}

// Start real-time sync immediately on boot, then refresh crypto (3s) and equities/FX/metals (20s)
Promise.allSettled([
  syncRealCryptoPrices(),
  syncRealMarketQuotes()
]).then(() => syncRealForexFallback()).catch(() => {});

setInterval(() => { syncRealCryptoPrices().catch(() => {}); }, 3000).unref();
setInterval(() => {
  syncRealMarketQuotes().then(() => syncRealForexFallback()).catch(() => {});
}, 20000).unref();

/**
 * Throttled Database Sync & Order Matching Engine (Runs every 5,000ms)
 * Only writes live external market prices into SQLite and checks TP/SL/Stop-Out triggers.
 */
const persistMarketAndCheckOrders = () => {
  // 1. Persist live-synced asset rates into user_crypto_balances
  try {
    const updateStmt = db.prepare('UPDATE user_crypto_balances SET rate_usd = ? WHERE asset_symbol = ?');
    const updateAllRates = db.transaction((keys) => {
      for (const sym of keys) {
        if (assetPrices[sym] && assetPrices[sym].isLive && assetPrices[sym].price > 0) {
          updateStmt.run(assetPrices[sym].price, sym);
        }
      }
    });
    updateAllRates(Object.keys(assetPrices));
  } catch (e) {}

  let hasActiveTrades = false;
  try {
    hasActiveTrades = !!db.prepare("SELECT 1 FROM trades WHERE status IN ('PENDING', 'OPEN') LIMIT 1").get();
  } catch (e) {
    hasActiveTrades = true;
  }
  if (!hasActiveTrades) return;

  // 2. Auto-Trigger Pending Limit Orders
  try {
    const pendingOrders = db.prepare("SELECT * FROM trades WHERE status = 'PENDING'").all();
    if (pendingOrders.length > 0) {
      const triggerStmt = db.prepare("UPDATE trades SET status = 'OPEN', current_price = ?, opened_at = CURRENT_TIMESTAMP WHERE id = ?");
      pendingOrders.forEach(po => {
        const alias = po.symbol.replace('/USDT', '').replace('/USD', '');
        const quote = assetPrices[po.symbol] || assetPrices[alias];
        if (quote && quote.price) {
          const curPrice = quote.price;
          let shouldTrigger = false;
          if (po.type === 'BUY' && curPrice <= po.open_price) {
            shouldTrigger = true;
          } else if (po.type === 'SELL' && curPrice >= po.open_price) {
            shouldTrigger = true;
          }
          if (shouldTrigger) {
            triggerStmt.run(curPrice, po.id);
            try {
              db.prepare("INSERT INTO notifications (user_id, title, message, type) VALUES (?, ?, ?, 'trade')")
                .run(po.user_id, 'Limit Order Triggered', `Pending limit order #${po.id} (${po.symbol} ${po.type}) filled at $${curPrice}`);
            } catch (ne) {}
          }
        }
      });
    }
  } catch (e) {}

  // 3. Automated TP / SL Execution
  try {
    const openTrades = db.prepare("SELECT * FROM trades WHERE status = 'OPEN' AND ((take_profit IS NOT NULL AND take_profit > 0) OR (stop_loss IS NOT NULL AND stop_loss > 0))").all();
    if (openTrades.length > 0) {
      openTrades.forEach(tr => {
        const alias = tr.symbol.replace('/USDT', '').replace('/USD', '');
        const quote = assetPrices[tr.symbol] || assetPrices[alias];
        if (!quote || !quote.price) return;
        const curPrice = quote.price;

        let shouldClose = false;
        let closeReason = '';
        let executionPrice = curPrice;

        if (tr.type === 'BUY') {
          if (tr.take_profit > 0 && curPrice >= tr.take_profit) {
            shouldClose = true;
            closeReason = 'Take Profit Triggered';
            executionPrice = tr.take_profit;
          } else if (tr.stop_loss > 0 && curPrice <= tr.stop_loss) {
            shouldClose = true;
            closeReason = 'Stop Loss Triggered';
            executionPrice = tr.stop_loss;
          }
        } else if (tr.type === 'SELL') {
          if (tr.take_profit > 0 && curPrice <= tr.take_profit) {
            shouldClose = true;
            closeReason = 'Take Profit Triggered';
            executionPrice = tr.take_profit;
          } else if (tr.stop_loss > 0 && curPrice >= tr.stop_loss) {
            shouldClose = true;
            closeReason = 'Stop Loss Triggered';
            executionPrice = tr.stop_loss;
          }
        }

        if (shouldClose) {
          const isForex = tr.symbol.includes('/') && !tr.symbol.includes('BTC') && !tr.symbol.includes('ETH') && !tr.symbol.includes('SOL') && !tr.symbol.includes('XAU') && !tr.symbol.includes('XAG');
          const multiplier = isForex ? 100000 : 1;
          const rawPnl = +((tr.type === 'BUY' ? (executionPrice - tr.open_price) : (tr.open_price - executionPrice)) * tr.lot_size * multiplier).toFixed(2);
          db.prepare(`UPDATE trades SET status = 'CLOSED', close_price = ?, current_price = ?, profit_loss = ?, closed_at = CURRENT_TIMESTAMP WHERE id = ? AND status = 'OPEN'`).run(executionPrice, executionPrice, rawPnl, tr.id);

          const user = db.prepare('SELECT * FROM users WHERE id = ?').get(tr.user_id);
          if (user) {
            const newBal = user.balance + rawPnl;
            const newEquity = (user.equity || user.balance) + rawPnl;
            db.prepare('UPDATE users SET balance = ?, equity = ? WHERE id = ?').run(newBal, newEquity, user.id);
            db.prepare(`INSERT INTO transactions (user_id, type, amount, currency, method, status, reference, description) VALUES (?, 'trade', ?, 'USD', 'STP Settlement', 'completed', ?, ?)`).run(user.id, Math.abs(rawPnl), 'TP-SL-' + tr.id + '-' + Date.now(), `${closeReason} on #${tr.id} (${tr.symbol} ${tr.type}): Realized ${rawPnl >= 0 ? '+$' : '-$'}${Math.abs(rawPnl).toFixed(2)}`);
          }
        }
      });
    }
  } catch (e) {}

  // 4. Stop-Out Margin Liquidation
  try {
    const usersWithTrades = db.prepare("SELECT DISTINCT user_id FROM trades WHERE status = 'OPEN'").all();
    usersWithTrades.forEach(u => {
      const user = db.prepare('SELECT * FROM users WHERE id = ?').get(u.user_id);
      if (!user) return;

      const userTrades = db.prepare("SELECT * FROM trades WHERE user_id = ? AND status = 'OPEN'").all(user.id);
      if (userTrades.length === 0) return;

      let totalUsedMargin = 0;
      let totalFloatingPnl = 0;

      userTrades.forEach(t => {
        totalUsedMargin += (t.lot_size * 100);
        const alias = t.symbol.replace('/USDT', '').replace('/USD', '');
        const quote = assetPrices[t.symbol] || assetPrices[alias];
        const cp = (quote && quote.price) ? quote.price : t.open_price;
        const isForex = t.symbol.includes('/') && !t.symbol.includes('BTC') && !t.symbol.includes('ETH') && !t.symbol.includes('SOL') && !t.symbol.includes('XAU') && !t.symbol.includes('XAG');
        const multiplier = isForex ? 100000 : 1;
        const pnl = (t.type === 'BUY' ? (cp - t.open_price) : (t.open_price - cp)) * t.lot_size * multiplier;
        totalFloatingPnl += pnl;
      });

      const liveEquity = user.balance + totalFloatingPnl;
      const marginLevel = totalUsedMargin > 0 ? (liveEquity / totalUsedMargin) * 100 : 999;

      if (marginLevel < 40 || liveEquity <= 0) {
        let worstTrade = null;
        let worstLoss = 0;

        userTrades.forEach(t => {
          const alias = t.symbol.replace('/USDT', '').replace('/USD', '');
          const quote = assetPrices[t.symbol] || assetPrices[alias];
          const cp = (quote && quote.price) ? quote.price : t.open_price;
          const isForex = t.symbol.includes('/') && !t.symbol.includes('BTC') && !t.symbol.includes('ETH') && !t.symbol.includes('SOL') && !t.symbol.includes('XAU') && !t.symbol.includes('XAG');
          const multiplier = isForex ? 100000 : 1;
          const pnl = +((t.type === 'BUY' ? (cp - t.open_price) : (t.open_price - cp)) * t.lot_size * multiplier).toFixed(2);
          if (pnl < worstLoss) {
            worstLoss = pnl;
            worstTrade = { ...t, curPrice: cp, pnl };
          }
        });

        if (worstTrade) {
          db.prepare(`UPDATE trades SET status = 'CLOSED', close_price = ?, current_price = ?, profit_loss = ?, closed_at = CURRENT_TIMESTAMP WHERE id = ? AND status = 'OPEN'`).run(worstTrade.curPrice, worstTrade.curPrice, worstTrade.pnl, worstTrade.id);
          const updatedBal = Math.max(0, user.balance + worstTrade.pnl);
          db.prepare('UPDATE users SET balance = ?, equity = ? WHERE id = ?').run(updatedBal, updatedBal, user.id);
        }
      }
    });
  } catch (e) {}
};

setInterval(persistMarketAndCheckOrders, 5000).unref();

const getLivePrices = () => {
  const fullMap = { ...assetPrices };

  fullMap['BTC/USDT'] = assetPrices['BTC'];
  fullMap['BTC/USD'] = assetPrices['BTC'];
  fullMap['ETH/USDT'] = assetPrices['ETH'];
  fullMap['ETH/USD'] = assetPrices['ETH'];
  fullMap['SOL/USDT'] = assetPrices['SOL'];
  fullMap['SOL/USD'] = assetPrices['SOL'];
  fullMap['BNB/USDT'] = assetPrices['BNB'];
  fullMap['BNB/USD'] = assetPrices['BNB'];
  fullMap['XRP/USDT'] = assetPrices['XRP'];
  fullMap['XRP/USD'] = assetPrices['XRP'];
  fullMap['ADA/USDT'] = assetPrices['ADA'];
  fullMap['AVAX/USDT'] = assetPrices['AVAX'];
  fullMap['DOGE/USDT'] = assetPrices['DOGE'];
  fullMap['TAO/USDT'] = assetPrices['TAO'];
  fullMap['RENDER/USDT'] = assetPrices['RENDER'];
  fullMap['NEAR/USDT'] = assetPrices['NEAR'];
  fullMap['FET/USDT'] = assetPrices['FET'];
  fullMap['LINK/USDT'] = assetPrices['LINK'];
  fullMap['UNI/USDT'] = assetPrices['UNI'];
  fullMap['AAVE/USDT'] = assetPrices['AAVE'];
  fullMap['ARB/USDT'] = assetPrices['ARB'];
  fullMap['OP/USDT'] = assetPrices['OP'];
  fullMap['MATIC/USDT'] = assetPrices['MATIC'];
  fullMap['SUI/USDT'] = assetPrices['SUI'];
  fullMap['APT/USDT'] = assetPrices['APT'];
  fullMap['TON/USDT'] = assetPrices['TON'];
  fullMap['PEPE/USDT'] = assetPrices['PEPE'];
  fullMap['SHIB/USDT'] = assetPrices['SHIB'];
  fullMap['LTC/USDT'] = assetPrices['LTC'];
  fullMap['LTC/USD'] = assetPrices['LTC'];
  fullMap['HYPE/USDT'] = assetPrices['HYPE'];
  fullMap['HYPE/USD'] = assetPrices['HYPE'];
  fullMap['ONDO/USDT'] = assetPrices['ONDO'];
  fullMap['ONDO/USD'] = assetPrices['ONDO'];
  fullMap['BGB/USDT'] = assetPrices['BGB'];
  fullMap['BGB/USD'] = assetPrices['BGB'];
  fullMap['HBAR/USDT'] = assetPrices['HBAR'];
  fullMap['HBAR/USD'] = assetPrices['HBAR'];
  fullMap['XLM/USDT'] = assetPrices['XLM'];
  fullMap['XLM/USD'] = assetPrices['XLM'];
  fullMap['ENA/USDT'] = assetPrices['ENA'];
  fullMap['ENA/USD'] = assetPrices['ENA'];
  fullMap['VIRTUAL/USDT'] = assetPrices['VIRTUAL'];
  fullMap['VIRTUAL/USD'] = assetPrices['VIRTUAL'];
  fullMap['WIF/USDT'] = assetPrices['WIF'];
  fullMap['WIF/USD'] = assetPrices['WIF'];
  fullMap['BONK/USDT'] = assetPrices['BONK'];
  fullMap['BONK/USD'] = assetPrices['BONK'];
  fullMap['KAS/USDT'] = assetPrices['KAS'];
  fullMap['KAS/USD'] = assetPrices['KAS'];
  fullMap['OM/USDT'] = assetPrices['OM'];
  fullMap['OM/USD'] = assetPrices['OM'];
  fullMap['SEI/USDT'] = assetPrices['SEI'];
  fullMap['SEI/USD'] = assetPrices['SEI'];
  fullMap['INJ/USDT'] = assetPrices['INJ'];
  fullMap['INJ/USD'] = assetPrices['INJ'];
  fullMap['PENDLE/USDT'] = assetPrices['PENDLE'];
  fullMap['PENDLE/USD'] = assetPrices['PENDLE'];
  fullMap['JUP/USDT'] = assetPrices['JUP'];
  fullMap['JUP/USD'] = assetPrices['JUP'];
  fullMap['AERO/USDT'] = assetPrices['AERO'];
  fullMap['AERO/USD'] = assetPrices['AERO'];
  fullMap['WLD/USDT'] = assetPrices['WLD'];
  fullMap['WLD/USD'] = assetPrices['WLD'];
  fullMap['TRX/USDT'] = assetPrices['TRX'];
  fullMap['TRX/USD'] = assetPrices['TRX'];

  return fullMap;
};

module.exports = {
  getLivePrices,
  syncAllRealFeeds
};
