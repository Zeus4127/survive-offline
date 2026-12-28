/* lifted from the old tools.html by make_pro.py */
(function () {
  function r1(n) { return Math.round(n * 10) / 10; }
  function hm(h) { var m = Math.round(h * 60); return Math.floor(m / 60) + ' h ' + (m % 60) + ' min'; }
  var CALCS = [
    { id: 'water', t: 'Water to carry', note: 'Drinking water only. Add more for cooking and washing.',
      fields: [{ id: 'p', label: 'People', value: 2 }, { id: 'd', label: 'Days', value: 2 },
        { id: 'w', label: 'Weather', value: 5, options: [[3, 'Cool'], [5, 'Warm'], [7, 'Hot or hard work']] }],
      run: function (v) { var l = v.p * v.d * v.w; return '<b>' + r1(l) + ' litres</b> (' + v.w + ' L per person per day). That weighs about ' + r1(l) + ' kg.'; } },
    { id: 'walk', t: 'Walking time (Naismith\'s rule)', note: 'About 5 km an hour on easy tracks, plus 1 hour for every 600 m you climb.',
      fields: [{ id: 'km', label: 'Distance', value: 12, unit: 'km' }, { id: 'up', label: 'Total climb', value: 400, unit: 'm' },
        { id: 'f', label: 'Ground', value: 1, options: [[1, 'Good track'], [1.5, 'Rough track or heavy pack'], [2.5, 'Off track, scrub'], [4, 'Thick scrub or rainforest']] }],
      run: function (v) { var h = (v.km / 5 + v.up / 600) * v.f; return '<b>' + hm(h) + '</b> of walking. Add rest stops, and turn back by half your daylight.'; } },
    { id: 'fuel', t: 'Fuel range', note: 'Use your real consumption on that kind of road. Sand and towing can double it.',
      fields: [{ id: 'tank', label: 'Fuel on board', value: 90, unit: 'L' }, { id: 'use', label: 'Uses', value: 14, unit: 'L/100 km' },
        { id: 'res', label: 'Keep in reserve', value: 25, unit: '%' }],
      run: function (v) { if (v.use <= 0) return 'Fuel use must be more than 0.'; var km = v.tank * (1 - v.res / 100) / v.use * 100; return 'Safe range <b>' + Math.round(km) + ' km</b> (keeping ' + v.res + '% spare). Full range ' + Math.round(v.tank / v.use * 100) + ' km.'; } },
    { id: 'storm', t: 'How far is the lightning?', fields: [{ id: 's', label: 'Seconds from flash to thunder', value: 15, unit: 's' }],
      run: function (v) { var km = v.s / 3; return '<b>' + r1(km) + ' km</b> away. ' + (v.s <= 30 ? 'Within 10 km: you are in range. Get off ridges and away from tall trees.' : 'Keep watching: storms move fast.'); } },
    { id: 'bearing', t: 'Map bearing to compass bearing', note: 'Your map shows the magnetic variation. East is +, west is -.',
      fields: [{ id: 'g', label: 'Map (grid) bearing', value: 90, unit: '°' }, { id: 'mv', label: 'Variation', value: 12, unit: '° east' }],
      run: function (v) { var m = ((v.g - v.mv) % 360 + 360) % 360; return 'Set your compass to <b>' + Math.round(m) + '°</b> (magnetic). Back bearing: ' + Math.round((m + 180) % 360) + '°.'; } },
    { id: 'daylight', t: 'Time left before dark', fields: [{ id: 'now', label: 'Time now (24 h, e.g. 14.5 = 2:30 pm)', value: 14.5 }, { id: 'sun', label: 'Sunset', value: 19.5 },
      { id: 'back', label: 'Walk back takes', value: 2, unit: 'h' }],
      run: function (v) { var spare = v.sun - v.now - v.back; return spare >= 0.5 ? 'You have <b>' + hm(spare) + '</b> before you must turn back.' : '<b>Turn back now.</b> You will be walking in the dark.'; } }
  ];
  var LISTS = [
    { id: 'daypack', t: 'Day walk or day hunt', items: ['Map and compass', 'Phone, charged, plus power bank', 'PLB (registered with AMSA)', 'Water: 3 to 5 litres', 'Food plus a spare meal', 'Warm layer and rain jacket', 'Hat, sunscreen, sunglasses', 'First aid kit with 2 snake bandages', 'Head torch and spare batteries', 'Knife, whistle, lighter', 'Emergency blanket', 'Trip plan left with someone'] },
    { id: 'hunt', t: 'Hunting trip', items: ['Firearms licence and permits (state, R-licence or game licence)', 'Written landholder permission or forest booking', 'Firearm, bolt or lock, ammo in a separate locked box', 'Blaze orange vest and cap', 'Binoculars and rangefinder', 'Knife, sharpener, gloves, game bags', 'Esky and ice, or a way to cool meat', 'Rope and gambrel', 'First aid kit, tourniquet (life-threatening limb bleeding only — call 000 in AU or 111 in NZ), snake bandages', 'Hearing protection'] },
    { id: '4wd', t: '4WD and remote touring', items: ['Vehicle serviced, tyres checked', 'Two spare tyres and repair kit', 'Compressor and tyre gauge', 'Snatch strap, rated shackles, shovel, traction boards', 'UHF radio (channel 40 highways, 5 and 35 emergency)', 'PLB or satellite messenger', 'Water: 7 L per person per day (10 in extreme heat) plus 20 L for emergencies', 'Fuel for full range plus 25%', 'Permits for tracks and Aboriginal land', 'Spare key kept on a different person'] },
    { id: 'fishing', t: 'Fishing trip', items: ['Fishing licence or fee paid (if your state needs one)', 'Bag and size limits checked for this water', 'Rod, reel, spare line, hooks, sinkers, swivels', 'Bait or lures', 'Measuring ruler or brag mat', 'Ice slurry esky', 'Pliers or de-hooker, knife', 'Lifejacket (compulsory for rock fishing at many spots)', 'Hat, sunscreen, polarised sunglasses', 'Vinegar for stings in the tropics'] },
    { id: 'camp', t: 'Overnight camp', items: ['Tent, pegs and spare guy ropes', 'Sleeping bag rated for the cold', 'Sleeping mat', 'Stove, fuel and lighter (fire bans!)', 'Pot, mug, spoon', 'Water treatment (filter, tablets or boil)', 'Camp site away from dead trees and creek beds', 'Toilet trowel and bags', 'Rubbish bags: take everything out'] }
  ];
  var TRACKERS = [
    { id: 'stores', t: 'Stores', note: 'Food, water, fuel, batteries, medicines and ammunition you hold. Items past their date show as Due.',
      fields: [{ id: 'item', label: 'Item' }, { id: 'qty', label: 'Amount', type: 'number' }, { id: 'unit', label: 'Unit' }, { id: 'use', label: 'Use by', type: 'date' }, { id: 'where', label: 'Kept where' }], sort: 'use', warnDate: 'use' },
    { id: 'medlog', t: 'First aid and medical log', note: 'What happened, what was done and when. Show this to the doctor or paramedic. In an emergency call 000 (AU) or 111 (NZ).',
      fields: [{ id: 'when', label: 'Date', type: 'date', today: true }, { id: 'who', label: 'Person' }, { id: 'what', label: 'What happened' }, { id: 'done', label: 'Treatment given' }, { id: 'next', label: 'Next check' }] },
    { id: 'harvest', t: 'Hunting and fishing log', note: 'Species, place and amount. Some states require you to record or report your harvest.',
      fields: [{ id: 'when', label: 'Date', type: 'date', today: true }, { id: 'what', label: 'Species' }, { id: 'n', label: 'Number', type: 'number' }, { id: 'kg', label: 'Meat', type: 'number', unit: 'kg' }, { id: 'where', label: 'Place' }] },
    { id: 'water', t: 'Water held', note: 'Tanks and containers, and when they were last treated or refilled.',
      fields: [{ id: 'what', label: 'Tank or container' }, { id: 'l', label: 'Litres', type: 'number', unit: 'L' }, { id: 'when', label: 'Treated or filled', type: 'date', today: true }] }
  ];
  window.APP_TOOLS = { calcs: CALCS, lists: LISTS, trackers: typeof TRACKERS === 'undefined' ? [] : TRACKERS, flows: [], syn: {} };
})();

/* Tools used by chapters in this book that came from the Skills book. */
(function () {
  var T = window.APP_TOOLS;
  function r1(n) { return Math.round(n * 10) / 10; }
  function big(n) { return Math.abs(n) >= 100 ? Math.round(n).toLocaleString('en-AU') : r1(n); }
  T.calcs = (T.calcs || []).concat([
      { id: 'pressure', icon: '🧭', t: 'Barometer: what the change means', note: 'Read the pressure now and 3 hours ago (hPa).',
        fields: [{ id: 'a', label: '3 hours ago', value: 1016, unit: 'hPa' }, { id: 'b', label: 'Now', value: 1012, unit: 'hPa' }],
        run: function (v) { var d = v.b - v.a, s = d >= 1 ? 'Rising: weather <b>improving or settling</b>.' : d > -1 ? 'Steady: <b>little change</b> expected.' : d > -3 ? 'Falling slowly: <b>change coming</b>, more cloud and wind.' : d > -5 ? 'Falling fast: <b>strong wind and rain likely soon</b>.' : '<b>Falling very fast: storm, strong front or cyclone near.</b> Secure everything and shelter.';
          return 'Change ' + (d > 0 ? '+' : '') + r1(d) + ' hPa in 3 hours. ' + s + (v.b < 1000 ? ' Pressure under 1000 hPa is low: unsettled weather.' : ''); } }
  ]);
})();
