/* country.js: which country's emergency numbers and helplines the books show.
   - SKC.code: 'au' or 'nz'. Saved on this phone (sv.reg, the same setting survive.html uses). First visit: from the phone's language or clock.
   - SKC.books(): call after books_all.js and app_tools.js, before sk-pro.js. Swaps the Australian numbers in every chapter, tool and checklist.
   - Pages that hold their own text (print book, emergency pack, hunting page) are swapped on screen instead.
   To add a country: add a PACK entry with its own numbers, checked against official pages, and its own guide. The Australian text is never edited. */
(function () {
  'use strict';
  var PACK = {
    au: { name: 'Australia', em: '000', poi: '13 11 26' },
    nz: { name: 'New Zealand', em: '111', poi: '0800 764 766' }
  };
  function read(k) { try { var v = localStorage.getItem('sv.' + k); return v == null ? null : JSON.parse(v); } catch (e) { return null; } }
  function write(k, v) { try { localStorage.setItem('sv.' + k, JSON.stringify(v)); } catch (e) { } }
  function guess() {
    if (/-NZ$/i.test(navigator.language || '')) return 'nz';
    try { if (/^(Pacific\/(Auckland|Chatham)|NZ)/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '')) return 'nz'; } catch (e) { }
    return 'au';
  }
  var saved = read('reg'), code = saved ? (PACK[saved] ? saved : 'au') : guess();
  /* tell survive.html the same thing, so the two never disagree */
  if (!saved && code === 'nz') { write('reg', 'nz'); write('em', PACK.nz.em); write('poi', PACK.nz.poi); }

  /* Whole phrases first, then the bare numbers. b = an optional bold tag. */
  var B = '(?:<b>)?', E = '(?:<\\/b>)?';
  function rx(s, f) { return new RegExp(s, f || 'g'); }
  var NZ = [
    /* the crisis line table in People & Groups: New Zealand's own list, in full */
    [rx('<table>(?:(?!</table>)[\\s\\S])*0477 13 11 14[\\s\\S]*?</table>'), '<table><tr><td><b>Need to talk?</b> (24 hours, trained counsellor)</td><td>Call or text 1737, free</td></tr>' +
      '<tr><td><b>Suicide Crisis Helpline</b> (7 am to midnight)</td><td>0508 828 865</td></tr><tr><td><b>Samaritans</b> (24 hours)</td><td>0800 726 666</td></tr>' +
      '<tr><td><b>Depression Helpline</b> (24 hours)</td><td>0800 111 757, or text 4202</td></tr><tr><td><b>Youthline</b> (24 hours)</td><td>0800 376 633, or text 234</td></tr>' +
      '<tr><td><b>Family violence: Are You OK</b> (24 hours)</td><td>0800 456 450</td></tr><tr><td><b>Alcohol Drug Helpline</b> (24 hours)</td><td>0800 787 797</td></tr></table>'],
    [rx('img/fig_(bleed|choking|hypowrap|marks|solartilt)\\.svg'), 'img/fig_$1_nz.svg'],
    [rx('111 does not take normal texts\\.'), '111 only takes texts from phones registered for 111 TXT.'],
    [rx('111; 112 works on most mobiles\\.'), '111.'],
    [rx('111 or 112\\.'), '111.'],
    [rx('111\\. Put the phone on speaker\\. 112 works on most mobiles worldwide\\.'), '111. Put the phone on speaker.'],
    [rx('In Australia you cannot text 000\\.'), 'You can only text 111 if you registered for 111 TXT first.'],
    [rx('In Australia, 131 444 is the non-urgent police line'), '105 is the non-urgent police line'],
    [rx('1800RESPECT \\(1800 737 732\\)'), 'Are You OK (0800 456 450)'],
    [rx('MensLine \\(1300 78 99 78\\) helps men who want to stop using violence'), 'it also helps people who want to change their own behaviour'],
    [rx('GriefLine 1300 845 745'), 'call or text 1737 (free, 24 hours)'],
    [rx(' On a mobile, 112 also works and will use any network in range\\.'), ''],
    [rx('000 and 112 use any mobile network in reach\\. 112 works without a SIM\\. With no coverage at all, neither works'), 'Needs mobile coverage'],
    [rx('000(; |\\. Put the phone on speaker\\. )112 works on most mobiles(?: worldwide)?\\.'), '111. Put the phone on speaker.'],
    [rx(' From a mobile with no coverage on your own network, 112 can connect through other networks\\.'), ''],
    [rx('Triple Zero \\(000\\)'), '111'],
    [rx(B + '000' + E + ' \\(or ' + B + '112' + E + ' (?:from|on) a mobile\\)'), '<b>111</b>'],
    [rx('(Call )000, then try 112\\.'), '$1111.'],
    [rx('000,? (?:or|and) 112(?: (?:from|on) (?:a|any) mobile(?: with weak coverage)?)?(?! work)'), '111'],
    [rx('000(<\\/b>)? \\(112 from (?:any mobile|mobiles)\\)'), '111$1'],
    [rx('(111, )112 from a mobile, '), '$1'],
    [rx(' (?:On a mobile, )?112 also works(?: from mobiles)?\\.'), ''],
    [rx('You can(?:not|\'t|&#x27;t|\\\\\'t) text 000(?: itself)?(\\.|:)'), 'You can only text 111 if you registered for 111 TXT first$1'],
    [rx('\\(131 444 non-urgent, 000 urgent\\)'), '(105 non-urgent, 111 urgent)'],
    [rx('Police non-emergency \\(most states\\): <b>131 444'), 'Police non-emergency: <b>105'],
    [rx('[Cc]all the SES on ' + B + '132 500' + E + ' for storm and flood (?:damage )?help'), 'Call your local council for storm and flood help, or 111 if life or property is in danger'],
    [rx('SES for storm and flood help: ' + B + '132 500' + E), 'Storm and flood help: your local council, or <b>111</b> if life or property is in danger'],
    [rx('stay at least 10 m away and call 000 and your electricity network'), 'stay at least 10 m away and call 111 and your power lines company'],
    [rx('Lifeline:? ?( on)? ?(?:<b>|\\()?13 11 14(?:<\\/b>|\\))?(?! \\(AU\\))'), '1737 (free call or text)'],
    [rx('Beyond Blue( on)? ?' + B + '1300 22 4636'), 'Depression Helpline$1 0800 111 757'],
    [rx('MensLine 1300 78 99 78'), 'Samaritans 0800 726 666'],
    [rx('Suicide Call Back Service 1300 659 467'), 'Suicide Crisis Helpline 0508 828 865'],
    [rx('13YARN \\(13 92 76\\) for Aboriginal and Torres Strait Islander people'), 'Samaritans 0800 726 666'],
    [rx('Kids Helpline( <b>)?(?: )?1800 55 1800'), function (m, b) { return 'Youthline' + (b || ' ') + '0800 376 633'; }],
    [rx('National Alcohol and Other Drug Hotline( on)? (<b>)?1800 250 015'), function (m, o, b) { return 'Alcohol Drug Helpline' + (o || '') + ' ' + (b || '') + '0800 787 797'; }],
    [rx('healthdirect( on)? 1800 022 222', 'gi'), 'Healthline$1 0800 611 116'],
    [rx('police, fire or SES'), 'police, fire or Civil Defence'],
    [rx('police and SES volunteers'), 'Police and LandSAR / Civil Defence volunteers'],
    [rx('the SES does dangerous roofs'), 'emergency services handle dangerous roofs'],
    [rx('call the SES or an arborist'), 'call Civil Defence, your local council or an arborist'],
    [rx('call the Royal Flying Doctor Service or healthdirect'), 'call Healthline (0800 611 116)'],
    [rx('The Royal Flying Doctor Service gives remote medical advice'), 'Healthline (0800 611 116) gives free 24-hour health advice and 111 coordinates rescue'],
    [rx('the RFDS and nearest-hospital numbers'), 'Healthline (0800 611 116) and nearest-hospital numbers'],
    [rx('for your waters \\(BOM\\)'), 'for your waters (MetService)'],
    [rx('Bureau of Meteorology coastal waters forecast \\(bom\\.gov\\.au, or the BOM app\\)'), 'MetService marine forecast (metservice.com)'],
    [rx('Bureau of Meteorology aviation forecasts through NAIPS or the BOM aviation site'), 'MetService / Airways PreFlight aviation forecasts (gopreflight.co.nz)'],
    [rx('Check BOM (warnings|aviation forecasts)'), 'Check MetService $1'],
    [rx('Bureau of Meteorology'), 'MetService'],
    [rx('PLB registered with AMSA'), 'PLB registered with Rescue Coordination Centre NZ (beacons.org.nz)'],
    [rx('(<b>)?[Rr]egister(?: (?:your PLB|it))?(?:<\\/b>)?(?: free)? with AMSA'), function (m, b) { return (b ? '<b>Register your PLB</b>' : (/^r/.test(m) ? 'register' : 'Register')) + ' with Rescue Coordination Centre NZ (beacons.org.nz)'; }],
    [rx('registered with AMSA'), 'registered with Rescue Coordination Centre NZ (beacons.org.nz)'],
    [rx('call AMSA on the number on the beacon'), 'call Rescue Coordination Centre NZ on the number on the beacon'],
    [rx('1800 675 888(?! \\(Aus)'), '1800 675 888 (Australian number)'],
    [rx('1800 088 200(?! \\(Aus)'), '0800 433 7111 (NZ Diver Emergency Service)'],
    [rx('Australian Poisons Information Centres(<\\/b>)?: 13 11 26'), 'National Poisons Centre$1: 0800 764 766'],
    [rx('Poisons Information Centre'), 'National Poisons Centre'],
    [rx('24 hours, Australia-wide'), '24 hours, all of New Zealand'],
    [rx('13 11 26'), '0800 764 766'],
    [rx('tel:000'), 'tel:111']
  ];
  function swap(s) {
    if (code === 'au' || typeof s !== 'string' || !/000|111|112|1[38]|Poisons|SES|BOM|Bureau|AMSA|RFDS|Royal Flying|healthdirect|fig_(?:bleed|choking|hypowrap|marks|solartilt)/.test(s)) return s;
    if (code !== 'nz') return s;
    NZ.forEach(function (r) { s = s.replace(r[0], r[1]); });
    /* bare 000: never part of a bigger number (10 000, 1,000), and never where the text says "Australia ... 000" */
    return s.replace(/000/g, function (m, at) {
      var before = s.slice(Math.max(0, at - 28), at), after = s.charAt(at + 3);
      if (/[\d#]$|\d[ ,.\u00a0\u202f]$|&#$/.test(before) || /[\da-f]/i.test(after) || /Australia[^.]*$/.test(before)) return m;
      return '111';
    });
  }
  /* sguides/regions and the credits list other countries' numbers on purpose */
  var KEEP = /^(regions|credits)$/, SKIPKEY = /^(id|href|icon|ski|cover|img)$/;
  function deep(o) {
    if (typeof o === 'string') return swap(o);
    if (!o || typeof o !== 'object') return o;
    /* sources and world lists stay as they are, except the plain emergency line */
    if (KEEP.test(o.id || '')) { (o.chapters || [o]).forEach(function (c) { if (typeof c.body === 'string') c.body = c.body.replace(/In an emergency call 000/g, 'In an emergency call 111'); }); return o; }
    Object.keys(o).forEach(function (k) { if (SKIPKEY.test(k)) return; var v = o[k]; if (typeof v === 'string') { var n = swap(v); if (n !== v) o[k] = n; } else if (v && typeof v === 'object') deep(v); });
    return o;
  }
  var AUBOOK = /^(fauna|edible_plants|edible_animals|animals|hunt|hguides|pest|fishing|rules|grow)$/;
  function isAu(b, c) { return code === 'nz' && b.id !== 'nz' && (AUBOOK.test(b.id) || /Australia|your state|\bSES\b|Fire Danger|Bureau of Meteorology|\bACMA\b|\bAMSA\b|\bRFDS\b|Royal Flying Doctor|snake/i.test((c.t || '') + (c.q || '') + (c.body || ''))); }

  var SKC = window.SKC = {
    code: code, name: PACK[code].name, em: PACK[code].em, poi: PACK[code].poi, packs: PACK, swap: swap, isAu: isAu,
    set: function (c) { if (!PACK[c] || (c === code && saved)) return; write('reg', c); write('em', PACK[c].em); write('poi', PACK[c].poi); location.reload(); },
    seg: function () {
      return '<div class="seg" role="group" aria-label="Your country">' + Object.keys(PACK).map(function (k) {
        return '<button type="button" data-country="' + k + '"' + (k === code ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + PACK[k].name + '</button>'; }).join('') + '</div>';
    },
    books: function () {
      var nz = window.Book && Book.get('nz');
      if (code === 'nz') {
        if (window.Book) { Book.all().forEach(function (b) { if (b.id !== 'nz') deep(b); }); if (Book.touch) Book.touch(); }
        if (window.APP_TOOLS) deep(window.APP_TOOLS);
        if (window.APP) {
          deep(APP);
          var now = APP.home && APP.home.now;
          if (nz && now) {
            APP.home.now = [['alert', 'Earthquake', 'books.html#nz/quake'], ['wave', 'Tsunami', 'books.html#nz/tsunami']].concat(now.filter(function (x) { return !/cards\/(snake|heatstroke)$/.test(x[2]); }));
            APP.pro.cta = ['New Zealand: start here', '#/b/nz'];
            APP.pro.lead = '<b>265 emergency cards</b> with New Zealand numbers, a New Zealand guide, and full field guides: first aid, water, fire, shelter, being found, hunting and fishing.';
          }
        }
        if (nz) { var all = Book.all(), i = all.indexOf(nz); if (i > 0) { all.splice(i, 1); all.unshift(nz); } }
      } else if (nz) nz.hidden = true;   /* still found by search */
    }
  };
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-country]'); if (b) SKC.set(b.getAttribute('data-country')); });

  /* pages that carry their own text */
  function dom() {
    if (code !== 'nz' || !document.documentElement.hasAttribute('data-country-page')) return;
    var root = document.querySelector('main') || document.body;
    function text(n) {
      if (n.nodeType === 3) { var v = swap(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v.replace(/<\/?b>/g, ''); return; }
      if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA|INPUT|SVG)$/i.test(n.nodeName)) return;
      if (n.nodeName === 'A' && /^tel:/.test(n.getAttribute('href') || '')) { var h = swap(n.getAttribute('href')); if (h !== n.getAttribute('href')) n.setAttribute('href', h); }
      if (n.nodeName === 'IMG' && n.getAttribute('src')) { var sr = swap(n.getAttribute('src')); if (sr !== n.getAttribute('src')) n.setAttribute('src', sr); }
      for (var c = n.firstChild; c; c = c.nextSibling) text(c);
    }
    [].forEach.call(document.querySelectorAll('.nums'), function (n) {
      n.innerHTML = [['Police, fire, ambulance', '111'], ['Poisons Centre', '0800 764 766'], ['Healthline', '0800 611 116'], ['Need to talk? Call or text', '1737'], ['Police, not urgent', '105'], ['Our council', '']].map(function (x) { return '<div>' + x[0] + '<b>' + (x[1] || '&nbsp;') + '</b></div>'; }).join('');
    });
    [].forEach.call(document.querySelectorAll('td'), function (td) { if (/^SES /.test(td.textContent) && td.nextElementSibling) { td.textContent = 'Council (storm, flood)'; td.nextElementSibling.innerHTML = '&nbsp;'; } });
    text(document.body);
    var n = document.createElement('div'); n.setAttribute('role', 'note'); n.style.cssText = 'background:#fff4d6;color:#3b2f0b;border:1px solid #d9b95c;border-radius:10px;padding:10px 12px;margin:10px 0;font:15px/1.45 system-ui,sans-serif';
    n.textContent = 'Set for New Zealand: phone numbers are changed. Laws, animals and hunting rules on this page are Australian.';
    root.insertBefore(n, root.firstChild);
    if (window.MutationObserver) new MutationObserver(function (l) { l.forEach(function (m) { [].forEach.call(m.addedNodes, text); }); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dom); else dom();
})();
