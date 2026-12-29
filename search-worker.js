/* search-worker.js: searches all five books away from the screen, so typing never freezes on an old phone.
   Uses each book's own data and the first book's checked search engine, unchanged. */
var ROOT = self.location.href.replace(/[^/]*$/, ''), CC = 'au', SKX, ready = false, others = false;
self.window = self;
self.SKC = { code: 'au' };
self.onmessage = function (e) {
  var d = e.data || {};
  try {
    if (d.start) {
      CC = d.country || 'au'; self.SKC.code = CC;
      importScripts('app1/bookkit.js', 'app1/books_all.js', 'app1/books/nz.js');
      self.SH = { otherApps: function () { return '2,3,4,5'; }, readOther: function (n, f) { var x = new XMLHttpRequest(); x.open('GET', ROOT + 'app' + n + '/' + f, false); x.send(); if (x.status !== 200) throw new Error('missing'); return x.responseText; } };
      importScripts('app1/sk-xsearch.js'); ready = true; Book.search('water'); postMessage({ ready: 1 });
      return;
    }
    if (!ready || !d.q) return;
    var here = Book.search(d.q).slice(0, 30).map(function (r) {
      var qa = r.ch.href === 'survive.html#/qa';
      return { app: 1, t: r.ch.t, book: r.book.id === 'cards' ? 'Emergency card' : qa ? 'Quick answer' : r.book.title, card: r.book.id === 'cards' ? r.ch.id : '', snip: r.snip, score: r.score, body: qa ? r.ch.body : '', href: 'app1/' + (r.ch.href || 'index.html#/r/' + r.book.id + '/' + r.ch.id) };
    });
    postMessage({ id: d.id, part: 1, list: here });
    var more = SKX.search(d.q).map(function (r) {
      var p = r.href.replace(/^xapp:\d\//, '').replace(/^books\.html#([^/]+)\/(.+)$/, 'index.html#/r/$1/$2');
      return { app: r.app, t: r.t, book: r.book, snip: r.snip, score: r.score, href: 'app' + r.app + '/' + p };
    });
    postMessage({ id: d.id, part: 2, list: more });
  } catch (err) { postMessage({ id: d.id, error: String(err && err.message || err) }); }
};
