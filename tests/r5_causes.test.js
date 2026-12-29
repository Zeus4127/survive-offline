/* r5_causes.test.js: regression tests for Wave 18 R5 (CHECK_R4.md must-fixes + nice-to-haves).
   Usage: node tests/r5_causes.test.js [target_root_dir] */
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
function decodeEnt(s) {
  return String(s).replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ');
}
function stripTags(h) { return decodeEnt(String(h || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').replace(/ ([.,;:!?])/g, '$1').trim(); }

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
  if (app === 'app1' && fs.existsSync(path.join(root, 'app1/books/nz.js'))) vm.runInNewContext(read('app1/books/nz.js'), ctx);
  if (countryCode === 'nz') ctx.SKC.books();
  return ctx;
}

function makeQuickRunner(skProSrc) {
  const start = skProSrc.indexOf('  function quick(c, body) {');
  const end = skProSrc.indexOf('\n  var speaking = false;', start);
  const fnSrc = skProSrc.slice(start, end);
  function makeDiv() {
    return {
      _html: '',
      set innerHTML(v) { this._html = String(v || ''); },
      get innerHTML() { return this._html; },
      get textContent() { return stripTags(this._html); },
      querySelectorAll(sel) {
        if (sel === '.danger, .warn') {
          const out = [];
          const re = /<div\s+class="([^"]*\b(?:danger|warn)\b[^"]*)"[^>]*>([\s\S]*?)<\/div>/gi;
          let m; while ((m = re.exec(this._html)) !== null) out.push({ textContent: stripTags(m[2]), innerHTML: m[2] });
          return out;
        }
        if (sel === 'ol, ul') {
          const warnSpans = [];
          const wre = /<div\s+class="[^"]*\b(?:danger|warn)\b[^"]*"[^>]*>[\s\S]*?<\/div>/gi;
          let wm; while ((wm = wre.exec(this._html)) !== null) warnSpans.push([wm.index, wm.index + wm[0].length]);
          const out = [];
          const lre = /<(ol|ul)\b[^>]*>([\s\S]*?)<\/\1>/gi;
          let lm;
          while ((lm = lre.exec(this._html)) !== null) {
            const inWarn = warnSpans.some(sp => lm.index >= sp[0] && lm.index < sp[1]);
            const children = [...lm[2].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map(x => ({ textContent: stripTags(x[1]), innerHTML: x[1] }));
            out.push({ children, closest: s => (inWarn && /warn|danger/.test(s)) ? {} : null });
          }
          return out;
        }
        return [];
      },
      querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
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

// 1. Helpline verification: 0508 828 865 accurately kept at (7 am to midnight) per Lifeline NZ & MHF NZ (30 Dec 2026)
const countrySrc = read('country.js');
check('R5.1 country.js keeps verified 7 am to midnight hours for NZ Suicide Crisis Helpline 0508 828 865',
  countrySrc.includes('Suicide Crisis Helpline</b> (7 am to midnight)</td><td>0508 828 865'));

// 2. Dead metflight.co.nz replaced with PreFlight (gopreflight.co.nz)
check('R5.2 country.js replaces dead metflight.co.nz with PreFlight (gopreflight.co.nz)',
  !countrySrc.includes('metflight.co.nz') && countrySrc.includes('PreFlight aviation forecasts (gopreflight.co.nz)'));

// 3. fig_marks.svg and fig_marks_nz.svg buoyage caption
for (const rel of ['app3/img/fig_marks.svg', 'app3/img/fig_marks_nz.svg']) {
  const s = read(rel);
  check('R5.3 ' + rel + ' fixes cardinal-mark caption',
    !s.includes('topmarks point to the safe side') &&
    s.includes('Cardinal marks: pass on the named side (cones point to the black band)'));
}

// 4. sw.js & site.js safe upgrade lifecycle
const swSrc = read('sw.js');
const siteSrc = read('site.js');
check('R5.4a sw.js waits on upgrade (does not auto-skipWaiting when hasFull or controlled clients exist)',
  /if\s*\(\s*hasFull\s*\)\s*return/.test(swSrc) &&
  /clients\.matchAll\(\{\s*includeUncontrolled:\s*false\s*\}\)/.test(swSrc) &&
  !/\.then\(function\s*\(\)\s*\{\s*return\s*self\.skipWaiting\(\);?\s*\}\)\s*\);\s*\}\);/.test(swSrc));
check('R5.4b site.js watches reg.waiting & updatefound, sends skip on click, reloads once on controllerchange',
  siteSrc.includes('r.waiting') &&
  siteSrc.includes('updatefound') &&
  siteSrc.includes("postMessage('skip')") &&
  siteSrc.includes('controllerchange') &&
  siteSrc.includes('reloading'));

// 5. All five sk-pro.js & sk-pro.css copies byte-identical, no false warning banner, cards clean & ordered
const sk1 = read('app1/sk-pro.js'), css1 = read('app1/sk-pro.css');
check('R5.5a All 5 sk-pro.js and sk-pro.css copies are byte-identical',
  ['app2', 'app3', 'app4', 'app5'].every(a => read(a + '/sk-pro.js') === sk1 && read(a + '/sk-pro.css') === css1));

const quickFn = makeQuickRunner(sk1);
let falseBanner = [], warnAfterList = [], dupCardSteps = [], missedWarn = [];
for (const app of ['app1', 'app2', 'app3', 'app4', 'app5']) {
  const ctx = loadBooks(app, 'au');
  for (const b of ctx.Book.all()) {
    for (const c of (b.chapters || [])) {
      const body = c.body || '';
      const qa = quickFn(c, body);
      if (!qa) continue;
      const warns = [];
      const wre = /<div\s+class="[^"]*\b(?:danger|warn)\b[^"]*"[^>]*>([\s\S]*?)<\/div>/gi;
      let wm;
      while ((wm = wre.exec(body)) !== null) {
        const wt = stripTags(wm[1]);
        if (wt && !/^Call (?:000|111) if anyone is in danger, badly hurt or not breathing normally\.?$/i.test(wt)) warns.push(wt);
      }
      if (warns.length === 0 && /Read all warnings first/i.test(qa)) {
        falseBanner.push(`${app}/${b.id}/${c.id}`);
      }
      const wIdx = qa.indexOf('class="qa-warn"');
      if (wIdx >= 0) {
        const ulIdx = qa.indexOf('<ul>');
        // Note: .qa-warn itself contains a <ul>, so check whether a non-warn <ul> or <p> precedes .qa-warn
        const beforeWarn = qa.slice(0, wIdx);
        if (beforeWarn.includes('<ul>') || (beforeWarn.includes('<p>') && !beforeWarn.includes('class="qa-note"'))) {
          warnAfterList.push(`${app}/${b.id}/${c.id}`);
        }
      }
      if (b.id === 'cards' && !c.q) {
        const olMatch = /<ol\b[^>]*>([\s\S]*?)<\/ol>/i.exec(body);
        if (olMatch) {
          const steps = [...olMatch[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map(x => stripTags(x[1]));
          const qaPlain = stripTags(qa);
          if (steps.length >= 2 && steps.every(st => qaPlain.includes(st))) {
            dupCardSteps.push(`${app}/${b.id}/${c.id}`);
          }
        }
      }
      for (const w of warns) {
        if (!stripTags(qa).toLowerCase().includes(w.toLowerCase().slice(0, 32))) {
          if (!c.q || !stripTags(c.q).toLowerCase().includes(w.toLowerCase().slice(0, 32))) {
            missedWarn.push(`${app}/${b.id}/${c.id}`);
          }
        }
      }
    }
  }
}
check('R5.5b Zero chapters with 0 warnings show "Read all warnings first"', falseBanner.length === 0, falseBanner.slice(0, 5).join(', '));
check('R5.5c Warnings box sits BEFORE steps/summary whenever present', warnAfterList.length === 0, warnAfterList.slice(0, 5).join(', '));
check('R5.5d Emergency cards never duplicate all steps word-for-word in Quick Answer', dupCardSteps.length === 0, dupCardSteps.slice(0, 5).join(', '));
check('R5.5e Zero warnings hidden or dropped across all 2,107 chapters', missedWarn.length === 0, missedWarn.slice(0, 5).join(', '));

// 6. Nice-to-haves (NH-1..NH-4)
const solarNz = read('app3/img/fig_solartilt_nz.svg');
check('R5.6a NH-1 fig_solartilt_nz.svg states about 35–47° across New Zealand',
  solarNz.includes('about 35–47° across New Zealand') && !solarNz.includes('35–40°'));

const nzCtx = {
  window: {}, navigator: { language: 'en-NZ' },
  localStorage: { getItem: k => k === 'sv.reg' ? '"nz"' : null, setItem: () => {} },
  document: { documentElement: { hasAttribute: () => false }, addEventListener: () => {}, readyState: 'complete' },
  location: { reload: () => {} }
};
nzCtx.window = nzCtx;
vm.runInNewContext(countrySrc, nzCtx);
const amsaSamples = [
  'Register it free with AMSA',
  '<b>Register your PLB</b> with AMSA',
  'register it with AMSA',
  'No, but register free with AMSA'
];
const amsaRes = amsaSamples.map(s => nzCtx.SKC.swap(s));
check('R5.6b NH-2 country.js rewrites all AMSA PLB registration phrasings cleanly with balanced tags',
  amsaRes.every(r => !/AMSA/.test(r) && r.includes('beacons.org.nz')) &&
  amsaRes[1].includes('<b>Register your PLB</b>') &&
  amsaRes[3].includes('No, but register with'));

check('R5.6c NH-3 dead broken Healthline regex removed from country.js',
  !countrySrc.includes('trained health staff answer'));

const epBad = ['app1', 'app2', 'app3', 'app4', 'app5'].filter(a => !read(a + '/emergency_pack.html').includes('.noprint .btn.outline{background:#fff;color:#111'));
check('R5.6d NH-4 all 5 emergency_pack.html fix dark-mode Home pill contrast', epBad.length === 0, epBad.join(', '));

// SW version & hashes & LF
const ver = (swSrc.match(/var VERSION = '([^']+)'/) || [])[1];
const swFiles = JSON.parse(swSrc.match(/var FILES = (\{.*?\});/s)[1]);
let swBad = 0;
for (const [k, h] of Object.entries(swFiles)) {
  const rel = k === './' ? 'index.html' : (k.endsWith('/') ? k + 'index.html' : k);
  const actual = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, rel))).digest('hex').slice(0, 12);
  if (actual !== h) swBad++;
}
check('R5.7 sw.js version raised above 2026-12-29d (' + ver + '), LF endings, all ' + Object.keys(swFiles).length + ' hashes match',
  ver > '2026-12-29d' && !fs.readFileSync(path.join(root, 'sw.js')).includes(13) && swBad === 0, `ver=${ver} swBad=${swBad}`);

console.log(`r5_causes.test.js [${path.basename(root)}]: ${pass}/${pass + fail} passed`);
if (failures.length) { failures.forEach(f => console.error('  ' + f)); process.exit(1); }
