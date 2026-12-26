/* Essentials (Book 5 of Survive & Hunt (app 1); apps: 2 Food, Water & Health, 3 Machines, Power & Build, 4 Knowledge & People): the most useful basics from each of the other Survival Library apps, about a tenth of
   each subject. Our own words. Each chapter names the full app it comes from. Content rules apply: no medicine doses
   without a named source, healing plants show the evidence, no vehicle break-in steps, licensed trades for wiring and gas,
   nothing on making weapons, ammunition or explosives. */
Book.add({
  id: 'essentials', title: 'Essentials of every subject', icon: '⭐', sub: 'Book 5',
  intro: 'The best basics from every subject in the Survival Library, in one place. Each chapter is the short version; the full apps go much deeper, one subject at a time.',
  chapters: [
    { id: 'water', icon: '💧', t: 'Water: find, clean, store', k: 'water find clean store tank boil filter rain bore drink',
      body: '<p class="muted">The short version. The full version is in the Survival Knowledge app <a class="xapp" href="xapp:2/books.html#water">Food, Water &amp; Health</a>.</p><ul>' +
        '<li><b>How much:</b> at least 3 litres a person a day to drink in mild weather, 5 to 7 in heat or hard work. Store 10 litres a person a day for drinking, cooking and washing at home in an emergency.</li>' +
        '<li><b>Finding it:</b> rain, creeks and soaks first. Green trees and birds flying low at dusk often point to water. Dig on the outside of a dry creek bend. Collect dew and rain on plastic sheeting.</li>' +
        '<li><b>Make it safe:</b> boil for 1 minute (3 minutes in high country) is best. Filter cloudy water through cloth first. Household bleach (4-5%, unscented): 2 drops a litre for clear water, 4 for cloudy. Wait 30 minutes at 25°C, 1 hour at 15°C or 2 hours at 5°C (NSW Health).</li>' +
        '<li><b>Never drink:</b> sea water, urine, flood water without treatment, or water from mine sites and drains.</li>' +
        '<li><b>Rainwater tanks:</b> first-flush diverters, screened inlets, clean gutters, and a tight lid stop most problems. Test bores before drinking.</li>' +
        '<li><b>Storing:</b> clean food-grade containers, out of the sun, replace every 6 months. Mark the date.</li></ul>' },
    { id: 'food', icon: '🥕', t: 'Food: store, grow, preserve', k: 'food store pantry grow vegetables garden preserve dry can chickens',
      body: '<p class="muted">The short version. The full version is in the Survival Knowledge app <a class="xapp" href="xapp:2/books.html#grow">Food, Water &amp; Health</a>.</p><ul>' +
        '<li><b>A 2-week pantry</b> for every person: food you already eat that keeps (rice, pasta, oats, tins, peanut butter, long-life milk, honey), plus a way to cook without power. Eat and replace the oldest first.</li>' +
        '<li><b>Fast food crops:</b> silverbeet, lettuce, radish, spring onions, zucchini and bush beans give food within 4 to 10 weeks. Sweet potato, pumpkin and potatoes give the most calories for the space.</li>' +
        '<li><b>Chooks:</b> 3 hens give about 2 eggs a day. Fox-proof the run, with mesh dug in under the ground.</li>' +
        '<li><b>Preserving:</b> drying (fruit, jerky), salting, pickling with vinegar, and freezing are the simple ways. Home canning of low-acid food (meat, vegetables) needs a pressure canner to be safe from botulism.</li>' +
        '<li><b>Food safety:</b> keep cold food below 5°C and hot food above 60°C. When in doubt, throw it out.</li>' +
        '<li><b>Wild food:</b> only eat plants you know for sure. Never eat wild mushrooms. See Plants and animals, and the hunting and fishing books.</li></ul>' },
    { id: 'medicine', icon: '🩺', t: 'Medicine: the home kit and when to get help', k: 'medicine kit first aid kit wounds infection fever dehydration teeth',
      body: '<p class="muted">The short version. The full version is in the Survival Knowledge app <a class="xapp" href="xapp:2/books.html#medicine">Food, Water &amp; Health</a>. This is not medical advice; see a doctor or call 000 in an emergency. The first aid steps are in the Survive book (ANZCOR guidelines).</p><ul>' +
        '<li><b>Kit for remote trips:</b> 2 or more snake bandages, a tourniquet, wound dressings and tape, saline, gloves, an emergency blanket, a thermometer, tweezers, and any medicines each person takes (with spares and their scripts).</li>' +
        '<li><b>Ask your doctor or pharmacist</b> before a long remote trip which medicines to carry and how much. Follow the dose on the packet or your doctor\'s advice; this app does not give medicine doses beyond the first aid cards.</li>' +
        '<li><b>Wounds:</b> clean with lots of clean water, cover, and watch for infection: spreading redness, heat, swelling or pus mean see a doctor today. Fever, red streaks or fast spreading mean a hospital emergency department now.</li>' +
        '<li><b>Dehydration and diarrhoea:</b> oral rehydration solution from a pharmacy is best; sip often.</li>' +
        '<li><b>Teeth:</b> a lost filling can be covered with a temporary filling kit from a pharmacy. A swollen face or jaw with fever is urgent.</li>' +
        '<li><b>Get help now</b> for chest pain, trouble breathing, a stroke (face, arms, speech), heavy bleeding, a serious burn, a snake or spider bite, or a child who is floppy or hard to wake.</li></ul>' },
    { id: 'living', icon: '🌿', t: 'Plants and animals: what helps and what hurts', k: 'plants animals poisonous deadly edible bush food snakes spiders identify',
      body: '<p class="muted">The short version. The full version is in the Survival Knowledge app <a class="xapp" href="xapp:2/books.html#plants">Food, Water &amp; Health</a>.</p><ul>' +
        '<li><b>Deadly to know:</b> brown snakes, tiger snakes, taipans, death adders; funnel-web and redback spiders; box jellyfish and irukandji in the tropics; blue-ringed octopus, cone shells and stonefish; paralysis ticks. First aid is in the Survive book.</li>' +
        '<li><b>Poisonous plants:</b> never eat what you cannot name for sure. Gympie-gympie (stinging tree) causes months of pain: do not touch heart-shaped hairy leaves in Queensland and northern NSW rainforest.</li>' +
        '<li><b>Easy, well-known bush foods</b> (learn them with a local guide first): warrigal greens (cook them first), lilly pilly fruit, macadamia, quandong, finger lime, and saltbush leaves.</li>' +
        '<li><b>Healing plants:</b> many are used, but strong scientific evidence is rare. Tea tree oil has good evidence for some skin infections when used on the skin, not swallowed. Never use plants instead of first aid or a doctor.</li>' +
        '<li><b>Aboriginal knowledge:</b> learn bush foods and medicines from published, credited sources and local Aboriginal guides and land councils. Ask permission on Country.</li>' +
        '<li>Use the free Atlas of Living Australia (credit: ALA) to check what grows and lives in your area.</li></ul>' },
    { id: 'vehicles', icon: '🚗', t: 'Vehicles: keep it going', k: 'car vehicle breakdown flat tyre battery jump start overheating fuel 4wd',
      body: '<p class="muted">The short version. The full version is in the Survival Knowledge app <a class="xapp" href="xapp:3/books.html">Machines, Power &amp; Build</a>.</p><ul>' +
        '<li><b>Before a trip:</b> oil, coolant, tyres (including spares), lights, wipers, belts and hoses. Carry a tyre repair kit, compressor, jumper leads, basic tools, water and fuel.</li>' +
        '<li><b>Flat tyre:</b> park on firm flat ground away from traffic, hazard lights on, chock a wheel, loosen nuts before jacking, never get under a car held only by a jack.</li>' +
        '<li><b>Flat battery:</b> jumper leads: red to flat +, red to good +, black to good -, black to bare metal on the flat car away from the battery. Start the good car first. Remove in reverse order.</li>' +
        '<li><b>Overheating:</b> stop, engine off, wait. Never open a hot radiator cap.</li>' +
        '<li><b>Locked out of your own vehicle:</b> call your roadside service, a locksmith or the dealer with proof you own it. Keep a spare key on a different person. This app does not show ways to break in.</li>' +
        '<li><b>Breakdown in the outback:</b> stay with the vehicle: it is much easier to find than a person.</li></ul>' },
    { id: 'boats-air', icon: '⛵', t: 'Boats and aircraft: staying alive', k: 'boat boating lifejacket capsize aircraft plane crash epirb plb marine radio',
      body: '<p class="muted">The short version. The full version is in the Survival Knowledge app <a class="xapp" href="xapp:3/books.html">Machines, Power &amp; Build</a>.</p><ul>' +
        '<li><b>Boats:</b> lifejackets for everyone (worn in small boats and when crossing bars), an EPIRB offshore, flares, an anchor, a bailer, a marine radio, and a float plan logged with marine rescue.</li>' +
        '<li><b>Licences:</b> most states need a boat licence for powered boats over about 4 to 6 kW and registration for powered boats. Using a marine VHF radio needs an operator certificate.</li>' +
        '<li><b>Capsized:</b> stay with the boat if it floats; climb on it if you can. Keep clothes on for warmth, huddle together.</li>' +
        '<li><b>Small aircraft:</b> listen to the pilot\'s briefing: exits, belts, life jackets and the ELT (emergency beacon). After a forced landing, get clear if there is fire risk, then stay near the aircraft: it is easy to see from the air.</li>' +
        '<li><b>Drones:</b> recreational flyers must follow CASA rules: under 120 m, keep it in sight, away from people and airports, and register larger drones.</li></ul>' },
    { id: 'power-radio', icon: '🔋', t: 'Power and radio: light, charge, talk', k: 'solar battery generator power bank radio uhf cb ham vhf carbon monoxide',
      body: '<p class="muted">The short version. The full version is in the Survival Knowledge app <a class="xapp" href="xapp:3/books.html">Machines, Power &amp; Build</a>.</p><ul>' +
        '<li><b>In a blackout:</b> torches and head torches (not candles), power banks, a battery or wind-up radio, and a camp stove used outdoors only.</li>' +
        '<li><b>Solar:</b> a folding panel and a lithium battery box can run lights, phones, a fridge and a radio. Point the panel at the sun and keep it cool.</li>' +
        '<li><b>Generators:</b> outside only, well away from windows: carbon monoxide kills without warning. <b>Never plug a generator into a house power point or switchboard</b>: it can kill line workers. A licensed electrician must fit a proper changeover switch (see Jobs for a licensed pro).</li>' +
        '<li><b>UHF CB radio:</b> no licence needed. Channels 5 and 35 are for emergencies (duplex through repeaters), 40 is the highway channel for trucks, 18 is often used by caravanners.</li>' +
        '<li><b>Amateur (ham) radio</b> reaches much further but needs an operator qualification and licence. <b>Marine VHF</b> needs a marine radio certificate.</li>' +
        '<li><b>Best for help with no signal:</b> a registered PLB or EPIRB (406 MHz), or a satellite messenger.</li></ul>' },
    { id: 'build', icon: '🔨', t: 'Build and make: shelter and simple skills', k: 'build shelter tools rope knots tarp sewing leather repair',
      body: '<p class="muted">The short version. The full version is in the Survival Knowledge app <a class="xapp" href="xapp:3/books.html">Machines, Power &amp; Build</a>.</p><ul>' +
        '<li><b>Shelter first:</b> a tarp, cord and pegs make a rain fly or lean-to in minutes. Pitch it low to the wind, with a steep slope so rain runs off.</li>' +
        '<li><b>Knots worth knowing:</b> bowline (fixed loop), clove hitch (to a post), trucker\'s hitch (tight loads), reef knot (bandages only). Practise at home; the hunting guides show them.</li>' +
        '<li><b>A basic tool kit:</b> claw hammer, saw, screwdrivers, pliers, adjustable spanner, tape measure, cordless drill, utility knife, and safety glasses, gloves and hearing protection.</li>' +
        '<li><b>Repairs:</b> duct tape, cable ties, wire, epoxy and a sewing kit fix most gear for long enough to get home.</li>' +
        '<li><b>Licensed work:</b> fixed wiring, gas, plumbing, asbestos and structural building work must be done by licensed tradespeople (see Jobs for a licensed pro).</li></ul>' },
    { id: 'knowledge', icon: '🧠', t: 'Knowledge: handy numbers and skills', k: 'maths conversions units navigation stars knowledge teaching',
      body: '<p class="muted">The short version. The full version is in the Survival Knowledge app <a class="xapp" href="xapp:4/books.html">Knowledge &amp; People</a>.</p><ul>' +
        '<li><b>Conversions:</b> 1 inch = 2.54 cm; 1 mile = 1.61 km; 1 nautical mile = 1.852 km; 1 gallon (US) = 3.79 L; 1 lb = 0.454 kg; 100 km/h = about 28 m per second.</li>' +
        '<li><b>Temperature:</b> °F = °C × 1.8 + 32. Water boils at 100°C at sea level, a little lower in the mountains.</li>' +
        '<li><b>Distance by hand:</b> at arm\'s length, one finger width covers about 2 degrees, a fist about 10 degrees. Rough time to sunset: hold your hand sideways at arm\'s length; each finger between the sun and the horizon is roughly 10 to 15 minutes.</li>' +
        '<li><b>Finding south</b> with the Southern Cross is in Terrain &amp; Fieldcraft. With a watch in the southern hemisphere: point 12 at the sun; halfway between 12 and the hour hand is roughly north.</li>' +
        '<li><b>Calories:</b> an active adult needs about 2000 to 3000 a day; more in cold or heavy work.</li>' +
        '<li>Use the calculators in Tools for water, walking time, fuel and bearings.</li></ul>' },
    { id: 'people', icon: '🤝', t: 'People: groups, safety, laws and staying sane', k: 'people group leader security laws licences mental health stress',
      body: '<p class="muted">The short version. The full version is in the Survival Knowledge app <a class="xapp" href="xapp:4/books.html">Knowledge &amp; People</a>.</p><ul>' +
        '<li><b>Leading a group:</b> one clear leader for each task, agreed plans, short daily check-ins, fair shares of work and food, and a plan for when people disagree.</li>' +
        '<li><b>Security at home:</b> good locks, lights and neighbours who know each other. Do not confront intruders; get out or lock yourself in and call 000.</li>' +
        '<li><b>Laws that matter:</b> firearms licences and safe storage, fishing and boating licences, hunting permits and landholder permission, fire bans, and protected native plants and animals. Rules differ by state; check the official site.</li>' +
        '<li><b>Staying sane:</b> keep routines, sleep, move your body, talk to people, and limit doom-scrolling. Stress after a disaster is normal.</li>' +
        '<li><b>Help lines:</b> Lifeline 13 11 14, Beyond Blue 1300 22 4636, Kids Helpline 1800 55 1800. In danger, call 000.</li></ul>' },
    { id: 'kids', icon: '🧒', t: 'Kids: safety skills to teach', k: 'kids children lost hug a tree teach safety water',
      body: '<p class="muted">The short version. The full version is in the Survival Knowledge app <a class="xapp" href="xapp:4/books.html">Knowledge &amp; People</a>.</p><ul>' +
        '<li><b>If you are lost, stay put:</b> "hug a tree". Stay in one place, keep warm, and answer when people call. Searchers find kids faster when they stop moving.</li>' +
        '<li>Give each child a whistle and teach "three blasts means help".</li>' +
        '<li>Teach them their full name, an adult\'s phone number, and how to call 000 (and to tell the operator where they are).</li>' +
        '<li><b>Water:</b> swimming lessons, and always swim between the flags with an adult watching. Kids drown quickly and quietly.</li>' +
        '<li><b>Animals:</b> never touch snakes, spiders, bats or strange dogs; back away and tell an adult.</li>' +
        '<li>Practise a home fire escape plan and a meeting place outside.</li>' +
        '<li>Keep medicines, button batteries and chemicals locked away. Poisons Information: 13 11 26.</li></ul>' }
  ]
});
