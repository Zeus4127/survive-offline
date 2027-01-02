/* app_tools.js for app 5 Rebuild Library: small library tools (Kit.calc / Kit.checklist in kit.js). No how-to content:
   that lives in apps 1 to 4. */
(function () {
  function r1(n) { return Math.round(n * 10) / 10; }
  window.APP_TOOLS = {
    calcs: [
      { id: 'space', icon: '💾', t: 'Will the library fit on this phone?', note: 'Sizes are for this version. Keep at least 2 GB free so the phone keeps working.',
        fields: [{ id: 'free', label: 'Free space on the phone', value: 8, unit: 'GB' }, { id: 'man', label: 'Manuals pack (0.33 GB)', value: 1, options: [[1, 'Yes'], [0, 'No']] },
                 { id: 'wiki', label: 'Wikipedia pack (0.83 GB)', value: 1, options: [[1, 'Yes'], [0, 'No']] }],
        run: function (v) { var need = v.man * 0.33 + v.wiki * 0.83, left = v.free - need;
          return 'Needs <b>' + r1(need) + ' GB</b>. Left after: <b>' + r1(left) + ' GB</b>. ' + (left >= 2 ? 'Fits.' : 'Too tight: free some space or use a memory card.'); } },
      { id: 'read', icon: '⏱️', t: 'How long to read it?', note: 'An average adult reads about 250 words a minute; a manual page is about 400 words.',
        fields: [{ id: 'p', label: 'Pages', value: 300 }, { id: 'm', label: 'Minutes a day', value: 30 }],
        run: function (v) { var mins = v.p * 400 / 250; return 'About <b>' + Math.round(mins / 60) + ' hours</b> of reading, or <b>' + Math.ceil(mins / Math.max(1, v.m)) + ' days</b> at ' + v.m + ' minutes a day.'; } }
    ],
    lists: [
      { id: 'ready', icon: '📚', t: 'Library ready before you need it', items: ['Full edition installed, or the Manuals and Wikipedia packs added', 'The other Survival Knowledge apps installed (their guides open from here)', 'Phone charged, with a power bank and a small solar panel', 'A copy of the pack files on a memory card or USB stick', 'Printed: the emergency pack from each guide app', 'Someone else in the household knows how to open the library'] },
      { id: 'print', icon: '🖨️', t: 'Print these first (if the phone dies)', items: ['FM 5-34 Engineer Field Data: the tables you use most', 'TM 9-243 Hand Tools: the sharpening pages', 'FM 5-125 Rigging: knots and safe loads', 'Each guide app\'s Emergency pack PDF'] }
    ],
    trackers: [],
    flows: [],
    syn: { doctor: 'medical', medicine: 'medical', encyclopedia: 'wikipedia', wiki: 'wikipedia', maths: 'mathematics', math: 'mathematics', welding: 'welding', welder: 'welding',
      car: 'automotive', ute: 'automotive', engine: 'automotive', house: 'carpentry', timber: 'wood', bricks: 'masonry', cement: 'concrete', electrics: 'electricity', wiring: 'electricity',
      radio: 'radio', farming: 'farmers', garden: 'farmers', kids: 'children', school: 'readers', reading: 'readers', story: 'classics', stories: 'classics', audiobook: 'librivox', hunting: 'hunting', hunt: 'hunting', deer: 'hunting' }
  };
})();
/* the website does not hold the scanned books: its button opens a page that says where to read them, so the label says so. The phone app keeps "Read now". */
if (window.SK_SITE && !SK_SITE.isApp && window.Book) Book.all().forEach(function (b) { b.chapters.forEach(function (c) { if (c.body) c.body = c.body.split('>Read now</a>').join('>Where to read it</a>').split('>Read now</span> opens the full book.').join('>Where to read it</span> opens a page that says where to find the full book.'); }); });
