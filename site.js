/* site.js: website add-on for the Survival Knowledge pages (not used in the phone apps).
   - saves the whole site on the phone (service worker) so it keeps working with no internet
   - lets the 5 books link to and search each other, like the installed apps do */
(function () {
  var here = location.pathname, m = /\/app(\d)\//.exec(here), cur = m ? +m[1] : 0;
  var root = m ? here.slice(0, m.index + 1) : here.replace(/[^/]*$/, '');
  window.SK_SITE = { app: cur, root: root };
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
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(root + 'sw.js', { scope: root }).then(function (r) { try { r.update(); } catch (e) { } }).catch(function () { });
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
    });
  }
})();
