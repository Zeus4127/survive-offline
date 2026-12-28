/* nz.js: New Zealand guide. Checked against the pages named in each src on 26 Dec 2026, then again by a second checker the same day.
   Rule: nothing goes in without an official New Zealand source. Left out for that reason: land snakes, wetting a dust mask (official pages disagree), whether an Australian beacon can go on the New Zealand register. */
Book.add({
  id: 'nz', title: 'New Zealand: start here', icon: 'compass', color: '#0E6E8A', sub: 'Earthquake, tsunami, rivers, who to call',
  intro: 'What is different in New Zealand, from New Zealand sources. First aid is the same in both countries: the ANZCOR guidelines in these books cover Australia and New Zealand.',
  chapters: [
    { id: 'numbers', icon: 'phone', t: 'Who to call in New Zealand', k: 'emergency number 111 105 poisons healthline 1737 police fire ambulance civil defence nz',
      q: 'Call 111 for police, fire or ambulance. Not sure if it is a real emergency? Call 111 and ask.',
      body: '<table><tr><th>For</th><th>Call</th></tr>' +
        '<tr><td>Police, fire, ambulance: someone hurt or in danger</td><td><b><a href="tel:111">111</a></b></td></tr>' +
        '<tr><td>Police, not an emergency</td><td><b><a href="tel:105">105</a></b></td></tr>' +
        '<tr><td>Poisons, bites and stings: National Poisons Centre, 24 hours</td><td><b><a href="tel:0800764766">0800 764 766</a></b> (0800 POISON)</td></tr>' +
        '<tr><td>Health advice: Healthline, 24 hours</td><td><b><a href="tel:0800611116">0800 611 116</a></b></td></tr>' +
        '<tr><td>Need to talk to someone, 24 hours</td><td>Call or text <b><a href="tel:1737">1737</a></b>, free</td></tr>' +
        '<tr><td>Family violence help, 24 hours</td><td><b><a href="tel:0800456450">0800 456 450</a></b></td></tr></table>' +
        '<h3>When you call 111</h3><ul><li>Say which service you need: police, fire or ambulance.</li><li>Say where you are. A mobile sends its likely location by itself, but say it anyway.</li></ul>' +
        '<h3>Trouble hearing or speaking?</h3><p>Register for <b>111 TXT</b> with New Zealand Police before you need it. You can\'t text 111 without registering first.</p>',
      src: 'New Zealand Police (111, 105 and 111 TXT pages); National Poisons Centre; Mental Health Foundation national helplines; Are You OK' },

    { id: 'quake', icon: 'alert', t: 'Earthquake', k: 'earthquake shaking drop cover hold aftershock quake nz tsunami',
      q: 'Drop, cover and hold until the shaking stops. Near the coast, if it was long or strong, get gone: go straight to high ground.',
      body: '<h3>While it shakes</h3><ol><li><b>Drop</b> to your hands and knees.</li><li><b>Cover</b> your head and neck. Get under a strong table if one is a few steps away.</li><li><b>Hold</b> on to it until the shaking stops.</li></ol>' +
        '<ul><li>No table? Get beside an inside wall, away from windows and tall furniture, and cover your head and neck with your arms.</li><li>Can\'t get down? Brace yourself and protect your head and neck.</li><li>In a wheelchair or with a walker: lock the wheels, bend over, cover your head and neck, and hold on.</li><li>In bed? Stay there. Pull the blankets over you and protect your head and neck with your pillow.</li><li>Driving? Pull over, stop, and stay in the car with your seatbelt on until the shaking stops.</li></ul>' +
        '<div class="danger"><b>Don\'t run outside.</b> Falling bricks and glass can hit you. Don\'t stand in a doorway: it is no stronger than the rest of the house, and the door can swing into you.</div>' +
        '<h3>When it stops</h3><ol><li><b>Near the coast:</b> if it lasted longer than a minute, or was hard to stand up in, leave now. See <a href="books.html#nz/tsunami">Tsunami</a>.</li><li>Expect aftershocks. Drop, cover and hold each time.</li><li>Check yourself and others for injuries. Call 111 if anyone is badly hurt.</li></ol>' +
        '<h3>Before</h3><ul><li>Pick safe places in each room, no more than a few steps away.</li><li>Practise at least twice a year.</li><li>Fix tall and heavy furniture and the hot water cylinder to the wall.</li></ul>',
      src: 'Get Ready (National Emergency Management Agency), Earthquakes; Wellington Region Emergency Management Office (WREMO), Earthquakes' },

    { id: 'tsunami', icon: 'wave', t: 'Tsunami: long or strong, get gone', k: 'tsunami wave coast evacuate high ground long strong get gone nz beach',
      q: 'Near the coast and the quake lasted over a minute, or was hard to stand up in? Go to high ground or inland now. Don\'t wait for a warning.',
      body: '<ol><li>Drop, cover and hold until the shaking stops.</li><li><b>Leave at once if the shaking was EITHER longer than a minute OR so strong it was hard to stand up.</b></li><li>Leave at once too if there is an official warning, the sea suddenly rises or falls, or you hear loud, strange noises from the sea.</li><li>Go on foot or by bike if you can. Roads may be blocked or jammed.</li><li>Go uphill, or as far inland as you can, out of every tsunami zone. Can\'t get out? WREMO says the fifth floor or higher of a building.</li><li>Stay there until Civil Defence gives the all clear. Keep away from beaches, estuaries, rivers and streams for at least 24 hours after any tsunami or warning.</li></ol>' +
        '<div class="danger"><b>The earthquake may be the only warning.</b> Don\'t wait for a siren, a phone alert or the news.</div>' +
        '<h3>Before</h3><ul><li>Look up whether your home, work, school or bach is in a tsunami zone. Your regional Civil Defence group has the maps.</li><li>Walk your route and time it.</li><li>Keep a grab bag, warm clothes and good shoes by the door.</li></ul>',
      src: 'WREMO, Tsunami; Get Ready (National Emergency Management Agency), Tsunami' },

    { id: 'volcano', icon: 'mountain', t: 'Volcano and ash', k: 'volcano eruption ash ashfall lahar alert level mask p2 n95 ruapehu tongariro taranaki nz',
      q: 'Stay inside while ash is falling and shut the house up. If you must go out, wear a P2 or N95 mask and goggles.',
      body: '<h3>Ash is falling</h3><ul><li>Stay indoors. Close windows and doors. Turn off heat pumps and air conditioning so they don\'t pull ash inside.</li><li>Use one door to go in and out.</li><li>If you must go out: a well-fitted P2 or N95 mask, goggles, and clothes that cover your skin. Wear glasses, not contact lenses. No mask? A cloth is better than nothing.</li><li>Don\'t drive while there is ash on the road.</li><li>Ash can make asthma and bronchitis worse.</li></ul>' +
        '<h3>Near an active volcano</h3><ul><li>Spend as little time as you can near the summit and in valleys.</li><li>Get out of valleys and low ground: mudflows (lahars) and lava follow them.</li><li>Move as far from the volcano as you can, and follow evacuation orders.</li></ul>' +
        '<h3>Alert levels</h3><table><tr><th>Level</th><th>Means</th></tr><tr><td>0</td><td>No unrest</td></tr><tr><td>1</td><td>Minor unrest</td></tr><tr><td>2</td><td>Moderate to heightened unrest</td></tr><tr><td>3</td><td>Minor eruption</td></tr><tr><td>4</td><td>Moderate eruption</td></tr><tr><td>5</td><td>Major eruption</td></tr></table>' +
        '<div class="warn"><b>An eruption can happen at any level,</b> and levels can skip. Check geonet.org.nz before you walk near a volcano.</div>',
      src: 'National Emergency Management Agency, During volcanic activity; Health New Zealand, Volcanic ash; GeoNet, Volcanic Alert Levels' },

    { id: 'flood', icon: 'wave', t: 'Floods and landslides', k: 'flood landslide slip rising water evacuate nz cyclone storm cracks',
      q: 'Go to higher ground early. Don\'t walk, play, swim or drive in floodwater. If the ground is moving, get out at once.',
      body: '<h3>Flood</h3><ul><li><b>Water rising? Don\'t wait for a warning.</b> Go to higher ground.</li><li>Never walk, swim, play or drive in floodwater. 15 cm can sweep you off your feet. Half a metre carries away most vehicles.</li><li>Car stalls in water? Leave it at once and climb to higher ground.</li><li>Treat floodwater as dirty: sewage, farm run-off and chemicals. Wash your hands, and anything it touched.</li><li>Go home only when Civil Defence or emergency services say it is safe.</li></ul>' +
        '<h3>Landslide: warning signs</h3><ul><li>Doors and windows that start to stick.</li><li>New cracks or bulges in the ground, road or path. Small slips at the bottom of a slope.</li><li>Trees or fences starting to lean. Decks and steps pulling away from the house.</li><li>Water coming out of a slope where there was none.</li><li>A stream that suddenly rises, drops, or turns muddy.</li></ul>' +
        '<div class="danger"><b>See any of these? Get everyone out of the path now.</b> Warn the neighbours. Call 111 if lives are in danger. Stay away until you are told it is safe, because it can slip again.</div>',
      src: 'Get Ready, Floods and Landslides; National Emergency Management Agency, Landslide' },

    { id: 'rivers', icon: 'drop', t: 'Crossing rivers', k: 'river crossing tramping stream swollen mutual support pack nz',
      q: 'If in doubt, stay out. Don\'t cross if it is faster than walking pace, over the thighs of your shortest person, or cloudy.',
      body: '<div class="danger"><b>Rivers rise fast.</b> Rain upstream, or melting snow, can make a small stream deadly within minutes. Unsafe? Put up your shelter and wait for it to drop, or go another way.</div>' +
        '<h3>Don\'t cross if</h3><ul><li>The current is faster than walking pace. Test it: throw in a stick and walk beside it.</li><li>It would be higher than the thighs of the shortest person.</li><li>The water is cloudy, or carrying branches.</li><li>There are rapids, trees or steep banks where you would get out.</li></ul>' +
        '<h3>Get ready</h3><ul><li>Look from high up. Pick an even, shingle bottom with an easy way out on the far side.</li><li>Boots on. Baggy rain gear off.</li><li>Undo the chest strap. Keep the waist belt done up: a pack with a sealed liner helps you float.</li><li>Clip your beacon to your clothes, not your pack.</li></ul>' +
        '<h3>Cross together</h3><ol><li>Strongest person upstream, the next most experienced beside them, another strong person at the downstream end.</li><li>Stand in a tight line side by side. Put your arms between the next person\'s back and pack and grip their hip belt.</li><li>Stay side-on to the current. Feet wide, small shuffling steps.</li><li>Move diagonally downstream. Agree on a signal to turn back.</li></ol>' +
        '<h3>If you fall in</h3><ul><li>Lean back on your pack, face downstream, feet out in front of you.</li><li>Go with the current. Use your arms and legs to steer to a safe way out.</li><li>Pack caught on something? Undo the waist belt, raise your arms and wriggle out of the straps.</li></ul>' +
        '<p>This is a skill. Practise on land first. Haven\'t been trained? Stick to tracks with bridges.</p>',
      src: 'New Zealand Mountain Safety Council, River Safety' },

    { id: 'cold', icon: 'tent', t: 'Cold, wet and windy: hypothermia', k: 'hypothermia cold shivering tramping exposure shelter wet wind nz mountains',
      q: 'Stop, get out of the wind, and insulate them from the ground. Confused, slurring or clumsy? It is serious: call 111 or set off your beacon.',
      body: '<h3>Signs</h3><ul><li>Shivering means they are heading for it. Act now.</li><li>Clumsy, confused, slurred speech, acting strangely.</li><li>They will often say they are fine.</li></ul>' +
        '<h3>Awake and able to swallow</h3><ol><li>Stop. Shelter from wind and rain: tent fly, tarp or bivvy bag.</li><li>Dry clothes and a sleeping bag. Put something under them.</li><li>Food and a drink. Carbohydrates help the body make heat.</li><li>Warm water bottles under the armpits, at the neck and on the chest.</li></ol>' +
        '<h3>Drowsy or unconscious</h3><ol><li>Get help at once: 111 or a beacon.</li><li><b>Not responding and not breathing normally? Start CPR.</b> Breathing but not responding: roll them gently onto their side with the airway open.</li><li>Awake but drowsy: keep them lying flat. Don\'t let them walk.</li><li>No food or drink.</li><li>Shelter and insulate them, as above.</li></ol>' +
        '<h3>Before you go</h3><ul><li>Wool or synthetic layers, not cotton. Put rain gear on before you are wet or cold.</li><li>Carry an emergency shelter, warm waterproof clothes and extra food on every trip, even a summer day walk.</li><li>Tell someone your plan and when to raise the alarm.</li></ul>',
      src: 'New Zealand Mountain Safety Council, Outdoor First Aid; ANZCOR Guideline 9.3.3' },

    { id: 'beacon', icon: 'pin', t: 'Beacons and calling for help', k: 'plb beacon epirb rescue coordination centre satellite inreach register 406 radio vhf uhf nz',
      q: 'Carry a registered 406 MHz beacon. If a life is in danger and you can\'t call 111, set it off and leave it on.',
      body: '<ul><li><b>Register it.</b> It is free and the law, at beacons.org.nz. Bringing one from Australia? Ask the Rescue Coordination Centre about it before you travel.</li><li>Only 406 MHz beacons are heard by satellites. Old 121.5 and 243 MHz ones are not.</li><li>Set it off? <b>Leave it on</b> until the rescue centre or rescuers tell you to turn it off. Stay in one place if you can.</li><li><b>Set it off by accident?</b> Call the Rescue Coordination Centre straight away: <b><a href="tel:0508472269">0508 472 269</a></b>. There is no charge or penalty for an accident.</li></ul>' +
        '<h3>Phones</h3><ul><li>Some New Zealand phones and plans can text by satellite with a clear view of the sky. Normal calls don\'t work that way, and texts can take minutes.</li><li>The Mountain Safety Council says don\'t rely on a phone alone in the backcountry.</li></ul>' +
        '<div class="warn"><b>UHF radio:</b> these books say UHF channels 5 and 35 are for emergencies. That is the Australian rule. Don\'t count on anyone listening there in New Zealand.</div>',
      src: 'Rescue Coordination Centre New Zealand and beacons.org.nz; New Zealand Mountain Safety Council, Communications' },

    { id: 'fire', icon: 'flame', t: 'Fire rules and escaping fire', k: 'fire season permit prohibited restricted wildfire bush fire house fire escape checkitsalright nz',
      q: 'Before any outdoor fire, look up your spot on checkitsalright.nz. In a house fire: get low, get out, stay out, call 111.',
      body: '<h3>Outdoor fires</h3><table><tr><th>Season</th><th>What it means</th></tr><tr><td>Restricted</td><td>You need a permit for most outdoor fires.</td></tr><tr><td>Prohibited</td><td>All outdoor fires are banned.</td></tr></table>' +
        '<ul><li>Check at <b>checkitsalright.nz</b>. It is also where you ask for a permit.</li><li>Don\'t light a fire when it is hot, dry or windy, even with a permit.</li><li>Leave welding, grinding and mowing dry grass for a calmer day.</li><li>Burn piles must be cold to touch right through the middle.</li></ul>' +
        '<h3>House on fire</h3><ol><li>Get low. A few breaths of smoke can kill.</li><li>Get out fast. Leave your things. Close doors behind you.</li><li>Call 111 from outside and ask for fire.</li><li>Never go back in.</li></ol>',
      src: 'Fire and Emergency New Zealand' },

    { id: 'bites', icon: 'alert', t: 'Spiders, sea snakes, poison plants and shellfish', k: 'katipo redback white tail spider bite sea snake tutu karaka honey nettle ongaonga shellfish biotoxin poison nz',
      q: 'Think a katipō or redback bit you? See a doctor now, even if you feel fine. Poisons Centre: 0800 764 766. Trouble breathing: call 111.',
      body: '<h3>Spider bite</h3><ol><li>Keep them calm. Wash the bite with mild soap and water.</li><li>Put wrapped ice on it, but not on hands or feet.</li><li>No tight bandage or pressure. No vinegar, no methylated spirits, no alcohol to drink.</li><li><b>Think it was a katipō or redback? Go to a hospital, medical centre or doctor now, even if you feel fine.</b> The Poisons Centre can help on the way: 0800 764 766.</li><li>Stomach pain, feeling sick or sweating around the bite can mean a serious bite. Hospitals have antivenom.</li><li>Trouble breathing, or badly unwell: call 111.</li></ol>' +
        '<p>Katipō and redback are black or dark brown with a red stripe on the back, but some katipō in the north have no stripe. Bites are very rare. A white-tailed spider\'s venom is not known to harm people, but keep the wound clean.</p>' +
        '<h3>Sea snakes</h3><p>A few yellow-bellied sea snakes wash up each year, mostly in the north-east of the North Island. They are highly venomous and protected. Keep well away, and tell the Department of Conservation: <b><a href="tel:0800362468">0800 362 468</a></b>. Bitten? Call 111, keep still, and put on a pressure bandage as for any snake bite.</p>' +
        '<h3>Plants</h3><ul><li><b>Tutu:</b> deadly. Never eat any part of it, berries included. It has killed people.</li><li><b>Honey:</b> bees near tutu can make poisonous honey. As little as a teaspoon can be severe. Don\'t eat wild honey or comb.</li><li><b>Karaka:</b> the raw kernel inside the orange fruit is poisonous.</li><li>Eaten a poisonous plant? Call 0800 764 766 straight away. Collapsed, fitting or trouble breathing: call 111.</li><li><b>Ongaonga (tree nettle):</b> its sting has killed. Don\'t push through it.</li></ul>' +
        '<h3>Shellfish</h3><ul><li>Check the biotoxin warnings at mpi.govt.nz before you gather any. <b>Cooking does not remove the poison.</b></li><li>Numb or tingling mouth, face, hands or feet, dizziness or vomiting, 10 minutes to 3 hours after eating: get medical help now. Trouble breathing or moving: call 111.</li></ul>',
      src: 'National Poisons Centre, Spiders in New Zealand; Health New Zealand, Treating spider bites; Department of Conservation, Sea snakes and kraits; Te Ara, Poisonous plants and fungi; Ministry for Primary Industries, shellfish biotoxin warnings and tutin in honey guide' },

    { id: 'supplies', icon: 'drop', t: 'Water, supplies and alerts at home', k: 'water store litres grab bag supplies emergency mobile alert civil defence radio nz household',
      q: 'Store at least 3 litres of drinking water a person a day for 3 days. In Wellington, plan for 7 days.',
      body: '<h3>Water</h3><ul><li>At least <b>3 litres a person a day</b>, for 3 days or more: 9 litres each. That covers drinking and basic hygiene.</li><li>Wellington\'s emergency office says 7 days, because pipes cross fault lines. That is 21 litres each to drink, and 20 litres a day each if you want enough to wash and clean too.</li><li>Use clean plastic drink bottles, not milk bottles. Keep them cool and dark. Refill every 6 months.</li><li>Not clear, or not sure? Strain it, then boil it for one minute.</li><li>No way to boil it? Add plain, unscented household bleach at 2 to 3 drops per litre for 2 to 3% bleach (or 2 drops for 4%, 1 drop for 5 to 6%, staying under 5 mg/L) and wait 30 minutes before you drink it. Wellington\'s emergency office says not to use Janola, because it has detergent in it.</li></ul>' +
        '<h3>Alerts</h3><ul><li><b>Emergency Mobile Alert</b> comes to your phone with a loud sound when there is a serious danger near you. You don\'t need an app or to sign up. You do need a phone that can receive them, switched on, with mobile signal.</li><li>Keep a battery or wind-up radio. Radio New Zealand carries Civil Defence news.</li><li>If you can see or feel danger, act. Don\'t wait for the alert.</li></ul>',
      src: 'Get Ready, Storing water and Emergency Mobile Alert; WREMO, Store water' },

    { id: 'using', icon: 'book', t: 'Using these Australian books in New Zealand', k: 'new zealand australia difference laws hunting season law electricity gas nz',
      q: 'First aid, water, food, power and building skills work in both countries. Laws, wildlife, fire ratings and weather services in the older chapters are Australian.',
      body: '<h3>The same</h3><ul><li>First aid. ANZCOR is the Australian and New Zealand Committee on Resuscitation.</li><li>Finding, cleaning and storing water. Shelter, fire lighting, knots, navigation by the southern stars.</li></ul>' +
        '<h3>Already changed for you</h3><ul><li>Emergency, poisons, health and crisis numbers, everywhere in the five books.</li></ul>' +
        '<h3>Don\'t copy across</h3><ul><li><b>Hunting, fishing and firearms:</b> seasons, permits and licences are different. Ask the Department of Conservation, Fish &amp; Game and New Zealand Police.</li><li><b>Wild food:</b> the plant and animal guides are Australian. A New Zealand plant that looks the same may not be.</li><li><b>Snakes, crocodiles, box jellyfish and paralysis ticks:</b> those pages are written for Australia.</li><li><b>Compass:</b> the magnetic figures in these books are for Australian towns. Use the one printed on your New Zealand map.</li><li><b>Wiring, gas and building rules:</b> use a New Zealand licensed person.</li></ul>' +
        '<p>Chapters with Australian rules or wildlife carry a note at the top.</p>',
      src: 'ANZCOR; the pages named in the other chapters of this guide' }
  ]
});
