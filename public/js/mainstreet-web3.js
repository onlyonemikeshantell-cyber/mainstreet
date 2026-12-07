/**
 * Mainstreet Capital Exchange — Unified Web3 & WalletConnect v2 Client Module
 * Provides:
 *  1. EIP-6963 multi-wallet discovery (eliminates window.ethereum extension conflicts)
 *  2. Automatic WalletConnect v2 session rehydration across page navigations & reloads
 *  3. Official Reown/WalletConnect relay pairing (no fake non-relay QR fallbacks)
 *  4. Nonce-based personal_sign ownership verification
 *  5. Mobile pending-transaction recovery via localStorage
 */
(function () {
  if (window.MainstreetWeb3) return;

  var PENDING_TX_KEY = 'mainstreet_pending_web3_tx_v1';
  var discoveredMap = new Map();

  // 1. EIP-6963 Multi-Wallet Discovery
  function initEip6963() {
    window.addEventListener('eip6963:announceProvider', function (event) {
      if (!event || !event.detail || !event.detail.info || !event.detail.provider) return;
      var info = event.detail.info;
      discoveredMap.set(info.rdns || info.uuid || info.name, {
        uuid: info.uuid,
        name: info.name,
        icon: info.icon,
        rdns: info.rdns,
        provider: event.detail.provider
      });
      window.dispatchEvent(new CustomEvent('mainstreet:wallets-updated', {
        detail: Array.from(discoveredMap.values())
      }));
    });
    try {
      window.dispatchEvent(new Event('eip6963:requestProvider'));
    } catch (e) {}
  }

  function getDiscoveredWallets() {
    return Array.from(discoveredMap.values());
  }

  function getWcConfig(showModal) {
    var projectId = window.WALLETCONNECT_PROJECT_ID || 'ce5125952af6f7827bb2b0157bb81afb';
    var origin = (window.location && window.location.origin) ? window.location.origin : 'https://mainstreetcapitalx.com';
    return {
      projectId: projectId,
      chains: [1],
      optionalChains: [56, 137, 42161, 8453, 10],
      showQrModal: !!showModal,
      qrModalOptions: {
        themeMode: document.documentElement.classList.contains('dark') ? 'dark' : 'light'
      },
      metadata: {
        name: 'Mainstreet Capital Exchange',
        description: 'Institutional Multi-Asset Trading & Custody Platform',
        url: origin,
        icons: [origin + '/img/brand/mainstreet-logo.png']
      }
    };
  }

  // 2. Auto-Rehydrate Existing WalletConnect v2 Session on Page Load
  async function rehydrateWalletConnect() {
    try {
      if (window.__WC_ACTIVE_PROVIDER__ && window.__WC_ACTIVE_PROVIDER__.session) {
        return window.__WC_ACTIVE_PROVIDER__;
      }
      var WC = window['@walletconnect/ethereum-provider'];
      if (!WC || !WC.EthereumProvider) return null;

      // Only init silently if WalletConnect v2 has persisted session keys in localStorage
      var hasStoredSession = false;
      try {
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i) || '';
          if (k.indexOf('wc@2:client') !== -1 || k.indexOf('wc@2:core') !== -1) {
            hasStoredSession = true;
            break;
          }
        }
      } catch (e) {}
      if (!hasStoredSession) return null;

      var provider = await WC.EthereumProvider.init(getWcConfig(false));
      if (provider && provider.session) {
        window.__WC_ACTIVE_PROVIDER__ = provider;
        provider.on('disconnect', function () {
          window.__WC_ACTIVE_PROVIDER__ = null;
          window.dispatchEvent(new CustomEvent('mainstreet:wc-disconnected'));
        });
        window.dispatchEvent(new CustomEvent('mainstreet:wc-restored', {
          detail: { accounts: provider.accounts || [], chainId: provider.chainId }
        }));
        return provider;
      }
    } catch (err) {
      console.warn('[MainstreetWeb3] WC rehydrate skipped:', err && err.message ? err.message : err);
    }
    return null;
  }

  // 3. Official Reown / WalletConnect v2 Connect (Strictly Real Relay)
  async function connectOfficialWalletConnect() {
    var WC = window['@walletconnect/ethereum-provider'];
    if (!WC || !WC.EthereumProvider) {
      throw new Error('WalletConnect library is still loading. Please try again in a moment.');
    }
    var provider = await WC.EthereumProvider.init(getWcConfig(true));
    if (!provider.session) {
      await provider.connect();
    }
    window.__WC_ACTIVE_PROVIDER__ = provider;
    provider.on('disconnect', function () {
      window.__WC_ACTIVE_PROVIDER__ = null;
      window.dispatchEvent(new CustomEvent('mainstreet:wc-disconnected'));
    });
    var accounts = provider.accounts && provider.accounts.length
      ? provider.accounts
      : await provider.request({ method: 'eth_requestAccounts' });
    if (!accounts || !accounts.length) {
      throw new Error('No wallet account was returned by WalletConnect.');
    }
    var chainHex = '0x' + Number(provider.chainId || 1).toString(16);
    return { provider: provider, address: accounts[0], chainId: chainHex };
  }

  // 4. Resolve Best Available Signing Provider (Active WC -> EIP-6963 -> window.ethereum)
  async function getActiveSigningProvider(preferredWalletName) {
    if (window.__WC_ACTIVE_PROVIDER__ && window.__WC_ACTIVE_PROVIDER__.session) {
      return window.__WC_ACTIVE_PROVIDER__;
    }
    var restored = await rehydrateWalletConnect();
    if (restored && restored.session) return restored;

    var wallets = getDiscoveredWallets();
    if (wallets.length > 0) {
      if (preferredWalletName) {
        var pref = String(preferredWalletName).toLowerCase();
        var matched = wallets.find(function (w) {
          return String(w.name || '').toLowerCase().indexOf(pref) !== -1;
        });
        if (matched) return matched.provider;
      }
      return wallets[0].provider;
    }

    if (window.ethereum) {
      if (Array.isArray(window.ethereum.providers) && window.ethereum.providers.length > 0) {
        if (preferredWalletName) {
          var pLower = String(preferredWalletName).toLowerCase();
          var found = window.ethereum.providers.find(function (p) {
            if (pLower.indexOf('metamask') !== -1 && p.isMetaMask) return true;
            if (pLower.indexOf('coinbase') !== -1 && p.isCoinbaseWallet) return true;
            if (pLower.indexOf('trust') !== -1 && p.isTrust) return true;
            if (pLower.indexOf('rabby') !== -1 && p.isRabby) return true;
            return false;
          });
          if (found) return found;
        }
        return window.ethereum.providers.find(function (p) { return p.isMetaMask; }) || window.ethereum.providers[0];
      }
      return window.ethereum;
    }
    return window.trustwallet?.ethereum || window.trustwallet || window.coinbaseWalletExtension || null;
  }

  // 5. Cryptographic Ownership Proof via Server Nonce + personal_sign
  async function signWalletOwnership(provider, address) {
    var nonceRes = await fetch('/api/wallet/nonce', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ wallet_address: address })
    });
    var nonceData = await nonceRes.json();
    if (!nonceData || !nonceData.success || !nonceData.message || !nonceData.nonce) {
      throw new Error(nonceData?.error || 'Could not initialize wallet verification challenge.');
    }
    var signature = await provider.request({
      method: 'personal_sign',
      params: [nonceData.message, address]
    });
    return { nonce: nonceData.nonce, signature: signature, message: nonceData.message };
  }

  // 6. Pending Transaction Recovery (for Mobile App-Switch Tab Reloads)
  function savePendingTx(payload) {
    try {
      localStorage.setItem(PENDING_TX_KEY, JSON.stringify(Object.assign({ savedAt: Date.now() }, payload)));
    } catch (e) {}
  }

  function getPendingTx() {
    try {
      var raw = localStorage.getItem(PENDING_TX_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      // Expire pending recovery entries after 2 hours
      if (!data || !data.txHash || (Date.now() - Number(data.savedAt || 0) > 2 * 60 * 60 * 1000)) {
        localStorage.removeItem(PENDING_TX_KEY);
        return null;
      }
      return data;
    } catch (e) {
      return null;
    }
  }

  function clearPendingTx() {
    try { localStorage.removeItem(PENDING_TX_KEY); } catch (e) {}
  }

  window.MainstreetWeb3 = {
    getDiscoveredWallets: getDiscoveredWallets,
    rehydrateWalletConnect: rehydrateWalletConnect,
    connectOfficialWalletConnect: connectOfficialWalletConnect,
    getActiveSigningProvider: getActiveSigningProvider,
    signWalletOwnership: signWalletOwnership,
    savePendingTx: savePendingTx,
    getPendingTx: getPendingTx,
    clearPendingTx: clearPendingTx
  };

  initEip6963();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { rehydrateWalletConnect(); });
  } else {
    rehydrateWalletConnect();
  }
})();
