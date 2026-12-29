/* node tests/find.test.js : plain and misspelt words must reach the right emergency card, and ordinary questions must not. Numbers: 000 in Australia, 111 in New Zealand. */
'use strict';
global.window = global; var fs = require('fs'), path = require('path'); eval(fs.readFileSync(path.join(__dirname, '../find.js'), 'utf8'));
var F = global.SKFind, fails = 0, n = 0;
var WANT = { 'snakebyte': 'snake', 'bitten by snake': 'snake', 'my wife is not breathing': 'cpr', 'not breathing': 'cpr', 'cpr': 'cpr', 'chocking': 'choke', 'choking baby': 'chokebaby', 'bleding': 'bleed', 'cut wont stop bleeding': 'bleed',
  'burnt hand': 'burn', 'scald': 'burn', 'bush fire': 'bushfire', 'flood': 'flood', 'i am lost': 'lost', 'hypothemia': 'hypotherm', 'heat stroke': 'heatstroke', 'stroke': 'stroke', 'face drooping': 'stroke', 'hart attack': 'heart', 'chest pain': 'heart',
  'asma attack': 'asthma', 'anaphalaxis': 'anaph', 'spidder bite': 'spider', 'funnel web': 'funnelweb', 'swallowed poison': 'poison', 'ate mushroom': 'mushroompoison', 'drowning': 'drown', 'broken leg': 'fracture', 'concussion': 'head', 'seizure': 'seizure',
  'unconscious': 'unres', 'electric shock': 'electric', 'power out': 'blackout', 'how much bleach': 'cleanwater', 'boil water': 'cleanwater', 'baby fever': 'babyfever', 'emergency numbers': 'numbers', 'poisons number': 'numbers', 'panic attack': 'panic', 'tsunami': 'tsunami', 'gas leak': 'gas', 'carbon monoxide': 'co', 'birth': 'birth' };
Object.keys(WANT).forEach(function (q) { n++; var h = F.hits(q).map(function (x) { return x.id; }); if (h[0] !== WANT[q]) { fails++; console.log('FAIL "' + q + '": want ' + WANT[q] + ', got ' + (h.join(',') || 'nothing')); } });
['smoked fish', 'bleed the brakes', '2 stroke oil', 'engine too hot', 'solar panel', 'knots', 'bread', 'sharpen a knife', 'rabbit trap', 'grow tomatoes', 'fire starting with flint', 'heat pump', 'shock absorber', 'burn off paddock', 'choke on a lawn mower', 'goat birth', 'snake skin tanning', 'stroke rate rowing', 'water pump', 'cold smoking meat', 'poison ivy', 'battery charger', 'broken fence', 'flood irrigation', 'bee keeping', 'spider plant'].forEach(function (q) {
  n++; var h = F.hits(q); if (h.length) { fails++; console.log('FALSE ALARM "' + q + '": ' + h.map(function (x) { return x.id; }).join(',')); } });
/* every card it can name exists in the book */
var ids = {}, t = fs.readFileSync(path.join(__dirname, '../app1/books_all.js'), 'utf8'); (t.match(/"id": ?"[a-z0-9]+"/g) || []).forEach(function (x) { ids[x.split('"')[3]] = 1; });
Object.keys(F.titles).forEach(function (id) { if (id === 'numbers') return; n++; if (!ids[id]) { fails++; console.log('NO CARD ' + id); } });
console.log(n - fails + ' of ' + n + ' passed'); process.exit(fails ? 1 : 0);
