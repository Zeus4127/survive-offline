/* sk-xsearch.js: search the OTHER installed Survival Knowledge apps from this one (shared engine part).
   Needs: bookkit.js (Book.indexOf / Book.searchIndex), sk.js (xapp: links), and the native SH.otherApps() / SH.readOther(n, file)
   from CrossApp.java (reads another SK app's books_all.js only if it is signed with that app's known certificate).
   Use: SKX.available() -> [2, 4]; SKX.search('water filter') -> [{app, name, t, book, snip, href}] */
(function () {
  var NAMES = { 1: 'Survive & Hunt', 2: 'Food, Water & Health', 3: 'Machines, Power & Build', 4: 'Knowledge & People', 5: 'Rebuild Library' };
  var cache = {};
  function available() {
    try { return window.SH && SH.otherApps ? (SH.otherApps() || '').split(',').filter(Boolean).map(Number) : []; } catch (e) { return []; }
  }
  function load(n) {
    if (cache[n]) return cache[n];
    var books = [], txt = '';
    try { txt = SH.readOther(n, 'books_all.js') || ''; } catch (e) { }
    if (txt) {
      try {
        var fake = { add: function (b) { if (b && b.chapters && !b.hidden) books.push(b); } };
        new Function('Book', 'window', txt)(fake, {});   // the other app's book data only; it cannot touch this page
      } catch (e) { }
    }
    cache[n] = Book.indexOf(books);
    return cache[n];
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
  window.SKX = { available: available, search: search, names: NAMES };
})();
