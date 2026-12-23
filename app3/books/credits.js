/* Credits and sources. zac's rule: only free and legal material. All text in this app is our own words. Where facts or
   numbers come from a source, that source is free to read and is named here. No copied text, photos or map tiles. */
Book.add({
  id: 'credits', ski: 'info', title: 'Credits and sources', icon: '📚', sub: 'Where the facts come from', hidden: true,
  intro: 'Every word in this app is written fresh for Survival Knowledge. Facts, numbers and rules were checked against the free official sources below. No photos, text or maps were copied from anyone. Pictures are simple drawings made for this app.',
  chapters: [
    { id: 'land', icon: '🚙', t: 'Vehicles, machinery and fuel', k: 'sources safework nhvr accc',
      body: '<ul><li><b>Safe Work Australia</b> and state SafeWork regulators: high risk work licences, quad bike, tractor, PTO, chainsaw and machinery safety guidance.</li>' +
        '<li><b>ACCC Product Safety Australia</b>: the quad bike mandatory safety standard.</li>' +
        '<li><b>National Heavy Vehicle Regulator (NHVR)</b> and state transport departments: licence classes, registration, tyre and modification rules.</li>' +
        '<li><b>Before You Dig Australia</b> (byda.com.au): locating underground services.</li>' +
        '<li><b>State dangerous goods regulators</b>: fuel storage limits.</li>' +
        '<li>Motoring clubs\' free public advice (NRMA, RACV, RACQ, RAA, RAC): roadside and lockout help.</li></ul>' },
    { id: 'water', icon: '🚤', t: 'Boats and the sea', k: 'sources amsa maritime',
      body: '<ul><li><b>Australian Maritime Safety Authority (AMSA)</b>, amsa.gov.au: domestic commercial vessels, certificates of competency, EPIRB and PLB registration, distress calls.</li>' +
        '<li><b>State maritime agencies</b> (Transport for NSW Maritime, Maritime Safety Victoria, Maritime Safety Queensland, WA Department of Transport, SA DIT, MAST, NT Marine Safety): licences, lifejacket rules, bar crossings.</li>' +
        '<li><b>Bureau of Meteorology</b>: marine forecasts and warning definitions.</li>' +
        '<li><b>IALA</b> maritime buoyage system (Region A) as published in Australian boating handbooks.</li></ul>' },
    { id: 'air', icon: '✈️', t: 'Aviation and drones', k: 'sources casa raaus',
      body: '<ul><li><b>Civil Aviation Safety Authority (CASA)</b>, casa.gov.au: licences (Part 61), flying rules (Part 91), drone safety rules, maintenance and landing area guidance.</li>' +
        '<li><b>Recreational Aviation Australia</b>, <b>Australian Sport Rotorcraft Association</b>, <b>Gliding Australia</b>, <b>Sport Flying Australia</b>: recreational certificates.</li>' +
        '<li><b>Airservices Australia</b>: radio and emergency procedures.</li></ul>' },
    { id: 'power', icon: '⚡', t: 'Power and radio', k: 'sources acma electrical',
      body: '<ul><li><b>Australian Communications and Media Authority (ACMA)</b>: UHF CB class licence and channel plan, amateur radio rules.</li>' +
        '<li><b>Wireless Institute of Australia</b>: amateur licence levels and exams.</li>' +
        '<li><b>State electrical safety regulators</b> (for example Energy Safe Victoria, NSW Fair Trading, Electrical Safety Office Qld): what needs a licensed electrician; generator safety.</li>' +
        '<li><b>Clean Energy Council and Solar Accreditation Australia</b> public consumer guides: solar and battery installation.</li>' +
        '<li>Basic electrical formulas (Ohm\'s law, copper resistivity 0.0172 ohm mm²/m) are standard physics.</li></ul>' },
    { id: 'build', icon: '🔨', t: 'Building and making', k: 'sources asbestos abcb',
      body: '<ul><li><b>Asbestos and Silica Safety and Eradication Agency</b>, asbestossafety.gov.au, and state asbestos sites.</li>' +
        '<li><b>Australian Building Codes Board</b> (National Construction Code, free to read online): building classes, bushfire construction.</li>' +
        '<li><b>State planning departments and local councils</b>: exempt development, approvals.</li>' +
        '<li><b>CSIRO</b> public information on earth building and termites.</li>' +
        '<li><b>US Army field manuals and USDA Forest Products Laboratory Wood Handbook</b> (public domain US government works): timber, knots and lashings.</li></ul>' },
    { id: 'licence', icon: '⚖️', t: 'Licence and disclaimer', k: 'licence disclaimer legal',
      body: '<p>Text and drawings: made for zac\'s Survival Knowledge apps. Facts from the sources above are used under their free terms (public domain US government works; Australian government material under CC BY 4.0 where stated).</p>' +
        '<p>This app is general information, not professional, legal or engineering advice, and it does not replace training or a licence. Laws differ between states and change: always check the official site. In an emergency call 000.</p>' }
  ]
});
