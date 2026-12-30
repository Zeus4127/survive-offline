/* search-worker.js: searches all five books away from the screen, so typing never freezes on an old phone.
   Uses each book's own data and the first book's checked search engine, unchanged.
   Verifies every book's chapter count so search.html never claims "all five books" when one failed to load. */
var ROOT = self.location.href.replace(/[^/]*$/, ''), CC = 'au', SKX, ready = false, app1Ok = false;
self.window = self;
self.SKC = { code: 'au' };
self.onmessage = function (e) {
  var d = e.data || {};
  try {
    if (d.start) {
      CC = d.country || 'au'; self.SKC.code = CC;
      importScripts('app1/bookkit.js');
      var a1Err = false;
      try { importScripts('app1/books_all.js'); } catch (e1) { a1Err = true; }
      try { importScripts('app1/books/nz.js'); } catch (e2) { a1Err = true; }
      var a1Ch = 0;
      if (self.Book && Book.all) Book.all().forEach(function (b) { if (b && b.chapters) a1Ch += b.chapters.length; });
      app1Ok = !a1Err && a1Ch >= 805;
      self.SH = {
        otherApps: function () { return '2,3,4,5'; },
        readOther: function (n, f) {
          var x = new XMLHttpRequest();
          x.open('GET', ROOT + 'app' + n + '/' + f, false);
          x.send();
          if (x.status !== 200) throw new Error('missing');
          return x.responseText;
        }
      };
      importScripts('app1/sk-xsearch.js');
      ready = true;
      if (app1Ok) Book.search('water');
      postMessage({ ready: 1, app1Ok: app1Ok });
      return;
    }
    if (!ready || !d.q) return;
    var here = app1Ok ? Book.search(d.q).slice(0, 30).map(function (r) {
      var qa = r.ch.href === 'survive.html#/qa';
      return { app: 1, t: r.ch.t, book: r.book.id === 'cards' ? 'Emergency card' : qa ? 'Quick answer' : r.book.title, card: r.book.id === 'cards' ? r.ch.id : '', snip: r.snip, score: r.score, body: qa ? r.ch.body : '', href: 'app1/' + (r.ch.href || 'index.html#/r/' + r.book.id + '/' + r.ch.id) };
    }) : [];
    postMessage({ id: d.id, part: 1, list: here, app1Ok: app1Ok });
    var more = SKX.search(d.q).map(function (r) {
      var p = r.href.replace(/^xapp:\d\//, '').replace(/^books\.html#([^/]+)\/(.+)$/, 'index.html#/r/$1/$2');
      return { app: r.app, t: r.t, book: r.book, snip: r.snip, score: r.score, href: 'app' + r.app + '/' + p };
    });
    if (SKX.checkAll) SKX.checkAll();
    var failed = [];
    if (!app1Ok) failed.push(1);
    var st = SKX.status ? SKX.status() : {};
    [2, 3, 4, 5].forEach(function (n) { if (!st[n] || !st[n].ok) failed.push(n); });
    postMessage({ id: d.id, part: 2, list: more, loaded: 5 - failed.length, failed: failed });
  } catch (err) { postMessage({ id: d.id, error: String(err && err.message || err) }); }
};
