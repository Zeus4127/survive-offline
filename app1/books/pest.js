/* Trapping and pest control (part of Book 2 Hunting & Fishing). Our own words. Background: state biosecurity agencies,
   PestSmart codes of practice (Centre for Invasive Species Solutions), RSPCA Australia. The hunting pages already have
   4 trapping guides (rules, cage traps, pig traps, checking traps); these chapters add the rest. Rules change: check your state. */
Book.add({
  id: 'pest', title: 'Trapping and pest control', icon: '🪤', sub: 'Book 2: Hunting & Fishing',
  intro: 'Controlling foxes, rabbits, wild dogs, feral cats, pigs, cane toads and pest birds the legal and humane way. ' +
    'Start with the hunting guides on <a href="hunt.html#/item/traprules">trapping rules</a>, <a href="hunt.html#/item/cagetrap">cage traps</a>, ' +
    '<a href="hunt.html#/item/pigtrap">pig traps</a> and <a href="hunt.html#/item/trapcheck">checking traps</a>, then read these chapters.',
  chapters: [
    { id: 'duty', icon: '📜', t: 'Your duty to control pests', k: 'biosecurity duty landholder pest declared law',
      body: '<ul><li>Every state has a biosecurity or pest law. Landholders must control declared pest animals on their land, usually foxes, rabbits, wild dogs, feral pigs and goats (the list differs by state).</li>' +
        '<li>NSW and Queensland have a <b>general biosecurity duty</b>: if you know about a pest risk on your land, you must take reasonable steps to stop it spreading.</li>' +
        '<li>Native animals are protected everywhere. Controlling a native animal that damages crops (for example kangaroos, cockatoos or corellas) needs a permit from the state wildlife agency.</li>' +
        '<li>Animal welfare laws apply to pests too. Following the national codes of practice for each pest (PestSmart) is how you show you acted humanely.</li>' +
        '<li>Work with your neighbours: coordinated control across a whole district works far better than one farm alone. Local Land Services, Landcare and council groups run free programs.</li></ul>' +
        '<div class="law">Who to call: NSW Local Land Services, Agriculture Victoria, Biosecurity Queensland, DPIRD (WA), PIRSA / Landscape Boards (SA), NRE Tasmania, NT Department of Agriculture, ACT Parks and Conservation.</div>' },
    { id: 'snares', icon: '⛓️', t: 'Snares and leg-hold traps: what the law allows', k: 'snare snares leg hold steel jaw soft jaw padded trap illegal',
      body: '<div class="danger"><b>Snares and steel-jaw traps are illegal for the public in most of Australia.</b> They catch native animals, pets and stock and cause a lot of suffering.</div><ul>' +
        '<li><b>Wire snares:</b> banned or heavily restricted in most states. Do not set them.</li>' +
        '<li><b>Steel-jaw (toothed or unpadded) leg-hold traps:</b> banned in almost every state.</li>' +
        '<li><b>Padded or soft-jaw leg-hold traps:</b> allowed in some states, mainly for wild dogs and foxes, often only for trained people or authorised pest controllers, and only with daily checks. Some states require a permit.</li>' +
        '<li><b>Cage (box) traps:</b> the main legal choice for the public for foxes, cats, rabbits and pigs (see the cage trap guide).</li>' +
        '<li>Never use glue traps for anything but insects; several states ban them for animals.</li></ul>' +
        '<div class="law">Before using any leg-hold trap, call your state agency. If you are not trained and authorised, use a cage trap or ask a licensed pest controller.</div>' },
    { id: 'rabbits', icon: '🐇', t: 'Rabbit control that works', k: 'rabbit warren ripping fumigation calici myxo fence ferret',
      body: '<p>Rabbits cost Australian farms more than any other pest. Control works best in late summer and autumn, when numbers are lowest and before breeding starts.</p><ol>' +
        '<li><b>Reduce numbers first:</b> shooting, ferreting (see the hunting guide), cage trapping, or licensed baiting.</li>' +
        '<li><b>Destroy the warrens:</b> deep ripping with a tractor or excavator is the single most effective step. Check for native animals first (wombats, echidnas, bettongs) and follow cultural heritage and vegetation rules.</li>' +
        '<li><b>Fumigation</b> of warrens uses chemicals that need a licence or a trained operator. Do not make your own.</li>' +
        '<li><b>Remove harbour:</b> blackberry, woodpiles, old machinery and log piles.</li>' +
        '<li><b>Follow up:</b> check for reopened burrows and fill them in. One surviving warren restocks a paddock in a year.</li></ol>' +
        '<ul><li>Myxomatosis and rabbit haemorrhagic disease (calicivirus) are released only by government agencies. Do not move sick rabbits.</li>' +
        '<li>Rabbit-proof netting (buried at the bottom) protects gardens and small areas.</li></ul>' },
    { id: 'foxdog', icon: '🦊', t: 'Foxes and wild dogs', k: 'fox wild dog dingo control lamb predation baiting shooting',
      body: '<ul><li><b>Protect stock:</b> lambing and kidding paddocks close to the house, guardian animals (maremma dogs, alpacas, donkeys), and good fences with electric outriggers.</li>' +
        '<li><b>Shooting:</b> spotlighting and fox whistling (see the hunting guides) with landholder permission and a firearms licence.</li>' +
        '<li><b>Cage traps</b> for foxes near chook pens. Soft-jaw traps for wild dogs only by trained or authorised people where allowed.</li>' +
        '<li><b>Baiting</b> with 1080 or PAPP is the main district-wide tool. It is controlled by law: see the next chapter.</li>' +
        '<li><b>Dingoes</b> are protected in some states and areas (for example national parks and parts of Victoria and NT) and declared wild dogs in others. Check your state before any control.</li>' +
        '<li>Join your district\'s wild dog or fox program: coordinated baiting at the same time over many properties works best.</li></ul>' },
    { id: 'baits', icon: '☠️', t: '1080 and other poison baits: safety', k: '1080 bait poison PAPP sodium nitrite hoggone dog poisoning sign',
      body: '<div class="danger"><b>Only trained or authorised people may lay 1080, PAPP or pig baits.</b> Hunters must never take, move or lay baits.</div><ul>' +
        '<li>1080 (sodium fluoroacetate) is used for foxes, wild dogs, rabbits, pigs and feral cats. Australian native animals have some natural tolerance; dogs and cats are very sensitive.</li>' +
        '<li>Landholders using baits must be trained or authorised, tell neighbours, and put up warning signs at entrances. Read every sign at every gate.</li>' +
        '<li><b>Hunting dogs in baited country:</b> muzzle them, keep them close, and do not let them pick up carcasses. Ask the landholder where baits are.</li>' +
        '<li><b>Dog ate a bait?</b> There is no antidote to 1080. Get to a vet immediately; making the dog vomit early is its best chance. Signs: vomiting, running wildly, howling, fits.</li>' +
        '<li>PAPP baits have an antidote vets can give if they act very fast.</li>' +
        '<li>Feral pig baits (for example sodium nitrite bait in a pig-only feeder) are for authorised use only.</li>' +
        '<li>Do not eat meat from animals that may have eaten baits, and never feed it to dogs.</li>' +
        '<li><b>Human exposure or suspected poisoning:</b> Call Poisons Information Centre on 13 11 26 (AU) or 0800 764 766 (NZ), or in a life-threatening emergency call 000 (AU) or 111 (NZ).</li></ul>' },
    { id: 'cats', icon: '🐈', t: 'Feral cats', k: 'feral cat trap shoot control wildlife',
      body: '<ul><li>Feral cats kill millions of native animals every night. Control them where they threaten wildlife, around farm sheds and near nesting areas.</li>' +
        '<li>Cage traps baited with fish or chicken work best in cooler months, when food is short.</li>' +
        '<li><b>Any trapped cat may be someone\'s pet.</b> Most councils require it to be taken to the council or a vet for a microchip scan.</li>' +
        '<li>Shooting feral cats is allowed in most states with landholder permission and a firearms licence; spotlighting rules apply.</li>' +
        '<li>Special cat baits exist in some states (for example in WA) and are for authorised use only.</li>' +
        '<li>Wear gloves: cats carry toxoplasmosis, which is a serious risk to pregnant women.</li></ul>' },
    { id: 'toads', icon: '🐸', t: 'Cane toads', k: 'cane toad humane kill freeze toad busting',
      body: '<ul><li>Cane toads are declared pests across northern Australia and spreading south. They poison dogs, quolls, goannas and snakes.</li>' +
        '<li><b>Tell them apart:</b> bony ridges over the eyes, a big poison gland behind each ear, dry warty skin, no suction pads on the toes. Many native frogs look a bit similar: if unsure, leave it and photograph it for a local group.</li>' +
        '<li><b>Humane killing:</b> use a method your state agency or the RSPCA currently recommends, such as a registered toad spray or cooling then freezing. Never hit them, use golf clubs, or pour on household chemicals.</li>' +
        '<li>Wear gloves and eye protection: the poison can squirt into eyes.</li>' +
        '<li><b>Dog licked or bit a toad?</b> Wipe its gums and tongue with a damp cloth, outwards, for 10 minutes. Do not hose into the throat. Watch for drooling, shaking or fits and go to a vet.</li></ul>' },
    { id: 'birds', icon: '🐦', t: 'Pest birds', k: 'indian myna starling pigeon sparrow trap cockatoo corella permit',
      body: '<ul><li><b>Common (Indian) myna, starlings, feral pigeons and house sparrows</b> are introduced. Many councils and community groups lend myna traps and arrange humane disposal (often by a vet or the council).</li>' +
        '<li>Native birds, including cockatoos, corellas, galahs and ducks, are protected. Controlling them for crop damage needs a permit; duck seasons are covered in the hunting rules.</li>' +
        '<li>Non-lethal first: netting over fruit trees, scare devices, and removing food and nesting spots.</li>' +
        '<li>Shooting introduced birds needs landholder permission, a firearms licence, and must follow local discharge rules.</li></ul>' },
    { id: 'survival', icon: '🆘', t: 'Trapping for food in a real emergency', k: 'survival trap food emergency starving',
      body: '<ul><li>In Australia, trapping native animals is illegal except in a genuine life-or-death emergency, and it is rarely worth the energy.</li>' +
        '<li>If you are lost, <b>water, shelter and being found</b> matter far more than food. A healthy person can last weeks without food but only days without water.</li>' +
        '<li>Easier, legal food first: fishing (see the Fishing chapters), easily identified plants (see the bush food guides), and insects such as witchetty grubs.</li>' +
        '<li>If rescue is days away and you must catch animals, target introduced pests (rabbits, carp, feral pigs) and keep your energy use low.</li></ul>' }
  ]
});
