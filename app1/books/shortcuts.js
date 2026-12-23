/* Clever shortcuts (app 1): practical tricks that save time, effort, fuel or kit. Our own words; each one is a real,
   widely used field method. Safety rules still apply (no weapons, ammunition or explosives making, no vehicle break-ins). */
Book.add({
  id: 'shortcuts', title: 'Clever shortcuts', icon: '⚡', sub: 'Book 6',
  intro: 'Field-tested tricks that make hard jobs faster and easier: finding direction, water, fire, food, camp, first aid and hunting. Each one works in real conditions; where there is a limit, it says so.',
  chapters: [
    { id: 'direction', t: 'Direction without a compass', k: 'direction north south shadow stick watch sun moon', grp: 'Finding your way',
      body: '<ol><li><b>Shadow stick, 15 minutes:</b> push a stick upright, mark the shadow tip, wait 15 minutes, mark again. The line from first to second mark runs roughly west to east, anywhere in the world.</li>' +
        '<li><b>Analogue watch (southern hemisphere):</b> point 12 at the sun; halfway between 12 and the hour hand is north. In daylight saving time, use the time one hour earlier.</li>' +
        '<li><b>Crescent moon:</b> draw a line through the two horns of the crescent down to the horizon; in the southern hemisphere it points roughly north.</li>' +
        '<li><b>Your phone without signal:</b> GPS still works. Open the offline map, or this app\'s "My location for 000" card, before the battery is low.</li></ol>' +
        '<div class="tip">Check two methods against each other. If they agree, trust them.</div>' },
    { id: 'distance', t: 'Measure distance and height by eye', k: 'distance estimate height thumb pace', grp: 'Finding your way',
      body: '<ol><li><b>Thumb jump:</b> hold your thumb up at arm\'s length, close one eye, then the other. The thumb "jumps" sideways. Estimate how far it jumped on the far object (for example the width of a car, about 2 m) and multiply by 10: that is the distance.</li>' +
        '<li><b>Pace beads:</b> tie a cord with 9 beads plus 4 more. Slide one bead every 100 m (your pace count); after 9, slide one of the 4 for each kilometre.</li>' +
        '<li><b>Tree height:</b> walk away until, looking back between your legs, you just see the top. The distance to the tree is about its height.</li></ol>' },
    { id: 'water-find', t: 'Getting water the easy way', k: 'water collect rain dew transpiration bag tarp', grp: 'Water',
      body: '<ol><li><b>Tarp or poncho rain catch:</b> pitch it at an angle into a pot or bag. A 2 m by 2 m tarp catches about 4 litres from 1 mm of rain.</li>' +
        '<li><b>Dew with a cloth:</b> before sunrise, drag a clean cloth or shirt through wet grass and wring it out. Slow but works almost everywhere.</li>' +
        '<li><b>Tree bag:</b> tie a clear plastic bag over a leafy, non-toxic branch in the sun. By afternoon there is clean water in the low corner (often a cup or more on a hot day). Avoid oleander, and any plant you do not know.</li>' +
        '<li>Solar stills dug in the ground cost more sweat than they return: use them only if you have nothing else.</li></ol>' +
        '<div class="warn">Water from rain, dew and tree bags is usually clean; creek and dam water still needs treating (see Survive: water). Household water, tanks and bores: <a class="xapp" href="xapp:2/books.html#water">Food, Water &amp; Health</a>.</div>' },
    { id: 'water-clean', t: 'Cleaner water with less fuel', k: 'boil fuel water filter sun sodis bottle', grp: 'Water',
      body: '<ol><li><b>Settle and pour:</b> let cloudy water stand for an hour, then pour off the top through cloth. Filters and tablets then work far better.</li>' +
        '<li><b>Bring to a rolling boil, then stop:</b> one minute is enough at normal heights (three in high mountains). Longer only wastes fuel.</li>' +
        '<li><b>Sun bottles (SODIS):</b> clear PET bottles of clear water, on a dark or shiny roof in full sun for 6 hours (2 days if cloudy) kill most germs. Not for cloudy water.</li>' +
        '<li><b>Lid on the pot</b> boils water up to a third faster and saves fuel.</li></ol>' },
    { id: 'fire', t: 'Fire that lights first time', k: 'fire light tinder feather stick wet wood vaseline cotton', grp: 'Fire',
      body: '<ol><li><b>Petroleum jelly cotton balls:</b> rub a little into cotton wool and carry them in a film canister or straw. Each one burns for a couple of minutes, even when damp.</li>' +
        '<li><b>Feather sticks:</b> in wet weather, split wood to get the dry inside, then shave curls without cutting them off. A few feather sticks catch from one match.</li>' +
        '<li><b>Build it before you light it:</b> lay tinder, then a big handful of pencil-thin sticks, then thumb-thick, before striking anything.</li>' +
        '<li><b>Corn chips and chip packets</b> burn well as emergency tinder.</li>' +
        '<li><b>Dakota fire hole</b> (two holes joined underground) burns hot with little wood, hides the flame and is easy to put out. Use only where fires are allowed.</li></ol>' +
        '<div class="law">Never light a fire on a total fire ban day, and check local rules. Put fires out with water until cold to the touch.</div>' },
    { id: 'shelter', t: 'Warmer and drier nights', k: 'shelter warm sleep tarp bottle cold ground insulation', grp: 'Camp',
      body: '<ol><li><b>Insulate under you first:</b> the cold ground steals more heat than the air. Pile 15 cm or more of dry leaves, grass or packs under your sleeping spot.</li>' +
        '<li><b>Hot water bottle:</b> fill a sealed metal or tough plastic bottle with hot (not boiling) water, wrap it in a sock and put it in your bag near your thighs or chest.</li>' +
        '<li><b>Reflector:</b> build a wall of logs or rocks behind your fire to throw the heat back at you.</li>' +
        '<li><b>Tarp low and taut:</b> the lower the tarp, the warmer and less windy; pitch the open side away from the wind.</li>' +
        '<li>Eat a fatty snack before bed and keep dry clothes only for sleeping.</li></ol>' },
    { id: 'gear', t: 'Kit that does three jobs', k: 'kit gear multi use bandana duct tape garbage bag', grp: 'Camp',
      body: '<ul><li><b>Heavy-duty garbage bag:</b> rain poncho, pack liner, ground sheet, water catcher and emergency splint padding.</li>' +
        '<li><b>Duct tape around a water bottle:</b> repairs, blister cover, splint wrapping and fire starter (it burns).</li>' +
        '<li><b>Bandana or triangular bandage:</b> sling, sun cover, dust mask, pre-filter for water, signal flag.</li>' +
        '<li><b>Dental floss:</b> strong thread for sewing gear and emergency fishing line.</li>' +
        '<li><b>Head torch on a water bottle:</b> point it into a full bottle for a soft lantern.</li></ul>' },
    { id: 'firstaid', t: 'First aid shortcuts that are safe', k: 'first aid improvise splint sling cold pack blister', grp: 'First aid',
      body: '<ul><li><b>Improvised splint:</b> rolled magazine, tent pole or a stick padded with clothing; tie above and below the injury, not on it.</li>' +
        '<li><b>Snake bandage practice:</b> crepe bandages with printed rectangles show the right stretch; practise at home so you are fast when it matters.</li>' +
        '<li><b>Cold pack without ice:</b> a wet cloth in the breeze cools a sprain; a bag of frozen vegetables works at camp.</li>' +
        '<li><b>Blisters:</b> tape hot spots before they blister; a doughnut of moleskin takes pressure off one that has formed.</li>' +
        '<li><b>Hands-only CPR timing:</b> push to the beat of a fast song (about 100 to 120 a minute).</li></ul>' +
        '<div class="danger">Shortcuts never replace calling 000 and following the Survive book\'s first aid cards (ANZCOR).</div>' },
    { id: 'hunting', t: 'Hunting smarter, not harder', k: 'hunting wind scent glassing still hunt thermal', grp: 'Hunting and fishing',
      body: '<ol><li><b>Wind check powder or a cotton thread</b> on your rifle or cap shows tiny wind shifts your face cannot feel.</li>' +
        '<li><b>Morning thermals rise, evening thermals fall:</b> in the morning, hunt hillsides from above; in the evening, from below, so your scent is carried away from the animals.</li>' +
        '<li><b>Glass more, walk less:</b> 20 minutes behind binoculars on a good vantage usually finds more animals than an hour of walking.</li>' +
        '<li><b>Sit at last light on a game trail</b> leading from bedding to feed: the animals come to you.</li>' +
        '<li><b>Cool meat fast:</b> in hot weather, get the carcass into the shade and open the body cavity straight away; a bag of ice in the cavity speeds it up.</li></ol>' },
    { id: 'fishing', t: 'More fish for less effort', k: 'fishing bait tide berley tip', grp: 'Hunting and fishing',
      body: '<ol><li><b>Fish the change of light and tide:</b> an hour either side of dawn, dusk and the turn of the tide catches more than a whole midday.</li>' +
        '<li><b>Berley:</b> a little crushed bait, bread or pellets in the water brings fish to you; check it is allowed where you fish.</li>' +
        '<li><b>Smaller hook, more bites:</b> most beginners use hooks too big for the fish.</li>' +
        '<li><b>Look for birds working the water</b> and nervous baitfish: bigger fish are under them.</li>' +
        '<li><b>Ice slurry (ice plus seawater)</b> chills fish far faster than ice alone, so they eat better.</li></ol>' },
    { id: 'signal', t: 'Get found faster', k: 'signal rescue mirror smoke plb found', grp: 'Getting found',
      body: '<ol><li><b>Register your PLB</b> with AMSA (free): rescuers then know who you are and who to call.</li>' +
        '<li><b>Mirror or phone screen flash:</b> hold up two fingers in a V towards the aircraft and flash the light between them; it can be seen many kilometres away.</li>' +
        '<li><b>Smoke by day, flame by night:</b> keep green leaves or rubber ready to throw on the fire for thick smoke when you hear an aircraft.</li>' +
        '<li><b>Make it big and odd:</b> straight lines and right angles are rare in nature and catch searchers\' eyes. Spread bright gear in the open.</li>' +
        '<li><b>Phone battery:</b> flight mode with GPS on, low brightness, and send a text rather than calling: texts often get through on one bar of signal.</li></ol>' },
    { id: 'power', t: 'Phone and power tricks', k: 'phone battery power bank charge save', grp: 'Getting found',
      body: '<ul><li>Turn on battery saver at 50%, not 15%.</li><li>Keep the phone warm (inside pocket): cold batteries drop fast but recover when warmed.</li>' +
        '<li>Download maps and this app\'s packs before you go: there is no signal to do it later.</li>' +
        '<li>A car can charge phones while the engine runs; do not drain the starter battery with the engine off.</li></ul>' }
  ]
});
