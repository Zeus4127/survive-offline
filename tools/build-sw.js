/* build-sw.js: rebuilds the file list inside sw.js. Run after ANY file on the site changes:  node tools/build-sw.js <version>
   Every file gets a short fingerprint (SHA-256). The service worker uses it to refuse damaged files and to reuse unchanged ones. */
'use strict';
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var root = path.join(__dirname, '..'), version = process.argv[2];
var SKIP = /^(sw\.js|\.git.*|\.nojekyll|llms.*\.txt|tools\/.*|tests\/.*|app1\/calls\/.*|.*LICENSE\.txt)$/;
function walk(d, out) {
  fs.readdirSync(path.join(root, d)).forEach(function (n) {
    if (n === '.git' || n === 'node_modules') return;
    var p = d ? d + '/' + n : n;
    if (fs.statSync(path.join(root, p)).isDirectory()) walk(p, out); else if (!SKIP.test(p)) out.push(p);
  });
  return out;
}
function hash(p) { return crypto.createHash('sha256').update(fs.readFileSync(path.join(root, p))).digest('hex').slice(0, 12); }
/* what someone needs in the first minute: home, emergency panel, search, and every emergency card */
var CORE = ['index.html', 'hub.css', 'hub.js', 'emergency-now.css', 'emergency-now.js', 'find.js', 'search.html', 'search-worker.js', 'site.js', 'country.js',
  'offline-calcs.js', 'manifest.webmanifest', 'icon-192.png', 'app1/index.html', 'app1/books.html', 'app1/tools.html', 'app1/fonts/sk-display.woff2', 'app1/books/nz.js', 'app1/img/icon.png'];
(fs.readFileSync(path.join(root, 'app1/index.html'), 'utf8').match(/(?:src|href)="[^":]+\.(?:js|css)"/g) || []).forEach(function (m) {
  var f = /"([^"]+)"/.exec(m)[1]; f = f.indexOf('../') === 0 ? f.slice(3) : 'app1/' + f; if (CORE.indexOf(f) < 0) CORE.push(f);
});
(fs.readFileSync(path.join(root, 'app1/books/r_cards.js'), 'utf8').match(/img\/fig_[a-z0-9_]+\.svg/gi) || []).forEach(function (f) { f = 'app1/' + f; if (CORE.indexOf(f) < 0) CORE.push(f); var nz = f.replace(/\.svg$/, '_nz.svg'); if (fs.existsSync(path.join(root, nz)) && CORE.indexOf(nz) < 0) CORE.push(nz); });
var all = walk('', []);
CORE = CORE.filter(function (f) { return all.indexOf(f) >= 0; });
function rank(f) { var i = CORE.indexOf(f); return i >= 0 ? 0 : /\.(html|js|css|json|woff2)$/.test(f) ? 1 : /\.svg$/.test(f) ? 2 : 3; }   /* words first, pictures last */
all.sort(function (a, b) { return rank(a) - rank(b) || (a < b ? -1 : 1); });
var files = {}, bytes = 0, core = 0;
all.forEach(function (f) {
  var h = hash(f), n = fs.statSync(path.join(root, f)).size; bytes += n; if (rank(f) === 0) core += n;
  files[f] = h; if (/(^|\/)index\.html$/.test(f)) files[f.slice(0, -10) || './'] = h;
});
var coreKeys = Object.keys(files).filter(function (k) { return CORE.indexOf(k) >= 0 || k === './' || k === 'app1/'; });
var p = path.join(root, 'sw.js'), s = fs.readFileSync(p, 'utf8');
s = s.replace(/var FILES = \{.*?\};/s, function () { return 'var FILES = ' + JSON.stringify(files) + ';'; }).replace(/var CORE = \[.*?\];/s, function () { return 'var CORE = ' + JSON.stringify(coreKeys) + ';'; })
  .replace(/var MB = \d+;/, 'var MB = ' + Math.round(bytes / 1e6) + ';');
if (version) s = s.replace(/var VERSION = '[^']*', BUILT = '[^']*'/, "var VERSION = '" + version + "', BUILT = '" + new Date().toISOString() + "'");
fs.writeFileSync(p, s);
console.log(Object.keys(files).length + ' entries, ' + (bytes / 1e6).toFixed(1) + ' MB; first-minute set ' + coreKeys.length + ' files, ' + (core / 1e6).toFixed(2) + ' MB');
