/* sk-xsearch.js: search the OTHER installed Survival Knowledge apps from this one (shared engine part).
   Needs: bookkit.js (Book.indexOf / Book.searchIndex), sk.js (xapp: links), and the native SH.otherApps() / SH.readOther(n, file)
   from CrossApp.java (reads another SK app's books_all.js only if it is signed with that app's known certificate).
   Tracks per-book load status and expected chapter counts so missing/broken books are never silently ignored. */
(function () {
  var NAMES = { 1: 'Survive & Hunt', 2: 'Food, Water & Health', 3: 'Machines, Power & Build', 4: 'People & Groups', 5: 'Rebuild Library' };
  var EXPECTED = { 1: 793, 2: 723, 3: 364, 4: 122, 5: 93 };
  var cache = {}, status = {};
  function available() {
    try { return window.SH && SH.otherApps ? (SH.otherApps() || '').split(',').filter(Boolean).map(Number) : []; } catch (e) { return []; }
  }
  function load(n) {
    if (cache[n]) return cache[n];
    var all = [], txt = '', err = null;
    try { txt = SH.readOther(n, 'books_all.js') || ''; } catch (e) { err = e; }
    if (txt) {
      try {
        var fake = {
          add: function (b) { if (b) all.push(b); },
          all: function () { return all; },
          get: function (id) { return all.filter(function (b) { return b.id === id; })[0]; },
          extend: function () {},
          text: function (s) { return String(s || ''); }
        };
        var box = { Book: fake, APP: { pro: {} } };
        new Function('Book', 'window', 'with(window){\n' + txt + '\n}')(fake, box);
      } catch (e) { err = e; }
    } else if (!err) {
      err = new Error('empty');
    }
    var totalCh = 0;
    all.forEach(function (b) { if (b && b.chapters) totalCh += b.chapters.length; });
    var exp = EXPECTED[n] || 1;
    var ok = !err && totalCh >= exp;
    status[n] = { ok: ok, ch: totalCh, expected: exp };
    var books = ok ? all.filter(function (b) { return b && b.chapters && !b.hidden; }) : [];
    cache[n] = Book.indexOf(books);
    return cache[n];
  }
  function checkAll() {
    available().forEach(load);
    return status;
  }
  function failed() {
    return available().filter(function (n) { return !status[n] || !status[n].ok; });
  }
  function search(q) {
    var out = [];
    available().forEach(function (n) {
      Book.searchIndex(load(n), q).slice(0, 15).forEach(function (r) {
        var page = r.ch.href || ('books.html#' + r.book.id + '/' + r.ch.id);
        out.push({ app: n, name: NAMES[n] || ('app ' + n), t: r.ch.t, book: r.book.title, snip: r.snip, score: r.score, href: 'xapp:' + n + '/' + page });
      });
    });
    return out.sort(function (a, b) { return b.score - a.score; }).slice(0, 30);
  }
  window.SKX = { available: available, search: search, names: NAMES, status: function () { return status; }, failed: failed, checkAll: checkAll, expected: EXPECTED };
})();
