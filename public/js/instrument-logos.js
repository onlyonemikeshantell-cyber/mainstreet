/**
 * Mainstreet Capital Exchange High-Resolution Instrument & Trade Symbol Logo Engine
 * Provides authentic, lightweight, retina-sharp SVG brand icons for all asset classes:
 * Cryptocurrencies, Blue-Chip Equities, Forex Currency Pairs, Precious Metals, Energy & Indices.
 */
(function() {
    // Standardized SVG definitions keyed by canonical uppercase symbol
    const LOGOS = {
        // --- CRYPTOCURRENCIES ---
        'BTC': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#F7931A"/><path fill="#FFF" fill-rule="evenodd" d="M21.7 13.6c.3-2-1.2-3.1-3.3-3.8l.7-2.7-1.6-.4-.7 2.6c-.4-.1-.9-.2-1.3-.3l.7-2.7-1.6-.4-.7 2.7c-.3-.1-.7-.2-1-.3l-2.2-.6-.4 1.8s1.2.3 1.2.3c.7.2.8.7.8 1.1l-.8 3.2c.1 0 .1 0 .2.1l-.2-.1-1.1 4.5c-.1.2-.3.6-.8.4 0 0-1.2-.3-1.2-.3l-.8 1.9 2.1.5c.4.1.8.2 1.1.3l-.7 2.8 1.6.4.7-2.7c.4.1.9.2 1.3.3l-.7 2.7 1.6.4.7-2.8c2.8.5 4.9.3 5.8-2.2.7-2-.03-3.2-1.5-3.9 1.1-.3 1.9-1 2.1-2.5zm-3.7 5.5c-.5 2-3.9.9-5 .6l.9-3.6c1.1.3 4.6.8 4.1 3zm.5-5.6c-.5 1.8-3.3.9-4.3.6l.8-3.2c1 .3 3.9.7 3.5 2.6z"/></svg>`,
        
        'ETH': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#627EEA"/><g fill="#FFF" fill-rule="evenodd"><path fill-opacity=".6" d="M16 4v8.9l7.5 3.3L16 4z"/><path d="M16 4L8.5 16.2l7.5-3.3V4z"/><path fill-opacity=".6" d="M16 21.9v6.1l7.5-10.4L16 21.9z"/><path d="M16 28v-6.1l-7.5-4.3L16 28z"/><path fill-opacity=".2" d="M16 20.5l7.5-4.3L16 12.9v7.6z"/><path fill-opacity=".6" d="M8.5 16.2l7.5 4.3v-7.6l-7.5 3.3z"/></g></svg>`,
        
        'SOL': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#12131A"/><defs><linearGradient id="solG" x1="6" y1="6" x2="26" y2="26" gradientUnits="userSpaceOnUse"><stop stop-color="#00FFA3"/><stop offset="1" stop-color="#DC1FFF"/></linearGradient></defs><path d="M9.8 19.3a.7.7 0 01.5-.2h13.9a.4.4 0 01.3.6l-2.4 2.8a.7.7 0 01-.5.2H7.7a.4.4 0 01-.3-.6l2.4-2.8zm0-9.8a.7.7 0 01.5-.2h13.9a.4.4 0 01.3.6l-2.4 2.8a.7.7 0 01-.5.2H7.7a.4.4 0 01-.3-.6l2.4-2.8zm12.4 5a.7.7 0 01-.5.2H7.8a.4.4 0 01-.3-.6l2.4-2.8a.7.7 0 01.5-.2h13.9a.4.4 0 01.3.6l-2.4 2.8z" fill="url(#solG)"/></svg>`,
        
        'USDT': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#26A17B"/><path fill="#FFF" d="M17.9 14.8v-2.2h5.5V9.4H8.6v3.2h5.5v2.2C8.6 15 4.5 16.2 4.5 17.6c0 1.4 4.1 2.6 9.6 2.8v5.8h3.8v-5.8c5.5-.2 9.6-1.4 9.6-2.8 0-1.4-4.1-2.6-9.6-2.8zm0 4.5c-4.4 0-8.2-.8-8.7-2 0-.2.3-.4.8-.6 1.4-.4 4.5-.7 7.9-.7 3.4 0 6.5.3 7.9.7.5.2.8.4.8.6-.5 1.2-4.3 2-8.7 2z"/></svg>`,
        
        'BNB': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#F3BA2F"/><g fill="#FFF"><path d="M16 6.8l2.9 2.9-6.9 6.9-2.9-2.9L16 6.8zm6.9 6.9l2.9 2.9-2.9 2.9-2.9-2.9 2.9-2.9zM16 20.7l6.9-6.9 2.9 2.9L16 26.5l-9.8-9.8 2.9-2.9 6.9 6.9zM9.1 13.7l2.9 2.9-2.9 2.9-2.9-2.9 2.9-2.9zm6.9-1.9l2.9 2.9-2.9 2.9-2.9-2.9 2.9-2.9z"/></g></svg>`,
        
        'XRP': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#23292F"/><path fill="#FFF" d="M24.7 8.5c-.8 0-1.5.3-2.1.9l-6.6 6.6-6.6-6.6c-.6-.6-1.3-.9-2.1-.9s-1.5.3-2.1.9c-1.2 1.2-1.2 3.1 0 4.2l8.7 8.7c.6.6 1.3.9 2.1.9s1.5-.3 2.1-.9l8.7-8.7c1.2-1.2 1.2-3.1 0-4.2-.6-.6-1.3-.9-2.1-.9z"/></svg>`,
        
        'ADA': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0033AD"/><circle cx="16" cy="16" r="5" fill="#FFF"/><circle cx="16" cy="7" r="1.5" fill="#FFF"/><circle cx="16" cy="25" r="1.5" fill="#FFF"/><circle cx="7" cy="16" r="1.5" fill="#FFF"/><circle cx="25" cy="16" r="1.5" fill="#FFF"/><circle cx="9.6" cy="9.6" r="1.2" fill="#FFF"/><circle cx="22.4" cy="22.4" r="1.2" fill="#FFF"/><circle cx="9.6" cy="22.4" r="1.2" fill="#FFF"/><circle cx="22.4" cy="9.6" r="1.2" fill="#FFF"/></svg>`,
        
        'AVAX': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#E84142"/><path fill="#FFF" fill-rule="evenodd" d="M19.7 18.5L15.3 11c-.7-1.1-2-1.1-2.7 0L8.2 20.3c-.6 1.1 0 2.2 1.3 2.2h4.5c.7 0 1.3-.4 1.7-1l4-3zm2.5-3.2l2.4 4.3c.7 1.1.2 2.2-1.1 2.2h-3.6c-.7 0-1.4-.4-1.7-1.1l-1.3-2.3 2.8-5c.6-1.1 1.9-1.1 2.5 1.9z"/></svg>`,
        
        'DOGE': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#C2A633"/><path fill="#FFF" d="M11 9h5.6c4.6 0 7.4 3 7.4 7s-2.8 7-7.4 7H11V9zm3.8 11.2h2.2c2.4 0 3.8-1.5 3.8-4.2s-1.4-4.2-3.8-4.2h-2.2v8.4zm-4.8-4.7h13v1.8H10v-1.8z"/></svg>`,
        
        'TAO': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0A0A0C"/><circle cx="16" cy="16" r="6.5" stroke="#FFF" stroke-width="2.5"/><path d="M16 6v7m0 6v7M6 16h7m6 0h7" stroke="#FFF" stroke-width="2.5" stroke-linecap="round"/></svg>`,
        
        'LINK': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#375BD2"/><path fill="#FFF" fill-rule="evenodd" d="M16 6l7.8 4.5v9L16 24l-7.8-4.5v-9L16 6zm4.8 11.7l-4.8 2.8-4.8-2.8v-5.4l4.8-2.8 4.8 2.8v5.4z"/></svg>`,
        
        'UNI': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#FF007A"/><path fill="#FFF" d="M18.8 8.8c.8-1.4 2.6-1.5 3.4-.2.8 1.3.1 3-.9 4.1l-2.5 2.5 3.5-.8c1.6-.4 2.8.9 2.5 2.4-.3 1.5-1.8 2.4-3.3 2.1l-4.5-1 1.8 4.2c.6 1.5-.4 3.1-2 3.1-1.3 0-2.3-.9-2.7-2.1l-1.9-5.7-3.8 3.8c-1.1 1.1-2.9.7-3.4-.7-.5-1.5.3-3.1 1.7-3.6l5.2-1.9-4.8-1.8c-1.5-.6-1.9-2.5-.9-3.6 1.1-1.1 2.9-.9 3.8.4l3.5 4.8 1.5-4.4c.5-1.4 2.2-2.3 3.3-1.5z"/></svg>`,
        
        'SUI': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#2A82E4"/><path fill="#FFF" d="M16 6c-4.2 6.5-6.8 10.8-6.8 14.5 0 3.7 3 6.8 6.8 6.8s6.8-3.1 6.8-6.8C22.8 16.8 20.2 12.5 16 6zm0 17.5c-2 0-3.5-1.6-3.5-3.5 0-1.8 1.3-4.2 3.5-7.5 2.2 3.3 3.5 5.7 3.5 7.5 0 1.9-1.5 3.5-3.5 3.5z"/></svg>`,
        
        'TON': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0098EA"/><path fill="#FFF" fill-rule="evenodd" d="M23.5 11.2L16 6.8 8.5 11.2v9.6l7.5 4.4 7.5-4.4v-9.6zm-2 2.3l-5.5 8.2v-11.4l5.5 3.2zm-11 0l5.5-3.2v11.4l-5.5-8.2z"/></svg>`,
        
        'NEAR': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#111"/><path d="M22.5 8.5h-2.8L12.5 19v-10.5H9.5v15h2.8l7.2-10.5V23.5h3z" fill="#FFF"/></svg>`,
        
        'LTC': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#345D9D"/><path fill="#FFF" d="M13 8h3v8.5l4-1.5-.7 2.2-3.3 1.3V21h7.5V24H10v-3l3-1.2v-2.2l-3 1.2.7-2.2 2.3-.9V8z"/></svg>`,

        'RENDER': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#E51B24"/><circle cx="16" cy="16" r="7" stroke="#FFF" stroke-width="2.5"/><circle cx="16" cy="16" r="3" fill="#FFF"/></svg>`,

        'FET': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#1D2A44"/><circle cx="12" cy="12" r="2.5" fill="#00D2FF"/><circle cx="20" cy="12" r="2.5" fill="#00D2FF"/><circle cx="16" cy="20" r="3" fill="#00D2FF"/><path d="M12 12l4 8 4-8M12 12h8" stroke="#00D2FF" stroke-width="1.5"/></svg>`,

        'AAVE': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#2EBAC6"/><path d="M16 7l-7.5 18h3.8l1.8-4.5h7.8l1.8 4.5h3.8L20 7h-4zm0 6l2.6 6h-5.2L16 13z" fill="#FFF"/></svg>`,

        'ARB': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#28A0F0"/><path d="M16 6l8 14h-4.5l-3.5-6.5-3.5 6.5H8l8-14z" fill="#FFF"/><path d="M13 18l3-5.5 3 5.5h-6z" fill="#12AAFF"/></svg>`,

        'OP': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#FF0420"/><text x="16" y="20.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="10" font-weight="900" fill="#FFF" text-anchor="middle">OP</text></svg>`,

        'MATIC': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#8247E5"/><path d="M20.5 13.5l-4.5-2.6-4.5 2.6v5.2l4.5 2.6 4.5-2.6v-5.2z" stroke="#FFF" stroke-width="2.5" stroke-linejoin="round"/></svg>`,

        'APT': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#000"/><path d="M7 11h18M9 16h14M11 21h10" stroke="#2DD4BF" stroke-width="2.5" stroke-linecap="round"/></svg>`,

        'PEPE': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#478E3E"/><circle cx="12" cy="13" r="3.5" fill="#FFF"/><circle cx="20" cy="13" r="3.5" fill="#FFF"/><circle cx="12" cy="13" r="1.5" fill="#000"/><circle cx="20" cy="13" r="1.5" fill="#000"/><path d="M9 20c3 3 11 3 14 0" stroke="#B83A3A" stroke-width="2.5" stroke-linecap="round"/></svg>`,

        'SHIB': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#FFA409"/><path d="M16 8l4 6 5-2-2 7 3 5-7 1-3 3-3-3-7-1 3-5-2-7 5 2 4-6z" fill="#E44C27"/><circle cx="12.5" cy="18" r="1.5" fill="#000"/><circle cx="19.5" cy="18" r="1.5" fill="#000"/><path d="M14.5 22h3l-1.5 2-1.5-2z" fill="#000"/></svg>`,

        'DOT': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#E6007A"/><ellipse cx="16" cy="8.5" rx="3.2" ry="2.1" fill="#FFF"/><ellipse cx="16" cy="23.5" rx="3.2" ry="2.1" fill="#FFF"/><ellipse cx="9.5" cy="12.2" rx="3.2" ry="2.1" transform="rotate(-60 9.5 12.2)" fill="#FFF"/><ellipse cx="22.5" cy="19.8" rx="3.2" ry="2.1" transform="rotate(-60 22.5 19.8)" fill="#FFF"/><ellipse cx="9.5" cy="19.8" rx="3.2" ry="2.1" transform="rotate(60 9.5 19.8)" fill="#FFF"/><ellipse cx="22.5" cy="12.2" rx="3.2" ry="2.1" transform="rotate(60 22.5 12.2)" fill="#FFF"/></svg>`,

        'HYPE': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#072723"/><path d="M23.5 16c0 3.3-2.1 5.6-4.7 5.6-2 0-3.2-1.4-4.2-2.7-.8-1.1-1.6-2.1-2.6-2.1-1.3 0-2.1 1.2-2.1 2.7 0 1.4.8 2.4 1.8 2.6-.7.5-1.6.7-2.4.5-1.9-.5-3-2.5-3-5.2 0-3.2 2-5.8 4.7-5.8 2 0 3.2 1.3 4.2 2.6.9 1.2 1.7 2.2 2.7 2.2 1.4 0 2.3-1.2 2.3-2.8 0-1.5-.9-2.5-2-2.7.7-.5 1.7-.7 2.6-.4 1.8.6 2.7 2.7 2.7 5.5z" fill="#97FCE4"/></svg>`,

        'ONDO': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0A0F1E"/><path d="M8.5 16a7.5 7.5 0 0115 0h-2.6a4.9 4.9 0 00-9.8 0H8.5z" fill="#FFF"/><path d="M11 19.2c1.4 1.4 3.1 2.2 5 2.2s3.6-.8 5-2.2" stroke="#FFF" stroke-width="2.2" stroke-linecap="round"/><path d="M13.2 16a2.8 2.8 0 015.6 0" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/><line x1="9" y1="22.8" x2="23" y2="22.8" stroke="#FFF" stroke-width="1.8" stroke-linecap="round"/></svg>`,

        'BGB': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0B131B"/><path d="M13.8 8.5L21 15.7l-3.2 3.2-7.2-7.2 3.2-3.2z" fill="#00F0FF"/><path d="M18.2 23.5L11 16.3l3.2-3.2 7.2 7.2-3.2 3.2z" fill="#00C4D4"/></svg>`,

        'HBAR': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0B0B0D"/><path d="M10.5 8.5h2.4v15h-2.4v-15zm8.6 0h2.4v15h-2.4v-15zM12.9 13h6.2v2h-6.2v-2zm0 4h6.2v2h-6.2v-2z" fill="#FFF"/></svg>`,

        'XLM': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0E1117"/><circle cx="16" cy="16" r="6" stroke="#FFF" stroke-width="1.8"/><path d="M7.5 19.5l17-8.5M7.5 22.5l17-8.5" stroke="#FFF" stroke-width="1.8" stroke-linecap="round"/></svg>`,

        'ENA': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0C0D10"/><circle cx="16" cy="16" r="9.5" stroke="#CBD5E1" stroke-width="1.4"/><path d="M11.5 11.5h9l-4.5 4.5 4.5 4.5h-9l4.5-4.5-4.5-4.5z" stroke="#FFF" stroke-width="1.8" stroke-linejoin="round"/></svg>`,

        'VIRTUAL': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0B1F26"/><path d="M9.5 10.5l6.5 12.5 6.5-12.5h-3.2L16 17.2l-3.3-6.7H9.5z" fill="#44E5C2"/><circle cx="16" cy="9.5" r="2" fill="#A7F3D0"/></svg>`,

        'WIF': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#D97B66"/><path d="M8.5 17c0-5 3.3-8.5 7.5-8.5s7.5 3.5 7.5 8.5H8.5z" fill="#F4A5AE"/><rect x="7.5" y="16.2" width="17" height="3.6" rx="1.8" fill="#E88995"/><circle cx="13" cy="22.5" r="1.3" fill="#2B1B17"/><circle cx="19" cy="22.5" r="1.3" fill="#2B1B17"/><path d="M14.8 24.4h2.4l-1.2 1.4-1.2-1.4z" fill="#2B1B17"/></svg>`,

        'BONK': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#F97316"/><circle cx="16" cy="16" r="11.5" fill="#FDE047"/><path d="M11 10.5l2.5 3.5h5l2.5-3.5 1 6c0 3.5-2.7 6-6 6s-6-2.5-6-6l1-6z" fill="#EA580C"/><circle cx="13.5" cy="16.5" r="1.3" fill="#1C1917"/><circle cx="18.5" cy="16.5" r="1.3" fill="#1C1917"/><path d="M14.6 19.2h2.8l-1.4 1.5-1.4-1.5z" fill="#1C1917"/></svg>`,

        'KAS': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#13201F"/><circle cx="16" cy="16" r="10.5" stroke="#49EACB" stroke-width="1.8"/><path d="M12.5 10v12m0-6l6-5.5m-4 4l5 7.5" stroke="#49EACB" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

        'OM': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#1F122B"/><path d="M9 21.5L13 11l3 5.5L19 11l4 10.5h-2.8l-1.8-5.2L16 20.5l-2.4-4.2-1.8 5.2H9z" fill="#FF97D6"/><circle cx="16" cy="9" r="1.8" fill="#F472B6"/></svg>`,

        'SEI': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#9E1F24"/><path d="M10 12.5c3-2.5 9-2.5 12 0M8.5 16.5c4-3 11-3 15 0M10.5 20.5c3-2.2 8-2.2 11 0" stroke="#FFF" stroke-width="2.3" stroke-linecap="round"/></svg>`,

        'INJ': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0A101F"/><path d="M16 7.5a8.5 8.5 0 017.8 11.8c-.9-3.6-3.7-6-7.3-6.5-1.8-.3-3.4.3-4.6 1.2A8.5 8.5 0 0116 7.5z" fill="#00C2FF"/><path d="M16 24.5a8.5 8.5 0 01-7.8-11.8c.9 3.6 3.7 6 7.3 6.5 1.8.3 3.4-.3 4.6-1.2A8.5 8.5 0 0116 24.5z" fill="#3B82F6"/></svg>`,

        'PENDLE': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0A1931"/><path d="M16 7v11.5" stroke="#60A5FA" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="20.5" r="3.5" fill="#FFF"/><path d="M9.5 15.5a8.5 8.5 0 0013 0" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="2 2"/></svg>`,

        'JUP': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0E1726"/><defs><linearGradient id="jupG" x1="7" y1="8" x2="25" y2="24" gradientUnits="userSpaceOnUse"><stop stop-color="#19FB9B"/><stop offset="1" stop-color="#C7F284"/></linearGradient></defs><path d="M8.5 13c4.5-3 10.5-3 15 0" stroke="url(#jupG)" stroke-width="2.6" stroke-linecap="round"/><path d="M7.5 17.2c5.2-3.2 11.8-3.2 17 0" stroke="url(#jupG)" stroke-width="2.6" stroke-linecap="round"/><path d="M10.5 21.4c3.5-2 7.5-2 11 0" stroke="url(#jupG)" stroke-width="2.4" stroke-linecap="round"/></svg>`,

        'AERO': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0052FF"/><path d="M7.5 18.5c3.5-5.5 11.5-8.5 17-6.5-3.2 2.4-6.2 5.4-8.5 9-2.8-1.6-5.5-2.3-8.5-2.5z" fill="#FFF"/><path d="M10 21.5c3.8-1.8 8.2-2.2 12.5-1.2" stroke="#93C5FD" stroke-width="2" stroke-linecap="round"/></svg>`,

        'WLD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#111111"/><circle cx="16" cy="16" r="8.5" stroke="#FFF" stroke-width="2.1"/><path d="M10.5 16h13.8M16 11.5a4.5 4.5 0 000 9h7.5" stroke="#FFF" stroke-width="2" stroke-linecap="round"/></svg>`,

        'TRX': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#EB0029"/><path d="M8.5 9.5l15.5 2.7-8.7 12.3-6.8-15zm2.8 2.2l4.1 8.8 5.2-7.3-9.3-1.5z" fill="#FFF"/></svg>`,

        // --- EQUITIES & STOCKS ---
        'AAPL': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#1D1D1F"/><path d="M19.9 16.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.9-1.4-.1-2.8.8-3.5.8-.8 0-1.9-.8-3.1-.8-1.6 0-3.1.9-3.9 2.4-1.7 2.9-.4 7.2 1.2 9.6.8 1.1 1.7 2.4 3 2.3 1.2 0 1.6-.7 3.1-.7s1.8.7 3.1.7c1.3 0 2.1-1.1 2.9-2.3.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.5-1-2.7-3.9zM17.8 10c.6-.8 1.1-1.9.9-3-.9.1-2.1.6-2.7 1.4-.6.7-1.1 1.8-.9 2.9 1 .1 2.1-.5 2.7-1.3z" fill="#FFF"/></svg>`,

        'NVDA': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#121417"/><path d="M16 7c-5 0-9 4-9 9s4 9 9 9c3.8 0 7-2.3 8.3-5.6h-2.5c-1.1 2.1-3.3 3.6-5.8 3.6-3.6 0-6.6-2.9-6.6-6.6 0-3.6 3-6.6 6.6-6.6 2.4 0 4.5 1.3 5.6 3.2h2.5C23.7 9.8 20.1 7 16 7zm0 4.5c-2.5 0-4.5 2-4.5 4.5s2 4.5 4.5 4.5c1.8 0 3.3-1 4-2.5h-2.4c-.4.6-1 1-1.6 1-1.1 0-2-.9-2-2s.9-2 2-2c.7 0 1.2.4 1.6 1h2.4c-.7-1.5-2.2-2.5-4-2.5z" fill="#76B900"/></svg>`,

        'MSFT': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><rect width="32" height="32" rx="16" fill="#F8FAFC"/><g transform="translate(8, 8)"><rect x="0" y="0" width="7.2" height="7.2" fill="#F25022"/><rect x="8.8" y="0" width="7.2" height="7.2" fill="#7FBA00"/><rect x="0" y="8.8" width="7.2" height="7.2" fill="#00A4EF"/><rect x="8.8" y="8.8" width="7.2" height="7.2" fill="#FFB900"/></g></svg>`,

        'TSLA': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#E82127"/><path d="M16 10.3c2.4 0 4.8.4 6.8 1.1l.5-1.9c-2.4-.8-4.9-1.2-7.3-1.2s-4.9.4-7.3 1.2l.5 1.9c2-.7 4.4-1.1 6.8-1.1zm7.4 2.8l-.9 1.7c-2-.6-4.2-.9-6.5-.9s-4.5.3-6.5.9l-.9-1.7c2.3-.7 4.8-1.1 7.4-1.1s5.1.4 7.4 1.1zm-8.4 4.5v7.2h2v-7.2l3.4-3.9h-8.8l3.4 3.9z" fill="#FFF"/></svg>`,

        'AMZN': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#232F3E"/><path d="M16 9.5a5.5 5.5 0 00-5.5 5.5c0 3 2.5 5.5 5.5 5.5s5.5-2.5 5.5-5.5-2.5-5.5-5.5-5.5zm0 8.5c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z" fill="#FFF"/><path d="M8.5 21.5c4.5 2.5 10.5 2.5 15 0 .3-.2.6.1.4.4-2.3 2.3-7.7 3.5-11.5 2.1-1.5-.6-3-1.5-4.2-2.8-.2-.3.1-.6.3-.3z" fill="#FF9900"/></svg>`,

        'GOOGL': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><rect width="32" height="32" rx="16" fill="#FFF"/><path d="M23.6 16.3c0-.6-.1-1.1-.2-1.6H16v3.1h4.3c-.2 1-.7 1.8-1.5 2.4v2h2.5c1.4-1.3 2.3-3.3 2.3-5.9z" fill="#4285F4"/><path d="M16 24c2.2 0 4-.7 5.3-1.9l-2.5-2c-.7.5-1.7.8-2.8.8-2.1 0-4-1.4-4.6-3.4H8.7v2c1.4 2.7 4.1 4.5 7.3 4.5z" fill="#34A853"/><path d="M11.4 17.5c-.2-.5-.3-1-.3-1.5s.1-1 .3-1.5v-2H8.7c-.6 1.1-.9 2.3-.9 3.5s.3 2.4.9 3.5l2.7-2z" fill="#FBBC05"/><path d="M16 11.2c1.2 0 2.3.4 3.1 1.2l2.3-2.3C20 8.9 18.2 8.2 16 8.2c-3.2 0-6 1.8-7.3 4.5l2.7 2c.6-2 2.5-3.5 4.6-3.5z" fill="#EA4335"/></svg>`,

        'META': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0668E1"/><path d="M22.5 11.5c-1.3 0-2.5.8-3.3 2-.6-.9-1.6-1.8-2.7-2-.3 0-.6 0-.8.1-1.2.3-2.2 1.2-2.8 2-1-.9-2.1-1.6-3.4-1.6C7.4 12 6 13.5 6 15.6c0 2.8 2.5 5.4 5.3 5.4 1.7 0 3.1-.9 4.1-2.1.2-.2.4-.5.6-.8.2.3.4.6.6.8 1 1.2 2.4 2.1 4.1 2.1 2.8 0 5.3-2.6 5.3-5.4 0-2.1-1.4-4.1-3.5-4.1zm-13 7.3c-1.7 0-3.1-1.6-3.1-3.2 0-1.2.9-2.1 2.1-2.1.9 0 1.9.8 2.8 2.1-1 2.1-1.5 3.2-1.8 3.2zm13 0c-.3 0-.8-1.1-1.8-3.2.9-1.3 1.9-2.1 2.8-2.1 1.2 0 2.1.9 2.1 2.1 0 1.6-1.4 3.2-3.1 3.2z" fill="#FFF"/></svg>`,

        'AMD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#000"/><path d="M8 8h16v16H8V8zm4 4v8h8v-8h-8zm2 2h4v4h-4v-4z" fill="#ED1C24"/><path d="M18 10l4 4-4 4v-2.5l-1.5-1.5 1.5-1.5V10z" fill="#00B355"/></svg>`,

        'JPM': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0054A6"/><path d="M16 8l5.7 2.3v5.7L16 18.3 10.3 16v-5.7L16 8zm0 2.2l-3.8 1.5v3.8l3.8 1.5 3.8-1.5v-3.8L16 10.2z" fill="#FFF"/><path d="M14 18.5h4v5h-4z" fill="#FFF" fill-opacity=".7"/></svg>`,

        'BRK.B': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0C2340"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6" font-weight="900" fill="#FFF" text-anchor="middle">BRK</text></svg>`,

        'LLY': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#D51900"/><text x="16" y="20" font-family="serif" font-size="8.5" font-weight="bold" font-style="italic" fill="#FFF" text-anchor="middle">Lilly</text></svg>`,

        'TSM': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#003366"/><rect x="8" y="8" width="16" height="16" rx="3" stroke="#D32F2F" stroke-width="1.5"/><circle cx="16" cy="16" r="4.5" fill="#D32F2F"/><text x="16" y="17.8" font-family="sans-serif" font-size="4" font-weight="900" fill="#FFF" text-anchor="middle">TSMC</text></svg>`,

        'ASML': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#001A70"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="7" font-weight="800" fill="#FFF" text-anchor="middle" letter-spacing="0.5">ASML</text></svg>`,

        'JNJ': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#D51900"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="7" font-weight="800" fill="#FFF" text-anchor="middle">J&J</text></svg>`,

        'PG': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#003CAE"/><text x="16" y="19.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="8.5" font-weight="900" fill="#FFF" text-anchor="middle">P&G</text></svg>`,

        'PEP': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#FFF"/><path d="M16 4C9.4 4 4 9.4 4 16c0 1.5.3 3 1 4.5l8.5-3.5c4-1.6 8.5 1.5 8.5 6 0 1-.3 2-.7 2.8C25.5 23.5 28 20 28 16c0-6.6-5.4-12-12-12z" fill="#C9002B"/><path d="M16 28c6.6 0 12-5.4 12-12 0-1.5-.3-3-1-4.5l-8.5 3.5c-4 1.6-8.5-1.5-8.5-6 0-1 .3-2 .7-2.8C6.5 8.5 4 12 4 16c0 6.6 5.4 12 12 12z" fill="#004B93"/></svg>`,

        'ABBV': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#000E54"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6" font-weight="800" fill="#29B6F6" text-anchor="middle">abbvie</text></svg>`,

        'NFLX': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#111"/><path d="M11 7h2.8v18H11V7zm7.2 0H21v18h-2.8V7zm-7.2 0h2.8l7.2 18h-2.8L11 7z" fill="#E50914"/></svg>`,

        'PLTR': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#1B1F23"/><circle cx="16" cy="14" r="5" stroke="#FFF" stroke-width="2"/><path d="M16 19v6m-4 0h8" stroke="#FFF" stroke-width="2" stroke-linecap="round"/></svg>`,

        'V': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#1A1F71"/><text x="16" y="20.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" font-weight="900" font-style="italic" fill="#FFF" text-anchor="middle">VISA</text></svg>`,

        'DIS': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0B1A42"/><path d="M10 20c4-6 8-6 12 0" stroke="#4DA2FF" stroke-width="2" stroke-linecap="round"/><text x="16" y="16" font-family="serif" font-size="9" font-weight="bold" fill="#FFF" text-anchor="middle">Disney</text></svg>`,

        'BABA': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#FF6000"/><text x="16" y="20" font-family="'Plus Jakarta Sans', sans-serif" font-size="10" font-weight="900" fill="#FFF" text-anchor="middle">Alibaba</text></svg>`,

        'UBER': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#000"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="800" fill="#FFF" text-anchor="middle">UBER</text></svg>`,

        'NEE': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#2E7D32"/><path d="M16 8l4 6h-3v10h-2V14h-3l4-6z" fill="#76FF03"/></svg>`,

        'ENPH': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#EF6C00"/><circle cx="16" cy="16" r="5" fill="#FFF"/><path d="M16 6v3m0 14v3M6 16h3m14 0h3" stroke="#FFF" stroke-width="2" stroke-linecap="round"/></svg>`,

        'FSLR': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#F57F17"/><g stroke="#FFF" stroke-width="1.5"><rect x="9" y="9" width="14" height="14" rx="2"/><path d="M9 16h14M16 9v14"/></g></svg>`,

        'AVGO': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#CC092F"/><path d="M7 18c4.5-6 13.5-6 18 0" stroke="#FFF" stroke-width="2.5" stroke-linecap="round"/><text x="16" y="22.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="5.5" font-weight="900" fill="#FFF" text-anchor="middle">AVGO</text></svg>`,

        'ORCL': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#F80000"/><rect x="7" y="12" width="18" height="8" rx="4" stroke="#FFF" stroke-width="2.2"/></svg>`,

        'CRM': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#00A1E0"/><path d="M11 20.5h10.5a3.5 3.5 0 00.5-7 5 5 0 00-9.6-1.2A3.8 3.8 0 0011 20.5z" fill="#FFF"/><text x="16" y="18.2" font-family="'Plus Jakarta Sans', sans-serif" font-size="4.8" font-weight="900" fill="#00A1E0" text-anchor="middle">CRM</text></svg>`,

        'INTC': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0068B5"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">intel</text></svg>`,

        'QCOM': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#3253DC"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.2" font-weight="900" fill="#FFF" text-anchor="middle">QCOM</text></svg>`,

        'ARM': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0091BD"/><text x="16" y="19.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="8.5" font-weight="900" fill="#FFF" text-anchor="middle">arm</text></svg>`,

        'MU': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#005596"/><text x="16" y="19.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="9" font-weight="900" fill="#FFF" text-anchor="middle">MU</text></svg>`,

        'MA': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#141413"/><circle cx="13" cy="16" r="6" fill="#EB001B"/><circle cx="19" cy="16" r="6" fill="#F79E1B" fill-opacity=".88"/></svg>`,

        'BAC': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#012169"/><path d="M9 13l7-3 7 3M9 17l7-3 7 3M9 21l7-3 7 3" stroke="#E31837" stroke-width="2" stroke-linecap="round"/></svg>`,

        'GS': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#7399C6"/><text x="16" y="20" font-family="serif" font-size="10.5" font-weight="900" fill="#FFF" text-anchor="middle">GS</text></svg>`,

        'MS': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#002B51"/><text x="16" y="20" font-family="'Plus Jakarta Sans', sans-serif" font-size="9.5" font-weight="900" fill="#FFF" text-anchor="middle">MS</text></svg>`,

        'COIN': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0052FF"/><path d="M19.8 13.5a4.5 4.5 0 100 5h3.2a7.5 7.5 0 110-5h-3.2z" fill="#FFF"/></svg>`,

        'MSTR': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#D9232E"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="900" fill="#FFF" text-anchor="middle">MSTR</text></svg>`,

        'WMT': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0071CE"/><path d="M16 7v4m0 10v4M8.2 11.5l3.5 2m8.6 5l3.5 2M8.2 20.5l3.5-2m8.6-5l3.5-2" stroke="#FFC220" stroke-width="2.4" stroke-linecap="round"/></svg>`,

        'COST': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#E31837"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.8" font-weight="900" font-style="italic" fill="#FFF" text-anchor="middle">COST</text></svg>`,

        'HD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#F96302"/><text x="16" y="20" font-family="'Plus Jakarta Sans', sans-serif" font-size="10" font-weight="900" fill="#FFF" text-anchor="middle">HD</text></svg>`,

        'KO': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#F40009"/><text x="16" y="19.5" font-family="serif" font-size="8.5" font-weight="bold" font-style="italic" fill="#FFF" text-anchor="middle">Coke</text></svg>`,

        'MCD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#DA291C"/><path d="M9.5 22V13c0-2.5 1.5-4 3.2-4s3.3 1.8 3.3 4.5V22m0-8.5c0-2.7 1.6-4.5 3.3-4.5s3.2 1.5 3.2 4v9" stroke="#FFC72C" stroke-width="2.4" stroke-linecap="round"/></svg>`,

        'NKE': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#111"/><path d="M10.5 13.5c-1.5 2.2-1.8 4.6-.3 5.6 1.5 1 4.2.2 13.3-4.6-6.2 1.8-10.2 2.4-11.6 1.3-1-.8-.9-1.5-1.4-2.3z" fill="#FFF"/></svg>`,

        'UNH': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#002677"/><text x="16" y="19.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">UNH</text></svg>`,

        'MRK': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#00857C"/><text x="16" y="19.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">MRK</text></svg>`,

        'PFE': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0000C9"/><text x="16" y="19.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" font-style="italic" fill="#FFF" text-anchor="middle">Pfizer</text></svg>`,

        'ISRG': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0F206C"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.8" font-weight="900" fill="#FFF" text-anchor="middle">ISRG</text></svg>`,

        'VRTX': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#5C2D91"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="900" fill="#FFF" text-anchor="middle">VRTX</text></svg>`,

        'REGN': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#005695"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="900" fill="#FFF" text-anchor="middle">REGN</text></svg>`,

        'XOM': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#EE3124"/><text x="16" y="19.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.2" font-weight="900" fill="#FFF" text-anchor="middle">Exxon</text></svg>`,

        'CVX': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0054A6"/><path d="M9 12l7 3.5L23 12v3.5L16 19l-7-3.5V12z" fill="#00AEEF"/><path d="M9 16.5l7 3.5 7-3.5V20l-7 3.5L9 20v-3.5z" fill="#ED1C24"/></svg>`,

        'CAT': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#111"/><path d="M11 21l5-5 5 5H11z" fill="#FFCD11"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="900" fill="#FFF" text-anchor="middle">CAT</text></svg>`,

        'BA': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0033A1"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.2" font-weight="900" font-style="italic" fill="#FFF" text-anchor="middle">BOEING</text></svg>`,

        'LMT': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#002F6C"/><path d="M18 8l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" fill="#00A3E0"/></svg>`,

        'GE': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0870D8"/><circle cx="16" cy="16" r="12" stroke="#FFF" stroke-width="1.5"/><text x="16" y="19.5" font-family="serif" font-size="9.5" font-weight="bold" font-style="italic" fill="#FFF" text-anchor="middle">GE</text></svg>`,

        // --- TOP-PERFORMING US STOCKS (2024-2026 LEADERS) ---
        'APP': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0B6EFD"/><path d="M16 7.5l8 13.5H8l8-13.5z" stroke="#FFF" stroke-width="2.2" stroke-linejoin="round"/><path d="M12.2 18.5L16 12l3.8 6.5h-7.6z" fill="#93C5FD"/></svg>`,

        'VST': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0B2241"/><path d="M9.5 10l6.5 13 6.5-13h-3.3L16 16.8 12.8 10H9.5z" fill="#F97316"/><path d="M17.2 8.5l-2.8 4.2h2.2l-1.6 3.5" stroke="#FDE047" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

        'CEG': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0033A0"/><circle cx="16" cy="16" r="7.5" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="3 2"/><path d="M16 8.5l1.6 5.9 5.9 1.6-5.9 1.6-1.6 5.9-1.6-5.9-5.9-1.6 5.9-1.6L16 8.5z" fill="#FFF"/></svg>`,

        'GEV': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#005A43"/><circle cx="16" cy="16" r="11.5" stroke="#4ADE80" stroke-width="1.6"/><text x="16" y="19.2" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">GEV</text></svg>`,

        'HOOD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#00C805"/><path d="M21.5 8.5c-5.5.8-9.5 4.8-11 10.5l-1 4.5 4.2-1.2c4.8-1.4 8.2-5.6 8.8-11.2l-.2-2.2-.8-.4zm-7.8 9.2l4.6-4.6" stroke="#0B120C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="#FFF"/></svg>`,

        'RKLB': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#111318"/><path d="M16 6.5c2.6 2.8 4 6.3 4 10.2v3.3l-4-2-4 2v-3.3c0-3.9 1.4-7.4 4-10.2z" fill="#FFF"/><path d="M12 18.5l-3 2.8v2.2l3-1.4m8-3.6l3 2.8v2.2l-3-1.4" stroke="#E11D48" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="13.5" r="1.6" fill="#E11D48"/></svg>`,

        'HIMS': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#C86D51"/><text x="16" y="19.8" font-family="serif" font-size="8.8" font-weight="700" fill="#FFF8F0" text-anchor="middle">hims</text></svg>`,

        'CVNA': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#00AED9"/><path d="M16 7.5a7 7 0 00-7 7c0 4.8 7 10.5 7 10.5s7-5.7 7-10.5a7 7 0 00-7-7zm0 9.5a2.8 2.8 0 110-5.6 2.8 2.8 0 010 5.6z" fill="#FFF"/></svg>`,

        'AXON': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0D0E11"/><path d="M16 7.5L24 22h-3.6l-4.4-8.2L11.6 22H8l8-14.5z" fill="#FFD100"/><path d="M13.3 19.5h5.4" stroke="#FFD100" stroke-width="2" stroke-linecap="round"/></svg>`,

        'RDDT': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#FF4500"/><ellipse cx="16" cy="18.2" rx="7.2" ry="5.2" fill="#FFF"/><circle cx="10.2" cy="16" r="1.8" fill="#FFF"/><circle cx="21.8" cy="16" r="1.8" fill="#FFF"/><circle cx="13.5" cy="17.8" r="1.2" fill="#FF4500"/><circle cx="18.5" cy="17.8" r="1.2" fill="#FF4500"/><path d="M13.5 20.6c1.4 1 3.6 1 5 0" stroke="#FF4500" stroke-width="1.3" stroke-linecap="round"/><path d="M16 13l1.5-4 3.5.8" stroke="#FFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="21.5" cy="10" r="1.4" fill="#FFF"/></svg>`,

        'VRT': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#18181B"/><path d="M9 10l7 13 7-13h-3.4L16 17 12.4 10H9z" fill="#FF6900"/><path d="M12.5 10l3.5 6.5L19.5 10" stroke="#FFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

        'SPOT': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#1DB954"/><path d="M9.5 12.8c4.2-1.2 9.4-.9 13.2 1.2M10.5 16.5c3.5-1 7.8-.7 11 1M11.6 20c2.8-.8 6.2-.5 8.8.8" stroke="#FFF" stroke-width="2.2" stroke-linecap="round"/></svg>`,

        'CRWD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#111111"/><path d="M7.5 14.5c4.5-3.2 10.5-4.5 17-3.5-3.2 2.2-5.8 4.8-7.5 8.5l-2.5-3.2-7 1.2 4.8-3H7.5z" fill="#E01F3D"/><path d="M11 21.5l5.5-3.2 5.5 2.2" stroke="#FFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

        'ASTS': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0A1A3A"/><ellipse cx="16" cy="16" rx="10" ry="4.2" transform="rotate(-25 16 16)" stroke="#38BDF8" stroke-width="1.8"/><circle cx="16" cy="16" r="3.5" fill="#FFF"/><circle cx="23.2" cy="12.5" r="1.5" fill="#38BDF8"/></svg>`,

        'IONQ': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#1E1B4B"/><circle cx="16" cy="15.5" r="6.8" stroke="#38BDF8" stroke-width="2.2"/><circle cx="16" cy="15.5" r="2.2" fill="#A855F7"/><path d="M19.5 19l4 4" stroke="#FFF" stroke-width="2.2" stroke-linecap="round"/></svg>`,

        'ALAB': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0B1D3A"/><path d="M16 7.5l7.5 15h-3.3l-1.6-3.4h-5.2l-1.6 3.4H8.5l7.5-15zm0 5.5l-1.7 3.8h3.4L16 13z" fill="#00C4E8"/></svg>`,

        'SMCI': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#005BAC"/><rect x="8.5" y="10" width="15" height="3" rx="1.2" fill="#FFF"/><rect x="8.5" y="14.5" width="15" height="3" rx="1.2" fill="#93C5FD"/><rect x="8.5" y="19" width="15" height="3" rx="1.2" fill="#FFF"/></svg>`,

        'SOFI': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#00A2C7"/><circle cx="12.2" cy="10.8" r="2.2" fill="#FFF"/><circle cx="19.8" cy="10.8" r="2.2" fill="#FFF" fill-opacity=".45"/><circle cx="12.2" cy="16" r="2.2" fill="#FFF"/><circle cx="19.8" cy="16" r="2.2" fill="#FFF"/><circle cx="12.2" cy="21.2" r="2.2" fill="#FFF" fill-opacity=".45"/><circle cx="19.8" cy="21.2" r="2.2" fill="#FFF"/></svg>`,

        'TPL': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#14332B"/><path d="M16 7.5l1.8 3.8 4.2.5-3.1 2.9.8 4.1-3.7-2-3.7 2 .8-4.1-3.1-2.9 4.2-.5L16 7.5z" fill="#D4AF37"/><text x="16" y="25" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.2" font-weight="900" fill="#FFF" text-anchor="middle">TPL</text></svg>`,

        'FIX': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0F3D6E"/><rect x="7.5" y="10.5" width="17" height="11" rx="3" stroke="#F97316" stroke-width="1.6"/><text x="16" y="18.6" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">FIX</text></svg>`,

        // --- COMMODITIES & METALS ---
        'XAU/USD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><defs><linearGradient id="goldG" x1="6" y1="6" x2="26" y2="26" gradientUnits="userSpaceOnUse"><stop stop-color="#FFE082"/><stop offset=".4" stop-color="#FFB300"/><stop offset="1" stop-color="#FF8F00"/></linearGradient></defs><circle cx="16" cy="16" r="16" fill="#1C180A"/><rect x="6" y="10" width="20" height="12" rx="2.5" fill="url(#goldG)"/><path d="M8 12.5h16v1H8zm0 5h16v1H8z" fill="#FFF" fill-opacity=".35"/><text x="16" y="17.8" font-family="'Plus Jakarta Sans', sans-serif" font-size="5.5" font-weight="900" fill="#3E2723" text-anchor="middle" letter-spacing="0.5">GOLD</text></svg>`,

        'XAG/USD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><defs><linearGradient id="silvG" x1="6" y1="6" x2="26" y2="26" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF"/><stop offset=".5" stop-color="#CFD8DC"/><stop offset="1" stop-color="#90A4AE"/></linearGradient></defs><circle cx="16" cy="16" r="16" fill="#14181B"/><rect x="6" y="10" width="20" height="12" rx="2.5" fill="url(#silvG)"/><path d="M8 12.5h16v1H8zm0 5h16v1H8z" fill="#000" fill-opacity=".15"/><text x="16" y="17.8" font-family="'Plus Jakarta Sans', sans-serif" font-size="5" font-weight="900" fill="#263238" text-anchor="middle" letter-spacing="0.5">SILVER</text></svg>`,

        'USOIL': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#211202"/><path d="M16 6c-4.5 6-8 11.5-8 15.5 0 4.4 3.6 8 8 8s8-3.6 8-8c0-4-3.5-9.5-8-15.5z" fill="#FF8F00"/><path d="M16 10c-3 4.5-5.5 8.5-5.5 11.5 0 3 2.5 5.5 5.5 5.5s5.5-2.5 5.5-5.5C21.5 18.5 19 14.5 16 10z" fill="#111"/></svg>`,

        'UKOIL': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0D1F2D"/><path d="M16 6c-4.5 6-8 11.5-8 15.5 0 4.4 3.6 8 8 8s8-3.6 8-8c0-4-3.5-9.5-8-15.5z" fill="#00A4EF"/><path d="M16 10c-3 4.5-5.5 8.5-5.5 11.5 0 3 2.5 5.5 5.5 5.5s5.5-2.5 5.5-5.5C21.5 18.5 19 14.5 16 10z" fill="#051421"/></svg>`,

        'NATGAS': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#001824"/><path d="M16 6c-3 5-6 10-6 14 0 3.3 2.7 6 6 6s6-2.7 6-6c0-4-3-9-6-14z" fill="#00E5FF"/><path d="M16 13c-1.5 3-3 6-3 8.5 0 1.7 1.3 3 3 3s3-1.3 3-3c0-2.5-1.5-5.5-3-8.5z" fill="#FFF"/></svg>`,

        'XPT/USD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#1A202C"/><rect x="6" y="10" width="20" height="12" rx="2" fill="#E2E8F0"/><text x="16" y="18" font-family="'Plus Jakarta Sans', sans-serif" font-size="5" font-weight="900" fill="#2D3748" text-anchor="middle">PLATINUM</text></svg>`,

        // --- FOREX CURRENCY PAIRS ---
        'EUR/USD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="12.5" cy="16" r="9.5" fill="#003399"/><circle cx="19.5" cy="16" r="9.5" fill="#B22234"/><text x="11" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFCC00" text-anchor="middle">€</text><text x="21" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">$</text></svg>`,

        'GBP/USD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="12.5" cy="16" r="9.5" fill="#012169"/><circle cx="19.5" cy="16" r="9.5" fill="#B22234"/><text x="11" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">£</text><text x="21" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">$</text></svg>`,

        'USD/JPY': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="12.5" cy="16" r="9.5" fill="#B22234"/><circle cx="19.5" cy="16" r="9.5" fill="#FFF" stroke="#E2E8F0"/><text x="11" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">$</text><text x="21" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#BC002D" text-anchor="middle">¥</text></svg>`,

        'USD/CHF': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="12.5" cy="16" r="9.5" fill="#B22234"/><circle cx="19.5" cy="16" r="9.5" fill="#D52B1E"/><text x="11" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">$</text><path d="M19.5 12.5v7m-3.5-3.5h7" stroke="#FFF" stroke-width="2" stroke-linecap="round"/></svg>`,

        'AUD/USD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="12.5" cy="16" r="9.5" fill="#001435"/><circle cx="19.5" cy="16" r="9.5" fill="#B22234"/><text x="11" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="6" font-weight="900" fill="#FFF" text-anchor="middle">A$</text><text x="21" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">$</text></svg>`,

        'USD/CAD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="12.5" cy="16" r="9.5" fill="#B22234"/><circle cx="19.5" cy="16" r="9.5" fill="#FF0000"/><text x="11" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">$</text><text x="21" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="6" font-weight="900" fill="#FFF" text-anchor="middle">C$</text></svg>`,

        'NZD/USD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="12.5" cy="16" r="9.5" fill="#001435"/><circle cx="19.5" cy="16" r="9.5" fill="#B22234"/><text x="11" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="5.5" font-weight="900" fill="#FFF" text-anchor="middle">NZ$</text><text x="21" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">$</text></svg>`,

        'USD/SGD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="12.5" cy="16" r="9.5" fill="#B22234"/><circle cx="19.5" cy="16" r="9.5" fill="#ED2939"/><text x="11" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">$</text><text x="21" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="6" font-weight="900" fill="#FFF" text-anchor="middle">S$</text></svg>`,

        'EUR/GBP': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="12.5" cy="16" r="9.5" fill="#003399"/><circle cx="19.5" cy="16" r="9.5" fill="#012169"/><text x="11" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFCC00" text-anchor="middle">€</text><text x="21" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">£</text></svg>`,

        'EUR/JPY': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="12.5" cy="16" r="9.5" fill="#003399"/><circle cx="19.5" cy="16" r="9.5" fill="#FFF" stroke="#E2E8F0"/><text x="11" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFCC00" text-anchor="middle">€</text><text x="21" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#BC002D" text-anchor="middle">¥</text></svg>`,

        'GBP/JPY': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="12.5" cy="16" r="9.5" fill="#012169"/><circle cx="19.5" cy="16" r="9.5" fill="#FFF" stroke="#E2E8F0"/><text x="11" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">£</text><text x="21" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.5" font-weight="900" fill="#BC002D" text-anchor="middle">¥</text></svg>`,

        // --- INDICES & ETFS ---
        'SPX500': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0A1E3F"/><path d="M9 21l4.5-5 3.5 3.5 6-7.5" stroke="#00FFA3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 12h4v4" stroke="#00FFA3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="16" y="10" font-family="'Plus Jakarta Sans', sans-serif" font-size="4.2" font-weight="900" fill="#FFF" text-anchor="middle">S&P 500</text></svg>`,

        'NAS100': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#002D72"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="900" fill="#00A4EF" text-anchor="middle">NDX</text></svg>`,

        'US30': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#1B365D"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="900" fill="#FFF" text-anchor="middle">DOW</text></svg>`,

        'GER40': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#1A1A1A"/><rect x="8" y="10" width="16" height="4" fill="#000"/><rect x="8" y="14" width="16" height="4" fill="#DD0000"/><rect x="8" y="18" width="16" height="4" fill="#FFCE00"/><text x="16" y="18" font-family="'Plus Jakarta Sans', sans-serif" font-size="6" font-weight="900" fill="#FFF" text-anchor="middle">DAX</text></svg>`,

        'UK100': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#012169"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="900" fill="#FFF" text-anchor="middle">FTSE</text></svg>`,

        'JPN225': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#FFF" stroke="#E2E8F0"/><circle cx="16" cy="16" r="6" fill="#BC002D"/><text x="16" y="18" font-family="'Plus Jakarta Sans', sans-serif" font-size="4.5" font-weight="900" fill="#FFF" text-anchor="middle">N225</text></svg>`,

        'SPY': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0A2540"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="7" font-weight="900" fill="#635BFF" text-anchor="middle">SPY</text></svg>`,

        'QQQ': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#004685"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="7" font-weight="900" fill="#00C9FF" text-anchor="middle">QQQ</text></svg>`,

        'VOO': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#990000"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="7" font-weight="900" fill="#FFF" text-anchor="middle">VOO</text></svg>`,

        'VTI': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#990000"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="7" font-weight="900" fill="#FFF" text-anchor="middle">VTI</text></svg>`,

        'DIA': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#0F2B48"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="7" font-weight="900" fill="#FFF" text-anchor="middle">DIA</text></svg>`,

        'IWM': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#C5221F"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="900" fill="#FFF" text-anchor="middle">IWM</text></svg>`,

        'IBIT': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#000"/><path d="M12 8h8v16h-8z" stroke="#F7931A" stroke-width="1.5"/><text x="16" y="18" font-family="'Plus Jakarta Sans', sans-serif" font-size="5" font-weight="900" fill="#FFF" text-anchor="middle">IBIT</text></svg>`,

        'ETHA': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#1C1F2E"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="5.5" font-weight="900" fill="#627EEA" text-anchor="middle">ETHA</text></svg>`,

        'GLD': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#FFB300"/><rect x="8" y="11" width="16" height="10" rx="2" fill="#FFE082"/><text x="16" y="18" font-family="'Plus Jakarta Sans', sans-serif" font-size="6" font-weight="900" fill="#3E2723" text-anchor="middle">GLD</text></svg>`,

        'SLV': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#90A4AE"/><rect x="8" y="11" width="16" height="10" rx="2" fill="#ECEFF1"/><text x="16" y="18" font-family="'Plus Jakarta Sans', sans-serif" font-size="6" font-weight="900" fill="#263238" text-anchor="middle">SLV</text></svg>`,

        'SMH': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#1A365D"/><rect x="9" y="9" width="14" height="14" rx="2" stroke="#48BB78" stroke-width="1.5"/><text x="16" y="18" font-family="'Plus Jakarta Sans', sans-serif" font-size="5.5" font-weight="900" fill="#FFF" text-anchor="middle">SMH</text></svg>`,

        'SOXX': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#002D62"/><rect x="8" y="8" width="16" height="16" rx="2" stroke="#00C9FF" stroke-width="1.5"/><text x="16" y="18.5" font-family="'Plus Jakarta Sans', sans-serif" font-size="5" font-weight="900" fill="#FFF" text-anchor="middle">SOXX</text></svg>`,

        'XLK': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#1E1B4B"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="900" fill="#818CF8" text-anchor="middle">XLK</text></svg>`,

        'XLF': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#064E3B"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="900" fill="#34D399" text-anchor="middle">XLF</text></svg>`,

        'XLE': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#78350F"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="900" fill="#FBBF24" text-anchor="middle">XLE</text></svg>`,

        'ARKK': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#581C87"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="5" font-weight="900" fill="#E879F9" text-anchor="middle">ARKK</text></svg>`,

        'TLT': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#1E293B"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6.5" font-weight="900" fill="#94A3B8" text-anchor="middle">TLT</text></svg>`,

        'BND': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#881337"/><text x="16" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-size="6" font-weight="900" fill="#FDA4AF" text-anchor="middle">BND</text></svg>`,

        'ICLN': `<svg viewBox="0 0 32 32" class="w-full h-full" fill="none"><circle cx="16" cy="16" r="16" fill="#2E7D32"/><path d="M16 8c-4 5-6 9-6 12 0 3.3 2.7 6 6 6s6-2.7 6-6c0-3-2-7-6-12z" fill="#76FF03"/><text x="16" y="24" font-family="'Plus Jakarta Sans', sans-serif" font-size="4" font-weight="900" fill="#FFF" text-anchor="middle">CLEAN</text></svg>`
    };

    // Category Palette Generator for dynamic fallback badges
    function getFallbackColors(sym, category) {
        const c = (category || '').toLowerCase();
        if (c === 'crypto' || sym.includes('BTC') || sym.includes('ETH')) {
            return { bg: 'from-amber-500/15 to-orange-500/15', text: 'text-amber-500 dark:text-amber-400', border: 'border-amber-500/30' };
        }
        if (c === 'forex' || sym.includes('/')) {
            return { bg: 'from-emerald-500/15 to-teal-500/15', text: 'text-emerald-500 dark:text-emerald-400', border: 'border-emerald-500/30' };
        }
        if (c === 'commodities' || sym.startsWith('X') || sym.includes('OIL')) {
            return { bg: 'from-yellow-500/15 to-amber-600/15', text: 'text-amber-600 dark:text-amber-300', border: 'border-amber-500/30' };
        }
        if (c === 'indices' || sym.includes('100') || sym.includes('500') || sym.includes('30')) {
            return { bg: 'from-indigo-500/15 to-purple-500/15', text: 'text-indigo-500 dark:text-indigo-300', border: 'border-indigo-500/30' };
        }
        if (c === 'etf' || c === 'etfs') {
            return { bg: 'from-cyan-500/15 to-blue-500/15', text: 'text-cyan-600 dark:text-cyan-400', border: 'border-cyan-500/30' };
        }
        return { bg: 'from-blue-500/15 to-indigo-500/15', text: 'text-blue-500 dark:text-blue-400', border: 'border-blue-500/30' };
    }

    /**
     * Primary Global Export: getInstrumentLogo
     * @param {string} rawSymbol - e.g. "BTC", "BTC/USD", "NVDA", "AAPL"
     * @param {string} [category] - e.g. "crypto", "stocks", "forex", "commodities"
     * @param {string} [extraClass] - Tailwind classes for container, defaults to "w-7 h-7"
     * @returns {string} HTML string of SVG or high-end squircle emblem
     */
    // Official High-Resolution Local Crypto Logos (/public/img/crypto/*.png — 63 verified genuine PNGs)
    const CRYPTO_IMG_SET = new Set(['AAVE', 'ADA', 'AERO', 'ALGO', 'APT', 'ARB', 'ATOM', 'AVAX', 'BCH', 'BGB', 'BNB', 'BONK', 'BTC', 'CRO', 'CRV', 'DAI', 'DOGE', 'DOT', 'ENA', 'ETC', 'ETH', 'FET', 'FIL', 'FLOKI', 'FTM', 'HBAR', 'HYPE', 'ICP', 'INJ', 'JUP', 'KAS', 'LDO', 'LINK', 'LTC', 'MATIC', 'MKR', 'NEAR', 'OM', 'ONDO', 'OP', 'PENDLE', 'PEPE', 'POL', 'PYTH', 'RENDER', 'SEI', 'SHIB', 'SOL', 'SUI', 'TAO', 'TIA', 'TON', 'TRX', 'UNI', 'USDC', 'USDT', 'VET', 'VIRTUAL', 'WBTC', 'WIF', 'WLD', 'XLM', 'XRP']);
    const CRYPTO_ALIAS = { 'RNDR': 'RENDER', 'XBT': 'BTC' };

    // Official High-Resolution Local Stock & ETF Logos (/public/img/stocks/*.png)
    const STOCK_IMG_SET = new Set(['AAPL', 'NVDA', 'MSFT', 'TSLA', 'AMZN', 'GOOGL', 'META', 'NFLX', 'AMD', 'INTC', 'PLTR', 'COIN', 'JPM', 'V', 'MA', 'DIS', 'PYPL', 'ORCL', 'CRM', 'AVGO', 'WMT', 'KO', 'PEP', 'NKE', 'SBUX', 'BA', 'GS', 'MS', 'BAC', 'C', 'UBER', 'ABNB', 'SHOP', 'SPOT', 'SNOW', 'MU', 'QCOM', 'ARM', 'TSM', 'ASML', 'IBM', 'ADBE', 'CSCO', 'XOM', 'CVX', 'LLY', 'JNJ', 'UNH', 'PFE', 'MRNA', 'MSTR', 'HOOD', 'SPY', 'QQQ', 'VOO', 'VTI', 'GLD', 'SLV', 'TLT', 'IWM', 'DIA', 'ARKK']);
    const STOCK_ALIAS = { 'GOOG': 'GOOGL' };

    let _svgUid = 0;
    function withUniqueSvgIds(svg) {
        if (!svg || svg.indexOf('id="') === -1) return svg;
        const suffix = '_' + (++_svgUid);
        return svg
            .replace(/id="([^"]+)"/g, (_, id) => `id="${id}${suffix}"`)
            .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${id}${suffix})`);
    }

    window.getInstrumentLogo = function(rawSymbol, category = '', extraClass = 'w-7 h-7') {
        if (!rawSymbol) return '';
        const sym = String(rawSymbol).trim().toUpperCase();
        const base = sym.split('/')[0].split('-')[0].trim();
        const cat = String(category || '').toLowerCase();
        const isForexOrStock = (cat === 'forex' || cat === 'stocks' || cat === 'etf' || cat === 'reit' || cat === 'indices' || cat === 'commodities');

        // Official high-resolution local PNG logo for all 63 supported crypto assets (with instant inline SVG fallback)
        const cryptoKey = CRYPTO_ALIAS[base] || base;
        if (!isForexOrStock && CRYPTO_IMG_SET.has(cryptoKey)) {
            const imgSrc = '/img/crypto/' + cryptoKey.toLowerCase() + '.png';
            return `<div class="${extraClass} shrink-0 flex items-center justify-center rounded-full overflow-hidden shadow-xs select-none bg-white/5"><img src="${imgSrc}" alt="${cryptoKey}" loading="lazy" class="w-full h-full object-contain" onerror="this.onerror=null;var p=this.parentElement;if(p&&window.getInstrumentSvg){p.innerHTML=window.getInstrumentSvg('${cryptoKey}')||'${cryptoKey.slice(0,3)}';}" /></div>`;
        }

        // Official high-resolution local PNG logo for all 62 major stocks & ETFs (with instant inline SVG fallback)
        const stockKey = STOCK_ALIAS[base] || base;
        if (STOCK_IMG_SET.has(stockKey) && cat !== 'crypto' && cat !== 'forex') {
            const imgSrc = '/img/stocks/' + stockKey.toLowerCase() + '.png';
            return `<div class="${extraClass} shrink-0 flex items-center justify-center rounded-xl overflow-hidden shadow-xs select-none bg-white"><img src="${imgSrc}" alt="${stockKey}" loading="lazy" class="w-full h-full object-contain" onerror="this.onerror=null;var p=this.parentElement;if(p&&window.getInstrumentSvg){p.innerHTML=window.getInstrumentSvg('${stockKey}')||'${stockKey.slice(0,3)}';}" /></div>`;
        }
        
        // Exact match
        if (LOGOS[sym]) {
            return `<div class="${extraClass} shrink-0 flex items-center justify-center rounded-xl overflow-hidden shadow-xs select-none">${withUniqueSvgIds(LOGOS[sym])}</div>`;
        }

        // Stripped /USD or /USDT match (e.g. BTC/USD -> BTC)
        if (LOGOS[base]) {
            return `<div class="${extraClass} shrink-0 flex items-center justify-center rounded-xl overflow-hidden shadow-xs select-none">${withUniqueSvgIds(LOGOS[base])}</div>`;
        }

        // Elegant Dynamic Brand Chip Fallback
        const colors = getFallbackColors(sym, category);
        const displayLetters = (base || sym).slice(0, 3);
        return `<div class="${extraClass} shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-tr ${colors.bg} border ${colors.border} ${colors.text} font-bold text-[10px] tracking-tight shadow-xs select-none uppercase">${displayLetters}</div>`;
    };

    // Helper for direct static SVG retrieval
    window.getInstrumentSvg = function(rawSymbol) {
        if (!rawSymbol) return '';
        const sym = String(rawSymbol).trim().toUpperCase();
        const base = sym.split('/')[0].split('-')[0].trim();
        return withUniqueSvgIds(LOGOS[sym] || LOGOS[base] || '');
    };
})();
