/* library.js: the Rebuild Library pages. Data: catalogue.json (written by tools/make_catalogue.py).
   Routes: #/ home · #/shelf/<id> · #/book/<id> · #/search/<words> · #/best
   Built-in books open in the reader; a book in an add-on pack that is not on the phone shows "Get the X pack". */
(function () {
  var M = document.getElementById('M'), CAT = null, BY = {}, SH = {}, ST = null;
  var COL = { water: '#0fa3b1', food: '#3ba55c', medical: '#e4572e', shelter: '#f4a300', tools: '#1c86e0', vehicles: '#3d6fb6',
              metal: '#8d6e63', hunting: '#6b8e23', lookup: '#0fa3b1', learn: '#f28c28', morale: '#3ba55c', best: '#f4a300' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ico(n, z) { return window.SKI ? SKI(n || 'book', z || 22) : ''; }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function head(t, s) { document.getElementById('ttl').textContent = t; document.getElementById('sub').textContent = s || 'Rebuild Library'; document.title = t + ' - Rebuild Library'; }

  /* ---------- packs on this phone ---------- */
  function packState() {
    if (ST) return ST; ST = {};
    try { if (window.SV && SV.packList) ST = JSON.parse(SV.packList()) || {}; } catch (e) { ST = {}; }
    return ST;
  }
  function onPhone(b) {   // true = opens now, false = needs its pack, null = cannot tell (desktop browser)
    var s = packState()[b.pack];
    if (!window.SV || !SV.packList) return null;
    return !!(s && (s.inApk || s.installed));
  }
  function packName(id) { var p = CAT.packs[id]; return p ? p.name : id; }
  function readUrl(b) { return 'manual.html#d=' + encodeURIComponent(b.pack) + '&f=' + encodeURIComponent(b.file) + '&t=' + encodeURIComponent(b.title) + '&id=' + encodeURIComponent(b.id); }

  /* ---------- covers ---------- */
  function score(b) { return (b.rating || 0) * 2000 + (b.best ? 6000 : 0) + (b.pack === 'manuals' ? 5000 : 0) + Math.min(b.downloads || 0, 60000) / 10; }
  function cover(b, cls) {
    var c = COL[b.shelf] || '#1c86e0', badge = b.rating >= 4 ? '<span class="badge star">★ ' + (+b.rating).toFixed(1).replace('.0', '') + '</span>' : b.builtin ? '<span class="badge">Built in</span>' : '';
    if (b.cover) return '<span class="cv ' + (cls || '') + '" style="--c:' + c + '"><img loading="lazy" decoding="async" src="' + esc(b.cover) + '" alt="">' + badge + '</span>';
    return '<span class="cv ' + (cls || '') + '" style="--c:' + c + '"><span class="gen"><span class="ico">' + ico((SH[b.shelf] || {}).icon, 24) + '</span><b>' + esc(b.title) + '</b><i>' + esc((SH[b.shelf] || {}).name || '') + '</i></span><span class="spine"></span>' + badge + '</span>';
  }
  function card(b) {
    return '<a class="bk" href="#/book/' + encodeURIComponent(b.id) + '">' + cover(b) + '<div class="t">' + esc(b.title) + '</div><div class="s">' + esc(b.year || (b.by || '').split(',')[0] || packName(b.pack)) + '</div></a>';
  }
  function row(list, more) { return '<div class="row">' + list.map(card).join('') + (more || '') + '</div>'; }
  function top(list, n) { return list.slice().sort(function (a, b) { return score(b) - score(a); }).slice(0, n); }

  /* ---------- home ---------- */
  function recent() {
    var r = store('skrl.read') || {}, out = [];
    Object.keys(r).forEach(function (id) { if (BY[id]) out.push([r[id].at || 0, BY[id]]); });
    return out.sort(function (a, b) { return b[0] - a[0]; }).map(function (x) { return x[1]; }).slice(0, 12);
  }
  function home() {
    head('Rebuild Library', A().series + ': ' + A().name);
    var items = CAT.items, feat = top(items.filter(function (b) { return b.rating >= 4 || b.best || b.pack === 'manuals'; }), 8);
    var h = searchBox('') + '<p class="lstat">' + items.length + ' full books and manuals · ' + CAT.shelves.filter(function (s) { return s.count; }).length + ' shelves · offline Wikipedia</p>';
    h += '<h2 class="lh">Featured</h2><div class="feat">' + feat.map(function (b) {
      return '<a class="fc" style="--c:' + (COL[b.shelf] || '#1c86e0') + '" href="#/book/' + encodeURIComponent(b.id) + '">' + cover(b) + '<div><div class="k">' + esc((SH[b.shelf] || {}).name || '') + (b.rating ? ' · ★ ' + b.rating : '') + '</div><h3>' + esc(b.title) + '</h3><p>' + esc(b.what || b.topic || '') + '</p><span class="go">Open book</span></div></a>';
    }).join('') + '</div>';
    var rc = recent();
    if (rc.length) h += '<h2 class="lh">' + ico('bookmark', 20) + ' Continue reading</h2>' + row(rc);
    var best = items.filter(function (b) { return b.best; });
    if (best.length) h += '<h2 class="lh"><span class="dot" style="background:#f4a300"></span>Best of the shelves<a class="see" href="#/best">See all ' + best.length + '</a></h2>' + row(top(best, 20));
    CAT.shelves.forEach(function (s) {
      var list = items.filter(function (b) { return b.shelf === s.id; });
      if (!list.length) return;
      h += '<h2 class="lh"><span class="dot" style="background:' + (COL[s.id] || '#1c86e0') + '"></span>' + esc(s.name) + '<a class="see" href="#/shelf/' + s.id + '">See all ' + list.length + '</a></h2>' +
        row(top(list, 14), list.length > 14 ? '<a class="see-all" href="#/shelf/' + s.id + '">All ' + list.length + '<br>books</a>' : '');
    });
    h += '<h2 class="lh">Guides and more</h2><div class="tiles">' +
      tile('books.html#start', 'star', 'Start here', 'What to read first', '#f4a300') + tile('books.html#guides', 'list', 'Guides', 'How-to books in the other apps', '#3ba55c') +
      tile('wiki.html', 'globe', 'Wikipedia', 'Offline science articles', '#0fa3b1') + tile('packs.html', 'pack', 'Packs', 'Add more shelves', '#1c86e0') + '</div>';
    M.innerHTML = h; wireSearch();
  }
  function tile(href, i, t, s, c) { return '<a class="tile2" style="--c:' + c + '" href="' + href + '"><span class="ico">' + ico(i, 26) + '</span><span><b>' + t + '</b><small>' + s + '</small></span></a>'; }
  function A() { return window.APP || { series: 'Survival Knowledge', name: 'Rebuild Library' }; }

  /* ---------- shelf ---------- */
  var F = { where: 'all', era: 'all', stars: 0, sort: 'best' };
  function shelf(id) {
    var s = SH[id] || (id === 'best' ? { id: 'best', name: 'Best of the shelves', intro: 'The best-rated, most practical books from every shelf. Built into the full edition.', icon: 'star' } : null);
    if (!s) return home();
    head(s.name, 'Shelf');
    var all = CAT.items.filter(function (b) { return id === 'best' ? b.best : b.shelf === id; });
    function draw() {
      var list = all.filter(function (b) {
        if (F.where === 'built' && !b.builtin) return false; if (F.where === 'pack' && b.builtin) return false;
        if (F.era !== 'all' && b.era !== F.era) return false; if (F.stars && !(b.rating >= F.stars)) return false; return true;
      });
      list.sort(F.sort === 'az' ? function (a, b) { return a.title.localeCompare(b.title); } : F.sort === 'new' ? function (a, b) { return (b.year || 0) - (a.year || 0); } : function (a, b) { return score(b) - score(a); });
      document.getElementById('G').innerHTML = list.length ? list.map(card).join('') : '<div class="empty">No books match these filters.</div>';
      document.getElementById('N').textContent = list.length + ' of ' + all.length + ' books';
      [].forEach.call(document.querySelectorAll('.chips [data-k]'), function (c) { c.classList.toggle('on', String(F[c.getAttribute('data-k')]) === c.getAttribute('data-v')); });
    }
    function chip(k, v, t) { return '<button type="button" data-k="' + k + '" data-v="' + v + '">' + t + '</button>'; }
    M.innerHTML = '<div class="shead" style="--c:' + (COL[id] || '#1c86e0') + '"><h2>' + esc(s.name) + '</h2><p>' + esc(s.intro || '') + '</p></div>' +
      '<div class="chips">' + chip('where', 'all', 'All') + chip('where', 'built', 'Built in') + chip('where', 'pack', 'Add-on pack') + chip('stars', '4', '★ 4+') + '</div>' +
      '<div class="chips">' + chip('era', 'all', 'Any year') + chip('era', 'before 1900', 'Before 1900') + chip('era', '1900-1949', '1900-1949') + chip('era', '1950 on', '1950 on') +
      '<select id="srt" aria-label="Sort"><option value="best">Sort: best first</option><option value="az">Sort: A to Z</option><option value="new">Sort: newest</option></select></div>' +
      '<p class="lstat" id="N"></p><div class="lgrid" id="G"></div>';
    M.querySelectorAll('.chips [data-k]').forEach(function (c) { c.onclick = function () { var k = c.getAttribute('data-k'), v = c.getAttribute('data-v'); F[k] = k === 'stars' ? (F.stars === +v ? 0 : +v) : v; draw(); }; });
    var sr = document.getElementById('srt'); sr.value = F.sort; sr.onchange = function () { F.sort = sr.value; draw(); };
    draw();
  }

  /* ---------- book ---------- */
  function book(id) {
    var b = BY[id]; if (!b) return home();
    head(b.title, (SH[b.shelf] || {}).name);
    var st = onPhone(b), pn = packName(b.pack), stars = b.rating ? '<span class="stars">' + '★★★★★'.slice(0, Math.round(b.rating)) + '</span> ' + b.rating : '';
    var facts = [b.year, b.pages ? b.pages + ' pages' : '', b.mb ? b.mb + ' MB' : '', b.builtin ? 'Built in' : pn + ' pack'].filter(Boolean).map(function (f) { return '<span>' + esc(f) + '</span>'; }).join('');
    var btn = st === false ? '<a class="readbtn pack" href="packs.html">' + ico('pack', 20) + ' Get the ' + esc(pn) + ' pack</a>' : '<a class="readbtn" id="rd" href="' + readUrl(b) + '">' + ico('book', 20) + (window.SK_SITE && !SK_SITE.isApp ? ' Where to read it' : ' Read') + '</a>';
    var last = (store('skrl.read') || {})[b.id];
    var rel = top(CAT.items.filter(function (x) { return x.id !== b.id && (x.topic && x.topic === b.topic || x.shelf === b.shelf); }), 12);
    M.innerHTML = '<div class="bhero">' + cover(b) + '<div><h2>' + esc(b.title) + '</h2><p class="by">' + esc(b.by || 'Unknown author') + '</p><div class="facts">' + facts + '</div>' + (stars ? '<p>' + stars + '</p>' : '') + '</div></div>' + (/Old book:/.test(b.what || '') ? '<div class="note" role="note" style="border-left:5px solid #C62828"><b>Old book. Do not use it for first aid or medicine.</b> Some of its advice is now known to be dangerous. In an emergency call 000 and use the first aid cards in Survive &amp; Hunt.</div>' : '') + btn +
      (last && last.p > 1 ? '<p class="lstat">You were on page ' + last.p + '. The reader opens there.</p>' : '') +
      (st === false ? '<div class="note">This book is in the <b>' + esc(pn) + '</b> pack, which is not on this phone yet. Add it on the <a href="packs.html">Packs</a> page (Add a pack from a file).</div>' : '') +
      '<div class="bwhat"><h3>What is in it</h3><p>' + esc(b.what || b.topic || 'A full book from the library.') + '</p>' +
      ((b.tags || []).length ? '<div class="facts">' + b.tags.filter(function (t) { return t && t !== 'old-method'; }).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
      '<p class="lic">' + esc(b.licence || '') + (b.source ? ' · ' + esc(b.source) : '') + '</p></div>' +
      (rel.length ? '<h2 class="lh">Related books</h2>' + row(rel) : '');
  }

  /* ---------- search ---------- */
  var SYN = { car: 'vehicle automobile motor truck', truck: 'vehicle lorry motor', engine: 'motor diesel gas', doctor: 'medical medicine first aid surgery nursing',
    medicine: 'medical drug doctor', injury: 'first aid wound', gun: 'rifle firearm shooting marksmanship pistol', rifle: 'gun shooting marksmanship',
    cook: 'cookery recipe food kitchen baking', food: 'cookery farming garden preserve canning', farm: 'agriculture farming soil crop livestock',
    garden: 'gardening vegetable fruit orchard', water: 'well pump supply purification', house: 'building carpentry home construction',
    build: 'building carpentry construction masonry', metal: 'blacksmith forge iron steel smithing', blacksmith: 'forge iron smithing',
    radio: 'electricity wireless signal', power: 'electricity generator engine', fish: 'fishing angling trout salmon', hunt: 'hunting trapping game deer',
    trap: 'trapping snare deadfall', school: 'reader primer arithmetic spelling', maths: 'arithmetic algebra geometry', math: 'arithmetic algebra geometry',
    map: 'navigation surveying compass', star: 'astronomy navigation', soap: 'soap candle crafts', leather: 'tanning leather', jeep: 'willys truck vehicle' };
  function words(s) { return String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(' ').filter(function (w) { return w.length > 1; }); }
  function ed(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prev = [], cur, i, j; for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) { cur = [i]; var best = i;
      for (j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (cur[j] < best) best = cur[j]; }
      if (best > max) return max + 1; prev = cur; }
    return prev[b.length];
  }
  var IDX = null;
  function index() {
    if (IDX) return IDX;
    IDX = CAT.items.map(function (b) { return { b: b, w: words([b.title, b.by, (SH[b.shelf] || {}).name, b.topic, (b.tags || []).join(' '), b.brand, b.model].join(' ')) }; });
    return IDX;
  }
  function wmatch(q, w) {   // 3 = exact, 2 = prefix, 1 = typo
    if (w === q) return 3; if (q.length >= 3 && w.indexOf(q) === 0) return 2;
    if (q.length === 3 && w.length <= 4 && ed(q, w, 1) <= 1) return 1;   // jep -> jeep
    if (q.length >= 4 && ed(q, w, q.length >= 7 ? 2 : 1) <= (q.length >= 7 ? 2 : 1)) return 1; return 0;
  }
  function find(q) {
    var qs = words(q); if (!qs.length) return [];
    var keys = Object.keys(SYN);
    var groups = qs.map(function (x) { var g = [x]; keys.forEach(function (k) { if (wmatch(x, k)) g = g.concat(words(SYN[k])); }); return g; });
    var out = [];
    index().forEach(function (e) {
      var sc = 0, all = true;
      groups.forEach(function (g, gi) {
        var bestw = 0;
        e.w.forEach(function (w) { g.forEach(function (x, k) { var m = wmatch(x, w); if (m) bestw = Math.max(bestw, k === 0 ? m * 3 : m); }); });
        if (!bestw) all = false; sc += bestw;
      });
      if (all) out.push([sc * 1000 + score(e.b) / 100, e.b]);
    });
    return out.sort(function (a, b) { return b[0] - a[0]; }).map(function (x) { return x[1]; });
  }
  /* wiki: titles from wiki/<topic>/index.js (loaded on the first search; missing on lite phones without the wiki pack) */
  var WK = { ready: false, list: [], wait: [] };
  function wiki(cb) {
    if (WK.ready) return cb();
    WK.wait.push(cb); if (WK.wait.length > 1) return;
    window.WIKI = { topics: function (t) { var left = t.length; if (!left) done();
        t.forEach(function (x) { load('wiki/' + x[0] + '/index.js', function () { if (--left === 0) done(); }); }); },
      index: function (k, label, src, idx) { idx.forEach(function (a) { WK.list.push([a[1].toLowerCase(), a[1], k, a[0], label]); }); } };
    function done() { WK.ready = true; WK.wait.forEach(function (f) { f(); }); WK.wait = []; }
    if (window.SK_SITE && !SK_SITE.isApp) return done();   /* the encyclopedia is only in the phone apps */
    load('wiki/topics.js', function (err) { if (err) done(); });
  }
  function load(src, cb) { var s = document.createElement('script'); s.src = src; s.onload = function () { cb(); }; s.onerror = function () { cb(true); }; document.head.appendChild(s); }
  function wikiFind(q) {
    var ql = q.toLowerCase().trim(); if (ql.length < 3) return [];
    var a = [], b = [];
    for (var i = 0; i < WK.list.length && a.length < 8; i++) { var t = WK.list[i][0]; if (t === ql || t.indexOf(ql) === 0) a.push(WK.list[i]); else if (b.length < 8 && t.indexOf(' ' + ql) >= 0) b.push(WK.list[i]); }
    return a.concat(b).slice(0, 8);
  }
  function searchBox(v) { return '<div class="lsearch"><span class="ic">' + ico('search', 22) + '</span><input id="q" type="search" enterkeyhint="search" autocomplete="off" placeholder="Search books, manuals &amp; wiki" value="' + esc(v) + '"></div>'; }
  var tmr = null;
  function wireSearch() {
    var q = document.getElementById('q'); if (!q) return;
    q.oninput = function () { clearTimeout(tmr); tmr = setTimeout(function () { var v = q.value.trim(); if (v.length >= 2) location.hash = '#/search/' + encodeURIComponent(v); else if (!v && /^#\/search/.test(location.hash)) location.hash = '#/'; }, 250); };
  }
  function search(v) {
    head('Search', 'Rebuild Library');
    var res = find(v);
    M.innerHTML = searchBox(v) + '<div class="res2" id="RS"><h3>Books (' + res.length + ')</h3>' + (res.length ? res.slice(0, 60).map(function (b) {
      return '<a class="r" href="#/book/' + encodeURIComponent(b.id) + '">' + cover(b) + '<span><b>' + esc(b.title) + '</b><small>' + esc((SH[b.shelf] || {}).name || '') + (b.year ? ' · ' + b.year : '') + (b.builtin ? ' · Built in' : ' · ' + esc(packName(b.pack)) + ' pack') + '</small></span></a>';
    }).join('') : '<div class="empty">No books match. Try a shorter word, or another word for it.</div>') + '<div id="WR"></div></div>';
    var q = document.getElementById('q'); wireSearch(); q.focus(); try { q.setSelectionRange(q.value.length, q.value.length); } catch (e) { }
    wiki(function () {
      var w = wikiFind(v), el = document.getElementById('WR'); if (!el || !w.length) return;
      el.innerHTML = '<h3>Wikipedia articles</h3>' + w.map(function (a) { return '<a class="r wiki" href="wiki.html#' + a[2] + '/' + encodeURIComponent(a[3]) + '"><span class="wi">W</span><span><b>' + esc(a[1]) + '</b><small>' + esc(a[4]) + '</small></span></a>'; }).join('');
    });
  }

  /* ---------- router ---------- */
  function render() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/');
    if (h[0] === 'shelf') shelf(h[1]); else if (h[0] === 'best') shelf('best'); else if (h[0] === 'book') book(h.slice(1).join('/'));
    else if (h[0] === 'search') search(h.slice(1).join('/')); else home();
    if (h[0] !== 'search') window.scrollTo(0, 0);
  }
  window.bookBack = function () { if (location.hash && location.hash !== '#/' && location.hash !== '#') { history.back(); return 1; } return 0; };
  function start() {
    CAT = window.CATALOGUE;
    if (!CAT || !CAT.items || CAT.items.length < 450) { M.innerHTML = '<div class="empty" role="alert"><b>This book did not load. Open it again, or reinstall.</b></div>'; if (window.SK_SITE && SK_SITE.markBroken) SK_SITE.markBroken(); return; }
    CAT.items.forEach(function (b) { BY[b.id] = b; }); CAT.shelves.forEach(function (s) { SH[s.id] = s; });
    window.LIB = { cat: CAT, find: find };
    window.addEventListener('hashchange', render); render();
  }
  start();
})();
