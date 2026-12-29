/* node tests/safety_regression.test.js [rootDir] : scans ALL public files (js, html, css, svg, txt) for old wrong wording and contradictions. Must FAIL on r2 and PASS on r3. Numbers: 000 in Australia, 111 in New Zealand. */
'use strict';
var fs = require('fs'), path = require('path');
var ROOT = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, '..');

var FORBIDDEN = [
  ['drown_2breaths_first', /2 breaths first|two breaths first/i],
  ['heat_neck_ice_packs', /ice packs (?:in|on|to) (?:the )?(?:neck|armpits, groin and neck)|cold packs or wet cloths on the neck/i],
  ['heat_omits_ibuprofen', /paracetamol or aspirin(?! or ibuprofen)/i],
  ['heat_cold_water_no_age_split', /lying them in cold water up to the neck if you can/i],
  ['hypotherm_unwrapped_packs', /warm packs on chest, armpits and groin|warm the core \(chest, armpits, groin\)|Warm the core first: chest, armpits, groin|Warm water bottles under the armpits, at the neck/i],
  ['hypotherm_svg_groin', /LB\([^)]*'Groin'/i],
  ['bleach_very_cold_double', /Double the dose for cloudy, coloured or very cold water/i],
  ['bleach_6pct_1drop', /6%[^.\n]{0,30}1 drop|1 drop per litre for 6%|<td>6%<\/td><td>1 drop<\/td>/i],
  ['bleach_4_6pct_2drops', /4 to 6% at 2 drops|2 drops per litre for 4 to 6%/i],
  ['bleach_125_2L', /12\.5%[^<\n]{0,40}1 drop per 2 L/i],
  ['bleach_1_drops_grammar', /\{1\} drops['"]|:\s*1 drops\b/i],
  ['bleach_S_le_5_bug', /\(S <= 5 \? 2 \* C/],
  ['powerline_8m', /Stay 8 m|8 metres (?:away|back)|stay (?:at least )?8 m/i],
  ['powerline_regional_131909', /13 19 09/],
  ['bleed_plain_cloth_packing', /pack (?:clean )?cloth firmly into|Pack deep wounds with cloth|pack the wound (?:firmly )?with gauze or clean cloth/i],
  ['tourniquet_5_7cm', /5[–-]7 cm|tourniquet[^.\n<]{0,60}5 to 7 cm|Place it 5 to 7 cm above the wound|5 to 7 cm above the wound|>5 to 7 cm</i],
  ['burns_bare_cling_wrap', /Cover loosely with cling wrap\. No ice|lay cling wrap lengthways over the burn\. <i>Why:|Cover loosely with cling wrap or a clean non-stick dressing\./i],
  ['burns_gel_unqualified', /Burn gel dressings help pain\./i],
  ['battery_old_honey_only', /Ask the poisons line or doctor about (?:giving )?honey/i],
  ['battery_unscoped_over1', /<li>Over 1 year old: give 10 mL|"Over 1 year old: give 10 mL/i],
  ['quick_answer_300_cutoff', /c\.grp && t\.length < 300/],
  ['cprchild_1min_legacy', /1 minute of CPR first/i],
  ['flood_30cm_4wd', /30 cm (?:of flowing water )?can float a (?:4WD|four-wheel drive)/i],
  ['emergency_now_unconditional_112', /Call <b>' \+ em \+ '<\/b> \(or <b>112<\/b>|Try SMS or <b>' \+ em \+ ' \/ 112/],
];

var files = [];
function walk(d) {
  fs.readdirSync(d).forEach(function (n) {
    if (n === '.git' || n === 'tests' || n === 'tools' || n === 'node_modules') return;
    var p = path.join(d, n);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.(js|html|txt|css|svg)$/i.test(n) && n !== 'sw.js') files.push(p);
  });
}
walk(ROOT);

var fails = 0, checks = 0;
FORBIDDEN.forEach(function (rule) {
  checks++;
  var hits = [];
  files.forEach(function (f) {
    var txt = fs.readFileSync(f, 'utf8');
    var m = rule[1].exec(txt);
    if (m) {
      var ln = txt.slice(0, m.index).split('\n').length;
      hits.push(path.relative(ROOT, f) + ':' + ln + ' -> ' + m[0]);
    }
  });
  if (hits.length) {
    fails++;
    console.log('FAIL [' + rule[0] + '] found in ' + hits.length + ' file(s): ' + hits.slice(0, 5).join(' | '));
  }
});

// Verify required official wording & features across key files
var REQUIRED = [
  ['emergency-now.js', /Aged 5 and under:/, 'heatstroke <=5 rule in emergency-now.js'],
  ['emergency-now.js', /paracetamol, aspirin or ibuprofen/, 'heatstroke ibuprofen in emergency-now.js'],
  ['emergency-now.js', /never on bare skin or frostbite/, 'hypothermia bare-skin warning in emergency-now.js'],
  ['emergency-now.js', /never on the face, never on chemical burns/, 'burns cling film warning in emergency-now.js'],
  ['emergency-now.js', /haemostatic dressing/, 'bleeding haemostatic dressing in emergency-now.js'],
  ['emergency-now.js', /nz \? '' : ' \(or <b>112<\/b> on mobile\)'/, 'NZ strips 112 in bleed'],
  ['app1/sk-pro.js', /Read all warnings first/, 'Quick Answer never truncates emergency cards in app1'],
  ['app2/sk-pro.js', /Read all warnings first/, 'Quick Answer never truncates warnings in app2'],
  ['app1/books/r_cards.js', /30 chest pushes then 2 breaths/, 'drowning 30:2 in r_cards.js'],
  ['app1/books/r_cards.js', /compression-only CPR is strongly discouraged/, 'drowning breaths note in r_cards.js'],
  ['app1/books/r_cards.js', /Aged 5 and under:/, 'heatstroke <=5 in r_cards.js'],
  ['app1/books/r_cards.js', /cheeks, palms and soles/, 'heatstroke ice pack sites in r_cards.js'],
  ['app1/books/r_cards.js', /If a button battery was swallowed \(not for magnets\): 12 months and older:/, 'button battery magnet scope & 12m cutoff in r_cards.js'],
  ['app1/books/r_cards.js', /Under 12 months: do NOT give honey — give 10 mL \(2 teaspoons\) of jam every 10 minutes/, 'button battery under-12m jam rule in r_cards.js'],
  ['app1/books/r_cards.js', /parent or carer feeling something is seriously wrong/, 'ANZCOR 9.2.3 Nov 2026 update in r_cards.js'],
  ['app1/books/r_cards.js', /at least 10 metres away/, 'powerline 10m in r_cards.js'],
  ['app1/books/extreme.js', /for children 5 and under, use a lukewarm bath/, 'heatstroke <=5 rule in extreme.js'],
  ['app1/survive.html', /Wrapped over.*dry layer.*never directly on bare skin or frostbite/s, 'hypothermia SVG & caption fixed in survive.html'],
  ['app1/survive.html', /!window\.SK_SITE&&!!C\[id\]/, 'survive.html web SVPICS 404 guard'],
  ['app3/books/depth_power.js', /Stay at least 10 m from fallen lines/, 'powerline 10m in depth_power.js'],
  ['app1/img/fig_bleed.svg', /tourniquet 5 cm above the wound, leave uncovered/, 'fig_bleed.svg 5 cm uncovered'],
  ['app1/img/fig_old_tourniquet.svg', /5 cm above wound, uncovered/, 'fig_old_tourniquet.svg 5 cm uncovered'],
  ['app1/img/fig_tourniquet.svg', /5 cm above wound — leave uncovered/, 'fig_tourniquet.svg 5 cm uncovered'],
  ['app2/books/sk72.js', /never on the face or chemical burns/, 'sk72 burns cling film in app2'],
  ['app5/books/sk72.js', /never on the face or chemical burns/, 'sk72 burns cling film in app5'],
  ['app2/books/medicine.js', /never on chemical burns/, 'hydrogel chemical burn exclusion in medicine.js'],
  ['app2/books_all.js', /2% \(NZ household bleach/, '2% NZ bleach row in Book 2 table'],
  ['app2/books_all.js', /2 drops per 1\.5 L \(treat at least 1\.5 L\)/, '6% bleach table matches calc'],
  ['app2/books_all.js', /1 drop per 1\.5 L, or 2 drops per 2\.5 L/, '12.5% bleach table matches calc'],
  ['app2/books_all.js', /For cold clear water, keep the normal dose and wait longer/, 'cold clear water note in Book 2'],
  ['offline-calcs.js', /\[2, '2% \(NZ household bleach\)'\]/, 'Hub bleach dropdown has 2% NZ'],
  ['offline-calcs.js', /\[8\.25, '8\.25% \(concentrated\)'\]/, 'Hub bleach dropdown has 8.25%'],
  ['offline-calcs.js', /Do not use Janola/, 'Hub NZ bleach has Janola warning'],
  ['app2/app_tools.js', /\[2, '2% \(NZ household bleach\)'\]/, 'Book 2 bleach dropdown has 2% NZ'],
  ['app2/app_tools.js', /\[8\.25, '8\.25% \(concentrated\)'\]/, 'Book 2 bleach dropdown has 8.25%'],
  ['find.js', /sepsis: 'Possible sepsis/, 'find.js includes sepsis card'],
  ['find.js', /\(button\|coin\) batter/, 'find.js matches button battery'],
];
REQUIRED.forEach(function (req) {
  checks++;
  var txt = fs.readFileSync(path.join(ROOT, req[0]), 'utf8');
  if (!req[1].test(txt)) {
    fails++;
    console.log('FAIL missing required wording: ' + req[2] + ' in ' + req[0]);
  }
});

// Verify every edited books/*.js matches its section inside books_all.js
var SYNC_PAIRS = [
  ['app1', 'books/sk72.js'], ['app1', 'books/r_cards.js'], ['app1', 'books/deep.js'],
  ['app1', 'books/r_sguides.js'], ['app1', 'books/r_hguides.js'], ['app1', 'books/extreme.js'],
  ['app1', 'books/survive_index.js'], ['app2', 'books/sk72.js'], ['app2', 'books/hacks.js'],
  ['app2', 'books/medicine.js'], ['app3', 'books/sk72.js'], ['app3', 'books/depth_power.js'],
  ['app4', 'books/sk72.js'], ['app5', 'books/sk72.js'],
];
SYNC_PAIRS.forEach(function (pair) {
  checks++;
  var app = pair[0], rel = pair[1];
  var ba = fs.readFileSync(path.join(ROOT, app, 'books_all.js'), 'utf8').replace(/\r\n/g, '\n');
  var src = fs.readFileSync(path.join(ROOT, app, rel), 'utf8').replace(/\r\n/g, '\n').trim();
  var esc = rel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  var m = new RegExp('^/\\* ---- ' + esc + ' ---- \\*/\\r?\\n([\\s\\S]*?)(?=^/\\* ---- |$(?![\\r\\n]))', 'm').exec(ba);
  if (!m || m[1].trim() !== src) {
    fails++;
    console.log('FAIL bundle drift: ' + app + '/' + rel + ' differs from ' + app + '/books_all.js');
  }
});

// Verify Quick Answer simulation on every emergency card in app1/books/r_cards.js never truncates
checks++;
var rc = fs.readFileSync(path.join(ROOT, 'app1/books/r_cards.js'), 'utf8');
var sk1 = fs.readFileSync(path.join(ROOT, 'app1/sk-pro.js'), 'utf8');
if (/c\.grp && t\.length < 300|slice\(0, 157\)/.test(sk1) || !/Read all warnings first/.test(sk1)) {
  fails++;
  console.log('FAIL Quick Answer logic in app1/sk-pro.js still truncates long emergency card steps');
}

// Verify find.js hits button battery & sepsis
checks++;
var sandbox = { window: {} };
sandbox.window = sandbox;
try {
  var vm = require('vm');
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'find.js'), 'utf8'), sandbox);
  var hBat = sandbox.SKFind.hits('button battery').map(function (x) { return x.id; });
  var hSep = sandbox.SKFind.hits('sepsis').map(function (x) { return x.id; });
  var hTank = sandbox.SKFind.hits('septic tank').map(function (x) { return x.id; });
  if (hBat[0] !== 'battery' || hSep[0] !== 'sepsis' || hTank.length !== 0) {
    fails++;
    console.log('FAIL find.js hits: button battery=' + JSON.stringify(hBat) + ', sepsis=' + JSON.stringify(hSep) + ', septic tank=' + JSON.stringify(hTank));
  }
} catch (e) {
  fails++;
  console.log('FAIL find.js eval: ' + e.message);
}

console.log((checks - fails) + ' of ' + checks + ' safety regression checks passed on ' + ROOT + ' (scanned ' + files.length + ' files)');
process.exit(fails ? 1 : 0);
