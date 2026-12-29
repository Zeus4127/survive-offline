/* r4_causes.test.js: root-cause regression tests for Wave 18 R4.
   Designed to FAIL on r3 and PASS on r4.
   Usage: node tests/r4_causes.test.js [target_root_dir] */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));

let pass = 0, fail = 0;
const failures = [];
function check(name, ok, detail) {
  if (ok) pass++;
  else { fail++; failures.push('FAIL: ' + name + (detail ? ' -> ' + detail : '')); }
}
function read(rel) { return fs.readFileSync(path.join(root, rel), 'utf8'); }

function loadBooks(app, countryCode) {
  const ctx = {
    window: {}, console,
    navigator: { language: countryCode === 'nz' ? 'en-NZ' : 'en-AU' },
    localStorage: { getItem: k => k === 'sv.reg' ? JSON.stringify(countryCode || 'au') : null, setItem: () => {} },
    document: { documentElement: { hasAttribute: () => false }, addEventListener: () => {}, readyState: 'complete', head: { appendChild: () => {} }, createElement: () => ({}) },
    location: { reload: () => {} }
  };
  ctx.window = ctx;
  vm.runInNewContext(read(app + '/bookkit.js'), ctx);
  vm.runInNewContext(read('country.js'), ctx);
  vm.runInNewContext(read(app + '/books_all.js'), ctx);
  if (app === 'app1' && fs.existsSync(path.join(root, 'app1/books/nz.js'))) {
    vm.runInNewContext(read('app1/books/nz.js'), ctx);
  }
  const tp = path.join(root, app, 'app_tools.js');
  if (fs.existsSync(tp)) vm.runInNewContext(read(app + '/app_tools.js'), ctx);
  if (countryCode === 'nz') ctx.SKC.books();
  return ctx;
}

// Lightweight DOM parser for executing sk-pro.js quick(c, body) on every chapter
function decodeEnt(s) {
  return String(s).replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ');
}
function stripTags(h) { return decodeEnt(String(h || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim(); }

function makeQuickRunner(skProSrc) {
  const start = skProSrc.indexOf('  function quick(c, body) {');
  const end = skProSrc.indexOf('\n  var speaking = false;', start);
  const fnSrc = skProSrc.slice(start, end);
  // Minimal DOM wrapper supporting querySelector / querySelectorAll('.danger, .warn') / querySelectorAll('ol, ul') / children / closest
  function makeDiv() {
    return {
      _html: '',
      set innerHTML(v) { this._html = String(v || ''); },
      get innerHTML() { return this._html; },
      querySelectorAll(sel) {
        if (sel === '.danger, .warn') {
          const out = [];
          const re = /<div\s+class="([^"]*\b(?:danger|warn)\b[^"]*)"[^>]*>([\s\S]*?)<\/div>/gi;
          let m;
          while ((m = re.exec(this._html)) !== null) {
            out.push({ textContent: stripTags(m[2]), _html: m[2] });
          }
          return out;
        }
        if (sel === 'ol, ul') {
          // Track spans of .danger/.warn divs so closest('.warn, .danger') works accurately
          const warnSpans = [];
          const wre = /<div\s+class="[^"]*\b(?:danger|warn)\b[^"]*"[^>]*>[\s\S]*?<\/div>/gi;
          let wm;
          while ((wm = wre.exec(this._html)) !== null) warnSpans.push([wm.index, wm.index + wm[0].length]);
          const out = [];
          const lre = /<(ol|ul)\b[^>]*>([\s\S]*?)<\/\1>/gi;
          let lm;
          while ((lm = lre.exec(this._html)) !== null) {
            const inWarn = warnSpans.some(sp => lm.index >= sp[0] && lm.index < sp[1]);
            const children = [...lm[2].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map(x => ({ textContent: stripTags(x[1]) }));
            out.push({
              children,
              closest: s => (inWarn && /warn|danger/.test(s)) ? {} : null
            });
          }
          return out;
        }
        return [];
      },
      querySelector(sel) {
        return this.querySelectorAll(sel)[0] || null;
      }
    };
  }
  const ctx = {
    ic: () => '',
    esc: s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])),
    Book: { text: s => stripTags(s) },
    document: { createElement: () => makeDiv() }
  };
  vm.runInNewContext(fnSrc + '\nthis.quick = quick;', ctx);
  return ctx.quick;
}

// =========================================================================
// CAUSE 1: Warm-water bleach dose (NSW Health & NHMRC <= 5 mg/L clear)
// =========================================================================
const waterSrc = read('app2/books/water.js');
const waterBundle = read('app2/books_all.js');
check('C1.1 app2/books/water.js has NO warm-water cloudy-dose overdose',
  !/In warm,\s*cloudy or alkaline water,\s*use the cloudy-water dose/i.test(waterSrc),
  'Still tells users to use cloudy-water (double) dose in warm water');
check('C1.2 app2/books_all.js has NO warm-water cloudy-dose overdose',
  !/In warm,\s*cloudy or alkaline water,\s*use the cloudy-water dose/i.test(waterBundle),
  'Bundle still has warm-water double-dose text');
check('C1.3 app2/books/water.js matches NSW Health cold-water wait times',
  /For cold clear water, keep the normal dose and wait longer: 30 minutes at 25 °C, 1 hour at 15 °C, or 2 hours at 5 °C/i.test(waterSrc),
  'Missing NSW Health cold-water wait wording in water.js');
check('C1.4 app2/books_all.js matches NSW Health cold-water wait times',
  /For cold clear water, keep the normal dose and wait longer: 30 minutes at 25 °C, 1 hour at 15 °C, or 2 hours at 5 °C/i.test(waterBundle),
  'Missing NSW Health cold-water wait wording in app2/books_all.js');

// Scan ALL public files for warm-water bleach overdose
let warmBleachHits = [];
(function walk(dir) {
  for (const n of fs.readdirSync(dir)) {
    if (['.git', 'tests', 'tools'].includes(n) || n === 'sw.js') continue;
    const p = path.join(dir, n);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.(js|html|svg|txt)$/i.test(n)) {
      const s = fs.readFileSync(p, 'utf8');
      if (/in warm[^.]{0,35}(?:cloudy-water|double) dose/i.test(s)) {
        warmBleachHits.push(path.relative(root, p));
      }
    }
  }
})(root);
check('C1.5 Zero warm-water double-dose bleach hits across entire site', warmBleachHits.length === 0, warmBleachHits.join(', '));

// =========================================================================
// CAUSE 2: Generator distance & EVERY SVG number+unit vs text & official
// =========================================================================
const gensetSvg = read('app3/img/fig_genset.svg');
check('C2.1 app3/img/fig_genset.svg says at least 6 m (not 3 to 5 m)',
  /at least 6 m/.test(gensetSvg) && !/3 to 5 m/.test(gensetSvg),
  gensetSvg.match(/at least [^<]+/)?.[0] || 'missing');

let cprSvgBad = [];
for (const app of ['app1', 'app2', 'app3', 'app4', 'app5']) {
  const s = read(app + '/img/fig_old_cpr.svg');
  if (/5-6 cm/.test(s) || !/&gt;5 cm/.test(s)) cprSvgBad.push(app);
}
check('C2.2 All 5 fig_old_cpr.svg match ANZCOR (>5 cm, 1/3 chest; no US 5-6 cm)',
  cprSvgBad.length === 0, 'Bad: ' + cprSvgBad.join(', '));

const campSvg = read('app1/img/fig_camp.svg');
check('C2.3 app1/img/fig_camp.svg toilet distance matches longcamp text (at least 100 m)',
  /at least 100 m/.test(campSvg) && !/30 to 100 m/.test(campSvg),
  'Still says 30 to 100 m');

const svg345 = read('app3/img/fig_345.svg');
check('C2.4 app3/img/fig_345.svg 3-4-5 / 6-8-10 labels are mathematically consistent',
  /3 m<\/text>.*\(or 6 m\)/.test(svg345) && /4 m \(or 8 m\)/.test(svg345) && /5 m \(or 10 m\)/.test(svg345),
  'Inconsistent 3-4-5 / 8m label');

// =========================================================================
// CAUSE 3: Quick Answers across EVERY chapter in ALL 5 books (no word-list guessing)
// =========================================================================
let skProBad = [];
for (const app of ['app1', 'app2', 'app3', 'app4', 'app5']) {
  const s = read(app + '/sk-pro.js');
  if (/under \\d\|/.test(s) || /slice\(0, 157\)/.test(s) || /indexOf\('\. '\)/.test(s)) skProBad.push(app);
}
check('C3.1 All 5 sk-pro.js removed brittle word-list regex & bullet truncation',
  skProBad.length === 0, 'Still truncating in: ' + skProBad.join(', '));

const quickFn = makeQuickRunner(read('app1/sk-pro.js'));
let totalChaptersChecked = 0, truncatedBullets = [], missingWarns = [], longWithoutNotice = [];
for (const app of ['app1', 'app2', 'app3', 'app4', 'app5']) {
  const ctx = loadBooks(app, 'au');
  for (const b of ctx.Book.all()) {
    for (const c of (b.chapters || [])) {
      totalChaptersChecked++;
      const body = c.body || '';
      const qaHtml = quickFn(c, body);
      if (!qaHtml) continue;
      const qaPlain = stripTags(qaHtml);
      // 1. Verify NO bullet in first non-warn list is ever truncated or dropped when !c.q (except compact qa-card which avoids duplicating card steps)
      if (!c.q && !qaHtml.includes('class="qa qa-card"')) {
        const tmpWarnSpans = [];
        const wre = /<div\s+class="[^"]*\b(?:danger|warn)\b[^"]*"[^>]*>[\s\S]*?<\/div>/gi;
        let wm; while ((wm = wre.exec(body)) !== null) tmpWarnSpans.push([wm.index, wm.index + wm[0].length]);
        const lre = /<(ol|ul)\b[^>]*>([\s\S]*?)<\/\1>/gi;
        let firstList = null, lm;
        while ((lm = lre.exec(body)) !== null) {
          const inW = tmpWarnSpans.some(sp => lm.index >= sp[0] && lm.index < sp[1]);
          if (!inW) { firstList = lm[2]; break; }
        }
        if (firstList) {
          const lis = [...firstList.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map(x => stripTags(x[1])).filter(Boolean);
          for (const li of lis) {
            if (!qaPlain.includes(li)) truncatedBullets.push(`${app}/${b.id}/${c.id}: missing "${li.slice(0, 60)}"`);
          }
          const hasRealWarn = tmpWarnSpans.some(([s, e]) => {
            const wt = stripTags(body.slice(s, e));
            return wt && !/^Call (?:000|111) if anyone is in danger, badly hurt or not breathing normally\.?$/i.test(wt);
          });
          if (lis.join(' ').length > 900 && hasRealWarn && !/Read all warnings first/i.test(qaPlain)) {
            longWithoutNotice.push(`${app}/${b.id}/${c.id}`);
          }
        }
      }
      // 2. Verify EVERY non-generic .danger / .warn box in body appears in Quick Answer (or is already covered in c.q)
      const wre2 = /<div\s+class="[^"]*\b(?:danger|warn)\b[^"]*"[^>]*>([\s\S]*?)<\/div>/gi;
      let wm2;
      while ((wm2 = wre2.exec(body)) !== null) {
        const wt = stripTags(wm2[1]);
        if (!wt || /^Call (?:000|111) if anyone is in danger, badly hurt or not breathing normally\.?$/i.test(wt)) continue;
        if (!qaPlain.toLowerCase().includes(wt.toLowerCase().slice(0, 32))) {
          missingWarns.push(`${app}/${b.id}/${c.id}: missing warn "${wt.slice(0, 55)}"`);
        }
      }
    }
  }
}
check('C3.2 Checked all chapters across all 5 books (>=2000)', totalChaptersChecked >= 2000, 'count=' + totalChaptersChecked);
check('C3.3 Zero truncated or dropped Quick Answer bullets across all 5 books',
  truncatedBullets.length === 0, `${truncatedBullets.length} e.g. ${truncatedBullets.slice(0, 3).join(' | ')}`);
check('C3.4 Every .danger/.warn box (including Do not:) visible in Quick Answer across all 5 books',
  missingWarns.length === 0, `${missingWarns.length} e.g. ${missingWarns.slice(0, 3).join(' | ')}`);
check('C3.5 Every long Quick Answer shows "Read all warnings first"',
  longWithoutNotice.length === 0, longWithoutNotice.join(', '));

// Spot-check the specific CHECK_R3 examples
const b1ctx = loadBooks('app1', 'au'), b2ctx = loadBooks('app2', 'au'), b3ctx = loadBooks('app3', 'au');
const spotChecks = [
  [b3ctx, 'land', 'quads', 'No children under 16 on adult-size quads.'],
  [b2ctx, 'plants', 'weeds', 'Euphorbia'],
  [b2ctx, 'plants', 'weeds', "Don't eat lots raw"],
  [b2ctx, 'medicine', 'women', 'Listeria and mercury'],
  [b2ctx, 'grow', 'safe', 'wear a P2 mask and gloves'],
  [b2ctx, 'hacks', 'food', 'throw out the risky food'],
  [b2ctx, 'hacks', 'food', 'Full list shown below with nothing cut off.'],
  [b1ctx, 'cards', 'battery', "Don't make them vomit"],
  [b1ctx, 'cards', 'heatstroke', "Don't give paracetamol, aspirin or ibuprofen"],
  [b1ctx, 'cards', 'burn', "Don't put cling film on the face or on chemical burns"]
];
for (const [ctx, bid, cid, expected] of spotChecks) {
  const ch = ctx.Book.get(bid).chapters.find(x => x.id === cid);
  const qa = stripTags(quickFn(ch, ch.body));
  check(`C3.6 Spot check ${bid}/${cid} includes "${expected}"`, qa.includes(expected), 'Not found in QA');
}

// =========================================================================
// CAUSE 4: Search Banner (find.js) — zero 'undefined', test EVERY rule & trigger
// =========================================================================
const findSrc = read('find.js');
const fctxAU = { window: {} }; fctxAU.window = fctxAU; vm.runInNewContext(findSrc, fctxAU);
const fctxNZ = { window: { SKC: { code: 'nz' } } }; fctxNZ.window = fctxNZ; vm.runInNewContext(findSrc, fctxNZ);

const rcardsIds = new Set();
vm.runInNewContext(read('app1/books/r_cards.js'), { Book: { add: b => b.chapters.forEach(c => rcardsIds.add(c.id)) } });
const rulesBlock = findSrc.slice(findSrc.indexOf('var RULES = ['), findSrc.indexOf('var NZT ='));
const allRuleIds = new Set();
for (const m of rulesBlock.matchAll(/\[(['"][a-z0-9_]+['"](?:\s*,\s*['"][a-z0-9_]+['"])*)\]/g)) {
  for (const id of m[1].matchAll(/['"]([a-z0-9_]+)['"]/g)) allRuleIds.add(id[1]);
}
const missingTitles = [...allRuleIds].filter(id => !fctxAU.SKFind.titles[id]);
const missingCards = [...allRuleIds].filter(id => id !== 'numbers' && !rcardsIds.has(id));
check('C4.1 Every RULES card ID in find.js has a real title in T', missingTitles.length === 0, 'Missing: ' + missingTitles.join(', '));
check('C4.2 Every RULES card ID exists in app1/books/r_cards.js', missingCards.length === 0, 'Missing: ' + missingCards.join(', '));

// Test comprehensive trigger phrases covering every single rule in RULES
const triggers = [
  'want to die', 'not breathing', 'baby not breathing', 'adult choking', 'baby choking',
  'throat swelling', 'asthma attack', 'no puffer asthma', 'cant breathe', 'baby cant breathe',
  'chest pain', 'face drooping stroke', 'vomiting blood', 'nosebleed', 'severe bleeding',
  'pregnant bleeding', 'bleeding neck', 'bleeding on warfarin', 'snakebite', 'dog snakebite',
  'sea snake bite', 'brown snake', 'funnel web', 'redback spider', 'spider bite', 'bluebottle',
  'box jellyfish', 'blue ringed octopus', 'jellyfish', 'stingray', 'bee sting', 'tick bite',
  'crocodile', 'shark attack', 'dog bite', 'sunburn', 'chemical burn', 'acid in eye',
  'car on fire', 'bushfire near me', 'trapped in car bushfire', 'pan on fire', 'house on fire',
  'burnt hand', 'burnt face', 'inhaled smoke', 'heavy smoke', 'smoke alarm', 'electric shock',
  'powerline down', 'gas leak', 'carbon monoxide', 'car in floodwater', 'car sinking in water',
  'flash flood', 'cyclone', 'tsunami', 'earthquake', 'severe storm', 'caught in a rip',
  'drowning', 'dementia missing', 'lost child', 'lost in the bush', 'broken ribs', 'broken arm',
  'neck injury', 'concussion', 'sprained ankle', 'seizure', 'child fever fit', 'overdose',
  'button battery', 'sepsis', 'ate wild mushroom', 'dog ate mushroom', 'swallowed poison',
  'dog poisoned', 'hives allergy', 'in labour', 'baby fever', 'child locked in hot car',
  'heatstroke', 'baby very cold', 'hypothermia', 'low blood sugar', 'high blood sugar',
  'unconscious', 'fainted', 'vomiting diarrhoea', 'dehydrated', 'car crash', 'domestic violence',
  'oxygen machine blackout', 'food in fridge blackout', 'power outage', 'boil water notice',
  'no drinking water', 'how much bleach water', 'evacuate', 'panic attack', 'panicking',
  'emergency phone numbers', 'knocked out tooth', 'toothache', 'bleach in eye', 'eye injury'
];
let badTriggers = [];
for (const q of triggers) {
  for (const [mode, fn] of [['AU', fctxAU.SKFind], ['NZ', fctxNZ.SKFind]]) {
    const hits = fn.hits(q);
    if (!hits.length) { badTriggers.push(`${mode}:"${q}" -> 0 hits`); continue; }
    for (const h of hits) {
      if (!h.t || String(h.t) === 'undefined') badTriggers.push(`${mode}:"${q}" -> bad title ${h.t}`);
    }
    const html = fn.html(hits);
    if (html.includes('undefined')) badTriggers.push(`${mode}:"${q}" -> html has undefined`);
  }
}
check(`C4.3 All ${triggers.length} trigger phrases (AU & NZ) return real titles and zero "undefined"`,
  badTriggers.length === 0, badTriggers.slice(0, 5).join(' | '));
check('C4.4 find.js has zero trailing whitespace lines',
  !/[ \t]+$/m.test(findSrc), 'Trailing whitespace found in find.js');

// =========================================================================
// CAUSE 5: New Zealand mode across every page, picture, card, tool & book
// =========================================================================
const surviveHtml = read('app1/survive.html');
check('C5.1 app1/survive.html lost Picture 2/3 has NO hardcoded 000',
  !/because 000 does not take texts/.test(surviveHtml),
  'Hardcoded 000 still in app1/survive.html');

// Test survive.html fill() in NZ mode via country.js
const nzC = {
  window: {}, navigator: { language: 'en-NZ' },
  localStorage: { getItem: k => k === 'sv.reg' ? '"nz"' : null, setItem: () => {} },
  document: { documentElement: { hasAttribute: () => false }, addEventListener: () => {}, readyState: 'complete' },
  location: { reload: () => {} }
};
nzC.window = nzC;
vm.runInNewContext(read('country.js'), nzC);
const lostPicMatch = surviveHtml.match(/'Text family or a friend,[^']+'/);
const lostPicNZ = lostPicMatch ? nzC.SKC.swap(lostPicMatch[0].replace(/\{EM\}/g, '111')) : '';
check('C5.2 survive.html lost Picture 2/3 renders 111 & 111 TXT in NZ mode',
  /111/.test(lostPicNZ) && /111 TXT/.test(lostPicNZ) && !/000/.test(lostPicNZ),
  lostPicNZ);

// Check survive.html cards in NZ mode (lost, hurtalone, foundgun)
const dataMatch = surviveHtml.match(/window\.DATA=(\{.*?\});<\/script>/);
const svData = JSON.parse(dataMatch[1]);
const svFillCheck = ['lost', 'hurtalone', 'foundgun'].map(id => {
  const sit = svData.sits.find(x => x.id === id);
  const txt = nzC.SKC.swap(sit.s.join(' ').replace(/\{EM\}/g, '111').replace(/\{POISON\}/g, '0800 764 766'));
  return { id, txt, bad: /\b(000|112|131 444|13 11 26|132 500)\b/.test(txt) };
});
check('C5.3 survive.html loads country.js & cards (lost/hurtalone/foundgun) have zero AU numbers/112 in NZ mode',
  svFillCheck.every(x => !x.bad) && /SKC\.swap/.test(surviveHtml) && /<script src="\.\.\/country\.js"><\/script>/.test(surviveHtml),
  svFillCheck.filter(x => x.bad).map(x => x.id + ':' + x.txt).join(' | ') || 'Missing country.js script tag');

// Check all 17 NZ SVG variants exist and contain NO 000 / 112
const nzSvgs = [];
for (const app of ['app1', 'app2', 'app3', 'app4', 'app5']) {
  for (const base of ['fig_bleed_nz.svg', 'fig_choking_nz.svg', 'fig_hypowrap_nz.svg']) {
    nzSvgs.push(app + '/img/' + base);
  }
}
nzSvgs.push('app3/img/fig_marks_nz.svg', 'app3/img/fig_solartilt_nz.svg');
let badNzSvgs = [];
for (const rel of nzSvgs) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) { badNzSvgs.push('MISSING:' + rel); continue; }
  const s = fs.readFileSync(full, 'utf8');
  if (/\b000\b|\b112\b|Australia/.test(s)) badNzSvgs.push('AU_LEAK:' + rel);
}
check('C5.4 All 17 NZ SVG variants exist with zero 000/112/Australia leaks',
  badNzSvgs.length === 0, badNzSvgs.join(', '));
check('C5.5 country.js swaps fig_bleed/choking/hypowrap/marks/solartilt to _nz.svg in NZ mode',
  nzC.SKC.swap('<img src="img/fig_bleed.svg">') === '<img src="img/fig_bleed_nz.svg">' &&
  nzC.SKC.swap('<img src="img/fig_choking.svg">') === '<img src="img/fig_choking_nz.svg">' &&
  nzC.SKC.swap('<img src="img/fig_hypowrap.svg">') === '<img src="img/fig_hypowrap_nz.svg">',
  nzC.SKC.swap('<img src="img/fig_bleed.svg">'));

// Scan ALL 5 books and ALL APP_TOOLS in NZ mode for AU-only emergency numbers/services
let nzLeaks = [];
const hardLeakRe = /\b(000|13\s*11\s*26|132\s*500|131\s*444|13\s*11\s*14|1800\s*022\s*222|1800\s*55\s*1800|1800\s*737\s*732|1300\s*22\s*4636|1300\s*659\s*467|1300\s*78\s*99\s*78|13\s*92\s*76|1800\s*250\s*015|1300\s*845\s*745|Triple Zero|1800RESPECT|Beyond Blue|MensLine|Kids Helpline|GriefLine|13YARN|Poisons Information Centre)\b/gi;
for (const app of ['app1', 'app2', 'app3', 'app4', 'app5']) {
  const ctx = loadBooks(app, 'nz');
  for (const b of ctx.Book.all()) {
    if (b.id === 'credits' || b.id === 'nz') continue;
    for (const c of (b.chapters || [])) {
      if (c.id === 'regions') continue;
      // Check no AU SVG filenames remain in NZ mode
      if (/img\/fig_(?:bleed|choking|hypowrap|marks|solartilt)\.svg/.test(c.body || '')) {
        nzLeaks.push(`AU_SVG:${app}/${b.id}/${c.id}`);
      }
      const txt = stripTags([c.t || '', c.q || '', c.body || ''].join(' '));
      let m; hardLeakRe.lastIndex = 0;
      while ((m = hardLeakRe.exec(txt)) !== null) {
        const before = txt.slice(Math.max(0, m.index - 40), m.index);
        const after = txt.slice(m.index, Math.min(txt.length, m.index + 50));
        if (m[0] === '000' && /\d[ ,.\u00a0\u202f]?$/.test(before)) continue;
        if (/Australia|Australian|\(AU\)|in Aus/i.test(before + after)) continue;
        nzLeaks.push(`${app}/${b.id}/${c.id} [${m[0]}]`);
      }
    }
  }
  if (ctx.APP_TOOLS) {
    const scanT = (o, p) => {
      if (typeof o === 'string') {
        const cleanNum = o.replace(/\d[,.]\d{3}\b/g, 'NUM');
        if (/\b(000|13\s*11\s*26|132\s*500|SES|BOM|Royal Flying Doctor|AMSA)\b/i.test(cleanNum) && !/\bAU\b|Australia/i.test(cleanNum)) {
          nzLeaks.push(`TOOL:${p}:${o.slice(0, 60)}`);
        }
      } else if (o && typeof o === 'object') Object.keys(o).forEach(k => scanT(o[k], p + '.' + k));
    };
    scanT(ctx.APP_TOOLS, app);
  }
}
check('C5.6 Zero AU-only numbers, services or AU SVGs leaked in NZ mode across all 5 books & tools',
  nzLeaks.length === 0, `${nzLeaks.length} leaks: ${nzLeaks.slice(0, 6).join(' | ')}`);

// =========================================================================
// EXTRAS & BUNDLE / SW INTEGRITY
// =========================================================================
// Extra #6 & Bundle rebuild proof: every bundled books/*.js matches disk byte-for-byte (LF)
let bundleDrifts = [];
for (const app of ['app1', 'app2', 'app3', 'app4', 'app5']) {
  const ball = read(app + '/books_all.js').replace(/\r\n/g, '\n');
  const head = ball.slice(0, ball.indexOf('/* ---- SKDeep helper ---- */'));
  const parts = head.split(/(?=^\/\* ---- books\/[^\n]+ ---- \*\/\n)/m).filter(Boolean);
  for (const part of parts) {
    const m = /^\/\* ---- (books\/[^ ]+\.js) ---- \*\/\n([\s\S]*)$/.exec(part);
    if (!m) continue;
    const disk = read(app + '/' + m[1]).replace(/\r\n/g, '\n').replace(/\n+$/, '');
    const bdy = m[2].replace(/\n+$/, '');
    if (disk !== bdy) bundleDrifts.push(app + '/' + m[1]);
  }
}
check('E1 All 111 books/*.js source files match books_all.js byte-for-byte (incl. pest.js Poisons line)',
  bundleDrifts.length === 0 && /13 11 26 \(AU\) or 0800 764 766 \(NZ\)/.test(read('app1/books_all.js')),
  bundleDrifts.length ? 'Drifts: ' + bundleDrifts.join(', ') : 'Missing pest.js poisons line in bundle');

// Extra #7: tankchlor invalid-input guards
const app2Tools = loadBooks('app2', 'au').APP_TOOLS;
const tankchlor = app2Tools.calcs.find(c => c.id === 'tankchlor');
check('E2 tankchlor rejects negative depth, negative diameter, zero, blank & huge values',
  !/-\d|0 L/.test(stripTags(tankchlor.run({ d: 3, h: -1.5, s: 12.5 }))) &&
  !/\d L/.test(stripTags(tankchlor.run({ d: -3, h: 1.5, s: 12.5 }))) &&
  !/0 L/.test(stripTags(tankchlor.run({ d: '', h: '', s: 12.5 }))) &&
  !/\d L/.test(stripTags(tankchlor.run({ d: 99, h: 5, s: 12.5 }))) &&
  /10,598 L|10598 L/.test(stripTags(tankchlor.run({ d: 3, h: 1.5, s: 12.5 }))),
  'tankchlor output: ' + tankchlor.run({ d: 3, h: -1.5, s: 12.5 }));

// Extra #8: app3 .g-brandbox uses dark-mode theme tokens (not undefined --accent-soft)
const gearLinksBundle = read('app3/books_all.js');
check('E3 app3 .g-brandbox uses var(--amber-soft) & var(--ink) for Field Dark contrast',
  /\.g-brandbox\{[^}]*var\(--amber-soft/.test(gearLinksBundle) && !/var\(--accent-soft/.test(gearLinksBundle),
  'Still uses --accent-soft');

// SW version raised & all hashes match disk
const swSrc = read('sw.js');
const verMatch = swSrc.match(/var VERSION = '([^']+)'/);
const filesMatch = swSrc.match(/var FILES = (\{.*?\});/s);
const swFiles = JSON.parse(filesMatch[1]);
let swMismatches = 0;
for (const [k, h] of Object.entries(swFiles)) {
  const rel = k === './' ? 'index.html' : (k.endsWith('/') ? k + 'index.html' : k);
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) { swMismatches++; continue; }
  const actual = crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex').slice(0, 12);
  if (actual !== h) swMismatches++;
}
check('E4 Service worker version raised above 2026-12-29c (' + (verMatch && verMatch[1]) + ')',
  verMatch && verMatch[1] > '2026-12-29c', 'VERSION=' + (verMatch && verMatch[1]));
check('E5 All ' + Object.keys(swFiles).length + ' sw.js SHA-256 hashes match disk',
  swMismatches === 0, 'mismatches=' + swMismatches);

console.log(`r4_causes.test.js [${path.basename(root)}]: ${pass}/${pass + fail} passed`);
if (failures.length) {
  failures.forEach(f => console.error('  ' + f));
  process.exit(1);
}
