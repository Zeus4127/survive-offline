/* SK design kit: small UI helpers (no libraries, works offline).
   - Bottom navigation bar: set window.SK_NAV before this script (or use the default), and <body data-nav="home">.
   - SOS button (FAB): <body data-sos="survive.html#/home"> adds a red SOS button above the nav. Leave it out to hide it.
   - Light haptic tick on buttons where the phone supports it. */
/* Load sk-icons.js BEFORE this file for the line icons. */
(function () {
  var NAV = window.SK_NAV || [
    ['home', 'home', 'Home', 'index.html'],
    ['books', 'book', 'Library', 'books.html'],
    ['map', 'map', 'Map', 'hunt.html#/map'],
    ['tools', 'tools', 'Tools', 'tools.html'],
    ['packs', 'pack', 'Packs', 'packs.html']
  ];
  function build() {
    var b = document.body; if (!b || document.querySelector('.botnav') || b.classList.contains('no-nav')) return;
    var cur = b.getAttribute('data-nav') || '';
    var nav = document.createElement('nav'); nav.className = 'botnav noprint'; nav.setAttribute('aria-label', 'Main');
    nav.innerHTML = NAV.map(function (n) {
      var ic = window.SKI && window.SKI_NAMES.indexOf(n[1]) >= 0 ? SKI(n[1]) : n[1];   // icon name from sk-icons.js, or an emoji
      return '<a href="' + n[3] + '"' + (n[0] === cur ? ' class="on" aria-current="page"' : '') + '><span class="i" aria-hidden="true">' + ic + '</span>' + n[2] + '</a>';
    }).join('');
    b.appendChild(nav);
    var sos = b.getAttribute('data-sos');
    if (sos) { var f = document.createElement('a'); f.className = 'fab noprint'; f.href = sos; f.innerHTML = (window.SKI ? SKI('phone', 20) : '') + 'SOS'; f.setAttribute('aria-label', 'Emergency'); b.appendChild(f); }
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.btn, .tile, .chip, .botnav a, .fab');
    if (t && navigator.vibrate) try { navigator.vibrate(8); } catch (x) { }
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

/* ---- v1.1 patterns ----
   <div data-sk-loc></div>     "My location for 000" card (uses the app's SH.locate on the phone, the browser's GPS elsewhere)
   <div data-sk-saved></div>   list of saved pages;  SKUI.toggleSave(href, title, sub) / SKUI.isSaved(href)
   <div data-sk-recent data-input="q"></div>  recent searches under a search box; SKUI.addRecent(text)  */
(function () {
  function get(k, d) { try { var v = localStorage.getItem('sk.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem('sk.' + k, JSON.stringify(v)); } catch (e) { } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ic(n, s) { return window.SKI ? SKI(n, s || 18) : ''; }   // v2.1: line icons, no emoji
  function dms(v, pos, neg) { var a = Math.abs(v), d = Math.floor(a), m = Math.floor((a - d) * 60), s = ((a - d) * 60 - m) * 60;
    return d + '° ' + m + "' " + s.toFixed(1) + '" ' + (v >= 0 ? pos : neg); }
  function locCard(el) {
    el.className = 'loc';
    el.innerHTML = '<b class="lochd">' + ic('pin') + ' My location for 000</b><p class="muted" style="margin:4px 0">Read these numbers to the operator. Works with no signal (GPS).</p><div class="out"></div><button class="btn">Find my location</button>';
    var out = el.querySelector('.out'), btn = el.querySelector('button');
    function show(lat, lon, acc, err) {
      if (err || (!lat && !lon)) { out.innerHTML = '<div class="warn">' + esc(err || 'No GPS fix yet. Go outside with a view of the sky and try again.') + '</div>'; btn.textContent = 'Try again'; return; }
      out.innerHTML = '<div class="big">' + lat.toFixed(5) + ', ' + lon.toFixed(5) + '</div><div class="muted">' + dms(lat, 'N', 'S') + ' &nbsp; ' + dms(lon, 'E', 'W') + (acc ? ' &nbsp; (within ' + Math.round(acc) + ' m)' : '') + '</div>';
      btn.textContent = 'Update';
      try { set('lastLoc', { lat: lat, lon: lon, at: Date.now() }); } catch (e) { }
    }
    btn.onclick = function () {
      out.innerHTML = '<p class="muted">Finding you…</p>';
      var P = window.SH || window.Phone || window.SV;
      if (P && P.locate) { window.onLocation = function (a, b, c, e) { show(a, b, c, e); }; window.svLoc = window.onLocation; P.locate(); return; }
      if (!navigator.geolocation) return show(0, 0, 0, 'Location is not available here.');
      navigator.geolocation.getCurrentPosition(function (p) { show(p.coords.latitude, p.coords.longitude, p.coords.accuracy); },
        function () { show(0, 0, 0, 'Location permission was not given.'); }, { enableHighAccuracy: true, timeout: 30000 });
    };
    var L = get('lastLoc', null);
    if (L) out.innerHTML = '<p class="muted">Last fix ' + new Date(L.at).toLocaleString() + ': ' + L.lat.toFixed(5) + ', ' + L.lon.toFixed(5) + '</p>';
  }
  function saved() { return get('saved', []); }
  function isSaved(href) { return saved().some(function (x) { return x.href === href; }); }
  function toggleSave(href, t, sub) {
    var s = saved(), i = -1; s.forEach(function (x, j) { if (x.href === href) i = j; });
    if (i >= 0) s.splice(i, 1); else s.unshift({ href: href, t: t, sub: sub || '' });
    set('saved', s.slice(0, 60)); return i < 0;
  }
  function savedList(el) {
    var s = saved();
    el.innerHTML = s.length ? '<div class="card flat list"><b class="lochd">' + ic('bookmark') + ' Saved</b>' + s.map(function (x) { return '<a href="' + esc(x.href) + '">' + esc(x.t) + (x.sub ? '<small>' + esc(x.sub) + '</small>' : '') + '</a>'; }).join('') + '</div>' : '';
  }
  function addRecent(q) { q = String(q || '').trim(); if (q.length < 3) return; var r = get('recent', []).filter(function (x) { return x !== q; }); r.unshift(q); set('recent', r.slice(0, 6)); }
  function recentList(el) {
    var inp = document.getElementById(el.getAttribute('data-input'));
    function draw() { var r = get('recent', []); el.className = 'recent'; el.innerHTML = r.map(function (x) { return '<button class="chip" type="button" data-q="' + esc(x) + '">' + ic('clock', 14) + esc(x) + '</button>'; }).join(''); }
    el.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b || !inp) return; inp.value = b.getAttribute('data-q') || b.textContent.trim(); inp.dispatchEvent(new Event('input')); });
    if (inp) inp.addEventListener('change', function () { addRecent(inp.value); draw(); });
    draw();
  }
  window.SKUI = { toggleSave: toggleSave, isSaved: isSaved, addRecent: addRecent, saved: saved };
  function init() {
    [].forEach.call(document.querySelectorAll('[data-sk-loc]'), locCard);
    [].forEach.call(document.querySelectorAll('[data-sk-saved]'), savedList);
    [].forEach.call(document.querySelectorAll('[data-sk-recent]'), recentList);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* SKFIX6-7 */
/* Real-phone fixes: room under the SOS button, a neat card for photos and videos that live in a media pack that is not
   added yet (instead of a broken-image icon), and the screen kept on while a video plays. */
(function () {
  var css = 'body.has-fab{padding-bottom:calc(var(--nav-h,66px) + 96px + env(safe-area-inset-bottom))}' +
    'body.no-nav.has-fab{padding-bottom:96px}' +
    '.sk-miss{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;width:100%;min-height:120px;' +
    'padding:16px 12px;margin:6px 0;border:1.5px dashed var(--line-strong,#c9d3dc);border-radius:14px;background:var(--bg-2,#fff);color:var(--ink-2,#4a5560);' +
    'font:500 14.5px/1.4 var(--font,system-ui,sans-serif);text-align:center;text-decoration:none}' +
    '.sk-miss b{color:var(--ink,#1c2630);font-weight:700}.sk-miss .ski-svg{width:26px;height:26px;color:var(--accent,#1E9E4A)}' +
    'a.sk-miss u,.sk-miss u{color:var(--accent-deep,var(--accent,#1E9E4A));font-weight:700;text-decoration:none}' +
    'img.sk-gone{display:none!important}' +
    '.crumb{flex-wrap:wrap}.tile{min-width:0;overflow-wrap:anywhere}@media (max-width:699px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}.tabs2{flex-wrap:wrap}.tabs2>.btn,.tabs2>a,.tabs2>button{flex:1 1 auto;white-space:nowrap}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function fab() { var b = document.body; if (b && document.querySelector('.fab')) b.classList.add('has-fab'); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { fab(); setTimeout(fab, 300); }); else { fab(); setTimeout(fab, 300); }
  function packsHref() { return /packs\.html/.test(location.pathname) ? '#' : 'packs.html'; }
  document.addEventListener('error', function (e) {
    var t = e.target; if (!t || !t.tagName) return;
    if (t.tagName === 'SOURCE') t = t.parentNode;
    if (!t || (t.tagName !== 'IMG' && t.tagName !== 'VIDEO') || t.getAttribute('data-sk-miss') || t.hasAttribute('onerror')) return;
    t.setAttribute('data-sk-miss', '1');
    var src = t.currentSrc || t.getAttribute('src') || (t.querySelector && t.querySelector('source') ? t.querySelector('source').getAttribute('src') : '') || '';
    if (/^(data|blob|https?):/.test(src)) { if (t.tagName === 'IMG') t.classList.add('sk-gone'); return; }
    var w = t.getAttribute('width'), small = (w && +w < 64) || /icon|logo|flag/i.test(t.className + ' ' + src);
    if (small) { t.classList.add('sk-gone'); return; }
    var vid = t.tagName === 'VIDEO', inLink = t.closest && t.closest('a');
    var card = document.createElement(inLink ? 'span' : 'a');
    card.className = 'sk-miss';
    if (!inLink) card.href = packsHref();
    card.innerHTML = (window.SKI ? SKI('pack', 26) : '') + '<b>' + (vid ? 'This video' : 'This photo') + ' is in a media pack</b>' +
      '<span>' + (inLink ? 'Add the pack from Packs to see it.' : '<u>Add it from Packs</u> to see it here.') + '</span>';
    if (inLink) card.style.display = 'flex';
    try { t.parentNode.replaceChild(card, t); } catch (x) { t.classList.add('sk-gone'); }
  }, true);
  var P = window.SH || window.SV || window.Phone, playing = 0;
  function keep(on) { try { if (P && P.keepOn) P.keepOn(on); } catch (x) { } }
  document.addEventListener('play', function (e) { if (e.target && e.target.tagName === 'VIDEO') { playing++; keep(true); } }, true);
  ['pause', 'ended'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (e.target && e.target.tagName === 'VIDEO' && playing > 0) { playing--; if (!playing) keep(false); } }, true);
  });
})();

/* SKFIX9 videos: load the first frame when a video comes near the screen (no blank boxes; a missing pack video shows
   its "in a media pack" card before anyone taps it). */
(function () {
  function prep(v) {
    if (v.getAttribute('data-sk-pre')) return; v.setAttribute('data-sk-pre', '1');
    var s = v.getAttribute('src');
    if (s && !/^(https?|blob|data):/.test(s) && s.indexOf('#') < 0 && !v.getAttribute('poster')) v.setAttribute('src', s + '#t=0.1');
    if (v.preload === 'none') v.preload = 'metadata';
    try { v.load(); } catch (e) { }
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); prep(e.target); } });
  }, { rootMargin: '400px 0px' }) : null;
  function scan() {
    var vs = document.querySelectorAll('video:not([data-sk-obs])');
    for (var i = 0; i < vs.length; i++) { vs[i].setAttribute('data-sk-obs', '1'); if (io) io.observe(vs[i]); else prep(vs[i]); }
  }
  function start() { scan(); if (window.MutationObserver) new MutationObserver(function () { scan(); }).observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* SKFIX10 Packs page: emoji pack icons and tick marks become line icons (same family as the rest of the app). */
(function () {
  var X = { camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
            film: 'M4 5h16v14H4zM8 5v14M16 5v14M4 9h4M4 15h4M16 9h4M16 15h4',
            sound: 'M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11' };
  var K = { '📸': 'camera', '📷': 'camera', '🎬': 'film', '🎞': 'film', '🎥': 'film',
            '📣': 'sound', '🎧': 'sound', '🔊': 'sound', '🔪': 'tools', '🎓': 'book',
            '🚚': 'gear', '🌾': 'leaf', '⭐': 'star', '🛣': 'map' };
  function svg(d) { return '<svg class="ski-svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  function icon(t) {
    var k = String(t || '').replace(/[️‍]/g, '').trim(), f = Array.from(k)[0] || '', n = K[k] || K[f];
    if (n && X[n]) return svg(X[n]);
    if (n && window.SKI) return SKI(n, 22);
    return window.SKIc ? SKIc(k, 'pack', 22) : '';
  }
  function fix() {
    var ics = document.querySelectorAll('.pk .ic:not([data-sk-ic])');
    for (var i = 0; i < ics.length; i++) { var h = icon(ics[i].textContent); ics[i].setAttribute('data-sk-ic', '1'); if (h) { ics[i].innerHTML = h; ics[i].classList.add('sk-ic'); } }
    var oks = document.querySelectorAll('.pk .ok:not([data-sk-ok])');
    for (var j = 0; j < oks.length; j++) {
      oks[j].setAttribute('data-sk-ok', '1');
      if (/^\s*[✔✓]/.test(oks[j].textContent)) oks[j].innerHTML = (window.SKI ? SKI('check', 15) : '') + ' ' + oks[j].innerHTML.replace(/^\s*[✔✓]️?\s*/, '');
    }
  }
  var st = document.createElement('style');
  st.textContent = '.pk .ic.sk-ic{display:inline-flex;align-items:center;justify-content:center;color:var(--accent,#1E9E4A);font-size:0;flex:none;width:46px;height:46px;border-radius:14px;background:var(--accent-soft,#f1f4f6)}.pk .ic.sk-ic .ski-svg{width:24px;height:24px}.pk .ok .ski-svg{width:15px;height:15px;vertical-align:-2px}';
  (document.head || document.documentElement).appendChild(st);
  function start() {
    fix();
    var l = document.getElementById('list');
    if (l && window.MutationObserver) new MutationObserver(function () { fix(); }).observe(l, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* SKFIX11 SOS button: small while scrolling down to read, full size when scrolling up or at the top. */
(function () {
  var st = document.createElement('style');
  st.textContent = '.fab{transition:min-width .18s ease,width .18s ease,padding .18s ease,border-radius .18s ease}' +
    '.fab.mini{min-width:50px;width:50px;height:50px;padding:0;border-radius:50%;font-size:0;letter-spacing:0;gap:0}' +
    '.fab.mini svg{width:22px;height:22px}';
  (document.head || document.documentElement).appendChild(st);
  var last = window.pageYOffset || 0, tick = false;
  function upd() {
    tick = false; var f = document.querySelector('.fab'); if (!f) return;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (y < 160 || y < last - 8) f.classList.remove('mini'); else if (y > last + 8) f.classList.add('mini');
    if (Math.abs(y - last) > 8) last = y;
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; (window.requestAnimationFrame || setTimeout)(upd); } }, { passive: true });
})();

/* SKFIX-perf (17 Nov): smoother phones. (1) The frosted-glass blur behind the top bar and bottom menu is redrawn on
   every scroll frame and is the main cause of sticky scrolling on mid-range Android phones: use solid white instead.
   (2) No fade-in animation on every card. (3) Search boxes wait until you pause typing (100 ms) before searching. */
(function () {
  var st = document.createElement('style');
  st.textContent = '.top,.botnav{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.top{background:#fff!important}.botnav{background:#fff!important}' +
    '.card,.tile,.hero,.loc{animation:none!important}.fab{transition:none!important}' +
    'html{-webkit-text-size-adjust:100%}';
  (document.head || document.documentElement).appendChild(st);
  var timers = typeof WeakMap === 'function' ? new WeakMap() : null;
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!timers || !t || t.type !== 'search' || e.skDelayed) return;
    e.stopImmediatePropagation();
    clearTimeout(timers.get(t));
    timers.set(t, setTimeout(function () { var ev = new Event('input', { bubbles: true }); ev.skDelayed = true; t.dispatchEvent(ev); }, 100));
  }, true);
})();
