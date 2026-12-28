/* Runs first on every page. Project rule: bright look only, no dark themes. So the older pages always start in
   their light theme (their own dark-theme buttons are hidden by sh_patch.css). Australia (000) is the default region. */
(function () {
  try {
    localStorage.setItem('sv.theme', '"light"');
    localStorage.setItem('app.light', 'true');
    localStorage.setItem('app.mode', '"light"');
    if (localStorage.getItem('sv.reg') == null) localStorage.setItem('sv.reg', '"au"'); // Australia: 000
    // search results can open one Survive checklist: survive.html?shlist=<id>#/prep
    var m = /[?&]shlist=([a-z0-9_-]+)/.exec(location.search);
    if (m) localStorage.setItem('sv.rd.open', JSON.stringify(m[1]));
  } catch (e) { }
})();
