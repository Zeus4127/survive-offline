/* node tests/calcs.test.js : each answer below was worked out by hand first. */
'use strict';
var c = require('../offline-calcs.js'), fails = 0, n = 0;
function eq(name, got, want) { n++; var ok = typeof want === 'number' ? Math.abs(got - want) < 0.051 : got === want; if (!ok) { fails++; console.log('FAIL ' + name + ': got ' + got + ', want ' + want); } }
/* NSW Health: 4 to 5% bleach, 2 drops a litre clear, 4 cloudy */
eq('10 L 4% clear', c.bleach(10, 4, 1).drops, 20); eq('  mg/L', c.bleach(10, 4, 1).mgL, 4);          /* 20 x .05 = 1 mL; 1 mL x 40 mg = 40 mg in 10 L */
eq('1 L 5% clear', c.bleach(1, 5, 1).drops, 2); eq('  mg/L', c.bleach(1, 5, 1).mgL, 5);                /* .1 mL x 50 = 5 mg in 1 L */
eq('1 L 4% cloudy', c.bleach(1, 4, 2).drops, 4); eq('10 L 5% cloudy', c.bleach(10, 5, 2).drops, 40);
eq('200 L 4% mL', c.bleach(200, 4, 1).ml, 20);
eq('10 L 12.5%', c.bleach(10, 12.5, 1).drops, 6); eq('  mg/L', c.bleach(10, 12.5, 1).mgL, 3.75);      /* 6 x .05 x 125 = 37.5 mg in 10 L */
eq('1 L 12.5% is too small', c.bleach(1, 12.5, 1).small > 1, true);
[NaN, 0, -5].forEach(function (x) { eq('water ' + x + ' asks', !!c.bleach(x, 4, 1).ask, true); });
[4, 5, 6, 12.5].forEach(function (S) { [1, 2].forEach(function (C) { for (var L = 0.5; L <= 1000; L += 0.5) { var r = c.bleach(L, S, C), at = r.small || L, mg = r.drops * 0.05 * S * 10 / at; if (r.ask || mg > 5 * C + 1e-6 || mg < 3.75 * C - 1e-6) { eq('dose in range ' + [L, S, C], mg, 4 * C); } } }); }); n++;
/* wind chill, checked against the published table: 0 °C 20 km/h = -5; -10 °C 30 km/h = -20 */
eq('0C 20', Math.round(c.wind(0, 20).feels), -5); eq('-10C 30', Math.round(c.wind(-10, 30).feels), -20); eq('6C 35', c.wind(6, 35).feels, 1.0);
eq('15C has no wind chill', c.wind(15, 40).feels, 15); eq('blank temp asks', !!c.wind(NaN, 10).ask, true); eq('blank wind asks', !!c.wind(5, NaN).ask, true); eq('wind -5 asks', !!c.wind(5, -5).ask, true);
/* food: 2 adults 14 days warm: 2 x 14 x 12 = 336 L; 4,800 kcal a day, 67,200 in all. Mix = 39,550 + 7,590 + 6,480 = 53,620 kcal; x 1.2533 = 14.2 kg, 2.9 kg, 1.0 L */
var h = c.rations('home', 2, 0, 14, 'warm'); eq('water', h.water, 336); eq('drums', h.drums, 17); eq('kcal', h.kcal, 4800); eq('grain', h.grain, 14.2); eq('beans', h.beans, 2.9); eq('oil', h.oil, 1);
eq('staples cover the energy', Math.abs((h.grain * 3500 + h.beans * 3300 + h.oil * 8100) / 67200 - 1) < 0.02, true);
var w = c.rations('foot', 2, 1, 3, 'warm'); eq('foot water', w.water, 45); eq('each', w.waterEach, 22.5); eq('food', w.foodEach, 2.9); eq('kcal', w.kcal, 7280);   /* 2.6 x .75 x 3 / 2 = 2.925 */
eq('0 adults asks', !!c.rations('home', 0, 0, 14, 'warm').ask, true); eq('blank days asks', !!c.rations('home', 2, 0, NaN, 'warm').ask, true);
/* 100 Ah x 12 V x 85% = 1,020 Wh; / 45 W x .9 = 20.4 h. 200 W x 4 h x .75 = 600 Wh; need 1,080; 1,080 / 3 = 360 W in all, 160 more */
var s = c.solar(100, 12, 0.85, 45, 200, 4); eq('Wh', s.wh, 1020); eq('hours', s.hours, 20.4); eq('made', s.made, 600); eq('need', s.need, 1080); eq('total W', s.total, 360); eq('extra W', s.extra, 160);
eq('blank load asks', !!c.solar(100, 12, 0.85, NaN, 200, 4).ask, true);
/* the same bleach sum in book 2 must agree */
global.window = global; require('../app2/app_tools.js');
var t = JSON.stringify(Object.keys(global.APP_TOOLS || {})), b = null; (global.APP_TOOLS.calcs || []).forEach(function (x) { if (x.id === 'bleach') b = x; });
if (!b) eq('book 2 bleach found in ' + t, false, true);
else [[10, 4, 1], [1, 5, 1], [1, 4, 2], [200, 4, 1], [10, 12.5, 1], [10, 6, 1]].forEach(function (a) { var r = c.bleach(a[0], a[1], a[2]), txt = b.run({ l: a[0], s: a[1], c: a[2] }); eq('book 2 ' + a, txt.indexOf(r.drops + ' drop') >= 0, true); });
if (b) eq('book 2 blank asks', /How much water/.test(b.run({ l: '', s: 4, c: 1 })), true);
console.log(n - fails + ' of ' + n + ' passed'); process.exit(fails ? 1 : 0);
