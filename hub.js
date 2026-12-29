(function () {
  function $(i) { return document.getElementById(i); }
  /* country picker (country.js): New Zealand gets its own number, its own start page and its own emergencies */
  if (window.SKC) {
    $('country').innerHTML = SKC.seg();
    if (SKC.code === 'nz') {
      $('footNum').textContent = 'Set for New Zealand. In an emergency call 111. The guides were written in Australia; the New Zealand guide says what is different. This guide helps; it does not replace training.';
      var tile = function (sel, href, txt, icon) { var a = document.querySelector('#nowTiles a[href$="' + sel + '"]'); if (!a) return; a.setAttribute('href', href); a.lastChild.nodeValue = txt; a.querySelector('.ski').setAttribute('data-i', icon); };
      tile('cards/snake', 'app1/index.html#/r/nz/quake', 'Earthquake', 'alert');
      tile('cards/bushfire', 'app1/index.html#/r/nz/tsunami', 'Tsunami', 'wave');
      tile('cards/flood', 'app1/index.html#/r/nz/flood', 'Flood or slip', 'drop');
      $('startA').insertAdjacentHTML('afterend', '<a class="start nzs" href="app1/index.html#/b/nz"><i class="ski" data-i="pin"></i><span><b>New Zealand guide</b><small>Who to call, earthquake, tsunami, rivers</small></span><i class="ski go" data-i="arrow"></i></a>');
    }
  }
  /* Display mode toggle (Field Dark default / Daylight / Night Red) */
  function applyTheme(t) {
    if (t !== 'dark' && t !== 'day' && t !== 'red') t = 'dark';
    document.documentElement.setAttribute('data-sk-theme', t);
    try { localStorage.setItem('sk.hub.theme', t); } catch (e) { }
    document.querySelectorAll('[data-theme]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-theme') === t ? 'true' : 'false');
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'day' ? '#2f5d46' : t === 'red' ? '#180404' : '#0B1215');
  }
  var initTheme = 'dark';
  try { initTheme = localStorage.getItem('sk.hub.theme') || 'dark'; } catch (e) { }
  applyTheme(initTheme);
  document.addEventListener('click', function (e) {
    var tb = e.target.closest && e.target.closest('[data-theme]');
    if (tb) applyTheme(tb.getAttribute('data-theme'));
  });

  /* 2 Real-World Modes Switcher: Staying Home (Bug-In) vs On Foot (Bug-Out) */
  var isNZ = !!(window.SKC && SKC.code === 'nz');
  var emNum = isNZ ? '111' : '000';
  var poiNum = isNZ ? '0800 764 766' : '13 11 26';
  var emEl = $('modeEmNote');
  if (emEl) {
    emEl.innerHTML = (isNZ ? 'NZ Emergency: <b>111</b> · Poisons: <b>0800 764 766</b>' : 'AU Emergency: <b>000</b> (112 mobile) · Poisons: <b>13 11 26</b>');
  }
  var MODES = {
    home: {
      banner: '<b>Staying Home (Bug-In) rule:</b> Home is already your best shelter, water storage, and tool shed. Lock down quantities first ("what you need 10 of"), keep sanitation clean, and plan short, safe local supply runs.',
      items: [
        { id: 'h-water', title: 'Drinking & washing water stored', qty: '10× 20 L or full tank', desc: 'Store at least 3–5 L per person per day for drinking plus washing water. Keep a metal pot to boil and plain unscented household bleach for treatment.', links: [['Make water safe', 'app2/books.html#water/treat'], ['Water checker', 'app2/tools.html#f-water']] },
        { id: 'h-food', title: 'No-fridge pantry staples & tin opener', qty: '10+ cans & 10 kg staples', desc: 'Tinned protein/beans, rice, oats, pasta, salt, cooking oil, a manual tin opener, and camp stove fuel so meals keep going when freezers thaw.', links: [['Food & water planner', 'app2/tools.html#c-food'], ['Power-out food safety', 'app2/books.html#keep/powercut']] },
        { id: 'h-power', title: 'Backup power, torches & offline radio', qty: '10+ spare batteries / cells', desc: 'LED headlamps, charged power banks, folding solar panel if owned, plus an AM/FM or UHF radio for official alerts when mobile towers drop.', links: [['Power out at home', 'app3/books.html#power/outage'], ['UHF emergency channels', 'app3/books.html#power/uhf']] },
        { id: 'h-san', title: 'Sanitation & hygiene when taps stop', qty: '10+ heavy bin liners', desc: 'Twin-bucket emergency toilet setup, sturdy bin liners, soap/hand wash, toilet paper, and bleach dilution to stop gastro outbreaks.', links: [['Gastro & hydration', 'app2/books.html#medicine/gastro'], ['First 72 hours', 'app1/index.html#/b/sk72']] },
        { id: 'h-med', title: 'Home first aid & prescription buffer', qty: '10+ dressings & bandages', desc: 'Heavy roller bandages, sterile dressings, oral rehydration salts, 30-day prescription backup, and printed ' + emNum + ' / Poisons ' + poiNum + ' sheet.', links: [['Printable emergency pack', 'app1/emergency_pack.html'], ['Severe bleeding card', 'app1/books.html#cards/bleed']] },
        { id: 'h-runs', title: 'Local supply runs, fuel & household plan', qty: 'Small cash + paper map', desc: 'Keep vehicle above half tank, small-note cash, tool kit, paper map of nearby water/shops, and clear check-in rules with neighbours or group.', links: [['Group first 72 hours', 'app4/books.html#startgroup/first72'], ['Ration calculator', 'app4/books.html#records/rations']] }
      ],
      guides: [
        { t: 'Fridge & Freezer Clock', p: 'Check what stays safe during a blackout before eating or throwing out food.', href: 'app2/tools.html#f-food', cta: 'Open food checker →' },
        { t: 'Safe Water Treatment', p: 'Verified rolling-boil and unscented bleach wait-time steps for tank or creek water.', href: 'app2/books.html#water/treat', cta: 'Open water guide →' },
        { t: 'Household & Neighbour Plan', p: 'Practical stores, security at the gate, and calm decision rules if services pause.', href: 'app4/books.html#quick/stranger', cta: 'Open group guide →' }
      ]
    },
    foot: {
      banner: '<b>On Foot (Bug-Out) reality rule:</b> Survive by staying near reliable water, roads, rail/river corridors, towns, and supply stops — never attempt an unrealistic 2-week blind national-park trek without resupply.',
      items: [
        { id: 'f-water', title: 'Water carry + boil/filter capability', qty: '2× 1 L + metal cup', desc: 'Carry 2 L minimum (more in AU summer heat), a single-wall metal billy/cup to boil, and a filter or purification method to refill along creeks and town taps.', links: [['Make water safe', 'app2/books.html#water/treat'], ['Is this water safe?', 'app2/tools.html#f-water']] },
        { id: 'f-corridor', title: 'Corridor map: water, roads & bail-out towns', qty: 'Offline + paper map', desc: 'Plan leg-by-leg along known roads, service tracks, rivers, and rest areas with clear daily water refills and town/help checkpoints.', links: [['Offline map', 'app1/hunt.html#/map'], ['Stay or walk decision', 'app3/tools.html#f-stay']] },
        { id: 'f-shelter', title: 'Light weather protection & warm layer', qty: 'Under 12–15 kg total pack', desc: 'Compact tarp + cordage, dry warm mid-layer, rain shell, and emergency foil bivvy — cold rain and wind kill faster than hunger.', links: [['First 72 hours shelter', 'app1/index.html#/b/sk72'], ['Lost card', 'app1/books.html#cards/lost']] },
        { id: 'f-comms', title: 'Light, navigation & emergency signalling', qty: 'Headlamp + whistle + SOS', desc: 'Headlamp with spare cells, loud whistle, phone power bank on Airplane Mode, offline compass/SOS tool, and UHF handheld if carried.', links: [['Compass & SOS tool', 'app1/survive.html#/tools'], ['UHF channels', 'app3/books.html#power/uhf']] },
        { id: 'f-food', title: 'No-cook high-energy movement rations', qty: '2–3 days dense food', desc: 'Nuts, oats, wraps, tinned fish, and electrolyte sachets — keep pack weight low so you move steadily between supply corridors.', links: [['Food & water store guide', 'app2/tools.html#c-food'], ['Preparedness check', 'app1/survive.html#/ready']] },
        { id: 'f-med', title: 'Compact trauma, snakebite & foot-care kit', qty: '2× elastic roller bandages', desc: 'Heavy elastic bandages for pressure immobilisation/sprains, blister tape, wound dressings, ID/cash in zip bag; call ' + emNum + ' (Poisons ' + poiNum + ') as soon as signal returns.', links: [[isNZ ? 'Earthquake card' : 'Snakebite PIT card', isNZ ? 'app1/index.html#/r/nz/quake' : 'app1/books.html#cards/snake'], ['Flood water crossing', 'app3/tools.html#f-cross']] }
      ],
      guides: [
        { t: 'Stay With Vehicle or Walk?', p: 'Run the offline decision check before leaving a broken-down vehicle or shelter.', href: 'app3/tools.html#f-stay', cta: 'Open stay-or-walk check →' },
        { t: 'Never Cross Flooded Roads', p: '30 cm of moving water can float a 4WD. Check flood rules and turn around early.', href: 'app3/tools.html#f-cross', cta: 'Open water-crossing check →' },
        { t: 'Offline Map & Lost Protocol', p: 'Use offline maps and stay-put signalling if off-route; call ' + emNum + ' when signal returns.', href: 'app1/hunt.html#/map', cta: 'Open offline map →' }
      ]
    }
  };
  var activeMode = 'home';
  try {
    var sm = localStorage.getItem('sk.hub.mode');
    if (sm === 'home' || sm === 'foot') activeMode = sm;
  } catch (e) { }
  function getTicks() {
    try { return JSON.parse(localStorage.getItem('sk.hub.ticks.v1') || '{}') || {}; } catch (e) { return {}; }
  }
  function saveTicks(t) {
    try { localStorage.setItem('sk.hub.ticks.v1', JSON.stringify(t)); } catch (e) { }
  }
  function renderMode() {
    var body = $('modeBody');
    if (!body) return;
    var m = MODES[activeMode] || MODES.home;
    var ticks = getTicks();
    var doneN = m.items.filter(function (it) { return !!ticks[it.id]; }).length;
    document.querySelectorAll('[data-mode]').forEach(function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-mode') === activeMode ? 'true' : 'false');
    });
    var listHtml = m.items.map(function (it) {
      var chk = !!ticks[it.id];
      var lks = it.links.map(function (l) { return '<a href="' + l[1] + '">' + l[0] + ' →</a>'; }).join('');
      return '<div class="mchk' + (chk ? ' done' : '') + '">'
        + '<input type="checkbox" id="chk-' + it.id + '" data-mchk="' + it.id + '"' + (chk ? ' checked' : '') + '>'
        + '<div class="mchk-txt"><div class="mchk-top"><label for="chk-' + it.id + '">' + it.title + '</label><span class="mchk-qty">' + it.qty + '</span></div>'
        + '<p>' + it.desc + '</p><div class="mchk-links">' + lks + '</div></div></div>';
    }).join('');
    var guidesHtml = m.guides.map(function (g) {
      return '<div class="mcard-g"><b>' + g.t + '</b><p>' + g.p + '</p><a href="' + g.href + '">' + g.cta + '</a></div>';
    }).join('');
    body.setAttribute('role', 'tabpanel');
    body.setAttribute('aria-labelledby', activeMode === 'home' ? 'tab-home' : 'tab-foot');
    body.innerHTML = '<div class="mode-banner"><p>' + m.banner + '</p></div>'
      + '<div class="mode-prog"><b>' + doneN + ' of ' + m.items.length + ' ready</b><span class="muted small">Saved offline on this device</span><button type="button" class="mode-reset" data-mreset="' + activeMode + '">Reset ticks</button></div>'
      + '<div class="mode-grid">' + listHtml + '</div>'
      + '<div class="mode-cards">' + guidesHtml + '</div>';
  }
  document.addEventListener('click', function (e) {
    var mb = e.target.closest && e.target.closest('[data-mode]');
    if (mb) {
      activeMode = mb.getAttribute('data-mode');
      try { localStorage.setItem('sk.hub.mode', activeMode); } catch (ex) { }
      renderMode();
      try { window.dispatchEvent(new CustomEvent('sk:modechange', { detail: activeMode })); } catch (ex) { }
      return;
    }
    var rb = e.target.closest && e.target.closest('[data-mreset]');
    if (rb) {
      var k = rb.getAttribute('data-mreset'), ticks = getTicks();
      (MODES[k] ? MODES[k].items : []).forEach(function (it) { delete ticks[it.id]; });
      saveTicks(ticks);
      renderMode();
      return;
    }
    var cl = e.target.closest && e.target.closest('a[href="#calcs"]');
    if (cl) {
      var acc = $('calcsAcc');
      if (acc) acc.open = true;
    }
  });
  var calcsAccEl = $('calcsAcc');
  if (calcsAccEl) {
    calcsAccEl.addEventListener('toggle', function () {
      var pill = calcsAccEl.querySelector('.calcs-sum-pill');
      if (pill) pill.textContent = calcsAccEl.open ? 'Hide tools' : 'Open tools';
    });
  }
  document.addEventListener('change', function (e) {
    var cb = e.target && e.target.getAttribute && e.target.getAttribute('data-mchk');
    if (!cb) return;
    var ticks = getTicks();
    if (e.target.checked) ticks[cb] = 1; else delete ticks[cb];
    saveTicks(ticks);
    renderMode();
  });
  renderMode();

  var net = $('net'), netTxt = $('netTxt'), saved = null, best = 0, prot = null;
  function status(cls, txt, pct) { var s = $('status'); s.className = 'status ' + (cls || ''); $('statusTxt').textContent = txt; $('spct').textContent = pct || ''; }
  function showNet() {
    var on = navigator.onLine;
    net.classList.toggle('off', !on);
    netTxt.textContent = on ? 'Online' : 'Offline: all good';
  }
  window.addEventListener('online', showNet); window.addEventListener('offline', showNet);
  function when(iso) {
    try { var d = new Date(iso); return d.toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' + d.toLocaleTimeString('en-AU', { hour: 'numeric', minute: '2-digit' }); } catch (e) { return iso; }
  }
  function done(meta) {
    saved = meta; showNet();
    $('save').classList.add('ok'); $('saveTitle').textContent = 'Saved on this phone'; $('saveIc').setAttribute('data-i', 'check');
    $('bar').style.width = '100%';
    $('saveTxt').innerHTML = 'All ' + meta.files + ' files are on this phone and work with no internet. Version of <b>' + when(meta.built) + '</b>, saved ' + when(meta.saved) + '.';
    $('ver').textContent = 'Version ' + meta.version;
    status('ok', navigator.onLine ? 'Saved on this phone. Works with no internet.' : 'No internet. Using your saved copy from ' + when(meta.built) + '.', '✓');
    protect();
  }
  $('sf').addEventListener('submit', function (e) {
    e.preventDefault(); var v = $('q').value.trim(); if (!v) return;
    location.href = 'app1/index.html#/search/' + encodeURIComponent(v);
  });
  var prompt = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); prompt = e; $('inst').classList.remove('hide'); $('instHelp').classList.add('hide'); });
  $('inst').addEventListener('click', function () { if (prompt) { prompt.prompt(); prompt = null; $('inst').classList.add('hide'); } });
  if (!('serviceWorker' in navigator)) { $('saveTitle').textContent = 'This browser cannot save the site'; $('saveTxt').textContent = 'Use Chrome on Android or Safari on iPhone to keep it offline.'; showNet(); return; }
  navigator.serviceWorker.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.sk === 'error') { if (saved) status('ok', 'Newest version could not finish downloading. Your saved copy still works.', '✓'); else { status('bad', 'Could not finish saving. Stay on Wi-Fi and reload this page.'); $('saveTitle').textContent = 'Not saved yet'; $('saveTxt').textContent = 'The download stopped part way. Nothing is broken: reload this page on Wi-Fi to try again.'; } }
    if (d.sk === 'progress') { if (d.done < best) return; best = d.done; var pc = Math.round(d.done / d.total * 100); $('bar').style.width = pc + '%'; if (!saved) status('', 'Saving to this phone. Stay online…', pc + '%'); $('saveTxt').textContent = (saved ? 'Downloading the newest version: ' : 'Saving to this phone: ') + d.done + ' of ' + d.total + ' files. Your saved copy keeps working meanwhile.'; }
    if (d.sk === 'meta' && d.meta) done(d.meta);
    if (d.sk === 'ready') ask();
  });
  function ask() { navigator.serviceWorker.ready.then(function (r) { if (r.active) r.active.postMessage('meta'); }); }
  function protect() {
    if (prot !== null || !navigator.storage || !navigator.storage.persist) return;
    navigator.storage.persist().then(function (p) {
      prot = p; var ios = /iPhone|iPad|iPod/.test(navigator.userAgent), app = window.matchMedia && matchMedia('(display-mode: standalone)').matches || navigator.standalone;
      if (!p && !app) $('instHelp').innerHTML = '<b>Do this now:</b> add it to your home screen so the phone keeps it' + (ios ? ' (Safari Share button, then Add to Home Screen). Safari can delete saved websites that sit unused for weeks.' : ' (Chrome ⋮ menu, then Add to Home screen).');
      if (p) $('instHelp').innerHTML = 'Protected: this phone has agreed to keep the saved copy.';
    }).catch(function () { });
  }
  navigator.serviceWorker.getRegistration().then(function (r) {
    if (!r) return;
    function waiting(w) { if (!w || !navigator.serviceWorker.controller) return; var s = $('upd'); s.classList.remove('hide'); $('updBtn').onclick = function () { w.postMessage('skip'); }; }
    waiting(r.waiting);
    r.addEventListener('updatefound', function () { var n = r.installing; if (n) n.addEventListener('statechange', function () { if (n.state === 'installed') waiting(n); }); });
  });
  var reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', function () { if (reloading || !saved) return; reloading = true; location.reload(); });
  if (window.caches) caches.open('sk-status').then(function (c) { return c.match('fail.json'); }).then(function (r) { return r && r.json(); }).then(function (f) {
    if (f && !saved) status('bad', 'Last time the saving stopped part way. Stay on Wi-Fi: it is trying again now.'); if (f && saved) $('saveTxt').innerHTML += ' <b>The last update try (' + when(f.at) + ') did not finish; your saved copy still works.</b>';
  }).catch(function () { });
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
  ask(); showNet();
})();
