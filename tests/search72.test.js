/* node tests/search72.test.js : 72 independent emergency search queries (including all 13 CHECK_R1 misses) + false-alarm checks. Numbers: 000 in Australia, 111 in New Zealand. */
'use strict';
global.window = global;
var fs = require('fs'), path = require('path');
eval(fs.readFileSync(path.join(__dirname, '../find.js'), 'utf8'));
var F = global.SKFind;

var QUERIES_72 = [
  // The 13 CHECK_R1 misses
  ['scolded by boiling water', ['burn']],
  ['blood gushing out of leg', ['bleed']],
  ['burnt hand on stove', ['burn']],
  ['stroak', ['stroke']],
  ['seezure', ['seizure']],
  ['heat stroak', ['heatstroke']],
  ['hyperthermia', ['heatstroke']],
  ['hipothermia', ['hypotherm']],
  ['baby freezing cold floppy', ['coldbaby', 'hypotherm']],
  ['low blood sugar shaking diabetic', ['hypo']],
  ['fell off roof neck hurts', ['spine']],
  ['trapped in car by fire', ['carfire', 'bushfire']],
  ['tsunamee', ['tsunami']],
  // 59 additional panicky, misspelt, and plain-word emergency queries
  ['my wife is not breathing', ['cpr']],
  ['baby not breething', ['cprchild']],
  ['child stopped breathin', ['cprchild']],
  ['heart has stopped', ['cpr']],
  ['how to use aed', ['cpr']],
  ['chocking on steak', ['choke']],
  ['infant choking on grape', ['chokebaby']],
  ['bleding badly from arm', ['bleed']],
  ['cut artery in wrist', ['bleed']],
  ['neck bleeding bad', ['neckbleed']],
  ['pregnant bleeding heavy', ['pregbleed']],
  ['vomiting blood', ['vomitblood']],
  ['nose bleed wont stop', ['nosebleed']],
  ['snakebyte on ankle', ['snake']],
  ['brown snake bit my son', ['snake']],
  ['dog bitten by snake', ['petsnake']],
  ['funnel web spider bite', ['funnelweb']],
  ['red back spider bit me', ['redback']],
  ['bluebottle sting beach', ['bluebottle']],
  ['box jellyfish sting', ['boxjelly']],
  ['blue ringed octopus', ['blueringed']],
  ['stung by stingray', ['marine']],
  ['bee sting throat swelling', ['anaph']],
  ['anaphalaxis epipen', ['anaph']],
  ['asma attack no inhaler', ['nopuffer']],
  ['asma attack', ['asthma']],
  ['chest pain crushing', ['heart']],
  ['hart attack', ['heart']],
  ['face drooping slurred speech', ['stroke']],
  ['child having a fit with fever', ['febrile']],
  ['acid splash in eye', ['eyechem']],
  ['chemical burn on skin', ['chemburn']],
  ['bad sunburn blisters', ['sunburn']],
  ['heavy smoke', ['smoke']],
  ['kitchen pan on fire', ['grease']],
  ['house is on fire', ['housefire']],
  ['bushfire coming over the hill', ['bushfire']],
  ['car in floodwater', ['floodcar']],
  ['flash flood', ['flood']],
  ['cyclone warning', ['cyclone']],
  ['earthquick', ['quakein']],
  ['caught in a rip', ['rip']],
  ['pulled from pool drowning', ['drown']],
  ['swallowed button battery', ['battery']],
  ['button battery', ['battery']],
  ['coin battery', ['battery']],
  ['sepsis', ['sepsis']],
  ['blood poisoning', ['sepsis']],
  ['ate wild mushroom', ['mushroompoison']],
  ['toddler drank bleach', ['poison']],
  ['took too many pills overdose', ['overdose']],
  ['electric shock powerline', ['electric']],
  ['power lines down on car', ['powerline']],
  ['smell of gas rotten eggs', ['gas']],
  ['carbon monoxide alarm', ['co']],
  ['having a baby contractions', ['birth']],
  ['baby high feaver', ['babyfever']],
  ['child locked in hot car', ['childcar']],
  ['diahorea and vomitting', ['vomiting']],
  ['lost in the bush', ['lost']],
  ['child lost in crowd', ['lostchild']],
  ['want to die kill myself', ['crisis']],
  ['emergency numbers who to call', ['numbers']],
];

var fails = 0;
if (QUERIES_72.length !== 76) throw new Error('Expected 76 queries, got ' + QUERIES_72.length);
QUERIES_72.forEach(function (item, idx) {
  var q = item[0], want = item[1];
  var got = F.hits(q).map(function (x) { return x.id; });
  if (!got.length || want.indexOf(got[0]) < 0) {
    fails++;
    console.log('FAIL #' + (idx + 1) + ' "' + q + '": want one of [' + want.join(',') + '], got [' + got.join(',') + ']');
  }
});

// Negative / false-alarm checks
var NEG = ['smoked fish', 'bleed the brakes', '2 stroke oil', 'engine too hot', 'solar panel', 'wood stove burn time', 'oven temperature bread', 'burn off paddock', 'choke on a lawn mower', 'goat birth', 'poison ivy', 'battery charger', 'flood irrigation', 'septic tank', 'septic toilet'];
NEG.forEach(function (q) {
  var got = F.hits(q);
  if (got.length) {
    fails++;
    console.log('FALSE ALARM "' + q + '": got ' + got.map(function (x) { return x.id; }).join(','));
  }
});

console.log((QUERIES_72.length - fails) + ' / ' + QUERIES_72.length + ' emergency queries passed (plus ' + NEG.length + ' negative checks, total fails=' + fails + ')');
process.exit(fails ? 1 : 0);
