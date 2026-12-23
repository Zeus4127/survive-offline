Book.add({ id: 'air', ski: 'plane', title: 'Machines: Air', icon: '✈️', sub: 'Book 3', tile: 'Planes, helicopters, gyros, ultralights, drones',
  intro: 'Planes, helicopters, gyrocopters, ultralights and drones, old and new, and the Australian rules that come with them. This book explains how they work, what licence you need, how to look after them and what to do when things go wrong. It does not replace flight training: aircraft must be flown by trained, licensed people.',
  chapters: [
{ id: 'kinds', icon: '🛩️', t: 'The kinds of aircraft and who runs them', k: 'general aviation recreational raaus gyro asra hang glider hgfa casa categories',
body: `<table><tr><th>Type</th><th>Examples</th><th>Who looks after the rules</th></tr>
<tr><td>General aviation (GA) aeroplanes and helicopters</td><td>Cessna 172, Piper, Robinson R44, Tiger Moth</td><td>CASA (Civil Aviation Safety Authority)</td></tr>
<tr><td>Recreational aeroplanes (light sport, ultralights)</td><td>Jabiru, Foxbat, Sling, older trikes and three-axis ultralights</td><td>Recreational Aviation Australia (RAAus), under CASA</td></tr>
<tr><td>Gyroplanes (gyrocopters)</td><td>Open and enclosed two-seat gyros</td><td>Australian Sport Rotorcraft Association (ASRA), under CASA</td></tr>
<tr><td>Hang gliders, paragliders, powered paragliders, weight-shift microlights</td><td></td><td>Hang Gliding Federation of Australia (now Sport Flying Australia), under CASA</td></tr>
<tr><td>Gliders (sailplanes)</td><td></td><td>Gliding Australia, under CASA</td></tr>
<tr><td>Balloons</td><td></td><td>Australian Ballooning Federation, under CASA</td></tr>
<tr><td>Drones (remotely piloted aircraft)</td><td>Hobby and work drones</td><td>CASA</td></tr>
<tr><td>Warbirds and vintage</td><td>Spitfire replicas, Mustangs, old trainers</td><td>CASA (limited category), Australian Warbirds Association</td></tr></table>
<p>For paragliding as an outdoor activity, see <a href="xapp:1/books.html">Survive &amp; Hunt</a>.</p>` },
{ id: 'licences', icon: '🪪', t: 'Pilot licences and medicals', k: 'rpl ppl cpl atpl raaus pilot certificate medical class 1 class 2 basic class 2 flight training hours',
body: `<ul>
<li><b>RAAus Pilot Certificate:</b> the cheapest way into the air. Minimum about 20 hours. Light recreational aircraft only (up to about 600 kg, 760 kg for some types), day, good weather. Medical: a self-declaration based on driving licence health standards.</li>
<li><b>Recreational Pilot Licence (RPL):</b> CASA licence for small single-engine aircraft by day in good weather, with area and passenger limits unless you add endorsements.</li>
<li><b>Private Pilot Licence (PPL):</b> at least 40 hours (most people need 60 to 80). Fly anywhere in Australia by day in good weather; add a night rating or instrument rating later.</li>
<li><b>Commercial Pilot Licence (CPL):</b> 150 to 200 hours minimum. Lets you be paid to fly.</li>
<li><b>Air Transport Pilot Licence (ATPL):</b> 1,500 hours. Airline captain.</li>
<li><b>Helicopter licences:</b> the same steps (RPL, PPL, CPL) with an H. Expensive: helicopters cost several times more per hour.</li>
<li><b>Gyroplane:</b> pilot certificate through ASRA.</li>
<li><b>Medicals:</b> Class 2 or Basic Class 2 (from your GP) for private flying, Class 1 for commercial. Done by a CASA designated aviation medical examiner (DAME).</li>
<li>All pilots need an Aviation Security Identification Card (ASIC) to move unescorted at security-controlled airports.</li>
</ul>
<div class="law">CASA rules (Part 61 for licences, Part 91 for general flying) change often. Check casa.gov.au, raaus.com.au and asra.org.au before you plan training.</div>` },
{ id: 'drones', icon: '🚁', t: 'Drones: the rules and good flying', k: 'drone rpa uav casa rules 120 metres 400 feet 30 metres people remote pilot licence repl accreditation registration',
body: `<h3>CASA drone safety rules (for everyone)</h3>
<ul>
<li>Fly no higher than <b>120 m (400 ft)</b> above the ground.</li>
<li>Keep at least <b>30 m from other people</b>. Never fly over or above people, crowds, beaches, parks during events or sports.</li>
<li>Only fly during the day and keep the drone <b>in your line of sight</b> (not through the screen or goggles alone, unless a spotter watches).</li>
<li>Only one drone at a time.</li>
<li>Drones over 250 g: keep at least <b>5.5 km from a controlled airport</b> (one with a control tower). Near smaller airfields and helipads, don't fly if aircraft are about.</li>
<li>Never fly near emergency operations: bushfires, police, rescue, crashes. Water bombers have been grounded by drones.</li>
<li>Respect privacy. State laws on surveillance and privacy also apply.</li>
</ul>
<p>Use a CASA-verified drone safety app before every flight: it shows where you can and can't fly.</p>
<div data-flow="drone"></div>
<h3>Work flying</h3>
<ul><li>Flying for money or work under 2 kg (the "excluded category"): register the drone with CASA and get free online <b>operator accreditation</b>.</li>
<li>Bigger drones or flying outside the standard rules: a <b>Remote Pilot Licence (RePL)</b>, and usually the business needs a <b>ReOC</b> (operator's certificate).</li>
<li>Check casa.gov.au for current registration rules for recreational drones as they have been changing.</li></ul>
<h3>Good habits</h3><ul><li>Batteries: land at 30%. Cold makes lithium batteries drop suddenly. Store LiPo batteries at storage charge in a fire-safe bag.</li><li>Set return-to-home height above the tallest trees.</li><li>Check props for chips every flight.</li><li>Wind at height is stronger than on the ground.</li></ul>` },
{ id: 'howfly', icon: '🌬️', t: 'How aircraft fly', k: 'lift weight thrust drag angle of attack stall controls ailerons elevator rudder rotor autorotation',
body: `<ul>
<li><b>Four forces:</b> lift (up, from the wings), weight (down), thrust (forward, from the propeller or jet), drag (back).</li>
<li><b>Lift</b> comes from air flowing over a wing held at a small angle (the angle of attack). More speed or more angle = more lift, up to a point.</li>
<li><b>Stall:</b> go past the critical angle (about 15° for most wings) and the airflow breaks away. Lift drops suddenly. A stall is about angle, not speed: you can stall at any speed if you pull too hard. Recovery: lower the nose to reduce the angle, then power.</li>
<li><b>Controls:</b> elevator (stick back and forth: nose up and down), ailerons (stick side to side: roll), rudder (pedals: yaw, keeps turns balanced), throttle.</li>
<li><b>Helicopters:</b> the main rotor is a spinning wing. Collective lever changes all blades together (up and down). Cyclic stick tilts the rotor (direction). Pedals control the tail rotor (stops the body spinning).</li>
<li><b>Autorotation:</b> if a helicopter engine fails, the pilot lowers the collective so air flowing up through the rotor keeps it spinning, then uses that stored energy to cushion the landing.</li>
<li><b>Gyroplanes:</b> the rotor is not powered; it autorotates all the time while a propeller pushes the gyro forward. They can't hover but can't stall like a wing.</li>
<li><b>Weight and balance</b> matter: too heavy or the load too far back makes an aircraft hard or impossible to control. Always calculate it.</li>
</ul>
<img class="fig" src="img/fig_forces.svg" alt="Four forces of flight">
<div data-calc="density"></div>` },
{ id: 'preflight', icon: '📋', t: 'Pre-flight checks and looking after aircraft', k: 'preflight daily inspection walk around fuel drain water maintenance lame schedule 8 logbook',
body: `<h3>The walk-around (every flight)</h3>
<ul><li>Documents: maintenance release in date, no open defects.</li>
<li>Fuel: dip the tanks (gauges lie), check the fuel type and colour (avgas 100LL is blue). Drain a sample from every drain point: water sits at the bottom as a bubble. Keep draining until clean.</li>
<li>Oil level. Look for leaks, loose cowls, bird nests (common in hangars and out bush).</li>
<li>Propeller: no nicks or cracks. Treat every propeller as live: never stand in its arc.</li>
<li>Control surfaces: free and correct movement, hinges and pins in place.</li>
<li>Tyres, brakes, struts. Pitot cover and tie-downs removed.</li></ul>
<h3>Who can fix what</h3>
<ul><li>On private GA aircraft, the pilot or owner can do some simple jobs listed by CASA (such as oil changes, tyre changes, some panel and lubrication work) and must record them. Everything else needs a licensed aircraft maintenance engineer (LAME).</li>
<li>RAAus aircraft: owners of some types (especially amateur-built) can do their own maintenance under RAAus rules; factory-built ones used for training need approved maintainers.</li>
<li>Write every job in the logbook.</li></ul>
<div data-list="preflight"></div>` },
{ id: 'oldnew', icon: '🕰️', t: 'Old and new aircraft', k: 'vintage warbird tiger moth antique taildragger electric aircraft evtol amateur built kit',
body: `<h3>Old aircraft</h3>
<ul><li>Vintage trainers such as the Tiger Moth and Chipmunk are <b>taildraggers</b>: the tailwheel makes landing and taxiing trickier. Get a tailwheel endorsement.</li>
<li>Fabric-covered aircraft need the fabric tested. Wooden structures can rot inside: inspect for glue failure.</li>
<li>Old engines want low-lead avgas, careful warm-up and gentle handling. Parts may need to be made to drawings by approved people.</li>
<li>Warbirds fly under CASA's limited category with extra rules for passengers and pilots.</li></ul>
<h3>New aircraft</h3>
<ul><li>Modern light-sport aircraft have glass cockpits, ballistic parachutes in some, and better fuel economy.</li>
<li>Electric trainers are flying in Australia: quiet and cheap to run, but short endurance.</li>
<li>eVTOL "air taxis" and big drones are coming under new CASA rules.</li>
<li>Kit and amateur-built aircraft: you can build your own under CASA or RAAus rules with inspections at set stages. Expect 1,000 to 3,000 hours of work.</li></ul>` },
{ id: 'gliders', icon: '🪂', t: 'Gliders, balloons and other sport flying', k: 'glider sailplane thermal winch launch aerotow hot air balloon gliding club',
body: `<h3>Gliders (sailplanes)</h3>
<ul><li>Launched by a tow plane (aerotow) or a ground winch, then stay up by circling in rising air: thermals on hot days, ridge lift along hills facing the wind, waves downwind of ranges.</li>
<li>The cheapest way to learn real stick-and-rudder flying. Clubs run training with instructors; first solo often after 30 to 60 launches.</li>
<li>Every landing is a planned glide, so gliding pilots get very good at picking paddocks: "outlanding" in a farm paddock is normal, and the club comes with a trailer.</li>
<li>Run in Australia by <b>Gliding Australia</b> under CASA.</li></ul>
<h3>Hot-air balloons</h3>
<ul><li>Lifted by heating the air in the envelope with propane burners; steered only by finding winds at different heights.</li>
<li>Flown early morning when winds are light and steady. Landings are firm: passengers brace, knees bent, hold the handles.</li>
<li>Commercial passenger balloons need an operator's certificate and licensed pilots.</li></ul>
<h3>Hang gliders, paragliders and powered paragliders</h3>
<ul><li>Training through schools registered with the national body (Sport Flying Australia). Weather and site rules matter more than in almost any other flying.</li></ul>` },
{ id: 'owning', icon: '🛠️', t: 'Buying and owning a light aircraft', k: 'buy aircraft owning costs hangar maintenance release annual inspection insurance syndicate',
body: `<ul>
<li><b>Costs beyond the purchase:</b> hangar or tie-down, insurance, the yearly (or 100-hourly) maintenance inspection, engine overhaul fund (set aside per hour flown toward the engine's overhaul life), fuel, airport and landing fees, avionics updates.</li>
<li><b>Engine life:</b> piston aero engines have a recommended time between overhauls (often 1,500 to 2,000 hours). An engine near the limit costs tens of thousands to overhaul: price it in.</li>
<li><b>Pre-purchase inspection:</b> always get an independent LAME (or RAAus-approved maintainer) to inspect before buying: logbooks, corrosion, compression, airworthiness directives done.</li>
<li><b>Logbooks</b> are worth as much as the aircraft. Missing history lowers the value and can make it unairworthy.</li>
<li><b>Syndicates:</b> sharing an aircraft with 3 to 6 others cuts costs a lot. Put the rules (booking, costs, damage) in writing.</li>
<li><b>Registration:</b> GA aircraft on the CASA register (VH-), recreational aircraft with RAAus. Transfer the registration when you buy.</li>
<li>Fly it regularly: aircraft (especially engines) that sit unused corrode inside.</li>
</ul>` },
{ id: 'weather', icon: '⛈️', t: 'Weather for flying', k: 'weather density altitude carburettor icing carb ice fog thunderstorm wind shear metar taf naips',
body: `<ul>
<li><b>Get the official forecast</b> (Bureau of Meteorology aviation forecasts through NAIPS or the BOM aviation site) and NOTAMs before every flight.</li>
<li><b>Density altitude:</b> hot, high and humid air is thin. Your aircraft needs more runway and climbs slower. A short bush strip on a 40°C day can be too short.</li>
<li><b>Carburettor icing</b> can happen at air temperatures up to 30°C in humid air, even with clear skies. Rough running and dropping RPM: apply full carb heat.</li>
<li><b>Thunderstorms:</b> stay at least 10 nautical miles away. Severe turbulence, hail, lightning and wind shear.</li>
<li><b>Fog and low cloud:</b> pilots without an instrument rating who fly into cloud lose control within minutes. Turn back early, or land in a paddock rather than push on.</li>
<li><b>Mechanical turbulence</b> downwind of hills and trees; <b>thermals</b> on hot afternoons (fly light aircraft in the morning).</li>
<li>Wind limits: know your aircraft's crosswind limit and stay well under it.</li>
</ul>` },
{ id: 'radio', icon: '📡', t: 'Aviation radio', k: 'vhf aviation radio ctaf 126.7 121.5 transponder 7700 7600 squawk area frequency',
body: `<ul>
<li>Aviation radios use VHF 118 to 137 MHz. You need the radio endorsement on your licence or certificate to transmit.</li>
<li>At airfields without a control tower, pilots call their position on the <b>CTAF</b> (common traffic advisory frequency). The default is <b>126.7 MHz</b> unless the charts say otherwise.</li>
<li><b>121.5 MHz</b> is the international emergency frequency. Monitor it when you can.</li>
<li><b>Transponder codes:</b> 7700 emergency, 7600 radio failure, 7500 unlawful interference.</li>
<li>Radio calls: who you're calling, who you are, where you are, what you're doing. Short and clear.</li>
<li>A scanner lets anyone listen to aviation bands legally. It's a good way to learn the language before training.</li>
</ul>
<p>For UHF CB and ham radio, see <a href="books.html#power/uhf">Power &amp; Radio</a>.</p>
<h3>Typical calls at a non-towered airfield</h3><ul><li>"[Airfield] traffic, [aircraft type] [callsign], 10 miles north, 3,500, inbound, joining crosswind for runway 18, [airfield]."</li>
<li>Call again entering the circuit, on base or final as needed, and when clear of the runway.</li><li>Listen before you transmit, keep it short, and repeat the airfield name at the end so others know where you are.</li></ul>
<h3>Lost radio</h3><ul><li>Squawk 7600, keep a good lookout, join overhead at a non-towered field and watch the windsock and other traffic. At towered airports watch for light signals: steady green = cleared to land, flashing red = airfield unsafe, do not land.</li></ul>` },
{ id: 'ground', icon: '🚁', t: 'Safety around aircraft and rescue helicopters', k: 'helicopter safety landing zone propeller tail rotor approach rescue helicopter signal ground to air',
body: `<h3>Around any aircraft</h3>
<ul><li><b>Propellers and rotors are invisible when spinning.</b> Never walk through a propeller arc, even if it's stopped (an engine can fire if a magneto is live).</li>
<li>Wait for the pilot's signal before you approach. Approach and leave where the pilot can see you.</li>
<li>No running, no loose hats, bags or tarps nearby: rotor wash throws them into the blades.</li></ul>
<h3>Helicopters</h3>
<ul><li>Approach from the <b>front or front-side</b> only, crouched, when the pilot or crew waves you in. <b>Never go near the tail rotor.</b></li>
<li>On sloping ground, approach and leave on the <b>downhill</b> side: the rotor is closer to the ground uphill.</li>
<li>Carry long items (poles, stretcher handles, antennas) flat, below waist height.</li></ul>
<img class="fig" src="img/fig_heli.svg" alt="Safe and unsafe zones around a helicopter">
<h3>Helping a rescue helicopter land</h3>
<ul><li>Pick a flat clear area at least 30 × 30 m (bigger is better), with clear approaches, no power lines, away from people and vehicles.</li>
<li>Pick up or tie down everything loose. Wet down dust if you can.</li>
<li>One person stands at the upwind edge with their back to the wind, arms up in a <b>Y</b> ("Yes, we need help"). An <b>N</b> shape with one arm up and one down means "No, we don't".</li>
<li>Everyone else stays well back until the crew comes to you.</li>
<li>At night, light the area with vehicle headlights pointed across the ground, never at the aircraft.</li></ul>
<p>Ground-to-air signals and signalling for rescue: see <a href="xapp:1/survive.html#/home">Survive &amp; Hunt</a>.</p>
<div data-calc="wb"></div>` },
{ id: 'emerg', icon: '🆘', t: 'Emergencies: engine failure and forced landings', k: 'engine failure forced landing glide mayday elt plb crash survival ditching',
body: `<p>Training drills these until they are automatic. In order: <b>Aviate, Navigate, Communicate.</b></p>
<ol>
<li><b>Fly the aircraft.</b> Pitch for best glide speed straight away. Losing airspeed is the main danger.</li>
<li><b>Pick a field</b> within gliding range, into wind if possible: long, flat, no power lines (look for poles, not wires).</li>
<li><b>Try a restart</b> if there is height: fuel on and change tanks, mixture rich, carb heat on, magnetos check, fuel pump on.</li>
<li><b>MAYDAY</b> on the area frequency or 121.5, squawk 7700.</li>
<li>Before touch-down: harnesses tight, doors unlatched, fuel and electrics off.</li>
<li>Land as slowly as you safely can, under control. A controlled landing into trees is far more survivable than a stall.</li>
</ol>
<h3>After landing</h3>
<ul><li>Get everyone out and clear in case of fire. Fuel off.</li><li>Activate the ELT or PLB. Most flights more than 50 nautical miles from the departure airfield must carry one.</li><li><b>Stay with the aircraft.</b> It is far easier to see from the air than people. Spread bright things, use a mirror, light a smoky fire in a safe spot if needed.</li></ul>
<p>Water, shelter and first aid after a crash: see <a href="xapp:1/survive.html#/home">Survive &amp; Hunt</a>.</p>` },
{ id: 'strips', icon: '🛬', t: 'Bush airstrips', k: 'airstrip ala aircraft landing area windsock runway marking bush strip station',
body: `<p>Stations and remote communities often have their own strip. It must be safe for the aircraft that use it and, for the Royal Flying Doctor Service, meet their standards (ask them).</p>
<ul>
<li><b>Size:</b> long enough for the aircraft's take-off and landing distance on a hot day, plus a margin (often 15% to 25% more). Wide enough (at least 15 m for small aircraft, more for bigger) with cleared strips beside.</li>
<li><b>Surface:</b> firm, well drained, free of holes, rocks, ant beds and stumps. Slash grass short.</li>
<li><b>Approaches:</b> clear of trees, power lines and fences at both ends (a gentle climb-out slope).</li>
<li><b>Markings:</b> white markers along the edges and ends (cones, tyres or painted markers), a windsock that can be seen from the circuit.</li>
<li><b>Animals:</b> stock and kangaroos on the strip cause accidents. Fence it or do a low pass before landing.</li>
<li>Night use for medical evacuations needs proper lighting or approved portable lights.</li>
</ul>
<div class="law">CASA publishes guidance on aircraft landing areas (ALAs). Commercial operators and the RFDS have their own stricter requirements.</div>` }
  ]
});
