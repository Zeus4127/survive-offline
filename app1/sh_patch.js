/* Added to the two older app pages (survive.html, hunt.html):
   - a Home tab back to the Survive & Hunt home screen
   - ONE map: the Survive book's "Offline map" tool opens the shared map (hunt.html#/map) */
(function () {
  var a = document.createElement('a');
  a.href = 'index.html'; a.id = 'shHome';
  a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6"/></svg><span>Survive &amp; Hunt</span>';
  a.setAttribute('aria-label', 'Back to Survive and Hunt home');
  var hdr = document.querySelector('header');
  if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(a, hdr.nextSibling); else document.body.insertBefore(a, document.body.firstChild);
  var me = document.currentScript && document.currentScript.getAttribute('data-app');
  // in the smaller build, say which pack is missing instead of showing broken media
  var NEED = me === 'hunt' ? [[/^#\/(call|caller)/, 'calls', 'Game calls'], [/^#\/howto/, 'howto', 'Hunting how-to videos'], [/^#\/map/, 'trails_au', 'Detailed Australia maps'], [/^#\/(animal|animals|photos)/, 'photos', 'Animal photos']]
    : []; // the Survive page already handles its own missing photo/video packs
  function packNote() {
    var old = document.getElementById('shPackNote'); if (old) old.remove();
    if (!window.SH || !SH.packList) return;
    var st = {}; try { st = JSON.parse(SH.packList()); } catch (e) { return; }
    for (var i = 0; i < NEED.length; i++) {
      var n = NEED[i], p = st[n[1]];
      if (n[0].test(location.hash) && p && !p.inApk && !p.installed) {
        var d = document.createElement('a'); d.id = 'shPackNote'; d.href = 'packs.html';
        d.textContent = n[2] + ' are in an extra pack. Tap to add it.';
        document.body.appendChild(d); return;
      }
    }
  }
  window.addEventListener('hashchange', function () { setTimeout(packNote, 200); }); setTimeout(packNote, 600);
  if (me === 'survive') {
    var toMap = function () { if (/^#\/tools\/map\b/.test(location.hash)) location.replace('hunt.html#/map'); };
    window.addEventListener('hashchange', toMap); toMap();
  }
})();

/* Copied from sk-ui.js for the two older pages (survive.html, hunt.html), which do not load sk-ui.js. */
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
    '.crumb{flex-wrap:wrap}.tile{min-width:0;overflow-wrap:anywhere}@media (max-width:699px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}';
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

/* SKFIX-emoji: the older pages' few emoji become the app's line icons (same family as the rest of the app). */
(function () {
  var P = { globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
            snake: 'M4 18c3 0 3-4 6-4s3 4 6 4 4-3 4-6-2-5-5-5H9', home: 'M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6',
            pack: 'M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8' };
  var MAP = { '🌐': 'globe', '🌍': 'globe', '🌏': 'globe', '🌎': 'globe', '🐍': 'snake', '🏠': 'home', '📦': 'pack' };
  var RE = /\uD83C[\uDF0D-\uDF10]|🐍|🏠|📦/g;
  function svg(n) { return '<svg class="ski-svg" viewBox="0 0 24 24" width="1.05em" height="1.05em" style="vertical-align:-.15em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + P[n] + '"/></svg>'; }
  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function fix(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = w.nextNode())) {
      RE.lastIndex = 0;
      if (RE.test(n.nodeValue) && n.parentNode && !/^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE)$/.test(n.parentNode.nodeName)) list.push(n);
    }
    list.forEach(function (t) {
      var s = document.createElement('span'); s.style.display = 'contents';
      s.innerHTML = esc(t.nodeValue).replace(RE, function (m) { return svg(MAP[m] || 'globe'); });
      t.parentNode.replaceChild(s, t);
    });
    var o = root.querySelectorAll ? root.querySelectorAll('option') : [];   // drop-down options cannot hold icons
    for (var i = 0; i < o.length; i++) { RE.lastIndex = 0; if (RE.test(o[i].textContent)) o[i].textContent = o[i].textContent.replace(RE, '').trim(); }
  }
  var busy = false, queued = false;
  function run() { queued = false; if (busy) return; busy = true; try { fix(document.body); } finally { busy = false; } }
  function start() {
    run();
    if (window.MutationObserver) new MutationObserver(function () { if (!queued) { queued = true; setTimeout(run, 30); } })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
