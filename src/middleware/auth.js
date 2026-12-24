const crypto = require('crypto');
const db = require('../db');
const { detectGeoFromRequest } = require('../services/geoService');

const requireAuth = (req, res, next) => {
  if (!req.session.userId) {
    if (req.xhr || req.headers.accept?.includes('application/json') || req.path.startsWith('/api/')) {
      return res.status(401).json({ success: false, error: 'Please login to access this section.' });
    }
    req.session.flash = { error: 'Please login to access this section.' };
    return res.redirect('/login');
  }
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.session.userId);
  if (!user || user.is_active === 0) {
    req.session.destroy(() => {
      res.clearCookie('connect.sid');
      res.redirect('/login');
    });
    return;
  }
  if (user.role !== 'admin') {
    if (user.email_verified === 0) {
      if (req.xhr || req.headers.accept?.includes('application/json') || req.path.startsWith('/api/')) {
        return res.status(403).json({ success: false, error: 'Email verification required.' });
      }
      req.session.flash = { error: 'Step 2 of 4: Please verify your email address to proceed.' };
      return req.session.save(() => res.redirect('/verify-email'));
    }
    const fundingPaths = ['/deposit', '/withdraw', '/api/deposit', '/api/withdraw'];
    const requiresKycNow = fundingPaths.some(p => req.path === p || req.path.startsWith(p + '/'));
    if (user.kyc_status !== 'verified' && requiresKycNow) {
      const msg = user.kyc_status === 'pending'
        ? 'Your identity verification is currently under compliance review. Funding and withdrawals unlock upon approval.'
        : 'Please complete identity verification before making a live deposit or withdrawal.';
      if (req.xhr || req.headers.accept?.includes('application/json') || req.path.startsWith('/api/')) {
        return res.status(403).json({ success: false, error: msg });
      }
      req.session.flash = { error: msg };
      return req.session.save(() => res.redirect('/onboarding/kyc'));
    }
  }
  next();
};

const requireAdmin = (req, res, next) => {
  const effectiveAdminId = req.session.adminId || req.session.userId;
  if (!effectiveAdminId) {
    return res.redirect('/babyoku/login');
  }
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(effectiveAdminId);
  if (!user || user.role !== 'admin' || user.is_active === 0) {
    req.session.flash = { error: 'Access denied. Administrator privileges required.' };
    return res.redirect('/babyoku/login');
  }
  next();
};

const injectUser = (req, res, next) => {
  if (req.session.userId) {
    try {
      const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.session.userId);
      if (user && user.is_active !== 0) {
        res.locals.user = user;
        // Inject or lazily provision retirement custodial subaccounts for seamless subaccount handling
        let retirementAccounts = db.prepare('SELECT * FROM retirement_accounts WHERE user_id = ? ORDER BY id ASC').all(user.id);
        if (!retirementAccounts || retirementAccounts.length === 0) {
          const accNum = 'IRA-' + (80000 + Number(user.id)) + '-' + Math.floor(1000 + Math.random() * 9000);
          try {
            db.prepare(`
              INSERT INTO retirement_accounts (user_id, account_type, account_number, balance, equity, total_contributed, annual_limit, drip_enabled, status)
              VALUES (?, 'roth_ira', ?, 0.00, 0.00, 0.00, 7000.00, 1, 'active')
            `).run(user.id, accNum);
            retirementAccounts = db.prepare('SELECT * FROM retirement_accounts WHERE user_id = ? ORDER BY id ASC').all(user.id);
          } catch (e) {}
        }
        res.locals.retirementAccount = retirementAccounts[0] || null;
        res.locals.retirementAccounts = retirementAccounts || [];
        res.locals.retirementTotalBalance = +(retirementAccounts || []).reduce((s, a) => s + Number(a.balance || 0), 0).toFixed(2);
      } else {
        req.session.userId = null;
        res.locals.user = null;
        res.locals.retirementAccount = null;
        res.locals.retirementAccounts = [];
        res.locals.retirementTotalBalance = 0;
      }
    } catch (e) {
      res.locals.user = null;
      res.locals.retirementAccount = null;
      res.locals.retirementAccounts = [];
      res.locals.retirementTotalBalance = 0;
    }
  } else {
    res.locals.user = null;
    res.locals.retirementAccount = null;
    res.locals.retirementAccounts = [];
    res.locals.retirementTotalBalance = 0;
  }
  res.locals.isImpersonating = !!req.session.adminId;
  res.locals.adminId = req.session.adminId || null;
  res.locals.flash = req.session.flash || {};
  req.session.flash = null;
  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(24).toString('hex');
  }
  res.locals.csrfToken = req.session.csrfToken;
  res.locals.currentPath = req.path;
  res.locals.visitorGeo = detectGeoFromRequest(req);
  res.locals.safeJson = (obj) => {
    return JSON.stringify(obj === undefined ? null : obj)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029');
  };
  next();
};

module.exports = { requireAuth, requireAdmin, injectUser };
