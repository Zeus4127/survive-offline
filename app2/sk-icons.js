/* SK icon set v2: one consistent line-icon family (24 px grid, 2 px round strokes, currentColor). Original drawings.
   Use: <i class="ski" data-i="compass"></i>  (filled in on load), or SKI('compass') for the SVG string. */
(function () {
  var P = {
    home: 'M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6',
    book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7',
    map: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14',
    tools: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z',
    pack: 'M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-3.5-3.5',
    alert: 'M12 3 2 20h20L12 3zM12 10v4M12 17v.5',
    sos: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 7v6M12 16v.5',
    heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
    pulse: 'M3 12h4l2-5 4 10 2-5h6',
    drop: 'M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z',
    flame: 'M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z',
    wave: 'M2 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0',
    snake: 'M4 18c3 0 3-4 6-4s3 4 6 4 4-3 4-6-2-5-5-5H9',
    compass: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z',
    tent: 'M3 20 12 4l9 16H3zM12 4v16M9 20l3-6 3 6',
    target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
    deer: 'M8 3v4l-3 2M8 7l3 2M16 3v4l3 2M16 7l-3 2M9 10h6l-1 6-2 4-2-4z',
    fish: 'M3 12c3-5 10-6 14 0-4 6-11 5-14 0zM17 12l4-3v6zM8 11v.5',
    trap: 'M4 8h16v12H4zM4 8l2-4h12l2 4M10 14h4',
    mountain: 'M3 20 9 9l4 6 3-4 5 9z',
    star: 'M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.7l6.2-.9z',
    bookmark: 'M6 3h12v18l-6-4-6 4z',
    pin: 'M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    phone: 'M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z',
    check: 'M4 12l5 5L20 6',
    list: 'M9 6h11M9 12h11M9 18h11M4 6h.5M4 12h.5M4 18h.5',
    calc: 'M6 3h12v18H6zM9 7h6M9 11h.5M12 11h.5M15 11h.5M9 15h.5M12 15h.5M15 15h.5',
    print: 'M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z',
    worker: 'M4 14a8 8 0 0 1 16 0zM3 14h18M10 6V4h4v2M12 14v-4',
    sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
    clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
    arrow: 'M9 5l7 7-7 7',
    back: 'M15 5l-7 7 7 7',
    leaf: 'M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l7-7',
    gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2',
    people: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M16 11a3 3 0 1 0 0-6M17 14a5 5 0 0 1 4 6',
    cross: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
    bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
    globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
    info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5v.5'
  };
  function SKI(n, size) {
    var d = P[n] || P.info;
    return '<svg class="ski-svg" width="' + (size || 24) + '" height="' + (size || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  }
  window.SKI = SKI; window.SKI_NAMES = Object.keys(P);
  /* v2.1 (QA): turn an old emoji icon from book or tool data into the matching line icon, so menus never show emoji.
     SKIc('💧', 'book') -> drop icon; unknown emoji -> the fallback icon name; empty and no fallback -> ''. */
  var EM = { '💧': 'drop', '🚰': 'drop', '🫗': 'drop', '🔥': 'flame', '🕯': 'flame', '🌊': 'wave', '🐍': 'snake', '🧭': 'compass', '⛺': 'tent', '🏕': 'tent',
    '🎯': 'target', '🦌': 'deer', '🦘': 'deer', '🐄': 'deer', '🐑': 'deer', '🐔': 'deer', '🐝': 'deer', '🐟': 'fish', '🎣': 'fish', '🦀': 'fish', '⛰': 'mountain', '🏔': 'mountain',
    '⭐': 'star', '★': 'star', '📍': 'pin', '📞': 'phone', '☎': 'phone', '📻': 'phone', '✅': 'check', '✔': 'check', '☑': 'check', '📋': 'list', '📝': 'list', '🗒': 'list',
    '🧮': 'calc', '📐': 'calc', '📏': 'calc', '📊': 'calc', '⚖': 'calc', '💯': 'calc', '🖨': 'print', '👷': 'worker', '☀': 'sun', '🌤': 'sun', '⛅': 'sun', '🌦': 'sun',
    '⏰': 'clock', '🕘': 'clock', '⏱': 'clock', '🌙': 'clock', '📅': 'clock', '🌿': 'leaf', '🌱': 'leaf', '🍃': 'leaf', '🌳': 'leaf', '🌲': 'leaf', '🍄': 'leaf', '🌾': 'leaf',
    '🥕': 'leaf', '🍎': 'leaf', '⚙': 'gear', '🔧': 'gear', '🛠': 'gear', '🔩': 'gear', '🧰': 'tools', '🪚': 'tools', '🔨': 'tools', '⛏': 'tools', '🪓': 'tools',
    '👥': 'people', '👪': 'people', '🗣': 'people', '🤝': 'people', '🧒': 'people', '🎒': 'people', '🚪': 'people', '⛑': 'cross', '🩹': 'cross', '💊': 'cross', '🩺': 'pulse',
    '🏥': 'cross', '🧪': 'cross', '⚡': 'bolt', '🔋': 'bolt', '💡': 'bolt', '🔌': 'bolt', '⛽': 'bolt', '🌐': 'globe', '🌍': 'globe', '🌏': 'globe', '🗺': 'map', 'ℹ': 'info',
    '❤': 'heart', '💛': 'heart', '🫀': 'heart', '🧠': 'heart', '⚠': 'alert', '☠': 'alert', '🚨': 'alert', '🆘': 'sos', '🏠': 'home', '🏚': 'home', '🏡': 'home', '🧱': 'home',
    '📚': 'book', '📖': 'book', '📕': 'book', '📗': 'book', '📘': 'book', '📦': 'pack', '🛢': 'pack', '🧂': 'pack', '🫙': 'pack', '🍳': 'pack', '🔍': 'search', '🔎': 'search',
    '🚗': 'arrow', '🚙': 'arrow', '🚤': 'arrow', '✈': 'arrow', '🚁': 'arrow', '🛣': 'arrow', '🛞': 'gear', '🪢': 'tools', '🛟': 'alert', '🏜': 'sun', '🗼': 'bolt', '🪨': 'mountain',
    '🧼': 'drop', '🏷': 'list', '🔄': 'arrow', '🍰': 'calc' };
  function SKIc(e, fb, size) {
    var k = String(e || '').replace(/[️‍]/g, '').trim();
    var n = EM[k] || EM[Array.from(k)[0] || ''] || (P[k] ? k : '') || fb || '';
    return n ? SKI(n, size || 20) : '';
  }
  window.SKIc = SKIc;

  function fill(root) { [].forEach.call((root || document).querySelectorAll('i.ski[data-i]:not([data-done])'), function (el) { el.innerHTML = SKI(el.getAttribute('data-i'), el.getAttribute('data-s')); el.setAttribute('data-done', '1'); }); }
  window.SKI.fill = fill;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { fill(); }); else fill();
  try { var q = 0; new MutationObserver(function () { if (q) return; q = 1; (window.requestAnimationFrame || setTimeout)(function () { q = 0; fill(); }); }).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) { }   /* v2.1: one refresh per frame */
})();
