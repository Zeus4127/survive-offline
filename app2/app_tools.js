/* app_tools.js: this app's calculators and checklists (shared engine: Kit.calc / Kit.checklist in kit.js).
   They show on the Tools page, and inside a chapter with <div data-calc="id"></div> or <div data-list="id"></div>.
   Bleach/chlorine: NHMRC Australian Drinking Water Guidelines (up to 5 mg/L) and NSW Health private water supply advice.
   Food store figures: from the companion Survive Offline v4.20 food store calculator (basic storage planning figures). */
(function () {
  function r1(n) { return Math.round(n * 10) / 10; }
  function big(n) { return n >= 100 ? Math.round(n).toLocaleString('en-AU') : r1(n); }
  var FOOD = [
    ['Grains: white rice, wheat, oats, pasta, flour', 11.3, 'kg', 'White rice and whole wheat: 25+ years sealed in mylar with oxygen absorbers, kept cool. Flour about 1 year. Brown rice about 6 months.'],
    ['Dried beans, lentils, split peas', 2.3, 'kg', '25+ years sealed and cool. Very old beans take longer to cook.'],
    ['Cooking oil', 0.8, 'L', '1 to 2 years. Dark and cool. Rotate it.'],
    ['Sugar or honey', 2.3, 'kg', 'Keeps indefinitely if dry. Crystallised honey is still good.'],
    ['Milk powder', 1.4, 'kg', 'Skim: years in sealed cans. Full-cream: about 1 year.'],
    ['Salt (iodised)', 0.3, 'kg', 'Keeps forever. Add extra for salting meat or fermenting.']
  ];
  /* Planting calendar: [crop, [cool, temperate, subtropical, tropical, arid] months to sow or plant]. A general guide
     compiled for this app from Australian zone conventions used on seed packets and by state agriculture departments. */
  function R(a, b) { var o = []; for (var i = a; ; i = i % 12 + 1) { o.push(i); if (i === b) break; } return o; }
  var PLANT = [
    ['Tomato', [R(10, 12), R(8, 12), R(8, 11).concat([2, 3]), R(4, 7), R(8, 10).concat([2])]],
    ['Capsicum and chilli', [R(10, 12), R(9, 12), R(8, 11).concat([2]), R(4, 7), R(8, 10)]],
    ['Eggplant', [R(10, 11), R(9, 12), R(8, 11), R(4, 7), R(8, 10)]],
    ['Bush and climbing beans', [R(10, 1), R(9, 2), R(8, 3), R(4, 7), R(8, 10).concat([2, 3])]],
    ['Sweet corn', [R(10, 12), R(9, 1), R(8, 2), R(4, 7), R(8, 10).concat([2])]],
    ['Pumpkin', [R(10, 12), R(9, 12), R(8, 2), R(4, 7), R(8, 10)]],
    ['Zucchini and squash', [R(10, 1), R(9, 1), R(8, 3), R(4, 7), R(8, 10).concat([2, 3])]],
    ['Cucumber', [R(10, 12), R(9, 1), R(8, 3), R(4, 7), R(8, 10).concat([2])]],
    ['Watermelon and rockmelon', [R(10, 11), R(9, 12), R(8, 12), R(4, 6), R(8, 10)]],
    ['Sweet potato (slips)', [[], R(10, 12), R(9, 12), R(10, 2), R(9, 11)]],
    ['Potato', [R(9, 12), R(8, 9).concat([2, 3]), R(7, 8).concat([2, 3]), R(5, 6), R(7, 8).concat([2, 3])]],
    ['Lettuce', [R(9, 4), R(1, 12), R(2, 9), R(4, 8), R(3, 9)]],
    ['Silverbeet', [R(9, 3), R(1, 12), R(2, 10), R(4, 8), R(2, 10)]],
    ['Spinach (English)', [R(3, 5).concat(R(8, 9)), R(3, 8), R(4, 7), R(5, 6), R(4, 7)]],
    ['Carrot', [R(9, 3), R(1, 12), R(2, 10), R(4, 8), R(2, 10)]],
    ['Beetroot', [R(9, 2), R(7, 3), R(2, 10), R(4, 8), R(2, 10)]],
    ['Radish', [R(9, 4), R(1, 12), R(1, 12), R(4, 9), R(2, 10)]],
    ['Peas', [R(6, 9).concat([3, 4]), R(3, 8), R(4, 7), R(5, 6), R(4, 7)]],
    ['Broad beans', [R(3, 6), R(3, 6), R(4, 6), [], R(4, 6)]],
    ['Cabbage', [R(10, 3), R(2, 6), R(3, 6), R(5, 6), R(3, 5)]],
    ['Broccoli and cauliflower', [R(11, 2), R(2, 5), R(3, 5), R(5, 6), R(3, 5)]],
    ['Onion', [R(5, 7), R(3, 7), R(3, 5), R(5, 6), R(3, 5)]],
    ['Garlic', [R(3, 5), R(3, 5), R(3, 4), [], R(3, 4)]],
    ['Spring onion', [R(9, 4), R(1, 12), R(1, 12), R(4, 9), R(2, 10)]],
    ['Basil', [R(11, 12), R(10, 12), R(9, 2), R(4, 7), R(9, 10)]],
    ['Coriander', [R(9, 11).concat([3]), R(3, 5).concat(R(8, 9)), R(3, 7), R(5, 7), R(3, 7)]],
    ['Parsley', [R(9, 3), R(8, 4), R(2, 9), R(4, 8), R(2, 9)]],
    ['Strawberry (runners)', [R(3, 5), R(3, 5), R(3, 5), [], R(3, 5)]],
    ['Okinawa or Brazilian spinach (cuttings)', [[], [], R(9, 2), R(10, 3), []]],
    ['Snake beans and kang kong', [[], [], R(10, 2), R(11, 3), []]],
    ['Cassava and taro', [[], [], R(9, 11), R(10, 1), []]],
    ['Green manure (oats, vetch, field peas)', [R(3, 5), R(3, 5), R(4, 5), [], R(4, 5)]],
    ['Green manure (cowpea, lablab)', [R(11, 12), R(10, 12), R(9, 1), R(11, 2), R(10, 11)]]
  ];
  window.APP_TOOLS = {
    calcs: [
      { id: 'waterstore', icon: '💧', t: 'Emergency water to store', note: '10 L a person a day is the least for drinking, cooking and basic washing. WA Health says about 20 L.',
        fields: [{ id: 'p', label: 'People', value: 4 }, { id: 'd', label: 'Days', value: 14 }, { id: 'pl', label: 'Litres a person a day', value: 10 }, { id: 'pet', label: 'Pets (dog-sized)', value: 1 }],
        run: function (v) { if (!(v.p > 0 && v.d > 0 && v.pl > 0) || !(v.pet >= 0)) return 'Enter positive numbers for people, days and litres.'; var l = v.p * v.d * v.pl + v.pet * v.d * 2; return 'Store <b>' + big(l) + ' litres</b>. That is about ' + Math.ceil(l / 20) + ' × 20 L containers, or ' + Math.ceil(l / 1000) + ' × 1,000 L IBC. Swap stored tap water every 6 months.'; } },
      { id: 'bleach', icon: '🧪', t: 'Bleach for drinking water', note: 'Plain unscented household bleach only.' + (window.SKC && window.SKC.code === 'nz' ? ' Do not use Janola (it contains detergent).' : '') + ' Wait 30 minutes at 25 °C, 1 hour at 15 °C, or 2 hours at 5 °C. (NHMRC: up to 5 mg/L.)',
        fields: [{ id: 'l', label: 'Water', value: 10, unit: 'L' }, { id: 's', label: 'Bleach strength', value: (window.SKC && window.SKC.code === 'nz') ? 2 : 4, options: [[2, '2% (NZ household bleach)'], [4, '4% (most AU supermarket bleach)'], [5, '5%'], [6, '6%'], [8.25, '8.25% (concentrated)'], [12.5, '12.5% liquid pool chlorine']] },
          { id: 'c', label: 'Water', value: 1, options: [[1, 'Clear'], [2, 'Still a bit cloudy']] }],
        run: function (v) {   /* the same sum as offline-calcs.js on the website: NSW Health 4-5% 2 drops/L, Get Ready NZ 2% 5 drops/L, never above 5 mg/L in clear water */
          var L = +v.l, S = +v.s || 4, C = +v.c || 1; if (!(L > 0) || L > 100000) return '<b>How much water?</b> Type the litres.';
          var W8 = ' Mix, wait 30 minutes at 25 °C, 1 hour at 15 °C or 2 hours at 5 °C.', dw = function (n) { return n + (n === 1 ? ' drop' : ' drops'); };
          var pick = function (l) { var ex = (S === 2 ? 5 * C : (S >= 4 && S <= 5 ? 2 * C : 8 / S * C)) * l, t = [Math.floor(ex + 1e-9), Math.ceil(ex - 1e-9)]; for (var i = 0; i < 2; i++) { var mg = t[i] * 0.5 * S / l; if (t[i] >= 1 && mg >= 3.75 * C - 1e-9 && mg <= 5 * C + 1e-9) return [t[i], r1(mg)]; } return null; };
          var a = pick(L); if (!a) { for (var x = 0.5; x < 60; x += 0.5) if (x > L && (a = pick(x))) return '<b>Too little water to dose safely with ' + S + '%.</b> Treat ' + x + ' L at a time: <b>' + dw(a[0]) + '</b>.' + W8; return 'Try a different amount of water.'; }
          var ml = Math.round(a[0] * 5) / 100; return 'Add <b>' + (ml >= 2 ? ml + ' mL</b> (' + dw(a[0]) + ')' : dw(a[0]) + '</b>') + ', ' + a[1] + ' mg/L.' + W8 + ' It should smell faintly of chlorine.'; } },
      { id: 'tank', icon: '🌧️', t: 'Rain tank: what your roof catches', note: '1 mm of rain on 1 m² = 1 L. 0.8 allows for losses.',
        fields: [{ id: 'roof', label: 'Roof area feeding the tank', value: 150, unit: 'm²' }, { id: 'rain', label: 'Rain per year', value: 600, unit: 'mm' },
          { id: 'use', label: 'Use per day', value: 300, unit: 'L' }, { id: 'dry', label: 'Longest dry spell', value: 90, unit: 'days' }],
        run: function (v) { if (!(v.roof > 0 && v.rain >= 0 && v.use > 0 && v.dry >= 0)) return 'Enter positive roof area and daily use, and non-negative rainfall and dry days.'; var y = v.roof * v.rain * 0.8, need = v.use * 365, store = v.use * v.dry;
          return 'Roof catches about <b>' + big(y) + ' L a year</b>; you use ' + big(need) + ' L. ' + (y >= need ? 'Enough over a year.' : '<b>Not enough</b>: use less or add roof area.') + ' To get through ' + v.dry + ' dry days you need about <b>' + big(store) + ' L of tank storage</b>.'; } },
      { id: 'tankchlor', icon: '🧴', t: 'Chlorine for a whole tank', note: 'Doses to about 5 mg/L (NSW Health). Wait 24 hours before drinking.',
        fields: [{ id: 'd', label: 'Tank diameter', value: 3, unit: 'm' }, { id: 'h', label: 'Water depth', value: 1.5, unit: 'm' },
          { id: 's', label: 'Product', value: 12.5, options: [[12.5, 'Liquid pool chlorine 12.5%'], [4, 'Household bleach 4%'], [65, 'Granular pool chlorine 65%']] }],
        run: function (v) { if (!(v.d > 0 && v.h > 0) || v.d > 50 || v.h > 20 || !(v.s > 0)) return 'Enter tank diameter (up to 50 m) and water depth (up to 20 m) in metres.'; var L = 0.785 * v.d * v.d * v.h * 1000, amt = L * 5 / (v.s * 10);
          return 'Tank holds about <b>' + big(L) + ' L</b>. Add about <b>' + big(amt) + (v.s > 50 ? ' g' : ' mL') + '</b>' + (v.s > 50 ? ' (dissolve in a bucket of water first)' : '') + '.'; } },
      { id: 'food', icon: '🥫', t: 'Food store calculator', note: 'A basic survival pantry, about 2,300 calories a day per adult. Children under 12 count as 0.6. Add tins, garden food and a multivitamin.',
        fields: [{ id: 'a', label: 'Adults (12 and over)', value: 2 }, { id: 'c', label: 'Children (under 12)', value: 0 }, { id: 'm', label: 'Months to store', value: 3 }],
        run: function (v) { if (!(v.a >= 0 && v.c >= 0 && v.m > 0)) return 'Enter at least one person and one month.'; var e = v.a + v.c * 0.6; if (!(e > 0)) return 'Enter at least one person and one month.';
          return '<table>' + FOOD.map(function (f) { var amt = f[1] * e * v.m; return '<tr><td><b>' + f[0] + '</b><br><small>' + f[3] + '</small></td><td style="text-align:right;white-space:nowrap"><b>' + (amt >= 10 ? Math.round(amt) : r1(amt)) + ' ' + f[2] + '</b></td></tr>'; }).join('') +
            '</table><p>📦 About <b>' + Math.ceil(FOOD[0][1] * e * v.m / 16) + ' × 20 L food-grade buckets</b> for the grains (16 kg of rice each).</p>'; } },
      { id: 'eggs', icon: '🥚', t: 'Backyard eggs: worth it?', note: 'A laying hen eats about 120 to 130 g of feed a day.',
        fields: [{ id: 'h', label: 'Hens', value: 4 }, { id: 'f', label: 'Feed price', value: 30, unit: '$ per 20 kg bag' }, { id: 'lay', label: 'Eggs per hen per week', value: 5 },
          { id: 'shop', label: 'Shop price', value: 7, unit: '$ a dozen' }],
        run: function (v) { var feedWk = v.h * 0.125 * 7 * v.f / 20, doz = v.h * v.lay / 12, cost = doz ? feedWk / doz : 0;
          return 'Feed costs <b>$' + r1(feedWk) + ' a week</b> for about ' + r1(doz) + ' dozen eggs: <b>$' + r1(cost) + ' a dozen</b> (shop: $' + v.shop + '). ' + (cost < v.shop ? 'Cheaper than the shop, before housing costs.' : 'Dearer than the shop: hens lay less in winter and as they age.') + ' Scraps cut feed costs.'; } },
      { id: 'garden', icon: '🥔', t: 'Garden space for calories', note: 'Rough yields for home gardens. An adult needs about 2,000 to 2,500 calories a day.',
        fields: [{ id: 'p', label: 'People', value: 2 }, { id: 'share', label: 'Share of calories from the garden', value: 25, unit: '%' },
          { id: 'crop', label: 'Main crop', value: 2300, options: [[2300, 'Potatoes (about 3 kg a m², 770 cal a kg)'], [2150, 'Sweet potato (about 2.5 kg a m², 860 cal a kg)'], [780, 'Pumpkin (about 3 kg a m², 260 cal a kg)'], [1080, 'Corn, dried (about 0.3 kg a m², 3,600 cal a kg)'], [510, 'Dried beans (about 0.15 kg a m², 3,400 cal a kg)']] }],
        run: function (v) { var need = v.p * 2200 * 365 * v.share / 100, m2 = need / v.crop;
          return 'About <b>' + big(m2) + ' m² a year</b> of that crop (one crop a year). That is roughly ' + Math.ceil(m2 / 12) + ' beds of 1.2 m × 10 m. Two crops a year halves it in warm areas.'; } },
      { id: 'makebuy', icon: '⚖️', t: 'Make it or buy it?', note: 'Put a value on your time. Saving money by working for $2 an hour is not always a win.',
        fields: [{ id: 'buy', label: 'Price to buy', value: 6, unit: '$' }, { id: 'mat', label: 'Your ingredient cost', value: 2.5, unit: '$' },
          { id: 'min', label: 'Your time', value: 30, unit: 'minutes' }, { id: 'n', label: 'How many you make in that time', value: 1 }],
        run: function (v) { var save = (v.buy - v.mat) * v.n, hr = v.min ? save / (v.min / 60) : 0;
          return 'You save <b>$' + r1(save) + '</b>: that is <b>$' + r1(hr) + ' an hour</b> for your time. ' + (hr > 25 ? 'Well worth making.' : hr > 0 ? 'Worth it if you enjoy it, or for the skill.' : 'Buying is cheaper.') + ' Making it also means you can do it when the shops are shut.'; } },
      { id: 'canning', icon: '🫙', t: 'Pressure canning: altitude', note: 'American figures (USDA Complete Guide to Home Canning). Official Australian advice differs: read Canning and bottling first. Times stay the same; the pressure changes.',
        fields: [{ id: 'alt', label: 'Your height above sea level', value: 100, unit: 'm' }, { id: 'g', label: 'Gauge', value: 1, options: [[1, 'Weighted gauge'], [2, 'Dial gauge']] }],
        run: function (v) { var ft = v.alt * 3.28; if (v.g == 1) return 'Use <b>' + (ft <= 1000 ? '10' : '15') + ' psi</b> on a weighted gauge.';
          return 'Use <b>' + (ft <= 2000 ? 11 : ft <= 4000 ? 12 : ft <= 6000 ? 13 : 14) + ' psi</b> on a dial gauge. Have the dial gauge tested every year.'; } },
      { id: 'stockwater', icon: '🐄', t: 'Water for animals', note: 'Hot-weather daily needs, rough guide (state agriculture departments). Lactating animals need more.',
        fields: [{ id: 'cat', label: 'Cattle', value: 0 }, { id: 'sh', label: 'Sheep or goats', value: 10 }, { id: 'ho', label: 'Horses', value: 0 },
          { id: 'ch', label: 'Chickens', value: 6 }, { id: 'dg', label: 'Dogs', value: 1 }, { id: 'd', label: 'Days', value: 30 }],
        run: function (v) { var day = v.cat * 70 + v.sh * 8 + v.ho * 50 + v.ch * 0.4 + v.dg * 2;
          return 'About <b>' + big(day) + ' L a day</b>, <b>' + big(day * v.d) + ' L</b> for ' + v.d + ' days. Check troughs every day in heat: animals die fast without water.'; } },
      { id: 'kiddose', icon: '⚖️', t: 'Children\'s dose by weight', note: 'Royal Children\'s Hospital Melbourne: paracetamol 15 mg/kg every 4-6 h (max 4 doses a day); ibuprofen 5-10 mg/kg every 6-8 h (max 3 doses a day). Use the strength on YOUR bottle.',
        fields: [{ id: 'age', label: 'Child\'s age', value: 3, options: [[0, 'Under 1 month'], [1, '1 to 3 months'], [3, 'Over 3 months']] }, { id: 'kg', label: 'Child\'s weight', value: 15, unit: 'kg' }, { id: 'med', label: 'Medicine', value: 1, options: [[1, 'Paracetamol'], [2, 'Ibuprofen']] },
          { id: 'mg', label: 'Strength on the bottle: mg', value: 120, unit: 'mg' }, { id: 'ml', label: 'per', value: 5, unit: 'mL' }],
        run: function (v) { if (v.kg <= 0 || v.mg <= 0 || v.ml <= 0) return 'Fill in every box.';
          if (v.age < 1) return '<b>Ask a doctor first.</b> Don\'t give a baby under 1 month old paracetamol or ibuprofen unless a doctor says so. A baby this young with a fever needs a hospital emergency department straight away, even if they seem well.';
          if (v.age < 3 && v.med == 2) return '<b>Ask a doctor first.</b> Ibuprofen is not for babies under 3 months.';
          if (v.kg < (v.age < 3 ? 3 : 5)) return '<b>Ask a doctor first.</b> That weight is very low for this age. Check the weight, then ask a doctor or pharmacist for the dose.';
          if (v.age < 3 && v.kg > 8) return '<b>Check the weight and the age.</b> ' + v.kg + ' kg is too heavy for a baby under 3 months, so no dose is shown. A baby under 3 months with a fever needs a hospital emergency department straight away.';
          if (v.kg > 60) return 'For children over about 60 kg (or 12 years and over) use the adult dose on the packet.';
          if (v.med == 2 && v.mg == 120 && v.ml == 5) return '<b>Type in the strength on YOUR ibuprofen bottle.</b> 120 mg in 5 mL is a paracetamol strength, so no dose is shown.';
          var per = v.mg / v.ml, tail = ' Worked out for ' + v.mg + ' mg in ' + v.ml + ' mL: check that matches YOUR bottle. See a doctor if it is needed for more than 48 hours.' + (v.age < 3 ? ' <b>A baby under 3 months with a fever needs a hospital emergency department straight away, not just medicine.</b>' : '');
          if (v.med == 1) { var mg = Math.min(15 * v.kg, 1000); return 'Paracetamol: <b>' + Math.round(mg) + ' mg = ' + r1(mg / per) + ' mL</b> every 4 to 6 hours. <b>No more than 4 doses in 24 hours.</b>' + tail; }
          var lo = 5 * v.kg, hi = Math.min(10 * v.kg, 400);
          return 'Ibuprofen: <b>' + Math.round(lo) + ' to ' + Math.round(hi) + ' mg = ' + r1(lo / per) + ' to ' + r1(hi / per) + ' mL</b> every 6 to 8 hours with food. <b>No more than 3 doses in 24 hours.</b>' + tail; } },
      { id: 'plant', icon: '📅', t: 'What to plant this month', note: 'General guide by climate zone (see Grow food > When to plant). Check local frost dates and seed packets.',
        fields: [{ id: 'z', label: 'Your zone', value: 1, options: [[0, 'Cool (Tas, Vic highlands, Canberra, tablelands)'], [1, 'Temperate (Sydney, Melbourne, Adelaide, Perth)'], [2, 'Subtropical (Brisbane, NSW north coast)'], [3, 'Tropical (Darwin, Cairns)'], [4, 'Arid inland']] },
          { id: 'm', label: 'Month', value: (new Date().getMonth() + 1), options: [[1, 'January'], [2, 'February'], [3, 'March'], [4, 'April'], [5, 'May'], [6, 'June'], [7, 'July'], [8, 'August'], [9, 'September'], [10, 'October'], [11, 'November'], [12, 'December']] }],
        run: function (v) { var z = +v.z, m = +v.m, out = PLANT.filter(function (p) { return p[1][z].indexOf(m) >= 0; }).map(function (p) { return p[0]; });
          return out.length ? '<b>Sow or plant now:</b> ' + out.join(', ') + '.' : 'Little to plant this month: mulch, compost and plan.'; } },
      { id: 'thaw', icon: '🔌', t: 'Power cut: is the food OK?', note: 'Food Safety Information Council 2-hour / 4-hour rule, for food that should be kept cold.',
        fields: [{ id: 'h', label: 'Hours above 5 °C', value: 3 }],
        run: function (v) { return v.h < 2 ? '<b>Under 2 hours:</b> put it back in the fridge or use it.' : v.h <= 4 ? '<b>2 to 4 hours:</b> cook or eat it now. Don\'t put it back.' : '<b>Over 4 hours: throw it out.</b> Don\'t taste it to check.'; } }
    ],
    lists: [
      { id: 'storm', icon: '🌀', t: 'Storm, flood or cyclone coming: water and food', items: ['Fill baths, buckets and clean containers with tap water', 'Turn the fridge and freezer to their coldest', 'Freeze bottles of water to fill freezer gaps', 'Disconnect tank downpipes if fire, ash or flood is likely', 'Check the gas bottle for the BBQ or camp stove', 'Charge phones, power banks and torches', 'Move food and medicines up high if flooding is possible', 'Cook or eat fridge food first after the power goes', 'Boil water if the authority issues a boil-water notice', 'Check on older neighbours'] },
      { id: 'sr1', icon: '1️⃣', t: 'Self-reliance level 1: 3 days', items: ['Water: 3 litres per person per day for 3 days, plus some for pets', 'Food for 3 days that needs no cooking (tins with ring-pulls, nuts, bars)', 'Torch or headlamp for each person, with spare batteries', 'Battery or hand-crank radio, and you know your local emergency station', 'Power bank, kept charged', 'First aid kit, and a week of everyone\'s medicines', 'Cash in small notes', 'You know how to turn off the water, power and gas at your home', 'A household plan: where to meet, who to call, a contact out of the area', 'Your emergency info written down (medical conditions, medicines, contacts)', 'Paper list of important phone numbers'] },
      { id: 'sr2', icon: '2️⃣', t: 'Self-reliance level 2: 2 weeks', items: ['Water for 14 days: at least 3 litres per person a day to drink and cook, and more to wash', 'You know your hot water tank holds clean water, and how to drain it safely (power or gas off first)', 'Water treatment: tablets, unscented plain bleach, or a good filter', '2 weeks of food you normally eat (rice, pasta, oats, tins, long-life milk)', 'A way to cook without power: camp stove or BBQ with spare gas, used outdoors only', 'Toilet plan: two buckets with lids, strong bags, and sawdust, soil or kitty litter', 'Soap, hand sanitiser, toilet paper, rubbish bags, sanitary items', 'Lighting for 2 weeks: lanterns, solar garden lights, spare batteries', '2 weeks of medicines (ask your doctor or pharmacist about a spare supply)', 'A way to charge phones: small solar panel or car charger', 'Warm bedding for cold nights, or a plan to keep cool in a heatwave', 'Working smoke alarms and a fire extinguisher or fire blanket', 'Practise one weekend with the power and water off, then fix what went wrong'] },
      { id: 'sr3', icon: '3️⃣', t: 'Self-reliance level 3: 3 months', items: ['A 3-month pantry of staples (use the Food store calculator)', 'Food-grade buckets with lids, mylar bags and oxygen absorbers for dry goods', 'Every item dated, oldest used first ("store what you eat, eat what you store")', 'A rain tank or large water containers, with a first-flush diverter', 'A gravity water filter that can treat large amounts', 'A first garden: herbs, lettuce, silverbeet, beans, cherry tomatoes', 'A compost heap or bin started', 'Basic hand tools: spade, fork, rake, hoe, bow saw, axe, hammer, hand drill', 'Sewing kit and basic repair supplies (duct tape, glue, wire, cable ties)', 'A multivitamin supply for when fresh food is short', 'A first aid course done by at least one adult', 'You can light a fire, treat water and cook a meal without power', 'Neighbours you could share tools, food and skills with'] },
      { id: 'sr4', icon: '4️⃣', t: 'Self-reliance level 4: 1 year', items: ['A garden that grows a good part of your vegetables', 'Calorie crops in the ground: potatoes, sweet potato, pumpkin, corn, dried beans', 'Fruit and nut trees planted (they take 2 to 5 years or more to bear)', 'Preserving gear: a dehydrator or solar dryer, fermenting jars, and a pressure canner if you will can vegetables or meat', 'A year of pantry staples, stored well and rotated', 'Chickens for eggs (check your council rules first)', 'Enough rain tank storage to get through your dry season', 'Off-grid power for essentials (see Machines, Power & Build)', 'Heating and cooking without mains power: a wood stove or rocket stove, and a year of dry firewood', 'Saving your own seed from heirloom (open-pollinated) plants', 'A tool sharpening and repair kit, and you know how to use it', 'An advanced first aid or remote first aid course, and a larger medical kit'] },
      { id: 'sr5', icon: '5️⃣', t: 'Self-reliance level 5: fully self-reliant', items: ['You grow most of your own food all year round', 'You save all of your own seed', 'Small livestock: chickens, and perhaps ducks, rabbits, goats or bees', 'Year-round water from rain, a bore or a spring, with filtering', 'Power and heat with no bought fuel: solar, and wood from your own trees', 'Fast-growing trees planted for firewood and building poles', 'You can make basics: soap, candles, simple clothes repairs, preserved food', 'You can build and fix: basic carpentry, fencing, plumbing and small engines', 'Human and kitchen waste handled safely on site (check your council rules for composting toilets)', 'Medical books, skills and supplies for long periods without a doctor', 'A skill or product you can trade or swap with others', 'You have taught someone else everything you know'] },
      { id: 'water', icon: '💧', t: 'Home water ready', items: ['Stored water for 2 weeks, dated', 'Food-grade containers you can carry (10 to 20 L)', 'Plain unscented bleach and a dropper, or tablets', 'A filter (0.2 micron or finer)', 'Gutters cleaned and meshed', 'First-flush diverter working', 'Tank inlets and overflow screened', 'Tank sludge checked (every 2 to 3 years)', 'Bore water tested this year', 'You know where the mains water tap is'] },
      { id: 'medkit', icon: '💊', t: 'Home medical kit', items: ['First aid kit (bandages, dressings, tape, gloves, scissors)', '2 or more broad elastic (snake) bandages', 'Paracetamol and ibuprofen (check who can take them)', 'Antihistamine tablets', 'Oral rehydration sachets', 'Antiseptic, saline for wounds and eyes', 'Wound closure strips', 'Burn gel dressings', 'Thermometer', 'SAM-type splint or padded splints', 'Ether-containing tick freezing spray (AU: freeze, don\'t squeeze) and fine tweezers for splinters', 'Spare prescription medicines (talk to your GP)', 'Spare glasses', 'Dental kit: temporary filling material, floss, clove oil', 'Sunscreen and insect repellent', 'A first aid book or this app on a charged phone'] },
      { id: 'chooks', icon: '🐔', t: 'Setting up chickens', items: ['Council rules checked (number, distance from houses, roosters)', 'Fox-proof run: mesh roof or high fence, mesh dug in 30 cm or a skirt', 'Coop with 1 nest box per 3 to 4 hens', 'Perches 20 to 30 cm per bird', 'Shade and wind shelter', 'Feeder and waterer that stay clean', 'Layer pellets plus shell grit', 'Dust bath area', 'Mite and worm treatment plan', 'Lock-up routine at dusk'] },
      { id: 'pantry', icon: '🥫', t: 'Pantry staples', items: ['Rice', 'Pasta', 'Rolled oats', 'Flour and yeast', 'Dried beans and lentils', 'Tinned fish and meat', 'Tinned vegetables and tomatoes', 'Tinned fruit', 'Peanut butter', 'Long-life or powdered milk', 'Cooking oil', 'Sugar and honey', 'Salt, pepper, stock cubes, spices', 'Coffee and tea', 'Multivitamins', 'Baby food or formula if needed', 'Pet food', 'Can opener (manual)'] }
    ],
    /* Record keepers (Kit.tracker), saved on this phone. */
    trackers: [
      { id: 'seeds', t: 'Seed stock', note: 'Every variety you hold. Seed past its "test by" date shows as Due: do a germination test (10 seeds on damp paper).',
        fields: [{ id: 'crop', label: 'Crop and variety' }, { id: 'g', label: 'Amount', type: 'number', unit: 'g' }, { id: 'saved', label: 'Saved or bought', type: 'date', today: true }, { id: 'test', label: 'Test by', type: 'date' }, { id: 'where', label: 'Kept where' }], sort: 'test', warnDate: 'test' },
      { id: 'meds', t: 'Medicines held', note: 'Medicines and first aid supplies, with expiry dates. Past their date shows as Due.',
        fields: [{ id: 'what', label: 'Medicine or item' }, { id: 'qty', label: 'Amount', type: 'number' }, { id: 'unit', label: 'Unit (tablets, mL)' }, { id: 'exp', label: 'Expires', type: 'date' }, { id: 'who', label: 'For whom' }], sort: 'exp', warnDate: 'exp' },
      { id: 'pantry', t: 'Pantry stock', note: 'Food stores and use-by dates. Use the oldest first.',
        fields: [{ id: 'item', label: 'Food' }, { id: 'qty', label: 'Amount', type: 'number' }, { id: 'unit', label: 'Unit' }, { id: 'use', label: 'Use by', type: 'date' }], sort: 'use', warnDate: 'use' },
      { id: 'animals', t: 'Animal records', note: 'Matings, births, treatments, withholding periods.',
        fields: [{ id: 'when', label: 'Date', type: 'date', today: true }, { id: 'animal', label: 'Animal' }, { id: 'what', label: 'What happened' }, { id: 'until', label: 'Withhold milk/eggs/meat until', type: 'date' }] },
      { id: 'garden', t: 'Garden diary', note: 'What you planted, where and when. Next year you will thank yourself.',
        fields: [{ id: 'when', label: 'Date', type: 'date', today: true }, { id: 'crop', label: 'Crop' }, { id: 'bed', label: 'Bed' }, { id: 'note', label: 'Notes' }] }
    ],
    /* Step-by-step helpers (Kit.flow). Red flags in our own words, matching healthdirect / ANZCOR / NHMRC / FSANZ advice. */
    flows: [
      { id: 'urgent', icon: '🚑', t: 'Sick or hurt: how urgent is it?', note: 'Answer one question at a time. When in doubt, call 000 or healthdirect 1800 022 222 (24 hours, free, a nurse answers).', start: 'q1',
        nodes: {
          q1: { q: 'Are they not breathing normally, unconscious, or not responding?', opts: [['Yes', 'cpr'], ['No', 'q2']] },
          cpr: { end: 'red', a: '<b>Call 000 now.</b> Start CPR if they are not breathing normally: 30 hard, fast chest pushes then 2 breaths, and keep going (ANZCOR). Send someone for a defibrillator. <a class="xapp" href="xapp:1/survive.html#/g/firstaid">CPR steps in Survive &amp; Hunt</a>' },
          q2: { q: 'Do they have any of these?', help: 'Chest pain or pressure · trouble breathing · face drooping, weak arm or slurred speech · severe bleeding that won\'t stop · a fit · swelling of lips or tongue after a sting or food · a snake or funnel-web bite, or a sting from a box jellyfish, blue-ringed octopus or cone shell · confusion or very hard to wake · a severe burn · a head knock with a blackout, vomiting or a worsening headache · a fever with a stiff neck, or with a rash that doesn\'t fade when you press a glass on it · a baby under 3 months with a fever', opts: [['Yes, one or more', 'red'], ['No', 'q3']] },
          red: { end: 'red', a: '<b>Call 000 now.</b> Do the first aid for that problem while you wait: see <a href="books.html#medicine/heart">Chest pain, stroke, asthma</a>, <a href="books.html#medicine/allergy">Severe allergy</a>, <a href="books.html#fauna/snakes">Snakes</a>. No signal on your phone: still try 000 or 112, which can use another network if there is one. No coverage at all: use a PLB or satellite device.' },
          q3: { q: 'Any of these?', help: 'Vomiting and can\'t keep any fluid down · signs of dehydration in a child or older person · redness spreading fast from a wound, or shivers and feeling very unwell · a broken bone · belly pain that keeps getting worse · heavy bleeding in pregnancy', opts: [['Yes', 'urgentdoc'], ['No', 'q4']] },
          urgentdoc: { end: 'red', a: '<b>Needs a doctor or hospital today, now.</b> Go to the nearest emergency department or call 000 if you can\'t get there safely. Remote: call the Royal Flying Doctor Service or healthdirect for advice. See <a href="books.html#medicine/remote">Remote care</a>.' },
          q4: { q: 'Is it getting worse, lasting more than 2 to 3 days, or are you worried?', opts: [['Yes', 'amber'], ['No', 'green']] },
          amber: { end: 'amber', a: '<b>See a doctor in the next day or so.</b> Call healthdirect on 1800 022 222 for advice now. Go sooner, or call 000, if any of the danger signs start.' },
          green: { end: 'green', a: '<b>Probably safe to look after at home.</b> Rest, fluids, pain relief if needed (<a href="books.html#medkit/pain">doses</a>). Check again in a few hours, and start this helper again if anything changes.' }
        } },
      { id: 'water', icon: '💧', t: 'Is this water safe to drink?', note: 'Based on NHMRC drinking water advice.', start: 'w1',
        nodes: {
          w1: { q: 'Where is it from?', opts: [['Town supply (tap)', 'w2'], ['Rain tank', 'w3'], ['Creek, river, dam or bore', 'w4'], ['Flood water, a drain, or near a mine or chemical spill', 'no']] },
          w2: { q: 'Is there a boil-water notice, or has a flood or main break just happened?', opts: [['Yes', 'boil'], ['No', 'ok']] },
          ok: { end: 'green', a: '<b>Safe to drink.</b> Town water is treated and tested.' },
          w3: { q: 'Has anything got into the tank (ash, a dead animal, fire retardant) or is anyone getting sick?', opts: [['Yes', 'tankbad'], ['No', 'w5']] },
          w5: { q: 'Is the person a baby, pregnant, elderly or has weak immunity?', opts: [['Yes', 'boil'], ['No', 'tankok']] },
          tankok: { end: 'green', a: '<b>Usually fine</b> from a well-kept tank (clean gutters, first-flush diverter, screened inlets). Boil it if in doubt. See <a href="books.html#water/rain">Rainwater tanks</a>.' },
          tankbad: { end: 'red', a: '<b>Don\'t drink it.</b> Use stored or bottled water. Clean and chlorinate the tank: <a href="books.html#water/chlorinate">how</a>.' },
          w4: { q: 'Can you smell fuel or chemicals, see an oily sheen, or see blue-green scum?', opts: [['Yes', 'no'], ['No', 'boil']] },
          boil: { end: 'amber', a: '<b>Treat it first.</b> Clear it, then boil for 1 minute, or add plain bleach (2 drops a litre, wait 30 minutes at 25 °C, 1 hour at 15 °C, or 2 hours at 5 °C), or use a 0.2 micron filter plus bleach. <a href="books.html#water/treat">Full steps</a>' },
          no: { end: 'red', a: '<b>Don\'t drink it, even boiled.</b> Boiling and bleach don\'t remove fuel, chemicals or algae toxins. Use stored or bottled water.' }
        } },
      { id: 'food', icon: '🔌', t: 'Power is out: is the food still OK?', note: 'Food Safety Information Council and FSANZ advice. If in doubt, throw it out.', start: 'f1',
        nodes: {
          f1: { q: 'What kind of food?', opts: [['Meat, chicken, fish, dairy, cooked rice, leftovers', 'f2'], ['Frozen food', 'f3'], ['Fruit, vegetables, bread, hard cheese, butter, sauces', 'fine'], ['A jar or can', 'f5']] },
          f2: { q: 'How long has it been above 5 °C (fridge off with the door opened, or about 4 hours since the power went with the door shut)?', opts: [['Less than 2 hours', 'back'], ['2 to 4 hours', 'now'], ['More than 4 hours, or not sure', 'bin']] },
          back: { end: 'green', a: '<b>OK:</b> put it back in the fridge, or use it.' },
          now: { end: 'amber', a: '<b>Cook or eat it now.</b> Don\'t put it back in the fridge.' },
          bin: { end: 'red', a: '<b>Throw it out.</b> Don\'t taste it to check: germs that cause food poisoning often don\'t change the smell.' },
          f3: { q: 'Does it still have ice crystals, or feel as cold as a fridge?', opts: [['Yes', 'refreeze'], ['No, fully thawed and warm', 'f2']] },
          refreeze: { end: 'green', a: '<b>Safe to refreeze or cook.</b> It may lose some quality. A full freezer stays frozen about 48 hours with the door shut.' },
          fine: { end: 'green', a: '<b>Whole fruit and vegetables</b> are usually fine for a day or two out of the fridge. Throw out anything slimy, mouldy or smelly. <b>Cut fruit, salads and cooked vegetables:</b> throw out after 4 hours.' },
          f5: { q: 'Is it bulging, leaking, spurting, rusty along the seams, or does the lid flex?', opts: [['Yes', 'botul'], ['No', 'canok']] },
          botul: { end: 'red', a: '<b>Throw it out without opening or tasting.</b> It could have botulism. Wear gloves, bag it, wash your hands.' },
          canok: { end: 'green', a: '<b>Fine.</b> Sealed cans and properly processed jars don\'t need power. Once opened, treat it like fresh food.' }
        } }
    ],
    /* everyday words -> the words the books use (search) */
    syn: { diarrhea: 'diarrhoea', runs: 'diarrhoea', 'throw': 'vomiting', vomit: 'vomiting', puke: 'vomiting', spew: 'vomiting', chuck: 'vomiting',
      chooks: 'chickens', chook: 'chicken', hens: 'chickens', faint: 'collapse', heart: 'heart', bleeding: 'bleeding', cut: 'wound', gash: 'wound', stitches: 'closing',
      mushroom: 'mushrooms', toadstool: 'mushrooms', jam: 'canning', bottling: 'canning', jars: 'canning', preserving: 'canning', pickling: 'pickle', smoko: 'meals',
      dunny: 'toilet', loo: 'toilet', bushtucker: 'bush', tucker: 'food', roo: 'kangaroo', croc: 'crocodile', snakebite: 'snake', fridge: 'power', blackout: 'power',
      hypo: 'blood sugar', epipen: 'adrenaline', panadol: 'paracetamol', nurofen: 'ibuprofen', tooth: 'teeth', toothache: 'teeth', baby: 'babies', pregnant: 'childbirth', labour: 'childbirth' }
  };
})();
