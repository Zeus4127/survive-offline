/* offline-calcs.js: four calculators on the home page. Metric, no network.
   1. Bleach for drinking water  2. Wind chill  3. Food and water  4. Battery and solar
   A blank or impossible number gets a question, never a guess. Worked examples: tests/calcs.test.js */
(function (W) {
  'use strict';
  function r1(n) { return Math.round(n * 10) / 10; }
  function big(n) { return Math.abs(n) >= 100 ? Math.round(n).toLocaleString('en-AU') : String(r1(n)); }
  function num(v) { v = String(v == null ? '' : v).trim(); return v === '' ? NaN : +v; }

  /* ---------- the sums ---------- */
  /* Bleach. NSW Health: 4 to 5% bleach, 2 drops a litre for clear water, 4 for cloudy. Get Ready NZ: 2% bleach, 5 drops a litre (5 mg/L). Stronger products aim for 4 mg/L.
     Never above 5 mg/L in clear water (NHMRC) or 10 in cloudy. One drop = 0.05 mL. mg/L = drops x 0.05 x % x 10 / litres */
  function mgL(drops, S, L) { return drops * 0.05 * S * 10 / L; }
  function pick(L, S, C) {
    var exact = (S === 2 ? 5 * C : (S >= 4 && S <= 5 ? 2 * C : 8 / S * C)) * L, best = null;
    [Math.floor(exact + 1e-9), Math.ceil(exact - 1e-9)].forEach(function (d) { var c = mgL(d, S, L); if (!best && d >= 1 && c >= 3.75 * C - 1e-9 && c <= 5 * C + 1e-9) best = { drops: d, ml: Math.round(d * 5) / 100, mgL: r1(c) }; });
    return best;
  }
  function bleach(L, S, C) {
    if (!(L > 0) || L > 100000) return { ask: 'How much water? Type the litres.' };
    var p = pick(L, S, C); if (p) return p;
    for (var v = 0.5; v < 60; v += 0.5) if (v > L && (p = pick(v, S, C))) return { small: v, drops: p.drops, mgL: p.mgL };
    return { ask: 'Try a different amount of water.' };
  }
  /* Wind chill: the Environment Canada and US weather service formula, for 10 °C or colder with wind of 4.8 km/h or more */
  function wind(T, V) {
    if (!(T >= -60 && T <= 60)) return { ask: 'What is the air temperature?' };
    if (!(V >= 0 && V <= 300)) return { ask: 'How strong is the wind? Type 0 if it is still.' };
    var on = T <= 10 && V >= 4.8, k = Math.pow(V, 0.16);
    return { chill: on, feels: on ? 13.12 + 0.6215 * T - 11.37 * k + 0.3965 * T * k : T };
  }
  /* Food for home: rice or oats, beans and oil in the usual long-store mix (11.3 kg, 2.3 kg and 0.8 L a month), scaled up until it meets the energy needed */
  var MIX = { grain: 11.3, beans: 2.3, oil: 0.8 }, MIXKCAL = 11.3 * 3500 + 2.3 * 3300 + 0.8 * 8100;
  function rations(mode, adults, kids, days, cond) {
    if (!(adults >= 1 && adults <= 1000) || adults % 1) return { ask: 'How many adults?' };
    if (!(kids >= 0 && kids <= 1000) || kids % 1) return { ask: 'How many children? Type 0 for none.' };
    if (!(days >= 1 && days <= 3650)) return { ask: 'How many days?' };
    var i = { mild: 0, warm: 1, hot: 2 }[cond], eq = adults + kids * 0.6, people = adults + kids;
    if (mode === 'home') { var kc = eq * [2200, 2400, 2700][i], f = kc * days / MIXKCAL, w = people * days * [10, 12, 15][i];
      return { water: w, drums: Math.ceil(w / 20), kcal: Math.round(kc), grain: r1(MIX.grain * f), beans: r1(MIX.beans * f), oil: r1(MIX.oil * f) }; }
    var c = people * days * [3, 5, 7][i], food = 0.75 * eq * days, wa = r1(c / adults), fa = r1(food / adults);
    return { water: c, waterEach: wa, foodEach: fa, each: r1(c / adults + food / adults), kcal: Math.round(eq * [2600, 2800, 3100][i]) };
  }
  /* Battery: 10% lost in cables and inverter. Solar: panels give about 75% of their label */
  function solar(ah, volts, dod, load, panel, sun) {
    if (!(ah > 0 && ah <= 100000)) return { ask: 'How big is the battery, in Ah?' };
    if (!(load > 0 && load <= 1000000)) return { ask: 'How many watts are you running?' };
    if (!(panel >= 0 && panel <= 1000000)) return { ask: 'How many watts of solar? Type 0 for none.' };
    var wh = ah * volts * dod, need = load * 24, made = panel * sun * 0.75, total = Math.ceil(need / (sun * 0.75) / 10 - 1e-9) * 10;
    return { wh: wh, hours: wh / load * 0.9, made: made, need: need, total: total, extra: Math.max(0, total - panel) };
  }
  var api = { bleach: bleach, wind: wind, rations: rations, solar: solar };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  W.SKCalc = api;

  /* ---------- the page ---------- */
  var host = document.getElementById('calcsGrid'); if (!host) return;
  function $(i) { return document.getElementById(i); }
  var isNZ = !!(W.SKC && W.SKC.code === 'nz'), em = isNZ ? '111' : '000';
  function f(id, label, val, step, extra) { return '<label' + (extra || '') + '>' + label + '<input type="number" inputmode="decimal" id="' + id + '" step="' + (step || 'any') + '" value="' + val + '"></label>'; }
  function sel(id, label, opts, on, extra) { return '<label' + (extra || '') + '>' + label + '<select id="' + id + '">' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === on ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>'; }
  function box(cls, html) { return '<div class="calc-res ' + cls + '">' + html + '</div>'; }
  function v(id) { return num($(id).value); }
  function drops(n) { return n + (n === 1 ? ' drop' : ' drops'); }
  function time(h) { var m = Math.round(h * 60); if (m >= 2880) return big(m / 1440) + ' days'; return (m >= 60 ? Math.floor(m / 60) + ' h ' : '') + m % 60 + ' min'; }
  function bad(ids) { ids.forEach(function (i) { $(i).removeAttribute('aria-invalid'); }); return function (msg) { ids.some(function (i) { var x = v(i); if (!(x >= 0) && i !== 'cwTemp' || isNaN(x) || (x === 0 && /cbLitres|crAdults|crDays|csAh|csLoad/.test(i))) { $(i).setAttribute('aria-invalid', 'true'); return true; } return false; }); return box('warn', '<b>' + msg + '</b>'); }; }

  host.innerHTML =
    '<section class="calc-card"><h3>Bleach for drinking water</h3><p class="calc-sub">Boiling for 1 minute is best. If you cannot boil, use plain unscented bleach with nothing added.' + (isNZ ? ' Do not use Janola (it contains detergent).' : '') + '</p><div class="calc-form">' +
    f('cbLitres', 'Water, in litres', 10) + sel('cbStrength', 'Bleach strength', [[2, '2% (NZ household bleach)'], [4, '4% (most AU)'], [5, '5%'], [6, '6%'], [8.25, '8.25% (concentrated)'], [12.5, '12.5% pool chlorine']], isNZ ? 2 : 4) +
    sel('cbClarity', 'Water looks', [[1, 'Clear'], [2, 'Cloudy']], 1) + sel('cbTemp', 'Water temperature', [[30, '25 °C or more'], [60, '15 to 24 °C'], [120, '5 to 14 °C']], 30) +
    '</div><div id="cbOut" role="status"></div><div class="calc-timer"><b id="cbClock"></b><button type="button" class="en-btn" id="cbStart">Start timer</button></div><p class="calc-note" id="cbNote"></p></section>' +

    '<section class="calc-card"><h3>Wind chill</h3><p class="calc-sub">Wet and windy can kill well above freezing.</p><div class="calc-form">' +
    f('cwTemp', 'Air temperature, °C', 6) + f('cwWind', 'Wind, km/h', 35) + sel('cwWet', 'Clothes are', [['dry', 'Dry and windproof'], ['damp', 'Damp'], ['soaked', 'Soaked']], 'damp', ' class="span2"') +
    '</div><div id="cwOut" role="status"></div><button type="button" class="en-btn wide" data-emergency-now="1" data-en-open-card="lost">Someone is too cold</button></section>' +

    '<section class="calc-card"><h3>Food and water</h3><div class="seg" role="group" aria-label="Where you are"><button type="button" data-cr-mode="home" aria-pressed="true">Staying home</button><button type="button" data-cr-mode="foot" aria-pressed="false">On foot</button></div><div class="calc-form">' +
    f('crAdults', 'Adults (12 and over)', 2, 1) + f('crKids', 'Children', 0, 1) + '<label><span id="crDaysLbl">Days at home</span><input type="number" inputmode="numeric" id="crDays" step="1" value="14"></label>' + sel('crCond', 'Weather and work', [['mild', 'Cool, easy'], ['warm', 'Warm, normal'], ['hot', 'Hot, hard work']], 'warm') +
    '</div><div id="crOut" role="status"></div></section>' +

    '<section class="calc-card"><h3>Battery and solar</h3><div class="calc-form">' +
    f('csAh', 'Battery, Ah', 100) + sel('csVolts', 'Volts', [[12, '12 V'], [24, '24 V'], [48, '48 V']], 12) + sel('csChem', 'Battery type', [[0.85, 'Lithium (LiFePO4)'], [0.5, 'Lead-acid or AGM']], 0.85) + f('csLoad', 'Running, watts', 45) +
    f('csPanel', 'Solar panels, watts', 200) + sel('csPsh', 'Sun', [[2.5, 'Southern winter'], [4, 'Average'], [5.5, 'Summer or north'], [6.5, 'Best summer']], 4) + '</div><div id="csOut" role="status"></div></section>';

  function on(ids, fn) { ids.forEach(function (i) { $(i).addEventListener('input', fn); }); fn(); }

  /* bleach, with a wait timer that runs on the clock, so it stays right with the screen off or the page closed */
  var end = 0, tick = null; try { end = +localStorage.getItem('sk.water.end') || 0; } catch (e) { }
  if (end && Date.now() - end > 6 * 3600e3) end = 0;
  function keep() { try { if (end) localStorage.setItem('sk.water.end', end); else localStorage.removeItem('sk.water.end'); } catch (e) { } }
  function clock(sec) { var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return (h ? h + ':' : '') + ('0' + m).slice(-2) + ':' + ('0' + s).slice(-2); }
  function beep() { try { var C = W.AudioContext || W.webkitAudioContext, c = new C(); [0, .3, .6].forEach(function (t) { var o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.value = .25; o.connect(g); g.connect(c.destination); o.start(c.currentTime + t); o.stop(c.currentTime + t + .18); }); } catch (e) { } }
  function showClock() {
    var left = end ? Math.max(0, Math.ceil((end - Date.now()) / 1000)) : +$('cbTemp').value * 60, over = end && !left;
    $('cbClock').textContent = over ? 'Wait is over' : clock(left); $('cbStart').textContent = end ? (over ? 'Clear' : 'Stop timer') : 'Start timer';
    $('cbNote').textContent = over ? 'It should smell faintly of chlorine. If it does not, add the same dose once more and wait 15 minutes.' : 'After waiting it should smell faintly of chlorine. Never drink water with fuel, chemicals or blue-green algae in it, even treated.';
    if (over && tick) { clearInterval(tick); tick = null; beep(); }
    if (end && left && !tick) tick = setInterval(showClock, 500);
  }
  function stop() { end = 0; keep(); clearInterval(tick); tick = null; }
  $('cbStart').addEventListener('click', function () { if (end) stop(); else { end = Date.now() + $('cbTemp').value * 60000; keep(); } showClock(); });
  document.addEventListener('visibilitychange', showClock);
  on(['cbLitres', 'cbStrength', 'cbClarity', 'cbTemp'], function () {
    var L = v('cbLitres'), S = +$('cbStrength').value, wait = { 30: '30 minutes', 60: '1 hour', 120: '2 hours' }[$('cbTemp').value], ask = bad(['cbLitres']), r = bleach(L, S, +$('cbClarity').value);
    $('cbOut').innerHTML = r.ask ? ask(r.ask) : r.small ? box('warn', '<b>Too little water to dose safely with ' + S + '%.</b> Treat ' + r.small + ' L at a time: <b class="big">' + drops(r.drops) + '</b> Mix, then wait ' + wait + '.')
      : box('ok', 'Add <b class="big">' + (r.ml >= 2 ? r.ml + ' mL' : drops(r.drops)) + '</b> ' + (r.ml >= 2 ? '(' + drops(r.drops) + ') ' : '') + 'to ' + big(L) + ' L. Mix, then wait <b>' + wait + '</b>. Strength: ' + r.mgL + ' mg/L.');
    showClock();
  });

  on(['cwTemp', 'cwWind', 'cwWet'], function () {
    var T = v('cwTemp'), V = v('cwWind'), wet = $('cwWet').value, ask = bad(['cwTemp', 'cwWind']), r = wind(T, V); if (r.ask) { $('cwOut').innerHTML = ask(r.ask); return; }
    var e = r.feels - (wet === 'soaked' ? 10 : wet === 'damp' ? 4 : 0), lv;
    if (e <= -10 || (wet === 'soaked' && r.feels <= 4)) lv = ['danger', 'Severe danger of hypothermia', 'Stop now. Get out of the wind and rain, take off wet clothes, get off the bare ground and warm the core. Call ' + em + ' if they are slurring, clumsy or confused.'];
    else if (e <= 0 || (wet === 'soaked' && r.feels <= 12)) lv = ['warn', 'High risk of hypothermia', 'Shelter early, change into dry wool or synthetic layers, eat, and drink something warm if fully alert.'];
    else if (e <= 10) lv = ['warn', 'Some risk', 'Put on a windproof shell before you get cold or wet. Shivering is an early warning.'];
    else lv = ['ok', 'Low risk while dry', 'Carry a windproof shell and a warm layer in the mountains or on the coast.'];
    $('cwOut').innerHTML = box(lv[0], (r.chill ? 'Feels like <b class="big">' + r1(r.feels) + ' °C</b>' : 'Air is <b class="big">' + r1(T) + ' °C</b>') + '<b>' + lv[1] + '.</b> ' + lv[2]);
  });

  var mode = 'home';
  function food() {
    var ask = bad(['crAdults', 'crKids', 'crDays']), r = rations(mode, v('crAdults'), v('crKids'), v('crDays'), $('crCond').value), d = $('crDays').value;
    $('crDaysLbl').textContent = mode === 'home' ? 'Days at home' : 'Days to next refill';
    document.querySelectorAll('[data-cr-mode]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-cr-mode') === mode)); });
    $('crOut').innerHTML = r.ask ? ask(r.ask) : mode === 'home'
      ? box('ok', '<b class="big">' + big(r.water) + ' L of water</b>' + r.drums + ' drums of 20 L, for drinking, cooking and basic washing.') + box('ok', '<b class="big">' + big(r.kcal) + ' kcal a day</b>About ' + r.grain + ' kg of rice, oats or pasta, ' + r.beans + ' kg of dried beans or lentils, and ' + r.oil + ' L of oil for the ' + d + ' days. Add salt and a tin opener.')
      : box(r.each > 12 ? 'warn' : 'ok', '<b class="big">' + r.each + ' kg each</b>For each adult to carry: ' + r.waterEach + ' L of water and ' + r.foodEach + ' kg of dry food (' + big(r.kcal) + ' kcal a day for everyone). ' + (r.each > 12 ? '<b>Too heavy to walk far.</b> Plan water refills every day. Carry 2 to 3 L, a metal cup to boil in, and a filter or bleach.' : 'Carry a metal cup to boil in, and a filter or bleach, so you can refill.'));
  }
  document.querySelectorAll('[data-cr-mode]').forEach(function (b) { b.addEventListener('click', function () { mode = b.getAttribute('data-cr-mode'); $('crDays').value = mode === 'home' ? 14 : 3; food(); }); });
  on(['crAdults', 'crKids', 'crDays', 'crCond'], food);

  on(['csAh', 'csVolts', 'csChem', 'csLoad', 'csPanel', 'csPsh'], function () {
    var P = v('csPanel'), ask = bad(['csAh', 'csLoad', 'csPanel']), r = solar(v('csAh'), +$('csVolts').value, +$('csChem').value, v('csLoad'), P, +$('csPsh').value);
    $('csOut').innerHTML = r.ask ? ask(r.ask) : box('ok', 'With no sun it runs for <b class="big">' + time(r.hours) + '</b>' + big(r.wh) + ' Wh you can use.') +
      box(P > 0 && r.made >= r.need ? 'ok' : 'warn', 'Running all day and night uses ' + big(r.need) + ' Wh. ' + (P > 0 ? 'The panels make about ' + big(r.made) + ' Wh. ' : 'No solar. ') +
        (r.made >= r.need ? '<b>The panels keep up.</b>' : '<b>To keep up you need about ' + big(r.total) + ' W of panels in total' + (P > 0 ? ' (' + big(r.extra) + ' W more)' : '') + '</b>, or run less.'));
  });
})(typeof window !== 'undefined' ? window : this);
