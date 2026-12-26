/* kit.js: shared engine parts for the Survival Knowledge apps (copied from app 1).
   - Kit.fill(el): puts calculators and checklists from app_tools.js into a chapter: <div data-calc="id"></div>, <div data-list="id"></div>
   - Kit.tip(): tip of the day, picked from every book chapter, the same all day, changes at midnight
   - Kit.checklist(el, list): a tick-box list saved on the phone
   - Kit.calc(el, def): a small calculator from a definition {fields:[{id,label,value,unit}], run:function(v){return html}} */
(function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function get(k, d) { try { var v = localStorage.getItem('sh.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem('sh.' + k, JSON.stringify(v)); } catch (e) { } }

  function tip(now) {
    var all = [];
    Book.all().forEach(function (b) {
      if (b.hidden) return;
      b.chapters.forEach(function (c) { if (c.body && c.body.length > 80) all.push({ b: b, c: c }); });
    });
    if (!all.length) return null;
    var d = now || new Date(), day = Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5);
    var x = all[(day * 7919) % all.length];
    var text = Book.text(x.c.body);
    var cut = text.indexOf('. ', 60);
    return { title: x.c.t, book: x.b.title, icon: x.b.icon || '', text: cut > 0 && cut < 260 ? text.slice(0, cut + 1) : text.slice(0, 200) + '…',
      href: x.c.href || ('books.html#' + x.b.id + '/' + x.c.id) };
  }

  function checklist(el, list) {
    var key = 'ck.' + list.id;
    function draw() {
      var st = get(key, {}), done = list.items.filter(function (_, i) { return st[i]; }).length;
      el.innerHTML = '<h3 class="kh">' + (window.SKIc ? SKIc(list.icon, 'check') : esc(list.icon || '')) + ' ' + esc(list.t) + ' <small class="muted">' + done + '/' + list.items.length + '</small></h3>' +
        list.items.map(function (it, i) {
          return '<label class="ck"><input type="checkbox" data-i="' + i + '"' + (st[i] ? ' checked' : '') + '> <span>' + esc(it) + '</span></label>';
        }).join('') + '<button class="btn white" data-clear="1">Untick all</button>';
    }
    el.addEventListener('change', function (e) { var i = e.target.getAttribute('data-i'); if (i == null) return; var st = get(key, {}); st[i] = e.target.checked; set(key, st); draw(); });
    el.addEventListener('click', function (e) { if (e.target.getAttribute('data-clear')) { set(key, {}); draw(); } });
    draw();
  }

  function calc(el, def) {
    var saved = get('calc.' + def.id, {});
    el.innerHTML = '<h3 class="kh">' + (window.SKIc ? SKIc(def.icon, 'calc') : esc(def.icon || '')) + ' ' + esc(def.t) + '</h3>' + (def.note ? '<p class="muted">' + esc(def.note) + '</p>' : '') +
      def.fields.map(function (f) {
        var v = saved[f.id] != null ? saved[f.id] : f.value;
        if (f.options) return '<label class="cf">' + esc(f.label) + ' <select data-f="' + f.id + '">' + f.options.map(function (o) {
          return '<option value="' + o[0] + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></label>';
        return '<label class="cf">' + esc(f.label) + ' <input type="number" inputmode="decimal" step="any" data-f="' + f.id + '" value="' + v + '"> <span class="muted">' + esc(f.unit || '') + '</span></label>';
      }).join('') + '<div class="tip out"></div>';
    function run() {
      var v = {}, ok = true;
      [].forEach.call(el.querySelectorAll('[data-f]'), function (i) { var n = i.tagName === 'SELECT' ? i.value : parseFloat(i.value); if (i.tagName !== 'SELECT' && (!isFinite(n) || (n < 0 && !/°C/.test(i.parentNode.textContent) && !/west is -/.test(def.note || '')))) ok = false; v[i.getAttribute('data-f')] = n; });
      set('calc.' + def.id, v);
      el.querySelector('.out').innerHTML = ok ? def.run(v) : 'Fill in every box with a number, 0 or more.';
    }
    el.addEventListener('input', run); el.addEventListener('change', run); run();
  }

  /* Decision helper: one question at a time, ends in a clear answer.
     def = {id, icon, t, note, start: 'q1', nodes: {q1: {q: 'Question?', opts: [['Yes', 'n2'], ['No', 'n3']]}, n2: {end: 'red|amber|green', a: 'html'}}} */
  function flow(el, def) {
    var path = [];
    function draw(id) {
      var n = def.nodes[id];
      if (!n) return;
      var h = '<h3 class="kh">' + (window.SKIc ? SKIc(def.icon, 'compass') : esc(def.icon || '')) + ' ' + esc(def.t) + '</h3>' + (def.note && !path.length ? '<p class="muted">' + esc(def.note) + '</p>' : '');
      if (n.end) {
        var cls = n.end === 'red' ? 'danger' : n.end === 'amber' ? 'warn' : 'tip';
        h += '<div class="' + cls + ' flow-end">' + n.a + '</div>';
      } else {
        h += '<p class="flow-q"><b>' + esc(n.q) + '</b></p>' + (n.help ? '<p class="muted">' + n.help + '</p>' : '') +
          n.opts.map(function (o, i) { return '<button class="btn white block" data-go="' + esc(o[1]) + '">' + esc(o[0]) + '</button>'; }).join('');
      }
      if (path.length) h += '<button class="chip" data-back="1">◀ Back</button> <button class="chip" data-restart="1">Start again</button>';
      el.innerHTML = h;
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.getAttribute('data-go')) { path.push(cur); cur = b.getAttribute('data-go'); }
      else if (b.getAttribute('data-back')) cur = path.pop() || def.start;
      else if (b.getAttribute('data-restart')) { path = []; cur = def.start; }
      else return;
      draw(cur);
    });
    var cur = def.start; draw(cur);
  }

  /* Saved chapters (bookmarks) and recently read, kept on this phone. item = {h: href, t: title, b: book title, i: icon} */
  function saved() { return get('saved', []); }
  function isSaved(h) { return saved().some(function (x) { return x.h === h; }); }
  function toggleSave(item) {
    var s = saved().filter(function (x) { return x.h !== item.h; });
    var on = s.length === saved().length;
    if (on) s.unshift(item);
    set('saved', s.slice(0, 50)); return on;
  }
  function recent(item) {
    var r = get('recent', []);
    if (!item) return r;
    r = [item].concat(r.filter(function (x) { return x.h !== item.h; })).slice(0, 8);
    set('recent', r); return r;
  }

  function find(arr, id) { return (arr || []).filter(function (x) { return x.id === id; })[0]; }
  function fill(root) {
    var T = window.APP_TOOLS || {};
    [].forEach.call(root.querySelectorAll('[data-calc]:not([data-done]),[data-list]:not([data-done]),[data-flow]:not([data-done])'), function (el) {
      el.setAttribute('data-done', '1');
      var c = el.getAttribute('data-calc'), l = el.getAttribute('data-list'), f = el.getAttribute('data-flow');
      var d = c ? find(T.calcs, c) : l ? find(T.lists, l) : find(T.flows, f);
      if (!d) return;
      el.className = (el.className + ' card').trim();
      if (c) calc(el, d); else if (l) checklist(el, d); else flow(el, d);
    });
  }
  /* Kit.tracker(el, def): a simple record keeper saved on the phone (stores, seed stock, medical log...).
     def = {id, t, note, fields: [{id, label, type: 'text'|'number'|'date', unit}], sort: fieldId, warnDate: fieldId}
     Shows records newest first, add/remove, a total for number fields, and "Share as text" to copy or send the list. */
  function tracker(el, def) {
    var key = 'tr.' + def.id;
    function rows() { return get(key, []); }
    function today() { var d = new Date(); return d.toISOString().slice(0, 10); }
    function draw() {
      var r = rows(), now = today();
      if (def.sort) r = r.slice().sort(function (a, b) { return String(a[def.sort] || '').localeCompare(String(b[def.sort] || '')); });
      var tot = def.fields.filter(function (f) { return f.type === 'number'; }).map(function (f) {
        var s = r.reduce(function (n, x) { return n + (parseFloat(x[f.id]) || 0); }, 0); return esc(f.label) + ': <b>' + Math.round(s * 100) / 100 + (f.unit ? ' ' + esc(f.unit) : '') + '</b>'; }).join(' · ');
      el.innerHTML = '<h3>' + esc(def.t) + ' <small class="muted">' + r.length + ' records</small></h3>' + (def.note ? '<p class="muted">' + esc(def.note) + '</p>' : '') +
        '<form class="trf">' + def.fields.map(function (f) {
          return '<label class="cf">' + esc(f.label) + ' <input name="' + f.id + '" type="' + (f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : 'text') + '"' +
            (f.type === 'number' ? ' step="any" inputmode="decimal"' : '') + (f.type === 'date' && f.today ? ' value="' + now + '"' : '') + '>' + (f.unit ? ' <span class="muted">' + esc(f.unit) + '</span>' : '') + '</label>';
        }).join('') + '<button class="btn" type="submit">Add</button></form>' +
        (tot ? '<p class="muted">' + tot + '</p>' : '') +
        '<div class="list">' + r.map(function (x) {
          var soon = def.warnDate && x[def.warnDate] && x[def.warnDate] <= now;
          return '<a href="#" data-del="' + x._id + '" title="Remove">' + (soon ? '<span style="color:var(--red);font-weight:700">Due: </span>' : '') + def.fields.map(function (f) {
            return x[f.id] ? '<span>' + esc(x[f.id]) + (f.unit ? ' ' + esc(f.unit) : '') + '</span>' : ''; }).filter(Boolean).join(' · ') + '<small>Tap to remove</small></a>';
        }).join('') + '</div>' + (r.length ? '<button class="btn outline" type="button" data-share="1">Share as text</button>' : '');
    }
    el.addEventListener('submit', function (e) {
      e.preventDefault(); var fm = e.target, o = { _id: Date.now().toString(36) }, any = false;
      def.fields.forEach(function (f) { var v = fm.querySelector('[name="' + f.id + '"]').value.trim(); if (v) { o[f.id] = v; any = true; } });
      if (!any) return; var r = rows(); r.unshift(o); set(key, r); draw();
    });
    el.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-del]');
      if (a) { e.preventDefault(); if (confirm('Remove this record?')) { set(key, rows().filter(function (x) { return x._id !== a.getAttribute('data-del'); })); draw(); } return; }
      if (e.target.getAttribute && e.target.getAttribute('data-share')) {
        var txt = def.t + '\n' + rows().map(function (x) { return def.fields.map(function (f) { return f.label + ': ' + (x[f.id] || '-'); }).join(', '); }).join('\n');
        if (window.SH && SH.share) SH.share(txt); else if (navigator.share) navigator.share({ text: txt }).catch(function () { }); else try { navigator.clipboard.writeText(txt).then(function () { alert('Copied'); }).catch(function () { }); } catch (x) { }
      }
    });
    draw();
  }

  window.Kit = { tracker: tracker, tip: tip, checklist: checklist, calc: calc, flow: flow, esc: esc, fill: fill, saved: saved, isSaved: isSaved, toggleSave: toggleSave, recent: recent };
})();
