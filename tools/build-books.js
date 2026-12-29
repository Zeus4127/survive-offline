/* build-books.js: rebuilds app1..app5/books_all.js directly from each app's books/*.js source files
   (preserving the SKDeep / deepen/* tail in each bundle) and verifies every bundled source section matches disk.
   Usage:
     node tools/build-books.js          # rebuild all 5 bundles from books/*.js
     node tools/build-books.js --check  # verify every bundled books/*.js section matches disk byte-for-byte (LF) */
'use strict';
var fs = require('fs'), path = require('path');
var root = path.join(__dirname, '..');
var checkOnly = process.argv.indexOf('--check') >= 0;
var APPS = ['app1', 'app2', 'app3', 'app4', 'app5'];
var ok = true, totalSections = 0;

APPS.forEach(function (app) {
  var bundlePath = path.join(root, app, 'books_all.js');
  var raw = fs.readFileSync(bundlePath, 'utf8').replace(/\r\n/g, '\n');
  var marker = '/* ---- SKDeep helper ---- */';
  var tailIdx = raw.indexOf(marker);
  if (tailIdx < 0) { console.error(app + ': missing SKDeep helper marker'); ok = false; return; }
  var head = raw.slice(0, tailIdx);
  var tail = raw.slice(tailIdx);
  var parts = head.split(/(?=^\/\* ---- books\/[^\n]+ ---- \*\/\n)/m).filter(Boolean);
  var rebuilt = [];
  var appDrifts = [];
  parts.forEach(function (part) {
    var m = /^\/\* ---- (books\/[^ ]+\.js) ---- \*\/\n([\s\S]*)$/.exec(part);
    if (!m) { console.error(app + ': unexpected head chunk: ' + part.slice(0, 60)); ok = false; return; }
    var rel = m[1], curBody = m[2].replace(/\n+$/, '');
    var srcPath = path.join(root, app, rel);
    if (!fs.existsSync(srcPath)) { console.error(app + ': missing source ' + rel); ok = false; return; }
    var srcBody = fs.readFileSync(srcPath, 'utf8').replace(/\r\n/g, '\n').replace(/\n+$/, '');
    totalSections++;
    if (curBody !== srcBody) appDrifts.push(rel);
    rebuilt.push('/* ---- ' + rel + ' ---- */\n' + srcBody + '\n\n');
  });
  if (checkOnly) {
    if (appDrifts.length) { console.error(app + ' DRIFT (' + appDrifts.length + '): ' + appDrifts.join(', ')); ok = false; }
    else console.log(app + ': OK (' + parts.length + ' source files match books_all.js)');
  } else {
    var next = rebuilt.join('') + tail;
    fs.writeFileSync(bundlePath, next, 'utf8');
    console.log(app + ': rebuilt books_all.js from ' + parts.length + ' source files (' + appDrifts.length + ' updated)');
  }
});

if (!ok) process.exit(1);
console.log((checkOnly ? 'VERIFIED ' : 'REBUILT ') + totalSections + ' source files across 5 bundles.');
