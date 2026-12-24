/* Fishing chapters (part of Book 2 Hunting & Fishing). Our own words. Rules summarised from state fisheries agencies;
   they change, so every chapter says to check the official site. */
Book.add({
  id: 'fishing', title: 'Fishing', icon: '🎣', sub: 'Book 2: Hunting & Fishing',
  intro: 'Fishing in Australia: the rules, the basics, catching a feed, looking after your catch, and staying safe on rocks, boats and riverbanks. The hunting half of this book (animals, calls, rifles, state hunting rules) is in the <a href="hunt.html#/home">Hunting pages</a>.',
  chapters: [
    { id: 'rules', icon: '📜', t: 'Rules and licences by state', k: 'fishing licence fee permit rules bag size limit state law',
      body: '<div class="law"><b>Rules change every year.</b> Always check the official fisheries website or free app for your state before you fish. Fines for undersize or over-bag fish are big.</div>' +
        '<ul><li><b>NSW:</b> Recreational fishing fee needed for fresh and salt water (some exemptions, such as pensioners and under 18s). NSW DPI Fisheries.</li>' +
        '<li><b>Victoria:</b> Recreational fishing licence for most fishing, fresh and salt (exemptions for under 18s, over 70s and some concession card holders). Victorian Fisheries Authority.</li>' +
        '<li><b>Queensland:</b> No general licence, but a Stocked Impoundment Permit (SIPS) is needed in some dams. Fisheries Queensland.</li>' +
        '<li><b>Western Australia:</b> Licences for rock lobster, abalone, marron, freshwater angling, net fishing and fishing from a powered boat. DPIRD.</li>' +
        '<li><b>South Australia:</b> No general licence; registration needed for some gear (such as rock lobster pots). PIRSA Fisheries.</li>' +
        '<li><b>Tasmania:</b> Sea fishing licences for rock lobster, abalone, scallops, nets and set lines. An Inland Fisheries Service angling licence for fresh water.</li>' +
        '<li><b>Northern Territory:</b> No general licence; some areas need permits (including Aboriginal land and sea country). NT Fisheries.</li>' +
        '<li><b>ACT:</b> No licence; ACT size, bag and closed season rules apply.</li></ul>' +
        '<h3>Rules that apply nearly everywhere</h3><img class="fig" src="img/fig_measure.svg" alt="Measure from snout tip to tail end"><ul><li><b>Size limits:</b> measure from the tip of the snout to the end of the tail. Put undersize fish back fast.</li>' +
        '<li><b>Bag and possession limits</b> per person, per day, and in your freezer or car.</li><li><b>Closed seasons</b> protect breeding fish (for example Murray cod in spring, barramundi on Queensland\'s east coast over the early wet season).</li>' +
        '<li><b>Marine parks</b> have sanctuary (no take) zones. Check zone maps before you anchor.</li><li>Many freshwater areas ban live finfish as bait, and moving fish between waters spreads pests and disease.</li></ul>' },
    { id: 'gear', icon: '🪝', t: 'Simple gear that catches fish', k: 'rod reel line hook sinker rig bait knot',
      body: '<img class="fig" src="img/fig_rigs.svg" alt="Running sinker and paternoster rigs"><ul><li><b>One all-round outfit:</b> a 2 to 2.4 m spinning rod with a 2500 size reel and 4 to 6 kg line covers bream, flathead, whiting, perch and redfin.</li>' +
        '<li><b>Running sinker rig:</b> sinker on the main line, then a swivel, then 50 to 80 cm of leader to the hook. The fish can take the bait without feeling the weight.</li>' +
        '<li><b>Paternoster rig:</b> sinker on the bottom, hooks on short droppers above it. Good from rocks and jetties.</li>' +
        '<li><b>Float rig:</b> for fish feeding up in the water, and over weed or rocks.</li><li><b>Knots:</b> learn one good knot well (the improved clinch or uni knot). Wet it before you pull it tight.</li>' +
        '<li><b>Hooks:</b> match hook size to the fish\'s mouth. Small baits on small hooks catch more fish.</li></ul>' +
        '<div class="tip">Survival kit: a few hooks, split shot sinkers, 20 m of line and a cork weigh almost nothing. A handline wound on a drink bottle works.</div>' },
    { id: 'bait', icon: '🦐', t: 'Bait, lures and where fish hide', k: 'bait prawn worm yabby lure tide structure',
      body: '<ul><li><b>Bait:</b> local bait is best: worms, yabbies, prawns, pipis, mullet strips, or crickets and grubs in fresh water. Fresh beats frozen.</li>' +
        '<li><b>Lures:</b> soft plastics bounced along the bottom catch flathead and bream; hard-bodied lures for bass, cod and barramundi.</li>' +
        '<li><b>Structure:</b> fish hide near snags, weed edges, rock bars, bridge pylons, drop-offs and where two currents meet.</li>' +
        '<li><b>Time:</b> dawn, dusk and the change of tide are usually best. The first two hours of the run-in tide are good in estuaries.</li>' +
        '<li><b>Fresh water:</b> cast to shade lines and fallen timber. In hot weather fish go deeper.</li></ul>' },
    { id: 'species', icon: '🐟', t: 'Common Australian fish', k: 'flathead bream whiting snapper murray cod barramundi trout redfin carp tailor',
      body: '<ul><li><b>Flathead:</b> lie on sandy bottoms in estuaries. Watch the sharp spines on the head and gill covers.</li>' +
        '<li><b>Bream:</b> estuaries and rivers near structure. Clever: use light line and small baits.</li><li><b>Whiting:</b> sandy flats and beaches; worms and nippers.</li>' +
        '<li><b>Snapper / pink snapper:</b> reefs and bays in southern waters. Strict size and bag limits.</li><li><b>Tailor and salmon:</b> surf beaches and rocks, often in schools at dawn.</li>' +
        '<li><b>Murray cod and golden perch:</b> inland rivers. Cod have closed seasons and slot limits (a minimum and maximum size).</li>' +
        '<li><b>Barramundi:</b> northern rivers and estuaries. Crocodile country: see Safety.</li><li><b>Trout:</b> cool streams and lakes in the south-east and Tasmania (licence in some states).</li>' +
        '<li><b>Pest fish: carp, redfin (in some places), tilapia and gambusia.</b> Do not return noxious pest fish to the water where the law says to keep or kill them. Check your state.</li></ul>' },
    { id: 'care', icon: '🧊', t: 'Catch and release, and keeping your catch', k: 'release ice bleed clean fillet keep fish',
      body: '<h3>Releasing fish</h3><ul><li>Wet your hands, support the belly, keep the fish in the water if you can.</li><li>Use a de-hooker or cut the line close if the fish is deeply hooked.</li>' +
        '<li>Fish caught from deep water can suffer barotrauma (swollen belly or eyes): use a release weight to send them back down if your state recommends it.</li></ul>' +
        '<h3>Keeping fish</h3><ul><li>Kill quickly with a firm blow to the head or by spiking the brain (iki jime).</li><li>Bleed by cutting the gills, then put straight onto ice slurry (ice and seawater).</li>' +
        '<li>How to prepare, cook and store fish safely: see <a class="xapp" href="xapp:2/books.html">Food, Water &amp; Health</a>.</li>' +
        '<li>Put fish on ice as soon as it is caught, then gut and clean it. Keep fillets on ice or in the fridge and eat or freeze within a day or two.</li>' +
        '<li>Some states require fish to be kept whole or with skin on until you are home, so size can be checked. Check before you fillet on the water.</li></ul>' },
    { id: 'danger-fish', icon: '⚠️', t: 'Dangerous and poisonous sea life', k: 'stonefish stingray pufferfish toadfish ciguatera blue-ringed octopus cone shell jellyfish',
      body: '<div class="danger"><b>Call 000</b> for any serious sting, bite or poisoning. Full first aid steps are in the Survive book.</div><ul>' +
        '<li><b>Stonefish and stingray spines, catfish and flathead spikes:</b> very painful. Put the stung part in hot water (as hot as the person can stand without burning). Get medical help for deep wounds or spines left in.</li>' +
        '<li><b>Blue-ringed octopus and cone shells:</b> never pick them up. If bitten or stung: pressure immobilisation bandage, keep still, call 000, be ready for CPR.</li>' +
        '<li><b>Box jellyfish (tropical north):</b> pour plenty of vinegar on the sting, call 000, CPR if needed. Stay out of the water in stinger season unless at a netted beach and wearing a stinger suit.</li>' +
        '<li><b>Pufferfish and toadfish:</b> never eat them. The poison is not destroyed by cooking.</li><li><b>Ciguatera:</b> large reef fish in tropical waters (for example big Spanish mackerel and some coral trout) can carry it. Follow local advice on size and areas.</li></ul>' },
    { id: 'safety', icon: '🦺', t: 'Safe fishing: rocks, boats, rivers', k: 'rock fishing lifejacket boat licence crocodile safety',
      body: '<ul><li><b>Rock fishing:</b> one of the deadliest pastimes in Australia. Wear a lifejacket (compulsory at many NSW rock platforms), cleats or rock shoes, and never fish alone. Watch the sea for at least 15 minutes first. Never turn your back on the waves.</li>' +
        '<li><b>Boats:</b> most states need a boat licence for boats with an engine over about 4 to 6 kW (check yours) and registration for powered boats. Carry the required safety gear: lifejackets for everyone, an EPIRB offshore, flares, anchor, bailer, and water.</li>' +
        '<li>Check the marine forecast and bar crossing advice. Log on with your local marine rescue group by VHF or app.</li>' +
        '<li><b>Crocodiles (north of about Rockhampton, the NT and the Kimberley):</b> stand well back from the water\'s edge, never clean fish at the water, do not stand on logs or lean out of boats, and never fish from the same spot each day.</li>' +
        '<li>Rivers: snags and fast water after rain. Keep children in lifejackets near water.</li></ul>' },
    { id: 'spear', icon: '🔱', t: 'Spearfishing', k: 'spearfishing spear gun snorkel freedive',
      body: '<div class="law"><b>Rules:</b> spearfishing is only allowed while snorkelling or freediving in every state, never with scuba or a hookah. Many species are protected from spearing (for example blue groper in NSW, and many reef fish in marine park zones), and some areas ban spearfishing altogether. Check the list for your state before every dive.</div><ul>' +
        '<li>Never dive alone: "one up, one down", so your buddy watches you the whole time you are under.</li>' +
        '<li><b>Shallow water blackout</b> kills experienced freedivers: no hyperventilating before a dive, rest well between dives, and never push your breath-hold.</li>' +
        '<li>Tow a bright float with a dive flag so boats can see you.</li>' +
        '<li>A loaded speargun is a weapon: never point it at anyone, and only load it in the water.</li>' +
        '<li>Know the fish: be sure of the species and size before you shoot. Take only what you will eat.</li>' +
        '<li>Sharks may come to speared fish: get your catch out of the water quickly and leave if a shark keeps circling.</li></ul>' },
    { id: 'nets', icon: '🕸️', t: 'Nets, traps and lines: what you may use', k: 'net nets cast net gill net hand net scoop drop net bait trap fish trap set line handline throw net',
      body: '<div class="law"><b>Gear rules are strict and differ by state.</b> Using the wrong net or trap can mean large fines and losing your gear and boat. Check your state fisheries rules for each water before you set anything.</div>' +
        '<h3>Usually allowed for recreational fishers (with limits)</h3><ul>' +
        '<li><b>Rod and line, handlines:</b> everywhere fishing is allowed, usually with a limit on the number of lines and hooks per person.</li>' +
        '<li><b>Hand-held scoop or landing nets:</b> to land a fish you have hooked.</li>' +
        '<li><b>Bait traps and small bait nets:</b> for shrimp and small baitfish, with size limits on the trap and mesh; not in some fresh waters.</li>' +
        '<li><b>Cast (throw) nets:</b> allowed in some states and waters only (for example parts of Queensland and the Northern Territory), with limits on size and mesh, and banned in others (including most of NSW).</li>' +
        '<li><b>Crab pots, dillies and drop nets:</b> limited numbers per person, marked with your name or ID as your state requires, and checked often.</li>' +
        '<li><b>Yabby traps:</b> open-top lift nets and approved designs only; opera house traps are banned in most states because they drown platypus, rakali and turtles.</li></ul>' +
        '<h3>Usually banned for recreational fishers</h3><ul>' +
        '<li><b>Gill nets, mesh nets and set nets</b> in most waters (a few states allow licensed recreational netting of particular species in particular places).</li>' +
        '<li><b>Fish traps</b> for finfish in most waters, and any trap left unattended where it is not allowed.</li>' +
        '<li>Explosives, poisons, electricity and spears with scuba are illegal everywhere.</li></ul>' +
        '<h3>Using gear well and fairly</h3><ul>' +
        '<li>Check traps and pots at least daily; never leave them where they can trap air-breathing animals.</li>' +
        '<li>Release bycatch quickly and gently, and keep only what the rules allow.</li>' +
        '<li>Remove lost or damaged gear: ghost nets and traps keep killing for years.</li></ul>' +
        '<div class="tip"><b>In a genuine survival emergency</b>, the simplest legal-everywhere method is still a handline: a few hooks, sinkers and line weigh almost nothing and catch fish for very little effort.</div>' },
    { id: 'yabbies', icon: '🦞', t: 'Yabbies, crabs and shellfish', k: 'yabby crab mud crab pipi oyster shellfish trap pot',
      body: '<ul><li><b>Yabbies:</b> opera house nets are banned in many states because they drown platypus and turtles. Use open-top lift nets or drop nets. Check trap rules and limits.</li>' +
        '<li><b>Crabs:</b> mud and blue swimmer crabs have size limits and females carrying eggs (berried) must be released. Pots and dillies must be marked with your name as your state requires.</li>' +
        '<li><b>Shellfish:</b> only collect where it is allowed, and never after heavy rain or near drains and sewage outlets. Shellfish can carry toxins from algal blooms: follow local health warnings.</li></ul>' }
  ]
});
