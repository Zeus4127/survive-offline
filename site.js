/* site.js: website add-on for the Survival Knowledge pages (not used in the phone apps).
   - saves the whole site on the phone (service worker) so it keeps working with no internet
   - lets the 5 books link to and search each other, like the installed apps do
   - shows a tap-only "Safer version ready: tap to reload" strip when a newer version is ready (never auto-reloads) */
(function () {
  var here = location.pathname, m = /\/app(\d)\//.exec(here), cur = m ? +m[1] : 0;
  var root = m ? here.slice(0, m.index + 1) : here.replace(/[^/]*$/, '');
  window.SK_SITE = { app: cur, root: root };
  var headHost = document.head || document.documentElement;
  /* Prevent browser /favicon.ico 404 on sub-app pages */
  if (cur && headHost && !document.querySelector('link[rel="icon"]')) {
    var fav = document.createElement('link');
    fav.rel = 'icon';
    fav.href = root + 'icon-192.png';
    headHost.appendChild(fav);
  }
  /* Inject persistent 1-Tap EMERGENCY NOW overlay on every sub-app screen (hub loads it directly) */
  if (cur && headHost && !/\/(print_book|emergency_pack|books|tools)\.html$/i.test(here)) {
    var enCss = document.createElement('link');
    enCss.rel = 'stylesheet';
    enCss.href = root + 'emergency-now.css';
    headHost.appendChild(enCss);
    var enJs = document.createElement('script');
    enJs.src = root + 'emergency-now.js';
    enJs.defer = true;
    headHost.appendChild(enJs);
  }
  if (cur && !window.SH) {
    window.SH = {
      otherApps: function () { return [1, 2, 3, 4, 5].filter(function (n) { return n !== cur; }).join(','); },
      readOther: function (n, file) {
        try { var x = new XMLHttpRequest(); x.open('GET', root + 'app' + n + '/' + file, false); x.send(); return x.status === 200 ? x.responseText : ''; } catch (e) { return ''; }
      },
      openApp: function (n, page) { location.href = root + 'app' + n + '/' + (page || 'index.html'); return true; },
      print: function () { window.print(); }
    };
  }
  if ('serviceWorker' in navigator) {
    var hadCtrl = !!navigator.serviceWorker.controller;
    var stripShown = false, pendingWorker = null, userTapped = false;
    function showUpdateStrip(waitingWorker) {
      if (waitingWorker) pendingWorker = waitingWorker;
      if (stripShown || document.getElementById('upd')) return;
      if (!document.body) {
        document.addEventListener('DOMContentLoaded', function () { showUpdateStrip(pendingWorker); }, { once: true });
        return;
      }
      if (document.getElementById('sk-upd-strip')) { stripShown = true; return; }
      stripShown = true;
      var style = document.createElement('style');
      style.id = 'sk-upd-strip-css';
      style.textContent = '#sk-upd-strip{box-sizing:border-box;width:calc(100% - 24px);display:flex;align-items:center;justify-content:center;gap:8px;max-width:440px;margin:16px auto 150px;padding:8px 10px 8px 14px;border-radius:12px;background:#1f4734;color:#ffffff;box-shadow:0 6px 20px rgba(0,0,0,.35);font:600 15px/1.3 system-ui,-apple-system,sans-serif}#sk-upd-strip-btn{flex:1;min-height:44px;padding:8px 12px;border:0;border-radius:8px;background:#2f5d46;color:#ffffff;font:700 15px/1.25 system-ui,-apple-system,sans-serif;text-align:left;cursor:pointer}#sk-upd-strip-btn:focus-visible,#sk-upd-strip-x:focus-visible{outline:2px solid #ffffff;outline-offset:2px}#sk-upd-strip-x{min-width:44px;min-height:44px;border:0;border-radius:8px;background:transparent;color:#ffffff;font:700 20px/1 system-ui,sans-serif;cursor:pointer}@media print{#sk-upd-strip{display:none!important}}';
      (document.head || document.documentElement).appendChild(style);
      var bar = document.createElement('div');
      bar.id = 'sk-upd-strip';
      bar.setAttribute('role', 'status');
      bar.setAttribute('aria-live', 'polite');
      var btn = document.createElement('button');
      btn.id = 'sk-upd-strip-btn';
      btn.type = 'button';
      btn.textContent = 'Safer version ready: tap to reload';
      btn.addEventListener('click', function () {
        userTapped = true;
        if (pendingWorker && pendingWorker.state === 'installed') {
          try { pendingWorker.postMessage('skip'); } catch (e) { }
          setTimeout(function () { location.reload(); }, 300);
        } else {
          location.reload();
        }
      });
      var close = document.createElement('button');
      close.id = 'sk-upd-strip-x';
      close.type = 'button';
      close.setAttribute('aria-label', 'Dismiss update notice');
      close.textContent = '\u00d7';
      close.addEventListener('click', function () { bar.remove(); });
      bar.appendChild(btn);
      bar.appendChild(close);
      document.body.appendChild(bar);
    }
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (userTapped) { location.reload(); return; }
      if (hadCtrl) showUpdateStrip(null);
    });
    navigator.serviceWorker.addEventListener('message', function (e) {
      if (e && e.data && e.data.sk === 'ready' && hadCtrl) showUpdateStrip(null);
    });
    function registerSw() {
      navigator.serviceWorker.register(root + 'sw.js', { scope: root }).then(function (r) {
        if (r.waiting && hadCtrl) showUpdateStrip(r.waiting);
        r.addEventListener('updatefound', function () {
          var nw = r.installing;
          if (!nw) return;
          nw.addEventListener('statechange', function () {
            if (nw.state === 'installed' && hadCtrl) showUpdateStrip(nw);
          });
        });
        try { r.update(); } catch (e) { }
      }).catch(function () { });
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
    }
    if (document.readyState === 'complete') registerSw();
    else window.addEventListener('load', registerSw);
  }
})();
