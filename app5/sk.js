/* sk.js: small shared parts for every Survival Knowledge page (engine copied from app 1).
   - fills [data-app="name"], [data-app="series"], [data-app="version"] from window.APP (app.js)
   - links to the other Survival Knowledge apps: <a href="xapp:1/survive.html#/g/firstaid">...</a>
     open that app on that page (phone), or say which app it is in (browser, or app not installed) */
(function () {
  var NAMES = { 1: 'Survive & Hunt', 2: 'Food, Water & Health', 3: 'Machines, Power & Build', 4: 'Knowledge & People', 5: 'Rebuild Library' };
  window.SKAPPS = NAMES;
  function fill() {
    var A = window.APP || {};
    [].forEach.call(document.querySelectorAll('[data-app]'), function (el) {
      var k = el.getAttribute('data-app'), v = k === 'version' ? (window.SH && SH.version ? SH.version() : A.version) : A[k];
      if (v != null) el.textContent = v;
    });
  }
  function note(n, msg) {
    var d = document.getElementById('xnote');
    if (!d) { d = document.createElement('div'); d.id = 'xnote'; d.className = 'danger'; d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(var(--nav-h, 66px) + 12px);z-index:70';
      document.body.appendChild(d); }
    d.innerHTML = msg + ' <button class="btn white" style="margin:6px 0 0">OK</button>';
    d.querySelector('button').onclick = function () { d.remove(); };
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="xapp:"]');
    if (!a) return;
    e.preventDefault();
    var m = /^xapp:(\d)\/?(.*)$/.exec(a.getAttribute('href')); if (!m) return;
    var n = +m[1], page = m[2] || 'index.html';
    var ok = false;
    try { ok = window.SH && SH.openApp ? SH.openApp(n, page) : false; } catch (x) { }
    if (!ok) note(n, 'This part is in the <b>Survival Knowledge: ' + (NAMES[n] || ('app ' + n)) + '</b> app (app ' + n + '). Install that app to open it from here.');
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})();
