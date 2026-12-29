Book.add({ id: 'fix', ski: 'alert', title: 'Fix it now', icon: '🚨', sub: 'Problem first, step by step', tile: 'Won\'t start, overheating, no power, no signal: what to check, in order', wide: true,
  intro: 'Start here when something has just gone wrong. Each guide is a short list of checks in the order that finds the fault fastest, with the most common causes first. Do them in order and stop at the first one that explains it. The full chapters have the detail.',
  chapters: [
{ id: 'carstart', icon: '🚗', t: 'Car or ute won\'t start', k: 'car wont start no crank click flat battery starter immobiliser diesel petrol',
body: `<div class="warn">Safe first: off the road, hazards on, handbrake on, in Park or neutral.</div>
<ol>
<li><b>Turn the key: do the dash lights come on?</b><br>No lights, or very dim: battery flat or terminal loose. Wiggle and tighten both terminals, try again. Still dead: <a href="books.html#land/battery">jump start</a>.</li>
<li><b>Lights on, but only a click or nothing when you turn the key:</b><br>Weak battery (lights dim when you try) or starter problem. Jump start. Automatic: try starting in Neutral. Manual: clutch fully down.</li>
<li><b>Engine cranks (turns over) normally but won't fire:</b><br>Fuel gauge right? (Gauges fail: has it been a long way since you filled up?) Petrol: smell fuel at the exhaust after cranking? None = fuel pump or fuse. Strong smell = flooded: hold the accelerator flat and crank 5 seconds.</li>
<li><b>Diesel cranks but won't fire:</b> ran it dry, or changed a filter? Air in the fuel: pump the primer bulb or plunger on the filter until it goes hard, then crank in 10-second goes. Cold morning: wait for the glow plug light to go out first.</li>
<li><b>Key light flashing, or a "key not detected" message:</b> immobiliser. Try the spare key, or hold the fob right against the start button (a flat fob battery still works that way on most cars).</li>
<li><b>Starts then dies straight away:</b> immobiliser, blocked fuel filter, or water in the fuel (drain the water trap on diesels).</li>
<li>Still stuck: check fuses (the fuel pump and ECU fuses are the usual suspects; diagram in the handbook or the fuse box lid). Then call roadside assistance.</li>
</ol>` },
{ id: 'overheat', icon: '🌡️', t: 'Engine overheating', k: 'overheating temperature gauge red steam coolant radiator fan belt hose',
body: `<ol>
<li><b>Now:</b> air-con off, heater on full hot, fan on high. Ease off. If the gauge keeps climbing or you see steam, pull over and switch off.</li>
<li><b>Don't open the radiator cap</b> for at least 30 minutes. Pressurised coolant sprays and scalds.</li>
<li><b>Look for steam or drips:</b> a split hose, a loose clamp, a leaking radiator. Tape a hose with self-amalgamating tape and drive with the cap one click loose.</li>
<li><b>Fan belt there and tight?</b> Broken belt = no water pump (and often no charging: red battery light). Fit the spare belt.</li>
<li><b>Radiator face blocked?</b> Grass seeds, bugs, mud. Brush or blow from the engine side.</li>
<li><b>Electric fan running</b> when it's hot and idling? If not: check its fuse.</li>
<li><b>Top up</b> slowly with the engine running and cool. Water is fine to get home.</li>
<li><b>Milky oil, white sweet-smelling exhaust smoke</b> = head gasket. Drive no further than you must.</li>
</ol>` },
{ id: 'warnlight', icon: '⚠️', t: 'A warning light came on', k: 'dashboard warning light oil pressure battery charging engine check brake abs',
body: `<table><tr><th>Light</th><th>What to do</th></tr>
<tr><td>🔴 Oil can (oil pressure)</td><td><b>Stop now</b>, engine off. Check the oil level. No pressure kills an engine in minutes.</td></tr>
<tr><td>🔴 Thermometer (temperature)</td><td>See <a href="#fix/overheat">Overheating</a>.</td></tr>
<tr><td>🔴 Battery (charging)</td><td>Alternator not charging: usually a broken or slipping belt. Turn off everything you can. You have maybe 30 to 60 minutes of battery.</td></tr>
<tr><td>🔴 Brake (!)</td><td>Handbrake on? If not: brake fluid low or a brake fault. Test brakes gently; get it checked before driving on.</td></tr>
<tr><td>🟠 Engine (check engine)</td><td>Keep going gently; get the code read (cheap OBD2 reader). <b>Flashing</b> = misfire: slow down, it can damage the catalytic converter.</td></tr>
<tr><td>🟠 ABS or traction</td><td>Normal brakes still work, without anti-lock. Drive gently.</td></tr>
<tr><td>🟠 Tyre pressure</td><td>Check all tyres; a slow puncture is common.</td></tr>
<tr><td>🟠 Coil (diesel glow plug) flashing</td><td>Glow plug or engine fault: get it scanned.</td></tr></table>` },
{ id: 'boatstart', icon: '🚤', t: 'Outboard won\'t start or keeps stalling', k: 'outboard wont start stall dies boat motor primer bulb kill switch fuel',
body: `<ol>
<li><b>Kill switch clip</b> in place? (The most common cause.)</li>
<li><b>In neutral?</b> Most motors won't start in gear.</li>
<li><b>Fuel tank breather/vent open?</b> Closed vent = fuel starves after a few minutes.</li>
<li><b>Squeeze the primer bulb</b> until hard. Won't go hard = air leak at the fittings, or empty tank. Hose connector clicked fully onto the motor?</li>
<li><b>Choke or fast idle</b> for a cold start. Flooded (strong fuel smell): choke off, throttle open, pull or crank.</li>
<li><b>Water in fuel:</b> check the water separator bowl. Drain it.</li>
<li><b>Battery</b> (electric start): terminals tight, battery charged.</li>
<li><b>Spark plugs:</b> pull one, check it's not wet or fouled; replace.</li>
<li>Still dead: anchor if near danger, then call for help on the radio (<a href="books.html#water/emerg">emergencies</a>). Use the auxiliary motor or oars.</li>
</ol>
<p><b>Starts but alarm sounds or no tell-tale stream:</b> overheating. Stop. Clear weed from the water intake; the water pump impeller may be worn.</p>` },
{ id: 'genstart', icon: '🔧', t: 'Generator, mower or chainsaw won\'t start', k: 'small engine wont start generator mower chainsaw whipper snipper pull start',
body: `<ol>
<li><b>Switch on</b> (many have an on/off switch), <b>fuel tap on</b>, <b>choke on</b> if cold.</li>
<li><b>Oil level</b> (4-stroke): most generators have a low-oil cut-out and won't start when oil is low.</li>
<li><b>Fresh fuel?</b> Fuel older than a few months, or E10, causes most starting problems. Drain and refill with fresh.</li>
<li><b>Flooded?</b> (Fuel smell, wet plug.) Choke off, throttle wide, pull 5 to 10 times, or pull the plug and dry it.</li>
<li><b>Spark plug:</b> clean, gap, or replace. Check for a spark (see <a href="books.html#land/small">Small engines</a>).</li>
<li><b>Air filter</b> clogged? Clean it or try briefly without.</li>
<li><b>Still won't go:</b> carburettor jets gummed from stale fuel. Clean the carby, or fit a cheap replacement carby (often easier).</li>
</ol>
<p><b>Generator runs but no power:</b> reset its circuit breaker; check the eco/idle switch; try another appliance. Long unused generators can lose their magnetism ("flash" it per the manual, or get it serviced).</p>` },
{ id: 'nopower12', icon: '🔋', t: 'No power in the 12 V system or fridge cutting out', k: 'no power 12v fridge cutting out low voltage fuse dc dc solar not charging camper',
body: `<ol>
<li><b>Battery voltage</b> at the battery (multimeter, or the battery monitor). Lead-acid under 12.0 V or lithium under about 12.8 V = flat. Charge it.</li>
<li><b>Main fuse or circuit breaker</b> near the battery: blown or tripped? Find why before you replace it.</li>
<li><b>Isolator switch</b> on?</li>
<li><b>Fridge cuts out but battery seems OK:</b> voltage drop. Measure at the fridge while it's running: more than 0.5 V less than at the battery = cable too thin or a bad joint. Clean and tighten connections, use thicker cable (<a href="books.html#power/twelve">12 V systems</a>). Set the fridge's low-voltage cut-out to "low" or "medium".</li>
<li><b>Not charging while driving:</b> DC-DC charger lights? Check its fuses at both ends and the ignition-trigger wire (smart alternators need it).</li>
<li><b>Solar not charging:</b> see <a href="#fix/solar">Solar not charging</a>.</li>
<li><b>Hot or melted connector, burning smell:</b> disconnect the battery now and fix the joint.</li>
</ol>` },
{ id: 'solar', icon: '☀️', t: 'Solar not charging', k: 'solar panel not charging controller mppt no current shade',
body: `<ol>
<li><b>Sun on the panel?</b> Even a little shade on one cell can cut output hugely. Clean the glass.</li>
<li><b>Controller display:</b> any input voltage from the panel? None = panel, cable or connector problem (check the plugs, look for a pulled wire).</li>
<li><b>Panel voltage there, but no charge:</b> battery may already be full (normal: output drops). Or the controller is set for the wrong battery type, or is too hot: give it airflow.</li>
<li><b>Fuses</b> between controller and battery.</li>
<li><b>Polarity:</b> plugs reversed after a change? Many controllers show an error.</li>
<li><b>Low output</b> on a hot day is normal (panels lose 10 to 20%). In winter in the south, expect a third of summer's output.</li>
</ol>` },
{ id: 'house', icon: '🏠', t: 'Power off in the house', k: 'power off house blackout safety switch tripping rcd circuit breaker',
body: `<ol>
<li><b>Neighbours dark too?</b> It's the grid. Check the network's outage line or app, and see <a href="books.html#power/outage">Power out at home</a>.</li>
<li><b>Only your place:</b> look at the switchboard. A safety switch (RCD) or breaker down?</li>
<li><b>Safety switch tripped:</b> turn off (or unplug) everything on that circuit, reset the switch, then turn things on one at a time. The one that trips it is faulty: stop using it.</li>
<li><b>Trips straight away with everything off, or trips in rain:</b> wiring fault. <b>Call a licensed electrician</b> (<a href="books.html#pro/electrical">why</a>).</li>
<li><b>Main switch and all breakers up, still nothing:</b> call your electricity retailer or network.</li>
</ol>
<div class="danger">Smoke, burning smell, sparks or a hot switchboard: turn off the main switch only if it's safe, get out, call 000.</div>` },
{ id: 'radio', icon: '📻', t: 'Radio: can\'t get anyone', k: 'uhf no contact radio range repeater duplex squelch antenna',
body: `<ol>
<li><b>Right channel?</b> Channel 40 on highways, 10 for 4WD groups, 18 for caravans, 5 for emergencies (duplex on). See <a href="books.html#power/uhf">UHF CB</a>.</li>
<li><b>Duplex</b> on for repeater channels (1 to 8 and 41 to 48), off for simplex chat.</li>
<li><b>Squelch</b> set too high? Turn it down until you hear a hiss, then just back up.</li>
<li><b>Antenna</b> connected, not damaged? Cable crushed in a door?</li>
<li><b>Get higher.</b> Climb a hill, stand on the vehicle (safely), or move into the open. UHF is line of sight.</li>
<li><b>Try a repeater channel</b> (duplex) to reach much further.</li>
<li><b>Real emergency with no contact:</b> set off your PLB or EPIRB. See <a href="books.html#power/beacons">Beacons</a>.</li>
</ol>` },
{ id: 'stuck', icon: '🚙', t: 'Bogged or stuck', k: 'bogged stuck sand mud recovery',
body: `<ol>
<li><b>Stop spinning the wheels.</b> Every spin digs deeper.</li>
<li>Everyone out (lighter), look under the vehicle: is it sitting on its chassis?</li>
<li><b>Let tyres down</b> (sand: 15 psi).</li>
<li><b>Dig</b> in front of all four wheels and under the chassis.</li>
<li><b>Traction:</b> recovery boards, branches, floor mats under the tyres.</li>
<li>Low range, straight wheels, gentle throttle. Reverse out the way you came in is often easiest.</li>
<li>Still stuck: <a href="books.html#land/recovery">snatch strap or winch</a>, done safely.</li>
</ol>` },
{ id: 'brakes', icon: '🛑', t: 'Brakes soft, pulling or failing', k: 'brakes failing soft pedal brake fade spongy pulling grinding',
body: `<h3>Brakes fail while driving</h3>
<ol><li><b>Pump the pedal</b> hard and fast: it can build pressure back up.</li>
<li><b>Change down</b> through the gears (manual or automatic "L"/manual mode) to use engine braking.</li>
<li><b>Handbrake on gradually</b>, holding the release button so you can ease it (a hard yank can spin the car). Electronic handbrakes: hold the switch up; most cars then brake hard and safely.</li>
<li>Hazards on, horn, steer for an uphill slope, gravel, or a long open space. As a last resort, rub the car along a guardrail or bank to slow it.</li></ol>
<h3>Afterwards, or when the pedal feels wrong</h3>
<ul><li><b>Soft or spongy</b>: air or leak. Check fluid level and look for wet patches behind wheels. Don't drive on until fixed.</li>
<li><b>Fades on long hills</b> (gets weaker as brakes heat up): stop and let them cool 20 to 30 minutes. Next time use a lower gear going down.</li>
<li><b>Pulls to one side</b>: stuck caliper or contaminated pad. <b>Grinding</b>: pads worn to metal.</li>
<li>After a water crossing: ride the brakes gently for a few hundred metres to dry them.</li></ul>` },
{ id: 'flatspare', icon: '🛞', t: 'Flat tyre and the spare is no good', k: 'flat tyre no spare second puncture plug kit tyre off rim',
body: `<ol><li><b>Tread puncture?</b> Plug it with a tubeless plug kit and pump it up (<a href="books.html#land/tyres">how</a>).</li>
<li><b>Bead come off the rim</b> (tyre still OK)? Pump hard with a compressor while pushing the bead out; a strap tightened round the tread's middle helps push the beads out to seal.</li>
<li><b>Sidewall cut:</b> can't be safely plugged. A tube can sometimes be fitted inside a tubeless tyre as a get-home fix, driving slowly.</li>
<li><b>Can't fix it:</b> stay with the vehicle, call roadside assistance, or on a remote track ask passers-by on UHF channel 40 or the local channel. Don't walk off.</li></ol>
<p>Next trip: carry two spares or a plug kit and compressor when going remote.</p>` },
{ id: 'vehiclefire', icon: '🚒', t: 'Vehicle on fire', k: 'car fire engine fire smoke vehicle fire extinguisher',
body: `<ol><li>Pull over, <b>engine off</b>, everyone out and at least 30 m away, upwind. Leave belongings.</li>
<li>Call <b>000</b>.</li>
<li>Small engine-bay fire and you have an extinguisher: don't open the bonnet fully. Pop it just enough to aim through the gap, or spray through the grille and wheel arches.</li>
<li>Fire in the cabin, near the fuel tank, or growing: get away and stay away. Tyres and struts can burst.</li>
<li>EV or hybrid: tell 000 it's an EV; don't fight a battery fire.</li>
<li>In dry grass, the car fire can start a grass fire: move people well clear and tell 000.</li></ol>` },
{ id: 'floodcar', icon: '🌊', t: 'Car in flood water', k: 'car in water flood swept away sinking escape window seatbelt',
body: `<div class="danger">Never drive into flood water. 15 cm of flowing water can float a small car, 30 cm a mid-sized car, and 45 cm a large 4WD.</div>
<ol><li><b>If the car is in water: get out early.</b> Seatbelts off (children first, oldest helps youngest).</li>
<li><b>Windows down</b> straight away, while the electrics still work. Climb out the window. Don't wait for the car to fill to open a door.</li>
<li>Window won't open: a window-breaker tool (keep one in reach) on a side window corner. Windscreens are very hard to break.</li>
<li>Get onto the roof if the water is fast; call 000 and wait. If you must swim: feet first, on your back, angle toward the bank.</li></ol>` },
{ id: 'boatleak', icon: '🚤', t: 'Boat taking water', k: 'boat leak sinking taking water bilge bung swamped',
body: `<ol><li><b>Lifejackets on everyone, now.</b></li>
<li><b>Is the drain bung fitted?</b> Then bilge pump on and everyone bailing.</li>
<li><b>Find the leak:</b> a split hose on a through-hull, a cracked hull, a loose fitting, the stern gland. Close the seacock if it's a hose.</li>
<li>Plug with a soft wooden bung, rags, a towel, a cushion held in place from inside.</li>
<li>Head for shore or shallow water if the engine still runs.</li>
<li>Water still rising: <b>PAN PAN</b> or <b>MAYDAY</b> on VHF 16 (<a href="books.html#water/emerg">how</a>), EPIRB ready. If it swamps: <b>stay with the boat</b>.</li></ol>` },
{ id: 'pinched', icon: '🪚', t: 'Chainsaw stuck in a cut', k: 'chainsaw pinched stuck bar jammed log tree',
body: `<ol><li><b>Stop the engine</b>, chain brake on. Don't yank or rev it: that wrecks the bar and chain and can pull the saw at you.</li>
<li>Look at how the wood is loaded: the cut closed because the wood is sagging or the tree leaning.</li>
<li>Tap a <b>plastic felling wedge</b> into the cut to open it (never a steel wedge near the chain).</li>
<li>Or lift the log end or push the tree the other way with a lever or bar to open the kerf.</li>
<li>Last resort: take the bar and chain off the saw, cut beside it with another saw from the other side.</li></ol>
<p>Next time: cut from the side that opens (compression on the top: cut from underneath first), and use wedges early.</p>` },
{ id: 'rollover', icon: '🚜', t: 'Machine or quad rolled, person trapped', k: 'quad rollover tractor rollover trapped crush pinned',
body: `<ol><li>Make it safe: engine off, keys out, fuel off if you can. Check for leaking fuel and fire.</li>
<li>Call <b>000</b> straight away: say "person trapped under a quad/tractor" and where you are (GPS from phone).</li>
<li>If you can safely lift or lever the machine off with others (a car jack, a high-lift jack, a pole and a block), do it, keeping it stable as you go. Don't roll it further onto them.</li>
<li>Don't move the person if they're conscious and you suspect a neck or back injury, unless there's fire or they can't breathe.</li>
<li>First aid and CPR: <a href="xapp:1/survive.html#/g/firstaid">Survive &amp; Hunt</a>.</li></ol>` },
{ id: 'genover', icon: '🔌', t: 'Generator or inverter keeps cutting out', k: 'generator overload inverter cutting out tripping overload surge',
body: `<ol><li><b>Too much load:</b> add up what's running. Turn things off and start the biggest motor first, alone.</li>
<li><b>Start-up surge:</b> fridges, pumps and compressors pull about 3 times their running watts to start. See the generator calculator in <a href="tools.html">Tools</a>.</li>
<li><b>Inverter:</b> battery low or cables too thin (voltage drops under load and the inverter shuts off). Check battery voltage under load.</li>
<li><b>Overheating:</b> give it shade and air. Clean the air intake.</li>
<li><b>Low oil</b> cut-out (generators): top up.</li>
<li>A faulty appliance can trip it: test without that one.</li></ol>` },
{ id: 'gas', icon: '🔥', t: 'Smell gas', k: 'gas leak smell lpg',
body: `<ol><li>No flames, no switches, no phones in the room.</li><li>Turn off at the cylinder or meter if safe.</li><li>Open up, get everyone out.</li><li>From outside: gas emergency line or 000.</li></ol><p>More: <a href="books.html#pro/gas">Gas</a>.</p>` },
{ id: 'shock', icon: '⚡', t: 'Someone got an electric shock', k: 'electric shock electrocution power line',
body: `<ol><li><b>Don't touch them</b> while they may still be in contact with power.</li><li>Turn off the power at the main switch or pull the plug. Fallen power line: stay at least 10 m away, call 000.</li><li>Call <b>000</b>. Start CPR if they are not breathing normally.</li><li>Every shock needs checking by a doctor, even if they feel OK.</li></ol>
<p>First aid: <a href="xapp:1/survive.html#/g/firstaid">Survive &amp; Hunt</a>. The cause: <a href="books.html#pro/electrical">call an electrician</a>.</p>` }
  ]
});
