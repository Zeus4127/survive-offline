Book.add({ id: 'laws', title: 'Licences and laws (Australia)', icon: '⚖️', sub: 'People', tile: 'What you need a licence for',
  intro: 'A plain-English map of the licences and laws people trip over when they become more self-reliant. It tells you what needs a licence and where to check; it is not legal advice. Most of these are state laws and change often. Before you act, check the official state website or call Legal Aid in your state (free).',
  chapters: [
  { id: 'how', icon: '🏛️', t: 'How to find the real rule', k: 'law legislation state commonwealth legal aid check',
    body: '<ul><li><b>Federal (Commonwealth)</b> laws: tax, radio, drones, quarantine, imports, Australia-wide criminal laws. Free at legislation.gov.au.</li>' +
    '<li><b>State and territory</b> laws: firearms, driving, fishing, hunting, fire, water, building, animals, most crime. Each state has its own legislation website.</li>' +
    '<li><b>Council</b> rules (local laws): chickens and roosters, burning off, sheds, tanks, camping on your own land.</li>' +
    '<li>For a plain answer, call <b>Legal Aid</b> in your state, <b>LawAccess NSW</b> (1300 888 529), or a free <b>community legal centre</b> (clcs.org.au).</li></ul>' +
    '<div class="tip">Print or save the pages that matter to you, with the date you checked them.</div>' },
  { id: 'firearms', icon: '🎯', t: 'Firearms licences', k: 'firearms licence gun category genuine reason permit storage nfa',
    body: '<div class="law"><p>Since 1996 every state follows the <b>National Firearms Agreement</b>. In short:</p><ul>' +
    '<li>You need a <b>licence</b> to own or use a firearm, and usually a separate <b>permit to acquire</b> for each one, with a waiting period (28 days for a first firearm in most states).</li>' +
    '<li>You must have a <b>genuine reason</b>: for example target shooting with a club, recreational hunting or pest control with landowner permission, primary production, or your job. <b>Self-defence is not a genuine reason anywhere in Australia.</b></li>' +
    '<li>Firearms are grouped into <b>categories</b>. Category A (rimfire rifles, shotguns other than pump or self-loading) and B (centrefire rifles) are the usual hunting licences. C, D and H (handguns) are tightly restricted.</li>' +
    '<li>A safety course and checks of your background and mental health are required.</li>' +
    '<li><b>Storage</b>: locked steel safe or cabinet, bolted down, ammunition stored separately and locked; rules get stricter with more or higher-category firearms.</li>' +
    '<li>Firearms can only change hands through a licensed dealer or police, with the right permits.</li></ul></div>' +
    '<h3>Who to ask in your state</h3><table><tr><th>State</th><th>Licensing body (police)</th></tr>' +
    '<tr><td>NSW</td><td>NSW Police Force Firearms Registry</td></tr><tr><td>Vic</td><td>Victoria Police Licensing and Regulation Division</td></tr>' +
    '<tr><td>Qld</td><td>Queensland Police Weapons Licensing</td></tr><tr><td>SA</td><td>SA Police Firearms Branch</td></tr>' +
    '<tr><td>WA</td><td>WA Police Force Licensing Services (Firearms)</td></tr><tr><td>Tas</td><td>Tasmania Police Firearms Services</td></tr>' +
    '<tr><td>NT</td><td>NT Police Firearms Policy and Records Unit</td></tr><tr><td>ACT</td><td>ACT Policing Firearms Registry</td></tr></table>' +
    '<p>Each has free online guides to licence categories, storage and the safety course for that state.</p>' +
    '<p>Safe handling and transport: <a href="xapp:1/survive.html#/g/firearms">Survive &amp; Hunt</a>. Hunting rules for your state: <a href="xapp:1/hunt.html#/states">Survive &amp; Hunt, hunting by state</a>. History of firearms: <a href="books.html#weapons">Weapons through history</a>.</p>' +
    '<div class="danger">This app never explains how to make or modify firearms, ammunition, silencers or explosives. Doing so without a licence is a serious crime, and so is making a firearm with a 3D printer.</div>' },
  { id: 'knives', icon: '🔪', t: 'Knives and prohibited weapons', k: 'knife carry public lawful excuse prohibited weapon pepper spray',
    body: '<div class="law"><ul><li>In every state it is an offence to carry a knife in a public place or school <b>without a lawful excuse</b>. Work, fishing, hunting, cooking at a picnic or religious reasons can be lawful excuses; self-defence generally is not.</li>' +
    '<li>Several states now let police use hand-held metal-detector wands in set public areas (Queensland\'s "Jack\'s Law" started this), and several, including Queensland and NSW, have banned selling knives to people under 18. Victoria has banned the sale of machetes (blades over 20 cm) since 2025, with narrow exemptions. Check your state police website.</li>' +
    '<li>Some items are <b>prohibited weapons</b> in most states: flick knives, butterfly knives, knuckledusters, batons, swords in some states without a permit, crossbows in some states, and pepper or capsicum spray in most states.</li></ul></div>' +
    '<p>Keep tools in your vehicle\'s toolbox or pack, not on your belt in town.</p>' },
  { id: 'driving', icon: '🚚', t: 'Vehicle and machinery licences', k: 'driver licence heavy vehicle truck tractor forklift towing class',
    body: '<ul><li><b>Car licence (C)</b>: vehicles up to 4.5 tonnes GVM and up to 12 seats. Check your towing limits (vehicle and trailer plates).</li>' +
    '<li><b>Heavy vehicle classes</b>: LR, MR, HR, HC and MC, each needing time on the lower class and a test.</li>' +
    '<li><b>Motorcycles</b>: a separate licence and a learner course.</li>' +
    '<li><b>Tractors and farm machinery</b> on public roads may need registration or a farm-plate scheme; the rules differ by state.</li>' +
    '<li><b>High-risk work licences</b> (national, through SafeWork) for forklifts, cranes, scaffolding, and similar.</li>' +
    '<li>Chainsaws need no licence for private use, but a short course is cheap and could save your leg.</li></ul>' },
  { id: 'water', icon: '🚤', t: 'Boats and fishing', k: 'boat licence fishing licence marine bag limits',
    body: '<p>Rough guide, checked against state transport and fisheries websites in November 2026. Licences do not carry across state borders for fishing, so check each state you fish in.</p>' +
    '<table><tr><th>State</th><th>Boat licence needed for</th><th>Recreational fishing licence</th></tr>' +
    '<tr><td>NSW</td><td>Driving any powered boat at 10 knots or more</td><td>Yes, fresh and salt water (some people exempt, such as pensioners and under-18s)</td></tr>' +
    '<tr><td>ACT</td><td>Same as NSW</td><td>No general licence (NSW rules apply on NSW waters nearby)</td></tr>' +
    '<tr><td>Vic</td><td>Any powered recreational boat</td><td>Yes, all recreational fishing (some exemptions)</td></tr>' +
    '<tr><td>Qld</td><td>Engine over 4.5 kW (6 hp)</td><td>No general licence; a Stocked Impoundment Permit for many stocked dams and weirs (adults)</td></tr>' +
    '<tr><td>SA</td><td>Any boat with an engine</td><td>No general licence; some permits for particular waters or gear</td></tr>' +
    '<tr><td>WA</td><td>Motor over 6 hp (4.5 kW): Recreational Skipper\'s Ticket</td><td>For fishing from a boat, freshwater, rock lobster, abalone, marron and netting; not for shore-based line fishing in salt water</td></tr>' +
    '<tr><td>Tas</td><td>Motor boats over about 4 kW (6 hp)</td><td>For inland (trout) fishing, and for sea fishing for rock lobster, abalone, scallops and with nets or set lines</td></tr>' +
    '<tr><td>NT</td><td>None for recreational boats</td><td>No general licence</td></tr></table>' +
    '<ul><li>Jet skis (personal watercraft) need an extra licence or endorsement in every state that licenses boats.</li><li>Bag, size and gear limits apply everywhere, licence or not, and marine parks have no-take zones. The free state fishing apps show them by location.</li>' +
    '<li>Safety gear (lifejackets, flares, EPIRB offshore) is set by state rules for the size of boat and how far out you go.</li></ul>' +
    '<p class="muted">Sources: Transport for NSW (Maritime), Maritime Safety Queensland, WA Department of Transport and DPIRD, SA Department for Infrastructure and Transport and PIRSA, Victorian Fisheries Authority, MAST Tasmania, NT Government.</p>' +
    '<p class="xnote">This table is a quick summary. Fishing rules and how-to are in <a href="xapp:1/books.html#fishing">Survive &amp; Hunt</a>; boat licences in detail in <a href="xapp:3/books.html#water/licences">Machines, Power &amp; Build</a> (also <a href="xapp:3/books.html#water/safety">boat safety gear</a>).</p>' },
  { id: 'radio', icon: '📡', t: 'Radios', k: 'uhf cb radio amateur ham licence acma marine vhf epirb plb',
    body: '<div class="law"><p>Which radios need a licence (ACMA, acma.gov.au):</p><table><tr><th>Radio</th><th>Licence?</th></tr>' +
    '<tr><td>UHF CB (channels 5 and 35 for emergencies only)</td><td>No: covered by a class licence</td></tr>' +
    '<tr><td>Amateur (ham)</td><td>Yes: pass an exam, hold an amateur licence</td></tr>' +
    '<tr><td>Marine VHF</td><td>Yes: VHF Certificate of Proficiency</td></tr>' +
    '<tr><td>EPIRB / PLB beacons</td><td>No, but register free with AMSA</td></tr></table>' +
    '<p>Only buy radios approved for use in Australia.</p></div>' +
    '<p class="xnote">How to use them: <a href="xapp:3/books.html#power/uhf">UHF CB</a>, <a href="xapp:3/books.html#power/ham">ham radio</a> and <a href="xapp:3/books.html#power/beacons">beacons</a> in Machines, Power &amp; Build.</p>' },
  { id: 'drones', icon: '🛸', t: 'Drones', k: 'drone casa rules fly licence repl',
    body: '<div class="law"><p>In short (CASA, casa.gov.au): no licence to fly for fun, but keep under 120 m, in sight, at least 30 m from people and never over anyone; drones over 250 g stay 5.5 km from controlled airports; never near fires, floods or emergency operations. Flying for work or pay needs registration and accreditation or a licence.</p></div>' +
    '<p class="xnote">Full drone rules and choosing a drone: <a href="xapp:3/books.html#air/drones">Machines, Power &amp; Build</a>.</p>' },
  { id: 'fire', icon: '🔥', t: 'Fire bans and burning off', k: 'total fire ban permit burning off fire danger period',
    body: '<div class="law"><ul><li>On a <b>Total Fire Ban</b> day, no fire in the open, including most campfires and often welding, grinding and some BBQs. Penalties include jail.</li>' +
    '<li>During the <b>fire danger period</b> (usually spring to autumn, set locally), burning off needs a <b>permit</b> from your fire service and often notice to neighbours.</li>' +
    '<li>Many councils ban backyard burning in town areas all year.</li>' +
    '<li>Check your state service: NSW RFS, CFA (Victoria), QFES/QFD (Queensland), CFS (South Australia), DFES (WA), TFS (Tasmania), Bushfires NT, ACT ESA.</li></ul></div>' },
  { id: 'land', icon: '🏡', t: 'Water, land and building', k: 'water licence dam bore building permit owner builder council',
    body: '<ul><li><b>Rainwater tanks</b>: generally allowed; some councils need approval for big ones or ones near boundaries.</li>' +
    '<li><b>Dams and bores</b>: often need state approval or a water licence, especially on rivers or for anything beyond stock and domestic use. Rules differ a lot by state and area.</li>' +
    '<li><b>Building</b>: most sheds, decks and extensions need council or certifier approval above a set size. Owner-builders need a permit in most states for larger jobs.</li>' +
    '<li><b>Licensed trades only</b>: fixed electrical wiring, gas fitting, most plumbing and drainage, and asbestos removal over set amounts. Doing these yourself is illegal and can void your insurance.</li>' +
    '<li>Living in a caravan or shed on your own land usually needs council approval beyond short stays.</li></ul>' },
  { id: 'animals', icon: '🐐', t: 'Animals and bees', k: 'pic livestock nlis chickens bees register council rooster',
    body: '<ul><li><b>Livestock</b> (cattle, sheep, goats, pigs, and in some states horses, deer, camelids and poultry over set numbers): you usually need a <b>Property Identification Code (PIC)</b> from your state agriculture department, and cattle, sheep and goats need <b>NLIS</b> tags.</li>' +
    '<li><b>Pigs</b>: feeding them meat or food scraps that have touched meat ("swill feeding") is illegal everywhere in Australia: it spreads diseases like foot-and-mouth.</li>' +
    '<li><b>Bees</b>: beekeepers must register in most states, even for one hive.</li>' +
    '<li><b>Chickens</b>: councils set limits on numbers, distances from houses, and often ban roosters in town.</li>' +
    '<li><b>Native animals</b> are protected: keeping them needs a licence. Hunting is covered in <a href="xapp:1/hunt.html#/states">Survive &amp; Hunt</a>.</li></ul>' },
  { id: 'emergency', icon: '🚨', t: 'Emergency powers and your rights', k: 'emergency declaration evacuation order police powers',
    body: '<div class="law"><ul><li>In a declared emergency, police and emergency services can order evacuations, close roads and areas, and take control of property to deal with the emergency.</li>' +
    '<li>In most states you can be directed to leave; refusing an emergency direction is an offence. People stay at their own risk and may not be rescued.</li>' +
    '<li>Price gouging and false claims in disasters can be reported to the ACCC.</li><li>Disaster payments come through Services Australia and state recovery agencies: keep ID documents in your grab bag.</li></ul></div>' },
  { id: 'papers', icon: '📄', t: 'Papers worth having ready', k: 'will power of attorney documents id insurance copies',
    body: '<ul><li>A current <b>will</b>, an enduring <b>power of attorney</b>, and an <b>advance care directive</b>. State public trustees and Legal Aid have free or cheap forms.</li>' +
    '<li>Copies of ID (passport, licence, birth certificates, Medicare cards), insurance policies, property titles and prescriptions, in a waterproof bag and on a USB stick kept somewhere else.</li>' +
    '<li>A list of bank, insurance and doctor contacts on paper.</li></ul>' },
  { id: 'neighbours', icon: '🌳', t: 'Neighbours, fences and trees', k: 'fence dividing neighbour tree overhanging branches dispute',
    body: '<ul><li><b>Dividing fences</b>: every state has a law (often a Dividing Fences Act) where neighbours usually share the cost of a basic fence. Give written notice before building or repairing.</li>' +
    '<li><b>Overhanging branches</b>: in most states you can trim branches back to the boundary line at your cost, but not kill or damage the tree; some trees are protected by council rules. NSW has a Trees (Disputes Between Neighbours) Act.</li>' +
    '<li><b>Noise, smoke and animals</b>: council rules and state environment protection laws apply.</li>' +
    '<li><b>Disputes</b>: talk first; then use your state\'s free community justice or mediation centre before going to a tribunal.</li></ul>' },
  { id: 'help', icon: '☎️', t: 'Free legal help in your state', k: 'legal aid lawyer free advice phone number state',
    body: '<table><tr><th>State</th><th>Free legal help line</th></tr>' +
    '<tr><td>NSW</td><td>LawAccess NSW 1300 888 529</td></tr><tr><td>Vic</td><td>Victoria Legal Aid 1300 792 387</td></tr>' +
    '<tr><td>Qld</td><td>Legal Aid Queensland 1300 65 11 88</td></tr><tr><td>SA</td><td>Legal Services Commission SA 1300 366 424</td></tr>' +
    '<tr><td>WA</td><td>Legal Aid WA 1300 650 579</td></tr><tr><td>Tas</td><td>Tasmania Legal Aid 1300 366 611</td></tr>' +
    '<tr><td>NT</td><td>Legal Aid NT 1800 019 343</td></tr><tr><td>ACT</td><td>Legal Aid ACT 1300 654 314</td></tr></table>' +
    '<ul><li>Aboriginal and Torres Strait Islander people can also contact their state\'s Aboriginal Legal Service.</li>' +
    '<li>Community legal centres give free advice on everyday problems: find one at clcs.org.au.</li>' +
    '<li>Emergency: <b>000</b>. Police non-emergency (most states): <b>131 444</b>. SES for storm and flood help: <b>132 500</b>.</li></ul>' +
    '<p class="muted">Numbers checked November 2026 against Australian Government listings. Write them on paper too.</p>' }
  ] });
