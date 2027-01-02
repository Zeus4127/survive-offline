/* emergency-now.js: the emergency panel. One tap from every page, works with no signal, no outside files, no network calls.
   - pick what is happening -> the first steps fill the screen; Call and Back stay at the bottom, under a thumb
   - CPR beat at 110 a minute, kept in time with the clock; it keeps going while you look at another card
   - the phone's own Back button steps back inside the panel instead of leaving the page
   - my location, for reading out or texting to someone who can call */
(function () {
  'use strict';
  if (window.__SK_EMERGENCY_NOW_INIT) return;
  window.__SK_EMERGENCY_NOW_INIT = true;

  var path = location.pathname || '';
  if (/\/(print_book|emergency_pack)\.html$/i.test(path)) return;

  var root = (window.SK_SITE && window.SK_SITE.root) ? window.SK_SITE.root : (function () {
    var m = /\/app\d\//.exec(path);
    return m ? path.slice(0, m.index + 1) : path.replace(/[^/]*$/, '');
  })();
  var isHub = !(window.SK_SITE && window.SK_SITE.app);

  /* Ensure stylesheet is loaded on every screen (guarded against null head/documentElement) */
  if (!document.querySelector('link[href*="emergency-now.css"]')) {
    var headHost = document.head || document.documentElement;
    if (headHost) {
      var lk = document.createElement('link');
      lk.rel = 'stylesheet';
      lk.href = root + 'emergency-now.css';
      headHost.appendChild(lk);
    }
  }

  function isNZ() {
    return !!(window.SKC && window.SKC.code === 'nz');
  }
  function emNum() { return isNZ() ? '111' : '000'; }
  function poiNum() { return isNZ() ? '0800 764 766' : '13 11 26'; }
  function appLink(rel) { return root + rel; }

  /* Verified AU + NZ 3-Step Action Cards (strictly aligned with live app1/books/r_cards.js & nz.js) */
  function getCards() {
    var em = emNum(), poi = poiNum(), nz = isNZ();
    return {
      bleed: {
        id: 'bleed',
        title: 'Severe Bleeding',
        badge: 'Call ' + em + ' now',
        steps: [
          'Call <b>' + em + '</b>' + (nz ? '' : ' (or <b>112</b> on mobile)') + '. Press <b>hard and directly</b> onto the wound with a clean pad, cloth, or your hand. Do not release pressure to peek.',
          'If blood soaks through, place a second pad on top and press harder. If it still soaks through, remove the pads to find the exact bleeding spot and press directly on it. If trained and a haemostatic dressing is available, apply it with firm pressure.',
          'For life-threatening arm or leg bleeding that firm pressure will not stop: apply a wide (<b>5 cm+</b>) tourniquet <b>5 cm above the wound</b> (never on a joint), leave it uncovered so staff can see it, tighten until bleeding stops, and write down the exact time. Lay the person flat and keep them warm.'
        ],
        dont: '<b>DO NOT:</b> Never remove a tourniquet once applied. Never pull out an impaled object — build padding around it and press beside it. Never use thin cord or wire.',
        href: appLink('app1/index.html#/r/cards/bleed'),
        hrefLabel: 'Full bleeding card'
      },
      choke: {
        id: 'choke',
        title: 'Choking',
        badge: 'Call ' + em + ' if they cannot breathe',
        steps: [
          'If they can cough strongly, encourage them to keep coughing and stay with them. If they <b>cannot cough, speak, or breathe</b>, call <b>' + em + '</b> on speaker now.',
          'Lean them forward and deliver up to <b>5 sharp back blows</b> between the shoulder blades with the heel of your hand, checking after each blow.',
          'If still blocked, give up to <b>5 chest thrusts</b> (one hand on middle of back, heel of other hand on lower half of breastbone). Alternate 5 back blows and 5 chest thrusts. <i>Infant (&lt;1 yr):</i> lay face-down along forearm, 5 back blows then 5 two-finger chest thrusts. If unresponsive, start CPR immediately.'
        ],
        dont: '<b>DO NOT:</b> Never use abdominal thrusts (Heimlich manoeuvre) — ANZCOR prohibits them due to internal injury risk. Never blind finger-sweep the mouth.',
        href: appLink('app1/index.html#/r/cards/choke'),
        hrefLabel: 'Full choking card',
        cprBtn: true
      },
      snake: {
        id: 'snake',
        title: 'Snakebite',
        badge: 'Call ' + em + ' now',
        steps: [
          'Call <b>' + em + '</b> immediately. Keep the person <b>completely still, calm, and lying flat</b> — walking or moving pumps venom through the lymphatic system.',
          'Apply a <b>Pressure Immobilisation Bandage (PIT)</b>: wrap a broad elastic roller bandage firmly over the bite site first, then wrap from fingers or toes all the way up the limb (tight enough that you cannot easily slide a finger under it — fingers/toes stay warm and pink).',
          '<b>Splint the entire limb</b> so joints cannot bend. Mark the bite site on the outside of the bandage with a pen, write down the time, and bring transport to the patient — never let them walk.'
        ],
        dont: '<b>DO NOT:</b> <b>NEVER wash the bite</b> (hospital swabs detect venom), <b>NEVER cut or suck</b> the wound, and <b>NEVER apply a tourniquet</b>.',
        href: appLink(nz ? 'app1/index.html#/r/nz/bites' : 'app1/index.html#/r/cards/snake'),
        hrefLabel: 'Full snakebite card'
      },
      burn: {
        id: 'burn',
        title: 'Burns',
        badge: '20 minutes of cool running water',
        steps: [
          'Hold the burn under <b>cool running water for a full 20 minutes</b> (still effective up to 3 hours after the burn). Do not delay.',
          'Gently remove rings, watches, and clothing near the burn <b>unless stuck to the skin</b>. Keep the rest of the person warm to prevent hypothermia.',
          'Cover loosely with clean <b>cling film</b> laid over the burn (never wrapped around a limb, never on the face, never on chemical burns) or a clean non-fluffy cloth. Call <b>' + em + '</b> for large/deep burns, smoke inhalation, electrical burns, or burns to face, airway, hands, feet, groin, or joints. See a doctor for any blistered burn, child burn, or burn bigger than a 20c coin.'
        ],
        dont: '<b>DO NOT:</b> Never use ice, iced water, butter, oil, toothpaste, or creams. Never put cling film on the face or on chemical burns. Never pop blisters.',
        href: appLink('app1/index.html#/r/cards/burn'),
        hrefLabel: 'Full burns card'
      },
      bushfire: {
        id: 'bushfire',
        title: nz ? 'Wildfire' : 'Bushfire',
        badge: 'Leaving early is safest',
        steps: [
          '<b>Leaving early is the safest choice.</b> Check official fire alerts (' + (nz ? 'FENZ / Civil Defence' : 'AFDRS / state fire service') + ') and emergency radio. Take go-bag, medicines, and pets; drive away from the fire, never into smoke.',
          'If trapped and unable to leave safely: shelter inside a <b>solid building</b> before the fire front arrives. Close all doors and windows, fill baths/sinks with water, and stay low away from windows.',
          'Wear <b>long cotton or wool clothing</b> (never synthetics), sturdy boots, and cover mouth/nose. After the front passes, check carefully for embers. Call <b>' + em + '</b> if life is threatened.'
        ],
        dont: '<b>DO NOT:</b> Never drive into thick smoke or towards a fire front. Never shelter in an open paddock, shed, or water tank.',
        href: appLink(nz ? 'app1/index.html#/r/nz/fire' : 'app1/index.html#/r/cards/bushfire'),
        hrefLabel: 'Full fire card'
      },
      lost: {
        id: 'lost',
        title: 'Lost, cold or hot',
        badge: 'Stop. Shelter. Signal.',
        steps: [
          '<b>Lost (STOP):</b> Stop, Think, Observe, Plan. Stay put if anyone knows your route. Try SMS to a friend or call <b>' + (nz ? em : em + ' / 112') + '</b>, lay out bright gear/SOS, and build wind/rain shelter before dark.',
          '<b>Cold / Hypothermia:</b> Move out of wind and wet, lay them flat, handle gently, swap wet clothes for dry layers, and wrap in blankets plus a windproof/plastic layer (including head). Share body heat skin-to-skin; if using warm packs or water bottles, wrap them well or place outside a dry layer on armpits, chest or back (never on bare skin or frostbite). Call <b>' + em + '</b> if confused, slurring, or drowsy.',
          '<b>Heatstroke (Life-Threatening):</b> Very hot skin + confusion, slurred speech, or collapse = call <b>' + em + '</b> now. <b>Over 5 years:</b> immerse whole body from neck down in cold water for 15 minutes; if not possible, wet with cool water, fan continuously, and apply ice packs to groin, armpits, cheeks, palms and soles. <b>Aged 5 and under:</b> cool in a lukewarm bath with sponging, or keep moistening skin, and fan continuously — do not immerse in cold water.'
        ],
        dont: '<b>DO NOT:</b> Hypothermia: never use hot baths, hot showers, or bare heat packs on skin; never rub limbs; never give alcohol, caffeine or nicotine. Heatstroke: never give paracetamol, aspirin or ibuprofen. Lost: never keep walking in the dark.',
        href: appLink('app1/index.html#/r/cards/lost'),
        hrefLabel: 'Full lost card',
        gpsBtn: true
      }
    };
  }

  var DRSABCD = [
    ['D', 'Danger', 'Check for danger to you, bystanders, and the injured person (traffic, power, fire, water).'],
    ['R', 'Response', 'Shout loudly and squeeze their shoulders: "Can you hear me? Squeeze my hand."'],
    ['S', 'Send for help', 'Call ' + emNum() + ' on speaker now. Send someone for an AED (defibrillator).'],
    ['A', 'Airway', 'Open mouth, clear visible fluid/obstruction; tilt head back and lift chin (neutral for babies).'],
    ['B', 'Breathing', 'Look, listen, and feel for normal breathing up to 10s. Occasional gasping is NOT normal breathing.'],
    ['C', 'CPR', 'Push hard & fast in centre of chest: 1/3 depth (>5 cm adults), 100–120/min. 30 pushes : 2 breaths (or Hands-Only).'],
    ['D', 'Defibrillation', 'Switch on AED as soon as it arrives, attach pads as shown, and follow every voice prompt.']
  ];

  /* ---------- Web Audio 110 BPM CPR Metronome Engine + Screen Wake Lock ---------- */
  var BPM = 110;
  var INTERVAL_MS = 60000 / BPM; // ~545.45 ms per beat
  var cprState = {
    running: false,
    mode: '30:2', // '30:2' or 'hands'
    muted: false,
    beatInCycle: 0,
    totalCompressions: 0,
    cycles: 0,
    phase: 'push', // 'push' or 'breaths'
    breathTicksLeft: 0,
    startTime: 0,
    elapsedMs: 0,
    beatTimer: null,
    clockTimer: null,
    audioCtx: null,
    wakeLock: null,
    wakeNote: ''
  };

  function setWakeNote(msg) {
    cprState.wakeNote = msg || '';
    var el = document.getElementById('enWakeNote');
    if (el) { el.hidden = !msg; el.textContent = msg || ''; }
  }
  var TAP = 'Your phone may go dark. Touch the screen now and then to keep it on.';

  function requestWakeLock() {
    if (!navigator.wakeLock || typeof navigator.wakeLock.request !== 'function') { setWakeNote(TAP); return; }
    try {
      navigator.wakeLock.request('screen').then(function (sentinel) {
        if (!cprState.running) { try { sentinel.release(); } catch (e) { } return; }
        cprState.wakeLock = sentinel; setWakeNote('');
        if (sentinel.addEventListener) sentinel.addEventListener('release', function () { if (cprState.wakeLock === sentinel) cprState.wakeLock = null; });
      }, function () { setWakeNote(TAP); });
    } catch (e) { setWakeNote(TAP); }
  }

  function releaseWakeLock() {
    if (cprState.wakeLock) { try { cprState.wakeLock.release(); } catch (e) { } cprState.wakeLock = null; }
    setWakeNote('');
  }

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && cprState.running && !cprState.wakeLock) {
      requestWakeLock();
    }
  });

  function playTone(freq, durSec, gainVal) {
    if (cprState.muted) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!cprState.audioCtx) cprState.audioCtx = new AC();
      var ctx = cprState.audioCtx;
      if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + durSec + 0.015);
    } catch (e) { /* safe silent fallback */ }
  }

  function fmtMMSS(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    var mm = String(Math.floor(s / 60)).padStart(2, '0');
    var ss = String(s % 60).padStart(2, '0');
    return mm + ':' + ss;
  }

  function updateCprUI(flashKind) {
    var strip = document.getElementById('enCprStrip'); if (strip) strip.hidden = !(cprState.running && view !== 'cpr');
    var ring = document.getElementById('enCprRing');
    var num = document.getElementById('enCprNum');
    var lbl = document.getElementById('enCprLbl');
    var elTime = document.getElementById('enCprTime');
    var elTotal = document.getElementById('enCprTotal');
    var btn = document.getElementById('enCprToggle');
    if (!ring) return;

    if (cprState.phase === 'breaths') {
      num.textContent = '2';
      lbl.textContent = 'breaths';
    } else {
      num.textContent = String(cprState.mode === '30:2' ? cprState.beatInCycle : cprState.totalCompressions);
      lbl.textContent = cprState.running ? 'push' : (cprState.elapsedMs > 0 ? 'stopped' : 'ready');
    }
    var curElapsed = cprState.running ? (Date.now() - cprState.startTime) : cprState.elapsedMs;
    if (elTime) elTime.textContent = fmtMMSS(curElapsed);
    if (elTotal) elTotal.textContent = String(cprState.totalCompressions);
    if (btn) {
      btn.textContent = cprState.running ? 'Stop the beat' : (cprState.elapsedMs > 0 ? 'Start again' : 'Start the beat');
      btn.classList.toggle('running', cprState.running);
    }
    ring.classList.remove('beat', 'breath');
    if (flashKind === 'push') {
      void ring.offsetWidth;
      ring.classList.add('beat');
      setTimeout(function () { if (ring) ring.classList.remove('beat'); }, 140);
    } else if (flashKind === 'breath') {
      ring.classList.add('breath');
    }
  }

  function cprTick() {
    if (!cprState.running) return;
    if (cprState.phase === 'breaths') {
      cprState.breathTicksLeft--;
      playTone(523.25, 0.14, 0.22);
      updateCprUI('breath');
      if (cprState.breathTicksLeft <= 0) {
        cprState.phase = 'push';
        cprState.beatInCycle = 0;
        cprState.cycles++;
      }
      return;
    }
    cprState.beatInCycle++;
    cprState.totalCompressions++;
    var accent = (cprState.beatInCycle === 1 || cprState.beatInCycle === 30);
    playTone(accent ? 1174.66 : 880, 0.065, accent ? 0.34 : 0.25);
    updateCprUI('push');
    if (cprState.mode === '30:2' && cprState.beatInCycle >= 30) {
      cprState.phase = 'breaths';
      cprState.breathTicksLeft = 5; // ~2.7s pause for 2 rescue breaths
    }
  }

  function startCpr() {
    stopCpr(true);
    cprState.running = true;
    cprState.phase = 'push';
    cprState.breathTicksLeft = 0;
    cprState.startTime = Date.now() - (cprState.elapsedMs || 0);
    requestWakeLock();
    cprTick();
    /* each beat is timed from the first one, so small delays never add up */
    var t0 = performance.now(), n = 0;
    (function next() {
      n++; var late = performance.now() - (t0 + n * INTERVAL_MS);
      if (late > INTERVAL_MS) { t0 = performance.now(); n = 1; }   /* the phone was asleep: start a fresh count, do not rush to catch up */
      cprState.beatTimer = setTimeout(function () { cprTick(); if (cprState.running) next(); }, Math.max(0, t0 + n * INTERVAL_MS - performance.now()));
    })();
    cprState.clockTimer = setInterval(function () {
      var elTime = document.getElementById('enCprTime');
      if (elTime && cprState.running) {
        cprState.elapsedMs = Date.now() - cprState.startTime;
        elTime.textContent = fmtMMSS(cprState.elapsedMs);
      }
    }, 250);
  }

  function stopCpr(silentReset) {
    if (cprState.running && cprState.startTime) {
      cprState.elapsedMs = Date.now() - cprState.startTime;
    }
    cprState.running = false;
    if (cprState.beatTimer) { clearTimeout(cprState.beatTimer); cprState.beatTimer = null; }
    if (cprState.clockTimer) { clearInterval(cprState.clockTimer); cprState.clockTimer = null; }
    releaseWakeLock();
    if (!silentReset) updateCprUI(null);
  }

  function resetCpr() {
    stopCpr(true);
    cprState.beatInCycle = 0;
    cprState.totalCompressions = 0;
    cprState.cycles = 0;
    cprState.phase = 'push';
    cprState.breathTicksLeft = 0;
    cprState.startTime = 0;
    cprState.elapsedMs = 0;
    updateCprUI(null);
  }

  /* ---------- Offline GPS & SMS-Ready Location Card ---------- */
  var gpsData = { lat: null, lon: null, acc: null, alt: null, ts: null, err: null };

  function toDMS(deg, isLat) {
    var dir = deg >= 0 ? (isLat ? 'N' : 'E') : (isLat ? 'S' : 'W');
    var abs = Math.abs(deg);
    var d = Math.floor(abs);
    var mFull = (abs - d) * 60;
    var m = Math.floor(mFull);
    var s = Math.round((mFull - m) * 60);
    if (s === 60) { s = 0; m++; }
    if (m === 60) { m = 0; d++; }
    return d + 'deg ' + String(m).padStart(2, '0') + "'" + String(s).padStart(2, '0') + '"' + dir;
  }

  function fmtHHMM(dt) {
    var d = dt || new Date();
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  /* Plain ASCII only so SMS stays in GSM-7 160-char segments without Unicode splitting */
  function toPlainAscii(str) {
    return String(str || '').replace(/[^\x20-\x7E]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function buildSmsText() {
    var noteEl = document.getElementById('enGpsNote'), note = noteEl ? toPlainAscii(noteEl.value) : '';
    var here = gpsData.lat != null;
    return toPlainAscii('EMERGENCY. Please call ' + emNum() + ' for me now.' + (here ? ' I am at ' + gpsData.lat.toFixed(5) + ', ' + gpsData.lon.toFixed(5) + ' (within ' + Math.round(gpsData.acc || 0) + ' m, at ' + gpsData.ts + ').' : '') +
      (note ? ' ' + note + '.' : (here || !gpsData.err ? '' : ' My phone cannot find my location.')) + (here ? ' Map: https://maps.google.com/?q=' + gpsData.lat.toFixed(5) + ',' + gpsData.lon.toFixed(5) : ''));
  }

  function renderGpsBox() {
    var out = document.getElementById('enGpsOut'), smsBtn = document.getElementById('enGpsSmsLink');
    if (!out) return;
    var esc = function (t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
    out.innerHTML = gpsData.lat != null
      ? '<p class="en-co"><small>Latitude</small><b>' + gpsData.lat.toFixed(5) + '</b><small>Longitude</small><b>' + gpsData.lon.toFixed(5) + '</b></p><p>Right to within ' + Math.round(gpsData.acc || 0) + ' m, at ' + gpsData.ts + '.<br>Also written ' + toDMS(gpsData.lat, true).replace('deg', '°') + ', ' + toDMS(gpsData.lon, false).replace('deg', '°') + '</p>'
      : gpsData.err ? '<p><b>' + gpsData.err + '</b></p>' : '';
    out.hidden = !out.innerHTML;
    var pv = document.getElementById('enGpsText'); if (pv) pv.innerHTML = esc(buildSmsText());
    if (smsBtn) smsBtn.setAttribute('href', 'sms:?body=' + encodeURIComponent(buildSmsText()));
  }

  function copyText(txt, statusLabel) {
    var st = document.getElementById('enGpsStatus');
    function done(ok) {
      if (st) st.textContent = ok ? statusLabel : 'Could not copy. Press and hold the message to copy it.';
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { done(true); }, function () { fallbackCopy(txt, done); });
    } else {
      fallbackCopy(txt, done);
    }
  }
  function fallbackCopy(txt, cb) {
    try {
      var ta = document.createElement('textarea');
      ta.value = txt;
      ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      ta.remove();
      cb(!!ok);
    } catch (e) { cb(false); }
  }

  function requestGps() {
    var st = document.getElementById('enGpsStatus');
    function fail(msg) { gpsData = { lat: null, lon: null, acc: null, ts: null, err: msg }; renderGpsBox(); if (st) st.textContent = 'Type the nearest road, track or landmark below instead.'; }   /* an old fix is never shown as current */
    if (!navigator.geolocation) { fail('This browser cannot read your location.'); return; }
    if (st) st.textContent = 'Finding you. This can take up to a minute. Stand in the open if it is safe.';
    navigator.geolocation.getCurrentPosition(function (pos) {
      gpsData = { lat: pos.coords.latitude, lon: pos.coords.longitude, acc: pos.coords.accuracy, ts: fmtHHMM(new Date(pos.timestamp || Date.now())), err: null };
      renderGpsBox(); if (st) st.textContent = '';
    }, function (err) {
      fail(err && err.code === 1 ? 'Location is switched off for this site. Allow it in your phone settings.' : err && err.code === 3 ? 'It took too long. Move into the open and try again.' : 'No satellite signal here. Move into the open and try again.');
    }, { enableHighAccuracy: true, timeout: 60000, maximumAge: 30000 });
  }

  /* ---------- The panel ---------- */
  var overlay = null, view = 'home', drsTicks = {}, lastFocusedEl = null, closing = false;
  function ico(n) { return '<i class="ski" data-i="' + n + '" aria-hidden="true"></i>'; }
  function tel(n) { return 'tel:' + n.replace(/\s/g, ''); }
  function link(id) { return appLink('app1/index.html#/r/' + id); }

  /* what is happening: [view, words, icon] or [link, words, icon, 1] */
  function tiles() {
    var nz = isNZ();
    return [['cpr', 'Not breathing', 'pulse'], ['bleed', 'Severe bleeding', 'drop'], ['choke', 'Choking', 'alert'], [link('cards/heart'), 'Heart attack', 'heart', 1], [link('cards/stroke'), 'Stroke', 'pulse', 1], [link('cards/anaph'), 'Allergic reaction', 'alert', 1],
      nz ? [link('nz/quake'), 'Earthquake', 'alert', 1] : ['snake', 'Snakebite', 'snake'], ['burn', 'Burns', 'bolt'], ['bushfire', nz ? 'Wildfire' : 'Bushfire', 'flame'], [link(nz ? 'nz/flood' : 'cards/flood'), 'Flood', 'wave', 1], ['tsunami', 'Tsunami', 'wave'], ['lost', 'Lost, cold or hot', 'compass']];
  }
  function more() {
    return [['cards/cprchild', 'Child or baby not breathing'], ['cards/drown', 'Drowning'], ['cards/unres', 'Unconscious but breathing'], ['cards/poison', 'Swallowed poison'], ['cards/asthma', 'Asthma attack'], ['cards/seizure', 'Seizure or fit'],
      ['cards/spine', 'Neck or back injury'], ['cards/fracture', 'Broken bone'], ['cards/heatstroke', 'Heatstroke'], ['cards/hypotherm', 'Too cold'], [isNZ() ? 'nz/bites' : 'cards/spider', isNZ() ? 'Bites and stings' : 'Spider bite'], ['cards/panic', 'Panic attack']]
      .map(function (x) { return '<a class="en-btn" href="' + link(x[0]) + '">' + x[1] + '</a>'; }).join('');
  }

  function vHome() {
    var nz = isNZ();
    return '<h2 class="en-h" tabindex="-1">What is happening?</h2><div class="en-tiles">' + tiles().map(function (t) {
      var inner = ico(t[2]) + '<b>' + t[1] + '</b>';
      return t[3] ? '<a class="en-tile" href="' + t[0] + '">' + inner + '</a>' : '<button type="button" class="en-tile' + (t[0] === 'cpr' ? ' top' : '') + '" data-en-go="' + t[0] + '">' + inner + '</button>'; }).join('') + '</div>' +
      '<div class="en-nums"><a class="en-btn" href="' + tel(poiNum()) + '"><span>Poisons<b>' + poiNum() + '</b></span></a>' +
      (nz ? '' : '<a class="en-btn" href="tel:132500"><span>SES, storm and flood<b>132 500</b></span></a>') +
      '<button type="button" class="en-btn" data-en-go="gps">' + ico('pin') + '<span>My location</span></button><a class="en-btn" href="' + appLink('search.html') + '">' + ico('search') + '<span>Search</span></a></div>' +
      '<h3 class="en-h3">More emergencies</h3><div class="en-more">' + more() + '</div>';
  }

  function vCard(id) {
    var c = getCards()[id];
    return '<h2 class="en-h" tabindex="-1">' + c.title + '</h2><p class="en-badge">' + c.badge + '</p>' +
      '<ol class="en-steps">' + c.steps.map(function (s, i) { return '<li><span class="en-step-n" aria-hidden="true">' + (i + 1) + '</span><span>' + s + '</span></li>'; }).join('') + '</ol>' +
      '<div class="en-dont">' + c.dont + '</div><div class="en-card-actions">' +
      (c.cprBtn ? '<button type="button" class="en-btn" data-en-go="cpr">Not breathing: start CPR</button><a class="en-btn" href="' + link('cards/chokebaby') + '">Choking baby</a>' : '') +
      (id === 'snake' ? '<a class="en-btn" href="' + tel(poiNum()) + '">Poisons ' + poiNum() + '</a>' : '') +
      (c.gpsBtn ? '<button type="button" class="en-btn" data-en-go="gps">My location</button><a class="en-btn" href="' + link('cards/hypotherm') + '">Too cold</a><a class="en-btn" href="' + link('cards/heatstroke') + '">Heatstroke</a>' : '') +
      '<a class="en-btn" href="' + c.href + '">' + c.hrefLabel + '</a></div>';
  }

  function vCpr() {
    return '<h2 class="en-h" tabindex="-1">Not breathing: start CPR</h2>' +
      '<p class="en-lead">Call <b>' + emNum() + '</b> on speaker. Send someone for an AED.</p>' +
      '<div class="en-cpr-stage"><div class="en-pulse-ring" id="enCprRing"><span class="en-pulse-num" id="enCprNum">0</span><span class="en-pulse-lbl" id="enCprLbl">ready</span></div>' +
      '<div class="en-cpr-side"><button type="button" class="en-cpr-mainbtn" id="enCprToggle">Start the beat</button><p class="en-metric"><b id="enCprTime">00:00</b> <span id="enCprTotal">0</span> pushes</p></div></div>' +
      '<p class="en-guard" id="enGuard" role="alert" hidden></p><p class="en-wake-note" id="enWakeNote" hidden></p>' +
      '<ol class="en-steps tight"><li><span class="en-step-n" aria-hidden="true">1</span><span>Push hard and fast in the <b>centre of the chest</b>, one push for each beat.</span></li>' +
      '<li><span class="en-step-n" aria-hidden="true">2</span><span>Push down <b>one third of the chest depth</b> (more than 5 cm in adults). Let the chest rise fully each time.</span></li>' +
      '<li><span class="en-step-n" aria-hidden="true">3</span><span>If trained, give <b>2 breaths after every 30 pushes</b>. If not, just keep pushing.</span></li></ol>' +
      '<div class="en-cpr-mode-row" role="group" aria-label="How the beat counts"><button type="button" class="en-mode-btn" data-cpr-mode="30:2" aria-pressed="' + (cprState.mode === '30:2') + '">30 pushes, 2 breaths</button><button type="button" class="en-mode-btn" data-cpr-mode="hands" aria-pressed="' + (cprState.mode === 'hands') + '">Pushes only</button></div>' +
      '<div class="en-card-actions"><a class="en-btn" href="' + link('cards/cprchild') + '">Child or baby</a><a class="en-btn" href="' + link('cards/cpr') + '">Full CPR card</a><button type="button" class="en-btn" id="enCprMute" aria-pressed="' + cprState.muted + '">' + (cprState.muted ? 'Sound is off' : 'Sound is on') + '</button><button type="button" class="en-btn" id="enCprReset">Reset count</button></div>' +
      '<details class="en-drs"><summary>Check first: 7 steps (DRSABCD)</summary><div class="en-drs-list" id="enDrsList"></div></details>';
  }

  function vTsunami() {
    var nz = isNZ();
    return '<h2 class="en-h" tabindex="-1">Tsunami</h2><p class="en-badge">Long or strong, get gone</p>' +
      '<p class="en-lead">Near any coast: if an earthquake lasts <b>longer than a minute</b> or is <b>hard to stand up in</b>, or the sea suddenly rises, falls or roars, <b>leave now on foot or bike</b>. Do not wait for sirens or phone alerts.</p>' +
      '<ol class="en-steps"><li><span class="en-step-n" aria-hidden="true">1</span><span><b>Drop, cover and hold</b> until the shaking stops.</span></li>' +
      '<li><span class="en-step-n" aria-hidden="true">2</span><span>' + (nz ? 'Leave <b>all tsunami evacuation zones</b> straight away. Go as high or as far inland as you can.' : 'Go at least <b>10 m above sea level or 1 km inland</b>.') + ' Roads will jam. If you are trapped with no high ground, climb to the upper floors of a solid concrete building.</span></li>' +
      '<li><span class="en-step-n" aria-hidden="true">3</span><span><b>Stay there until the official all-clear</b> from ' + (nz ? 'Civil Defence' : 'the Bureau of Meteorology or SES') + '. Keep away from beaches, harbours, estuaries and rivers for at least <b>24 hours</b>. The first wave is often not the largest.</span></li></ol>' +
      '<div class="en-card-actions"><a class="en-btn" href="' + link(nz ? 'nz/tsunami' : 'cards/tsunami') + '">Full tsunami card</a></div>';
  }

  function vGps() {
    var nz = isNZ();
    return '<h2 class="en-h" tabindex="-1">My location</h2><p class="en-lead">Works with no signal, best in the open. Read it out to <b>' + emNum() + '</b>, or text it to someone who can call for you.</p>' +
      '<button type="button" class="en-btn wide strong" id="enGpsGet">' + ico('pin') + 'Find my location</button><p class="en-gps-status" id="enGpsStatus" role="status"></p><div class="en-gps-out" id="enGpsOut" aria-live="polite" hidden></div>' +
      '<label class="en-lbl" for="enGpsNote">What is wrong, and the nearest road or landmark</label><input type="text" id="enGpsNote" class="en-gps-note" autocomplete="off" placeholder="2 people, snakebite, near creek bridge">' +
      '<p class="en-lbl">Your message</p><p class="en-msg" id="enGpsText"></p>' +
      '<div class="en-card-actions"><a class="en-btn strong" id="enGpsSmsLink" href="sms:">Text a friend</a><button type="button" class="en-btn" id="enGpsCopySms">Copy message</button></div>' +
      '<p class="en-dont">' + (nz ? '<b>Text a friend or family member, not 111.</b> 111 only takes texts from phones registered for 111 TXT.' : '<b>Text a friend or family member, not 000.</b> You cannot text 000 or 112.') + '</p>';
  }

  function renderDrs() {
    var list = document.getElementById('enDrsList'); if (!list) return;
    list.innerHTML = DRSABCD.map(function (row, i) {
      var done = !!drsTicks[i];
      return '<button type="button" class="en-drs-item' + (done ? ' done' : '') + '" data-en-drs="' + i + '" aria-pressed="' + done + '"><span class="en-drs-key" aria-hidden="true">' + (done ? '✓' : row[0]) + '</span><span><b>' + row[1] + '</b><small>' + row[2] + '</small></span></button>';
    }).join('');
  }

  function buildOverlay() {
    if (overlay) return overlay;
    if (!document.body) return null;
    overlay = document.createElement('div');
    overlay.id = 'enOverlay'; overlay.className = 'en-overlay'; overlay.hidden = true;
    overlay.setAttribute('role', 'dialog'); overlay.setAttribute('aria-modal', 'true'); overlay.setAttribute('aria-label', 'Emergency help');
    overlay.innerHTML = '<div class="en-panel"><div class="en-body" id="enBody"></div>' +
      '<button type="button" class="en-strip" id="enCprStrip" data-en-go="cpr" hidden>CPR beat is still on. Tap to go back to it</button>' +
      '<div class="en-foot"><button type="button" class="en-btn" id="enBackBtn">Close</button><a class="en-btn call" id="enCall" href="tel:' + emNum() + '">' + ico('phone') + 'Call ' + emNum() + '</a></div></div>';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', onClick);
    overlay.addEventListener('input', function (e) { if (e.target.id === 'enGpsNote') renderGpsBox(); });
    return overlay;
  }

  function render(v) {
    if (!buildOverlay()) return;
    view = (v === 'cpr' || v === 'gps' || v === 'tsunami' || getCards()[v]) ? v : 'home';
    var body = document.getElementById('enBody');
    body.innerHTML = view === 'home' ? vHome() : view === 'cpr' ? vCpr() : view === 'gps' ? vGps() : view === 'tsunami' ? vTsunami() : vCard(view);
    document.getElementById('enBackBtn').textContent = view === 'home' ? 'Close' : 'Back';
    if (view === 'cpr') { renderDrs(); setWakeNote(cprState.wakeNote); }
    if (view === 'gps') renderGpsBox();
    updateCprUI(null);
    overlay.hidden = false; document.documentElement.classList.add('en-open');
    body.scrollTop = 0;
    if (window.SKI && SKI.fill) SKI.fill(overlay);
    var h = body.querySelector('.en-h'); if (h) try { h.focus({ preventScroll: true }); } catch (e) { }
  }

  function depth() { return (history.state && history.state.en) || 0; }
  function push(v) { try { history.pushState({ en: depth() + 1, v: v }, '', location.href); } catch (e) { } }
  function go(v) { if (v === view && !overlay.hidden) return; push(v); render(v); }

  function openOverlay(v) {
    if (!buildOverlay()) return;
    v = { triage: 'home', '': 'home' }[v || ''] || v;
    if (overlay.hidden) lastFocusedEl = document.activeElement;
    push(v); render(v);
  }
  function hide() {
    if (!overlay) return;
    stopCpr(false); overlay.hidden = true; view = 'home'; document.documentElement.classList.remove('en-open');
    if (lastFocusedEl && lastFocusedEl.focus) { try { lastFocusedEl.focus(); } catch (e) { } } lastFocusedEl = null;
  }
  /* true = the beat is on, so stay and say so */
  function guard() {
    if (!cprState.running) return false;
    if (view !== 'cpr') render('cpr');
    var g = document.getElementById('enGuard'); if (g) { g.hidden = false; g.textContent = 'The beat is still on. Tap Stop the beat first, then leave.'; }
    return true;
  }
  function closeOverlay() {
    if (!overlay || overlay.hidden || guard()) return;
    var d = depth(); hide();
    if (d) { closing = true; history.go(-d); }
  }
  window.addEventListener('popstate', function () {
    if (closing) { closing = false; if (!depth()) return; }
    var d = depth();
    if (d) { render(history.state.v); return; }
    if (overlay && !overlay.hidden) { if (cprState.running) { push(view); guard(); return; } hide(); }
  });

  function onClick(e) {
    var t = e.target, b;
    if (t === overlay || t.closest('#enBackBtn')) { if (view === 'home' || t === overlay) closeOverlay(); else if (depth() > 1) history.back(); else { try { history.replaceState({ en: 1, v: 'home' }, '', location.href); } catch (x) { } render('home'); } return; }
    if ((b = t.closest('[data-en-go]'))) { go(b.getAttribute('data-en-go')); return; }
    if ((b = t.closest('a[href]'))) {
      var href = b.getAttribute('href') || ''; if (/^(tel|sms):/i.test(href)) return;
      if (guard()) { e.preventDefault(); return; }
      if (b.href.split('#')[0] === location.href.split('#')[0]) hide();   /* same page, new card: get out of the way. Back reopens the panel. */
      return;
    }
    if ((b = t.closest('[data-en-drs]'))) { var i = b.getAttribute('data-en-drs'); drsTicks[i] = !drsTicks[i]; renderDrs(); var n = overlay.querySelector('[data-en-drs="' + i + '"]'); if (n) n.focus(); return; }
    if (t.closest('#enCprToggle')) { var g = document.getElementById('enGuard'); if (g) g.hidden = true; if (cprState.running) stopCpr(false); else startCpr(); return; }
    if (t.closest('#enCprReset')) { resetCpr(); return; }
    if ((b = t.closest('[data-cpr-mode]'))) {
      cprState.mode = b.getAttribute('data-cpr-mode'); cprState.phase = 'push'; cprState.beatInCycle = 0;
      overlay.querySelectorAll('[data-cpr-mode]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      updateCprUI(null); return;
    }
    if ((b = t.closest('#enCprMute'))) { cprState.muted = !cprState.muted; b.textContent = cprState.muted ? 'Sound is off' : 'Sound is on'; b.setAttribute('aria-pressed', String(cprState.muted)); return; }
    if (t.closest('#enGpsGet')) { requestGps(); return; }
    if (t.closest('#enGpsCopySms')) copyText(buildSmsText(), 'Message copied.');
  }

  document.addEventListener('keydown', function (e) {
    if (!overlay || overlay.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeOverlay(); return; }
    if (e.key !== 'Tab') return;
    var list = [].filter.call(overlay.querySelectorAll('a[href],button,input,summary'), function (el) { return el.offsetParent !== null; }); if (!list.length) return;
    var first = list[0], last = list[list.length - 1], a = document.activeElement;
    if (e.shiftKey && (a === first || !overlay.contains(a) || a.classList.contains('en-h'))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (a === last || !overlay.contains(a))) { e.preventDefault(); first.focus(); }
  });

  window.SKEmergencyNow = {
    open: function (tab, card) { openOverlay(card || tab); },
    close: closeOverlay,
    startCpr: function () { openOverlay('cpr'); startCpr(); },
    stopCpr: function () { stopCpr(false); },
    resetCpr: resetCpr,
    tiles: tiles, icon: ico
  };

  /* the book pages have a bar of buttons at the bottom: Emergency takes a place in it, so nothing floats over the words */
  function inBar() {
    if (document.querySelector('[data-en-bar]')) return true;
    var nav = document.querySelector('body > nav.nav, body > nav.botnav'), tabs = document.getElementById('tabs');
    if (nav) {
      var mine = nav.querySelector('[data-n="saved"],a[href$="#/saved"]'), a = document.createElement('a');
      a.href = '#'; a.setAttribute('role', 'button'); a.setAttribute('data-emergency-now', '1'); a.setAttribute('data-en-bar', '1'); a.className = 'en-bar-a';
      a.innerHTML = '<span class="pill i">' + (window.SKI ? SKI('alert') : '!') + '</span>Emergency';
      if (mine) nav.replaceChild(a, mine); else nav.appendChild(a);
      return true;
    }
    if (tabs && tabs.children.length) {
      var hunt = tabs.querySelector('a'), el = document.createElement(hunt ? 'a' : 'button');
      if (hunt) { el.href = '#'; el.setAttribute('role', 'button'); } else el.type = 'button';
      el.setAttribute('data-emergency-now', '1'); el.setAttribute('data-en-bar', '1'); el.className = 'en-bar-t';
      el.innerHTML = hunt ? '<span class="en-ex" aria-hidden="true">!</span>Emergency' : '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 21h20zM12 10v5M12 18v.1"/></svg>Emergency';
      tabs.appendChild(el);
      return true;
    }
    return false;
  }
  function mount() {
    if (!document.body) return;
    window.addEventListener('click', function (e) {   /* first in line, so the older SOS sheet does not open as well */
      var trig = e.target.closest && e.target.closest('[data-emergency-now],button[data-sos],a.lib-sos,a.fab');
      if (!trig) return;
      e.preventDefault(); e.stopImmediatePropagation();
      openOverlay(trig.getAttribute('data-en-open-card') || trig.getAttribute('data-en-open-tab'));
    }, true);
    if (!isHub) {
      if (inBar()) { var tb = document.getElementById('tabs'); if (tb && window.MutationObserver) new MutationObserver(inBar).observe(tb, { childList: true }); }   /* the hunting page redraws its bar */
      else if (!document.getElementById('enFabBtn')) {
        var fab = document.createElement('button');
        fab.id = 'enFabBtn'; fab.type = 'button'; fab.className = 'en-fab'; fab.setAttribute('data-emergency-now', '1');
        fab.textContent = 'Emergency';
        document.body.appendChild(fab); document.body.classList.add('has-en-fab');
        /* on some pages the bottom bar is built a moment later: move into it then, so the button never covers it */
        if (window.MutationObserver) { var mo = new MutationObserver(function () { if (!inBar()) return; mo.disconnect(); fab.remove(); document.body.classList.remove('has-en-fab'); }); mo.observe(document.body, { childList: true }); }
      }
    }
    /* opened from another page or from the home screen: index.html#emergency, or coming Back from a card */
    var hs = /^#emergency(?:\/([a-z]+))?$/.exec(location.hash);
    if (hs) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { } openOverlay(hs[1] || 'home'); }
    else if (depth()) render(history.state.v);
  }
  window.addEventListener('hashchange', function () { var h = /^#emergency(?:\/([a-z]+))?$/.exec(location.hash); if (h && isHub) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { } openOverlay(h[1] || 'home'); } });
  window.addEventListener('pageshow', function (e) { if (e.persisted && depth() && (!overlay || overlay.hidden)) render(history.state.v); });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
