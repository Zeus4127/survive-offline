/* gear_links.js: puts a "Real brand guide" box at the top of every chapter that has a matching real-gear guide.
   Must come after all books (it edits chapters that are already loaded). */
(function () {
  if (!Book.get) return;
  var L = {
    'power/genset': ['honda_eu22i'], 'fix/genstart': ['honda_eu22i', 'honda_gx'], 'fix/genover': ['honda_eu22i'],
    'power/pumps': ['honda_gx'], 'land/small': ['honda_gx', 'mower_briggs_victa', 'chainsaw_stihl_husq'],
    'land/chainsaw': ['chainsaw_stihl_husq'], 'land/heavy': ['chainsaw_stihl_husq'], 'land/fuel': ['chainsaw_stihl_husq'],
    'power/solar': ['victron_redarc_12v'], 'power/twelve': ['victron_redarc_12v'], 'power/batteries': ['victron_redarc_12v'],
    'fix/solar': ['victron_redarc_12v'], 'fix/nopower12': ['victron_redarc_12v'], 'power/inverter': ['victron_redarc_12v'],
    'water/outboard': ['outboard_small'], 'fix/boatstart': ['outboard_small'], 'water/repair': ['outboard_small'],
    'models/hilux': ['toyota_diesel_service'], 'models/landcruiser': ['toyota_diesel_service'], 'repair/diesel': ['toyota_diesel_service'],
    'land/diesel': ['toyota_diesel_service'], 'land/daily': ['toyota_diesel_service'], 'repair/utes': ['toyota_diesel_service']
  };
  var gear = Book.get('gear'); if (!gear) return;
  var T = {}; gear.chapters.forEach(function (c) { T[c.id] = c.t; });
  Object.keys(L).forEach(function (k) {
    var p = k.split('/'), b = Book.get(p[0]); if (!b) return;
    b.chapters.forEach(function (c) {
      if (c.id !== p[1]) return;
      var links = L[k].filter(function (id) { return T[id]; }).map(function (id) { return '<a href="books.html#gear/' + id + '"><b>' + T[id] + '</b><small>Step-by-step guide with part numbers, swaps and the real manual</small></a>'; });
      if (links.length) c.body = '<div class="g-brandbox"><p><b>Real brand guide</b></p><div class="list">' + links.join('') + '</div></div>' + c.body;
    });
  });
  try { if (window.document && document.head) { var st = document.createElement('style'); st.textContent = '.g-brandbox{border:1.5px solid var(--amber,#C98A00);border-radius:14px;padding:6px 12px 10px;margin:12px 0 16px;background:var(--amber-soft,#fdf0cc);color:var(--ink,#14202b)}.g-brandbox p{margin:8px 0 4px;color:var(--ink,#14202b)}.g-brandbox a{color:var(--ink,#14202b);text-decoration:none;display:block;padding:6px 0;border-top:1px solid var(--line,rgba(0,0,0,.1))}.g-brandbox a:first-child{border-top:0}.g-brandbox a b{color:var(--main-deep,#136b35);display:block}.g-brandbox a small{color:var(--ink-2,#414d59);display:block}'; document.head.appendChild(st); } } catch (e) { }
})();
