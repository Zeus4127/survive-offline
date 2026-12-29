/* emergency-now.js: Persistent 1-Tap EMERGENCY NOW Panic Triage Overlay + Web Audio 110 BPM ANZCOR CPR Metronome
   + Tsunami 10m / 1km ("Long or Strong, Get Gone") + Offline GPS Lat/Lon & SMS-Ready Location Card.
   100% offline vanilla JS, zero external audio files, zero network calls, AU+NZ verified life-safety accuracy. */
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
        kicker: 'TRAUMA · STOP BLOOD LOSS',
        title: 'Severe Bleeding',
        sub: 'Direct pressure · pack · limb tourniquet',
        accent: 't-red',
        badge: 'CALL ' + em + ' IMMEDIATELY',
        steps: [
          'Call <b>' + em + '</b> (or <b>112</b> on mobile). Press <b>hard and directly</b> onto the wound with a clean pad, cloth, or your hand. Do not release pressure to peek.',
          'If blood soaks through, place a second pad on top and press harder. For a deep wound, pack clean cloth firmly into the cavity and hold strong continuous pressure.',
          'For life-threatening arm or leg bleeding that firm pressure will not stop: apply a wide (<b>5 cm+</b>) tourniquet <b>5–7 cm above the wound</b> (never on a joint), tighten until bleeding stops, and write down the exact time. Lay the person flat and keep them warm.'
        ],
        dont: '<b>DO NOT:</b> Never remove a tourniquet once applied. Never pull out an impaled object — build padding around it and press beside it. Never use thin cord or wire.',
        href: appLink('app1/books.html#cards/bleed'),
        hrefLabel: 'Open full Severe Bleeding card'
      },
      choke: {
        id: 'choke',
        kicker: 'AIRWAY · ANZCOR PROTOCOL',
        title: 'Choking (Adult & Infant)',
        sub: '5 back blows · 5 chest thrusts · NO Heimlich',
        accent: 't-red',
        badge: 'CALL ' + em + ' IF CANNOT BREATHE',
        steps: [
          'If they can cough strongly, encourage them to keep coughing and stay with them. If they <b>cannot cough, speak, or breathe</b>, call <b>' + em + '</b> on speaker now.',
          'Lean them forward and deliver up to <b>5 sharp back blows</b> between the shoulder blades with the heel of your hand, checking after each blow.',
          'If still blocked, give up to <b>5 chest thrusts</b> (one hand on middle of back, heel of other hand on lower half of breastbone). Alternate 5 back blows and 5 chest thrusts. <i>Infant (&lt;1 yr):</i> lay face-down along forearm, 5 back blows then 5 two-finger chest thrusts. If unresponsive, start CPR immediately.'
        ],
        dont: '<b>DO NOT:</b> Never use abdominal thrusts (Heimlich manoeuvre) — ANZCOR prohibits them due to internal injury risk. Never blind finger-sweep the mouth.',
        href: appLink('app1/books.html#cards/choke'),
        hrefLabel: 'Open full Choking card',
        cprBtn: true
      },
      snake: {
        id: 'snake',
        kicker: nz ? 'AU / NZ SEA SNAKE · PIT BANDAGE' : 'AU SNAKEBITE · PIT BANDAGE',
        title: 'Snakebite (PIT Bandage)',
        sub: 'Keep still · firm elastic wrap · splint limb',
        accent: 't-euc',
        badge: 'CALL ' + em + ' · POISONS ' + poi,
        steps: [
          'Call <b>' + em + '</b> immediately. Keep the person <b>completely still, calm, and lying flat</b> — walking or moving pumps venom through the lymphatic system.',
          'Apply a <b>Pressure Immobilisation Bandage (PIT)</b>: wrap a broad elastic roller bandage firmly over the bite site first, then wrap from fingers or toes all the way up the limb (as tight as for a sprained ankle — fingers/toes stay warm and pink).',
          '<b>Splint the entire limb</b> so joints cannot bend. Mark the bite site on the outside of the bandage with a pen, write down the time, and bring transport to the patient — never let them walk.'
        ],
        dont: '<b>DO NOT:</b> <b>NEVER wash the bite</b> (hospital swabs detect venom), <b>NEVER cut or suck</b> the wound, and <b>NEVER apply a tourniquet</b>.',
        href: appLink(nz ? 'app1/books.html#nz/bites' : 'app1/books.html#cards/snake'),
        hrefLabel: 'Open full Snakebite PIT card'
      },
      burn: {
        id: 'burn',
        kicker: 'THERMAL / SCALD · 20 MIN COOL',
        title: 'Burns (20 Min Cool Water)',
        sub: '20 min cool running water · loose cling wrap',
        accent: 't-amber',
        badge: '20 MIN COOL RUNNING WATER',
        steps: [
          'Hold the burn under <b>cool running water for a full 20 minutes</b> (still effective up to 3 hours after the burn). Do not delay.',
          'Gently remove rings, watches, and clothing near the burn <b>unless stuck to the skin</b>. Keep the rest of the person warm to prevent hypothermia.',
          'Cover loosely with clean <b>cling wrap</b> (laid along the limb, never wrapped tight) or a clean non-fluffy cloth. Call <b>' + em + '</b> for large/deep burns, smoke inhalation, electrical burns, or burns to face, airway, hands, feet, groin, or joints. See a doctor for any blistered burn, child burn, or burn bigger than a 20c coin.'
        ],
        dont: '<b>DO NOT:</b> Never use ice, iced water, butter, oil, toothpaste, or creams. Never pop blisters.',
        href: appLink('app1/books.html#cards/burn'),
        hrefLabel: 'Open full Burns card'
      },
      bushfire: {
        id: 'bushfire',
        kicker: nz ? 'WILDFIRE / FENZ · LEAVE EARLY' : 'BUSHFIRE / AFDRS · LEAVE EARLY',
        title: 'Bushfire / Wildfire',
        sub: 'Leave early · solid shelter · natural fibres',
        accent: 't-red',
        badge: 'LEAVING EARLY IS SAFEST',
        steps: [
          '<b>Leaving early is the safest choice.</b> Check official fire alerts (' + (nz ? 'FENZ / Civil Defence' : 'AFDRS / state fire service') + ') and emergency radio. Take go-bag, medicines, and pets; drive away from the fire, never into smoke.',
          'If trapped and unable to leave safely: shelter inside a <b>solid building</b> before the fire front arrives. Close all doors and windows, fill baths/sinks with water, and stay low away from windows.',
          'Wear <b>long cotton or wool clothing</b> (never synthetics), sturdy boots, and cover mouth/nose. After the front passes, check carefully for embers. Call <b>' + em + '</b> if life is threatened.'
        ],
        dont: '<b>DO NOT:</b> Never drive into thick smoke or towards a fire front. Never shelter in an open paddock, shed, or water tank.',
        href: appLink(nz ? 'app1/books.html#nz/fire' : 'app1/books.html#cards/bushfire'),
        hrefLabel: 'Open full Bushfire card'
      },
      lost: {
        id: 'lost',
        kicker: 'EXPOSURE · LOST / COLD / HEAT',
        title: 'Lost / Cold / Heat',
        sub: 'STOP stay put · warm core · cool heatstroke',
        accent: 't-sky',
        badge: 'STOP · SHELTER · SIGNAL',
        steps: [
          '<b>Lost (STOP):</b> Stop, Think, Observe, Plan. Stay put if anyone knows your route. Try SMS or <b>' + em + ' / 112</b>, lay out bright gear/SOS, and build wind/rain shelter before dark.',
          '<b>Cold / Hypothermia:</b> Get out of wind and wet, insulate from the ground, swap wet clothes for dry wool/synthetics, and warm the core (chest, armpits, groin). Handle gently; call <b>' + em + '</b> if confused, slurring, or drowsy.',
          '<b>Heatstroke (Life-Threatening):</b> Very hot skin + confusion, slurred speech, or collapse = call <b>' + em + '</b> now. Cool aggressively immediately (cold water immersion up to neck, or drench with water + fan hard + ice packs to neck, armpits, groin).'
        ],
        dont: '<b>DO NOT:</b> Hypothermia: never rub limbs, use hot baths, or give alcohol. Heatstroke: never give paracetamol or aspirin. Lost: never keep walking in the dark.',
        href: appLink('app1/books.html#cards/lost'),
        hrefLabel: 'Open Lost & Exposure cards',
        gpsBtn: true
      }
    };
  }

  var DRSABCD = [
    ['D', 'Danger', 'Check for danger to you, bystanders, and the injured person (traffic, power, fire, water).'],
    ['R', 'Response', 'Shout loudly and squeeze their shoulders: "Can you hear me? Squeeze my hand."'],
    ['S', 'Send for help', 'Call 000 (AU) / 111 (NZ) / 112 on speaker now. Send someone for an AED (defibrillator).'],
    ['A', 'Airway', 'Open mouth, clear visible fluid/obstruction; tilt head back and lift chin (neutral for babies).'],
    ['B', 'Breathing', 'Look, listen, and feel for normal breathing up to 10s. Occasional gasping is NOT normal breathing.'],
    ['C', 'CPR (110 BPM)', 'Push hard & fast in centre of chest: 1/3 depth (>5 cm adults), 100–120/min. 30 pushes : 2 breaths (or Hands-Only).'],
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

  function setWakeNote(msg, ok) {
    cprState.wakeNote = msg || '';
    var el = document.getElementById('enWakeNote');
    if (!el) return;
    if (!msg) { el.hidden = true; el.textContent = ''; return; }
    el.hidden = false;
    el.className = 'en-wake-note' + (ok ? ' ok' : ' warn');
    el.textContent = msg;
  }

  function requestWakeLock() {
    if (!('wakeLock' in navigator) || !navigator.wakeLock || typeof navigator.wakeLock.request !== 'function') {
      setWakeNote('Screen Wake Lock is not supported by this browser — keep screen awake manually during CPR.', false);
      return;
    }
    try {
      navigator.wakeLock.request('screen').then(function (sentinel) {
        if (!cprState.running) {
          try { sentinel.release(); } catch (e) { }
          return;
        }
        cprState.wakeLock = sentinel;
        setWakeNote('Screen Wake Lock active — screen kept awake during CPR.', true);
        if (sentinel && sentinel.addEventListener) {
          sentinel.addEventListener('release', function () {
            if (cprState.wakeLock === sentinel) cprState.wakeLock = null;
          });
        }
      }, function () {
        setWakeNote('Could not lock screen awake — tap screen periodically so your phone does not sleep during CPR.', false);
      });
    } catch (e) {
      setWakeNote('Screen Wake Lock unavailable — keep screen awake manually during CPR.', false);
    }
  }

  function releaseWakeLock() {
    if (cprState.wakeLock) {
      try { cprState.wakeLock.release(); } catch (e) { }
      cprState.wakeLock = null;
    }
    setWakeNote('', false);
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
    var ring = document.getElementById('enCprRing');
    var num = document.getElementById('enCprNum');
    var lbl = document.getElementById('enCprLbl');
    var elTime = document.getElementById('enCprTime');
    var elCycles = document.getElementById('enCprCycles');
    var elTotal = document.getElementById('enCprTotal');
    var btn = document.getElementById('enCprToggle');
    if (!ring) return;

    if (cprState.phase === 'breaths') {
      num.textContent = '2';
      lbl.textContent = 'GIVE BREATHS';
    } else {
      num.textContent = String(cprState.mode === '30:2' ? cprState.beatInCycle : cprState.totalCompressions);
      lbl.textContent = cprState.running ? 'PUSH 1/3 DEPTH' : (cprState.elapsedMs > 0 ? 'PAUSED · TIME KEPT' : 'READY · 110 BPM');
    }
    var curElapsed = cprState.running ? (Date.now() - cprState.startTime) : cprState.elapsedMs;
    if (elTime) elTime.textContent = fmtMMSS(curElapsed);
    if (elCycles) elCycles.textContent = String(cprState.cycles);
    if (elTotal) elTotal.textContent = String(cprState.totalCompressions);
    if (btn) {
      btn.textContent = cprState.running ? 'STOP CPR METRONOME' : (cprState.elapsedMs > 0 ? 'RESUME 110 BPM CPR METRONOME' : 'START 110 BPM CPR METRONOME');
      btn.classList.toggle('running', cprState.running);
      btn.setAttribute('aria-pressed', cprState.running ? 'true' : 'false');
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
    cprState.beatTimer = setInterval(cprTick, INTERVAL_MS);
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
    if (cprState.beatTimer) { clearInterval(cprState.beatTimer); cprState.beatTimer = null; }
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
    var noteEl = document.getElementById('enGpsNote');
    var note = noteEl ? toPlainAscii(noteEl.value) : '';
    var country = isNZ() ? 'NZ (111)' : 'AU (000)';
    var loc = (gpsData.lat != null && gpsData.lon != null)
      ? (gpsData.lat.toFixed(5) + ', ' + gpsData.lon.toFixed(5) + ' (' + toDMS(gpsData.lat, true) + ' ' + toDMS(gpsData.lon, false) + ', +/-' + Math.round(gpsData.acc || 0) + 'm, fixed ' + (gpsData.ts || fmtHHMM()) + ')')
      : 'GPS unavailable - see landmark note';
    return toPlainAscii('EMERGENCY HELP NEEDED [' + country + ']. Location: ' + loc + (note ? ' | Details: ' + note : '') + '. Please call emergency services if I lose signal.');
  }

  function renderGpsBox() {
    var out = document.getElementById('enGpsOut');
    var smsBtn = document.getElementById('enGpsSmsLink');
    if (!out) return;
    if (gpsData.lat != null && gpsData.lon != null) {
      out.innerHTML =
        '<b>Decimal:</b> ' + gpsData.lat.toFixed(5) + ', ' + gpsData.lon.toFixed(5) + '<br>' +
        '<b>DMS:</b> ' + toDMS(gpsData.lat, true) + ' &nbsp; ' + toDMS(gpsData.lon, false) + '<br>' +
        '<b>Accuracy:</b> +/-' + Math.round(gpsData.acc || 0) + ' m &nbsp; <b>Captured:</b> ' + (gpsData.ts || fmtHHMM()) +
        (gpsData.alt != null ? ' &nbsp; <b>Altitude:</b> ' + Math.round(gpsData.alt) + ' m' : '') + '<br>' +
        '<b>SMS Preview (plain ASCII):</b> ' + buildSmsText().replace(/</g, '&lt;');
    } else if (gpsData.err) {
      out.innerHTML =
        '<b>GPS status:</b> ' + gpsData.err + '<br>' +
        '<span>Your phone GPS receiver works without mobile signal outdoors with clear sky. If location access is blocked or indoors, type your nearest road, mile marker, or landmark below to prepare an SMS-ready message.</span><br>' +
        '<b>SMS Preview (plain ASCII):</b> ' + buildSmsText().replace(/</g, '&lt;');
    } else {
      out.innerHTML = 'Tap <b>Get My GPS Coordinates</b> to read your device GPS chip offline (zero mobile data required, up to 60 s cold-fix timeout).<br><b>SMS Preview (plain ASCII):</b> ' + buildSmsText().replace(/</g, '&lt;');
    }
    if (smsBtn) {
      smsBtn.setAttribute('href', 'sms:?body=' + encodeURIComponent(buildSmsText()));
    }
  }

  function copyText(txt, statusLabel) {
    var st = document.getElementById('enGpsStatus');
    function done(ok) {
      if (st) st.textContent = ok ? statusLabel : 'Copy failed — long-press the coordinates box above to copy.';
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
    if (!navigator.geolocation) {
      gpsData = { lat: null, lon: null, acc: null, alt: null, ts: null, err: 'Geolocation is not supported by this browser.' };
      renderGpsBox();
      if (st) st.textContent = 'Use the landmark field below for an SMS-ready message.';
      return;
    }
    if (st) st.textContent = 'Reading device GPS chip (up to 60 s cold-fix outdoors, works offline)...';
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        gpsData = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          acc: pos.coords.accuracy,
          alt: pos.coords.altitude,
          ts: fmtHHMM(new Date()),
          err: null
        };
        renderGpsBox();
        if (st) st.textContent = 'GPS locked at ' + gpsData.ts + ' (+/-' + Math.round(gpsData.acc || 0) + ' m). Ready to copy or SMS.';
      },
      function (err) {
        var msg = 'Location unavailable.';
        if (err && err.code === 1) msg = 'Location permission denied - enable Location in browser/phone settings or enter your landmark below.';
        else if (err && err.code === 2) msg = 'GPS signal unavailable indoors - step into clear sky or enter your landmark below.';
        else if (err && err.code === 3) msg = 'GPS timed out (60 s) - move away from thick cover and try again, or enter your landmark below.';
        /* Clear stale coordinates so an old fix is never mistaken for current location */
        gpsData = { lat: null, lon: null, acc: null, alt: null, ts: null, err: msg };
        renderGpsBox();
        if (st) st.textContent = 'Stale coordinates cleared. Enter nearest road or landmark below for SMS.';
      },
      { enableHighAccuracy: true, timeout: 60000, maximumAge: 30000 }
    );
  }

  /* ---------- Build Overlay DOM ---------- */
  var overlay = null;
  var activeCardId = 'bleed';
  var activeTab = 'triage';
  var drsTicks = {};

  function renderCard(id) {
    activeCardId = id || 'bleed';
    var cards = getCards();
    var c = cards[activeCardId] || cards.bleed;
    var box = document.getElementById('enActionCard');
    if (!box) return;

    document.querySelectorAll('.en-tile[data-en-card]').forEach(function (b) {
      b.setAttribute('aria-expanded', b.getAttribute('data-en-card') === activeCardId ? 'true' : 'false');
    });

    var stepsHtml = c.steps.map(function (s, idx) {
      return '<li><span class="en-step-n">' + (idx + 1) + '</span><span>' + s + '</span></li>';
    }).join('');

    box.innerHTML =
      '<div class="en-card-head"><h3>' + c.title + '</h3><span class="en-badge">' + c.badge + '</span></div>' +
      '<ol class="en-steps">' + stepsHtml + '</ol>' +
      '<div class="en-dont">' + c.dont + '</div>' +
      '<div class="en-card-actions">' +
      '<a class="en-btn primary" href="tel:' + emNum() + '">Call ' + emNum() + ' (' + (isNZ() ? 'NZ' : 'AU') + ')</a>' +
      (c.cprBtn ? '<button type="button" class="en-btn amber" data-en-tab="cpr">Open 110 BPM CPR Metronome</button>' : '') +
      (c.gpsBtn ? '<button type="button" class="en-btn ok" data-en-tab="gps">Open Offline GPS / SMS Card</button>' : '') +
      '<a class="en-btn" href="' + c.href + '">' + c.hrefLabel + ' →</a>' +
      '</div>';
  }

  function renderDrs() {
    var list = document.getElementById('enDrsList');
    if (!list) return;
    list.innerHTML = DRSABCD.map(function (row, i) {
      var done = !!drsTicks[i];
      return '<button type="button" class="en-drs-item' + (done ? ' done' : '') + '" data-en-drs="' + i + '" aria-pressed="' + (done ? 'true' : 'false') + '">' +
        '<span class="en-drs-key">' + (done ? '✓' : row[0]) + '</span>' +
        '<span><b>' + row[1] + '</b><small>' + row[2] + '</small></span>' +
        '</button>';
    }).join('');
  }

  function switchTab(tab) {
    activeTab = tab;
    if (!overlay) return;
    overlay.querySelectorAll('[data-en-tab].en-tab').forEach(function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-en-tab') === tab ? 'true' : 'false');
    });
    overlay.querySelectorAll('.en-view').forEach(function (v) {
      v.hidden = v.getAttribute('data-en-view') !== tab;
    });
    if (tab === 'gps') renderGpsBox();
  }

  function buildOverlay() {
    if (overlay) return overlay;
    if (!document.body) return null;
    var nz = isNZ();
    var cards = getCards();
    var tileOrder = ['bleed', 'choke', 'snake', 'burn', 'bushfire', 'lost'];
    var tilesHtml = tileOrder.map(function (k) {
      var c = cards[k];
      return '<button type="button" class="en-tile ' + c.accent + '" data-en-card="' + c.id + '" aria-expanded="' + (k === activeCardId ? 'true' : 'false') + '">' +
        '<span class="en-tile-k">' + c.kicker + '</span>' +
        '<b>' + c.title + '</b>' +
        '<small>' + c.sub + '</small>' +
        '</button>';
    }).join('');

    var auStrip =
      '<div class="en-num-group">' +
      '<span class="en-num-tag">AU</span>' +
      '<a class="en-call-btn' + (nz ? '' : ' primary') + '" href="tel:000">000 / 112</a>' +
      '<a class="en-call-btn" href="tel:131126">Poisons 13 11 26</a>' +
      '<a class="en-call-btn" href="tel:132500">SES 132 500</a>' +
      '</div>';
    var nzStrip =
      '<div class="en-num-group">' +
      '<span class="en-num-tag">NZ</span>' +
      '<a class="en-call-btn' + (nz ? ' primary' : '') + '" href="tel:111">111 / 112</a>' +
      '<a class="en-call-btn" href="tel:0800764766">Poisons 0800 764 766</a>' +
      '</div>';

    overlay = document.createElement('div');
    overlay.id = 'enOverlay';
    overlay.className = 'en-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'enOverlayTitle');
    overlay.hidden = true;

    overlay.innerHTML =
      '<div class="en-panel">' +
      '  <div class="en-head">' +
      '    <div class="en-head-title">' +
      '      <span class="en-fab-dot" aria-hidden="true"></span>' +
      '      <div><h2 id="enOverlayTitle">Emergency Now · Panic Triage</h2><small>100% Offline · AU + NZ Verified ANZCOR &amp; Civil Defence Steps</small></div>' +
      '    </div>' +
      '    <button type="button" class="en-close" id="enCloseBtn" aria-label="Close Emergency Now">Close ✕</button>' +
      '  </div>' +
      '  <div class="en-numstrip" aria-label="Australia and New Zealand emergency phone numbers">' +
      (nz ? nzStrip + auStrip : auStrip + nzStrip) +
      '  </div>' +
      '  <div class="en-tabs" role="tablist" aria-label="Emergency tools">' +
      '    <button type="button" class="en-tab" role="tab" data-en-tab="triage" aria-selected="true">6-Tile Triage</button>' +
      '    <button type="button" class="en-tab en-tab-cpr" role="tab" data-en-tab="cpr" aria-selected="false">110 BPM CPR</button>' +
      '    <button type="button" class="en-tab" role="tab" data-en-tab="tsunami" aria-selected="false">Tsunami</button>' +
      '    <button type="button" class="en-tab" role="tab" data-en-tab="gps" aria-selected="false">Offline GPS / SMS</button>' +
      '  </div>' +
      '  <div class="en-body">' +
      '    <section class="en-view" data-en-view="triage">' +
      '      <div class="en-tiles" aria-label="Six instant emergency cards">' + tilesHtml + '</div>' +
      '      <div class="en-card" id="enActionCard" aria-live="polite"></div>' +
      '    </section>' +
      '    <section class="en-view" data-en-view="cpr" hidden>' +
      '      <div class="en-cpr-grid">' +
      '        <div class="en-cpr-box">' +
      '          <p class="en-cpr-rule"><b>ANZCOR Target:</b> 30 compressions : 2 breaths (or Hands-Only) at <b>100–120/min (110 BPM)</b>, pushing <b>1/3 chest depth</b> (&gt;5 cm adults). Allow full recoil. Call <b>000 (AU)</b> / <b>111 (NZ)</b> on speaker &amp; get an AED.</p>' +
      '          <div class="en-cpr-stage">' +
      '            <div class="en-pulse-ring" id="enCprRing">' +
      '              <span class="en-pulse-num" id="enCprNum">0</span>' +
      '              <span class="en-pulse-lbl" id="enCprLbl">READY · 110 BPM</span>' +
      '            </div>' +
      '            <div class="en-cpr-metrics">' +
      '              <div class="en-metric"><small>Elapsed</small><b id="enCprTime">00:00</b></div>' +
      '              <div class="en-metric"><small>Target Rate</small><b>110 BPM</b></div>' +
      '              <div class="en-metric"><small>Cycles</small><b id="enCprCycles">0</b></div>' +
      '              <div class="en-metric"><small>Pushes</small><b id="enCprTotal">0</b></div>' +
      '            </div>' +
      '          </div>' +
      '          <div class="en-cpr-controls">' +
      '            <button type="button" class="en-cpr-mainbtn" id="enCprToggle" aria-pressed="false">START 110 BPM CPR METRONOME</button>' +
      '            <div class="en-wake-note" id="enWakeNote" aria-live="polite" hidden></div>' +
      '            <div class="en-cpr-mode-row" role="group" aria-label="CPR pacing mode">' +
      '              <button type="button" class="en-mode-btn" data-cpr-mode="30:2" aria-pressed="true">30:2 (30 pushes : 2 breaths)</button>' +
      '              <button type="button" class="en-mode-btn" data-cpr-mode="hands" aria-pressed="false">Hands-Only (Continuous)</button>' +
      '            </div>' +
      '            <div class="en-cpr-subrow">' +
      '              <button type="button" class="en-btn" id="enCprMute" aria-pressed="false">Sound: ON</button>' +
      '              <button type="button" class="en-btn" id="enCprReset">Reset Timer</button>' +
      '              <a class="en-btn" href="' + appLink('app1/books.html#cards/cpr') + '">Full CPR Card →</a>' +
      '            </div>' +
      '          </div>' +
      '        </div>' +
      '        <div class="en-drs">' +
      '          <h3>ANZCOR DRSABCD Checklist (Tap to tick)</h3>' +
      '          <div class="en-drs-list" id="enDrsList"></div>' +
      '        </div>' +
      '      </div>' +
      '    </section>' +
      '    <section class="en-view" data-en-view="tsunami" hidden>' +
      '      <div class="en-tsunami-hero">' +
      '        <h3>Long or Strong, Get Gone!</h3>' +
      '        <p style="margin:0;font-size:1rem;line-height:1.45">Near any coast: if an earthquake lasts <b>longer than 1 minute</b> OR is <b>hard to stand up in</b>, or the sea suddenly rises, falls, or roars — <b>evacuate immediately on foot or bike</b>. Do NOT wait for sirens or phone alerts.</p>' +
      '        <div class="en-tsunami-split">' +
      (nz
        ? '<div class="en-tstat en-tstat-active"><span class="en-tstat-k">NEW ZEALAND · CIVIL DEFENCE</span><b>Leave ALL tsunami evacuation zones</b><span>Leave ALL tsunami evacuation zones immediately — move as high or as far inland as you can (Long or Strong, Get Gone).</span></div>' +
          '<div class="en-tstat"><span class="en-tstat-k">AUSTRALIA · BOM / SES</span><b>10 m+ high or 1 km+ inland</b><span>At least 10 m above sea level or 1 km inland (BOM/SES).</span></div>'
        : '<div class="en-tstat en-tstat-active"><span class="en-tstat-k">AUSTRALIA · BOM / SES</span><b>10 m+ high or 1 km+ inland</b><span>At least 10 m above sea level or 1 km inland (BOM/SES).</span></div>' +
          '<div class="en-tstat"><span class="en-tstat-k">NEW ZEALAND · CIVIL DEFENCE</span><b>Leave ALL tsunami evacuation zones</b><span>Leave ALL tsunami evacuation zones immediately — move as high or as far inland as you can (Long or Strong, Get Gone).</span></div>') +
      '        </div>' +
      '      </div>' +
      '      <ol class="en-steps">' +
      '        <li><span class="en-step-n">1</span><span><b>Drop, Cover, and Hold</b> until the shaking stops.</span></li>' +
      '        <li><span class="en-step-n">2</span><span><b>Move immediately on foot or bike:</b> in <b>Australia (BOM/SES)</b> reach at least <b>10 m above sea level or 1 km inland</b>; in <b>New Zealand</b> leave <b>ALL tsunami evacuation zones</b> immediately — move as high or as far inland as you can (Long or Strong, Get Gone). Roads will jam. If trapped with no high ground, climb to upper floors of a solid concrete building.</span></li>' +
      '        <li><span class="en-step-n">3</span><span><b>Stay high until official all-clear</b> from local Civil Defence (NZ) or BOM / SES (AU). Stay away from beaches, harbours, estuaries, and rivers for at least <b>24 hours</b> — waves arrive for hours and the first wave is often not the largest.</span></li>' +
      '      </ol>' +
      '      <div class="en-card-actions">' +
      '        <a class="en-btn primary" href="tel:' + emNum() + '">Call ' + emNum() + '</a>' +
      '        <a class="en-btn" href="' + appLink('app1/index.html#/r/nz/tsunami') + '">Open Full NZ/AU Tsunami Guide →</a>' +
      '      </div>' +
      '    </section>' +
      '    <section class="en-view" data-en-view="gps" hidden>' +
      '      <div class="en-gps-card">' +
      '        <h3 style="margin:0 0 6px;font:800 1.2rem/1.2 var(--en-disp)">Offline GPS Lat/Lon &amp; SMS-Ready Location</h3>' +
      '        <p style="margin:0 0 12px;color:var(--en-ink2);font-size:0.94rem">Device GPS satellites work with <b>zero mobile data or Wi-Fi</b> outdoors. A plain SMS can often punch through weak signal when voice calls fail.</p>' +
      '        <button type="button" class="en-btn primary" id="enGpsGet" style="width:100%">Get My GPS Coordinates (Offline)</button>' +
      '        <div class="en-gps-out" id="enGpsOut" aria-live="polite"></div>' +
      '        <label for="enGpsNote" style="display:block;font-weight:800;font-size:0.88rem">Optional note / nearest road or landmark (for SMS):</label>' +
      '        <input type="text" id="enGpsNote" class="en-gps-note" placeholder="e.g. 2 people, snakebite on left calf, near creek bridge">' +
      '        <div class="en-card-actions">' +
      '          <button type="button" class="en-btn amber" id="enGpsCopyCoord">Copy Lat/Lon</button>' +
      '          <button type="button" class="en-btn ok" id="enGpsCopySms">Copy SMS Text</button>' +
      '          <a class="en-btn" id="enGpsSmsLink" href="sms:">Open SMS App →</a>' +
      '        </div>' +
      '        <p class="en-gps-status" id="enGpsStatus" aria-live="polite"></p>' +
      '      </div>' +
      '    </section>' +
      '  </div>' +
      '</div>';

    document.body.appendChild(overlay);
    renderCard(activeCardId);
    renderDrs();
    renderGpsBox();

    /* Event delegation inside overlay */
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.closest('#enCloseBtn')) {
        closeOverlay();
        return;
      }
      var tabBtn = e.target.closest('[data-en-tab]');
      if (tabBtn) {
        switchTab(tabBtn.getAttribute('data-en-tab'));
        return;
      }
      var tileBtn = e.target.closest('[data-en-card]');
      if (tileBtn) {
        renderCard(tileBtn.getAttribute('data-en-card'));
        var ac = document.getElementById('enActionCard');
        if (ac && ac.scrollIntoView) ac.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      var drsBtn = e.target.closest('[data-en-drs]');
      if (drsBtn) {
        var idx = drsBtn.getAttribute('data-en-drs');
        drsTicks[idx] = !drsTicks[idx];
        renderDrs();
        return;
      }
      if (e.target.closest('#enCprToggle')) {
        if (cprState.running) stopCpr(false); else startCpr();
        return;
      }
      if (e.target.closest('#enCprReset')) {
        resetCpr();
        return;
      }
      var deepLink = e.target.closest('a[href]');
      if (deepLink) {
        var href = deepLink.getAttribute('href') || '';
        if (href && !/^(tel:|sms:)/i.test(href)) {
          closeOverlay();
        }
        return;
      }
      var modeBtn = e.target.closest('[data-cpr-mode]');
      if (modeBtn) {
        cprState.mode = modeBtn.getAttribute('data-cpr-mode');
        overlay.querySelectorAll('[data-cpr-mode]').forEach(function (b) {
          b.setAttribute('aria-pressed', b.getAttribute('data-cpr-mode') === cprState.mode ? 'true' : 'false');
        });
        cprState.phase = 'push';
        cprState.beatInCycle = 0;
        updateCprUI(null);
        return;
      }
      if (e.target.closest('#enCprMute')) {
        cprState.muted = !cprState.muted;
        var mb = document.getElementById('enCprMute');
        if (mb) {
          mb.textContent = cprState.muted ? 'Sound: MUTED' : 'Sound: ON';
          mb.setAttribute('aria-pressed', cprState.muted ? 'true' : 'false');
        }
        return;
      }
      if (e.target.closest('#enGpsGet')) {
        requestGps();
        return;
      }
      if (e.target.closest('#enGpsCopyCoord')) {
        var txt = (gpsData.lat != null && gpsData.lon != null)
          ? (gpsData.lat.toFixed(5) + ', ' + gpsData.lon.toFixed(5))
          : 'GPS unavailable — ' + (document.getElementById('enGpsNote').value.trim() || 'no landmark entered');
        copyText(txt, 'Coordinates copied to clipboard.');
        return;
      }
      if (e.target.closest('#enGpsCopySms')) {
        copyText(buildSmsText(), 'SMS-ready emergency message copied.');
        return;
      }
    });

    var noteInput = overlay.querySelector('#enGpsNote');
    if (noteInput) noteInput.addEventListener('input', renderGpsBox);

    return overlay;
  }

  var lastFocusedEl = null;

  function getFocusableInOverlay() {
    if (!overlay) return [];
    var sel = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.prototype.slice.call(overlay.querySelectorAll(sel)).filter(function (el) {
      return !el.hidden && el.offsetParent !== null;
    });
  }

  function openOverlay(tab, cardId) {
    if (!buildOverlay()) return;
    lastFocusedEl = document.activeElement;
    if (cardId) renderCard(cardId);
    switchTab(tab || 'triage');
    overlay.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    var closeBtn = document.getElementById('enCloseBtn');
    if (closeBtn) try { closeBtn.focus(); } catch (e) { }
  }

  function closeOverlay() {
    if (!overlay) return;
    stopCpr(false);
    overlay.hidden = true;
    document.documentElement.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      try { lastFocusedEl.focus(); } catch (e) { }
      lastFocusedEl = null;
    }
  }

  document.addEventListener('keydown', function (e) {
    if (!overlay || overlay.hidden) return;
    if (e.key === 'Escape') {
      closeOverlay();
      return;
    }
    if (e.key === 'Tab') {
      var list = getFocusableInOverlay();
      if (!list.length) return;
      var first = list[0], last = list[list.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !overlay.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last || !overlay.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });

  /* Expose global API for hub buttons and any page */
  window.SKEmergencyNow = {
    open: openOverlay,
    close: closeOverlay,
    startCpr: function () { openOverlay('cpr'); startCpr(); },
    stopCpr: function () { stopCpr(false); },
    resetCpr: function () { resetCpr(); }
  };

  /* Bind any [data-emergency-now] trigger buttons on the page, and inject persistent FAB on sub-app screens */
  function mount() {
    if (!document.body) return;
    document.addEventListener('click', function (e) {
      var trig = e.target.closest && e.target.closest('[data-emergency-now]');
      if (!trig) return;
      e.preventDefault();
      var tab = trig.getAttribute('data-en-open-tab') || 'triage';
      var card = trig.getAttribute('data-en-open-card') || '';
      openOverlay(tab, card);
    });

    /* Sub-app pages (app1..app5) get the persistent 1-Tap EMERGENCY NOW floating button */
    if (!isHub && !document.getElementById('enFabBtn')) {
      var fab = document.createElement('button');
      fab.id = 'enFabBtn';
      fab.type = 'button';
      var isHunt = /\/hunt\.html$/i.test(path);
      fab.className = 'en-fab' + (isHunt ? ' en-fab-hunt' : '');
      fab.setAttribute('data-emergency-now', '1');
      fab.setAttribute('aria-label', 'Open Emergency Now panic triage and 110 BPM CPR metronome');
      fab.innerHTML = '<span class="en-fab-dot" aria-hidden="true"></span><span>Emergency Now</span>';
      document.body.appendChild(fab);
      if (document.body.classList) document.body.classList.add('has-en-fab');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
