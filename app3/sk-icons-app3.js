/* App 3 line icons in the SK v2 style (24 px grid, 2 px round strokes). Original drawings. Adds to SKI from sk-icons.js. */
(function () {
  if (!window.SKI) return;
  var X = {
    car: 'M3 13l2-5h14l2 5v5H3zM3 13h18M7 18v2M17 18v2M6.5 15.5h1M16.5 15.5h1',
    boat: 'M3 15h18l-3 5H6zM12 3v12M12 4l6 8h-6',
    plane: 'M2 13l9-2V5a1 1 0 0 1 2 0v6l9 2v2l-9-1v4l3 2v1l-4-1-4 1v-1l3-2v-4l-9 1z',
    hammer: 'M13 3h6v5h-6zM16 8v13M8 5h5',
    radio: 'M4 9h16v11H4zM8 9l9-5M7 14h4M14 13h3M14 16h3',
    wrench: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z',
    gauge: 'M12 4a9 9 0 0 0-9 9h18a9 9 0 0 0-9-9zM12 13l4-5'
  };
  var base = window.SKI;
  function SKI(n, size) {
    if (!X[n]) return base(n, size);
    return '<svg class="ski-svg" width="' + (size || 24) + '" height="' + (size || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + X[n] + '"/></svg>';
  }
  SKI.fill = function (root) { [].forEach.call((root || document).querySelectorAll('i.ski[data-i]:not([data-done])'), function (el) { el.innerHTML = SKI(el.getAttribute('data-i'), el.getAttribute('data-s')); el.setAttribute('data-done', '1'); }); };
  window.SKI = SKI; window.SKI_NAMES = window.SKI_NAMES.concat(Object.keys(X));
})();
