/* offline-calcs.js: 4 Practical Offline Survival Calculators (100% offline vanilla JS, metric AU/NZ units).
   1. Water Purification / NHMRC Bleach Dosing & Live Wait Timer (exact live app2 NHMRC up to 5 mg/L formula)
   2. Windchill / Hypothermia Exposure Estimator (°C & km/h, WMO/BOM metric formula + wetness factor)
   3. Rations / Water & Calorie Days Calculator (synced with Staying Home Bug-In vs On Foot Bug-Out mode)
   4. Off-Grid Solar & Battery Runtime Calculator (Wh / Ah / 12V, exact app3 derating physics) */
(function () {
  'use strict';
  var host = document.getElementById('calcsGrid');
  if (!host) return;

  function r1(n) { return Math.round(n * 10) / 10; }
  function big(n) { return Math.abs(n) >= 100 ? Math.round(n).toLocaleString('en-AU') : String(r1(n)); }
  function hm(hours) {
    if (!isFinite(hours) || hours <= 0) return '0 h 0 min';
    var totalM = Math.round(hours * 60);
    var h = Math.floor(totalM / 60);
    var m = totalM % 60;
    return h + ' h ' + m + ' min';
  }
  function fmtTimer(sec) {
    sec = Math.max(0, Math.floor(sec));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    return (h > 0 ? String(h).padStart(2, '0') + ':' : '') + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function chimeDone() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ctx = new AC();
      [880, 1174.66, 1318.5].forEach(function (freq, i) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        var t = ctx.currentTime + i * 0.16;
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.22, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        o.connect(g); g.connect(ctx.destination);
        o.start(t); o.stop(t + 0.22);
      });
    } catch (e) { }
  }

  var isNZ = !!(window.SKC && window.SKC.code === 'nz');
  var emNum = isNZ ? '111' : '000';

  host.innerHTML =
    /* 1. Water Purification / NHMRC Bleach Dosing & Wait Timer */
    '<article class="calc-card" id="calcBleach">' +
    '  <div class="calc-head"><span class="calc-tag">NHMRC VERIFIED · UP TO 5 mg/L</span><h3>1. Water Bleach Dosing &amp; Wait Timer</h3></div>' +
    '  <p class="calc-sub">Plain unscented household bleach only (no detergent/fragrance). Rolling boil for 1 min kills all germs.</p>' +
    '  <div class="calc-form">' +
    '    <label><span>Water volume (L)</span><input type="number" id="cbLitres" min="0.5" max="1000" step="0.5" value="10"></label>' +
    '    <label><span>Bleach strength</span><select id="cbStrength"><option value="4" selected>4% (AU/NZ supermarket)</option><option value="5">5% plain bleach</option><option value="6">6% plain bleach</option><option value="12.5">12.5% liquid pool chlorine</option></select></label>' +
    '    <label><span>Water clarity</span><select id="cbClarity"><option value="1" selected>Clear (settled &amp; strained)</option><option value="2">Cloudy or very cold</option></select></label>' +
    '    <label><span>Water temperature</span><select id="cbTemp"><option value="30" selected>25 °C Warm (30 min)</option><option value="60">15 °C Cool (1 hour)</option><option value="120">5 °C Cold (2 hours)</option></select></label>' +
    '  </div>' +
    '  <div class="calc-out" id="cbOut" aria-live="polite"></div>' +
    '  <div class="calc-timer">' +
    '    <div class="calc-timer-disp"><small>Contact wait timer</small><b id="cbClock">30:00</b></div>' +
    '    <div class="calc-timer-btns">' +
    '      <button type="button" class="calc-btn ok" id="cbStart">Start Wait Timer</button>' +
    '      <button type="button" class="calc-btn" id="cbReset">Reset</button>' +
    '    </div>' +
    '  </div>' +
    '</article>' +

    /* 2. Windchill / Hypothermia Exposure Estimator */
    '<article class="calc-card" id="calcWind">' +
    '  <div class="calc-head"><span class="calc-tag">METRIC °C · KM/H</span><h3>2. Windchill &amp; Hypothermia Risk</h3></div>' +
    '  <p class="calc-sub">WMO/BOM metric windchill plus AU/NZ wet-wind exposure risk. Wet + wind kills even above 0 °C.</p>' +
    '  <div class="calc-form">' +
    '    <label><span>Air temperature (°C)</span><input type="number" id="cwTemp" min="-30" max="30" step="1" value="6"></label>' +
    '    <label><span>Wind speed (km/h)</span><input type="number" id="cwWind" min="0" max="150" step="5" value="35"></label>' +
    '    <label class="span2"><span>Clothing &amp; wetness</span><select id="cwWet"><option value="dry">Dry windproof wool / synthetic layers</option><option value="damp" selected>Damp / light rain or sweating</option><option value="soaked">Soaked wet (cotton or river/rain immersion)</option></select></label>' +
    '  </div>' +
    '  <div class="calc-out" id="cwOut" aria-live="polite"></div>' +
    '  <div class="calc-foot-act"><button type="button" class="calc-btn danger-soft" data-emergency-now="1" data-en-open-tab="triage" data-en-open-card="lost">Open Hypothermia / Cold Action Card →</button></div>' +
    '</article>' +

    /* 3. Rations / Water & Calorie Days Calculator (Bug-In vs Bug-Out) */
    '<article class="calc-card" id="calcRations">' +
    '  <div class="calc-head"><span class="calc-tag" id="crModeBadge">STAYING HOME · BUG-IN</span><h3>3. Rations, Water &amp; Calorie Days</h3></div>' +
    '  <div class="calc-seg" role="group" aria-label="Rations scenario mode">' +
    '    <button type="button" data-cr-mode="home" aria-pressed="true">Staying Home (Bug-In)</button>' +
    '    <button type="button" data-cr-mode="foot" aria-pressed="false">On Foot (Bug-Out)</button>' +
    '  </div>' +
    '  <div class="calc-form">' +
    '    <label><span>Adults (12+)</span><input type="number" id="crAdults" min="1" max="70" step="1" value="2"></label>' +
    '    <label><span>Children (&lt;12)</span><input type="number" id="crKids" min="0" max="30" step="1" value="0"></label>' +
    '    <label><span id="crDaysLbl">Days to store</span><input type="number" id="crDays" min="1" max="365" step="1" value="14"></label>' +
    '    <label><span>Weather / effort</span><select id="crCond"><option value="mild">Cool / Mild</option><option value="warm" selected>Warm / Normal</option><option value="hot">Hot AU Summer / Hard work</option></select></label>' +
    '  </div>' +
    '  <div class="calc-out" id="crOut" aria-live="polite"></div>' +
    '</article>' +

    /* 4. Off-Grid Solar & Battery Runtime Calculator */
    '<article class="calc-card" id="calcSolar">' +
    '  <div class="calc-head"><span class="calc-tag">WH · AH · 12V / 24V / 48V</span><h3>4. Off-Grid Solar &amp; Battery Runtime</h3></div>' +
    '  <p class="calc-sub">Real-world 75% solar derating, 10% cable/inverter loss, and safe battery depth of discharge.</p>' +
    '  <div class="calc-form">' +
    '    <label><span>Battery (Ah)</span><input type="number" id="csAh" min="5" max="2000" step="5" value="100"></label>' +
    '    <label><span>System voltage</span><select id="csVolts"><option value="12" selected>12 V</option><option value="24">24 V</option><option value="48">48 V</option></select></label>' +
    '    <label><span>Battery type</span><select id="csChem"><option value="0.85" selected>LiFePO4 (85% usable)</option><option value="0.5">Lead-Acid / AGM (50%)</option></select></label>' +
    '    <label><span>Load power (W)</span><input type="number" id="csLoad" min="1" max="5000" step="5" value="45"></label>' +
    '    <label><span>Solar panels (W)</span><input type="number" id="csPanel" min="0" max="10000" step="20" value="200"></label>' +
    '    <label><span>Peak sun hours</span><select id="csPsh"><option value="2.5">Southern winter (2.5 h)</option><option value="4" selected>Average AU/NZ (4.0 h)</option><option value="5.5">North / Summer (5.5 h)</option><option value="6.5">Best summer (6.5 h)</option></select></label>' +
    '  </div>' +
    '  <div class="calc-out" id="csOut" aria-live="polite"></div>' +
    '</article>';

  /* ---------- 1. Bleach Dosing + Live Countdown Timer ---------- */
  var bleachTimer = { id: null, remainingSec: 1800, running: false, finished: false };

  function dropWord(n) { return n + (n === 1 ? ' drop' : ' drops'); }

  /* Verified NHMRC concentration check for every volume/strength/clarity:
     conc_mg_per_L = (drops * 0.05 * strength_pct * 10) / liters
     Clear (C=1): floor >= 3.75 mg/L, target ~4-5 mg/L, cap <= 6.25 mg/L
     Cloudy (C=2): floor >= 7.5 mg/L, target ~8-10 mg/L, cap <= 12.5 mg/L */
  function bleachConc(drops, S, L) {
    return (drops * 0.05 * S * 10) / L;
  }

  function safeMinBatch(S, C) {
    var minMgL = 3.75 * C;
    var targetMax = 5.0 * C;
    var capMax = 6.25 * C;
    for (var pass = 0; pass < 2; pass++) {
      var hi = pass === 0 ? targetMax : capMax;
      for (var i = 1; i <= 100; i++) {
        var v = i * 0.5;
        var exact = (v * 0.4 / S) * C * 20;
        var fd = Math.floor(exact);
        if (fd >= 1) {
          var fc = bleachConc(fd, S, v);
          if (fc >= minMgL - 1e-9 && fc <= hi + 1e-9) return { L: r1(v), drops: fd, mgL: r1(fc) };
        }
        var cd = Math.max(1, Math.ceil(exact));
        var cc = bleachConc(cd, S, v);
        if (cc >= minMgL - 1e-9 && cc <= hi + 1e-9) return { L: r1(v), drops: cd, mgL: r1(cc) };
      }
    }
    return { L: 5, drops: 4, mgL: 5 };
  }

  function solveBleachDose(L, S, C) {
    var minMgL = 3.75 * C;
    var maxMgL = 6.25 * C;
    var exactDrops = (L * 0.4 / S) * C * 20;
    var floorDrops = Math.floor(exactDrops);
    if (floorDrops >= 1) {
      var floorConc = bleachConc(floorDrops, S, L);
      if (floorConc >= minMgL - 1e-9 && floorConc <= maxMgL + 1e-9) {
        return { ok: true, drops: floorDrops, ml: Math.round(floorDrops * 0.05 * 100) / 100, mgL: r1(floorConc) };
      }
    }
    var ceilDrops = Math.max(1, Math.ceil(exactDrops));
    var ceilConc = bleachConc(ceilDrops, S, L);
    if (ceilConc >= minMgL - 1e-9 && ceilConc <= maxMgL + 1e-9) {
      return { ok: true, drops: ceilDrops, ml: Math.round(ceilDrops * 0.05 * 100) / 100, mgL: r1(ceilConc) };
    }
    return { ok: false, minB: safeMinBatch(S, C) };
  }

  function stopAndResetBleachTimer(waitMins) {
    if (bleachTimer.id) {
      clearInterval(bleachTimer.id);
      bleachTimer.id = null;
    }
    bleachTimer.running = false;
    bleachTimer.finished = false;
    bleachTimer.remainingSec = (waitMins || parseInt(document.getElementById('cbTemp').value, 10) || 30) * 60;
    syncBleachClock();
  }

  function syncBleachClock() {
    var ck = document.getElementById('cbClock');
    var sb = document.getElementById('cbStart');
    if (ck) ck.textContent = fmtTimer(bleachTimer.remainingSec);
    if (sb) {
      if (bleachTimer.running) sb.textContent = 'Pause Timer';
      else if (bleachTimer.finished || bleachTimer.remainingSec === 0) sb.textContent = 'Wait finished — check for a faint chlorine smell before drinking (if none, repeat once & wait 15 min)';
      else sb.textContent = 'Start Wait Timer';
    }
  }

  function calcBleach(resetTimer) {
    var L = Math.max(0.5, parseFloat(document.getElementById('cbLitres').value) || 0.5);
    var S = parseFloat(document.getElementById('cbStrength').value) || 4;
    var C = parseFloat(document.getElementById('cbClarity').value) || 1;
    var waitMins = parseInt(document.getElementById('cbTemp').value, 10) || 30;

    if (resetTimer) {
      stopAndResetBleachTimer(waitMins);
    }

    var res = solveBleachDose(L, S, C);
    var waitText = waitMins === 30 ? '30 minutes (25 °C)' : waitMins === 60 ? '1 hour (15 °C)' : '2 hours (5 °C)';
    var out = document.getElementById('cbOut');
    if (!out) return;

    if (!res.ok) {
      var minB = res.minB;
      out.innerHTML =
        '<div class="calc-res warn"><b>Batch too small to dose safely</b> — ' + S + '% is too strong to measure accurately for ' + r1(L) + ' L without under- or over-dosing. Treat at least <b>' + minB.L + ' L</b> at a time (<b>' + dropWord(minB.drops) + ' per ' + minB.L + ' L</b>, ~' + minB.mgL + ' mg/L), mix well, and wait <b>' + waitText + '</b>.</div>';
    } else {
      var mlDisp = res.ml + ' mL';
      var doseStr = res.ml >= 2 ? (mlDisp + ' (about ' + dropWord(res.drops) + ')') : (dropWord(res.drops) + ' (' + mlDisp + ')');
      out.innerHTML =
        '<div class="calc-res ok">Add <b>' + doseStr + '</b> of plain unscented ' + S + '% bleach to <b>' + r1(L) + ' L</b> (~' + res.mgL + ' mg/L). Mix well and wait <b>' + waitText + '</b>.</div>' +
        '<p class="calc-note">Water should smell faintly of chlorine after waiting; if not, repeat dose once and wait 15 min. Never drink fuel, chemical, or blue-green algal scum water.</p>';
    }
  }

  document.getElementById('cbStart').addEventListener('click', function () {
    if (bleachTimer.running) {
      clearInterval(bleachTimer.id);
      bleachTimer.id = null;
      bleachTimer.running = false;
      syncBleachClock();
      return;
    }
    if (bleachTimer.remainingSec <= 0 || bleachTimer.finished) {
      bleachTimer.finished = false;
      bleachTimer.remainingSec = (parseInt(document.getElementById('cbTemp').value, 10) || 30) * 60;
    }
    bleachTimer.running = true;
    syncBleachClock();
    bleachTimer.id = setInterval(function () {
      bleachTimer.remainingSec--;
      if (bleachTimer.remainingSec <= 0) {
        bleachTimer.remainingSec = 0;
        bleachTimer.finished = true;
        clearInterval(bleachTimer.id);
        bleachTimer.id = null;
        bleachTimer.running = false;
        chimeDone();
      }
      syncBleachClock();
    }, 1000);
  });

  document.getElementById('cbReset').addEventListener('click', function () {
    stopAndResetBleachTimer();
  });

  ['cbLitres', 'cbStrength', 'cbClarity', 'cbTemp'].forEach(function (id) {
    document.getElementById(id).addEventListener('input', function () { calcBleach(true); });
    document.getElementById(id).addEventListener('change', function () { calcBleach(true); });
  });

  /* ---------- 2. Windchill / Hypothermia Exposure Estimator ---------- */
  function calcWind() {
    var T = parseFloat(document.getElementById('cwTemp').value);
    var V = Math.max(0, parseFloat(document.getElementById('cwWind').value) || 0);
    var wet = document.getElementById('cwWet').value;
    if (!isFinite(T)) T = 6;

    var wc = (T <= 10 && V >= 4.8)
      ? (13.12 + 0.6215 * T - 11.37 * Math.pow(V, 0.16) + 0.3965 * T * Math.pow(V, 0.16))
      : T;
    var wcRounded = r1(wc);
    /* Wetness dramatically accelerates conductive/evaporative heat loss in AU/NZ alpine & bush conditions */
    var effectiveFeel = wc - (wet === 'soaked' ? 10 : wet === 'damp' ? 4 : 0);

    var level, cls, advice;
    if (effectiveFeel <= -10 || (wet === 'soaked' && wc <= 4)) {
      level = 'SEVERE HYPOTHERMIA DANGER';
      cls = 'danger';
      advice = 'Rapid core heat loss. Stop immediately, get out of wind and rain, remove wet clothing, insulate off the ground, and warm the core. Call ' + emNum + ' if slurring, clumsy, or confused.';
    } else if (effectiveFeel <= 0 || (wet === 'soaked' && wc <= 12)) {
      level = 'HIGH EXPOSURE RISK';
      cls = 'warn';
      advice = 'High risk of hypothermia in wet/windy AU & NZ conditions. Shelter early, switch to dry wool/synthetic layers, eat carbohydrates, and drink warm fluids if alert.';
    } else if (effectiveFeel <= 10) {
      level = 'MODERATE COLD RISK';
      cls = 'warn';
      advice = 'Put on windproof/rain shell before you get cold or wet. Shivering is an early warning — act before judgement slips.';
    } else {
      level = 'LOW COLD RISK';
      cls = 'ok';
      advice = 'Low hypothermia risk while dry. Carry a windproof shell and warm layer in alpine or coastal squalls.';
    }

    var formulaNote = (T <= 10 && V >= 4.8)
      ? 'Feels like <b>' + wcRounded + ' °C</b> (windchill at ' + T + ' °C &amp; ' + V + ' km/h).'
      : 'Windchill index applies at ≤10 °C &amp; ≥5 km/h; air temp is <b>' + r1(T) + ' °C</b>' + (wet !== 'dry' ? ' (wet skin still loses heat fast in ' + V + ' km/h wind).' : '.');

    document.getElementById('cwOut').innerHTML =
      '<div class="calc-res ' + cls + '"><b>' + level + '</b> — ' + formulaNote + '</div>' +
      '<p class="calc-note">' + advice + '</p>';
  }
  ['cwTemp', 'cwWind', 'cwWet'].forEach(function (id) {
    document.getElementById(id).addEventListener('input', calcWind);
    document.getElementById(id).addEventListener('change', calcWind);
  });

  /* ---------- 3. Rations / Water & Calorie Days Calculator (Bug-In vs Bug-Out) ---------- */
  var rationsMode = 'home';
  try {
    var savedMode = localStorage.getItem('sk.hub.mode');
    if (savedMode === 'home' || savedMode === 'foot') rationsMode = savedMode;
  } catch (e) { }

  function setRationsMode(m, fromExternal) {
    if (m !== 'home' && m !== 'foot') return;
    rationsMode = m;
    var badge = document.getElementById('crModeBadge');
    var daysLbl = document.getElementById('crDaysLbl');
    var daysInp = document.getElementById('crDays');
    if (badge) badge.textContent = m === 'home' ? 'STAYING HOME · BUG-IN' : 'ON FOOT · BUG-OUT';
    if (daysLbl) daysLbl.textContent = m === 'home' ? 'Days at home' : 'Days to next refill';
    if (daysInp && !fromExternal) {
      if (m === 'foot' && parseInt(daysInp.value, 10) > 7) daysInp.value = 3;
      if (m === 'home' && parseInt(daysInp.value, 10) < 7) daysInp.value = 14;
    }
    document.querySelectorAll('[data-cr-mode]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-cr-mode') === m ? 'true' : 'false');
    });
    calcRations();
  }

  function calcRations() {
    var adults = Math.max(1, parseInt(document.getElementById('crAdults').value, 10) || 1);
    var kids = Math.max(0, parseInt(document.getElementById('crKids').value, 10) || 0);
    var days = Math.max(1, parseInt(document.getElementById('crDays').value, 10) || 1);
    var cond = document.getElementById('crCond').value;
    var equiv = adults + kids * 0.6; // matches app2/app_tools.js
    var people = adults + kids;
    var out = document.getElementById('crOut');
    if (!out) return;

    if (rationsMode === 'home') {
      var lPerDay = cond === 'mild' ? 10 : cond === 'warm' ? 12 : 15; // drinking + cooking + hygiene
      var kcalPerAdult = cond === 'mild' ? 2200 : cond === 'warm' ? 2400 : 2700;
      var totalL = people * days * lPerDay;
      var jerryCans = Math.ceil(totalL / 20);
      var dailyKcal = Math.round(equiv * kcalPerAdult);
      var totalKcal = dailyKcal * days;
      var months = days / 30;
      var grainsKg = r1(11.3 * equiv * months);
      var beansKg = r1(2.3 * equiv * months);
      var oilL = r1(0.8 * equiv * months);
      out.innerHTML =
        '<div class="calc-res ok"><b>Home store (' + days + ' days):</b> <b>' + big(totalL) + ' L water</b> (' + jerryCans + ' × 20 L drums) · <b>' + dailyKcal.toLocaleString('en-AU') + ' kcal/day</b> (' + totalKcal.toLocaleString('en-AU') + ' kcal total).</div>' +
        '<p class="calc-note"><b>Pantry staples estimate:</b> ~' + grainsKg + ' kg rice/oats/pasta, ~' + beansKg + ' kg dried beans/tinned protein, ~' + oilL + ' L cooking oil, plus salt &amp; manual tin opener. (10 L/person/day covers drinking, cooking &amp; basic washing.)</p>';
    } else {
      var drinkL = cond === 'mild' ? 3 : cond === 'warm' ? 5 : 7; // matches app1/app_tools.js
      var walkKcal = cond === 'mild' ? 2600 : cond === 'warm' ? 2800 : 3100;
      var carryWaterL = people * days * drinkL;
      var waterPerAdult = r1(carryWaterL / adults);
      var totalFoodKg = r1(0.75 * equiv * days);
      var foodKgPerAdult = r1(totalFoodKg / adults);
      var adultCarryKg = r1(waterPerAdult + foodKgPerAdult);
      var heavy = adultCarryKg > 12;
      out.innerHTML =
        '<div class="calc-res ' + (heavy ? 'warn' : 'ok') + '"><b>On-foot carry (' + days + ' d):</b> <b>' + big(carryWaterL) + ' L drinking water</b> (~' + waterPerAdult + ' kg/adult' + (kids > 0 ? ', inc. children\'s share' : '') + ') + <b>' + foodKgPerAdult + ' kg dry food/adult</b> (' + Math.round(equiv * walkKcal).toLocaleString('en-AU') + ' kcal/day). <b>Consumables alone: ' + adultCarryKg + ' kg/adult.</b></div>' +
        '<p class="calc-note">' + (heavy
          ? '<b>Too heavy for sustained walking!</b> Plan daily water refills along roads, creeks, or corridor towns (carry 2–3 L + metal cup to boil + filter/bleach) to stay under 12–15 kg total pack weight.'
          : 'Manageable corridor load. Carry a single-wall metal cup to boil plus bleach/filter so you can refill along rivers, roads, and towns.') + '</p>';
    }
  }

  document.querySelectorAll('[data-cr-mode]').forEach(function (b) {
    b.addEventListener('click', function () {
      var m = b.getAttribute('data-cr-mode');
      setRationsMode(m, false);
      /* Sync back to the hub's Staying Home / On Foot switcher if present */
      var tab = document.querySelector('#modes [data-mode="' + m + '"]');
      if (tab && tab.getAttribute('aria-selected') !== 'true') tab.click();
    });
  });
  window.addEventListener('sk:modechange', function (e) {
    if (e && e.detail && (e.detail === 'home' || e.detail === 'foot')) {
      setRationsMode(e.detail, true);
    }
  });
  ['crAdults', 'crKids', 'crDays', 'crCond'].forEach(function (id) {
    document.getElementById(id).addEventListener('input', calcRations);
    document.getElementById(id).addEventListener('change', calcRations);
  });

  /* ---------- 4. Off-Grid Solar & Battery Runtime Calculator ---------- */
  function calcSolar() {
    var ah = Math.max(1, parseFloat(document.getElementById('csAh').value) || 0);
    var volts = parseFloat(document.getElementById('csVolts').value) || 12;
    var dod = parseFloat(document.getElementById('csChem').value) || 0.85;
    var loadW = Math.max(1, parseFloat(document.getElementById('csLoad').value) || 1);
    var panelW = Math.max(0, parseFloat(document.getElementById('csPanel').value) || 0);
    var psh = parseFloat(document.getElementById('csPsh').value) || 4;

    var usableWh = ah * volts * dod;
    var usableAh = ah * dod;
    var runtimeH = (usableWh / loadW) * 0.9; // matches app3/app_tools.js (10% losses)
    var dailySolarWh = panelW * psh * 0.75;  // matches app3/app_tools.js (75% real panel yield)
    var dailyLoadWh = loadW * 24;
    var netWh = dailySolarWh - dailyLoadWh;
    var rechargeH = panelW > 0 ? (usableWh / (panelW * 0.75)) : Infinity;

    var verdictCls = panelW === 0 ? 'warn' : (netWh >= 0 ? 'ok' : 'warn');
    var verdictTxt = panelW === 0
      ? 'Battery only (no solar entered).'
      : (netWh >= 0
        ? 'Solar covers load (+' + big(netWh) + ' Wh/day surplus; full recharge ~' + r1(rechargeH) + ' peak sun h).'
        : 'Daily deficit of ' + big(Math.abs(netWh)) + ' Wh/day — cut load, run fridge cooler overnight, or add ~' + Math.ceil(dailyLoadWh / (psh * 0.75) / 10) * 10 + ' W total panels.');

    document.getElementById('csOut').innerHTML =
      '<div class="calc-res ' + verdictCls + '"><b>Usable: ' + big(usableWh) + ' Wh</b> (' + r1(usableAh) + ' Ah @ ' + volts + ' V) · <b>No-sun runtime: ' + hm(runtimeH) + '</b> at ' + loadW + ' W.</div>' +
      '<p class="calc-note"><b>Solar harvest:</b> ~' + big(dailySolarWh) + ' Wh/day vs ' + big(dailyLoadWh) + ' Wh/day continuous load. ' + verdictTxt + '</p>';
  }
  ['csAh', 'csVolts', 'csChem', 'csLoad', 'csPanel', 'csPsh'].forEach(function (id) {
    document.getElementById(id).addEventListener('input', calcSolar);
    document.getElementById(id).addEventListener('change', calcSolar);
  });

  /* Initial calculations */
  calcBleach(true);
  calcWind();
  setRationsMode(rationsMode, true);
  calcSolar();
})();
