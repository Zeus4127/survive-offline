/* bookkit.js: shared book parts for the Survival Library apps (reusable in apps 2-11).
   - BOOKS registry: books/*.js call Book.add({id, title, icon, color, intro, chapters:[{id, t, icon, body}]})
   - Book.search(q): typo-friendly search (word prefixes + edit distance 1-2) over every chapter
   - Book.text(html): plain text of a chapter, for search and printing */
(function () {
  var BOOKS = [];
  function strip(h) { return String(h).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&#x27;|&#39;|&rsquo;|&lsquo;/g, "'").replace(/&quot;|&ldquo;|&rdquo;/g, '"').replace(/&ndash;/g, '–').replace(/&mdash;/g, '—').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(); }
  function words(s) { return s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(' ').filter(function (w) { return w.length > 1; }); }
  // edit distance (swapped letters count as one typo) with early stop
  function ed(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var pp = null, prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i]; var best = i;
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (pp && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], pp[j - 2] + 1);
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return max + 1;
      pp = prev; prev = cur;
    }
    return prev[b.length];
  }
  var index = null;
  function build() { index = indexOf(BOOKS); }
  function indexOf(books) {
    var index = [];
    books.forEach(function (bk) {
      bk.chapters.forEach(function (c) {
        var txt = strip(c.body), title = c.t;
        var set = {}; words(title + ' ' + (c.k || '') + ' ' + txt).forEach(function (w) { set[w] = (set[w] || 0) + 1; });
        var tset = {}; words(title + ' ' + (c.k || '')).forEach(function (w) { tset[w] = 1; });
        index.push({ book: bk, ch: c, words: set, tw: tset, txt: txt });
      });
    });
    return index;
  }
  function matchWord(q, entry) {
    var best = 0, w;
    if (entry.tw[q]) return 6;
    if (entry.words[q]) return 4;
    for (w in entry.words) {
      if (q.length >= 3 && w.indexOf(q) === 0) { best = Math.max(best, entry.tw[w] ? 4 : 3); continue; }
      if (q.length >= 4) {
        var d = ed(q, w, q.length >= 5 ? 2 : 1);
        if (d <= (q.length >= 5 ? 2 : 1)) best = Math.max(best, entry.tw[w] ? 3 : 2);
      }
    }
    return best;
  }
  function search(q) { if (!index) build(); return searchIndex(index, q); }
  function searchIndex(index, q) {
    var qs = words(q || ''); if (!qs.length) return []; var longQ = qs.some(function (w) { return w.length > 2; });   // SKFIX-short: 1-2 letter words are optional when longer words are typed (a typo like 'ho' in 'ho-to films')
    var out = [];
    index.forEach(function (e) {
      var score = 0;
      for (var i = 0; i < qs.length; i++) { var s = matchWord(qs[i], e); if (!s) { if (longQ && qs[i].length <= 2) continue; return; } score += s; }
      var at = e.txt.toLowerCase().indexOf(qs[0]);
      var snip = at >= 0 ? e.txt.slice(Math.max(0, at - 40), at + 90) : e.txt.slice(0, 120);
      out.push({ score: score, book: e.book, ch: e.ch, snip: snip });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out.slice(0, 40);
  }
  window.Book = {
    add: function (b) { BOOKS.push(b); index = null; },
    all: function () { return BOOKS; },
    get: function (id) { return BOOKS.filter(function (b) { return b.id === id; })[0]; },
    search: search, text: strip, ed: ed,
    indexOf: indexOf, searchIndex: searchIndex   // used by sk-xsearch.js (search the other SK apps)
  };
})();

/* SKFIX-perf (17 Nov): fast search. The old search compared every typed word against every word of every chapter on
   each key press, which made typing stick on phones. This version builds one word list for the whole app once, finds
   matching words (exact, prefix, or 1-2 typos) once per typed word, and remembers the answer. Same scores and results. */
(function () {
  if (!window.Book || !Book.searchIndex) return;
  var ed = Book.ed, oldIndexOf = Book.indexOf;
  function words(s) { return s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(' ').filter(function (w) { return w.length > 1; }); }
  function prep(index) {
    if (index._v) return index;
    var v = {};
    index.forEach(function (e, i) { for (var w in e.words) (v[w] || (v[w] = [])).push(i); });
    index._v = v; index._vk = Object.keys(v); index._m = {};
    return index;
  }
  function wordScores(index, q) {
    if (index._m[q]) return index._m[q];
    var out = {}, v = index._v, keys = index._vk, max = q.length >= 5 ? 2 : 1;
    function give(w, kind) {
      var list = v[w];
      for (var j = 0; j < list.length; j++) {
        var e = index[list[j]], t = !!e.tw[w], s = kind === 0 ? (t ? 6 : 4) : kind === 1 ? (t ? 4 : 3) : (t ? 3 : 2);
        if (!out[list[j]] || out[list[j]] < s) out[list[j]] = s;
      }
    }
    if (v[q]) give(q, 0);
    for (var k = 0; k < keys.length; k++) {
      var w = keys[k]; if (w === q) continue;
      if (q.length >= 3 && w.indexOf(q) === 0) { give(w, 1); continue; }
      if (q.length >= 4 && Math.abs(w.length - q.length) <= max && ed(q, w, max) <= max) give(w, 2);
    }
    // a word found exactly scores 4 even if a prefix match on the same chapter scored 3 or 4: keep the best (done above)
    index._m[q] = out; return out;
  }
  function searchIndex(index, q) {
    prep(index);
    var qs = words(q || ''); if (!qs.length) return [];
    var longQ = qs.some(function (w) { return w.length > 2; });
    var maps = qs.map(function (w) { return wordScores(index, w); });
    var first = null;
    for (var i = 0; i < qs.length; i++) { if (longQ && qs[i].length <= 2) continue; first = maps[i]; break; }
    if (!first) first = maps[0];
    var out = [];
    Object.keys(first).forEach(function (n) {
      var score = 0;
      for (var i = 0; i < qs.length; i++) { var s = maps[i][n]; if (!s) { if (longQ && qs[i].length <= 2) continue; return; } score += s; }
      var e = index[n], at = e.txt.toLowerCase().indexOf(qs[0]);
      out.push({ score: score, book: e.book, ch: e.ch, snip: at >= 0 ? e.txt.slice(Math.max(0, at - 40), at + 90) : e.txt.slice(0, 120) });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out.slice(0, 40);
  }
  var own = null, ownN = -1;
  Book.searchIndex = searchIndex;
  Book.search = function (q) { var all = Book.all(); if (!own || ownN !== all.length) { own = oldIndexOf(all); ownN = all.length; } return searchIndex(own, q); };
})();
