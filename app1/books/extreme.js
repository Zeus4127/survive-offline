/* Outdoors & Extreme (new book, app 1). Our own words. These are safety overviews, not lessons:
   every adventure sport here needs proper training from a qualified instructor or club. */
Book.add({
  id: 'extreme', title: 'Outdoors & Extreme', icon: '🧗', sub: 'Book 4',
  intro: 'Safety basics for adventure in Australia: what to know, what to carry, who to learn from, and the rules. This book does not teach you the sport. Learn with a qualified instructor or a recognised club before you try any of it.',
  chapters: [
    { id: 'hiking', icon: '🥾', t: 'Bushwalking and hiking', k: 'hiking bushwalking walking trek overnight',
      body: '<ul><li><b>Grade your walk:</b> Australian parks use a 1 to 5 track grade. Grade 4 and 5 need fitness, navigation and experience.</li>' +
        '<li><b>Ten things to carry:</b> map and compass, water, food plus spare, warm and waterproof layers, first aid kit with two snake bandages, torch, sun protection, PLB, fire starter, emergency blanket.</li>' +
        '<li><b>Water:</b> 3 to 5 litres a day in warm weather, more in heat. Treat creek water (boil, filter or tablets).</li>' +
        '<li><b>Heat:</b> do not walk on extreme heat days. Total fire ban days often close parks.</li>' +
        '<li><b>Snakes:</b> stay calm, step back and let them go. For any bite: pressure immobilisation bandage, keep still, call 000 (see the Survive book).</li>' +
        '<li><b>Overnight:</b> camp away from creek beds and dead trees, and use a stove instead of a fire where fires are banned.</li></ul>' +
        '<div class="law"><b>Rules:</b> some parks need camping permits or bookings (for example many national park walks in NSW, Victoria, Tasmania and Queensland). Check the state park service before you go.</div>' },
    { id: 'climbing', icon: '🧗', t: 'Rock climbing', k: 'climbing rock rope belay harness bouldering',
      body: '<ul><li>Start in a climbing gym or with a qualified guide. Learn knots, belaying and anchors from people, not from an app.</li>' +
        '<li><b>Partner checks every time:</b> harness buckled, knot tied and finished, belay device loaded the right way, rope end knotted, helmet on.</li>' +
        '<li>Wear a helmet outdoors: falling rock and dropped gear hurt belayers too.</li><li>Inspect fixed bolts and anchors; old ones in coastal areas can corrode badly.</li>' +
        '<li>Bouldering: use crash pads and spotters, and land with bent knees.</li></ul>' +
        '<div class="law"><b>Access:</b> some crags are closed for cultural heritage or nesting birds. Respect closures and Traditional Owner wishes. Check the local climbing club or park office.</div>' },
    { id: 'abseil', icon: '🪢', t: 'Abseiling and canyoning', k: 'abseil abseiling rappel canyon canyoning rope',
      body: '<ul><li>Abseiling accidents usually come from simple errors: rope too short, rope end not knotted, device set up wrong, or anchor failure. Train with a qualified instructor.</li>' +
        '<li>Always use a backup (friction hitch or a bottom belay) and knot the rope ends.</li>' +
        '<li><b>Canyons:</b> check the weather for the whole catchment. A storm many kilometres away can flash-flood a canyon. Know your escape routes before you commit.</li>' +
        '<li>Cold water in canyons causes hypothermia even in summer: wear a wetsuit where advised.</li><li>Do not jump into water you have not checked for depth and hidden logs.</li></ul>' },
    { id: 'caving', icon: '🔦', t: 'Caving', k: 'caving cave speleology torch underground',
      body: '<ul><li>Join a speleological club or go with a licensed guide. Many caves are locked and need permits.</li>' +
        '<li><b>Three light sources</b> each, plus spare batteries. Helmet with a head torch.</li><li>Leave a trip plan with your expected exit time.</li>' +
        '<li>Never enter old mine shafts or adits: bad air, collapse and hidden drops kill people every year.</li>' +
        '<li>Caves can flood fast after rain. Bats and cave life are easily harmed: do not touch formations and keep away from bat roosts in breeding season.</li></ul>' },
    { id: 'paragliding', icon: '🪂', t: 'Paragliding and hang gliding', k: 'paragliding hang gliding free flight glider',
      body: '<ul><li>Learn only through a school registered with the Sports Aviation Federation of Australia (SAFA), which runs free flight in Australia.</li>' +
        '<li>You need training, a pilot rating and SAFA membership (with its insurance) to fly. Sites have their own rules and ratings.</li>' +
        '<li><b>Weather is everything:</b> strong wind, gusts, thermals in the middle of hot days and nearby storms (even 30 km away) cause most incidents.</li>' +
        '<li>Check your gear before every flight. Carry a reserve parachute and know how to throw it. Wear a helmet and carry a PLB or radio.</li>' +
        '<li>Hang gliders follow the same basics with more weight and speed: pre-flight hang check every launch.</li></ul>' },
    { id: 'skydiving', icon: '🌤️', t: 'Skydiving', k: 'skydiving parachute tandem freefall',
      body: '<ul><li>Start with a tandem jump or a training course at a drop zone run under the Australian Parachute Federation (APF).</li>' +
        '<li>Solo skydivers need APF membership and certificates, and must keep their gear in date: reserves are repacked on a set cycle.</li>' +
        '<li>Listen to the drop zone briefing: landing pattern, wind limits and hazards.</li>' +
        '<li>Do not jump with a cold, after diving (wait at least 24 hours after scuba), or after alcohol.</li></ul>' },
    { id: 'water', icon: '🌊', t: 'Water sports and rock fishing', k: 'rip current rock fishing kayak swim surf',
      body: '<ul><li>Swim between the red and yellow flags at patrolled beaches.</li><li><img class="fig" src="img/fig_rip.svg" alt="Rip current: swim parallel to the beach"></li><li><b>Rips:</b> if caught, stay calm, float, raise an arm for help. Swim parallel to the beach or follow the rip\'s circulation back to the sand.</li>' +
        '<li><b>Rock fishing</b> is one of Australia\'s most dangerous activities. Wear a lifejacket (compulsory at some NSW spots), never turn your back on the sea, and watch for at least 15 minutes before going out.</li>' +
        '<li>Kayaks and boats: lifejackets, a means to call for help (VHF or PLB) and a float plan. Boat licence rules differ by state (see the Hunting & Fishing book).</li></ul>' },
    { id: 'heat-cold', icon: '🌡️', t: 'Heat, cold and altitude', k: 'heat stroke hypothermia cold altitude',
      body: '<ul><li><b>Heat illness:</b> rest in shade, cool with water and fanning, give sips of water if alert. Confusion or collapse is heat stroke: call 000 and cool them fast. For over 5 years, cold water immersion from the neck down for 15 minutes is best; for children 5 and under, use a lukewarm bath with frequent sponging and continuous fanning — do not immerse in cold water. Do not give paracetamol, aspirin or ibuprofen.</li>' +
        '<li><b>Hypothermia:</b> shivering, clumsy hands and poor judgement. Get out of wind and wet, add dry layers and an emergency blanket, share body warmth, give warm sweet drinks if alert.</li>' +
        '<li>Wet plus wind is the killer, even at 10 degrees.</li><li>Altitude sickness is rare in Australia but common on overseas trips above 2500 m: go up slowly and come down if symptoms get worse.</li></ul>' +
        '<div class="tip">First aid steps follow ANZCOR guidelines. See the Survive book\'s emergency cards for the full steps.</div>' },
    { id: '4wd', icon: '🚙', t: '4WD and remote touring', k: '4wd four wheel drive outback remote touring recovery tyre sand',
      body: '<ul><li><b>Prepare:</b> service the vehicle, carry two spare tyres for remote tracks, a tyre repair kit, compressor, recovery gear (snatch strap, rated shackles, shovel, traction boards) and a first aid kit.</li>' +
        '<li><b>Water and fuel:</b> at least 7 litres of water per person per day in the outback (10 in extreme heat), plus 20 litres for emergencies, and fuel range with a safety margin. Fuel stops can be 500 km apart.</li>' +
        '<li><b>Tyre pressures:</b> lower them for sand (often to about 16 to 20 psi) and corrugations, and pump back up for bitumen. Drive slower on low pressures.</li>' +
        '<li><b>Recovery safety:</b> only use rated recovery points, never a tow ball. Keep everyone well clear of a snatch strap, and use a dampener over it.</li>' +
        '<li><b>Water crossings:</b> never drive, ride or walk through floodwater. At a normal, slow creek, check the depth and bottom first, but never on foot in crocodile country (see Terrain: river crossings).</li>' +
        '<li><b>Keys:</b> carry a spare key on a different person or hidden on your body, not in the car. Locked out of your own vehicle in the bush: call your roadside service or police; satellite messengers can reach them with no signal.</li><li><b>Breakdown:</b> stay with the vehicle. Use the PLB if you are in danger, rig shade, and ration sweat, not water.</li>' +
        '<li><b>Communication:</b> UHF CB radio (channel 40 for highways, 5 and 35 for emergencies in many areas), a satellite messenger or phone, and a PLB.</li></ul>' +
        '<div class="law"><b>Permits:</b> many desert tracks and Aboriginal lands need a permit, and some parks need a pass. Tracks close in the wet season. Check the state road and park sites.</div>' },
    { id: 'snow', icon: '🏔️', t: 'Snow and alpine trips', k: 'snow alpine ski skiing cross country snowshoe avalanche blizzard',
      body: '<ul><li>Australian alpine weather can go from sunny to blizzard in an hour. Carry warm layers, a waterproof shell, gloves, beanie, goggles and a map and compass every time.</li>' +
        '<li><b>Snow tours and camping:</b> learn with a club or guide; know how to build a snow shelter and use a stove in the cold.</li>' +
        '<li><b>Avalanche:</b> uncommon in Australia but possible on steep slopes after heavy snow or wind loading. Overseas, take an avalanche course and carry beacon, probe and shovel.</li>' +
        '<li><b>Driving to the snow:</b> carry wheel chains where required (often compulsory in the NSW and Victorian alpine areas in season) and know how to fit them before you need to.</li>' +
        '<li><b>Sunburn and snow blindness:</b> UV is strong on snow. Use sunscreen and good sunglasses or goggles.</li></ul>' },
    { id: 'mtb', icon: '🚵', t: 'Mountain biking and trail running', k: 'mountain bike mtb trail running ride',
      body: '<ul><li>Ride trails graded for your skill (green, blue, black, double black). Walk anything you are unsure of.</li>' +
        '<li>Helmet always (compulsory on bikes in Australia), gloves, and eye protection. Carry a pump, tube, multi-tool and water.</li>' +
        '<li>Ride or run with someone, or tell someone your route. Remote crashes are serious: carry a PLB or phone with a charged battery.</li>' +
        '<li>Heat and dehydration catch out trail runners. Start early and carry more water than you think.</li>' +
        '<li>Share trails: give way to walkers and horses, ride only where bikes are allowed.</li></ul>' },
    { id: 'diving', icon: '🤿', t: 'Snorkelling and scuba diving', k: 'scuba diving snorkel dive reef decompression',
      body: '<ul><li><b>Scuba:</b> get a recognised certification (open water course) and dive within your training and with a buddy.</li>' +
        '<li>Most diving deaths in Australia are linked to heart problems or medical conditions, often in older snorkellers and divers. Get a dive medical if you have any health concerns.</li>' +
        '<li>Snorkel with a buddy, wear a bright vest, and only where conditions suit your swimming.</li>' +
        '<li><b>Do not fly</b> for at least 12 to 24 hours after diving (longer after many dives), and do not skydive for 24 hours after scuba.</li>' +
        '<li>Decompression illness (joint pain, numbness, breathing trouble after a dive): give oxygen if trained, call 000. The Diver Emergency Service (DES) gives 24-hour advice on 1800 088 200.</li>' +
        '<li>Watch for currents, boats, stingers in the north, and dangerous sea life (see Fishing: dangerous sea life).</li></ul>' },
    { id: 'rescue', icon: '🚁', t: 'When things go wrong', k: 'rescue emergency plb helicopter signal',
      body: '<ul><li>Call <b>000</b> (or 112 from a mobile). Emergency+ style apps and this app give your coordinates to read out.</li>' +
        '<li><b>No signal:</b> set off your PLB, stay where you are and make yourself big and bright. Three of anything (fires, whistle blasts, flashes) means distress.</li>' +
        '<li>Helicopter landing: clear loose gear, stay well back, approach only when signalled, from the front and in view of the pilot.</li>' +
        '<li>Keep warm, dry and together. Most people found alive are found because they stayed put and were easy to see.</li></ul>' }
  ]
});
