/* hub.js: the home page. The emergency tiles and panel live in emergency-now.js; saving lives in site.js. */
(function () {
  'use strict';
  function $(i) { return document.getElementById(i); }
  var isNZ = !!(window.SKC && SKC.code === 'nz'), emNum = isNZ ? '111' : '000', poiNum = isNZ ? '0800 764 766' : '13 11 26';

  /* ---------- country ---------- */
  if (window.SKC) $('country').innerHTML = SKC.seg();
  $('callEm').href = 'tel:' + emNum; $('callEm').querySelector('span').textContent = 'Call ' + emNum;
  if (isNZ) {
    $('footNum').textContent = 'Set for New Zealand. In an emergency call 111. Poisons: 0800 764 766. The guides were written in Australia; the New Zealand guide says what is different.';
    document.querySelector('.callrow button span').textContent = 'Poisons, location, more';
    $('q').placeholder = 'Earthquake, boil water, solar';
    $('startA').insertAdjacentHTML('afterend', '<a class="row" href="app1/index.html#/b/nz"><i class="ski" data-i="pin"></i><span><b>New Zealand guide</b><small>Who to call, earthquake, tsunami, rivers</small></span><i class="ski go" data-i="arrow"></i></a>');
  }

  /* ---------- the first tiles open straight into the panel ---------- */
  if (window.SKEmergencyNow) $('nowTiles').innerHTML = SKEmergencyNow.tiles().map(function (t) {
    var inner = SKEmergencyNow.icon(t[2]) + '<b>' + t[1] + '</b>';
    return t[3] ? '<a class="en-tile" href="' + t[0] + '">' + inner + '</a>' : '<button type="button" class="en-tile' + (t[0] === 'cpr' ? ' top' : '') + '" data-emergency-now="1" data-en-open-card="' + t[0] + '">' + inner + '</button>'; }).join('');

  /* ---------- search: emergency cards show while you type ---------- */
  $('q').addEventListener('input', function () { $('qhits').innerHTML = window.SKFind ? SKFind.html(SKFind.hits(this.value)) : ''; });
  $('sf').addEventListener('submit', function (e) { e.preventDefault(); var v = $('q').value.trim(); if (v) location.href = 'search.html?q=' + encodeURIComponent(v); else $('q').focus(); });

  /* ---------- screen colours: also used by the books, once you pick one ---------- */
  function theme(t, picked) {
    if (t !== 'day' && t !== 'red') t = 'dark';
    document.documentElement.setAttribute('data-sk-theme', t);
    if (picked) try { localStorage.setItem('sk.hub.theme', t); localStorage.setItem('skp.look', JSON.stringify({ dark: 'nteal', day: 'happy', red: 'nred' }[t])); } catch (e) { }
    document.querySelectorAll('[data-theme]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-theme') === t)); });
    document.querySelector('meta[name="theme-color"]').setAttribute('content', t === 'day' ? '#1F4332' : t === 'red' ? '#180404' : '#0B1215');
  }
  var saved = 'dark'; try { saved = localStorage.getItem('sk.hub.theme') || 'dark'; } catch (e) { }
  theme(saved);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button[data-theme]'); if (b) theme(b.getAttribute('data-theme'), true);
    if (e.target.closest && e.target.closest('a[href="#calcs"]')) $('calcsAcc').open = true;
  });
  if (location.hash === '#calcs') $('calcsAcc').open = true;

  /* ---------- the two lists: staying home, on foot ---------- */
  var MODES = {
    home: {
      banner: 'Home is already your best shelter, water store and tool shed. Get the amounts right first, keep the toilet and hands clean, and keep supply trips short and safe.',
      items: [
        { id: 'h-water', title: 'Water stored', qty: '10× 20 L or full tank', desc: 'Store at least 3–5 L per person per day for drinking plus washing water. Keep a metal pot to boil and plain unscented household bleach for treatment.', links: [['Make water safe', 'app2/index.html#/r/water/treat'], ['Water checker', 'app2/tools.html#f-water']] },
        { id: 'h-food', title: 'Food that needs no fridge', qty: '10+ cans & 10 kg staples', desc: 'Tinned protein/beans, rice, oats, pasta, salt, cooking oil, a manual tin opener, and camp stove fuel so meals keep going when freezers thaw.', links: [['Food & water planner', 'app2/tools.html#c-food'], ['Power-out food safety', 'app2/index.html#/r/keep/powercut']] },
        { id: 'h-power', title: 'Torches, power and a radio', qty: '10+ spare batteries / cells', desc: 'LED headlamps, charged power banks, folding solar panel if owned, plus an AM/FM or UHF radio for official alerts when phone towers go down.', links: [['Power out at home', 'app3/index.html#/r/power/outage'], ['UHF emergency channels', 'app3/index.html#/r/power/uhf']] },
        { id: 'h-san', title: 'Toilet and hand washing with no taps', qty: '10+ heavy bin liners', desc: 'Twin-bucket emergency toilet setup, sturdy bin liners, soap/hand wash, toilet paper, and bleach dilution to stop gastro outbreaks.', links: [['Gastro & hydration', 'app2/index.html#/r/medicine/gastro'], ['First 72 hours', 'app1/index.html#/b/sk72']] },
        { id: 'h-med', title: 'First aid and medicines', qty: '10+ dressings & bandages', desc: 'Heavy roller bandages, sterile dressings, oral rehydration salts, 30 days of prescription medicine, and printed ' + emNum + ' / Poisons ' + poiNum + ' sheet.', links: [['Printable emergency pack', 'app1/emergency_pack.html'], ['Severe bleeding card', 'app1/index.html#/r/cards/bleed']] },
        { id: 'h-runs', title: 'Fuel, cash and a family plan', qty: 'Small cash + paper map', desc: 'Keep vehicle above half tank, small-note cash, tool kit, paper map of nearby water/shops, and clear check-in rules with neighbours or group.', links: [['Group first 72 hours', 'app4/index.html#/r/startgroup/first72'], ['Ration calculator', 'app4/index.html#/r/records/rations']] }
      ],
      guides: [
        { t: 'Fridge & Freezer Clock', p: 'Check what stays safe during a blackout before eating or throwing out food.', href: 'app2/tools.html#f-food', cta: 'Open food checker' },
        { t: 'Safe Water Treatment', p: 'Boiling and bleach steps for tank or creek water.', href: 'app2/index.html#/r/water/treat', cta: 'Open water guide' },
        { t: 'Household and neighbour plan', p: 'Stores, strangers at the gate, and how to make decisions calmly.', href: 'app4/index.html#/r/quick/stranger', cta: 'Open group guide' }
      ]
    },
    foot: {
      banner: 'Stay near reliable water, roads, rail lines, rivers and towns. Never set off into the bush for days with nowhere to restock.',
      items: [
        { id: 'f-water', title: 'Water, and a way to clean more', qty: '2× 1 L + metal cup', desc: 'Carry 2 L minimum (more in AU summer heat), a single-wall metal billy/cup to boil, and a filter or purification method to refill along creeks and town taps.', links: [['Make water safe', 'app2/index.html#/r/water/treat'], ['Is this water safe?', 'app2/tools.html#f-water']] },
        { id: 'f-corridor', title: 'A map with water, roads and towns', qty: 'Offline + paper map', desc: 'Plan each day along known roads, tracks and rivers, with a water refill every day and towns where you can get help.', links: [['Offline map', 'app1/hunt.html#/map'], ['Stay or walk decision', 'app3/tools.html#f-stay']] },
        { id: 'f-shelter', title: 'Shelter and a warm layer', qty: 'Whole pack under 12–15 kg', desc: 'Compact tarp + cordage, dry warm mid-layer, rain shell, and emergency foil bivvy — cold rain and wind kill faster than hunger.', links: [['First 72 hours shelter', 'app1/index.html#/b/sk72'], ['Lost card', 'app1/index.html#/r/cards/lost']] },
        { id: 'f-comms', title: 'Light, compass and signals', qty: 'Headlamp + whistle + SOS', desc: 'Headlamp with spare cells, loud whistle, phone power bank on Airplane Mode, offline compass/SOS tool, and UHF handheld if carried.', links: [['Compass & SOS tool', 'app1/survive.html#/tools'], ['UHF channels', 'app3/index.html#/r/power/uhf']] },
        { id: 'f-food', title: 'Food you can eat cold', qty: '2–3 days dense food', desc: 'Nuts, oats, wraps, tinned fish, and electrolyte sachets — keep pack weight low so you can keep moving between towns.', links: [['Food & water store guide', 'app2/tools.html#c-food'], ['Preparedness check', 'app1/survive.html#/ready']] },
        { id: 'f-med', title: 'Small first aid kit', qty: '2× elastic roller bandages', desc: 'Heavy elastic bandages for pressure immobilisation/sprains, blister tape, wound dressings, ID/cash in zip bag; call ' + emNum + ' (Poisons ' + poiNum + ') as soon as signal returns.', links: [[isNZ ? 'Earthquake card' : 'Snakebite card', isNZ ? 'app1/index.html#/r/nz/quake' : 'app1/index.html#/r/cards/snake'], ['Flood water crossing', 'app3/tools.html#f-cross']] }
      ],
      guides: [
        { t: 'Stay With Vehicle or Walk?', p: 'Run the offline decision check before leaving a broken-down vehicle or shelter.', href: 'app3/tools.html#f-stay', cta: 'Open stay-or-walk check' },
        { t: 'Never Cross Flooded Roads', p: 'Moving water can carry a car or 4WD away. Check, and turn around early.', href: 'app3/tools.html#f-cross', cta: 'Open water-crossing check' },
        { t: 'Offline map', p: 'Works with no signal once saved.', href: 'app1/hunt.html#/map', cta: 'Open offline map' }
      ]
    }
  };
  function getTicks() { try { return JSON.parse(localStorage.getItem('sk.hub.ticks.v1') || '{}') || {}; } catch (e) { return {}; } }
  function saveTicks(t) { try { localStorage.setItem('sk.hub.ticks.v1', JSON.stringify(t)); } catch (e) { } }
  function count(k) { var t = getTicks(); return MODES[k].items.filter(function (it) { return t[it.id]; }).length + ' of ' + MODES[k].items.length + ' ready'; }
  $('modeBody').innerHTML = [['home', 'Staying home', 'What to have', 'home'], ['foot', 'On foot', 'What to carry', 'compass']].map(function (x) {
    var m = MODES[x[0]], ticks = getTicks();
    return '<details class="fold" id="mode-' + x[0] + '"><summary><i class="ski" data-i="' + x[3] + '"></i><span><b>' + x[1] + '</b><small>' + x[2] + ' · <span data-count="' + x[0] + '">' + count(x[0]) + '</span></small></span></summary><div class="fold-b"><p>' + m.banner + '</p>' +
      m.items.map(function (it) {
        return '<div class="mchk"><label class="tick"><input type="checkbox" data-mchk="' + it.id + '"' + (ticks[it.id] ? ' checked' : '') + ' aria-label="Ready: ' + it.title.replace(/&/g, '&amp;') + '"></label><details><summary><b>' + it.title + '</b><small>' + it.qty + '</small></summary><p>' + it.desc + '</p><p class="links">' +
          it.links.map(function (l) { return '<a class="en-btn" href="' + l[1] + '">' + l[0] + '</a>'; }).join('') + '</p></details></div>'; }).join('') +
      '<h3>Guides for this</h3><p class="links">' + m.guides.map(function (g) { return '<a class="en-btn" href="' + g.href + '">' + g.t + '</a>'; }).join('') + '</p></div></details>'; }).join('');
  document.addEventListener('change', function (e) {
    var id = e.target.getAttribute && e.target.getAttribute('data-mchk'); if (!id) return;
    var t = getTicks(); if (e.target.checked) t[id] = 1; else delete t[id]; saveTicks(t);
    document.querySelectorAll('[data-count]').forEach(function (c) { c.textContent = count(c.getAttribute('data-count')); });
  });

  /* ---------- signal, and what is saved on this phone: only ever what is true ---------- */
  function net() { var on = navigator.onLine; $('net').classList.toggle('off', !on); $('netTxt').textContent = on ? 'Online' : 'No signal'; show(); }
  function when(iso) { try { return new Date(iso).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } }
  function show() {
    var S = window.SK_SITE && SK_SITE.save; if (!S) return;
    var pc = S.total ? Math.floor(S.have / S.total * 100) : 0, on = navigator.onLine, t, p = '', cls = '';
    if (S.state === 'full') { t = 'Saved on this phone. Works with no signal.'; cls = 'ok'; }
    else if (S.state === 'no') { t = 'This browser cannot save the site.'; p = 'Open it in Chrome on Android or Safari on iPhone to keep it for when there is no signal.'; cls = 'bad'; }
    else if (S.state === 'ask') { t = 'Emergency cards saved.'; p = 'The five books are not saved yet. You look to be on mobile data, so nothing big has been downloaded. Save them now, or open this page again on Wi-Fi.'; }
    else if (S.state === 'fill') { t = 'Emergency cards saved. Saving the books: ' + pc + '%'; p = 'You can keep using the site.'; }
    else if (S.state === 'pause') { t = 'Emergency cards saved. Books ' + pc + '% saved.'; p = on ? 'Saving stopped part way. It will try again by itself.' : 'The rest will save when you are back online.'; }
    else t = on ? 'Saving the emergency cards…' : 'Not saved on this phone yet.';
    $('save').className = 'save ' + cls; $('saveT').textContent = t;
    $('saveP').textContent = p; $('saveP').hidden = !p;
    $('barBox').hidden = !(S.state === 'fill' || S.state === 'pause'); $('bar').style.width = pc + '%';
    $('saveBtn').hidden = S.state !== 'ask'; $('saveBtn').textContent = 'Save it all (' + S.mb + ' MB)';
    if (S.meta) $('ver').textContent = 'Version ' + S.meta.version + ', saved ' + when(S.meta.saved) + '.';
  }
  addEventListener('sk:save', show); addEventListener('online', net); addEventListener('offline', net);
  $('saveBtn').addEventListener('click', function () { SK_SITE.fill(); });
  net();
  var prompt = null;
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); prompt = e; $('inst').hidden = false; });
  $('inst').addEventListener('click', function () { if (prompt) { prompt.prompt(); prompt = null; $('inst').hidden = true; } });
})();
