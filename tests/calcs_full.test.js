/* node tests/calcs_full.test.js : normal, zero, negative, blank, invalid, huge amounts across offline-calcs.js & app2/app_tools.js (all 6 strengths including 2% NZ & 8.25%), checked against written tables. */
'use strict';
var fs = require('fs'), path = require('path');
var c = require('../offline-calcs.js');
global.window = global;
require('../app2/app_tools.js');
var app2 = {};
(global.APP_TOOLS.calcs || []).forEach(function (x) { app2[x.id] = x; });

var fails = 0, checks = 0;
function ok(name, cond, detail) {
  checks++;
  if (!cond) { fails++; console.log('FAIL ' + name + ': ' + detail); }
}

// 1. Bleach calculator vs written Book 2 table (app2/books_all.js) — ALL 6 strengths including 2% NZ & 8.25%
var book2 = fs.readFileSync(path.join(__dirname, '../app2/books_all.js'), 'utf8');
var TABLE_CASES = [
  // [strength, L, clarity, wantDrops, wantSmall, wantMl]
  [2, 1, 1, 5, null, 0.25],     // Get Ready NZ: 5 drops/L = 5.0 mg/L
  [2, 1, 2, 10, null, 0.5],     // 2% cloudy: 10 drops/L = 10.0 mg/L
  [2, 0.5, 1, 2, null, 0.1],    // 0.5 L: 2 drops = 4.0 mg/L (3 drops = 6.0 > 5)
  [2, 10, 1, 50, null, 2.5],    // 10 L: 50 drops = 2.5 mL = 5.0 mg/L
  [2, 20, 1, 100, null, 5.0],   // 20 L: 100 drops = 5.0 mL = 5.0 mg/L
  [4, 1, 1, 2, null, 0.1],
  [4, 1, 2, 4, null, 0.2],
  [4, 20, 1, 40, null, 2.0],
  [5, 1, 1, 2, null, 0.1],
  [5, 1, 2, 4, null, 0.2],
  [5, 20, 1, 40, null, 2.0],
  [6, 1, 1, 2, 1.5, null],      // matches table: "2 drops per 1.5 L (treat at least 1.5 L)"
  [6, 1.5, 1, 2, null, 0.1],
  [6, 20, 1, 26, null, 1.3],    // matches table: "1.3 mL (26 drops)"
  [8.25, 1, 1, 1, null, 0.05],  // matches table: "1 drop per litre" (4.1 mg/L)
  [8.25, 1, 2, 2, null, 0.1],   // 8.25% cloudy: 2 drops = 8.3 mg/L
  [8.25, 20, 1, 19, null, 0.95],// matches table: "0.95 mL (19 drops)"
  [12.5, 1, 1, 1, 1.5, null],   // matches table: "1 drop per 1.5 L"
  [12.5, 1.5, 1, 1, null, 0.05],
  [12.5, 2, 1, 2, 2.5, null],   // matches table: "2 drops per 2.5 L"
  [12.5, 2.5, 1, 2, null, 0.1],
  [12.5, 20, 1, 12, null, 0.6], // matches table: "0.6 mL (12 drops)"
];
TABLE_CASES.forEach(function (tc) {
  var S = tc[0], L = tc[1], C = tc[2], wd = tc[3], ws = tc[4], wml = tc[5];
  var r = c.bleach(L, S, C);
  ok('hub bleach ' + S + '% ' + L + 'L C=' + C, r.drops === wd && (ws ? r.small === ws : !r.small) && (wml == null || Math.abs(r.ml - wml) < 0.001), JSON.stringify(r));
  var mg = r.drops * 0.05 * S * 10 / (r.small || L);
  ok('hub bleach mg/L safe ' + S + '% ' + L + 'L', mg >= 3.75 * C - 1e-6 && mg <= 5.0 * C + 1e-6, 'mg/L=' + mg);
  var txt = app2.bleach.run({ l: L, s: S, c: C });
  var dropPhrase = wd + (wd === 1 ? ' drop' : ' drops');
  ok('book2 bleach agrees ' + S + '% ' + L + 'L', txt.indexOf(dropPhrase) >= 0 && (!ws || txt.indexOf('Treat ' + ws + ' L') >= 0), txt);
});
// Verify sweep across all 6 strengths from 0.5 L to 500 L never exceeds 5 mg/L clear / 10 mg/L cloudy
[2, 4, 5, 6, 8.25, 12.5].forEach(function (S) {
  [1, 2].forEach(function (C) {
    var bad = null;
    for (var L = 0.5; L <= 500; L += 0.5) {
      var r = c.bleach(L, S, C), at = r.small || L, mg = r.drops * 0.05 * S * 10 / at;
      if (r.ask || mg > 5 * C + 1e-6 || mg < 3.75 * C - 1e-6) { bad = [L, r, mg]; break; }
    }
    ok('sweep ' + S + '% C=' + C + ' 0.5-500L in [3.75,5.0]*C', !bad, JSON.stringify(bad));
  });
});
// Verify Book 2 dropdown lists all 6 strengths
var opts = app2.bleach.fields[1].options.map(function (o) { return o[0]; });
ok('book2 bleach dropdown has 2,4,5,6,8.25,12.5', JSON.stringify(opts) === '[2,4,5,6,8.25,12.5]', JSON.stringify(opts));
ok('book2 table text has 2% NZ', /2% \(NZ household bleach/.test(book2) && /5\.0 mL \(100 drops\)/.test(book2), 'missing 2% NZ match');
ok('book2 table text has 6% 1.5L', /2 drops per 1\.5 L/.test(book2) && /1\.3 mL \(26 drops\)/.test(book2), 'missing 6% match');
ok('book2 table text has 12.5% 1.5L/2.5L', /1 drop per 1\.5 L, or 2 drops per 2\.5 L/.test(book2) && /0\.6 mL \(12 drops\)/.test(book2), 'missing 12.5% match');

// 2. Edge cases: zero, negative, blank, NaN, invalid string, huge (>100,000)
[0, -1, -50, '', NaN, 'abc', 100001, 1e9].forEach(function (bad) {
  var r = c.bleach(bad, 4, 1);
  ok('hub bleach rejects ' + String(bad), !!r.ask, JSON.stringify(r));
  var b2 = app2.bleach.run({ l: bad, s: 4, c: 1 });
  ok('book2 bleach rejects ' + String(bad), /How much water/.test(b2), b2);
});
var rMax = c.bleach(100000, 4, 1);
ok('hub bleach 100,000L works', !rMax.ask && rMax.ml === 10000, JSON.stringify(rMax));
ok('book2 bleach 100,000L works', /10000 mL/.test(app2.bleach.run({ l: 100000, s: 4, c: 1 })), app2.bleach.run({ l: 100000, s: 4, c: 1 }));

// 3. Wind chill: normal, zero, negative, huge
ok('wind normal 0C 20km/h', Math.round(c.wind(0, 20).feels) === -5, JSON.stringify(c.wind(0, 20)));
ok('wind zero 0C 0km/h', c.wind(0, 0).feels === 0 && !c.wind(0, 0).chill, JSON.stringify(c.wind(0, 0)));
ok('wind negative -20C 30km/h', c.wind(-20, 30).feels < -20, JSON.stringify(c.wind(-20, 30)));
ok('wind rejects negative wind', !!c.wind(5, -10).ask, JSON.stringify(c.wind(5, -10)));
ok('wind rejects huge temp 999', !!c.wind(999, 20).ask, JSON.stringify(c.wind(999, 20)));
ok('wind rejects huge wind 999', !!c.wind(5, 999).ask, JSON.stringify(c.wind(5, 999)));

// 4. Rations: normal, zero, negative, huge
ok('rations normal home', c.rations('home', 2, 1, 14, 'warm').water === 504, JSON.stringify(c.rations('home', 2, 1, 14, 'warm')));
ok('rations normal foot', c.rations('foot', 2, 0, 3, 'warm').water === 30, JSON.stringify(c.rations('foot', 2, 0, 3, 'warm')));
ok('rations zero adults rejected', !!c.rations('home', 0, 0, 14, 'warm').ask, '');
ok('rations negative days rejected', !!c.rations('home', 2, 0, -5, 'warm').ask, '');
ok('rations huge adults 9999 rejected', !!c.rations('home', 9999, 0, 14, 'warm').ask, '');
ok('rations huge days 99999 rejected', !!c.rations('home', 2, 0, 99999, 'warm').ask, '');

// 5. Solar: normal, zero, negative, huge
ok('solar normal', Math.abs(c.solar(100, 12, 0.85, 45, 200, 4).hours - 20.4) < 0.05, JSON.stringify(c.solar(100, 12, 0.85, 45, 200, 4)));
ok('solar zero panel allowed', !c.solar(100, 12, 0.85, 45, 0, 4).ask, '');
ok('solar zero Ah rejected', !!c.solar(0, 12, 0.85, 45, 200, 4).ask, '');
ok('solar negative load rejected', !!c.solar(100, 12, 0.85, -10, 200, 4).ask, '');
ok('solar huge Ah 1e9 rejected', !!c.solar(1e9, 12, 0.85, 45, 200, 4).ask, '');
ok('solar huge load 1e9 rejected', !!c.solar(100, 12, 0.85, 1e9, 200, 4).ask, '');

console.log((checks - fails) + ' of ' + checks + ' full calculator checks passed');
process.exit(fails ? 1 : 0);
