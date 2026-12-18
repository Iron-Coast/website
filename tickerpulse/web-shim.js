// TickerPulse Web – makes the extension's side panel code run on a normal web page.
// Loaded before sidepanel.js. Replaces chrome.* APIs, ExtPay, and routes data requests through the proxy.
(function () {
  "use strict";

  // Where the data proxy (Cloudflare Worker) lives. Local dev server serves it at /proxy.
  const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const LIVE = "https://tickerpulse-proxy.tickerpulse-web.workers.dev";
  // ?liveproxy on localhost tests against the real Cloudflare Worker
  // Only the TickerPulse dev server (port 8787) has its own /proxy; any other local server uses the live Worker
  const PROXY = window.TP_PROXY || (LOCAL && location.port === "8787" && !/[?&]liveproxy/.test(location.search) ? location.origin + "/proxy" : LIVE);

  // Hosts a web page cannot read directly (no CORS / needs cookies) – these go through the proxy.
  const PROXIED = ["query1.finance.yahoo.com", "query2.finance.yahoo.com", "finance.yahoo.com", "news.google.com"];

  const realFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    try {
      const url = typeof input === "string" ? input : input && input.url;
      if (url) {
        const u = new URL(url, location.href);
        // Google News blocks Cloudflare's servers: answer "no articles" at once so the panel uses Yahoo news
        if (u.hostname === "news.google.com" && PROXY === LIVE) {
          return Promise.resolve(new Response("<rss><channel></channel></rss>", { status: 200, headers: { "Content-Type": "application/rss+xml" } }));
        }
        if (PROXIED.includes(u.hostname)) {
          return realFetch(PROXY + "?u=" + encodeURIComponent(u.href), { method: "GET" });
        }
      }
    } catch (e) { /* fall through */ }
    return realFetch(input, init);
  };

  // chrome.storage.local -> localStorage (JSON per key)
  const P = "tp:";
  const store = {
    async get(keys) {
      const out = {};
      const list = keys == null ? Object.keys(localStorage).filter(k => k.startsWith(P)).map(k => k.slice(P.length))
        : Array.isArray(keys) ? keys : typeof keys === "string" ? [keys] : Object.keys(keys);
      for (const k of list) {
        const raw = localStorage.getItem(P + k);
        if (raw != null) { try { out[k] = JSON.parse(raw); } catch { out[k] = raw; } }
        else if (keys && typeof keys === "object" && !Array.isArray(keys)) out[k] = keys[k];
      }
      return out;
    },
    async set(obj) {
      for (const [k, v] of Object.entries(obj || {})) {
        try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) { console.warn("Storage full:", k, e); }
      }
    },
    async remove(keys) { for (const k of [].concat(keys)) localStorage.removeItem(P + k); }
  };

  window.chrome = window.chrome || {};
  chrome.storage = { local: store };
  chrome.i18n = { getUILanguage: () => navigator.language || "en" };
  chrome.runtime = { getURL: p => new URL(p, location.href).href, id: "web" };
  chrome.tabs = { create: ({ url }) => { window.open(url, "_blank", "noopener"); return Promise.resolve({}); } };

  // Inside the web page: "open in TradingView" shows the symbol in the big chart instead of a new tab.
  const embedded = window.parent !== window;
  function chartSymbol(url) {
    try {
      const u = new URL(url, location.href);
      if (/(^|\.)tradingview\.com$/.test(u.hostname) && u.pathname.startsWith("/chart")) return u.searchParams.get("symbol");
    } catch {}
    return null;
  }
  const realOpen = window.open.bind(window);
  window.open = function (url, target, features) {
    const sym = embedded && url && chartSymbol(url);
    if (sym) { window.parent.postMessage({ tp: "chart", symbol: sym }, location.origin); return null; }
    const scr = embedded && url && (screenerMsg(url) || pageMsg(url));
    if (scr) { post(scr); return null; }
    return realOpen(url, target, features);
  };
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    const sym = embedded && chartSymbol(a.href);
    const pg = !sym && embedded && pageMsg(a.href, a.id === "stock-tip-symbol");
    if (sym) { e.preventDefault(); window.parent.postMessage({ tp: "chart", symbol: sym }, location.origin); }
    else if (pg) { e.preventDefault(); e.stopPropagation(); window.parent.postMessage(pg, location.origin); }
    else if (/^https?:/.test(a.href) && new URL(a.href).origin !== location.origin && !a.target) a.target = "_blank";
  }, true);

  // The page listens for the shown symbol (big chart / chart overlay on ironcoast.no)
  let shownSymbol = "";
  window.TP_onSymbol = function (symbol) {
    shownSymbol = symbol || shownSymbol;
    if (embedded && symbol) window.parent.postMessage({ tp: "symbol", symbol }, location.origin);
  };
  const post = msg => window.parent.postMessage(msg, location.origin);

  // Double-clicking the panel's own chart (two quick clicks, not a drag) opens the big chart on the page
  if (embedded) {
    let down = null, lastUp = 0;
    document.addEventListener("pointerdown", e => { down = e.target.closest && e.target.closest("#tradingview-widget-container") ? [e.clientX, e.clientY] : null; }, true);
    document.addEventListener("pointerup", e => {
      if (down && Math.abs(e.clientX - down[0]) < 6 && Math.abs(e.clientY - down[1]) < 6) {
        const now = Date.now();
        if (now - lastUp < 450 && shownSymbol) { post({ tp: "chart", symbol: shownSymbol }); lastUp = 0; }
        else lastUp = now;
      } else lastUp = 0;
      down = null;
    }, true);
  }

  // Screener button: show TradingView's screener for the panel's market on the page
  const SCREENER_MARKET = { NASDAQ: "america", NYSE: "america", DJI: "america", OSE: "norway", OMXSTO: "sweden", OMXC: "denmark", EPA: "france", AMS: "netherlands", EBR: "belgium", ELI: "portugal", XETR: "germany", SSE: "china" };
  // Links shown inside the page instead of a new tab ("page" messages; ext = the original site)
  const BASE = new URL(".", document.currentScript ? document.currentScript.src : location.href).href;
  // Yahoo symbol (EQNR.OL) -> TradingView symbol (OSL:EQNR) for the overview page
  const YSUF = { OL: "OSL", ST: "OMXSTO", CO: "OMXCOP", DE: "XETR", PA: "EURONEXT", AS: "EURONEXT", BR: "EURONEXT", LS: "EURONEXT", SS: "SSE" };
  const yahooToTv = y => { const m = /^(.+)\.([A-Z]{1,3})$/.exec(y); return m && YSUF[m[2]] ? YSUF[m[2]] + ":" + m[1] : y; };
  function pageMsg(url, ownSymbol) {
    try {
      const u = new URL(url, location.href);
      if (/(^|\.)desmos\.com$/.test(u.hostname)) return { tp: "page", url: u.href, title: "Calculator", ext: u.href, dark: true };
      if (/(^|\.)wise\.com$/.test(u.hostname) && u.pathname.includes("currency-converter")) return { tp: "page", url: BASE + "fx.html", title: "Currency converter", ext: u.href };
      if (/(^|\.)finance\.yahoo\.com$/.test(u.hostname) && u.pathname.startsWith("/quote/")) {
        const linkSym = decodeURIComponent(u.pathname.split("/")[2] || "").toUpperCase();
        const tv = (ownSymbol && linkSym ? yahooToTv(linkSym) : (shownSymbol || linkSym)).toUpperCase().replace(/^PEPPERSTONE:/, "");
        return { tp: "page", url: BASE + "overview.html?s=" + encodeURIComponent(tv), title: tv + " · overview", ext: u.href, extLabel: "Open on Yahoo" };
      }
    } catch {}
    return null;
  }

  // Screener country from the ticker shown in the panel (exchange prefix or Yahoo suffix)
  const EXCH_MARKET = { NASDAQ: "america", NYSE: "america", AMEX: "america", NYSEARCA: "america", CBOE: "america", OTC: "america", DJI: "america", SP: "america",
    OSL: "norway", OSE: "norway", STO: "sweden", OMXSTO: "sweden", NGM: "sweden", CPH: "denmark", OMXCOP: "denmark", OMXC: "denmark", HEL: "finland", OMXHEX: "finland", ICEIS: "iceland",
    XETR: "germany", FWB: "germany", GETTEX: "germany", TRADEGATE: "germany", EPA: "france", AMS: "netherlands", EBR: "belgium", ELI: "portugal", LSE: "uk", LSIN: "uk",
    MIL: "italy", BME: "spain", SIX: "switzerland", VIE: "austria", WSE: "poland", TSX: "canada", TSXV: "canada", ASX: "australia", NZX: "newzealand",
    TSE: "japan", HKEX: "hongkong", SSE: "china", SZSE: "china", NSE: "india", BSE: "india", KRX: "korea", TWSE: "taiwan", SGX: "singapore", BMFBOVESPA: "brazil", BMV: "mexico", JSE: "rsa" };
  const SUFFIX_MARKET = { OL: "norway", ST: "sweden", CO: "denmark", HE: "finland", IC: "iceland", DE: "germany", F: "germany", PA: "france", AS: "netherlands", BR: "belgium", LS: "portugal",
    L: "uk", MI: "italy", MC: "spain", SW: "switzerland", VI: "austria", WA: "poland", TO: "canada", V: "canada", AX: "australia", NZ: "newzealand", T: "japan", HK: "hongkong",
    SS: "china", SZ: "china", NS: "india", BO: "india", KS: "korea", TW: "taiwan", SI: "singapore", SA: "brazil", MX: "mexico", JO: "rsa" };
  const CRYPTO_EX = /^(BINANCE|COINBASE|BITSTAMP|KRAKEN|BYBIT|OKX|BITFINEX|CRYPTO|CRYPTOCAP)$/;
  function marketOf(sym) {
    sym = String(sym || "").toUpperCase();
    const i = sym.indexOf(":");
    if (i > 0) {
      const ex = sym.slice(0, i);
      if (CRYPTO_EX.test(ex)) return null;
      if (EXCH_MARKET[ex]) return EXCH_MARKET[ex];
      sym = sym.slice(i + 1);
    }
    const m = sym.match(/\.([A-Z]{1,2})$/);
    return m ? SUFFIX_MARKET[m[1]] || null : null;
  }

  function screenerMsg(url) {
    try {
      const u = new URL(url, location.href);
      if (!/(^|\.)tradingview\.com$/.test(u.hostname)) return null;
      if (u.pathname.startsWith("/crypto-coins-screener")) return { tp: "screener", crypto: true };
      if (u.pathname.startsWith("/screener")) {
        const st = typeof state !== "undefined" ? state : {};
        return { tp: "screener", market: marketOf(shownSymbol) || SCREENER_MARKET[st.marketPrefix] || "america" };
      }
    } catch {}
    return null;
  }

  // ExtPay stand-in. The page (index.html) checks PRO with the server (Stripe) before it loads
  // this panel and stores the answer in tp:webPro. Buying / signing in happens in the page.
  const paid = localStorage.getItem("tp:webPro") === "1";
  if (!paid) {
    // The extension caches PRO in its saved state; on the web the stand-in decides.
    try { const s = JSON.parse(localStorage.getItem("tp:state") || "null"); if (s && s.isPro) { s.isPro = false; localStorage.setItem("tp:state", JSON.stringify(s)); } } catch {}
  }
  window.ExtPay = function () {
    return {
      getUser: async () => ({ paid, paidAt: paid ? new Date() : null, installedAt: new Date(), trialStartedAt: null }),
      onPaid: { addListener() {} },
      openPaymentPage() {
        window.parent.postMessage({ tp: "upgrade" }, location.origin);
        if (window.parent === window) location.href = "./";
      },
      openTrialPage() { this.openPaymentPage(); }
    };
  };
})();
