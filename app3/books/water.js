Book.add({ id: 'water', ski: 'boat', title: 'Machines: Water', icon: '🚤', sub: 'Book 2', tile: 'Tinnies to big boats: handling, engines, safety',
  intro: 'From a 3 m tinny on the dam to a 60 m vessel at sea. How to handle a boat, keep its motor running, find your way, stay safe and fix it when it breaks. Water does not forgive mistakes: most boating deaths in Australia are people not wearing a lifejacket in small boats on calm days.',
  chapters: [
{ id: 'types', icon: '⛵', t: 'Boat types and what they are good for', k: 'tinny dinghy runabout cabin cruiser catamaran yacht trawler ship hull',
body: `<table><tr><th>Boat</th><th>Good for</th><th>Watch out for</th></tr>
<tr><td><b>Tinny</b> (3 to 5 m aluminium)</td><td>Dams, rivers, estuaries, calm bays. Light, tough, cheap.</td><td>Swamps and capsizes easily if overloaded or hit side-on by a wave.</td></tr>
<tr><td><b>Runabout / bowrider</b> (4.5 to 6.5 m)</td><td>Bays, close inshore on good days.</td><td>Low freeboard; not for bars or open sea in a blow.</td></tr>
<tr><td><b>Plate alloy / offshore centre console</b> (6 to 9 m)</td><td>Offshore fishing, bars (with skill).</td><td>Fuel range, weather windows.</td></tr>
<tr><td><b>Cabin cruiser / flybridge</b> (8 to 20 m)</td><td>Living aboard, coastal cruising.</td><td>Windage when docking, complex systems.</td></tr>
<tr><td><b>Yacht (sail)</b></td><td>Long range with little fuel.</td><td>Needs training; rigging failures.</td></tr>
<tr><td><b>Catamaran</b></td><td>Stable, roomy, shallow draft.</td><td>Wide to berth; can't right itself if flipped.</td></tr>
<tr><td><b>Large vessels</b> (24 to 60 m)</td><td>Long passages, carrying people and gear.</td><td>Need a trained crew, survey and certificates.</td></tr>
<tr><td><b>Kayak, canoe, SUP</b></td><td>Quiet water, no fuel.</td><td>Cold, wind and tide; hard to see.</td></tr></table>
<p>Every boat built in Australia since 2018 should carry an <b>Australian Builders Plate</b> showing maximum people, load and engine power. Don't go over it.</p>` },
{ id: 'licences', icon: '🪪', t: 'Licences and rules in Australia', k: 'boat licence pwc jet ski registration amsa marine order coxswain master certificate of competency',
body: `<h3>Recreational boats</h3>
<ul>
<li>Each state runs its own boat licences and registration. In most states you need a licence to drive a powered boat above a small engine size (around 4 to 4.5 kW, about 6 hp) or speed (NSW: 10 knots or more). Victoria and SA need one for any powered recreational boat. The NT has no recreational boat licence, but safety gear rules still apply.</li>
<li><b>Jet skis (PWC)</b> need a separate PWC licence or endorsement in most states.</li>
</ul>
<table><tr><th>State</th><th>Licence needed for a powered recreational boat</th><th>Who runs it</th></tr>
<tr><td>NSW</td><td>Driving at 10 knots or more (and any PWC)</td><td>Transport for NSW (Maritime)</td></tr>
<tr><td>Vic</td><td>Any powered boat (marine licence; PWC endorsement)</td><td>Maritime Safety Victoria / VicRoads</td></tr>
<tr><td>Qld</td><td>Engine over 4.5 kW (6 hp) (PWC licence separate)</td><td>Maritime Safety Queensland</td></tr>
<tr><td>WA</td><td>Engine over 4.5 kW (Recreational Skipper's Ticket)</td><td>Department of Transport WA</td></tr>
<tr><td>SA</td><td>Any powered boat (boat operator's licence)</td><td>Department for Infrastructure and Transport</td></tr>
<tr><td>Tas</td><td>Engine over about 4 kW (PWC licence separate)</td><td>MAST</td></tr>
<tr><td>ACT</td><td>Few powered boating waters; check local rules</td><td>Access Canberra</td></tr>
<tr><td>NT</td><td>No recreational boat licence (safety gear still required)</td><td>NT Marine Safety</td></tr></table>
<p class="muted">Thresholds checked against state maritime sites as summarised in November 2026. Check before you rely on them.</p>
<ul>
<li>Most powered boats must be registered.</li>
<li>Blood alcohol: 0.05 limit for the skipper in most states (lower for young or commercial skippers).</li>
<li>Speed limits near swimmers, shore and other boats (often 4 knots within 30 to 60 m). Watch for no-wash zones.</li>
</ul>
<h3>Commercial and big boats</h3>
<ul>
<li>Any boat used for work, carrying paying passengers or charters is a <b>domestic commercial vessel</b> under the national law run by <b>AMSA</b> (Australian Maritime Safety Authority). It needs a unique vessel identifier, survey (for most), a safety management system, and a skipper with an AMSA <b>certificate of competency</b>.</li>
<li>AMSA certificates step up: Coxswain (smaller vessels near the coast), Master less than 24 m, Master less than 45 m, then larger and international (STCW) tickets, plus Marine Engine Driver certificates for engineers.</li>
<li>A 40 to 60 m vessel needs a qualified master, engineer and deckhands. It is not a one-person boat.</li>
</ul>
<div class="law">Check your state: Transport for NSW (Maritime), Maritime Safety Victoria, Maritime Safety Queensland, WA Department of Transport, SA Department for Infrastructure and Transport, MAST Tasmania, NT Marine Safety. Commercial: amsa.gov.au.</div>` },
{ id: 'safety', icon: '🦺', t: 'Safety gear and lifejackets', k: 'lifejacket pfd level 150 100 50 epirb flares bilge pump anchor safety equipment',
body: `<ul>
<li><b>Lifejackets</b> (Australian Standard AS 4758): Level 150 or 275 for offshore and rough weather. Level 100 where the shore is in sight, not for rough water. These help turn you face-up. Level 50 and 50S are for enclosed water and do not turn you face-up. One that fits for every person aboard.</li>
<li><b>Wear it.</b> Many states make it law in small boats under 4.8 m, when crossing a bar, alone, at night or in heavy weather. A lifejacket under the seat is useless when the boat flips in 3 seconds.</li>
<li>Inflatable lifejackets must be serviced as the maker says (usually yearly). Check the gas cylinder and the green indicator.</li>
<li><b>406 MHz EPIRB</b>, registered with AMSA (free), when going beyond 2 nautical miles from shore in most states. Keep the registration up to date: it tells rescuers who you are.</li>
<li><b>Flares</b> (in date: they expire after about 3 to 4 years), <b>V-sheet</b>, torch, whistle.</li>
<li><b>Marine radio</b> (VHF or 27 MHz). Phones fail and drop out.</li>
<li>Anchor with chain and enough rope (at least 3 times the depth, more in wind), bailer or bilge pump, fire extinguisher (if you carry fuel), oars or paddle, first aid kit, drinking water.</li>
</ul>
<div data-list="boatgear"></div>
<p>For drowning and first aid, see <a href="xapp:1/survive.html#/g/firstaid">Survive &amp; Hunt: First aid</a>.</p>` },
{ id: 'plan', icon: '🗺️', t: 'Before you go: weather and trip plan', k: 'weather forecast bom marine wind warning swell trip plan log on marine rescue',
body: `<ul>
<li><b>Forecast:</b> Bureau of Meteorology coastal waters forecast (bom.gov.au, or the BOM app). Look at wind, swell, waves and any warnings. Strong wind warning = 26 to 33 knots: small boats stay in.</li>
<li><b>Wind against tide</b> makes short, steep, dangerous waves, especially at bars and entrances.</li>
<li><b>Know the tides</b> for ramps and bars (state tide tables).</li>
<li><b>Fuel rule of thirds:</b> one third out, one third back, one third spare.</li>
<li><b>Log on</b> with Marine Rescue (NSW, Qld, WA have volunteer services; many work through VHF ch 16 or 73 or the MarineRescue app) or Coast Guard. Log off when back, or they start a search.</li>
<li>Leave a trip plan with someone ashore: boat, who's aboard, where, when to raise the alarm.</li>
<li>Confirm the drain bung is fitted. A missing bung is one of the most common causes of swamped boats.</li>
</ul>
<div data-flow="boatgo"></div>
<div data-calc="boatfuel"></div>` },
{ id: 'handling', icon: '🎛️', t: 'Handling: launching, docking, anchoring', k: 'boat ramp launch retrieve trailer docking mooring anchor berthing rope lines',
body: `<h3>At the ramp</h3><ol><li>Get ready in the car park, not on the ramp: bung in, straps off, lines and fenders ready, motor up.</li><li>Back in, boat floats off, someone holds the line. Park, then come back.</li><li>Retrieving: winch on firmly and use the safety chain. Don't power-load if the ramp forbids it.</li></ol>
<h3>Docking</h3><ul><li>Approach slowly, into the wind or current if you can. Go no faster than you are willing to hit the jetty.</li><li>Short bursts of power. Out of gear, the boat has no steering.</li><li>Fenders out, lines ready. Never put a hand or foot between the boat and the jetty.</li></ul>
<h3>Anchoring</h3><ul><li>Pick sand or mud, out of the wind, away from channels and cables.</li><li>Head into the wind, stop, lower (don't throw) the anchor, drift back paying out 3 to 5 times the depth (7 times in a blow).</li><li>Set it with a short burst astern. Take two marks on shore to check you're not dragging.</li><li>Never anchor from the stern of a small boat: waves come over the low transom and swamp it.</li></ul>
<h3>Rules of the road</h3>
<ul><li>Head-on: both turn to starboard (right).</li><li>Crossing: the boat that has the other on its starboard (right) side gives way.</li><li>Overtaking: the overtaking boat keeps clear.</li><li>Power gives way to sail, but everyone keeps clear of big ships in channels: they can't stop or turn.</li></ul>` },
{ id: 'bars', icon: '🌊', t: 'Crossing coastal bars', k: 'bar crossing surf break waves entrance sets',
body: `<div class="danger">Bar crossings cause many of Australia's worst boating accidents. If in doubt, don't go out.</div>
<ul>
<li>Check the bar report and webcams (state maritime sites and Marine Rescue). Log on before crossing.</li>
<li>Everyone in lifejackets, gear tied down, hatches shut, people low and in the middle.</li>
<li>Cross on the last of the flood (incoming) tide when you can. The run-out (ebb) tide against swell makes big, steep waves.</li>
<li>Watch the sets for 10 minutes from inside. Waves come in groups with lulls.</li>
<li><b>Going out:</b> wait for a lull, then go at a steady speed. Meet waves nearly head-on, ease off just before the crest and power on after.</li>
<li><b>Coming in:</b> sit on the back of a wave, never surf down the front (the boat can bury its bow and flip end over end, or broach side-on).</li>
</ul>` },
{ id: 'outboard', icon: '🔧', t: 'Outboards: care and trouble-shooting', k: 'outboard motor flush tell tale water pump impeller propeller shear pin fuel primer bulb kill switch lanyard',
body: `<h3>After every salt-water trip</h3><ul><li>Flush with fresh water (muffs or flushing port) for 5 to 10 minutes. Salt crystals block cooling passages.</li><li>Wipe down, spray the powerhead with a water-displacing spray.</li></ul>
<h3>Every start</h3><ul><li>Check the <b>tell-tale</b> (the little stream of water from the leg). No stream = no cooling: stop and check. A blocked tell-tale can be cleared with a bit of wire.</li><li>Clip on the <b>kill switch lanyard</b>. If you go overboard, the motor stops. Thrown-out skippers are hit by their own boats.</li></ul>
<img class="fig" src="img/fig_outboard.svg" alt="Outboard motor parts">
<h3>It won't start or keeps dying</h3>
<ol><li>Kill switch clip in place? Fuel tank vent open? In gear? (Most won't start in gear.)</li>
<li>Squeeze the primer bulb until hard. Soft bulb = air leak or empty tank.</li>
<li>Water in the fuel: drain the water separator bowl. Use a water-separating filter: most outboard problems are fuel.</li>
<li>Pull a plug and look (see <a href="books.html#land/small">Small engines</a>).</li>
<li>Overheating alarm: the water pump impeller is often worn. Replace every 1 to 3 years.</li></ol>
<ul><li>Carry: spare prop and nut (and shear pin for small motors), plugs, fuel filter, the right tools, and a small auxiliary motor or oars.</li>
<li>Replace sacrificial <b>anodes</b> when half gone.</li><li>Service by hours (usually every 100 hours or yearly).</li></ul>` },
{ id: 'inboard', icon: '🛢️', t: 'Inboard and diesel engines', k: 'inboard diesel bleed raw water strainer impeller heat exchanger stern gland shaft',
body: `<p>Bigger boats usually run inboard diesels. They are tough, but they need clean fuel, clean air and cooling water.</p>
<h3>Daily checks</h3><ul><li>Engine oil, gearbox oil, coolant (fresh water side), belts.</li><li>Raw water strainer: clear of weed and plastic.</li><li>Bilge: dry? Fresh oil or fuel in the bilge means a leak to find.</li><li>Stern gland (where the shaft goes out): a traditional packed gland should drip a few drops a minute while running; dripless seals shouldn't drip.</li></ul>
<h3>No cooling water</h3><ol><li>Stop the engine.</li><li>Is the seacock open? Strainer clear?</li><li>Impeller: open the raw water pump cover, check for missing vanes. Missing bits end up in the heat exchanger: find them.</li></ol>
<h3>Bleeding a diesel (air in the fuel)</h3><ol><li>Fix the cause: empty tank, changed filter, loose fitting.</li><li>Fill new filters with clean fuel.</li><li>Use the lift pump lever or primer: open the bleed screws in order from the tank side (filter, then injection pump) until fuel comes with no bubbles.</li><li>Crank in short bursts. Some engines need injector lines cracked open. Follow your engine's manual.</li></ol>
<div class="warn">Petrol inboards: run the bilge blower for at least 4 minutes before starting. Petrol vapour sinks into bilges and explodes.</div>` },
{ id: 'nav', icon: '🧭', t: 'Navigation: charts, marks, lights, GPS', k: 'chart compass gps chartplotter buoy port starboard lateral cardinal marks lights night iala tide',
body: `<h3>Marks (Australia uses IALA Region A)</h3>
<ul><li><b>Red (port) marks</b>, can-shaped: keep them on your <b>left</b> (port) when heading <b>into</b> harbour or upstream. "Red right returning" is the opposite system (Region B: the Americas). Don't mix them up.</li>
<li><b>Green (starboard) marks</b>, cone-shaped: keep on your right going in.</li>
<li><b>Cardinal marks</b> (yellow and black, with two cone topmarks): tell you which side the safe water is. Cones point up = pass north of it; down = pass south; points apart (top up, bottom down) = east; points together = west.</li>
<li><b>Isolated danger</b> (black with red band, two black balls): danger right there, keep clear. <b>Safe water</b> (red and white stripes): open water all round.</li></ul>
<img class="fig" src="img/fig_marks.svg" alt="Red and green channel marks and the four cardinal marks">
<h3>Lights at night</h3><ul><li>Red = port (left) side, green = starboard (right), white = stern and masthead. See red and green together = it's coming straight at you.</li><li>If you see its red light, you're on its port side: the "red light, stop and think" rule.</li></ul>
<h3>Position</h3><ul><li>A chartplotter or phone GPS app with downloaded charts is great, but carry a paper chart and a compass for when electronics fail.</li><li>Latitude: 1 minute of latitude = 1 nautical mile (1,852 m). Speed in knots = nautical miles per hour.</li><li>Dead reckoning: speed × time on a known heading gives an estimate. Allow for current and wind.</li></ul>
<img class="fig" src="img/fig_navlights.svg" alt="Boat navigation light sectors">
<div data-calc="navtime"></div>` },
{ id: 'emerg', icon: '🆘', t: 'Emergencies: overboard, capsize, sinking, fire', k: 'mayday man overboard capsize sinking flooding fire distress radio channel 16 epirb',
body: `<h3>Distress call (VHF channel 16, or 27 MHz channel 88)</h3>
<div class="danger"><b>MAYDAY, MAYDAY, MAYDAY.</b> This is [boat name × 3]. MAYDAY [boat name]. Position [lat/long or distance and bearing from a landmark]. [What's wrong]. [Number of people]. [Help needed]. Over.<br>Use <b>PAN PAN</b> (× 3) for urgent but not life-threatening (engine dead, drifting).<br><b>Life in danger? Set off the EPIRB straight away.</b> Do not wait for an answer on the radio. Also try 000 or 112 by phone.</div>
<h3>Person overboard</h3><ol><li>Shout "man overboard", point and keep pointing. Throw something that floats.</li><li>Press the MOB button on the GPS.</li><li>Turn back, approach from downwind, motor in neutral when close (props kill).</li><li>Getting them in is hard: use a ladder, a loop of rope as a step, or roll them in with a net or sail.</li></ol>
<h3>Capsized or swamped</h3><ul><li><b>Stay with the boat.</b> It floats and is easier to see. Climb on top if you can.</li><li>Count heads. Lifejackets on. Stay together.</li></ul>
<h3>Taking water</h3><ul><li>Find where: hose split, bung, through-hull, hull damage. Bilge pumps on, everyone bailing.</li><li>Plug holes with soft wooden bungs (tie one near every through-hull), rags, or a cushion held by pressure from outside.</li></ul>
<h3>Fire</h3><ul><li>Engine fire: fuel off, engine off, use the extinguisher at the base of the flames. Turn the boat so the fire blows away from people.</li><li>If it's out of control: lifejackets on, MAYDAY, get off upwind.</li></ul>
<p>Cold water and first aid: see <a href="xapp:1/survive.html#/g/firstaid">Survive &amp; Hunt</a>.</p>` },
{ id: 'repair', icon: '🩹', t: 'Hull and boat repairs', k: 'fibreglass repair aluminium crack rivet leak epoxy gelcoat timber hull corrosion electrics',
body: `<h3>Fibreglass</h3><ol><li>Grind back past the damage to sound glass, tapering the edges (about 12:1 slope for structural repairs).</li><li>Clean with acetone, keep dry.</li><li>Lay glass cloth or mat with epoxy (sticks better to old glass than polyester). Each layer a bit bigger than the last.</li><li>Fair with filler, then gelcoat or paint.</li></ol>
<div class="warn">Resins and hardeners burn skin and the fumes are harmful: gloves, eye protection, good airflow, organic vapour respirator. Fibreglass dust: P2 mask.</div>
<h3>Aluminium (tinnies)</h3><ul><li>Leaking rivets: tighten by peening, or drill out and replace with sealed marine rivets. Temporary: marine epoxy putty.</li><li>Cracks: drill a small hole at each end to stop it spreading, then get it TIG welded by a marine welder.</li><li>Keep copper and brass away from aluminium (and don't drop coins in the bilge): galvanic corrosion eats it.</li></ul>
<h3>Electrics</h3><ul><li>Salt air kills connections. Use tinned marine wire, heat-shrink crimps, and dielectric grease.</li><li>See <a href="books.html#power/twelve">12 V systems</a>.</li></ul>` },
{ id: 'sail', icon: '⛵', t: 'Sailing basics', k: 'sail sailing yacht dinghy tack gybe jibe points of sail reef mainsail jib sheet halyard boom capsize',
body: `<h3>The parts</h3>
<ul><li><b>Mast</b> holds the sails up; <b>boom</b> holds the bottom of the mainsail. <b>Mainsail</b> behind the mast, <b>jib</b> (headsail) in front.</li>
<li><b>Halyards</b> pull sails up. <b>Sheets</b> pull sails in and let them out. <b>Rudder</b> and <b>tiller</b> (or wheel) steer.</li></ul>
<h3>Points of sail</h3>
<ul><li>You can't sail straight into the wind: about 45° either side is the <b>no-go zone</b>, where the sails just flap.</li>
<li><b>Close-hauled</b> (as close to the wind as you can, sails pulled tight), <b>beam reach</b> (wind from the side: fastest and easiest), <b>broad reach</b>, <b>running</b> (wind from behind, sails let right out).</li>
<li>Rule: let the sail out until it starts to flap (luff) at the front, then pull it in just until it stops.</li></ul>
<img class="fig" src="img/fig_sail.svg" alt="Points of sail around the wind">
<h3>Turning</h3>
<ul><li><b>Tacking:</b> turning the bow through the wind. Call "ready about", then "lee-oh" as you turn; the jib crosses to the other side.</li>
<li><b>Gybing:</b> turning the stern through the wind. The boom swings across hard and fast and can knock people out or overboard. Call "gybe-oh", pull the mainsheet in first, keep heads down.</li></ul>
<h3>Too much wind</h3>
<ul><li><b>Reef early:</b> make the mainsail smaller before the wind gets up. "If you're thinking about reefing, it's time."</li>
<li>Overpowered and heeling hard: ease the mainsheet to spill wind.</li>
<li>Dinghy capsized: stay with it, stand on the centreboard, lean back to pull it upright. Climb in over the back.</li></ul>
<p>Rules: power gives way to sail, but sailboats must still avoid collisions and keep clear of ships in channels. Learn with a sailing club: most run cheap try-sail days.</p>` },
{ id: 'trailer', icon: '🛞', t: 'Boat trailers: bearings, lights and rollers', k: 'boat trailer wheel bearings bearing buddy rollers winch strap lights corrosion galvanised registration',
body: `<ul>
<li><b>Wheel bearings</b> are the most common boat-trailer failure: salt water gets in when hot hubs are dunked. Let hubs cool before backing into the water if you can, keep them greased (bearing protectors help), and check for play and heat after every trip. Carry a spare hub kit and know how to fit it.</li>
<li><b>Lights:</b> use LED submersible lights, unplug before launching, and spray connectors with water-displacing spray. Most trailer light faults are a bad earth.</li>
<li><b>Rollers and skids:</b> set so the hull is supported along the keel and the strakes; worn or missing rollers crack hulls.</li>
<li><b>Winch strap and safety chain:</b> replace a frayed strap. Keep the safety chain on the bow eye when towing.</li>
<li><b>Rinse</b> the whole trailer with fresh water after salt. Galvanised trailers last far longer than painted ones.</li>
<li><b>Tyres:</b> check pressures and sidewall cracks; trailer tyres often die of age before they wear out.</li>
<li>Trailers need their own registration; brakes are needed on heavier ones (see <a href="books.html#land/towing">Towing</a>).</li>
</ul>` },
{ id: 'paddle', icon: '🛶', t: 'Kayaks, canoes and small craft', k: 'kayak canoe paddle sup rowing dinghy',
body: `<ul><li>No licence needed in most states, but lifejacket rules usually apply (often a Level 50 or more must be worn).</li>
<li>Wind is the big danger: it is easy to get blown offshore or across a lake and very hard to paddle back. Go upwind first.</li>
<li>Bright colours, a flag and a light at night: powerboats can't see you.</li>
<li>Practise a capsize and re-entry in warm shallow water first.</li>
<li>Carry: whistle, phone in a waterproof pouch, PLB on longer trips, water, sun gear, bilge pump or sponge.</li>
<li>Rowing a dinghy: face the stern, push with the legs, keep strokes short in chop.</li></ul>
<h3>Self-rescue</h3><ul><li><b>Kayak:</b> wet exit (pull the spray-deck loop, push out), keep hold of the boat and paddle, right it, empty it, then a paddle-float re-entry from the back deck.</li>
<li><b>Canoe:</b> swamped canoes still float: swim it to shore or bail it out alongside a second canoe (the "T-rescue").</li>
<li><b>Cold water:</b> under about 15°C, dress for immersion (wetsuit or drysuit). Cold shock makes you gasp and can drown you in the first minute.</li></ul>
<h3>Reading water</h3><ul><li>A "V" pointing downstream is the deep, clear channel; a "V" pointing upstream marks a rock.</li><li>Avoid strainers (fallen trees in current): water goes through, people don't.</li><li>Weirs and low dams have a recirculating "stopper" below them that can hold a swimmer. Portage around them.</li></ul>` },
{ id: 'pwc', icon: '🌊', t: 'Jet skis (personal watercraft)', k: 'jet ski pwc personal watercraft jet drive steering wash',
body: `<ul>
<li><b>Licence:</b> most states need a special PWC licence or endorsement on top of a boat licence.</li>
<li><b>No throttle, no steering.</b> A jet ski steers by pushing water out the back. Let go of the throttle and it goes straight on, often into the thing you were trying to miss. Keep some throttle to turn.</li>
<li>Wear a lifejacket every time (required in most states) and clip the kill-switch lanyard to it.</li>
<li>Stay well clear of swimmers, divers' flags, other boats and the shore; most states have extra distance limits and some ban "freestyling" (jumping wakes) near others.</li>
<li>Passengers hold on to the rider's waist and must be able to reach the footwells. Children's rules differ by state.</li>
<li><b>After salt water:</b> flush the engine and the jet pump with fresh water, as the manual says (usually while it idles, never longer than the maker says).</li>
<li><b>Intake blocked</b> (weed or rope sucked in): engine off, roll the ski on its side as the manual shows, clear the grate. Never put a hand in the intake with the engine running.</li>
</ul>` },
{ id: 'big', icon: '🚢', t: 'Bigger vessels: 20 to 60 metres', k: 'large vessel ship crew watchkeeping generator ground tackle survey superyacht workboat',
body: `<p>A bigger vessel is a floating town: engines, generators, water makers, sewage, electrics, fuel transfer, cranes. The skills scale up, and so do the rules.</p>
<ul>
<li><b>Crew and watches:</b> someone is always on watch underway (radar, AIS, eyes). Typical roster: 4 hours on, 8 off. Fatigue causes collisions.</li>
<li><b>Daily engine room round:</b> levels, temperatures, pressures, leaks, bilges, logbook. Catch it small.</li>
<li><b>Generators and power:</b> balance the load; start a second generator before a big load (crane, winch, bow thruster).</li>
<li><b>Ground tackle:</b> heavy anchors and chain lifted by a windlass. Keep clear of the chain when letting go.</li>
<li><b>Mooring lines</b> under load can snap back with deadly force. Stay out of the "snap-back zone" when lines are tight.</li>
<li><b>Drills:</b> fire, abandon ship and man overboard drills regularly. Everyone knows their muster station.</li>
<li><b>Fuel and pollution:</b> strict rules on oily bilge water, sewage and garbage (MARPOL). Keep records.</li>
<li><b>Survey:</b> commercial vessels are inspected on a schedule by AMSA-accredited surveyors.</li>
</ul>
<div class="law">Operating a vessel this size takes AMSA (or international STCW) certificates of competency for the master and engineer and trained crew. Use this page to understand the vessel, not to skip the training.</div>` }
  ]
});
