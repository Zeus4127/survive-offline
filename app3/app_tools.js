/* app_tools.js: Machines, Power & Build calculators and checklists (shared engine: Kit.calc / Kit.checklist in kit.js).
   They show on the Tools page, and inside chapters with <div data-calc="id"></div> or <div data-list="id"></div>.
   Formulas are standard physics and rules of thumb: copper resistivity 0.0172 ohm mm²/m, density altitude about 120 ft per °C
   above ISA, concrete 1:2:3 about 300 kg cement per m³, pre-mix about 108 × 20 kg bags per m³. */
(function () {
  function r1(n) { return Math.round(n * 10) / 10; }
  function r2(n) { return Math.round(n * 100) / 100; }
  function big(n) { return n >= 100 ? Math.round(n).toLocaleString('en-AU') : r1(n); }
  function hm(h) { var H = Math.floor(h), M = Math.round((h - H) * 60); if (M === 60) { H++; M = 0; } return H + ' h ' + M + ' min'; }
  var SIZES = [1.5, 2.5, 4, 6, 8, 10, 16, 25, 35, 50, 70, 95];
  window.APP_TOOLS = {
    calcs: [
      { id: 'fuelmix', icon: '⛽', t: '2-stroke fuel mix', note: 'Use the ratio on the engine or the oil bottle. Most modern chainsaws and trimmers: 50:1.',
        fields: [{ id: 'l', label: 'Petrol', value: 5, unit: 'L' }, { id: 'r', label: 'Ratio', value: 50, options: [[25, '25:1'], [32, '32:1'], [40, '40:1'], [50, '50:1'], [100, '100:1']] }],
        run: function (v) { var ml = v.l * 1000 / v.r; return 'Add <b>' + r1(ml) + ' mL</b> of 2-stroke oil to ' + v.l + ' L of fresh petrol. (' + r1(1000 / v.r) + ' mL per litre.) Shake before use; mix only what you will use in a month.'; } },
      { id: 'range', icon: '🛣️', t: 'Fuel range', note: 'Towing, sand and headwinds can double fuel use.',
        fields: [{ id: 't', label: 'Fuel carried', value: 140, unit: 'L' }, { id: 'u', label: 'Use', value: 14, unit: 'L/100 km' }, { id: 'res', label: 'Keep in reserve', value: 20, unit: '%' }],
        run: function (v) { if (v.u <= 0) return 'Fuel use must be more than 0.'; var km = v.t / v.u * 100, safe = km * (1 - v.res / 100);
          return 'Full range about <b>' + big(km) + ' km</b>. Plan legs no longer than <b>' + big(safe) + ' km</b> to keep ' + v.res + '% spare.'; } },
      { id: 'boatfuel', icon: '🚤', t: 'Boat fuel: rule of thirds', note: 'One third out, one third back, one third spare.',
        fields: [{ id: 'b', label: 'Engine burns', value: 20, unit: 'L/hour' }, { id: 'h', label: 'Planned running time (out and back)', value: 4, unit: 'hours' }],
        run: function (v) { var need = v.b * v.h * 1.5; return 'Carry at least <b>' + big(need) + ' L</b> (' + big(v.b * v.h) + ' L for the trip plus ' + big(v.b * v.h / 2) + ' L spare).'; } },
      { id: 'navtime', icon: '🧭', t: 'Distance, speed and time (sea or air)', note: '1 nautical mile = 1.852 km. Knots = nautical miles per hour.',
        fields: [{ id: 'd', label: 'Distance', value: 20, unit: 'nautical miles' }, { id: 's', label: 'Speed', value: 15, unit: 'knots' }],
        run: function (v) { if (v.s <= 0) return 'Speed must be more than 0.'; return 'Time: <b>' + hm(v.d / v.s) + '</b>. That is ' + r1(v.d * 1.852) + ' km at ' + r1(v.s * 1.852) + ' km/h. Allow for current and wind.'; } },
      { id: 'density', icon: '🌡️', t: 'Density altitude (rough)', note: 'Rule of thumb: about 120 ft higher for every °C above standard temperature. Use the aircraft manual for real performance.',
        fields: [{ id: 'e', label: 'Airfield elevation', value: 1000, unit: 'ft' }, { id: 't', label: 'Temperature', value: 35, unit: '°C' }],
        run: function (v) { var isa = 15 - 2 * v.e / 1000, da = v.e + 120 * (v.t - isa);
          return 'Density altitude about <b>' + big(da) + ' ft</b>. ' + (da - v.e > 2000 ? '<b>The aircraft will perform as if it is much higher: take-off distance and climb rate get much worse.</b>' : 'Some performance loss.'); } },
      { id: 'wb', icon: '⚖️', t: 'Weight and balance (light aircraft)', note: 'Practice tool only. Arms (distance from the datum) and limits come from YOUR aircraft\'s flight manual. Avgas weighs about 0.72 kg a litre.',
        fields: [{ id: 'ew', label: 'Empty weight', value: 680, unit: 'kg' }, { id: 'ea', label: 'Empty arm', value: 2.2, unit: 'm' },
          { id: 'f', label: 'Front seats', value: 160, unit: 'kg' }, { id: 'fa', label: 'Front arm', value: 2.3, unit: 'm' },
          { id: 'r', label: 'Rear seats', value: 0, unit: 'kg' }, { id: 'ra', label: 'Rear arm', value: 3.0, unit: 'm' },
          { id: 'fu', label: 'Fuel', value: 120, unit: 'L' }, { id: 'fua', label: 'Fuel arm', value: 2.4, unit: 'm' },
          { id: 'b', label: 'Baggage', value: 20, unit: 'kg' }, { id: 'ba', label: 'Baggage arm', value: 3.6, unit: 'm' }],
        run: function (v) { var fw = v.fu * 0.72, w = v.ew + v.f + v.r + fw + v.b, m = v.ew * v.ea + v.f * v.fa + v.r * v.ra + fw * v.fua + v.b * v.ba;
          if (w <= 0) return 'Enter the weights.'; return 'Total weight <b>' + big(w) + ' kg</b> (fuel ' + big(fw) + ' kg). Centre of gravity <b>' + r2(m / w) + ' m</b> from the datum. Check both are inside the limits in the flight manual, for take-off and for landing with less fuel.'; } },
      { id: 'ohm', icon: '💡', t: 'Watts, volts and amps', note: 'Watts = volts × amps.',
        fields: [{ id: 'w', label: 'Device power', value: 60, unit: 'W' }, { id: 'v', label: 'Voltage', value: 12, options: [[12, '12 V'], [24, '24 V'], [48, '48 V'], [230, '230 V']] }, { id: 'h', label: 'Hours used a day', value: 8 }],
        run: function (v) { var a = v.w / v.v; return 'It draws <b>' + r2(a) + ' A</b> and uses <b>' + big(v.w * v.h) + ' Wh a day</b> (' + r1(a * v.h) + ' Ah at ' + v.v + ' V).'; } },
      { id: 'runtime', icon: '🔋', t: 'Battery run time', note: 'Only part of a battery is usable without damage.',
        fields: [{ id: 'ah', label: 'Battery', value: 100, unit: 'Ah' }, { id: 'v', label: 'Voltage', value: 12, options: [[12, '12 V'], [24, '24 V'], [48, '48 V']] },
          { id: 'ty', label: 'Type', value: 0.5, options: [[0.5, 'Lead-acid or AGM (use 50%)'], [0.85, 'Lithium LiFePO4 (use 85%)']] }, { id: 'w', label: 'Load', value: 50, unit: 'W' }],
        run: function (v) { if (v.w <= 0) return 'Load must be more than 0.'; var wh = v.ah * v.v * v.ty; return 'Usable energy about <b>' + big(wh) + ' Wh</b>. Runs a ' + v.w + ' W load for about <b>' + hm(wh / v.w * 0.9) + '</b> (allowing 10% losses).'; } },
      { id: 'powerbudget', icon: '📊', t: 'Daily power budget (12 V camp)', note: 'A 12 V compressor fridge runs about a third of the time in mild weather, half in heat.',
        fields: [{ id: 'f', label: 'Fridge power', value: 50, unit: 'W' }, { id: 'fd', label: 'Fridge running', value: 0.4, options: [[0.33, 'Mild (1/3)'], [0.4, 'Warm'], [0.5, 'Hot (1/2)']] },
          { id: 'l', label: 'Lights', value: 20, unit: 'W' }, { id: 'lh', label: 'Light hours', value: 5 }, { id: 'o', label: 'Phones, radio, other (Wh a day)', value: 60 }],
        run: function (v) { var wh = v.f * 24 * v.fd + v.l * v.lh + v.o; return 'About <b>' + big(wh) + ' Wh a day</b> = <b>' + big(wh / 12) + ' Ah</b> at 12 V. Use the solar calculator to size panels.'; } },
      { id: 'solar', icon: '☀️', t: 'Solar panel and battery size', note: 'Panels give about 75% of their label rating in real use.',
        fields: [{ id: 'wh', label: 'Energy needed a day', value: 800, unit: 'Wh' }, { id: 'psh', label: 'Peak sun hours', value: 4, options: [[2.5, 'Southern winter (2.5)'], [4, 'Average (4)'], [5.5, 'North or summer (5.5)'], [6.5, 'Best summer (6.5)']] },
          { id: 'days', label: 'Cloudy days to cover', value: 2 }, { id: 'ty', label: 'Battery type', value: 0.85, options: [[0.5, 'Lead-acid / AGM'], [0.85, 'Lithium LiFePO4']] }],
        run: function (v) { var pw = v.wh / (v.psh * 0.75), bat = v.wh * Math.max(1, v.days) / v.ty / 12;
          return 'Panels: about <b>' + big(Math.ceil(pw / 10) * 10) + ' W</b>. Battery: about <b>' + big(Math.ceil(bat / 10) * 10) + ' Ah at 12 V</b> to cover ' + Math.max(1, v.days) + ' day(s). Add 20% more panel if panels can\'t face the sun all day.'; } },
      { id: 'vdrop', icon: '🔌', t: '12 V cable size (voltage drop)', note: 'Length is one way: battery to device. Aim for under 3%.',
        fields: [{ id: 'a', label: 'Current', value: 10, unit: 'A' }, { id: 'l', label: 'Cable length (one way)', value: 5, unit: 'm' }, { id: 'v', label: 'System', value: 12, options: [[12, '12 V'], [24, '24 V']] },
          { id: 's', label: 'Cable size', value: 6, options: SIZES.map(function (s) { return [s, s + ' mm² (real copper area)']; }) }],
        run: function (v) { var d = 2 * v.l * v.a * 0.0172 / v.s, pct = d / v.v * 100, need = 2 * v.l * v.a * 0.0172 / (0.03 * v.v);
          var fit = SIZES.filter(function (s) { return s >= need; })[0];
          return 'Drop: <b>' + r2(d) + ' V (' + r1(pct) + '%)</b>. ' + (pct <= 3 ? 'Good.' : pct <= 5 ? 'OK for lights, too much for fridges and chargers.' : '<b>Too much.</b>') + ' For under 3% use at least <b>' + (fit ? fit + ' mm²' : 'a bigger cable than 95 mm², or a shorter run') + '</b>. Note: "B&amp;S" or "6 mm auto cable" sizes are often smaller copper than they sound: check the real mm².'; } },
      { id: 'gensize', icon: '🔧', t: 'Generator size', note: 'Motors (fridges, pumps, compressors, power tools) need about 3 times their running power to start.',
        fields: [{ id: 'run', label: 'Everything running at once', value: 1500, unit: 'W' }, { id: 'm', label: 'Biggest motor (running watts)', value: 400, unit: 'W' }],
        run: function (v) { var need = Math.max(v.run * 1.25, v.run + v.m * 2); return 'Choose a generator of at least <b>' + big(Math.ceil(need / 100) * 100) + ' W</b> (continuous rating). Start motors one at a time.'; } },
      { id: 'ma', icon: '🛞', t: 'Lever and pulley force', note: 'Ideal figures; allow 10 to 30% more for friction.',
        fields: [{ id: 'load', label: 'Load', value: 200, unit: 'kg' }, { id: 'ty', label: 'Machine', value: 'lever', options: [['lever', 'Lever'], ['tackle', 'Block and tackle']] },
          { id: 'a', label: 'Lever: effort arm, or tackle: rope sections holding the load', value: 4 }, { id: 'b', label: 'Lever: load arm (same units)', value: 1 }],
        run: function (v) { var ma = v.ty === 'lever' ? (v.b > 0 ? v.a / v.b : 0) : v.a; if (ma <= 0) return 'Enter sizes above 0.';
          return 'Mechanical advantage about <b>' + r1(ma) + '×</b>. Force needed ≈ <b>' + big(v.load / ma) + ' kg</b> of push or pull (' + big(v.load / ma * 9.8) + ' N), plus friction.' + (v.ty === 'tackle' ? ' You pull ' + r1(ma) + ' m of rope for every 1 m the load rises.' : ''); } },
      { id: 'soap', icon: '🧼', t: 'Soap: how much caustic soda', note: 'Standard saponification values for sodium hydroxide, with 5% extra fat so no lye is left in the bar. Weigh, don\'t measure by volume.',
        fields: [{ id: 'g', label: 'Fat or oil', value: 1000, unit: 'g' }, { id: 's', label: 'Type', value: 0.143, options: [[0.143, 'Tallow (beef or sheep)'], [0.138, 'Lard'], [0.134, 'Olive oil'], [0.135, 'Canola oil'], [0.183, 'Coconut oil']] }],
        run: function (v) { var naoh = v.g * v.s * 0.95; return 'Caustic soda (sodium hydroxide): <b>' + Math.round(naoh) + ' g</b>, dissolved in about <b>' + Math.round(naoh * 2.5) + ' g of water</b>. Add the lye to the water, never the reverse. Goggles and gloves.'; } },
      { id: 'hydro', icon: '💧', t: 'Micro-hydro power from a creek', note: 'Power ≈ 9.81 × flow (L/s) × fall (m) × efficiency. Small systems reach about 50%.',
        fields: [{ id: 'h', label: 'Fall (head)', value: 20, unit: 'm' }, { id: 'q', label: 'Flow in the driest month', value: 5, unit: 'L/s' }, { id: 'e', label: 'Efficiency', value: 50, unit: '%' }],
        run: function (v) { var w = 9.81 * v.q * v.h * v.e / 100; return 'About <b>' + big(w) + ' W</b> all the time = <b>' + r1(w * 24 / 1000) + ' kWh a day</b>.'; } },
      { id: 'dipole', icon: '🗼', t: 'Wire dipole antenna length', note: 'For licensed amateurs. Cut a little long and trim to tune.',
        fields: [{ id: 'f', label: 'Frequency', value: 7.1, unit: 'MHz' }],
        run: function (v) { if (v.f <= 0) return 'Frequency must be more than 0.'; var L = 143 / v.f; return 'Total length about <b>' + r2(L) + ' m</b>: two legs of <b>' + r2(L / 2) + ' m</b> each from the centre feed.'; } },
      { id: 'square', icon: '📐', t: 'Square corners (diagonal check)', note: 'Use for slabs, sheds and set-outs. A 3-4-5 triangle is square.',
        fields: [{ id: 'a', label: 'Length', value: 6, unit: 'm' }, { id: 'b', label: 'Width', value: 4, unit: 'm' }],
        run: function (v) { var d = Math.sqrt(v.a * v.a + v.b * v.b); return 'When square, the diagonal is <b>' + r2(d) + ' m</b> (' + Math.round(d * 1000) + ' mm). Both diagonals must match.'; } },
      { id: 'concrete', icon: '🪨', t: 'Concrete for a slab or footing', note: 'Adds 10% for waste and uneven ground.',
        fields: [{ id: 'l', label: 'Length', value: 3, unit: 'm' }, { id: 'w', label: 'Width', value: 3, unit: 'm' }, { id: 'd', label: 'Depth', value: 100, unit: 'mm' }],
        run: function (v) { var m3 = v.l * v.w * v.d / 1000 * 1.1; return 'About <b>' + r2(m3) + ' m³</b>. That is about <b>' + Math.ceil(m3 * 108) + ' × 20 kg pre-mix bags</b>, or mixed yourself at 1:2:3 about <b>' + Math.ceil(m3 * 300 / 20) + ' × 20 kg bags of cement</b> plus ' + r1(m3 * 0.5) + ' m³ sand and ' + r1(m3 * 0.75) + ' m³ gravel. Over about 1 m³, ordering a truck is easier.'; } }
    ],
    flows: [
      { id: 'stay', icon: '🏜️', t: 'Broken down remote: stay or walk?', note: 'Most people who die after outback breakdowns left their vehicle.', start: 's1',
        nodes: {
          s1: { q: 'Is anyone badly hurt or in danger right now (fire, flood, heat stroke)?', opts: [['Yes', 'help'], ['No', 's2']] },
          help: { end: 'red', a: '<b>Call for help now:</b> 000 or 112 if there is any signal, or set off your <b>PLB</b>. You can also try UHF channel 5 duplex or 40 (not monitored by emergency services — do not count on an answer). First aid: <a class="xapp" href="xapp:1/survive.html#/g/firstaid">Survive &amp; Hunt</a>. Stay together.' },
          s2: { q: 'Does someone know your route and when to raise the alarm?', opts: [['Yes', 's3'], ['No', 's3n']] },
          s3n: { end: 'amber', a: '<b>Stay with the vehicle.</b> Try every way to call out: phone from high ground, UHF ch 40 and 5, satellite messenger. Set off the PLB if you have no other way and water will run short. Make the car easy to see: bonnet up, bright things out, a smoky fire in a safe spot if a plane passes.' },
          s3: { q: 'Is help, a road with traffic or a homestead clearly within a short, safe walk (you can see it or know it is under a few km) and is it cool?', opts: [['Yes', 'walk'], ['No or not sure', 'stay']] },
          walk: { end: 'amber', a: '<b>Only then consider walking</b>, in the cool of the morning or evening, with plenty of water, a hat and a note left in the car saying where you went and when. Better still: one fit person stays with the vehicle.' },
          stay: { end: 'green', a: '<b>Stay with the vehicle.</b> It is shade, shelter and far easier to find than people. Ration effort, not water. Shelter in shade, drink what you need, wait for the search. See <a href="books.html#fix/stuck">Bogged</a> and <a href="books.html#land/kit">kits</a>.' }
        } },
      { id: 'cross', icon: '🌊', t: 'Should I drive through this water?', start: 'c1',
        nodes: {
          c1: { q: 'Is it flood water, or flowing fast over a road or causeway?', opts: [['Yes', 'no'], ['No, a normal creek crossing', 'c2']] },
          no: { end: 'red', a: '<b>Don\'t cross.</b> Flood water kills more Australians than any other part of a flood. 30 cm of flowing water can float a 4WD. Wait, or find another way. <i>If it\'s flooded, forget it.</i>' },
          c2: { q: 'Are you in crocodile country (northern Australia)?', opts: [['Yes', 'c3c'], ['No', 'c3']] },
          c3c: { q: 'Can you see the depth and bottom clearly (watch another vehicle, use a long stick from the bank)? Never wade it.', opts: [['Yes, it\'s shallow', 'c4'], ['No', 'wait']] },
          c3: { q: 'Is it still or slow, and do you know the depth and bottom without getting in (a depth marker, a long stick from the bank, or you watched a car like yours cross)? Don\'t walk in to check.', opts: [['Yes', 'c4'], ['No', 'wait']] },
          wait: { end: 'amber', a: '<b>Not yet.</b> Find out the depth and the bottom from the bank, or wait for another vehicle. Don\'t walk in to check. If in doubt, don\'t cross.' },
          c4: { q: 'Is it deeper than the centre of your wheels (and no snorkel)?', opts: [['Yes', 'deep'], ['No', 'go']] },
          deep: { end: 'red', a: '<b>Too deep for your vehicle.</b> Water in the air intake wrecks the engine. Turn back or wait for the level to drop.' },
          go: { end: 'green', a: '<b>OK to cross with care:</b> low range, steady walking pace with a small bow wave, don\'t stop or change gears midstream. Dry the brakes after. See <a href="books.html#land/4wd">4WD driving</a>.' }
        } },
      { id: 'boatgo', icon: '🚤', t: 'Is it OK to take the boat out today?', start: 'b1',
        nodes: {
          b1: { q: 'Is there a strong wind, gale or storm warning for your waters (BOM)?', opts: [['Yes', 'stay'], ['No', 'b2']] },
          stay: { end: 'red', a: '<b>Stay in.</b> Small boats and warnings don\'t mix. Check again tomorrow.' },
          b2: { q: 'Will you cross a bar, or is the wind forecast to rise above about 15 knots while you\'re out?', opts: [['Yes', 'amber'], ['No', 'b3']] },
          amber: { end: 'amber', a: '<b>Only with experience and a margin.</b> Check the bar report, log on with Marine Rescue, lifejackets on, plan to be back before the wind comes up. See <a href="books.html#water/bars">bars</a>.' },
          b3: { q: 'Safety gear aboard, fuel for the rule of thirds, someone ashore knows your plan?', opts: [['Yes', 'go'], ['No', 'fix']] },
          fix: { end: 'amber', a: '<b>Sort that first.</b> Use the <a href="tools.html#l-boatgear">boat gear checklist</a> and the fuel calculator.' },
          go: { end: 'green', a: '<b>Good to go.</b> Bung in, kill switch on, log on, and keep an eye on the sky.' }
        } },
      { id: 'diy', icon: '⚡', t: 'Can I do this electrical job myself?', start: 'e1',
        nodes: {
          e1: { q: 'Is it only 12 V or 24 V (car, caravan, boat, small solar, battery gear)?', opts: [['Yes', 'ok'], ['No, it\'s 230 V or I\'m not sure', 'e2']] },
          ok: { end: 'green', a: '<b>Yes, extra-low voltage work is fine to do yourself.</b> Fuse every positive near the battery, use the right cable size. See <a href="books.html#power/twelve">12 V systems</a>.' },
          e2: { q: 'Is it just plugging in, resetting a safety switch, or changing a light globe?', opts: [['Yes', 'ok2'], ['No, it involves wiring, a plug, a lead, a power point or the switchboard', 'pro']] },
          ok2: { end: 'green', a: '<b>Yes, that\'s fine.</b> Switch off first. If a safety switch keeps tripping, see <a href="books.html#fix/house">Power off in the house</a>.' },
          pro: { end: 'red', a: '<b>No: call a licensed electrician.</b> In every state this is licensed work. See <a href="books.html#pro/electrical">why</a>.' }
        } },
      { id: 'asb', icon: '☠️', t: 'Could this be asbestos?', note: 'Only a lab test can say for sure. When in doubt, treat it as asbestos.', start: 'a1',
        nodes: {
          a1: { q: 'Was the building, shed, fence or machine part made before 1990?', opts: [['Yes or not sure', 'a2'], ['No, after 1990', 'low']] },
          low: { end: 'green', a: '<b>Unlikely to be asbestos</b> (it was banned in Australia in 2003 and rarely used after the late 1980s). If you\'re unsure, get a sample tested before cutting.' },
          a2: { q: 'Is it fibro sheeting, eaves, a corrugated cement roof, vinyl floor tiles, pipe lagging, an old flue, or old brake or clutch parts?', opts: [['Yes', 'a3'], ['No / not sure', 'test']] },
          test: { end: 'amber', a: '<b>Could be.</b> Don\'t cut or drill it. Get a sample tested by an accredited lab (search "asbestos testing" in your state) before work.' },
          a3: { q: 'Is it damaged, crumbly or broken, or do you need to cut, drill or remove it?', opts: [['Yes', 'pro'], ['No, it\'s intact and I\'ll leave it', 'leave']] },
          leave: { end: 'amber', a: '<b>Treat it as asbestos and leave it alone.</b> Painted, intact sheeting is lower risk. Don\'t water-blast, sand or drill it.' },
          pro: { end: 'red', a: '<b>Stop. Get advice before you touch it.</b> Friable (crumbly) asbestos and most removals need a licensed removalist. See <a href="books.html#pro/asbestos">Asbestos</a>.' }
        } },
      { id: 'drone', icon: '🚁', t: 'Can I fly my drone here?', note: 'CASA drone safety rules for flying for fun. Always check a CASA-verified drone safety app too.', start: 'd1',
        nodes: {
          d1: { q: 'Is there an emergency going on nearby (fire, police, rescue, crash)?', opts: [['Yes', 'no'], ['No', 'd2']] },
          no: { end: 'red', a: '<b>Don\'t fly.</b> Drones near emergencies ground water bombers and rescue aircraft.' },
          d2: { q: 'Will you be within 5.5 km of a controlled airport (one with a tower), and is your drone over 250 g?', opts: [['Yes', 'no2'], ['No', 'd3']] },
          no2: { end: 'red', a: '<b>Not here</b> (unless you have CASA approval). Move further away.' },
          d3: { q: 'Can you keep it below 120 m, in your sight, at least 30 m from people, and never over anyone?', opts: [['Yes', 'd4'], ['No', 'no3']] },
          no3: { end: 'red', a: '<b>Not like that.</b> Pick a place and flight plan where you can keep all those rules.' },
          d4: { q: 'Is there a small airfield or helipad within 5.5 km?', opts: [['Yes', 'watch'], ['No', 'ok']] },
          watch: { end: 'amber', a: '<b>Only while no aircraft are flying there.</b> Land straight away if one appears.' },
          ok: { end: 'green', a: '<b>OK to fly</b> by day, one drone at a time, respecting privacy and local park rules. See <a href="books.html#air/drones">Drones</a>.' }
        } },
      { id: 'build', icon: '🏚️', t: 'Do I need approval to build this?', note: 'A rough guide. Your council has the final say: a phone call to the duty planner is free.', start: 'p1',
        nodes: {
          p1: { q: 'Will people sleep or live in it?', opts: [['Yes', 'yes'], ['No', 'p2']] },
          yes: { end: 'red', a: '<b>Almost certainly needs approval</b> (planning and building), and must meet the building code including bushfire rules. See <a href="books.html#pro/permits">Permits</a>.' },
          p2: { q: 'Is it a small garden shed or structure (often under about 10 to 20 m² and 2.4 m high), away from boundaries, not in a heritage or flood area?', opts: [['Yes', 'maybe'], ['No, bigger or close to a boundary', 'yes2']] },
          maybe: { end: 'green', a: '<b>Often exempt</b>, if it meets your state\'s exempt-development rules exactly. Check the rules or ask council, and still build it to kit or engineering specs.' },
          yes2: { end: 'amber', a: '<b>Likely needs approval</b> and often engineering (wind region). Kit sheds come with the paperwork councils want.' }
        } }
    ],
    trackers: [
      { id: 'service', t: 'Vehicle and machine service log', note: 'What was done, at what hours or kilometres, and when the next service is due. Due items are flagged.',
        fields: [{ id: 'when', label: 'Date', type: 'date', today: true }, { id: 'machine', label: 'Machine' }, { id: 'odo', label: 'Km or hours', type: 'number' }, { id: 'job', label: 'Work done' }, { id: 'next', label: 'Next due', type: 'date' }], warnDate: 'next' },
      { id: 'fuel', t: 'Fuel store', note: 'Every container: type, litres, date filled and stabiliser. Rotate the oldest first (petrol keeps 3 to 6 months).',
        fields: [{ id: 'type', label: 'Fuel' }, { id: 'l', label: 'Litres', type: 'number', unit: 'L' }, { id: 'filled', label: 'Filled', type: 'date', today: true }, { id: 'use', label: 'Use by', type: 'date' }, { id: 'where', label: 'Kept where' }], sort: 'use', warnDate: 'use' },
      { id: 'spares', t: 'Spare parts and consumables', note: 'Filters, belts, plugs, oil, bearings, fuses, tyres: what you hold and for which machine.',
        fields: [{ id: 'part', label: 'Part' }, { id: 'fits', label: 'Fits' }, { id: 'qty', label: 'Quantity', type: 'number' }, { id: 'where', label: 'Kept where' }] },
      { id: 'battery', t: 'Battery and power log', note: 'Resting voltage, solar or generator charge, problems. Spot a failing battery early.',
        fields: [{ id: 'when', label: 'Date', type: 'date', today: true }, { id: 'bank', label: 'Battery or bank' }, { id: 'v', label: 'Resting volts', type: 'number', unit: 'V' }, { id: 'note', label: 'Notes' }] },
      { id: 'genhours', t: 'Generator and engine hours', note: 'Hours run and fuel used: plan oil changes and fuel needs.',
        fields: [{ id: 'when', label: 'Date', type: 'date', today: true }, { id: 'machine', label: 'Machine' }, { id: 'h', label: 'Hours run', type: 'number', unit: 'h' }, { id: 'fuel', label: 'Fuel used', type: 'number', unit: 'L' }] }
    ],
    // (more helpers added in v0.6.0)
    syn: { ute: 'vehicle', servo: 'fuel', jerry: 'fuel', genny: 'generator', genset: 'generator', jumper: 'jump', sparky: 'electrician', chippy: 'timber', tinny: 'tinny',
      bogged: 'bogged', stuck: 'bogged', dunny: 'toilet', loo: 'toilet', longdrop: 'long drop', cb: 'uhf', walkie: 'uhf', blackout: 'outage', fridge: 'fridge', puncture: 'tyre', flat: 'flat',
      tire: 'tyre', tires: 'tyres', gas: 'gas', lpg: 'gas', ute2: 'vehicle', caravan: 'caravan', van: 'caravan', winch: 'winch', mower: 'mower', whipper: 'trimmer', snipper: 'small engines',
      chopper: 'helicopter', heli: 'helicopter', plane: 'aircraft', drone: 'drones', yacht: 'sail', jetski: 'jet', skidoo: 'jet', welder: 'welding', forge: 'blacksmith', shed: 'sheds', hut: 'hut', fence: 'fence', fencing: 'fence' },
    lists: [
      { id: 'precheck', icon: '🔍', t: 'Vehicle pre-trip check', items: ['Engine oil level and colour', 'Coolant in the overflow bottle (engine cold)', 'Brake fluid between MIN and MAX', 'Belts and hoses: no cracks or soft spots', 'Tyre pressures cold, including the spare', 'Tread at least 1.5 mm, no sidewall cuts', 'Lights, indicators, brake lights', 'Wipers and washer fluid', 'Battery terminals tight and clean', 'No fresh drips under the car', 'Load tied down and within limits'] },
      { id: 'recoverykit', icon: '🪢', t: 'Recovery kit', items: ['Rated recovery points front and rear', 'Snatch strap rated 2 to 3 × vehicle weight', 'Two rated soft or bow shackles', 'Recovery damper or blanket', 'Tree trunk protector', 'Recovery boards (pair)', 'Long-handled shovel', 'Tyre deflator and pressure gauge', '12 V compressor', 'Leather gloves', 'UHF radio to agree signals'] },
      { id: 'carkit', icon: '🧰', t: 'Everyday car kit', items: ['Spare tyre, jack, wheel brace (checked)', 'Jump pack or jumper leads', 'Tyre plug kit and gauge', 'Torch and spare batteries', 'First aid kit', 'Water: 2 L a person', 'Phone charger cable', 'Basic tools: screwdrivers, pliers, spanners, tape', 'Cable ties and duct tape', 'Hi-vis vest and warning triangle', 'Spare key somewhere safe'] },
      { id: 'remotekit', icon: '🏜️', t: 'Remote and outback extras', items: ['PLB registered with AMSA', 'UHF CB (80 channel)', 'Satellite messenger or phone', 'Water: at least 7 L a person a day (10 in extreme heat), 3 days spare, plus 20 L for emergencies and radiator water', 'Food for 3 extra days', 'Spare fuel in approved cans', 'Fuel and air filters, fan belt, radiator hoses', 'Self-amalgamating tape and epoxy putty', 'Engine oil and coolant top-up', 'Paper maps and compass', 'Trip plan left with someone'] },
      { id: 'boatgear', icon: '🛟', t: 'Boat safety gear', items: ['Lifejacket for every person (right size, serviced)', '406 MHz EPIRB registered (beyond 2 nm)', 'Marine radio and how to use it', 'Flares in date and V-sheet', 'Anchor, chain and enough rope', 'Bilge pump or bailer', 'Fire extinguisher', 'Oars or paddles', 'Torch and whistle', 'First aid kit and drinking water', 'Bung in! Kill switch lanyard clipped on', 'Logged on with Marine Rescue'] },
      { id: 'preflight', icon: '✈️', t: 'Before flying (pilot\'s own checklist is the real one)', items: ['Weather forecast and NOTAMs checked', 'Maintenance release in date, no open defects', 'Weight and balance worked out', 'Fuel dipped and drained, right type', 'Oil level', 'Walk-around: controls, tyres, prop, pitot cover off', 'ELT or PLB on board', 'Flight plan or SARTIME with someone', 'Charts and radio frequencies ready', 'Passengers briefed (belts, doors, emergency)'] },
      { id: 'outagekit', icon: '🕯️', t: 'Blackout kit for home', items: ['Torches or headlamps for everyone', 'Spare batteries', 'Battery or wind-up radio', 'Power bank charged', 'Esky and ice bricks in the freezer', 'Food that needs no cooking', 'Stored water', 'Know where the main switch is', 'Life support registered with retailer (if needed)', 'Network company outage number', 'Generator stored with fuel, run monthly (never indoors)'] },
      { id: 'siteplan', icon: '📐', t: 'Site plan check', items: ['Above flood level', 'No big dead limbs overhead', 'Water source identified and protected', 'Toilets 50 m+ from water, downhill and downwind', 'Kitchen between living and toilets', 'Fuel store away from sleeping areas', 'Fire break cleared around buildings', 'Firefighting water and pump', 'Two ways out', 'All-weather access track', 'Council rules checked'] }
    ]
  };
})();

/* ---- machine_tools.js ---- */
/* machine_tools.js (SK Pro, 18 Nov 2026): extra records for SK Machines, Power & Build, appended to app_tools.js.
   A logbook and a data card per machine, so the group builds its own manual for the machines it actually has. */
(function () {
  var T = window.APP_TOOLS; if (!T) return;
  T.trackers = T.trackers || [];
  T.trackers.unshift(
    { id: 'machlog', t: 'Machine logbook', note: 'Every fault, test, repair and service, for every machine. In a few years this is your manual. Keep a paper copy with the machine.', sort: 'when',
      fields: [{ id: 'when', label: 'Date', type: 'date', today: true }, { id: 'machine', label: 'Machine' }, { id: 'hrs', label: 'Hours or km', type: 'number' },
        { id: 'symptom', label: 'Symptom or job' }, { id: 'found', label: 'What was tested and found' }, { id: 'fix', label: 'What fixed it, parts used' }, { id: 'who', label: 'Who' }] },
    { id: 'machcard', t: 'Machine data card', note: 'Copy these off the plates, the handbook and the parts themselves while you can still read them. See Read it off the thing.', sort: 'machine',
      fields: [{ id: 'machine', label: 'Machine (make, model, year)' }, { id: 'vin', label: 'VIN or serial number' }, { id: 'engine', label: 'Engine code and fuel' },
        { id: 'oil', label: 'Engine oil type and litres' }, { id: 'filters', label: 'Oil, fuel and air filter numbers' }, { id: 'belts', label: 'Belt numbers' },
        { id: 'tyres', label: 'Tyre size and pressures' }, { id: 'battery', label: 'Battery size, CCA' }, { id: 'plugs', label: 'Spark or glow plug number and gap' },
        { id: 'other', label: 'Other fluids, torque figures, notes' }] }
  );
})();

/* Tools used by chapters in this book that came from the Skills book. */
(function () {
  var T = window.APP_TOOLS;
  function r1(n) { return Math.round(n * 10) / 10; }
  function big(n) { return Math.abs(n) >= 100 ? Math.round(n).toLocaleString('en-AU') : r1(n); }
  var SAP = { olive: 0.1353, coconut: 0.1830, tallow: 0.1428, lard: 0.1410, canola: 0.1240, sunflower: 0.1358, castor: 0.1286 };
  T.calcs = (T.calcs || []).concat([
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
            (coc > 35 ? ' <br>⚠️ Over 35% coconut can dry the skin: raise the superfat to 15–20% or use less coconut.' : '') + (v.sf < 3 ? ' <br>⚠️ Superfat under 3% risks harsh soap.' : ''); } }
  ]);
  T.lists = (T.lists || []).concat([
      { id: 'chemshed', icon: '🏷️', t: 'Chemical shed check', items: ['Every chemical in its original, labelled container', 'Nothing in drink bottles or food containers', 'Stored up high or locked, away from children and pets', 'Acids kept apart from bleach and other bases', 'Pool chlorine kept dry, alone, away from oils and fuel', 'Fuel in approved containers, away from ignition', 'Safety Data Sheets printed for the main products', 'Gloves, goggles and a mask at the door', 'Poisons Information 13 11 26 written on the wall', 'Old chemicals taken to the council collection day'] },
      { id: 'soapday', icon: '🧼', t: 'Soap-making day', items: ['Kids and pets out of the room', 'Goggles, rubber gloves, long sleeves, closed shoes', 'Window open or work outside', 'Scales checked with a known weight', 'Recipe run through the lye calculator', 'No aluminium pots or spoons', 'Lye added to water, never water to lye', 'Lye water labelled and not left unattended', 'Vinegar NOT used on skin burns: running water for 20 minutes', 'Mould lined, towel ready', 'Bars dated and set to cure 4 to 6 weeks'] }
  ]);
})();
