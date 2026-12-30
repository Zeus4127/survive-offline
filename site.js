/* site.js: website and app shell helper for every page of Survive Offline.
   - saves the whole site on the phone (web PWA), a bit at a time, and says honestly how far it has got
   - verifies each book's own data files actually loaded with expected chapter counts before showing Offline ready
   - lets the 5 books link to and search each other, like the installed apps do
   - adds the emergency panel and the "what is happening" search to the book pages
   - when a newer copy is ready it offers a button. It never reloads the page by itself. */
(function () {
  var here = location.pathname, m = /\/app(\d)\//.exec(here), cur = m ? +m[1] : 0;
  var root = m ? here.slice(0, m.index + 1) : here.replace(/[^/]*$/, '');
  var isApp = location.hostname === 'appassets.androidplatform.net';
  var EXPECTED_CH = { 1: 805, 2: 723, 3: 364, 4: 122, 5: 93 };
  var EXPECTED_ALL_JS = { 1: 793, 2: 723, 3: 364, 4: 122, 5: 93 };
  var BROKEN_MSG = 'This book did not load. Open it again, or reinstall.';
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function write(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { } }
  /* state: 'no' this browser cannot save · 'start' checking/first seconds · 'ask' emergency cards saved, waiting for yes on mobile data
            'fill' saving the books · 'pause' stopped part way · 'broken' data file missing or broken · 'full' verified offline ready */
  var S = { state: (!isApp && !cur && read('sk.saved')) ? 'full' : 'start', have: 0, total: 0, mb: 65, meta: null, _swFull: false };
  var SITE = window.SK_SITE = {
    app: cur, root: root, isApp: isApp, save: S,
    expectedCh: EXPECTED_CH, brokenMsg: BROKEN_MSG, broken: false, dataReady: false,
    fill: function () { write('sk.fill', 'yes'); fill(true); },
    savedText: S.state === 'full' ? 'Offline ready' : (isApp ? 'Checking…' : 'Saving for offline')
  };
  var headHost = document.head || document.documentElement;
  /* Ensure non-ready / broken saved-status indicators are never green on any page */
  if (headHost && !document.getElementById('sk-saved-honest-css')) {
    var stCss = document.createElement('style');
    stCss.id = 'sk-saved-honest-css';
    stCss.textContent =
      '[data-saved-state="broken"],.st.bad,.hero .eyebrow.bad{color:#ff8a80!important;border-color:rgba(255,107,90,.65)!important}' +
      '[data-saved-state="broken"] .dot,[data-saved-state="broken"] i,.st.bad .dot,.hero .eyebrow.bad i{background:#ff5252!important;box-shadow:none!important;animation:none!important}' +
      '[data-saved-state="no"] .dot,[data-saved-state="no"] i{background:#ff5252!important;box-shadow:none!important;animation:none!important}' +
      '[data-saved-state="start"] .dot,[data-saved-state="start"] i,[data-saved-state="fill"] .dot,[data-saved-state="fill"] i,[data-saved-state="pause"] .dot,[data-saved-state="pause"] i,[data-saved-state="ask"] .dot,[data-saved-state="ask"] i{background:#f59e0b!important;box-shadow:none!important;animation:none!important}' +
      '.sk-broken-banner{background:#3a1412;color:#fff;border:2px solid #ff5252;border-radius:14px;padding:14px 16px;margin:12px 0;font:600 16px/1.45 system-ui,-apple-system,sans-serif}' +
      '.sk-broken-banner b{display:block;font-size:17px;margin-bottom:4px;color:#ffd5d0}';
    headHost.appendChild(stCss);
  }
  /* the panel uses the look picked on the home page */
  if (cur) document.documentElement.setAttribute('data-sk-theme', read('sk.hub.theme') || 'dark');
  if (cur && headHost && !document.querySelector('link[rel="icon"]')) { var fav = document.createElement('link'); fav.rel = 'icon'; fav.href = root + 'icon-192.png'; headHost.appendChild(fav); }
  if (cur && headHost && !/\/(print_book|emergency_pack|books|tools)\.html$/i.test(here)) {
    var enCss = document.createElement('link'); enCss.rel = 'stylesheet'; enCss.href = root + 'emergency-now.css'; headHost.appendChild(enCss);
    ['emergency-now.js', 'find.js'].forEach(function (f) { var s = document.createElement('script'); s.src = root + f; s.defer = true; headHost.appendChild(s); });
  }
  if (cur && !window.SH) {
    window.SH = {
      otherApps: function () { return [1, 2, 3, 4, 5].filter(function (n) { return n !== cur; }).join(','); },
      readOther: function (n, file) { try { var x = new XMLHttpRequest(); x.open('GET', root + 'app' + n + '/' + file, false); x.send(); return x.status === 200 ? x.responseText : ''; } catch (e) { return ''; } },
      openApp: function (n, page) { location.href = root + 'app' + n + '/' + (page || 'index.html'); return true; },
      print: function () { window.print(); }
    };
  }

  function syncSavedUi() {
    var state = S.state;
    [].forEach.call(document.querySelectorAll('[data-saved]'), function (e) {
      e.textContent = SITE.savedText;
      var host = e.closest ? (e.closest('.st, .eyebrow') || e.parentNode) : e.parentNode;
      if (host && host.setAttribute) {
        host.setAttribute('data-saved-state', state);
        if (host.classList) {
          host.classList.toggle('bad', state === 'broken' || state === 'no');
          host.classList.toggle('pending', state !== 'full' && state !== 'broken' && state !== 'no');
        }
      }
    });
  }

  function set(state) {
    if (SITE.broken && state !== 'broken') return;
    if (!isApp && cur >= 1 && state === 'full' && !SITE.dataReady) {
      S._swFull = true;
      S.state = 'start';
      SITE.savedText = 'Checking…';
      syncSavedUi();
      return;
    }
    S.state = state;
    SITE.savedText = state === 'full' ? 'Offline ready'
      : state === 'broken' ? 'Book did not load'
      : state === 'no' ? 'Needs internet'
      : state === 'ask' ? 'Emergency cards saved'
      : (state === 'start' && (isApp || cur >= 1)) ? 'Checking…'
      : 'Saving for offline';
    syncSavedUi();
    try { window.dispatchEvent(new CustomEvent('sk:save')); } catch (e) { }
  }

  function showBrokenBanner(container, detail) {
    if (!container) return;
    if (container.querySelector('.sk-broken-banner')) return;
    var d = document.createElement('div');
    d.className = 'sk-broken-banner';
    d.setAttribute('role', 'alert');
    d.innerHTML = '<b>' + BROKEN_MSG + '</b>' + (detail ? '<span>' + detail + '</span>' : '');
    container.insertBefore(d, container.firstChild);
  }

  SITE.markBroken = function (reason) {
    SITE.broken = true;
    SITE.dataReady = false;
    S.brokenReason = reason || BROKEN_MSG;
    set('broken');
  };
  SITE.markReady = function () {
    if (SITE.broken) return;
    SITE.dataReady = true;
    if (isApp) {
      set('full');
    } else if (S._swFull || read('sk.saved')) {
      set('full');
    } else {
      syncSavedUi();
    }
  };

  function countJsChapters(txt) {
    if (!txt) return -1;
    try {
      var all = [];
      var fake = {
        add: function (b) { if (b) all.push(b); },
        all: function () { return all; },
        get: function (id) { return all.filter(function (b) { return b.id === id; })[0]; },
        extend: function () {},
        text: function (s) { return String(s || ''); }
      };
      var box = { Book: fake, APP: { pro: {} } };
      new Function('Book', 'window', 'with(window){\n' + txt + '\n}')(fake, box);
      var ch = 0;
      all.forEach(function (b) { if (b && b.chapters) ch += b.chapters.length; });
      return ch;
    } catch (e) {
      return -1;
    }
  }

  function verifySurviveApp1() {
    var D = window.DATA;
    var inlineOk = !!(D && Array.isArray(D.sits) && D.sits.length >= 265 && Array.isArray(D.guides) && D.guides.length >= 41);
    if (!inlineOk) {
      SITE.markBroken(BROKEN_MSG);
      showBrokenBanner(document.getElementById('m') || document.body, 'Emergency data is missing or incomplete.');
      return;
    }
    function failSurvive() {
      SITE.markBroken(BROKEN_MSG);
      showBrokenBanner(document.getElementById('m') || document.body, 'Book 1 guide data could not be read.');
    }
    Promise.all([
      fetch('books_all.js').then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }),
      fetch('books/nz.js').then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; })
    ]).then(function (res) {
      var c1 = countJsChapters(res[0]);
      var c2 = countJsChapters(res[1]);
      if (c1 >= EXPECTED_ALL_JS[1] && c2 >= 12) {
        SITE.markReady();
      } else {
        failSurvive();
      }
    }).catch(failSurvive);
    window.addEventListener('hashchange', function () {
      setTimeout(function () {
        syncSavedUi();
        if (SITE.broken) showBrokenBanner(document.getElementById('m') || document.body, 'Book 1 guide data could not be read.');
      }, 20);
    });
  }

  function verifyPageData() {
    if (cur >= 1 && cur <= 5 && /\/app\d\/(?:index\.html)?$/i.test(here)) {
      if (SITE.broken || SITE.dataReady) { syncSavedUi(); return; }
      /* Fallback if sk-pro.js or bookkit.js failed to load/run */
      var ch = 0;
      if (window.Book && typeof Book.all === 'function') {
        Book.all().forEach(function (b) { if (b && b.chapters) ch += b.chapters.length; });
      }
      if (ch >= EXPECTED_CH[cur]) {
        SITE.markReady();
      } else {
        SITE.markBroken(BROKEN_MSG);
        showBrokenBanner(document.getElementById('main') || document.body, 'Loaded ' + ch + ' of ' + EXPECTED_CH[cur] + ' expected chapters.');
      }
      return;
    }
    if (/\/app1\/survive\.html$/i.test(here)) {
      verifySurviveApp1();
      return;
    }
    if (/\/app5\/library\.html$/i.test(here)) {
      var cat = window.CATALOGUE;
      if (cat && Array.isArray(cat.items) && cat.items.length >= 450) SITE.markReady();
      else SITE.markBroken(BROKEN_MSG);
      return;
    }
    if (/\/app1\/hunt\.html$/i.test(here)) {
      if (window.CALLS && Array.isArray(CALLS.calls) && CALLS.calls.length >= 294) SITE.markReady();
      else SITE.markBroken(BROKEN_MSG);
      return;
    }
    if (cur >= 1 && cur <= 5) {
      if (window.Book && typeof Book.all === 'function') {
        var c = 0;
        Book.all().forEach(function (b) { if (b && b.chapters) c += b.chapters.length; });
        if (c >= EXPECTED_ALL_JS[cur]) SITE.markReady();
        else SITE.markBroken(BROKEN_MSG);
      } else if (isApp) {
        SITE.markReady();
      }
      return;
    }
    if (isApp) {
      /* Home or search page in APK */
      if (/\/(?:index\.html)?$/i.test(here)) {
        if (window.SKEmergencyNow && window.SKFind) SITE.markReady();
        else SITE.markBroken(BROKEN_MSG);
      } else {
        SITE.markReady();
      }
    }
  }

  if (isApp && headHost && !document.querySelector('script[src*="hx_app_back.js"]')) {
    var hb = document.createElement('script'); hb.src = root + 'hx_app_back.js'; headHost.appendChild(hb);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', verifyPageData, { once: true });
  else setTimeout(verifyPageData, 0);
  window.addEventListener('load', function () {
    if (isApp && !cur && /\/(?:index\.html)?$/i.test(here)) {
      if (window.SKEmergencyNow && window.SKFind) SITE.markReady();
      else SITE.markBroken(BROKEN_MSG);
    }
    syncSavedUi();
  }, { once: true });

  if (isApp) return;
  if (!('serviceWorker' in navigator)) { set('no'); return; }
  var SW = navigator.serviceWorker, hadCtrl = !!SW.controller, timer = null, core = false, reg = null, pending = null, reloading = false;

  /* 65 MB is a lot on a phone plan. Ask first on mobile data or a slow link. Phones that do not say (iPhone) are treated as Wi-Fi. */
  function costly() { var c = navigator.connection; return !!c && (c.saveData || c.type === 'cellular' || /(^|-)2g$/.test(c.effectiveType || '')) && c.type !== 'wifi' && c.type !== 'ethernet'; }
  function post(msg) { SW.ready.then(function (r) { if (r.active) r.active.postMessage(msg); }); }
  function fill(force) {
    if (S.state === 'full' || SITE.broken || !core) return;
    if (!force && costly() && read('sk.fill') !== 'yes') { clearInterval(timer); timer = null; set('ask'); return; }
    if (!navigator.onLine) { set('pause'); } else { set('fill'); post('fill'); }
    if (!timer) timer = setInterval(function () { if (S.state !== 'full' && !SITE.broken && navigator.onLine) post('fill'); }, 20000);   /* phones stop background work after a while: this starts it again where it left off */
  }
  SW.addEventListener('controllerchange', function () {
    if (!hadCtrl) { hadCtrl = true; post('meta'); return; }
    if (reloading) return;
    reloading = true;
    location.reload();
  });
  SW.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.sk === 'progress') { S.have = d.done; S.total = d.total; if (S.state !== 'full') set('fill'); }
    if (d.sk === 'paused' && S.state !== 'full') set('pause');
    if (d.sk === 'ready') { post('meta'); }
    if (d.sk === 'meta') {
      core = d.core !== false; S.have = d.have || 0; S.total = d.total || 0; S.mb = d.mb || S.mb; S.meta = d.meta;
      if (d.meta && (d.have == null || d.have >= d.total)) { write('sk.saved', d.meta.version); clearInterval(timer); timer = null; S._swFull = true; set('full'); }
      else { write('sk.saved', null); S._swFull = false; if (S.state === 'full') S.state = 'start'; if (S.state !== 'fill') fill(false); else set('fill'); }
    }
  });
  addEventListener('online', function () { if (core) fill(false); if (reg) try { reg.update().catch(function () { }); } catch (e) { } });
  addEventListener('offline', function () { if (S.state === 'fill') set('pause'); });

  function strip(w) {
    if (w) pending = w;
    if (document.getElementById('sk-upd-strip')) return;
    if (!document.body) { document.addEventListener('DOMContentLoaded', function () { strip(pending); }, { once: true }); return; }
    var bar = document.createElement('div'), btn = document.createElement('button'), x = document.createElement('button');
    bar.id = 'sk-upd-strip'; bar.setAttribute('role', 'status');
    bar.style.cssText = 'position:relative;z-index:4;display:flex;align-items:center;gap:8px;padding:6px 8px 6px 14px;background:#12382B;color:#fff;font:600 16px/1.3 system-ui,sans-serif';
    var css = 'min-height:44px;border:0;border-radius:10px;font:700 16px/1.2 system-ui,sans-serif;cursor:pointer;';
    btn.type = x.type = 'button'; btn.textContent = 'Load it'; btn.style.cssText = css + 'padding:6px 14px;background:#fff;color:#12382B'; x.textContent = '×'; x.setAttribute('aria-label', 'Not now'); x.style.cssText = css + 'width:44px;background:none;color:#fff;font-size:22px';
    var t = document.createElement('span'); t.textContent = 'A newer version is saved.'; t.style.cssText = 'flex:1';
    btn.onclick = function () {
      var target = pending || (reg && reg.waiting);
      if (target && target.state === 'installed') {
        btn.disabled = true; btn.textContent = 'Loading…';
        try { target.postMessage('skip'); } catch (e) { location.reload(); }
        setTimeout(function () { if (!reloading) { reloading = true; location.reload(); } }, 4000);
      } else {
        location.reload();
      }
    };
    x.onclick = function () { bar.remove(); };
    bar.appendChild(t); bar.appendChild(btn); bar.appendChild(x);
    var main = document.querySelector('main'); if (main) main.parentNode.insertBefore(bar, main); else document.body.insertBefore(bar, document.body.firstChild);
  }
  function watch(r) {
    reg = r;
    if (r.waiting && SW.controller) strip(r.waiting);
    r.addEventListener('updatefound', function () {
      var nw = r.installing;
      if (!nw) return;
      nw.addEventListener('statechange', function () {
        if (nw.state === 'installed' && SW.controller) strip(nw);
      });
    });
  }
  function register() {
    SW.register(root + 'sw.js', { scope: root }).then(function (r) { watch(r); try { r.update().catch(function () { }); } catch (e) { } }).catch(function () { if (S.state !== 'full') set(navigator.onLine ? 'no' : 'pause'); });
    post('meta');
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
  }
  if (document.readyState === 'complete') register(); else window.addEventListener('load', register);
})();
