/* site.js: website add-on for every page of Survive Offline (not used in the phone apps).
   - saves the whole site on the phone, a bit at a time, and says honestly how far it has got
   - lets the 5 books link to and search each other, like the installed apps do
   - adds the emergency panel and the "what is happening" search to the book pages
   - when a newer copy is ready it offers a button. It never reloads the page by itself. */
(function () {
  var here = location.pathname, m = /\/app(\d)\//.exec(here), cur = m ? +m[1] : 0;
  var root = m ? here.slice(0, m.index + 1) : here.replace(/[^/]*$/, '');
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function write(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { } }
  /* state: 'no' this browser cannot save · 'start' first seconds · 'ask' emergency cards saved, waiting for a yes because this is mobile data
            'fill' saving the books · 'pause' stopped part way, will carry on · 'full' everything is saved */
  var S = { state: read('sk.saved') ? 'full' : 'start', have: 0, total: 0, mb: 65, meta: null };
  var SITE = window.SK_SITE = { app: cur, root: root, save: S, fill: function () { write('sk.fill', 'yes'); fill(true); }, savedText: S.state === 'full' ? 'Offline ready' : 'Saving for offline' };
  var headHost = document.head || document.documentElement;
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

  function set(state) {
    S.state = state;
    SITE.savedText = state === 'full' ? 'Offline ready' : state === 'no' ? 'Needs internet' : state === 'ask' ? 'Emergency cards saved' : 'Saving for offline';
    [].forEach.call(document.querySelectorAll('[data-saved]'), function (e) { e.textContent = SITE.savedText; });
    try { window.dispatchEvent(new CustomEvent('sk:save')); } catch (e) { }
  }
  if (!('serviceWorker' in navigator)) { set('no'); return; }
  var SW = navigator.serviceWorker, hadCtrl = !!SW.controller, timer = null, core = false, reg = null, pending = null, reloading = false;

  /* 65 MB is a lot on a phone plan. Ask first on mobile data or a slow link. Phones that do not say (iPhone) are treated as Wi-Fi. */
  function costly() { var c = navigator.connection; return !!c && (c.saveData || c.type === 'cellular' || /(^|-)2g$/.test(c.effectiveType || '')) && c.type !== 'wifi' && c.type !== 'ethernet'; }
  function post(msg) { SW.ready.then(function (r) { if (r.active) r.active.postMessage(msg); }); }
  function fill(force) {
    if (S.state === 'full' || !core) return;
    if (!force && costly() && read('sk.fill') !== 'yes') { clearInterval(timer); timer = null; set('ask'); return; }
    if (!navigator.onLine) { set('pause'); } else { set('fill'); post('fill'); }
    if (!timer) timer = setInterval(function () { if (S.state !== 'full' && navigator.onLine) post('fill'); }, 20000);   /* phones stop background work after a while: this starts it again where it left off */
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
      if (d.meta && (d.have == null || d.have >= d.total)) { write('sk.saved', d.meta.version); clearInterval(timer); timer = null; set('full'); }
      else { write('sk.saved', null); if (S.state === 'full') S.state = 'start'; if (S.state !== 'fill') fill(false); else set('fill'); }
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
