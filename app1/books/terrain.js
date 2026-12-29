/* Terrain & Fieldcraft (new book, app 1). Our own words. Background reading: US Army land navigation and survival
   field manuals (public domain), Australian state park and SES safety advice. */
Book.add({
  id: 'terrain', title: 'Terrain & Fieldcraft', icon: '🧭', sub: 'Book 3',
  intro: 'How to find your way, read the ground and move through Australian country safely, by day or night, alone or in a group. Practise these skills close to home before you need them far from it.',
  chapters: [
    { id: 'plan', icon: '📝', t: 'Before you go: the trip plan', k: 'plan intentions leave word plb epirb',
      body: '<p>Most rescues that end well start with a good trip plan left with someone at home.</p><ul>' +
        '<li><b>Write it down:</b> where you are going, your route, side trips, who is with you, vehicle and rego, gear (tent colour, PLB), and the time to raise the alarm.</li>' +
        '<li><b>Leave it with a person</b>, not just on social media. Many parks also have trip intention forms or log books at trailheads.</li>' +
        '<li><b>Carry a PLB</b> (personal locator beacon) on 406 MHz, registered with AMSA (free). Mobile coverage is patchy or absent in much of Australia.</li>' +
        '<li><b>Check conditions:</b> Bureau of Meteorology forecast and warnings, fire danger rating and total fire bans, park closures, river heights.</li>' +
        '<li><b>Plan a turnaround time</b> and stick to it, even if the goal is close.</li></ul>' +
        '<div class="tip">Agree on what your contact should do: "If I have not called by 6 pm Sunday, call 000 and ask for police, then read them this plan."</div>' },
    { id: 'map', icon: '🗺️', t: 'Reading a topographic map', k: 'topo map contour grid scale legend',
      body: '<p>A topographic (topo) map shows the shape of the land, not just roads. Learn its parts:</p><ul>' +
        '<li><b>Scale:</b> 1:25 000 means 1 cm on the map is 250 m on the ground. 1:50 000 means 1 cm is 500 m.</li>' +
        '<li><b>Grid lines:</b> Australian maps use the MGA grid (based on GDA2020). Each square is usually 1 km. A six-figure grid reference finds a spot to 100 m: read across (eastings) first, then up (northings). "Along the corridor, then up the stairs."</li>' +
        '<li><b>Contour lines</b> join points of the same height. Close together means steep. Far apart means gentle. The contour interval (often 10 or 20 m) is in the legend.</li>' +
        '<li><b>Shapes:</b> contours forming a V or U pointing uphill show a gully or creek; pointing downhill show a spur (ridge running down). Circles are hilltops. An hourglass shape between two hills is a saddle.</li>' +
        '<li><b>Colours:</b> blue water, green vegetation, brown contours, black or red for roads, tracks and buildings.</li></ul>' +
        '<img class="fig" src="img/fig_contours.svg" alt="Contour lines from the side and from above"><div class="tip">Orient the map: turn it until the features on it line up with what you see. Then left on the map is left on the ground.</div>' },
    { id: 'compass', icon: '🧭', t: 'Using a compass', k: 'compass bearing magnetic declination baseplate',
      body: '<p>A baseplate (orienteering) compass is cheap, light and needs no battery. The phone compass in this app is handy but a real compass is the backup.</p>' +
        '<h3>Take a bearing from the map</h3><ol><li>Put the compass edge along the line from where you are to where you want to go, direction arrow pointing to the goal.</li>' +
        '<li>Turn the dial until its north lines match the map\'s grid north lines.</li><li>Correct for magnetic variation (declination), shown on the map. In most of Australia magnetic north is east of grid north (around 10 to 13 degrees in much of the east). Map to compass: <b>subtract</b> an easterly variation. Compass to map: <b>add</b> it. The exact figure is printed on your map and changes slowly over the years.</li>' +
        '<li>Hold the compass flat in front of you, turn your body until the needle sits in the orienting arrow ("red in the shed"), and walk where the direction arrow points.</li></ol>' +
        '<img class="fig" src="img/fig_compass.svg" alt="Baseplate compass: red in the shed"><h3>Walking a bearing</h3><ul><li>Pick a tree or rock on the line, walk to it, then pick the next one.</li><li>Keep phones, knives and car bodies away from the compass: metal and magnets pull the needle.</li>' +
        '<li><b>Back bearing:</b> add or take 180 degrees to check where you came from.</li><li><b>Aiming off:</b> to find a track junction or a car on a road, aim deliberately to one side, so when you hit the road you know which way to turn.</li></ul>' },
    { id: 'whereami', icon: '📍', t: 'Working out where you are', k: 'lost resection position pace count handrail',
      body: '<ul><li><b>Handrails:</b> follow long features like creeks, fences, ridges or power lines. They are hard to miss.</li>' +
        '<li><b>Catching features:</b> a road or river beyond your target tells you that you have gone too far.</li>' +
        '<li><b>Pace counting:</b> count every second step. Most adults do about 60 to 70 double paces per 100 m on flat ground, fewer uphill or in scrub. Measure yours on a sports oval.</li>' +
        '<li><b>Resection:</b> take compass bearings to two or three features you can see and can find on the map. Draw the back bearings on the map: you are where the lines cross.</li>' +
        '<li><b>GPS:</b> this app\'s offline map shows your position and coordinates. Note them down with the time so you can still work from paper if the battery dies.</li></ul>' +
        '<div class="warn"><b>If you are lost:</b> STOP. Sit, Think, Observe, Plan. Do not walk faster or downhill into gullies by instinct. If you cannot fix your position, stay put, make yourself seen, and set off your PLB if you are in danger.</div>' },
    { id: 'ground', icon: '⛰️', t: 'Reading the ground', k: 'terrain spur gully ridge slope ground',
      body: '<p>Good fieldcraft is seeing the land the way water and animals use it.</p><ul>' +
        '<li><b>Ridges and spurs</b> are usually drier, more open and easier walking, with better views and phone signal. They are exposed to wind, lightning and fire.</li>' +
        '<li><b>Gullies</b> hold water, thick scrub, leeches and cold air at night. They flood fast in storms. They also funnel fire upslope.</li>' +
        '<li><b>Slope reading:</b> green, lush strips on a dry hill often mark a soak or spring. Lines of taller trees on plains often mark a creek bed.</li>' +
        '<li><b>Dead ground</b> is ground you cannot see from where you stand, such as the far side of a rise. Hunters and searchers use it to move unseen, and lost people often end up in it.</li>' +
        '<li><b>Hazards to spot early:</b> cliff edges hidden by scrub, mine shafts in old goldfields, soft ground on salt lakes, widow-maker branches above camp, and creek beds as camp sites (flash floods).</li></ul>' },
    { id: 'rivers', icon: '🌊', t: 'River and creek crossings', k: 'river crossing flood ford water creek',
      body: '<div class="danger"><b>If it\'s flooded, forget it.</b> Most flood deaths in Australia happen when people drive or walk into flood water. 15 cm of fast water can knock you over and float a small car, 30 cm a mid-sized car, and 45 cm a large four-wheel drive.</div>' +
        '<h3>Decide</h3><ul><li>Can you wait? Rain-fed creeks often drop within hours or a day.</li><li>Look for the widest, shallowest, slowest spot with a safe run-out (no logs, rapids or falls downstream).</li>' +
        '<li>Watch for floating debris, a brown churning surface and a rising waterline: all mean stay out.</li></ul>' +
        '<h3>If you must walk across</h3><img class="fig" src="img/fig_river.svg" alt="Group river crossing facing upstream"><ul><li>Undo the pack hip belt and chest strap so you can drop it.</li><li>Keep boots on for grip. Face upstream and shuffle sideways, feeling with your feet.</li>' +
        '<li>Use a strong stick as a third leg, or cross in a group: link arms, strongest person upstream.</li><li>Never tie yourself to a rope in moving water: it can hold you under.</li></ul>' +
        '<h3>Vehicles</h3><ul><li>Never drive, ride or walk through floodwater, or over a flooded causeway or bridge. At a normal, slow creek, check the depth and bottom first and know your vehicle\'s wading depth.</li></ul>' },
    { id: 'scrub', icon: '🌿', t: 'Moving through scrub, desert and mountains', k: 'scrub desert mountains heat cold walking pace',
      body: '<h3>Thick scrub and rainforest</h3><ul><li>Slow down: 1 km an hour is normal in thick bush. Plan for it.</li><li>Follow animal pads and ridgelines. Long sleeves and gaiters help with lawyer vine, prickles and snakes.</li>' +
        '<li>Check for ticks and leeches at every stop.</li></ul>' +
        '<h3>Desert and dry country</h3><ul><li>Travel early and late, rest in shade in the heat of the day.</li><li>Carry more water than you think: in heat, 1 litre per hour of walking is common. Know where the next sure water is.</li>' +
        '<li><b>Stay with your vehicle</b> if it breaks down. It is far easier to see from the air than a person.</li><li>Sand, stone (gibber) and salt lake crusts change walking speed a lot. Salt lakes can be soft under a hard crust.</li></ul>' +
        '<h3>Mountains and alpine areas</h3><ul><li>Weather changes fast: snow can fall in summer in the Alps and Tasmania. Carry warm and waterproof layers every time.</li>' +
        '<li>Fog and whiteout: stop, use compass bearings, or wait. Stay off cornices and steep snow without training.</li><li>Going down is when most slips happen. Shorten your stride.</li></ul>' },
    { id: 'night', icon: '🌙', t: 'Moving at night', k: 'night dark torch stars navigation moon',
      body: '<ul><li><b>Avoid it if you can.</b> Night travel is slow and falls are common. Usually it is better to make camp and move at first light.</li>' +
        '<li>Good reasons to move at night: escaping heat in the desert, or moving away from an immediate danger.</li>' +
        '<li>Let your eyes adjust (about 20 to 30 minutes). Use a red light to read the map so you keep your night vision.</li>' +
        '<li>Look slightly to the side of an object: you see it better at night than by looking straight at it.</li>' +
        '<li><img class="fig" src="img/fig_cross.svg" alt="Finding south from the Southern Cross"></li><li><b>Southern Cross:</b> extend the long axis of the cross about 4.5 times its length; drop straight down from that point to the horizon for south. The two Pointer stars help you find the right cross.</li>' +
        '<li>Walk shorter legs between known points and count paces carefully.</li></ul>' },
    { id: 'hidden', icon: '🫥', t: 'Camouflage and staying hidden', k: 'camouflage hide shape shine shadow silhouette movement',
      body: '<p>For hunters, wildlife watchers and photographers. Animals (and people) notice things for a few simple reasons:</p><ul>' +
        '<li><b>Shape:</b> a human outline is easy to pick. Break it up with natural cover behind and around you.</li><li><b>Shine:</b> glasses, watches, phone screens and rifle scopes flash in the sun.</li>' +
        '<li><b>Shadow:</b> stay in shade; your own shadow can give you away on open ground.</li><li><b>Silhouette:</b> never stand on the skyline. Move just below the crest of a ridge.</li>' +
        '<li><b>Movement:</b> the biggest giveaway. Move slowly, stop often, freeze when an animal looks up.</li><li><b>Sound and scent:</b> walk into the wind so your scent goes away from game. Quiet clothing helps.</li></ul>' +
        '<div class="law"><b>Law:</b> when hunting in Australia, high-visibility blaze orange clothing is required or strongly advised in some states and on some public land. Check your state\'s rules in the Hunting book. Being seen by other hunters keeps you alive.</div>' },
    { id: 'group', icon: '👥', t: 'Moving as a group', k: 'group walking party leader tail',
      body: '<ul><li>Choose a leader (navigation, pace) and a "tail" who always stays at the back. No one walks behind the tail.</li>' +
        '<li>Go at the speed of the slowest person. Put them near the front.</li><li>Stop at every junction and wait until everyone is together.</li>' +
        '<li>Count heads at every stop. Agree on a whistle signal: <b>three blasts means help</b>.</li><li>If someone is hurt, keep at least one person with them. Send two people for help if you can, with a written note of the position (coordinates from this app) and the injury.</li>' +
        '<li>Split a big group into smaller ones, each with a map, first aid kit and communication.</li></ul>' },
    { id: 'tracking', icon: '👣', t: 'Tracking and search basics', k: 'tracking search rescue sign footprint lost person',
      body: '<p>Search and rescue is a job for police and SES volunteers. If someone is missing, <b>call 000 first</b>. These basics help you give useful information and search close by safely.</p><ul>' +
        '<li><b>Sign:</b> anything that shows someone passed: prints, bent or broken grass, turned stones, scuffed bark, dropped wrappers.</li>' +
        '<li><b>Read prints with the light low</b> (early or late in the day) and the sign between you and the sun.</li><li>Mark the last known point and do not trample it. Photograph a clear print of the missing person\'s shoe if you can find one.</li>' +
        '<li><b>Lost person behaviour:</b> children often hide or keep walking; walkers often follow drainage downhill or stick to tracks; people with dementia may walk in a straight line until stopped.</li>' +
        '<li><b>Hasty search:</b> check tracks, huts, creeks and lookouts near the last known point. Call out, then stop and listen.</li><li>Searchers stay in pairs and report back at agreed times. Never become a second missing person.</li></ul>' },
    { id: 'appmap', icon: '📱', t: 'Using this app\'s map and GPS', k: 'gps app map follow me go here coordinates battery offline',
      body: '<p>The <a href="hunt.html#/map">offline map</a> works with no signal: phones get GPS from satellites, not the mobile network.</p><ul>' +
        '<li><b>Follow me:</b> keeps you in the middle of the map and shows which way the phone points. It uses more battery: turn it off when you do not need it.</li>' +
        '<li><b>Go here:</b> tap a spot on the map (or pick your car, a hut or water from the Go list) for a big arrow, distance, bearing and walking time. It points in a straight line, so check the map for cliffs and rivers in the way.</li>' +
        '<li><b>Mark your car and camp</b> before you walk away from them.</li>' +
        '<li><b>Coordinates for rescuers:</b> read your position out to 000 exactly as shown, including the minus sign (south latitudes are negative in decimal).</li>' +
        '<li><b>Battery:</b> flight mode with GPS still on, screen brightness down, and a power bank. Cold kills batteries: keep the phone in an inside pocket.</li>' +
        '<li>Always carry a paper map and compass as backup. Phones break, get wet and go flat.</li></ul>' },
    { id: 'camp', icon: '🏕️', t: 'Choosing a safe camp site', k: 'camp campsite tent shelter widow maker flood',
      body: '<ul><li><b>Look up:</b> no dead trees or big dead branches above you. River red gums and other eucalypts drop limbs without warning, even on calm days.</li>' +
        '<li><b>Look down:</b> not in a creek bed, gully or on a river flat that floods. Camp on higher ground, away from ant nests.</li>' +
        '<li><b>Wind and weather:</b> use a low rise, scrub or rocks as a windbreak. Pitch the tent door away from the wind.</li>' +
        '<li><b>Water:</b> near enough to collect, but at least 50 m from creeks, to protect the water and keep you out of flood paths.</li>' +
        '<li><b>Fire:</b> only where fires are allowed and not on total fire ban days. Clear 3 m around the fire, keep water handy, and drown it cold before you leave or sleep.</li>' +
        '<li><b>Crocodile country:</b> camp at least 50 m from the water and well above the bank. Never camp on a path animals use to reach the water.</li>' +
        '<li>Leave no trace: take rubbish out, bury toilet waste 15 cm deep and 100 m from water and camps.</li></ul>' },
    { id: 'weather', icon: '⛈️', t: 'Reading the weather in the field', k: 'weather clouds storm wind barometer',
      body: '<ul><li><b>Building tall clouds</b> (cumulus towering into anvils) on a hot afternoon mean thunderstorms: get off ridges and out of creek beds.</li>' +
        '<li><b>Falling air pressure</b> (this app\'s barometer tool, if your phone has a sensor) often means weather is getting worse.</li>' +
        '<li>A cool change in southern Australia often arrives with a sudden wind shift to the south-west: in fire weather this turns a fire\'s flank into a wide new front.</li>' +
        '<li>Lightning: count seconds from flash to thunder and divide by 3 for the distance in km. Under 10 km (30 seconds) you are in range.</li>' +
        '<li>Check BOM warnings before you go and whenever you get signal.</li></ul>' }
  ]
});
