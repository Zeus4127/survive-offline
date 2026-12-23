/* app_tools.js: People & Groups calculators and checklists (shared engine: Kit.calc / Kit.checklist in kit.js).
   They show on the Tools page, and inside a chapter with <div data-calc="id"></div> or <div data-list="id"></div>.
   Soap: standard published NaOH saponification values (g of NaOH per g of oil). */
(function () {
  function r1(n) { return Math.round(n * 10) / 10; }
  function r2(n) { return Math.round(n * 100) / 100; }
  function big(n) { return Math.abs(n) >= 100 ? Math.round(n).toLocaleString('en-AU') : r1(n); }
  var CONV = [['cm_in', 'cm → inches', 1 / 2.54, 'in'], ['in_cm', 'inches → cm', 2.54, 'cm'], ['m_ft', 'metres → feet', 3.281, 'ft'], ['ft_m', 'feet → metres', 0.3048, 'm'],
    ['km_mi', 'km → miles', 0.6214, 'miles'], ['mi_km', 'miles → km', 1.609, 'km'], ['kg_lb', 'kg → pounds', 2.205, 'lb'], ['lb_kg', 'pounds → kg', 0.4536, 'kg'],
    ['g_oz', 'grams → ounces', 0.03527, 'oz'], ['oz_g', 'ounces → grams', 28.35, 'g'], ['l_usgal', 'litres → US gallons', 0.2642, 'US gal'], ['usgal_l', 'US gallons → litres', 3.785, 'L'],
    ['ukgal_l', 'imperial gallons → litres', 4.546, 'L'], ['ha_ac', 'hectares → acres', 2.471, 'acres'], ['ac_ha', 'acres → hectares', 0.4047, 'ha'], ['c_f', '°C → °F', 0, '°F'], ['f_c', '°F → °C', 0, '°C']];
  var SAP = { olive: 0.1353, coconut: 0.1830, tallow: 0.1428, lard: 0.1410, canola: 0.1240, sunflower: 0.1358, castor: 0.1286 };
  window.APP_TOOLS = {
    trackers: [
      { id: 'people', t: 'People register (census)', note: 'Everyone in the group or settlement. Kept on this phone only; also keep a paper copy.', sort: 'name',
        fields: [{ id: 'name', label: 'Name' }, { id: 'age', label: 'Age', type: 'number' }, { id: 'house', label: 'Household' }, { id: 'skills', label: 'Skills' }, { id: 'needs', label: 'Needs or health notes' }] },
      { id: 'roster', t: 'Work and watch roster', note: 'Who does which job, and when. Past dates show as Due.', sort: 'when', warnDate: 'when',
        fields: [{ id: 'when', label: 'Date', type: 'date', today: true }, { id: 'job', label: 'Job or watch' }, { id: 'who', label: 'Who' }, { id: 'hrs', label: 'Hours', type: 'number' }] },
      { id: 'ledger', t: 'Barter and credit ledger', note: 'Every swap or credit: what was given and received. Totals of hours show at the top.',
        fields: [{ id: 'when', label: 'Date', type: 'date', today: true }, { id: 'who', label: 'With' }, { id: 'gave', label: 'We gave' }, { id: 'got', label: 'We got' }, { id: 'owed', label: 'Hours still owed', type: 'number' }] },
      { id: 'decisions', t: 'Decisions log', note: 'What was decided, who does it, by when.',
        fields: [{ id: 'when', label: 'Date', type: 'date', today: true }, { id: 'what', label: 'Decision' }, { id: 'who', label: 'Who' }, { id: 'by', label: 'By when', type: 'date' }] },
      { id: 'wx', t: 'Weather diary', note: 'Read at 9 am. After a year this tells you your frost dates and wet months.',
        fields: [{ id: 'when', label: 'Date', type: 'date', today: true }, { id: 'rain', label: 'Rain', type: 'number', unit: 'mm' }, { id: 'min', label: 'Min', type: 'number', unit: '°C' }, { id: 'max', label: 'Max', type: 'number', unit: '°C' }, { id: 'notes', label: 'Wind, cloud, frost' }] },
      { id: 'incidents', t: 'Incident and gate log', note: 'Visitors, incidents, anything unusual.',
        fields: [{ id: 'when', label: 'Date', type: 'date', today: true }, { id: 'time', label: 'Time' }, { id: 'what', label: 'What happened' }, { id: 'who', label: 'Recorded by' }] }
    ],
    flows: [
      { id: 'worried', icon: '💛', t: 'Worried about someone\'s mental state', note: 'One question at a time. If in doubt, call Lifeline 13 11 14 (24 hours) or 000.', start: 'm1',
        nodes: {
          m1: { q: 'Are they in danger right now: hurting themselves, saying they will, or have the means with them?', opts: [['Yes', 'now'], ['No', 'm2']] },
          now: { end: 'red', a: '<b>Call 000 now.</b> Stay with them, keep calm, remove anything they could use to hurt themselves if you can do it safely. <a href="books.html#quick/suicide">What to do</a>' },
          m2: { q: 'Have they talked about suicide, giving things away, or feeling like a burden?', opts: [['Yes', 'ask'], ['No', 'm3']] },
          ask: { end: 'red', a: '<b>Ask them directly and get help today.</b> "Are you thinking about killing yourself?" Then call Lifeline 13 11 14 or the Suicide Call Back Service 1300 659 467 together. <a href="books.html#mind/mind-early">How to help</a>' },
          m3: { q: 'For more than 2 weeks: not sleeping or eating, not coping with daily jobs, drinking much more, or very withdrawn?', opts: [['Yes', 'gp'], ['No', 'm4']] },
          gp: { end: 'amber', a: '<b>Help them see a GP or counsellor this week.</b> Beyond Blue 1300 22 4636 can talk it through now. <a href="books.html#mind/mind-long">Depression, anxiety and trauma</a>' },
          m4: { end: 'green', a: '<b>Probably a normal reaction to a hard time.</b> Check in daily, keep routines, share meals and jobs. Start this helper again if things change. <a href="books.html#mind/mind-early">Normal reactions</a>' }
        } },
      { id: 'stayleave', icon: '🚗', t: 'Should we stay or leave?', note: 'Official warnings always come first. Leaving early is almost always safer than leaving late.', start: 's1',
        nodes: {
          s1: { q: 'Have police, fire or SES told your area to leave, or is the warning "Emergency Warning"?', opts: [['Yes', 'go'], ['No', 's2']] },
          go: { end: 'red', a: '<b>Leave now</b> by the safest route you know. Take people, pets, medicines and the grab bag. <a href="xapp:1/survive.html#/g/disaster">Disasters (Survive &amp; Hunt)</a>' },
          s2: { q: 'Is the danger getting closer or worse, or could roads be cut soon?', opts: [['Yes', 's3'], ['No / not sure', 's4']] },
          s3: { q: 'Is anyone here very young, old, sick, disabled, or without transport?', opts: [['Yes', 'goearly'], ['No', 'goearly2']] },
          goearly: { end: 'red', a: '<b>Move them out now</b>, while it is still easy. The others can follow. <a href="books.html#rules/decide">Household plan</a>' },
          goearly2: { end: 'amber', a: '<b>Get ready to leave now</b>: car packed and pointed out, fuel, plan where you will go. Leave at the first sign it is getting worse.' },
          s4: { end: 'green', a: '<b>Stay alert.</b> Watch official warnings (ABC radio, your state emergency app), keep the plan and grab bag ready, check again every hour.' }
        } },
      { id: 'licence', icon: '⚖️', t: 'Do I need a licence for this?', note: 'A quick guide only: laws differ by state. Check the official site.', start: 'l1',
        nodes: {
          l1: { q: 'What is it?', opts: [['A firearm', 'gun'], ['Electrical, gas or plumbing work', 'trade'], ['A radio', 'radio'], ['A boat or fishing', 'boat'], ['Animals or bees', 'animal'], ['Burning off', 'fire']] },
          gun: { end: 'red', a: '<b>Yes, always.</b> A licence, a genuine reason (never self-defence) and a permit for each firearm. <a href="books.html#laws/laws-all">Firearms licences</a>' },
          trade: { end: 'red', a: '<b>Yes: licensed tradie only</b> for fixed wiring, gas fitting and most plumbing. <a href="books.html#laws/laws-all">Water, land and building</a>' },
          radio: { end: 'amber', a: '<b>UHF CB: no licence.</b> Ham radio and marine VHF: yes. <a href="books.html#laws/laws-all">Radios</a>' },
          boat: { end: 'amber', a: '<b>Depends on your state.</b> Most powered boats need a licence (not in the NT); fishing licences vary. <a href="books.html#laws/laws-all">Boats and fishing table</a>' },
          animal: { end: 'amber', a: '<b>Often yes.</b> Livestock need a PIC; beekeepers register in most states; councils limit chickens. <a href="books.html#laws/laws-all">Animals and bees</a>' },
          fire: { end: 'amber', a: '<b>In fire season, yes: a permit.</b> Never on a Total Fire Ban day. <a href="books.html#laws/laws-all">Fire bans</a>' }
        } }
    ],
    syn: { sad: 'depression', depressed: 'depression', suicidal: 'suicide', stressed: 'stress', worry: 'anxiety', worried: 'anxiety', drunk: 'alcohol', grog: 'alcohol', booze: 'alcohol',
      gun: 'firearms', rifle: 'firearms', shotgun: 'firearms', guns: 'firearms', knife: 'knives', swap: 'barter', trading: 'barter', boss: 'leader', leader: 'leadership',
      argument: 'conflict', fight: 'conflict', lawyer: 'legal', law: 'laws', compass: 'south', direction: 'south', stars: 'southern', moon: 'moon', date: 'calendar',
      children: 'children', school: 'teaching', homeschool: 'teaching', candle: 'candles', glue: 'glue', bleach: 'bleach', cleaning: 'cleaners', ute: 'vehicle', ham: 'amateur', cb: 'uhf' },
    calcs: [
      { id: 'convert', icon: '⚖️', t: 'Unit converter', fields: [{ id: 'v', label: 'Amount', value: 10 }, { id: 'k', label: 'Convert', value: 'km_mi', options: CONV.map(function (c) { return [c[0], c[1]]; }) }],
        run: function (v) { var c = CONV.filter(function (x) { return x[0] === v.k; })[0]; var out = v.k === 'c_f' ? v.v * 9 / 5 + 32 : v.k === 'f_c' ? (v.v - 32) * 5 / 9 : v.v * c[2];
          return '<b>' + r2(out) + ' ' + c[3] + '</b>'; } },
      { id: 'ratio', icon: '🍰', t: 'Share by ratio', note: 'For mixes (1 part to 4 parts) or shares (2 : 1 : 1).',
        fields: [{ id: 't', label: 'Total amount', value: 20 }, { id: 'a', label: 'Parts A', value: 1 }, { id: 'b', label: 'Parts B', value: 4 }, { id: 'c', label: 'Parts C (0 if none)', value: 0 }],
        run: function (v) { var p = v.a + v.b + v.c; if (p <= 0) return 'Enter some parts.'; var u = v.t / p;
          return 'Each part is <b>' + r2(u) + '</b>. A gets <b>' + r2(u * v.a) + '</b>, B gets <b>' + r2(u * v.b) + '</b>' + (v.c ? ', C gets <b>' + r2(u * v.c) + '</b>' : '') + '.'; } },
      { id: 'percent', icon: '💯', t: 'Percentages and interest',
        fields: [{ id: 'amt', label: 'Amount', value: 1000, unit: '$' }, { id: 'rate', label: 'Rate', value: 10, unit: '% a year' }, { id: 'yrs', label: 'Years', value: 3 }],
        run: function (v) { var s = v.amt * v.rate / 100 * v.yrs, c = v.amt * Math.pow(1 + v.rate / 100, v.yrs) - v.amt;
          return v.rate + '% of ' + big(v.amt) + ' is <b>' + r2(v.amt * v.rate / 100) + '</b>. Over ' + v.yrs + ' years: simple interest <b>' + big(s) + '</b>, compound (yearly) <b>' + big(c) + '</b>. ' + (v.rate > 0 ? 'Doubles in about <b>' + r1(72 / v.rate) + ' years</b> (rule of 72).' : ''); } },
      { id: 'shadow', icon: '🌳', t: 'Height from a shadow', note: 'Measure both shadows at the same time.',
        fields: [{ id: 's', label: 'Stick height', value: 1, unit: 'm' }, { id: 'ss', label: 'Stick shadow', value: 1.5, unit: 'm' }, { id: 'ts', label: 'Tree or building shadow', value: 30, unit: 'm' }],
        run: function (v) { if (!v.ss) return 'Stick shadow cannot be 0.'; return 'Height is about <b>' + r1(v.ts * v.s / v.ss) + ' m</b>.'; } },
      { id: 'tank', icon: '🛢️', t: 'Tank, drum or box volume',
        fields: [{ id: 'sh', label: 'Shape', value: 'round', options: [['round', 'Round (tank, drum)'], ['box', 'Box or rectangle']] }, { id: 'a', label: 'Diameter (round) or length (box)', value: 3, unit: 'm' }, { id: 'b', label: 'Width (box only)', value: 1, unit: 'm' }, { id: 'h', label: 'Height or depth', value: 2, unit: 'm' }],
        run: function (v) { var m3 = v.sh === 'round' ? 3.1416 * v.a * v.a / 4 * v.h : v.a * v.b * v.h;
          return 'Holds about <b>' + big(m3 * 1000) + ' litres</b> (' + r2(m3) + ' m³). Full of water it weighs about ' + r1(m3) + ' tonnes.'; } },
      { id: 'lasts', icon: '📦', t: 'How long will it last?',
        fields: [{ id: 'have', label: 'Amount you have', value: 50, unit: 'kg, L or items' }, { id: 'use', label: 'Use per person per day', value: 0.2 }, { id: 'p', label: 'People', value: 4 }],
        run: function (v) { var d = v.use * v.p; if (!d) return 'Enter daily use.'; var days = v.have / d;
          return 'Lasts about <b>' + big(days) + ' days</b> (' + r1(days / 7) + ' weeks). Using ' + r2(d) + ' a day.'; } },
      { id: 'watts', icon: '🔋', t: '12 V battery: how long will it run?', note: 'Low-voltage battery systems only. Mains wiring is licensed work.',
        fields: [{ id: 'ah', label: 'Battery size', value: 100, unit: 'Ah' }, { id: 'v', label: 'Voltage', value: 12, unit: 'V' }, { id: 'dod', label: 'Battery type', value: 50, options: [[50, 'Lead-acid / AGM (use 50%)'], [80, 'Lithium (use 80%)']] },
          { id: 'w', label: 'Things running', value: 60, unit: 'watts' }, { id: 'h', label: 'Hours a day they run', value: 8 }],
        run: function (v) { var wh = v.ah * v.v * v.dod / 100, day = v.w * v.h; if (!day) return 'Enter watts and hours.';
          return 'Usable energy about <b>' + big(wh) + ' Wh</b>. You use ' + big(day) + ' Wh a day: about <b>' + r1(wh / day) + ' days</b> without charging. Current draw: ' + r1(v.w / v.v) + ' A.'; } },
      { id: 'dilute', icon: '🧂', t: 'Dilute a solution', note: 'Always add the strong chemical to the water, not water to it.',
        fields: [{ id: 'c1', label: 'Strength you have', value: 4, unit: '%' }, { id: 'c2', label: 'Strength you want', value: 0.1, unit: '%' }, { id: 'v2', label: 'Amount you want to make', value: 1000, unit: 'mL' }],
        run: function (v) { if (v.c2 > v.c1 || !v.c1) return 'You can only dilute down, not up.'; var a = v.v2 * v.c2 / v.c1;
          return 'Use <b>' + r1(a) + ' mL</b> of the strong one, made up to ' + big(v.v2) + ' mL with water (add ' + r1(v.v2 - a) + ' mL water).'; } },
      { id: 'lye', icon: '🧼', t: 'Soap lye calculator', note: 'Weigh in grams. Caustic soda (NaOH) for hard bars. Wear goggles and gloves.',
        fields: [{ id: 'olive', label: 'Olive oil', value: 500, unit: 'g' }, { id: 'coconut', label: 'Coconut oil', value: 300, unit: 'g' }, { id: 'tallow', label: 'Beef tallow', value: 200, unit: 'g' }, { id: 'lard', label: 'Lard', value: 0, unit: 'g' },
          { id: 'canola', label: 'Canola oil', value: 0, unit: 'g' }, { id: 'sunflower', label: 'Sunflower oil', value: 0, unit: 'g' }, { id: 'castor', label: 'Castor oil', value: 0, unit: 'g' }, { id: 'sf', label: 'Superfat', value: 5, unit: '%' }],
        run: function (v) { var oil = 0, lye = 0; for (var k in SAP) { oil += v[k]; lye += v[k] * SAP[k]; } if (!oil) return 'Enter some oil.';
          lye = lye * (1 - v.sf / 100); var water = lye * 2.3, coc = v.coconut / oil * 100;
          return 'Caustic soda: <b>' + r1(lye) + ' g</b>. Water: <b>' + Math.round(water) + ' g</b>. Total oils ' + big(oil) + ' g, makes about ' + big(oil + lye + water) + ' g of soap before curing.' +
            (coc > 35 ? ' <br>⚠️ Over 35% coconut can dry the skin: raise the superfat to 15–20% or use less coconut.' : '') + (v.sf < 3 ? ' <br>⚠️ Superfat under 3% risks harsh soap.' : ''); } },
      { id: 'daylight', icon: '☀️', t: 'Daylight left (finger method)', note: 'Arm straight, fingers sideways, little finger on the horizon. Count fingers up to the sun.',
        fields: [{ id: 'f', label: 'Fingers between sun and horizon', value: 4 }, { id: 'lat', label: 'Where', value: 15, options: [[15, 'Southern Australia'], [12, 'Tropics (sun drops faster)']] }],
        run: function (v) { var m = v.f * v.lat; return 'About <b>' + (m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60) + ' min' : m + ' minutes') + '</b> of sun left. Real darkness comes 20–40 minutes after sunset. Head back early.'; } },
      { id: 'pressure', icon: '🧭', t: 'Barometer: what the change means', note: 'Read the pressure now and 3 hours ago (hPa).',
        fields: [{ id: 'a', label: '3 hours ago', value: 1016, unit: 'hPa' }, { id: 'b', label: 'Now', value: 1012, unit: 'hPa' }],
        run: function (v) { var d = v.b - v.a, s = d >= 1 ? 'Rising: weather <b>improving or settling</b>.' : d > -1 ? 'Steady: <b>little change</b> expected.' : d > -3 ? 'Falling slowly: <b>change coming</b>, more cloud and wind.' : d > -5 ? 'Falling fast: <b>strong wind and rain likely soon</b>.' : '<b>Falling very fast: storm, strong front or cyclone near.</b> Secure everything and shelter.';
          return 'Change ' + (d > 0 ? '+' : '') + r1(d) + ' hPa in 3 hours. ' + s + (v.b < 1000 ? ' Pressure under 1000 hPa is low: unsettled weather.' : ''); } },
      { id: 'risk', icon: '⚠️', t: 'Risk score', fields: [{ id: 'l', label: 'How likely', value: 3, options: [[1, '1 Rare'], [2, '2 Unlikely'], [3, '3 Possible'], [4, '4 Likely'], [5, '5 Almost certain']] },
          { id: 'c', label: 'How bad', value: 3, options: [[1, '1 Tiny'], [2, '2 Minor injury'], [3, '3 Needs a doctor'], [4, '4 Serious injury'], [5, '5 Death or disaster']] }],
        run: function (v) { var s = v.l * v.c; return 'Score <b>' + s + '</b>: ' + (s <= 4 ? 'go ahead with normal care.' : s <= 9 ? 'go ahead with a specific plan to lower it.' : s <= 16 ? '<b>only if it really matters</b>, with extra controls and someone checking.' : '<b>don\'t do it.</b> Find another way.'); } },
      { id: 'weigh', icon: '🧭', t: 'Compare three options', note: 'Give each thing that matters a weight (1–5), then score each option 1–5 on it.',
        fields: [{ id: 'w1', label: 'Weight: safety', value: 5 }, { id: 'w2', label: 'Weight: cost / effort', value: 3 }, { id: 'w3', label: 'Weight: can be undone', value: 2 },
          { id: 'a1', label: 'Option A: safety', value: 3 }, { id: 'a2', label: 'A: cost / effort', value: 4 }, { id: 'a3', label: 'A: undo', value: 2 },
          { id: 'b1', label: 'Option B: safety', value: 4 }, { id: 'b2', label: 'B: cost / effort', value: 2 }, { id: 'b3', label: 'B: undo', value: 4 },
          { id: 'c1', label: 'Option C: safety', value: 2 }, { id: 'c2', label: 'C: cost / effort', value: 5 }, { id: 'c3', label: 'C: undo', value: 5 }],
        run: function (v) { var s = { A: v.a1 * v.w1 + v.a2 * v.w2 + v.a3 * v.w3, B: v.b1 * v.w1 + v.b2 * v.w2 + v.b3 * v.w3, C: v.c1 * v.w1 + v.c2 * v.w2 + v.c3 * v.w3 };
          var best = Object.keys(s).sort(function (x, y) { return s[y] - s[x]; })[0];
          return 'A: <b>' + s.A + '</b>, B: <b>' + s.B + '</b>, C: <b>' + s.C + '</b>. Highest: <b>Option ' + best + '</b>. If that feels wrong, you have missed something that matters: add it.'; } },
      { id: 'roster', icon: '🌙', t: 'Night watch roster',
        fields: [{ id: 'from', label: 'Watch starts', value: 22, unit: 'o\'clock (24 h)' }, { id: 'to', label: 'Watch ends', value: 6, unit: 'o\'clock' }, { id: 'p', label: 'People on the roster', value: 4 }],
        run: function (v) { var hrs = (v.to - v.from + 24) % 24 || 24; if (!v.p) return 'Need at least one person.'; var each = hrs / v.p;
          var out = [], t = v.from; for (var i = 0; i < v.p; i++) { var e = t + each; out.push('Person ' + (i + 1) + ': ' + fmt(t) + ' – ' + fmt(e)); t = e; }
          function fmt(x) { x = (x + 24) % 24; var h = Math.floor(x), m = Math.round((x - h) * 60); if (m === 60) { h = (h + 1) % 24; m = 0; } return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m; }
          return hrs + ' hours, <b>' + r1(each) + ' h each</b>.' + (each > 3 ? ' ⚠️ Over 3 hours is too long to stay alert: add people or pair up.' : '') + '<br>' + out.join('<br>'); } },
      { id: 'swap', icon: '🔄', t: 'Is this swap fair?', note: 'Count each side as hours of work plus the cost of materials. Use one hour rate for everyone (a time bank).',
        fields: [{ id: 'h1', label: 'Your hours of work', value: 3 }, { id: 'm1', label: 'Your materials', value: 10, unit: '$' }, { id: 'h2', label: 'Their hours of work', value: 2 }, { id: 'm2', label: 'Their materials', value: 25, unit: '$' }, { id: 'rate', label: 'Value of one hour', value: 25, unit: '$' }],
        run: function (v) { var a = v.h1 * v.rate + v.m1, b = v.h2 * v.rate + v.m2, d = a - b;
          return 'You give about <b>$' + big(a) + '</b>, they give about <b>$' + big(b) + '</b>. ' + (Math.abs(d) <= Math.max(a, b) * 0.1 ? 'That is fair.' : d > 0 ? 'They owe you about <b>$' + big(d) + '</b> (or ' + r1(d / v.rate) + ' hours).' : 'You owe them about <b>$' + big(-d) + '</b> (or ' + r1(-d / v.rate) + ' hours).'); } }
    ],
    lists: [
      { id: 'chemshed', icon: '🏷️', t: 'Chemical shed check', items: ['Every chemical in its original, labelled container', 'Nothing in drink bottles or food containers', 'Stored up high or locked, away from children and pets', 'Acids kept apart from bleach and other bases', 'Pool chlorine kept dry, alone, away from oils and fuel', 'Fuel in approved containers, away from ignition', 'Safety Data Sheets printed for the main products', 'Gloves, goggles and a mask at the door', 'Poisons Information 13 11 26 written on the wall', 'Old chemicals taken to the council collection day'] },
      { id: 'soapday', icon: '🧼', t: 'Soap-making day', items: ['Kids and pets out of the room', 'Goggles, rubber gloves, long sleeves, closed shoes', 'Window open or work outside', 'Scales checked with a known weight', 'Recipe run through the lye calculator', 'No aluminium pots or spoons', 'Lye added to water, never water to lye', 'Lye water labelled and not left unattended', 'Vinegar NOT used on skin burns: running water for 20 minutes', 'Mould lined, towel ready', 'Bars dated and set to cure 4 to 6 weeks'] },
      { id: 'schoolday', icon: '🎒', t: 'Home school day', items: ['Read aloud together', 'Reading practice', 'Maths with a real job (measuring, money, stores)', 'Writing: journal, letter or list', 'Outside work or play', 'A skill or project', 'Science or nature observation', 'Quiet reading', 'Family games or music'] },
      { id: 'meeting', icon: '🗣️', t: 'Group meeting', items: ['Last meeting\'s actions read out: done or not?', 'News and what has changed', 'Water, food and fuel levels', 'Health: anyone sick or struggling?', 'Jobs and roster for the coming days', 'Problems raised (quietest people first)', 'Decisions made, written down: what, who, by when', 'Date and time of the next meeting', 'Finished on time'] },
      { id: 'newmember', icon: '🚪', t: 'Someone new joins', items: ['Who decides, and they have agreed', 'Skills and what they bring, written on the skills list', 'Health needs and medicines', 'House rules explained and agreed', 'Trial period and review date set', 'Buddy assigned to show them around', 'Added to the roster', 'Emergency contacts recorded'] },
      { id: 'homecheck', icon: '🏠', t: 'Home security check', items: ['Front and back doors have deadlocks, and they get used', 'Ground-floor windows have locks', 'Sensor lights at doors, side paths and shed', 'Bushes cut back from windows', 'Ladders and tools locked away', 'Keys out of sight from doors and windows', 'Valuables photographed with serial numbers recorded', 'Smoke alarms tested', 'Neighbours\' names and numbers saved', 'Spare key with a trusted neighbour, not under the mat'] },
      { id: 'dailymind', icon: '🧠', t: 'Daily head check', items: ['Slept a reasonable amount', 'Ate three times', 'Drank enough water', 'Got outside in daylight', 'Moved my body for 30 minutes', 'Talked to someone properly', 'Finished one useful thing', 'Did one thing just for enjoyment', 'Kept the news to set times', 'Went easy on alcohol'] },
      { id: 'groupstart', icon: '👥', t: 'Setting up a group', items: ['Roles and backups written down', 'Who decides what, and the emergency decider agreed', 'Skills list done', 'House rules agreed by everyone', 'Meeting time set', 'Work roster on the wall', 'Shared stores counted and the sharing rule agreed', 'How to raise problems agreed', 'Newcomer process agreed', 'Contact list printed'] }
    ]
  };
})();

/* ---- people_tools.js ---- */
/* people_tools.js (SK Pro, 18 Nov 2026): extra calculators for SK People & Groups, appended to app_tools.js.
   Figures: Sphere Handbook 2018 (15 L water, 2,100 kcal, 1 toilet per 20, 3.5 m2 covered space per person). */
(function () {
  var T = window.APP_TOOLS; if (!T) return;
  function r1(n) { return Math.round(n * 10) / 10; }
  function big(n) { return Math.round(n).toLocaleString('en-AU'); }
  T.calcs = T.calcs || [];
  T.calcs.unshift(
    { id: 'groupplan', icon: '👥', t: 'Group planner: what do we need each day?', note: 'Sphere Handbook figures. Adjust work level for hard physical work.',
      fields: [{ id: 'a', label: 'Adults', value: 10 }, { id: 'c', label: 'Children under 12', value: 3 },
        { id: 'w', label: 'Work level', value: 2100, options: [[1800, 'Light (mostly resting)'], [2100, 'Normal'], [2600, 'Hard (digging, hauling, wood)']] },
        { id: 'days', label: 'Plan for how many days', value: 30 }],
      run: function (v) { var kc = v.a * v.w + v.c * 1400, p = v.a + v.c, wat = p * 15, drink = p * 3;
        var toilets = Math.max(1, Math.ceil(p / 20)), watchers = Math.max(1, v.a), shifts = 6, per = r1(shifts * 2 / watchers);
        return 'Each day: <b>' + big(kc) + ' kcal</b> of food (about <b>' + r1(kc / 3600) + ' kg</b> of dry rice, flour or oats), <b>' + big(wat) + ' L</b> of water (' + big(drink) + ' L of it for drinking), <b>' + toilets + '</b> toilet' + (toilets > 1 ? 's' : '') + ', about <b>' + r1(p * 3.5) + ' m²</b> of covered sleeping space.' +
          '<br>For ' + v.days + ' days: about <b>' + big(kc * v.days / 3600) + ' kg</b> of dry staples (or the same energy as oil, beans and tins), and <b>' + big(wat * v.days) + ' L</b> of water.' +
          '<br>Night watch: one post, 2-hour shifts over 12 hours = 6 shifts, about <b>' + per + ' hours</b> per adult per night.' + (per > 2 ? ' <br>⚠️ More than 2 hours each a night wears people out: get dogs, alarms or help from neighbours.' : ''); } },
    { id: 'foodstock', icon: '🍚', t: 'Food store: how many days?', note: 'Enter kilograms of each. Energy values: USDA FoodData Central, rounded.',
      fields: [{ id: 'rice', label: 'Rice, pasta, flour, oats', value: 100, unit: 'kg' }, { id: 'leg', label: 'Dried beans, lentils', value: 20, unit: 'kg' },
        { id: 'oil', label: 'Cooking oil', value: 10, unit: 'L' }, { id: 'sug', label: 'Sugar, honey', value: 10, unit: 'kg' }, { id: 'tin', label: 'Tinned food (total weight)', value: 30, unit: 'kg' },
        { id: 'pw', label: 'Milk powder, peanut butter', value: 5, unit: 'kg' }, { id: 'p', label: 'People', value: 12 }, { id: 'k', label: 'kcal per person per day', value: 2100 }],
      run: function (v) { var kc = v.rice * 3650 + v.leg * 3400 + v.oil * 0.92 * 8800 + v.sug * 3800 + v.tin * 1000 + v.pw * 5400;
        if (!v.p || !v.k) return 'Enter people and kcal.'; var d = kc / (v.p * v.k);
        return 'About <b>' + big(kc) + ' kcal</b> in store: <b>' + r1(d) + ' days</b> for ' + v.p + ' people (' + r1(d / 7) + ' weeks). ' +
          (v.leg * 3400 < kc * 0.1 ? '<br>⚠️ Little protein: add legumes, eggs, fish or meat.' : '') + (d < 21 ? '<br>⚠️ Under 3 weeks: put more people on growing and gathering now.' : ''); } },
    { id: 'roofwater', icon: '🌧️', t: 'Roof water: how much will we catch?', note: '1 mm of rain on 1 m² of roof = 1 litre. Allow about 20% loss.',
      fields: [{ id: 'm2', label: 'Roof area draining to tanks', value: 150, unit: 'm²' }, { id: 'mm', label: 'Rain', value: 50, unit: 'mm' }, { id: 'p', label: 'People', value: 12 }, { id: 'l', label: 'Litres per person per day', value: 15 }],
      run: function (v) { var L = v.m2 * v.mm * 0.8, d = v.p * v.l ? L / (v.p * v.l) : 0;
        return 'Catches about <b>' + big(L) + ' L</b>: <b>' + r1(d) + ' days</b> of water for ' + v.p + ' people at ' + v.l + ' L each.'; } }
  );
})();
