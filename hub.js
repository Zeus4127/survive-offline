(function () {
  function $(i) { return document.getElementById(i); }
  /* country picker (country.js): New Zealand gets its own number, its own start page and its own emergencies */
  if (window.SKC) {
    $('country').innerHTML = SKC.seg();
    if (SKC.code === 'nz') {
      $('footNum').textContent = 'Set for New Zealand. In an emergency call 111. The guides were written in Australia; the New Zealand guide says what is different. This guide helps; it does not replace training.';
      var tile = function (sel, href, txt, icon) { var a = document.querySelector('#nowTiles a[href$="' + sel + '"]'); if (!a) return; a.setAttribute('href', href); a.lastChild.nodeValue = txt; a.querySelector('.ski').setAttribute('data-i', icon); };
      tile('cards/snake', 'app1/index.html#/r/nz/quake', 'Earthquake', 'alert');
      tile('cards/bushfire', 'app1/index.html#/r/nz/tsunami', 'Tsunami', 'wave');
      tile('cards/flood', 'app1/index.html#/r/nz/flood', 'Flood or slip', 'drop');
      $('startA').insertAdjacentHTML('afterend', '<a class="start nzs" href="app1/index.html#/b/nz"><i class="ski" data-i="pin"></i><span><b>New Zealand guide</b><small>Who to call, earthquake, tsunami, rivers</small></span><i class="ski go" data-i="arrow"></i></a>');
    }
  }
  var net = $('net'), netTxt = $('netTxt'), saved = null, best = 0, prot = null;
  function status(cls, txt, pct) { var s = $('status'); s.className = 'status ' + (cls || ''); $('statusTxt').textContent = txt; $('spct').textContent = pct || ''; }
  function showNet() {
    var on = navigator.onLine;
    net.classList.toggle('off', !on);
    netTxt.textContent = on ? 'Online' : 'Offline: all good';
  }
  window.addEventListener('online', showNet); window.addEventListener('offline', showNet);
  function when(iso) {
    try { var d = new Date(iso); return d.toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' + d.toLocaleTimeString('en-AU', { hour: 'numeric', minute: '2-digit' }); } catch (e) { return iso; }
  }
  function done(meta) {
    saved = meta; showNet();
    $('save').classList.add('ok'); $('saveTitle').textContent = 'Saved on this phone'; $('saveIc').setAttribute('data-i', 'check');
    $('bar').style.width = '100%';
    $('saveTxt').innerHTML = 'All ' + meta.files + ' files are on this phone and work with no internet. Version of <b>' + when(meta.built) + '</b>, saved ' + when(meta.saved) + '.';
    $('ver').textContent = 'Version ' + meta.version;
    status('ok', navigator.onLine ? 'Saved on this phone. Works with no internet.' : 'No internet. Using your saved copy from ' + when(meta.built) + '.', '✓');
    protect();
  }
  $('sf').addEventListener('submit', function (e) {
    e.preventDefault(); var v = $('q').value.trim(); if (!v) return;
    location.href = 'app1/index.html#/search/' + encodeURIComponent(v);
  });
  var prompt = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); prompt = e; $('inst').classList.remove('hide'); $('instHelp').classList.add('hide'); });
  $('inst').addEventListener('click', function () { if (prompt) { prompt.prompt(); prompt = null; $('inst').classList.add('hide'); } });
  if (!('serviceWorker' in navigator)) { $('saveTitle').textContent = 'This browser cannot save the site'; $('saveTxt').textContent = 'Use Chrome on Android or Safari on iPhone to keep it offline.'; showNet(); return; }
  navigator.serviceWorker.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.sk === 'error') { if (saved) status('ok', 'Newest version could not finish downloading. Your saved copy still works.', '✓'); else { status('bad', 'Could not finish saving. Stay on Wi-Fi and reload this page.'); $('saveTitle').textContent = 'Not saved yet'; $('saveTxt').textContent = 'The download stopped part way. Nothing is broken: reload this page on Wi-Fi to try again.'; } }
    if (d.sk === 'progress') { if (d.done < best) return; best = d.done; var pc = Math.round(d.done / d.total * 100); $('bar').style.width = pc + '%'; if (!saved) status('', 'Saving to this phone. Stay online…', pc + '%'); $('saveTxt').textContent = (saved ? 'Downloading the newest version: ' : 'Saving to this phone: ') + d.done + ' of ' + d.total + ' files. Your saved copy keeps working meanwhile.'; }
    if (d.sk === 'meta' && d.meta) done(d.meta);
    if (d.sk === 'ready') ask();
  });
  function ask() { navigator.serviceWorker.ready.then(function (r) { if (r.active) r.active.postMessage('meta'); }); }
  function protect() {
    if (prot !== null || !navigator.storage || !navigator.storage.persist) return;
    navigator.storage.persist().then(function (p) {
      prot = p; var ios = /iPhone|iPad|iPod/.test(navigator.userAgent), app = window.matchMedia && matchMedia('(display-mode: standalone)').matches || navigator.standalone;
      if (!p && !app) $('instHelp').innerHTML = '<b>Do this now:</b> add it to your home screen so the phone keeps it' + (ios ? ' (Safari Share button, then Add to Home Screen). Safari can delete saved websites that sit unused for weeks.' : ' (Chrome ⋮ menu, then Add to Home screen).');
      if (p) $('instHelp').innerHTML = 'Protected: this phone has agreed to keep the saved copy.';
    }).catch(function () { });
  }
  navigator.serviceWorker.getRegistration().then(function (r) {
    if (!r) return;
    function waiting(w) { if (!w || !navigator.serviceWorker.controller) return; var s = $('upd'); s.classList.remove('hide'); $('updBtn').onclick = function () { w.postMessage('skip'); }; }
    waiting(r.waiting);
    r.addEventListener('updatefound', function () { var n = r.installing; if (n) n.addEventListener('statechange', function () { if (n.state === 'installed') waiting(n); }); });
  });
  var reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', function () { if (reloading || !saved) return; reloading = true; location.reload(); });
  if (window.caches) caches.open('sk-status').then(function (c) { return c.match('fail.json'); }).then(function (r) { return r && r.json(); }).then(function (f) {
    if (f && !saved) status('bad', 'Last time the saving stopped part way. Stay on Wi-Fi: it is trying again now.'); if (f && saved) $('saveTxt').innerHTML += ' <b>The last update try (' + when(f.at) + ') did not finish; your saved copy still works.</b>';
  }).catch(function () { });
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
  ask(); showNet();
})();
