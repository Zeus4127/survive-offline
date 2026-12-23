/* guidekit.js (SK Pro version): lays out a guide-book chapter the same way every time.
   Guide.ch({...}) returns a chapter {id, icon, t, k, q, body, scale, src}. Same fields as the first guidekit, plus:
   scale {1: html, 10: html, 70: html}  "Scaling up" box for one person, about 10, up to 70 (shown under the chapter)
   src   'short list of named sources' shown under the chapter. Styles live in sk-pro.css. */
(function () {
  function li(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function sec(cls, t, h) { return '<section class="g-sec ' + cls + '"><h3 class="g-h">' + t + '</h3>' + h + '</section>'; }
  function table(head, rows) {
    return '<div class="g-tw"><table class="g-t"><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td data-h="' + head[i] + '">' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  function body(g) {
    var h = '';
    if (g.brands) h += '<p class="g-brands"><b>Covers:</b> ' + g.brands + '</p>';
    if (g.why) h += sec('why', 'What this is and why it matters', g.why);
    if (g.how) h += sec('how', 'How it works', g.how);
    if (g.need) h += sec('need', 'What you need', (g.need.tools ? '<h4>Tools</h4>' + li(g.need.tools) : '') + (g.need.parts ? '<h4>Parts and supplies</h4>' + li(g.need.parts) : ''));
    if (g.safety) h += sec('safe', 'Safety first', li(g.safety));
    if (g.steps) h += sec('steps', g.stepsTitle || 'Step by step', '<ol class="g-steps">' + g.steps.map(function (s) {
      return '<li><b>' + s[0] + '</b><div>' + s[1] + '</div>' + (s[2] ? '<p class="g-why"><b>Why:</b> ' + s[2] + '</p>' : '') + '</li>'; }).join('') + '</ol>');
    if (g.more) h += g.more;
    if (g.check) h += sec('check', 'Check it worked', li(g.check));
    if (g.mistakes) h += sec('miss', 'Common mistakes', li(g.mistakes));
    if (g.faults) h += sec('fault', "If it still won't work", table(['What you see', 'Likely cause', 'What to do'], g.faults));
    if (g.models) h += sec('models', 'Models and how they differ', table(['Model', 'What is different'], g.models));
    if (g.spares) h += sec('spares', 'Spare parts and what you can swap in', table(['Part', 'Genuine part or spec', 'Swap you can use'], g.spares) +
      '<p class="g-small">Always match a part by the model and serial number on the machine\'s label. The parts diagram for your serial number is the final word.</p>');
    if (g.manuals) h += sec('man', 'The real manuals', '<div class="list">' + g.manuals.map(function (m) {
      var tag = m.lic === 'bundled' ? 'Full copy in the Rebuild Library app' : m.lic === 'free' ? 'Free public document' : 'Copyrighted: look it up here';
      var inner = '<b>' + m.n + '</b><small>' + (m.code ? m.code + ' · ' : '') + tag + (m.where ? '<br>' + m.where : '') + '</small>';
      return m.href && m.lic === 'bundled' ? '<a href="' + m.href + '">' + inner + '</a>' : '<div class="g-man">' + inner + '</div>';
    }).join('') + '</div>');
    if (g.pro) h += sec('pro', 'When to stop and get a licensed or trained person', g.pro);
    if (g.see) h += sec('see', 'See also', '<div class="list">' + g.see.map(function (s) { return '<a href="' + s[1] + '"><b>' + s[0] + '</b></a>'; }).join('') + '</div>');
    if (g.note) h += '<p class="g-small">' + g.note + '</p>';
    return h;
  }
  window.Guide = { table: table, ch: function (g) { return { id: g.id, icon: g.icon, t: g.t, k: (g.k || '') + ' ' + (g.brands || ''), q: g.q, body: body(g), scale: g.scale, src: g.src }; } };
})();
