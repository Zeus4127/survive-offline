/* sk-looks.js: the colour looks for every Survival Knowledge page (the new shell and the older pages).
   Loads after theme.css. Applies the look the reader last picked (localStorage skp.look) straight away, so no page flashes.
   window.SKLook = { LOOKS, NOTE, cols(look), apply(id), current() } */
(function () {
  'use strict';
  /* ---------- looks (the Colours menu) ----------
     Each look: id, name, page, panel, ink, accent (0 = this app's own colour), side menu colour ('deep' = dark shade of the app colour), group.
     Every other colour is worked out from these five, so a new look is one line. */
  function rgb(c) { c = c.replace('#', ''); if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2]; return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)]; }
  function mix(a, b, k) { a = rgb(a); b = rgb(b); return '#' + [0, 1, 2].map(function (i) { return ('0' + Math.round(a[i] * k + b[i] * (1 - k)).toString(16)).slice(-2); }).join(''); }
  function lum(c) { c = rgb(c); return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255; }
  /* words on a coloured button: white if it can be read there (4.5 to 1), if not dark */
  function wl(c) { c = rgb(c).map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  function on(c) { var l = wl(c) + .05; return 1.05 / l >= 4.5 ? '#ffffff' : l / (wl('#10202e') + .05) >= 4.5 ? '#10202e' : '#000000'; }
  var APPCOL = (function () { try { var v = getComputedStyle(document.documentElement).getPropertyValue('--main').trim(); if (/^#[0-9a-f]{6}$/i.test(v)) return v; } catch (e) { } return '#1E9E4A'; })();
  var LOOKS = [
    ['happy', 'Bright app colour', 'tint', '#ffffff', '#14202b', 0, 'tint', 'Bright'],
    ['day', 'Daylight', '#f3f6f9', '#ffffff', '#14202b', 0, '#ffffff', 'Bright'],
    ['desk', 'App colour desk', '#f3f6f9', '#ffffff', '#14202b', 0, 'deep', 'Bright'],
    ['meadow', 'Meadow', '#eef8f0', '#ffffff', '#12241a', '#1E9E4A', '#e0f2e4', 'Bright'],
    ['sky', 'Sky', '#ebf4fd', '#ffffff', '#10202e', '#1C86E0', '#dbeafb', 'Bright'],
    ['lagoon', 'Lagoon', '#e8f7f6', '#ffffff', '#0f2424', '#0E8F8A', '#d5efed', 'Bright'],
    ['sunrise', 'Sunrise', '#fff3e6', '#ffffff', '#2a1a0c', '#E2681C', '#ffe3ca', 'Bright'],
    ['honey', 'Honey', '#fff7dc', '#fffefa', '#2a2008', '#C98A00', '#ffecb0', 'Bright'],
    ['lemon', 'Lemon', '#fffbd6', '#fffef6', '#26220a', '#a88600', '#fff2a0', 'Bright'],
    ['lime', 'Lime', '#f3f9e2', '#ffffff', '#1c240c', '#6E8B1F', '#e4f0c4', 'Bright'],
    ['mint', 'Mint', '#e6faf0', '#ffffff', '#0c2419', '#12a373', '#cff2e1', 'Bright'],
    ['aqua', 'Aqua', '#e6f8fb', '#ffffff', '#0c2228', '#0aa3b5', '#cdeff4', 'Bright'],
    ['corn', 'Cornflower', '#edf1fd', '#ffffff', '#131c33', '#2f5fd0', '#dbe4fb', 'Bright'],
    ['tomato', 'Tomato', '#fff0ec', '#ffffff', '#2a1210', '#D13B2E', '#ffd9d2', 'Bright'],
    ['sand', 'Sand', '#f6f0e3', '#fffdf8', '#2a2114', '#9a6a2a', '#eadfc8', 'Bright'],
    ['paper', 'Paper and ink', '#faf7ef', '#fffefb', '#1c2630', '#1c2a38', '#f0eadc', 'Bright'],
    ['cloud', 'Cloud', '#f1f4f7', '#ffffff', '#18222c', '#3f5873', '#e2e8ee', 'Bright'],
    ['hc', 'High contrast', '#ffffff', '#ffffff', '#000000', '#0047b3', '#ffffff', 'Bright'],
    ['gdesk', 'Green desk', '#f2f7f3', '#ffffff', '#12241a', '#1E9E4A', '#0f5a2c', 'Two-tone'],
    ['bdesk', 'Blue desk', '#f1f6fb', '#ffffff', '#10202e', '#1C86E0', '#0d3f78', 'Two-tone'],
    ['tdesk', 'Teal desk', '#f0f7f7', '#ffffff', '#0f2424', '#0E8F8A', '#0a4d4c', 'Two-tone'],
    ['odesk', 'Orange desk', '#fbf6f0', '#ffffff', '#2a1a0c', '#E2681C', '#7c300a', 'Two-tone'],
    ['navygold', 'Navy and gold', '#f4f6f9', '#ffffff', '#12202e', '#c99400', '#12304f', 'Two-tone'],
    ['navysky', 'Navy and sky', '#f1f6fb', '#ffffff', '#12202e', '#1C86E0', '#102a44', 'Two-tone'],
    ['forest', 'Forest and honey', '#f6f7ef', '#ffffff', '#18241a', '#C98A00', '#173d27', 'Two-tone'],
    ['charlime', 'Charcoal and lime', '#f3f6f3', '#ffffff', '#18201c', '#6E8B1F', '#232b30', 'Two-tone'],
    ['charorange', 'Charcoal and orange', '#f7f5f2', '#ffffff', '#201c18', '#E2681C', '#262b30', 'Two-tone'],
    ['slateaqua', 'Slate and aqua', '#f0f5f7', '#ffffff', '#15222b', '#0aa3b5', '#27404f', 'Two-tone'],
    ['nnavy', 'Night navy', '#0f1a26', '#172534', '#e6edf5', '#4aa8ff', '#0b141e', 'Night'],
    ['ngraphite', 'Night graphite', '#16191d', '#20252b', '#e8eaed', '#e0a84a', '#101316', 'Night'],
    ['nforest', 'Night forest', '#0f1c15', '#172a1f', '#e3f0e7', '#4fd083', '#0a140f', 'Night'],
    ['nteal', 'Night teal', '#0d1c1f', '#15292d', '#e2f0f1', '#3fd0c4', '#091416', 'Night'],
    ['namber', 'Night amber', '#171208', '#221b0c', '#f5e6c4', '#ffb020', '#0f0c05', 'Night'],
    ['nred', 'Red night', '#120606', '#1d0b0b', '#ff9a8a', '#ff4b3a', '#0c0404', 'Night']
  ];
  var LOOKNOTE = { 'Bright': 'Bright', 'Two-tone': 'Two-tone: coloured menu, bright page', 'Night': 'Night: for reading in the dark. Red night keeps your night vision.' };
  function lookCols(L) { return { bg: L[2] === 'tint' ? mix(APPCOL, '#ffffff', .035) : L[2], sf: L[3], ink: L[4], ac: L[5] || APPCOL, sd: L[6] === 'deep' ? mix(APPCOL, '#0b1722', .5) : L[6] === 'tint' ? mix(APPCOL, '#ffffff', .17) : L[6] }; }
  function applyLook(id) {
    var L = LOOKS.filter(function (x) { return x[0] === id; })[0] || LOOKS[0], c = lookCols(L), dark = lum(c.bg) < .35;
    var sink = lum(c.sd) < .42 ? '#f2f6fa' : c.ink, red = dark ? '#ff7b6e' : '#c9302c';
    var v = { bg: c.bg, surface: c.sf, 'surface-2': dark ? mix(c.sf, '#ffffff', .95) : mix(c.sf, c.bg, .45), ink: c.ink, 'ink-2': mix(c.ink, c.sf, .84), 'ink-3': dark ? mix(c.ink, c.sf, .72) : mix(c.ink, c.sf, .74),
      line: mix(c.ink, c.sf, .16), 'line-2': mix(c.ink, c.sf, .09), main: c.ac, 'main-soft': mix(c.ac, c.sf, .13), 'main-mid': mix(c.ac, c.sf, .42),
      'main-deep': dark ? mix(c.ac, '#ffffff', .82) : mix(c.ac, '#0b1722', .58), 'main-ink': dark ? mix(c.ac, '#ffffff', .6) : mix(c.ac, '#0b1722', .45), 'on-main': on(c.ac),
      side: c.sd, 'side-ink': sink, 'side-mut': mix(sink, c.sd, .95), 'side-on': mix(sink, c.sd, .12), 'side-line': mix(sink, c.sd, .14),
      red: red, 'red-soft': mix(red, c.sf, .14), amber: dark ? '#ffb84a' : '#8a5000', 'amber-soft': mix('#e08a00', c.sf, .16), blue: dark ? '#6cb6ff' : '#1668c7', 'blue-soft': mix('#1c74d8', c.sf, .13),
      ok: dark ? '#56d08a' : '#177234', 'ok-soft': mix('#1e9e4a', c.sf, .14) };
    /* 26 Dec 85+ polish: each app gets its own true deep signature header (zero navy-with-yellow, >=6.5:1 contrast everywhere) */
    var APP_HEAD = {
      '#e2681c': ['#7e2910', '#a83c18', '#ffe082', '#2a1800'],
      '#1e9e4a': ['#114d28', '#186435', '#f7d154', '#1c1800'],
      '#c98a00': ['#2b2622', '#423930', '#f7c948', '#1f1600'],
      '#0e8f8f': ['#0b4f54', '#126d73', '#b6f4ee', '#062c2f'],
      '#1c86e0': ['#12406d', '#1a5a96', '#dbeeff', '#0b2540']
    };
    var pal = APP_HEAD[String(APPCOL).toLowerCase()];
    if (!dark && pal && L[6] === 'deep') c.sd = pal[0];
    if (!dark && L[6] === 'tint') c.sd = mix(c.sf, c.ink, .04);
    var head = dark ? c.sd : (pal && !L[5] ? pal[0] : (lum(c.sd) < .42 ? c.sd : mix(c.ac, '#06131c', .42)));
    var head2 = dark ? mix(head, c.ac, .8) : (pal && !L[5] ? pal[1] : mix(head, c.ac, .68));
    var hi = L[0] === 'nred' ? '#ff6b5a' : (pal && !L[5] && !dark ? pal[2] : '#ffe082');
    var hiInk = pal && !L[5] && !dark ? pal[3] : '#241800';
    v['on-deep'] = on(v['main-deep']); v.head = head; v['head-2'] = head2; v.hi = hi; v['hi-ink'] = hiInk; v.paper = dark ? mix(c.sf, '#ffffff', .94) : mix('#f6e7c4', c.sf, .34);
    var st = document.documentElement.style; Object.keys(v).forEach(function (k) { st.setProperty('--' + k, v[k]); });
    st.colorScheme = dark ? 'dark' : 'light';
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', head);
    return L[0];
  }
  function current() { try { var v = localStorage.getItem('skp.look'); if (v) return JSON.parse(v); var h = localStorage.getItem('sk.hub.theme'); if (h === 'day') return 'happy'; if (h === 'red') return 'nred'; if (h === 'dark' || (/^https?:/.test(location.protocol) && location.hostname !== 'appassets.androidplatform.net')) return 'nteal'; return 'happy'; } catch (e) { return 'happy'; } }
  window.SKLook = { LOOKS: LOOKS, NOTE: LOOKNOTE, cols: lookCols, apply: applyLook, current: current };
  applyLook(current());
  try { var fs = JSON.parse(localStorage.getItem('skp.fs') || 'null'); if (fs) document.documentElement.style.setProperty('--fs', fs + 'px'); } catch (e) { }
})();
