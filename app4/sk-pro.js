/* SK Pro app shell v4 (Survival Knowledge, 17 Nov 2026).
   One page for the whole app, switched by #/route, so nothing reloads between screens (the old engine reloaded every book
   on every page: that was the lag). Needs before it: app.js (window.APP), sk-icons.js (SKI), sk.js (xapp: links),
   bookkit.js (Book), books_all.js, kit.js (Kit), app_tools.js (APP_TOOLS); sk-xsearch.js optional.
   Routes: #/  #/guides  #/az  #/b/<book>  #/r/<book>/<chapter>  #/search/<q>  #/tools[/<id>]  #/saved  #/about
   Old links still work: books.html#book/ch, tools.html#c-id, index.html.
   Features: covers, right-now tiles, group size (1 / 10 / 70), tip of the day, tricks carousel, progress, continue reading,
   A to Z index, quick answer, on-this-page, read aloud, text size, save, notes, mark done, scaling-up box, emergency sheet
   with location and torch, typo-tolerant search, cross-app search. */
(function () {
  'use strict';
  var A = window.APP || {}, H = A.home || {}, T = window.APP_TOOLS || {}, P = A.pro || {};
  var M = document.getElementById('main');
  var NAMES = window.SKAPPS || { 1: 'Survive & Hunt', 2: 'Food, Water & Health', 3: 'Machines, Power & Build', 4: 'People & Groups', 5: 'Rebuild Library' };
  var APPC = { 1: '#E2681C', 2: '#1E9E4A', 3: '#C98A00', 4: '#0E8F8A', 5: '#1C86E0' };
  var GROUP = [[1, 'Just me', '1 person'], [10, 'Small group', 'about 10'], [70, 'Large group', 'up to 70']];
  var cleanup = null, C = window.SKC, NZ = !!(C && C.code === 'nz');   /* country.js */

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function get(k, d) { try { var v = localStorage.getItem('skp.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem('skp.' + k, JSON.stringify(v)); } catch (e) { } }
  function has(n) { return window.SKI && window.SKI_NAMES && SKI_NAMES.indexOf(n) >= 0; }
  function ic(n, s) { return has(n) ? SKI(n, s || 20) : ''; }
  function chev() { return '<span class="chev">' + (ic('arrow', 18) || '›') + '</span>'; }
  function bookIconName(b) { var I = H.bookIcons || {}; return has(I[b.id]) ? I[b.id] : has(b.ski) ? b.ski : has(b.icon) ? b.icon : 'book'; }
  function bookIcon(b, s) { var n = bookIconName(b); if (n !== 'book') return ic(n, s); return (window.SKIc ? SKIc(b.icon, 'book', s) : '') || ic('book', s); }
  var EXPECTED_CH = { 1: 805, 2: 723, 3: 364, 4: 122, 5: 93 };
  function totalChapters() { if (!window.Book || !Book.all) return 0; var c = 0; Book.all().forEach(function (b) { if (b && b.chapters) c += b.chapters.length; }); return c; }
  function visible() { return (window.Book && Book.all) ? Book.all().filter(function (b) { return !b.hidden && !b.linkOnly && b.chapters && b.chapters.length; }) : []; }
  function words(html) { var t = Book.text(html || ''); return t ? t.split(' ').length : 0; }
  function mins(n) { return Math.max(1, Math.round(n / 200)); }
  function group() { return get('group', 1); }
  function toast(t) { var o = document.querySelector('.toast'); if (o) o.remove(); var d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 1900); }
  function rhref(b, c) { return '#/r/' + b.id + '/' + c.id; }
  function chapterHref(b, c) { return c.href ? fixHref(c.href) : rhref(b, c); }
  function fixHref(h) {
    if (!h) return h;
    var m = /^(?:\.\/)?books\.html#([^/]+)(?:\/(.+))?$/.exec(h);
    if (m) return m[2] ? '#/r/' + m[1] + '/' + m[2] : '#/b/' + m[1];
    if (/^(?:\.\/)?books\.html$/.test(h)) return '#/guides';
    m = /^(?:\.\/)?tools\.html(?:#(.+))?$/.exec(h);
    if (m) return '#/tools' + (m[1] ? '/' + m[1] : '');
    if (/^(?:\.\/)?index\.html$/.test(h)) return '#/';
    return h;
  }
  function done() { return get('done', {}); }
  function bookDone(b) { var d = done(); return b.chapters.filter(function (c) { return d[b.id + '/' + c.id]; }).length; }
  function counts() {
    var b = visible(), ch = 0; b.forEach(function (x) { ch += x.chapters.length; });
    return { books: b.length, ch: ch, calcs: (T.calcs || []).length, lists: (T.lists || []).length, flows: (T.flows || []).length, recs: (T.trackers || []).length };
  }
  function ver() { try { return (window.SH && SH.version ? SH.version() : '') || (window.SK_SITE && SK_SITE.save && SK_SITE.save.meta && SK_SITE.save.meta.version) || A.version; } catch (e) { return A.version; } }
  function daySeed() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); }

  /* looks live in sk-looks.js (shared with the older pages) */
  var LOOKS = SKLook.LOOKS, LOOKNOTE = SKLook.NOTE, lookCols = SKLook.cols, applyLook = SKLook.apply;
  function look() { return SKLook.current(); }
  function dens(v) { if (v) set('dens', v); document.documentElement.classList.toggle('compact', get('dens', 'roomy') === 'compact'); }
  function closePop() { [].forEach.call(document.querySelectorAll('.pop,.scrim.clear'), function (x) { x.remove(); }); [].forEach.call(document.querySelectorAll('[data-looks]'), function (b) { b.classList.remove('on'); }); if (window.sheetOpen === closePop) window.sheetOpen = null; }
  function looksPop() {
    if (document.querySelector('.pop')) { closePop(); return; }
    var s = document.createElement('div'); s.className = 'scrim s2 clear'; s.onclick = closePop;
    var d = document.createElement('div'); d.className = 'pop'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Colours and display');
    var cur = look(), groups = ['Bright', 'Two-tone', 'Night'], dn = get('dens', 'roomy');
    d.innerHTML = '<p class="ptitle">Colours and display</p><span class="lab">' + LOOKS.length + ' looks. Remembered on this phone.</span>' + groups.map(function (g) {
      return (g === 'Bright' ? '' : '<span class="lab">' + LOOKNOTE[g] + '</span>') + '<div class="looks">' + LOOKS.filter(function (L) { return L[7] === g; }).map(function (L) { var c = lookCols(L);
        return '<button class="look' + (L[0] === cur ? ' on' : '') + '" type="button" data-look="' + L[0] + '"><i style="background:linear-gradient(135deg,' + c.sd + ' 0 42%,' + c.ac + ' 42% 62%,' + c.bg + ' 62%)"></i>' + L[1] + '</button>'; }).join('') + '</div>'; }).join('') +
      '<span class="lab">Display</span>' +
      '<div class="prow"><span>Text size</span><div class="seg"><button type="button" data-fs="-1" aria-label="Smaller text">A−</button><button type="button" data-fs="1" aria-label="Bigger text">A+</button></div></div>' +
      '<div class="prow"><span>Spacing</span><div class="seg"><button type="button" data-dens="roomy"' + (dn === 'roomy' ? ' class="on"' : '') + '>Roomy</button><button type="button" data-dens="compact"' + (dn === 'compact' ? ' class="on"' : '') + '>Compact</button></div></div>' +
      '<div class="prow"><span>Planning for</span>' + groupSeg() + '</div>' + (C ? '<div class="prow"><span>Country</span>' + C.seg() + '</div>' : '') +
      '<button class="btn white block" type="button" data-closepop="1" style="margin-top:14px">Done</button>';
    document.body.appendChild(s); document.body.appendChild(d); window.sheetOpen = closePop;
    var b = document.querySelector('[data-looks]'); if (b) b.classList.add('on');
  }

  /* ---------- chrome: side menu, top bar, bottom nav ---------- */
  var NAV = [['home', 'home', 'Home', '#/'], ['guides', 'book', 'Guides', '#/guides'], ['search', 'search', 'Search', '#/search'], ['tools', 'tools', 'Tools', '#/tools'], ['saved', 'bookmark', 'My stuff', '#/saved']];
  function sideHtml() {
    var n = counts(), bs = visible();
    function a(href, icon, label, extra) { return '<a href="' + href + '">' + icon + '<span>' + esc(label) + '</span>' + (extra != null ? '<em>' + extra + '</em>' : '') + '</a>'; }
    function h(t) { return '<h6>' + t + '</h6>'; }
    var tl = [['flows', 'compass', 'Step-by-step helpers', n.flows], ['calc', 'calc', 'Calculators', n.calcs], ['lists', 'check', 'Checklists', n.lists], ['records', 'list', 'Records', n.recs]].filter(function (x) { return x[3]; });
    return '<a class="brand" href="#/"><img src="img/icon.png" alt="" onerror="this.remove()"><span><b>' + esc(A.name || '') + '</b><small>SK series · app ' + esc(A.num) + ' of 5</small></span></a><nav aria-label="Menu">' +
      h('Overview') + a('#/', ic('home', 17), 'Home') + a('#/search', ic('search', 17), 'Search') + a('#/saved', ic('bookmark', 17), 'My stuff') +
      '<a href="#" data-looks="1" onclick="return false">' + ic('sun', 17) + '<span>Colours and day/night</span></a>' +
      h('Guides') + a('#/guides', ic('book', 17), 'All guides', bs.length) + a('#/az', ic('list', 17), 'A to Z index', n.ch) +
      bs.map(function (b) { return a('#/b/' + b.id, bookIcon(b, 17), b.title, b.chapters.length); }).join('') +
      (tl.length ? h('Tools') + tl.map(function (x) { return a('#/tools/' + x[0], ic(x[1], 17), x[2], x[3]); }).join('') + a('print_book.html', ic('print', 17), 'Print or PDF') : '') +
      h('Series') + [1, 2, 3, 4, 5].map(function (k) { return a(k === A.num ? '#/about' : 'xapp:' + k + '/index.html', '<i class="n" style="--c:' + APPC[k] + '">' + k + '</i>', NAMES[k], k === A.num ? 'here' : null); }).join('') +
      h('This app') + a('#/about', ic('info', 17), 'About and how to check it') + (window.Book && Book.get('credits') ? a('#/b/credits', ic('star', 17), 'Sources and credits') : '') +
      '</nav><div class="side-f"><b>Free. Works offline.</b>No ads, no accounts, no tracking. Version ' + esc(ver()) + '</div>';
  }
  function clock() { var el = document.getElementById('clock'); if (!el) return; var d = new Date(); el.textContent = d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }) + ' · ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function grpLabel() { var b = document.querySelector('[data-grp] b'); if (b) b.textContent = group(); }
  function closeSide() { var s = document.querySelector('.side'); if (s) s.classList.remove('open'); var x = document.querySelector('.scrim.sd'); if (x) x.remove(); if (window.sheetOpen === closeSide) window.sheetOpen = null; }
  function openSide() { var s = document.querySelector('.side'); s.classList.add('open'); var x = document.createElement('div'); x.className = 'scrim sd'; x.onclick = closeSide; document.body.appendChild(x); window.sheetOpen = closeSide; }
  function chrome() {
    var side = document.createElement('aside'); side.className = 'side'; side.innerHTML = sideHtml();
    var bar = document.createElement('header'); bar.className = 'bar';
    bar.innerHTML = '<button class="tb icon menu" type="button" data-menu="1" aria-label="Menu">' + ic('list', 22) + '</button>' +
      '<a class="bname" href="#/"><small>Survival Knowledge</small><b>' + esc(A.name || '') + '</b></a>' +
      '<label class="sbox">' + ic('search', 17) + '<input id="tq" type="search" placeholder="Search ' + counts().ch.toLocaleString() + ' chapters by word or topic" autocomplete="off" aria-label="Search"></label>' +
      '<span class="sp"></span><span class="st' + (DATA_OK ? '' : ' bad') + '" data-saved-state="' + (DATA_OK ? ((window.SK_SITE && SK_SITE.save && SK_SITE.save.state) || 'start') : 'broken') + '"><i class="dot"></i><span data-saved="1">' + esc(DATA_OK ? ((window.SK_SITE && SK_SITE.savedText) || 'Checking…') : 'Book did not load') + '</span></span><span class="st plain" id="clock"></span>' +
      '<button class="tb wide" type="button" data-grp="1" aria-label="Group size">Group of <b>1</b></button>' +
      '<a class="tb icon nowide" href="#/search" aria-label="Search">' + ic('search', 18) + '</a>' +
      '<button class="tb icon nowide" type="button" data-looks="1" aria-label="Colours and display">' + ic('sun', 18) + '</button>' +
      '<button class="tb wide" type="button" data-looks="1">' + ic('sun', 15) + 'Colours</button>' +
      '<a class="tb wide" href="#/about">Help</a>' +
      '<button class="sos" type="button" data-sos="1" aria-label="Emergency: numbers and first steps">' + ic('phone', 14) + 'Emergency</button>';
    document.body.insertBefore(bar, document.body.firstChild); document.body.insertBefore(side, bar);
    var rp = document.createElement('div'); rp.className = 'rprog'; rp.id = 'rprog'; document.body.appendChild(rp);
    var nav = document.createElement('nav'); nav.className = 'nav'; nav.setAttribute('aria-label', 'Main');
    nav.innerHTML = NAV.map(function (n) { return '<a href="' + n[3] + '" data-n="' + n[0] + '"><span class="pill">' + ic(n[1], 21) + '</span>' + n[2] + '</a>'; }).join('');
    document.body.appendChild(nav);
    var tq = bar.querySelector('#tq'), tmr = 0;
    tq.addEventListener('input', function () { clearTimeout(tmr); tmr = setTimeout(function () { var v = tq.value.trim(); if (v.length >= 2) location.hash = '/search/' + encodeURIComponent(v); }, 220); });
    clock(); setInterval(clock, 30000); grpLabel();
  }
  function navOn(k) {
    [].forEach.call(document.querySelectorAll('.nav a'), function (a) { var on = a.getAttribute('data-n') === k; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var cur = location.hash || '#/', best = null, m = /^#\/r\/([^/]+)/.exec(cur); if (m) cur = '#/b/' + m[1];
    [].forEach.call(document.querySelectorAll('.side nav a'), function (a) { var on = !best && a.getAttribute('href') === cur; if (on) best = a; a.classList.toggle('on', on); });
    if (best && best.scrollIntoView && window.innerWidth >= 1000) { var r = best.getBoundingClientRect(); if (r.top < 60 || r.bottom > window.innerHeight - 20) best.scrollIntoView({ block: 'center' }); }
  }

  /* ---------- emergency sheet ---------- */
  var torchOn = false;
  function sos() {
    var s = document.createElement('div'); s.className = 'scrim s2';
    var d = document.createElement('div'); d.className = 'sheet'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Emergency');
    var canTorch = false; try { canTorch = !!(window.SH && SH.hasTorch && SH.hasTorch()); } catch (e) { }
    d.innerHTML = '<h2>' + ic('phone') + ' Emergency</h2>' +
      (NZ ? '<a class="call" href="tel:111"><span class="num">111</span><span><b>Police, fire, ambulance</b><small>New Zealand</small></span></a>' +
        '<a class="call" href="tel:0800764766"><span class="num">0800 764 766</span><span><b>National Poisons Centre</b><small>24 hours, all of New Zealand</small></span></a>' +
        '<a class="call" href="tel:0800611116"><span class="num">0800 611 116</span><span><b>Healthline</b><small>Health advice, 24 hours</small></span></a>' :
      '<a class="call" href="tel:000"><span class="num">000</span><span><b>Police, fire, ambulance</b><small>Australia. From a mobile you can also dial 112.</small></span></a>' +
      '<a class="call" href="tel:131126"><span class="num">13 11 26</span><span><b>Poisons Information Centre</b><small>24 hours, Australia-wide</small></span></a>' +
      '<a class="call" href="tel:132500"><span class="num">132 500</span><span><b>SES</b><small>Flood and storm help</small></span></a>') +
      (C ? '<div class="prow"><span>I am in</span>' + C.seg() + '</div>' : '') +
      '<div class="panel" id="loc" style="box-shadow:none;border:1px solid var(--line)"><b>' + ic('pin', 18) + ' My location</b><p class="muted small" style="margin:4px 0 8px">Read these numbers to the operator, or write them down. GPS works with no phone signal.</p><div class="out"></div>' +
      '<div class="two"><button class="btn white" type="button" data-loc="1">' + ic('pin', 18) + 'Find me</button>' + (canTorch ? '<button class="btn white" type="button" data-torch="1">' + ic('sun', 18) + 'Torch</button>' : '<span></span>') + '</div></div>' +
      (A.num !== 1 ? '<a class="btn block" href="xapp:1/survive.html#/home" style="margin-top:12px;background:var(--red)">' + ic('cross', 18) + 'First aid (SK Survive &amp; Hunt)</a>' : '<a class="btn block" href="survive.html#/home" style="margin-top:12px;background:var(--red)">' + ic('cross', 18) + 'Emergency cards and first aid</a>') +
      '<button class="btn white block" type="button" data-close="1">Close</button>';
    function close() { s.remove(); d.remove(); window.sheetOpen = null; }
    s.onclick = close; window.sheetOpen = close;
    d.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) close();
      if (e.target.closest('[data-loc]')) locate(d.querySelector('#loc .out'));
      if (e.target.closest('[data-torch]')) { torchOn = !torchOn; try { SH.torch(torchOn); } catch (x) { } toast(torchOn ? 'Torch on' : 'Torch off'); }
    });
    document.body.appendChild(s); document.body.appendChild(d);
    var L = get('lastLoc', null);
    if (L) d.querySelector('#loc .out').innerHTML = '<p class="muted small">Last fix ' + esc(new Date(L.at).toLocaleString()) + ': ' + L.lat.toFixed(5) + ', ' + L.lon.toFixed(5) + '</p>';
  }
  function locate(out) {
    function show(lat, lon, acc, err) {
      if (err || (!lat && !lon)) { out.innerHTML = '<div class="warn">' + esc(err || 'No GPS fix yet. Go outside with a clear view of the sky and try again.') + '</div>'; return; }
      out.innerHTML = '<div class="big">' + lat.toFixed(5) + ', ' + lon.toFixed(5) + '</div><p class="muted small">' + (acc ? 'Within about ' + Math.round(acc) + ' m' : '') + '</p>';
      set('lastLoc', { lat: lat, lon: lon, at: Date.now() });
    }
    out.innerHTML = '<p class="muted">Finding you…</p>';
    var Ph = window.SH || window.Phone || window.SV;
    if (Ph && Ph.locate) { window.onLocation = show; window.svLoc = show; Ph.locate(); return; }
    if (!navigator.geolocation) return show(0, 0, 0, 'Location is not available here.');
    navigator.geolocation.getCurrentPosition(function (p) { show(p.coords.latitude, p.coords.longitude, p.coords.accuracy); },
      function () { show(0, 0, 0, 'Location permission was not given.'); }, { enableHighAccuracy: true, timeout: 30000 });
  }

  /* ---------- pieces ---------- */
  function rowsHtml(items) { return '<div class="rows">' + items.join('') + '</div>'; }
  function row(href, title, sub, lead, meta) {
    return '<a class="row" href="' + esc(href) + '">' + (lead || '') + '<span class="tx"><b>' + esc(title) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>' + (meta != null ? '<span class="rm">' + esc(meta) + '</span>' : '') + chev() + '</a>';
  }
  function groupSeg() {
    var g = group();
    return '<div class="seg" role="group" aria-label="Planning for">' + GROUP.map(function (x) {
      return '<button type="button" data-group="' + x[0] + '"' + (g === x[0] ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + x[1] + '<small>' + x[2] + '</small></button>'; }).join('') + '</div>';
  }
  function kcls(b) { var all = Book.all(), i = all.indexOf(b); return 'k' + ((i < 0 ? 0 : i) % 8 + 1); }
  function photo(b) { var c = (P.covers || {})[b.id] || b.cover; return c ? '<img class="ph" src="' + esc(c) + '" alt="" loading="lazy" onerror="this.remove()">' : ''; }
  function cover(b) {
    var isNew = (P.newBooks || []).indexOf(b.id) >= 0, d = bookDone(b);
    return '<a class="cover ' + kcls(b) + '" href="#/b/' + b.id + '">' + photo(b) + '<span class="wm">' + bookIcon(b, 110) + '</span>' + (isNew ? '<span class="new">New</span>' : '') +
      '<span class="tx"><b>' + esc(b.title) + '</b><small>' + b.chapters.length + (b.chapters.length === 1 ? ' chapter' : ' chapters') + (d ? ' · ' + d + ' done' : '') + '</small></span></a>';
  }
  /* 20 Dec: each app's home has a big line drawing of its own subject behind the title */
  var SV = function (d) { return '<svg class="subj" viewBox="0 0 240 240" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var SUBJ = {
    1: SV('<circle cx="120" cy="120" r="92"/><circle cx="120" cy="120" r="70" stroke-width="2.5"/><path d="M120 28v18M120 194v18M28 120h18M194 120h18"/><path d="M120 54l20 66-20 66-20-66z"/><path d="M120 54l20 66h-40z" fill="#fff" fill-opacity=".35"/><circle cx="120" cy="120" r="7"/>'),
    2: SV('<path d="M120 22c30 44 62 82 62 122a62 62 0 0 1-124 0c0-40 32-78 62-122z"/><path d="M90 150a30 30 0 0 0 30 30" stroke-width="4"/><path d="M178 70c20-4 38 4 46 20-18 6-36 2-46-20z"/><path d="M178 70c10 10 22 16 46 20" stroke-width="2.5"/>'),
    3: SV('<path d="M120 46l12 2 6 16 14 6 15-8 9 8 8 9-8 15 6 14 16 6 2 12-2 12-16 6-6 14 8 15-8 9-9 8-15-8-14 6-6 16-12 2-12-2-6-16-14-6-15 8-9-8-8-9 8-15-6-14-16-6-2-12 2-12 16-6 6-14-8-15 8-9 9-8 15 8 14-6 6-16z"/><circle cx="120" cy="120" r="30"/><path d="M60 214l40-40M52 206l16 16"/>'),
    4: SV('<circle cx="120" cy="76" r="26"/><path d="M70 196c0-36 22-62 50-62s50 26 50 62"/><circle cx="54" cy="104" r="18"/><path d="M18 196c0-28 16-46 36-46 9 0 17 3 23 9"/><circle cx="186" cy="104" r="18"/><path d="M222 196c0-28-16-46-36-46-9 0-17 3-23 9"/>'),
    5: SV('<path d="M120 64c-24-16-60-20-96-14v140c36-6 72-2 96 14 24-16 60-20 96-14V50c-36-6-72-2-96 14z"/><path d="M120 64v140"/><path d="M44 84c20-3 40-1 58 6M44 112c20-3 40-1 58 6M44 140c20-3 40-1 58 6M138 90c18-7 38-9 58-6M138 118c18-7 38-9 58-6M138 146c18-7 38-9 58-6" stroke-width="3"/>')
  };
  var TOPO = '<svg class="topo" viewBox="0 0 200 200" fill="none" stroke="#fff" stroke-width="1.6" aria-hidden="true"><path d="M100 96c8-3 16 2 15 10s-11 12-19 8-9-14-3-19"/><path d="M98 78c20-8 42 6 40 28s-28 34-48 22-22-36-6-48"/><path d="M92 58c34-14 70 10 66 46s-46 56-80 36-36-60-10-80"/><path d="M84 38c48-20 98 14 92 64s-66 78-112 50S14 68 50 40"/><path d="M76 18c62-26 126 18 118 82s-86 100-144 64S2 56 48 22"/></svg>';

  /* tricks: pulled from the app's "Clever shortcuts" book (<li><b>Title.</b> text <i>Why:</i> reason</li>) */
  var TR = null;
  function tricks() {
    if (TR) return TR; TR = [];
    var b = Book.get('hacks'); if (!b) return TR;
    b.chapters.forEach(function (c) {
      if (/myth/i.test(c.id)) return;
      var re = /<li>\s*<b>([^<]{4,90})<\/b>([\s\S]*?)<\/li>/g, m;
      while ((m = re.exec(c.body || ''))) {
        var parts = m[2].split(/<i>\s*Why:?\s*<\/i>/i), txt = Book.text(parts[0]);
        if (txt.length < 20 || txt.length > 330) continue;
        TR.push({ t: m[1].replace(/\.\s*$/, ''), p: txt, why: parts[1] ? Book.text(parts[1]) : '', h: rhref(b, c), from: c.t });
      }
    });
    return TR;
  }
  function pick(arr, n, seed) { var out = [], used = {}, i = seed; while (out.length < Math.min(n, arr.length)) { i = (i * 7919 + 104729) % 1000003; var k = i % arr.length; if (!used[k]) { used[k] = 1; out.push(arr[k]); } } return out; }

  /* ---------- screens ---------- */
  function bstat(b) { if (b._st) return b._st; var w = 0; b.chapters.forEach(function (c) { w += (c.body || '').length / 6.4; }); return (b._st = { w: Math.round(w), m: Math.max(1, Math.round(w / 200)) }); }
  function tfmt(m) { return m < 60 ? m + ' min' : (Math.round(m / 6) / 10) + ' h'; }
  function tagOf(b) { var w = b.title.replace(/[^A-Za-z ]/g, '').split(/\s+/).filter(function (x) { return x && !/^(and|the|of|to|a|in|for|it)$/i.test(x); }); return ((w[0] || 'G')[0] + ((w[1] || w[0] || 'G')[w[1] ? 0 : 1] || '')).replace(/^(.)(.)$/, function (m, a, c) { return a.toUpperCase() + c.toLowerCase(); }); }
  function strip(cells, cls) { return '<div class="strip' + (cls ? ' ' + cls : '') + '">' + cells.map(function (c) { return '<div class="cell"><span class="lab">' + c[0] + '</span><b>' + c[1] + '</b><small>' + c[2] + '</small>' + (c[3] != null ? '<span class="bar2"><i style="width:' + c[3] + '%"></i></span>' : '') + '</div>'; }).join('') + '</div>'; }
  var SORTS = [['order', 'Order'], ['az', 'A to Z'], ['size', 'Chapters'], ['read', 'Reading'], ['done', 'Done']];
  function boardRows() {
    var s = get('sort', 'order'), bs = visible().slice();
    function pc(b) { return bookDone(b) / b.chapters.length; }
    if (s === 'az') bs.sort(function (a, b) { return a.title.toLowerCase() < b.title.toLowerCase() ? -1 : 1; });
    if (s === 'size') bs.sort(function (a, b) { return b.chapters.length - a.chapters.length; });
    if (s === 'read') bs.sort(function (a, b) { return bstat(b).m - bstat(a).m; });
    if (s === 'done') bs.sort(function (a, b) { return pc(b) - pc(a); });
    return bs.map(function (b) { var p = Math.round(pc(b) * 100), isNew = (P.newBooks || []).indexOf(b.id) >= 0;
      return '<a class="brow" href="#/b/' + b.id + '"><span class="tag ' + kcls(b) + '">' + bookIcon(b, 18) + '</span>' +
        '<span class="bt"><b>' + esc(b.title) + (isNew ? ' <span class="tagl new">New</span>' : '') + '</b><small>' + esc((b.sub && !/^Book \d+$/i.test(b.sub) ? b.sub : '') || b.chapters.slice(0, 3).map(function (c) { return c.t; }).join(' · ')) + '</small></span>' +
        '<span class="nums"><span class="num"><b>' + b.chapters.length + '</b><small>CH</small></span><span class="num rd"><b>' + tfmt(bstat(b).m) + '</b><small>READ</small></span><span class="num pc"><b>' + p + '%</b><small>DONE</small></span></span>' +
        (p ? '<span class="bar2"><i style="width:' + p + '%"></i></span>' : '') + '</a>'; }).join('');
  }
  function board(title) {
    var s = get('sort', 'order');
    return '<div class="panel flush"><div class="ph"><span class="lab">' + title + '</span><span class="cnt">' + visible().length + '</span><span class="sp"></span><span class="lab">Sort</span><div class="sorts">' +
      SORTS.map(function (x) { return '<button class="tb' + (x[0] === s ? ' on' : '') + '" type="button" data-sort="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div></div><div id="board">' + boardRows() + '</div></div>';
  }
  function tipOf() {
    var L = []; visible().forEach(function (b) { if (/^(credits|pictures|gallery|recipes_idx|guidekit)$/.test(b.id)) return;
      b.chapters.forEach(function (c, i) { var q = String(c.q || '').replace(/<[^>]+>/g, ''); if (q.length > 70 && !/Photo:|CC BY|Wikimedia/.test(q)) L.push({ b: b, c: c, i: i, text: q, href: chapterHref(b, c) }); }); });
    if (L.length) return L[daySeed() % L.length];
    /* apps whose chapters have no quick-answer field: use the opening lines of a chapter instead */
    var all = []; visible().forEach(function (b) { if (/^(credits|pictures|gallery|recipes_idx|guidekit)$/.test(b.id)) return; b.chapters.forEach(function (c, i) { if (!c.href && (c.body || '').length > 500) all.push([b, c, i]); }); });
    if (!all.length) return null;
    var x = all[daySeed() % all.length], t = Book.text(x[1].body).slice(0, 240);
    return { b: x[0], c: x[1], i: x[2], text: t.slice(0, t.lastIndexOf(' ')) + '…', href: chapterHref(x[0], x[1]), open: 1 };
  }
  /* three-tap finder: guide, chapter, read */
  var FB = null, FC = null;
  function shortT(t) { return t.split('(')[0].trim(); }
  var FALL = false;
  function finderHtml() {
    var bs = visible().filter(function (b) { return !/^(credits|recipes_idx)$/.test(b.id); });
    if (!FB || !Book.get(FB)) { var rc = Kit.recent()[0], m = rc && /#([^/]+)\//.exec(rc.h); FB = (m && Book.get(m[1]) && m[1]) || (Book.get('water') ? 'water' : bs[0].id); }
    var b = Book.get(FB), cs = b.chapters, c = cs.filter(function (x) { return x.id === FC; })[0] || cs[0]; FC = c.id;
    var shown = cs.slice(0, 10); if (shown.indexOf(c) < 0) shown.push(c);
    var q = c.q ? Book.text(c.q) : Book.text((c.body || '').replace(/<\/(h\d|li|p|div|td|th|figcaption)>/g, '. ').replace(/<br\s*\/?>/g, ' ')).replace(/(\.\s*){2,}/g, '. ').replace(/^[\s.]+/, '').slice(0, 230); if (q.length > 260) q = q.slice(0, 257) + '…'; else if (!c.q && q) q += '…';
    function st(n, t) { return '<div class="stp"><i>' + n + '</i><span>' + t + '</span></div>'; }
    return st(1, P.pick1 || 'Pick a guide') + '<div class="pills">' + bs.filter(function (x, k) { return FALL || k < 8 || x.id === FB; }).map(function (x) { return '<button class="pl' + (x.id === FB ? ' on' : '') + '" type="button" data-fb="' + x.id + '">' + esc(shortT(x.title)) + '<small>' + x.chapters.length + '</small></button>'; }).join('') + (bs.length > 8 ? '<button class="pl more" type="button" data-fall="1">' + (FALL ? 'Show fewer' : 'All ' + bs.length + ' guides') + '</button>' : '') + '</div>' +
      st(2, 'Pick a chapter') + '<div class="pills">' + shown.map(function (x) { return '<button class="pl' + (x === c ? ' on' : '') + '" type="button" data-fc="' + esc(x.id) + '">' + esc(x.t) + '</button>'; }).join('') +
      (cs.length > shown.length ? '<a class="pl more" href="#/b/' + b.id + '">All ' + cs.length + ' chapters</a>' : '') + '</div>' +
      st(3, 'Read it') + '<a class="fprev" href="' + esc(chapterHref(b, c)) + '"><span class="lab">' + (c.q ? 'Quick answer' : 'It starts') + '</span><b>' + esc(c.t) + '</b><p>' + esc(q) + '</p><span class="btn">Read the chapter · ' + Math.max(1, Math.round((c.body || '').length / 6.4 / 200)) + ' min</span></a>';
  }
  function home() {
    var n = counts(), now = H.now || [], rc = Kit.recent(), d = done(), nd = Object.keys(d).length, bs = visible(), tm = 0;
    bs.forEach(function (b) { tm += bstat(b).m; });
    var nt = n.calcs + n.lists + n.flows + n.recs, pcd = Math.round(nd / Math.max(1, n.ch) * 100), dt = new Date();
    var HL = P.headline || [A.name + ',', 'ready before you need it.'];
    var h = '<section class="hero hero2">' + (SUBJ[A.num] || '') + '<div class="hl">' +
      '<h1>' + esc(HL[0]) + '<em>' + esc(HL[1]) + '</em></h1>' +
      '<p class="lead">' + (P.lead || '<b>' + bs.length + ' guides</b> written in plain words from named sources. Every chapter opens with a <b>quick answer</b>, then gives the full how-to with the reasons, checks and common mistakes.') + '</p>' +
      (P.cta ? '<a class="btn cta" href="' + esc(P.cta[1]) + '">' + esc(P.cta[0]) + ' ' + ic('arrow', 18) + '</a>' : '') + '</div>';
    if (now.length) h += '<div class="nowtop"><h2>What do you need right now?</h2><div class="now">' + now.map(function (q, i) {
      return '<a href="' + esc(fixHref(q[2])) + '"><span class="badge c' + (i % 8 + 1) + '">' + (ic(q[0], 21) || ic('arrow', 21)) + '</span>' + esc(q[1]) + '</a>'; }).join('') + '</div></div>';
    var tp = null; try { tp = tipOf(); } catch (e) { }
    if (tp) { var tx = tp.text.length > 250 ? tp.text.slice(0, 247) + '…' : tp.text, mn = Math.max(1, Math.round((tp.c.body || '').length / 6.4 / 200));
      var FEAT = '<div class="feat"><div class="fh"><span class="lab">' + (tp.open ? 'Today\'s chapter' : 'Today\'s quick answer') + '</span><span class="pl2">' + ic('clock', 14) + mn + ' min read</span></div><div class="fb">' +
        '<a class="ft" href="' + esc(tp.href) + '"><span class="no">' + (tp.i + 1) + '</span><span><h3>' + esc(tp.c.t) + '</h3><small>' + esc(tp.b.title) + ' · chapter ' + (tp.i + 1) + '</small></span></a>' +

        '<p><b>' + (tp.open ? 'It starts:' : 'Quick answer:') + '</b> ' + esc(tx) + '</p><div class="fl"><a href="' + esc(tp.href) + '">Read the full chapter</a><button type="button" data-random="1">Surprise me</button></div></div></div>'; }
    h += '</section>';
    var L = '', R = '';
    if (typeof FEAT === 'string') L += FEAT;
    if (rc.length) { var x = rc[0], m = /#([^/]+)\//.exec(x.h), rb = m && Book.get(m[1]), pc = rb ? Math.round(bookDone(rb) / rb.chapters.length * 100) : 0;
      L += '<div class="sec-h"><h2>Pick up where you left off</h2></div><a class="cont" href="' + esc(fixHref(x.h)) + '"><span class="ring" style="--p:' + pc + '">' + pc + '%</span><span class="tx"><small>' + esc(x.b) + '</small><b>' + esc(x.t) + '</b></span>' + chev() + '</a>'; }
    L += '<div class="finder"><h2>Find your answer in three taps</h2><div id="finder">' + finderHtml() + '</div></div>';
    /* 20 Dec: the 'right now' buttons moved up, straight under the top of the home page */
    /* 20 Dec: the full guide board lives on the Guides tab; home stays short */
    R += '<div class="sec-h"><h2>Who are you planning for?</h2></div>' + groupSeg() + '<p class="muted small" style="margin:8px 2px 0">Guides show a "Scaling up" box for one person, about 10, and up to 70. Yours is highlighted.</p>';
    var tk = [];   /* 20 Dec: tricks stay in their own guide, home stays short */
    if (tk.length) R += '<div class="sec-h"><h2>Tricks that work</h2><a href="#/b/hacks">All ' + tricks().length + '</a></div><div class="panel flush">' + tk.map(function (t) {
      return '<a class="trk" href="' + t.h + '"><b>' + esc(t.t) + '</b><p>' + esc(t.p) + '</p>' + (t.why ? '<span class="why"><i>WHY</i>' + esc(t.why) + '</span>' : '') + '</a>'; }).join('') + '</div>';
    var tl = [['flows', 'compass', 'Step-by-step helpers', n.flows, 'Answer questions, get a clear answer'], ['calc', 'calc', 'Calculators', n.calcs, 'Water, food, doses, stores'], ['lists', 'check', 'Checklists', n.lists, 'Tick off as you go'], ['records', 'list', 'Records', n.recs, 'Keep track over time']].filter(function (t) { return t[3]; });
    if (tl.length) R += '<div class="sec-h"><h2>Tools</h2><a href="#/tools">Open all ' + nt + '</a></div>' + rowsHtml(tl.map(function (t) { return row('#/tools/' + t[0], t[2], t[4], '<span class="ic">' + ic(t[1], 17) + '</span>', t[3]); }).concat([row('print_book.html', 'Print or save as PDF', 'The whole app as a paper book', '<span class="ic">' + ic('print', 17) + '</span>')]));
    var extra = (H.quick || []).filter(function (q) { return !/tools\.html$|print_book|books\.html#print/.test(q[1]); });
    if (extra.length) R += '<div class="sec-h"><h2>Quick links</h2></div>' + rowsHtml(extra.map(function (q) { return row(fixHref(q[1]), q[0].replace(/^[^A-Za-z0-9]+/, ''), '', '<span class="ic">' + ic(/xapp:/.test(q[1]) ? 'globe' : 'arrow', 17) + '</span>'); }));
    R += '<div class="sec-h"><h2>The Survival Knowledge series</h2></div>' + rowsHtml([1, 2, 3, 4, 5].map(function (k) {
      return row(k === A.num ? '#/about' : 'xapp:' + k + '/index.html', NAMES[k], '', '<span class="n app" style="--c:' + APPC[k] + '">' + k + '</span>', k === A.num ? 'This app' : 'Open'); }));
    h += '<div class="hb">';   /* 20 Dec: the numbers grid left the home page */
    h += '<div class="cols"><div>' + L + '</div><div>' + R + '</div></div></div>';
    if (H.warn) h += '<div class="warn" style="margin-top:16px">' + H.warn + '</div>';
    return { t: A.name, nav: 'home', html: h + foot() };
  }
  function foot() {
    return '<div class="foot">Survival Knowledge · ' + esc(A.name) + ' · version ' + esc(ver()) + '<br>Free. Works offline. No ads, no accounts, no tracking.<br>' +
      '<a href="#/about">About this app and how to check it</a>' + (window.Book && Book.get('credits') ? ' · <a href="#/b/credits">Sources and credits</a>' : '') + '</div>';
  }

  function guidesTabs(on) { return '<div class="tabs"><button class="chip' + (on === 'covers' ? ' on' : '') + '" type="button" data-view="covers">' + ic('book', 16) + 'Covers</button><button class="chip' + (on === 'board' ? ' on' : '') + '" type="button" data-view="board">' + ic('list', 16) + 'Board</button><a class="chip' + (on === 'az' ? ' on' : '') + '" href="#/az">A to Z index</a></div>'; }
  function guides() {
    var bs = visible(), n = counts(), v = get('view', 'covers');
    var h = '<div class="head"><p class="eyebrow">' + esc(A.name) + '</p><h1>Guides</h1><p>' + bs.length + ' guides, ' + n.ch.toLocaleString() + ' chapters. Each chapter opens with a quick answer, then the full how-to.</p></div>' + guidesTabs(v) +
      (v === 'board' ? board('All guides') : '<div class="covers">' + bs.map(cover).join('') + '</div>');
    return { t: 'Guides', nav: 'guides', html: h + foot() };
  }
  function az() {
    var all = []; visible().forEach(function (b) { b.chapters.forEach(function (c) { all.push([c.t, chapterHref(b, c), b.title]); }); });
    all.sort(function (a, b) { return a[0].toLowerCase() < b[0].toLowerCase() ? -1 : 1; });
    var by = {}; all.forEach(function (x) { var l = (x[0].replace(/^[^A-Za-z0-9]+/, '')[0] || '#').toUpperCase(); if (/[0-9]/.test(l)) l = '0-9'; (by[l] = by[l] || []).push(x); });
    var ls = Object.keys(by).sort();
    var h = '<div class="head"><p class="eyebrow">' + esc(A.name) + '</p><h1>A to Z index</h1><p>Every one of the ' + all.length.toLocaleString() + ' chapters, in alphabetical order.</p></div>' + guidesTabs('az') +
      '<div class="chips">' + ls.map(function (l) { return '<a class="chip" href="#" data-jump="az-' + l + '">' + l + '</a>'; }).join('') + '</div>' +
      ls.map(function (l) { return '<div class="az" id="az-' + l + '"><div class="letter">' + l + '</div>' + rowsHtml(by[l].map(function (x) { return row(x[1], x[0], x[2]); })) + '</div>'; }).join('');
    return { t: 'A to Z index', nav: 'guides', html: h };
  }

  function scaleBox(s, title) {
    var g = group(), keys = [[1, 'Just me'], [10, 'Small group (about 10)'], [70, 'Large group (up to 70)']];
    var parts = keys.filter(function (k) { return s[k[0]]; });
    if (!parts.length) return '';
    return '<section class="scale"><h2>' + ic('people', 20) + esc(title || 'Scaling up') + '</h2>' + parts.map(function (k) {
      return '<div class="sz' + (k[0] === g ? ' on' : '') + '"><b>' + k[1] + (k[0] === g ? ' · your plan' : '') + '</b>' + s[k[0]] + '</div>'; }).join('') + '</section>';
  }

  function book(b) {
    var d = done(), nd = bookDone(b), st = bstat(b), isNew = (P.newBooks || []).indexOf(b.id) >= 0;
    var next = b.chapters.filter(function (c) { return !d[b.id + '/' + c.id]; })[0] || b.chapters[0], pc = Math.round(nd / b.chapters.length * 100);
    var h = '<div class="bcover ' + kcls(b) + '">' + photo(b) + '<span class="wm">' + bookIcon(b, 150) + '</span><a class="back" href="#/guides">' + ic('back', 14) + 'All guides</a>' +
      '<p class="eyebrow">' + esc(b.sub && !/^Book \d+$/i.test(b.sub) ? b.sub : A.name) + '</p><h1>' + esc(b.title) + '</h1></div>' +
      strip([['Chapters', b.chapters.length, 'in this guide'], ['Reading', tfmt(st.m), 'about ' + st.w.toLocaleString() + ' words'], ['Done', nd + '<span class="muted" style="font-size:.7em"> / ' + b.chapters.length + '</span>', pc + '% finished', pc]].concat(
        window.innerWidth >= 620 ? [['Per chapter', Math.max(1, Math.round(st.m / b.chapters.length)) + ' min', 'average read'], ['Status', isNew ? 'New' : 'Ready', 'works offline'], ['Next', (b.chapters.indexOf(next) + 1), 'chapter to read']] : []), 'three');
    if (b.intro) h += '<div class="intro"><p>' + b.intro + '</p></div>';
    h += '<a class="btn block" style="margin-top:12px" href="' + chapterHref(b, next) + '">' + (nd ? 'Continue: ' : 'Start: ') + esc(next.t) + '</a>';
    if (b.scale) h += scaleBox(b.scale, 'Scaling up this guide');
    h += '<div class="sec-h"><h2>Contents</h2><span>' + nd + ' of ' + b.chapters.length + ' done</span></div>' + rowsHtml(b.chapters.map(function (c, i) {
      var dn = d[b.id + '/' + c.id], q = c.q ? Book.text(c.q) : '';
      return row(chapterHref(b, c), c.t, q ? q.slice(0, 120) + (q.length > 120 ? '…' : '') : '', '<span class="n' + (dn ? ' done' : '') + '">' + (dn ? '✓' : i + 1) + '</span>', Math.max(1, Math.round((c.body || '').length / 6.4 / 200)) + ' min'); }));
    h += '<a class="btn white block" href="print_book.html" style="margin-top:12px">' + ic('print', 18) + 'Print or save as PDF</a>';
    return { t: b.title, nav: 'guides', html: h };
  }

  function quick(c, body) {
    var head = '<h2>' + ic('bolt', 16) + 'Quick answer</h2>';
    var tmp = document.createElement('div'); tmp.innerHTML = body;
    function clean(el) {
      var h = el.innerHTML;
      if (typeof h === 'string') { var d = document.createElement('div'); d.innerHTML = h.replace(/<\/(?:p|li|div|h\d|br|tr|td|th|b|strong)>/gi, '$& '); return (d.textContent || '').replace(/\s+/g, ' ').replace(/ ([.,;:!?])/g, '$1').trim(); }
      return (el.textContent || '').replace(/\s+/g, ' ').trim();
    }
    function isGenericCall(t) { return /^Call (?:000|111) if anyone is in danger, badly hurt or not breathing normally\.?$/i.test(t); }
    var warns = [], seenW = {};
    [].forEach.call(tmp.querySelectorAll('.danger, .warn'), function (el) {
      var t = clean(el); if (!t || isGenericCall(t) || seenW[t]) return; seenW[t] = 1; warns.push(t);
    });
    function warnHtml(list, title) {
      if (!list.length) return '';
      return '<div class="qa-warn"><b>' + esc(title || 'Read all warnings first') + '</b><ul>' + list.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
    }
    if (c.q) {
      var qLow = (Book.text(c.q) || '').toLowerCase();
      var missW = warns.filter(function (w) { return qLow.indexOf(w.toLowerCase().slice(0, 32)) < 0; });
      return '<div class="qa">' + head + warnHtml(missW, 'Read all warnings first') + '<p>' + c.q + '</p></div>';
    }
    if (body.indexOf('class="quick') >= 0 || body.indexOf('class="keypts') >= 0) return '';
    /* Emergency cards are already a short step list: put warnings first without duplicating every step above the card body */
    var isCard = !!(c.grp && /^\s*(?:<div class="danger">[\s\S]*?<\/div>\s*)?<ol\b/i.test(body));
    if (isCard) {
      return warns.length ? '<div class="qa qa-card">' + warnHtml(warns, 'Read all warnings first') + '</div>' : '';
    }
    var lists = tmp.querySelectorAll('ol, ul'), first = null;
    for (var li = 0; li < lists.length; li++) { if (!lists[li].closest || !lists[li].closest('.warn, .danger')) { first = lists[li]; break; } }
    if (!first) first = lists[0];
    if (!first || first.children.length < 4) return '';
    var allPts = [].slice.call(first.children).map(clean).filter(Boolean);
    var totalLen = allPts.join(' ').length;
    if (totalLen <= 900) {
      return '<div class="qa">' + head + warnHtml(warns, 'Read all warnings first') + '<ul>' + allPts.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
    }
    var note = warns.length ? '<p class="qa-note"><b>Read all warnings first</b> — full list shown below with nothing cut off.</p>' : '<p class="qa-note">Full list shown below with nothing cut off.</p>';
    return '<div class="qa qa-long">' + head + note + warnHtml(warns, 'Warnings') + '<ul>' + allPts.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
  }

  var speaking = false;
  function stopSpeak() { speaking = false; try { if (window.SH && SH.stopSpeak) SH.stopSpeak(); } catch (e) { } try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { } }
  function speak(text) {
    try { if (window.SH && SH.speak) { speaking = !!SH.speak(text.slice(0, 3900)); return speaking; } } catch (e) { }
    try { if (window.speechSynthesis) { var u = new SpeechSynthesisUtterance(text); u.lang = 'en-AU'; u.rate = .95; speechSynthesis.speak(u); speaking = true; return true; } } catch (e) { }
    return false;
  }

  function chapter(b, id) {
    var i = 0; b.chapters.forEach(function (c, j) { if (c.id === id) i = j; });
    var c = b.chapters[i], p = b.chapters[i - 1], n = b.chapters[i + 1];
    var body = c.body || '', w = words(body), key = b.id + '/' + c.id;
    var me = { h: 'books.html#' + key, t: c.t, b: b.title, i: c.icon || b.icon };
    var note = get('notes', {})[key] || '';
    var h = '<div class="rhead"><p class="crumb"><a href="#/guides">Guides</a>/<a href="#/b/' + b.id + '">' + esc(b.title) + '</a>/<span>Chapter ' + (i + 1) + '</span></p>' +
      '<h1>' + esc(c.t) + '</h1><div class="meta"><span>Chapter ' + (i + 1) + ' of ' + b.chapters.length + '</span><span>' + mins(w) + ' min read</span><span>' + w.toLocaleString() + ' words</span></div>' +
      '<div class="acts noprint"><button class="act" type="button" data-save="1">' + ic('bookmark', 16) + '<span>Save</span></button>' +
      '<button class="act" type="button" data-listen="1">' + ic('pulse', 16) + '<span>Listen</span></button>' +
      '<button class="act" type="button" data-fs="-1" aria-label="Smaller text">A−</button><button class="act" type="button" data-fs="1" aria-label="Bigger text">A+</button>' +
      '<button class="act" type="button" data-jump="notes">' + ic('list', 16) + 'Notes</button>' +
      (window.SH && SH.share ? '<button class="act" type="button" data-share="1">' + ic('arrow', 16) + 'Share</button>' : '') + '</div></div>' +
      '<div class="reader"><div class="rmain">' + (C && C.isAu(b, c) ? '<div class="warn"><b>Australian page.</b> Phone numbers are set for New Zealand. Laws, wildlife and weather services here are Australia\'s. <a href="' + (A.num === 1 ? '#/r/nz/using' : 'xapp:1/index.html#/r/nz/using') + '">What is different</a></div>' : '') + quick(c, body) + (body.indexOf('<!--/actcard-->') > 0 ? '<div class="art body actwrap">' + body.slice(0, body.indexOf('<!--/actcard-->')) + '</div>' : '') + '<article class="art body">' + (body.indexOf('<!--/actcard-->') > 0 ? body.slice(body.indexOf('<!--/actcard-->') + 15) : body) + '</article>' + (c.scale ? scaleBox(c.scale) : '') +
      '<div class="done-box noprint"><button class="btn block" type="button" data-done="1"></button>' +
      '<div class="notes" id="notes"><label for="note">' + ic('list', 18) + 'My notes on this chapter</label><textarea id="note" placeholder="What worked, what you changed, where you keep the gear…">' + esc(note) + '</textarea><p class="muted small" style="margin:6px 0 0">Saved on this phone as you type.</p></div></div>' +
      '<p class="src">' + (c.src ? '<b>Sources:</b> ' + String(c.src).replace(/[.\s]+$/, '') + '. ' : '') + (window.Book && Book.get('credits') ? 'Every source used in this app is listed in <a href="#/b/credits">Sources and credits</a>.' : '') + '</p>' +
      '<p class="src sk-gen" style="color:inherit"><b>In an emergency call ' + (NZ ? '111' : '000') + '.</b> General information only, not medical, legal or trade advice.</p>' +
      '<div class="pn noprint">' + (p ? '<a href="' + chapterHref(b, p) + '"><small>Previous</small><b>' + esc(p.t) + '</b></a>' : '') +
      (n ? '<a class="nx" href="' + chapterHref(b, n) + '"><small>Next</small><b>' + esc(n.t) + '</b></a>' : '<a class="nx" href="#/b/' + b.id + '"><small>End of guide</small><b>Back to contents</b></a>') + '</div></div>' +
      '<aside class="rail"><div class="toc hide" id="toc"><h2>On this page</h2></div><div class="facts"><h2>Chapter facts</h2><div><span>Guide</span><b>' + esc(b.title) + '</b></div><div><span>Chapter</span><b>' + (i + 1) + ' of ' + b.chapters.length + '</b></div><div><span>Reading time</span><b>' + mins(w) + ' min</b></div><div><span>Words</span><b>' + w.toLocaleString() + '</b></div><div><span>Quick answer</span><b>' + (c.q ? 'Yes' : 'In text') + '</b></div><div><span>Planning for</span><b>' + group() + (group() > 1 ? ' people' : ' person') + '</b></div></div></aside></div>';
    return { t: c.t, nav: 'guides', html: h, after: function () {
      var art = M.querySelector('article.art');
      [].forEach.call(art.querySelectorAll('a[href]'), function (a) { var f = fixHref(a.getAttribute('href')); if (f !== a.getAttribute('href')) a.setAttribute('href', f); });
      Kit.fill(M);
      var hs = art.querySelectorAll('h3'), toc = M.querySelector('#toc');
      if (hs.length >= 3) { toc.classList.remove('hide');
        [].forEach.call(hs, function (x, k) { x.id = 'h' + k; var a = document.createElement('a'); a.href = '#'; a.setAttribute('data-jump', 'h' + k); a.innerHTML = '<i>' + (k + 1) + '</i>' + esc(x.textContent); toc.appendChild(a); }); }
      Kit.recent(me);
      var sv = M.querySelector('[data-save]');
      function mark() { var on = Kit.isSaved(me.h); sv.querySelector('span').textContent = on ? 'Saved' : 'Save'; sv.classList.toggle('on', on); }
      sv.onclick = function () { var on = Kit.toggleSave(me); mark(); toast(on ? 'Saved to My stuff' : 'Removed from My stuff'); }; mark();
      var db = M.querySelector('.done-box [data-done]');
      function dmark() { var on = !!done()[key]; db.innerHTML = on ? ic('check', 18) + 'Done. Tap to undo' : ic('check', 18) + 'Mark this chapter as done'; db.classList.toggle('white', on); }
      function setDone(v) { var d = done(); if (v) d[key] = 1; else delete d[key]; set('done', d); dmark(); }
      db.onclick = function () { setDone(!done()[key]); }; dmark();
      var ta = M.querySelector('#note'), tmr = 0;
      ta.oninput = function () { clearTimeout(tmr); tmr = setTimeout(save, 300); };
      function save() { clearTimeout(tmr); tmr = 0; var o = get('notes', {}); if (ta.value.trim()) o[key] = ta.value; else delete o[key]; set('notes', o); }
      ta.onblur = save;
      var ls = M.querySelector('[data-listen]');
      ls.onclick = function () { if (speaking) { stopSpeak(); ls.classList.remove('on'); ls.querySelector('span').textContent = 'Listen'; return; }
        if (speak(c.t + '. ' + (c.q ? Book.text(c.q) + '. ' : '') + Book.text(body))) { ls.classList.add('on'); ls.querySelector('span').textContent = 'Stop'; } else toast('Read aloud is not available on this device'); };
      var sh = M.querySelector('[data-share]');
      if (sh) sh.onclick = function () { try { SH.share(c.t + '\n\n' + (c.q ? Book.text(c.q) + '\n\n' : '') + Book.text(body).slice(0, 3000) + '\n\n(Survival Knowledge: ' + A.name + ')'); } catch (e) { } };
      var rp = document.getElementById('rprog'), tick = 0, auto = false;
      function onScroll() { if (tick) return; tick = 1; requestAnimationFrame(function () { tick = 0;
        var max = document.documentElement.scrollHeight - window.innerHeight, pc = max > 0 ? Math.min(1, window.scrollY / max) : 1; rp.style.width = (pc * 100) + '%';
        if (pc > .92 && !auto && !done()[key]) { auto = true; setDone(true); } }); }
      window.addEventListener('scroll', onScroll, { passive: true });
      cleanup = function () { window.removeEventListener('scroll', onScroll); rp.style.width = '0'; stopSpeak(); };
    } };
  }

  var STOP = ['up', 'the', 'a', 'an', 'to', 'my', 'i', 'is', 'it', 'of', 'in', 'on', 'what', 'how', 'do', 'with', 'for', 'and', 'me', 'can', 'you'];
  function find(v) {
    var syn = T.syn || {}, seen = {};
    var ws = v.toLowerCase().split(/\s+/).filter(function (w) { return STOP.indexOf(w) < 0; });
    return Book.search(ws.join(' ') || v).concat(Book.search(ws.map(function (w) { return syn[w] || w; }).join(' ') || v))
      .sort(function (a, b) { return b.score - a.score; }).filter(function (x) { var k = x.book.id + '/' + x.ch.id; return seen[k] ? false : (seen[k] = true); });
  }
  function hl(s, v) {
    var t = esc(s); v.toLowerCase().split(/\s+/).map(function (w) { return w.replace(/[^a-z0-9]/g, ''); }).filter(function (w) { return w.length > 2; }).slice(0, 4).forEach(function (w) {
      t = t.replace(new RegExp('(' + w + ')', 'ig'), '<mark>$1</mark>'); }); return t;
  }
  function search(q) {
    var h = '<div style="padding-top:16px"><div class="sfield">' + ic('search') + '<input id="q" type="search" placeholder="Search ' + counts().ch.toLocaleString() + ' chapters" autocomplete="off" aria-label="Search" value="' + esc(q || '') + '"></div></div>' +
      '<div id="sug"></div><div id="res" class="res"></div>';
    return { t: 'Search', nav: 'search', html: h, after: function () {
      var inp = M.querySelector('#q'), res = M.querySelector('#res'), sug = M.querySelector('#sug'), timer = 0;
      function remember() { var v = inp.value.trim(); if (v.length > 2) set('rq', [v].concat(get('rq', []).filter(function (x) { return x !== v; })).slice(0, 6)); }
      function suggestions() {
        if (inp.value) { sug.innerHTML = ''; return; }
        var r = get('rq', []), ex = (P.searchIdeas || []).concat(visible().slice(0, 10).map(function (b) { return b.title.split(/[:,]/)[0]; })).slice(0, 12);
        sug.innerHTML = (r.length ? '<div class="sec-h"><h2>Recent</h2></div><div class="chips">' + r.map(function (x) { return '<button class="chip" type="button" data-q="' + esc(x) + '">' + ic('clock', 14) + esc(x) + '</button>'; }).join('') + '</div>' : '') +
          '<div class="sec-h"><h2>Try</h2></div><div class="chips">' + ex.map(function (x) { return '<button class="chip" type="button" data-q="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div>' +
          '<p class="muted small" style="margin-top:14px">Spelling mistakes are fine: "bleech" and "presure caning" still find the right chapters.</p>';
      }
      function run() {
        var v = inp.value.trim(); suggestions();
        try { history.replaceState(null, '', '#/search/' + encodeURIComponent(v)); } catch (e) { }
        if (v.length < 2) { res.innerHTML = ''; return; }
        var r = find(v);
        res.innerHTML = r.length ? '<p class="muted small" style="margin:14px 2px 8px">' + r.length + (r.length >= 40 ? '+' : '') + ' results</p>' + rowsHtml(r.slice(0, 40).map(function (x) {
          return '<a class="row" href="' + chapterHref(x.book, x.ch) + '"><span class="tx"><b>' + hl(x.ch.t, v) + '</b><small>' + esc(x.book.title) + ' · ' + hl(x.snip, v) + '…</small></span>' + chev() + '</a>'; }))
          : '<div class="empty">Nothing found in this app. Try fewer or simpler words.</div>';
        if (window.SKX && SKX.available().length) res.innerHTML += '<button class="btn white block" id="xs" type="button" style="margin-top:12px">' + ic('globe', 18) + 'Search the other Survival Knowledge apps</button>';
      }
      inp.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });
      inp.addEventListener('change', remember);
      M.addEventListener('click', function (e) {
        var c = e.target.closest('[data-q]'); if (c) { inp.value = c.getAttribute('data-q'); run(); return; }
        if (e.target.closest('.res .row')) remember();
        var x = e.target.closest('#xs'); if (!x) return;
        var o = SKX.search(inp.value), miss = (SKX.failed ? SKX.failed() : []), d = document.createElement('div');
        var missHtml = miss.length ? '<div class="warn" role="alert"><b>Some books did not load:</b> ' + esc(miss.map(function (n) { return NAMES[n] || ('Book ' + n); }).join(', ')) + '. Open it again, or reinstall.</div>' : '';
        d.innerHTML = '<div class="sec-h"><h2>Other Survival Knowledge apps</h2></div>' + missHtml + (o.length ? rowsHtml(o.map(function (y) { return row(y.href, y.t, y.name + ' · ' + y.book); })) : '<div class="empty">Nothing found in the other apps.</div>');
        x.replaceWith(d);
      });
      run();
      if (!q) setTimeout(function () { try { inp.focus(); } catch (e) { } }, 60);
    } };
  }

  function tools(anchor) {
    var parts = [['flows', 'Step-by-step helpers', T.flows, 'compass'], ['calc', 'Calculators', T.calcs, 'calc'], ['lists', 'Checklists', T.lists, 'check'], ['records', 'Records', T.trackers, 'list']].filter(function (x) { return x[2] && x[2].length; });
    var h = '<div class="head"><p class="eyebrow">' + esc(A.name) + '</p><h1>Tools</h1><p>Helpers that ask questions and give a clear answer, calculators, checklists and record keepers. Everything you enter stays on this phone.</p></div>' +
      '<div class="chips" style="margin:12px 0">' + parts.map(function (x) { return '<a class="chip" href="#" data-jump="' + x[0] + '">' + ic(x[3], 16) + x[1] + ' · ' + x[2].length + '</a>'; }).join('') + '<a class="chip" href="emergency_pack.html">' + ic('print', 16) + 'Emergency pack to print</a></div>' +
      parts.map(function (x) { return '<div class="sec-h" id="' + x[0] + '"><h2>' + x[1] + '</h2><span>' + x[2].length + '</span></div><div data-part="' + x[0] + '"></div>'; }).join('') +
      '<div class="warn" style="margin-top:20px">These are planning guides only. Check the numbers against your own situation and keep a safety margin.</div>';
    return { t: 'Tools', nav: 'tools', html: h, after: function () {
      function put(k, list, fn, pre) { var box = M.querySelector('[data-part="' + k + '"]'); if (!box) return; (list || []).forEach(function (d) { var el = document.createElement('div'); el.className = 'card'; el.id = pre + d.id; box.appendChild(el); try { fn(el, d); } catch (e) { el.innerHTML = '<p class="muted">This tool could not start.</p>'; } }); }
      put('flows', T.flows, Kit.flow, 'f-'); put('calc', T.calcs, Kit.calc, 'c-'); put('lists', T.lists, Kit.checklist, 'l-'); put('records', T.trackers, Kit.tracker, 't-');
      if (anchor) { var t = document.getElementById(anchor); if (t) setTimeout(function () { t.scrollIntoView(); window.scrollBy(0, -70); }, 30); }
    } };
  }

  function saved() {
    var s = Kit.saved(), r = Kit.recent(), nt = get('notes', {}), d = done(), n = counts(), nd = Object.keys(d).length;
    var h = '<div class="head"><p class="eyebrow">' + esc(A.name) + '</p><h1>My stuff</h1><p>Your saved chapters, notes and progress. Kept on this phone only.</p></div>' +
      '<div class="cont" style="margin-top:12px"><span class="ring" style="--p:' + Math.round(nd / Math.max(1, n.ch) * 100) + '">' + Math.round(nd / Math.max(1, n.ch) * 100) + '%</span><span class="tx"><small>Your progress</small><b>' + nd + ' of ' + n.ch.toLocaleString() + ' chapters done</b></span></div>';
    h += '<div class="sec-h"><h2>Saved chapters</h2><span>' + s.length + '</span></div>' + (s.length ? rowsHtml(s.map(function (x) { return row(fixHref(x.h), x.t, x.b, '<span class="ic">' + ic('bookmark', 18) + '</span>'); })) : '<div class="empty panel">Nothing saved yet. Tap <b>Save</b> at the top of any chapter.</div>');
    var nk = Object.keys(nt);
    h += '<div class="sec-h"><h2>My notes</h2><span>' + nk.length + '</span></div>' + (nk.length ? rowsHtml(nk.map(function (k) { var p = k.split('/'), b = Book.get(p[0]), c = b && b.chapters.filter(function (x) { return x.id === p[1]; })[0];
      return c ? row('#/r/' + k, c.t, nt[k].slice(0, 120), '<span class="ic">' + ic('list', 18) + '</span>') : ''; })) : '<div class="empty panel">Write notes at the bottom of any chapter: what worked, what you changed.</div>');
    if (r.length) h += '<div class="sec-h"><h2>Recently read</h2></div>' + rowsHtml(r.map(function (x) { return row(fixHref(x.h), x.t, x.b, '<span class="ic">' + ic('clock', 18) + '</span>'); }));
    h += '<div class="sec-h"><h2>Guides in progress</h2></div>' + rowsHtml(visible().filter(function (b) { return bookDone(b); }).map(function (b) { var k = bookDone(b); return row('#/b/' + b.id, b.title, k + ' of ' + b.chapters.length + ' chapters done', '<span class="ring" style="--p:' + Math.round(k / b.chapters.length * 100) + ';width:38px;height:38px;font-size:0"></span>'); })) ;
    return { t: 'My stuff', nav: 'saved', html: h + foot() };
  }

  function about() {
    var n = counts();
    var h = '<div class="head"><p class="eyebrow">About</p><h1>' + esc(A.name) + '</h1><p>' + esc(A.tagline || '') + '</p></div>' +
      '<div class="rows">' +
      '<div class="row"><span class="tx"><b>Version</b><small>' + esc(ver()) + '</small></span></div>' +
      '<div class="row"><span class="tx"><b>Contents</b><small>' + n.books + ' guides, ' + n.ch.toLocaleString() + ' chapters, ' + n.calcs + ' calculators, ' + n.lists + ' checklists, ' + n.flows + ' helpers</small></span></div>' +
      '<div class="row"><span class="tx"><b>Internet</b><small>Not needed. Nothing you type or read leaves this phone. No ads, no accounts, no tracking.</small></span></div></div>' +
      '<div class="sec-h"><h2>Built to last</h2></div><div class="panel"><p>This app is one self-contained file. It needs no server, no account and no update to keep working. Copy the APK to any Android phone or tablet and it runs. Print the whole app as a book from Tools.</p><p>Keep copies: on a second phone, on a USB stick, and on paper for the chapters that matter most to you.</p></div>' +
      '<div class="sec-h"><h2>How to check this app is genuine</h2></div><div class="panel"><p>Every Survival Knowledge app is signed with its own key. Android only installs an update signed with the same key, so nobody can replace this app with a changed copy.</p>' +
      (A.cert ? '<p>Signing certificate (SHA-256):<br><code style="word-break:break-all">' + esc(A.cert) + '</code></p>' : '') + '</div>' +
      '<div class="sec-h"><h2>How to trust what you read</h2></div><div class="panel"><p>Guides are written in plain words from named, free sources: government health and safety bodies, standards, makers\' manuals and public-domain books. First aid follows ANZCOR. Doses come from named official sources. Fixed wiring, gas, asbestos and structural work are flagged for a licensed person.</p><p>Where the app is unsure it says so. Always check a number against the manual of the machine in front of you.</p>' +
      (window.Book && Book.get('credits') ? '<a class="btn white" href="#/b/credits">Sources and credits</a>' : '') + '</div>' + (H.warn ? '<div class="warn" style="margin-top:16px">' + H.warn + '</div>' : '');
    return { t: 'About', nav: '', html: h };
  }

  /* ---------- router ---------- */
  var depth = 0, last = '';
  function brokenScreen() {
    var got = totalChapters(), exp = EXPECTED_CH[A.num] || 0;
    var h = '<div class="head"><p class="eyebrow">Problem loading book</p><h1>' + esc(A.name || 'Survival Knowledge') + '</h1></div>' +
      '<div class="danger" role="alert" style="margin-top:16px"><b>This book did not load. Open it again, or reinstall.</b>' +
      '<p style="margin:8px 0 0">Loaded ' + got + ' of ' + exp + ' expected chapters. Emergency numbers still work using the Emergency button.</p>' +
      '<p style="margin:12px 0 0"><a class="btn white" href="../index.html">Back to home</a> <button class="btn" type="button" onclick="location.reload()">Try again</button></p></div>';
    return { t: A.name || 'Problem loading book', nav: 'home', html: h };
  }
  function route() {
    if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
    if (!DATA_OK) {
      var bv = brokenScreen();
      closeSide(); closePop();
      M.innerHTML = bv.html;
      document.title = bv.t + ' · Survival Knowledge';
      navOn(bv.nav);
      return;
    }
    var raw = location.hash.replace(/^#\/?/, ''), parts = raw.split('/').map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
    var v, k = parts[0] || '';
    if (k && !/^(guides|az|b|r|search|tools|saved|about)$/.test(k)) {
      if (/^[cflt]-/.test(k)) { location.replace('#/tools/' + k); return; }
      if (Book.get(k)) { location.replace(parts[1] ? '#/r/' + k + '/' + parts[1] : '#/b/' + k); return; }
    }
    if (k === 'guides') v = guides();
    else if (k === 'az') v = az();
    else if (k === 'b' && Book.get(parts[1])) v = book(Book.get(parts[1]));
    else if (k === 'r' && Book.get(parts[1])) v = chapter(Book.get(parts[1]), parts[2]);
    else if (k === 'search') v = search(parts.slice(1).join('/'));
    else if (k === 'tools') v = tools(parts[1]);
    else if (k === 'saved') v = saved();
    else if (k === 'about') v = about();
    else v = home();
    closeSide(); closePop();
    M.innerHTML = v.html;
    document.title = v.t + ' · Survival Knowledge';
    navOn(v.nav);
    if (k !== 'search' || last.indexOf('search') !== 0) window.scrollTo(0, 0);
    last = raw;
    if (v.after) v.after();
  }
  window.addEventListener('hashchange', function () { depth++; route(); });
  window.homeBack = function () {
    if (window.sheetOpen) { window.sheetOpen(); return 1; }
    var k = location.hash.replace(/^#\/?/, '');
    if (!k) return 0;
    if (depth > 0) { depth -= 2; history.back(); return 1; }
    location.replace('#/'); return 1;
  };
  window.onBack = window.homeBack;

  /* ---------- clicks ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t.closest) return;
    if (t.closest('[data-sos]')) { sos(); return; }
    if (t.closest('[data-menu]')) { openSide(); return; }
    var fb = t.closest('[data-fb]'), fc = t.closest('[data-fc]'), fa = t.closest('[data-fall]');
    if (fb || fc || fa) { if (fa) FALL = !FALL; else if (fb) { FB = fb.getAttribute('data-fb'); FC = null; } else FC = fc.getAttribute('data-fc'); var fd = document.getElementById('finder'); if (fd) fd.innerHTML = finderHtml(); return; }
    if (t.closest('[data-looks]')) { looksPop(); return; }
    if (t.closest('[data-closepop]')) { closePop(); return; }
    var lk = t.closest('[data-look]');
    if (lk) { set('look', applyLook(lk.getAttribute('data-look'))); [].forEach.call(document.querySelectorAll('[data-look]'), function (b) { b.classList.toggle('on', b === lk); }); return; }
    var dn = t.closest('[data-dens]');
    if (dn) { dens(dn.getAttribute('data-dens')); [].forEach.call(document.querySelectorAll('[data-dens]'), function (b) { b.classList.toggle('on', b === dn); }); return; }
    var so = t.closest('[data-sort]');
    if (so) { set('sort', so.getAttribute('data-sort')); [].forEach.call(document.querySelectorAll('[data-sort]'), function (b) { b.classList.toggle('on', b === so); }); var bd = document.getElementById('board'); if (bd) bd.innerHTML = boardRows(); return; }
    var vw = t.closest('[data-view]');
    if (vw) { set('view', vw.getAttribute('data-view')); route(); return; }
    if (t.closest('[data-grp]')) { var gi = [1, 10, 70], ng = gi[(gi.indexOf(group()) + 1) % 3]; set('group', ng); grpLabel(); toast('Planning for ' + (GROUP.filter(function (x) { return x[0] === ng; })[0] || [])[2]); if (/^#\/(r|b)\//.test(location.hash) || !location.hash || location.hash === '#/') { var y = window.scrollY; route(); window.scrollTo(0, y); } return; }
    var g = t.closest('[data-group]');
    if (g) { set('group', +g.getAttribute('data-group')); [].forEach.call(document.querySelectorAll('[data-group]'), function (b) { var on = b.getAttribute('data-group') === g.getAttribute('data-group') && !b.hasAttribute('data-grp'); if (b.hasAttribute('data-grp')) return; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); grpLabel(); toast('Planning for ' + (GROUP.filter(function (x) { return x[0] === group(); })[0] || [])[2]); return; }
    if (t.closest('[data-random]')) { var bs = visible(), b = bs[Math.floor(Math.random() * bs.length)], c = b.chapters[Math.floor(Math.random() * b.chapters.length)]; location.hash = chapterHref(b, c).slice(1); return; }
    var j = t.closest('[data-jump]');
    if (j) { e.preventDefault(); var el = document.getElementById(j.getAttribute('data-jump')); if (el) { el.scrollIntoView(); window.scrollBy(0, -74); } return; }
    var f = t.closest('[data-fs]');
    if (f) { fsz(+f.getAttribute('data-fs')); return; }
    var a = t.closest('a[href]');
    if (a) { var h = a.getAttribute('href'), n = fixHref(h); if (n !== h) { e.preventDefault(); location.hash = n.slice(1); } }
  });
  function fsz(d) { var v = get('fs', 16.5); v = Math.max(13.5, Math.min(26, v + (d || 0))); document.documentElement.style.setProperty('--fs', v + 'px'); set('fs', v); }

  /* ---------- start ---------- */
  if (window.Book && Book.get) (P.linkOnly || []).forEach(function (id) { var b = Book.get(id); if (b) b.linkOnly = true; });
  var DATA_OK = !!(window.Book && typeof Book.all === 'function' && totalChapters() >= (EXPECTED_CH[A.num] || 1) && visible().length > 0);
  if (window.SK_SITE) {
    if (DATA_OK && SK_SITE.markReady) SK_SITE.markReady();
    else if (!DATA_OK && SK_SITE.markBroken) SK_SITE.markBroken('This book did not load. Open it again, or reinstall.');
  }
  dens(); chrome(); fsz(0); route();
  if (DATA_OK) {
    var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 400); };
    idle(function () { try { Book.search('warmup'); tricks(); } catch (e) { } });
  }
})();
/* 20 Dec: tap a drawing to see it big (scroll sideways to read it), tap Close or the back button to return */
(function () {
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || t.tagName !== 'IMG' || !/img\/fig_/.test(t.getAttribute('src') || '') || t.closest('.figbig')) return;
    e.preventDefault();
    var d = document.createElement('div'); d.className = 'figbig';
    d.innerHTML = '<img src="' + t.getAttribute('src') + '" alt="' + (t.alt || '') + '"><button class="x" type="button">Close</button><div class="hint">' + (innerHeight > innerWidth && innerWidth < 700 ? 'Turn your phone sideways to see it bigger' : 'Tap Close when done') + '</div>';
    function close() { if (d.parentNode) d.parentNode.removeChild(d); window.removeEventListener('popstate', close); }
    d.querySelector('.x').onclick = function () { history.back(); };
    try { history.pushState({ fig: 1 }, ''); } catch (x) { }
    window.addEventListener('popstate', close);
    document.body.appendChild(d);
  });
})();
/* 20 Dec: "Watch it tied" for five knots: under the drawing, and inside the big view. Frames come from the original app's knot animations. */
(function () {
  var KN = { fig8: 19, halfhitch: 23, tautline: 19, bowline: 28, sheetbend: 19 };
  function keyOf(src) { var m = /img\/fig_(?:old_)?(fig8|halfhitch|tautline|bowline|sheetbend)\.svg/.exec(src || ''); return m && m[1]; }
  function play(k) {
    var n = KN[k], i = 1, d = document.createElement('div'); d.className = 'figbig knotplay';
    d.innerHTML = '<img src="img/fig_anim_' + k + '_1.svg" alt="knot being tied"><button class="x" type="button">Close</button><div class="hint">Watch it tied: it plays over and over</div>';
    var im = d.querySelector('img'), t = setInterval(function () { i = i >= n + 4 ? 1 : i + 1; im.src = 'img/fig_anim_' + k + '_' + Math.min(i, n) + '.svg'; }, 380);
    function close() { clearInterval(t); if (d.parentNode) d.parentNode.removeChild(d); window.removeEventListener('popstate', close); }
    d.querySelector('.x').onclick = function () { history.back(); };
    try { history.pushState({ fig: 1 }, ''); } catch (x) { }
    window.addEventListener('popstate', close); document.body.appendChild(d);
  }
  function addButtons() {
    [].forEach.call(document.querySelectorAll('main figure.fig img[src^="img/fig_"]'), function (im) {
      var k = keyOf(im.getAttribute('src')), f = im.closest('figure'); if (!k || !f || f.querySelector('.knotbtn')) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'knotbtn'; b.textContent = '\u25B6 Watch it tied'; b.setAttribute('data-knot', k); f.appendChild(b);
    });
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-knot]'); if (b) { e.preventDefault(); e.stopPropagation(); play(b.getAttribute('data-knot')); } }, true);
  new MutationObserver(addButtons).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('hashchange', function () { setTimeout(addButtons, 50); });
})();

/* 20 Dec: tables with 3+ columns become stacked cards on phones (each cell shows its column name) */
(function () {
  function stack() {
    if (innerWidth > 700) return;
    [].forEach.call(document.querySelectorAll('main table:not(.stk)'), function (t) {
      var hs = [].map.call(t.querySelectorAll('tr:first-child th, thead th'), function (h) { return h.textContent.trim(); });
      if (hs.length < 3) return; t.classList.add('stk');
      [].forEach.call(t.querySelectorAll('tr'), function (r) { [].forEach.call(r.children, function (td, i) { if (td.tagName === 'TD' && hs[i]) td.setAttribute('data-l', hs[i]); }); });
    });
  }
  new MutationObserver(stack).observe(document.documentElement, { childList: true, subtree: true });
})();
