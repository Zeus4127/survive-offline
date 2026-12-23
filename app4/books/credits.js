/* Credits and sources. zac's rule: only free and legal material. All text in this app is our own words. Where facts or
   numbers come from a source, that source is free to read and is named here. No copied text, photos or map tiles. */
Book.add({
  id: 'credits', title: 'Credits and sources', icon: '📚', sub: 'Where the facts come from', hidden: true,
  intro: 'Every word in this app is written fresh for Survival Knowledge. Facts, numbers and safety rules were checked against the free official sources below. No photos, text or maps were copied from anyone. The drawings are simple diagrams made for this app.',
  chapters: [
    { id: 'law', icon: '⚖️', t: 'Laws and licences', k: 'sources legislation government',
      body: '<ul><li><b>Federal Register of Legislation</b> (legislation.gov.au) and each state and territory\'s official legislation website.</li>' +
        '<li><b>National Firearms Agreement</b> (1996, updated 2017), Attorney-General\'s Department, and state police firearms registries.</li>' +
        '<li><b>ACMA</b> (acma.gov.au): CB radio class licence, amateur licences. <b>AMSA</b>: beacon registration and marine radio.</li>' +
        '<li><b>CASA</b> (casa.gov.au): drone safety rules.</li><li><b>ATO</b> (ato.gov.au): barter and trade exchanges.</li>' +
        '<li>State fire services (NSW RFS, CFA, QFD, CFS, DFES, TFS, Bushfires NT, ACT ESA): fire bans and permits.</li>' +
        '<li>State agriculture departments: PIC, NLIS, swill feeding ban, beekeeper registration. <b>Scamwatch</b> (ACCC).</li>' +
        '<li>Legal Aid commissions and community legal centres: plain-language guides to self-defence and knife laws.</li></ul>' },
    { id: 'mind', icon: '🧠', t: 'Mental health', k: 'sources mental health',
      body: '<ul><li><b>World Health Organization</b>, <i>Psychological First Aid: Guide for Field Workers</i> (2011, free) and <b>Australian Red Cross</b> psychological first aid guides: the Look, Listen, Link steps.</li>' +
        '<li><b>healthdirect Australia</b>, <b>Beyond Blue</b>, <b>Lifeline</b>, <b>Phoenix Australia</b> (trauma recovery): signs and when to get help. Phone numbers checked against each service\'s own website.</li></ul>' },
    { id: 'science', icon: '🔬', t: 'Science, chemistry and soap', k: 'sources chemistry soap',
      body: '<ul><li><b>Safe Work Australia</b> and manufacturers\' Safety Data Sheets: lye, lime, bleach, pool chlorine handling and first aid.</li>' +
        '<li><b>Poisons Information Centres</b> (13 11 26): cleaning chemical mixing hazards.</li>' +
        '<li>Saponification values: widely published standard values for common oils (used by all free soap calculators).</li>' +
        '<li><b>Bureau of Meteorology</b> (bom.gov.au): weather systems, tides, sunrise and sunset.</li>' +
        '<li><b>Geoscience Australia</b> and <b>Sydney Observatory</b> / <b>Museums of History NSW</b> public astronomy guides: solstices, equinoxes, the Southern Cross.</li></ul>' },
    { id: 'history', icon: '🏺', t: 'History', k: 'sources history museum',
      body: '<ul><li><b>Australian War Memorial</b> (awm.gov.au): WWI and WWII, the Owen gun.</li><li><b>National Museum of Australia</b> (nma.gov.au): First Nations objects, Defining Moments series (Eureka, Port Arthur and the NFA).</li>' +
        '<li><b>State Library Victoria</b>: the Kelly armour. <b>University of Newcastle</b>, <i>Colonial Frontier Massacres in Australia 1788–1930</i> (free online).</li>' +
        '<li>Ray Norris and Duane Hamacher\'s published research on Aboriginal astronomy, and Ray and Cilla Norris, <i>Emu Dreaming</i> (2009).</li>' +
        '<li>General histories of technology and warfare; dates are the commonly agreed ones and some are still debated by historians.</li></ul>' },
    { id: 'wiki', icon: '🌐', t: 'Offline encyclopedia', k: 'wikipedia encyclopedia rebuild library',
      body: '<p>The offline Wikipedia encyclopedia (Chemistry, Mathematics, Physics; CC BY-SA 4.0, via Kiwix) prepared for this app now lives in the <b>Rebuild Library</b> app (Survival Knowledge app 5), so it is kept in one place. Open it: <a href="xapp:5/wiki.html#chem">Chemistry</a>, <a href="xapp:5/wiki.html#math">Mathematics</a>, <a href="xapp:5/wiki.html#phys">Physics</a>.</p>' },
    { id: 'kids', icon: '🎒', t: 'Teaching', k: 'sources acara curriculum',
      body: '<ul><li><b>ACARA</b>, the Australian Curriculum (australiancurriculum.edu.au), free.</li><li><b>Raising Children Network</b> (raisingchildren.net.au, Australian Government funded): ages and stages.</li><li><b>Kids Helpline</b>.</li></ul>' },
    { id: 'licence', icon: '📄', t: 'Licence and disclaimer', k: 'licence disclaimer legal',
      body: '<p>Text and drawings: made for zac\'s Survival Knowledge apps. Facts from the sources above are used under their free terms (Australian government material under CC BY 4.0 where stated; WHO material free for non-commercial use with credit; public facts and dates).</p>' +
        '<p>This app is general information, not legal, medical, financial or professional advice. Laws and licences change and differ between states: always check the official site. In an emergency call 000.</p>' +
        '<p>Weapons Through History is history only. This app does not and will not give instructions for making or modifying firearms, ammunition, explosives, silencers or any other weapon.</p>' }
  ]
});
