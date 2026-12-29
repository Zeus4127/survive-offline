Book.add({ id: 'power', ski: 'bolt', title: 'Power & Radio', icon: '⚡', sub: 'Book 4', tile: 'Solar, batteries, generators, 12 V, UHF, ham', wide: true,
  intro: 'Keeping the lights on and staying in touch when the grid and the phone towers are down. Solar, batteries, generators, 12 V wiring, UHF CB, ham radio and emergency beacons. In Australia, 230 V fixed wiring is licensed work: this book tells you what you can do yourself and where to call an electrician.',
  chapters: [
{ id: 'basics', icon: '💡', t: 'Electricity basics: volts, amps, watts', k: 'ohms law volts amps watts resistance ac dc current power energy watt hours amp hours',
body: `<ul>
<li><b>Volts (V)</b> are the push. Car and camping gear: 12 V or 24 V DC. Houses in Australia: 230 V AC at 50 Hz.</li>
<li><b>Amps (A)</b> are how much flows. Thicker wire is needed for more amps.</li>
<li><b>Watts (W)</b> are the work done: <b>watts = volts × amps</b>. A 60 W fridge on 12 V draws 5 A.</li>
<li><b>Watt-hours (Wh)</b> are energy: watts × hours. A 60 W fridge running a third of the time uses about 480 Wh a day.</li>
<li><b>Amp-hours (Ah)</b> are battery size at its voltage: 100 Ah at 12 V is about 1,200 Wh.</li>
<li><b>Ohm's law:</b> volts = amps × resistance (ohms). Use it to work out current and wire losses.</li>
<li><b>AC</b> (alternating current) comes from the grid, generators and inverters. <b>DC</b> (direct current) comes from batteries and solar panels.</li>
</ul>
<img class="fig" src="img/fig_triangles.svg" alt="Ohms law and power triangles">
<div class="danger"><b>What kills:</b> current through the body. 230 V AC can kill. Solar panel strings can be several hundred volts DC even in weak sunlight and can't be switched off by covering them. Big batteries can deliver thousands of amps into a short circuit and burn or explode. Treat all of them with respect.</div>
<div data-calc="ohm"></div>` },
{ id: 'law', icon: '⚖️', t: 'What you can and can\'t do yourself (Australia)', k: 'licensed electrician legal diy extra low voltage elv fixed wiring solar accreditation',
body: `<div class="law"><b>The law in every Australian state and territory:</b> work on 230 V fixed wiring, switchboards, power points, light fittings, hard-wired appliances and connecting anything to the grid must be done by a <b>licensed electrician</b>. Doing it yourself is illegal, can void your insurance, and kills people every year.</div>
<h3>Usually fine to do yourself</h3>
<ul><li>Extra-low voltage (ELV) work: under 50 V AC or 120 V DC. That covers 12 V and 24 V vehicle, caravan, boat and small solar systems.</li>
<li>Plugging in appliances and portable gear, using an approved generator with its own outlets.</li>
<li>Resetting a tripped safety switch (RCD) or circuit breaker, replacing a light globe.</li></ul>
<h3>Call a licensed pro</h3>
<ul><li>Anything on 230 V wiring, including adding a power point, moving a light, or repairing a 230 V lead or plug (in most states this is licensed work too).</li>
<li>Connecting a generator to a house: it needs a proper inlet and changeover switch fitted by an electrician.</li>
<li>Grid-connected or large off-grid solar and battery systems: designed and installed by accredited installers (Solar Accreditation Australia) and an electrician.</li>
<li>Solar arrays above 120 V DC.</li></ul>
<div data-flow="diy"></div>
<p>See <a href="books.html#pro/electrical">Call a licensed pro: electrical</a>.</p>` },
{ id: 'batteries', icon: '🔋', t: 'Batteries: types, charging and care', k: 'lithium lifepo4 agm lead acid flooded deep cycle depth of discharge bms charging storage battery fire',
body: `<table><tr><th>Type</th><th>Use down to</th><th>Life (cycles)</th><th>Notes</th></tr>
<tr><td>Flooded lead-acid (wet cell)</td><td>50%</td><td>300 to 800</td><td>Cheap. Top up with distilled water. Vents hydrogen: ventilate.</td></tr>
<tr><td>AGM / gel</td><td>50%</td><td>500 to 1,000</td><td>Sealed, no top-ups. Heavy. Hates being left flat.</td></tr>
<tr><td>Lithium iron phosphate (LiFePO4)</td><td>10 to 20%</td><td>2,000 to 5,000+</td><td>Light, steady voltage, safest lithium type. Needs a built-in battery management system (BMS). Don't charge below 0°C.</td></tr>
<tr><td>Other lithium (power tools, e-bikes)</td><td>20%</td><td>500 to 1,500</td><td>Fire risk if damaged, cheap or badly charged.</td></tr></table>
<ul>
<li>Use the charger profile for the battery type. A lead-acid charger can damage lithium and the other way round.</li>
<li>Store lead-acid fully charged. Store lithium at about 50 to 60%.</li>
<li>Keep terminals clean and tight. Loose terminals heat up and melt.</li>
<li>Fuse every battery positive close to the terminal.</li>
<li>Lithium battery fires (e-bikes, scooters, power tools) are rising fast in Australia. Charge on a hard surface, not overnight in a bedroom or exit path, and use the original charger. A swollen, hot or hissing battery: get everyone out and call 000.</li>
</ul>
<img class="fig" src="img/fig_battbank.svg" alt="Batteries in series and parallel">
<div data-calc="runtime"></div>` },
{ id: 'solar', icon: '☀️', t: 'Solar: panels, controllers and sizing', k: 'solar panel mppt pwm controller inverter peak sun hours off grid portable blanket',
body: `<h3>The parts</h3>
<ul><li><b>Panels:</b> rigid panels last 25+ years. Folding blankets are light but less tough. Watts on the label are best-case: expect 70 to 80% in real life.</li>
<li><b>Controller:</b> stops the battery overcharging. <b>MPPT</b> controllers get 10 to 30% more power than <b>PWM</b>, especially in cold or with long cables.</li>
<li><b>Battery:</b> stores the day's power for night.</li>
<li><b>Inverter:</b> turns 12 V DC into 230 V AC. Pure sine wave for anything sensitive. A 230 V inverter output is dangerous like mains power.</li></ul>
<h3>Getting the most</h3>
<ul><li>Face panels north, tilted at about your latitude (around 30° for most of Australia). Move portable panels through the day.</li>
<li>Any shade on part of a panel can cut the whole panel's output a lot.</li>
<li>Keep them clean: dust and bird droppings cost power.</li>
<li>Heat reduces output. Allow airflow behind panels.</li></ul>
<img class="fig" src="img/fig_solartilt.svg" alt="Solar panel facing north and tilted">
<h3>Sizing</h3>
<p><b>Peak sun hours</b> (PSH) are the hours of full-strength sun a day. Roughly: southern Australia winter 2 to 3, summer 6 to 7; northern Australia 5 to 6 most of the year.</p>
<div data-calc="solar"></div>
<div data-calc="powerbudget"></div>` },
{ id: 'twelve', icon: '🚐', t: '12 V systems: vehicles, caravans, camps', k: '12v dual battery dc dc charger isolator cable size voltage drop fuse anderson plug merit cigarette socket',
body: `<ul>
<li><b>Dual battery:</b> a second (house) battery runs the fridge and lights so the start battery stays full. Modern cars with smart alternators need a <b>DC-DC charger</b>, not a simple isolator.</li>
<li><b>Cable size:</b> long runs lose voltage. A fridge at the end of thin cable will cut out. Aim for less than 3% voltage drop (5% at most). Use the calculator below.</li>
<li><b>Fuses:</b> fuse every positive wire as close to the battery as you can, sized for the wire (the fuse protects the wire, not the gear).</li>
<li><b>Connectors:</b> Anderson plugs for big loads, Merit or Hella sockets for small ones. Cigarette lighter sockets are unreliable above about 8 A.</li>
<li><b>Earth:</b> run a proper negative wire back to the battery. Chassis earths corrode.</li>
<li><b>Crimp, don't twist:</b> use the right crimp tool, heat-shrink, and support cables every 300 mm. Protect cables through metal holes with grommets.</li>
</ul>
<img class="fig" src="img/fig_12v.svg" alt="12 V camp power layout with fuses">
<div data-calc="vdrop"></div>` },
{ id: 'meter', icon: '📟', t: 'Using a multimeter and finding faults', k: 'multimeter test voltage continuity fault finding short circuit battery test',
body: `<ul>
<li><b>Battery voltage</b> (rested, no load for an hour): lead-acid 12.7 V = full, 12.2 V = about half, under 12.0 V = flat. Lithium sits around 13.2 to 13.4 V for most of its range, so voltage alone says little; use a battery monitor (shunt).</li>
<li><b>Charging:</b> engine running, 13.8 to 14.6 V at the battery means the alternator is charging.</li>
<li><b>Voltage drop test:</b> measure across a cable or connection with the load running. More than about 0.2 V across one connection means it's bad.</li>
<li><b>Continuity:</b> power OFF, beep test for broken wires and blown fuses.</li>
<li><b>Fault finding:</b> work from the battery out. Find the last point that has voltage and the first that doesn't: the fault is between them.</li>
</ul>
<div class="warn">Only use a meter on 230 V if you're trained and the meter is rated (CAT III or better). This book's fault finding is for 12 V and 24 V.</div>` },
{ id: 'genset', icon: '🔌', t: 'Generators: choosing and using safely', k: 'generator inverter generator carbon monoxide backfeed changeover switch earthing sizing fuel',
body: `<div class="danger"><b>Carbon monoxide kills.</b> Never run a generator inside, in a garage (even with the door open), under a house, or near windows, tents or caravans. Put it at least 6 m away from doors, windows and vents, exhaust pointing away.</div>
<div class="danger"><b>Never "backfeed" a house</b> with a double-ended plug lead into a power point. It can electrocute you, your family or line workers fixing the grid, and burn the house. A licensed electrician must fit a generator inlet and changeover switch.</div>
<ul>
<li><b>Inverter generators</b> are quieter, use less fuel at low load, and give clean power for electronics.</li>
<li><b>Sizing:</b> add up what you'll run at once, and allow for start-up surges (fridges, pumps, compressors can need 3 times their running watts to start).</li>
<li>Use heavy-duty outdoor extension leads, fully unrolled, and keep plugs out of water.</li>
<li>Let it cool before refuelling. Store fuel away from it.</li>
<li>Run it monthly for 20 minutes under some load. Change oil as the manual says (often after the first 20 hours, then every 50 to 100).</li>
</ul>
<img class="fig" src="img/fig_genset.svg" alt="Generator distance from buildings">
<div data-calc="gensize"></div>` },
{ id: 'pumps', icon: '🚿', t: 'Pumps: transfer, fire and bore pumps', k: 'pump fire pump transfer pump priming foot valve suction lift impeller bore solar pump windmill bushfire hose storz',
body: `<p>Pumps move water for stock, gardens, firefighting and the house. For water quality and supply, see <a href="xapp:2/books.html#water">Food, Water &amp; Health</a>. This page is the machine side.</p>
<h3>Types</h3>
<ul><li><b>Centrifugal (impeller) pumps:</b> most petrol transfer and fire pumps. Lots of water, but they can't pull air: they must be primed (full of water) before starting.</li>
<li><b>Twin-impeller (high pressure) fire pumps:</b> lower flow, much higher pressure, for long hoses and spraying roofs.</li>
<li><b>Submersible bore pumps:</b> sit down the bore, push water up. Often solar-powered now.</li>
<li><b>Windmills:</b> pump rods drive a piston pump down the bore. Grease the head, check the leathers (seals) and rods every year.</li></ul>
<h3>Suction and priming</h3>
<ul><li>A pump can <b>pull</b> water up only about 7 m in theory, and in practice 3 to 6 m. Put the pump as close to the water level as you can. It can <b>push</b> water up much higher.</li>
<li>Use a stiff suction hose (it won't collapse) with a <b>foot valve</b> and strainer on the end, every joint airtight.</li>
<li>Fill the pump body through the priming plug, close it, start. No water in 30 seconds: stop, check for air leaks, re-prime. Running dry ruins the seals.</li></ul>
<h3>Bushfire pump</h3>
<ul><li>Keep a dedicated firefighting water supply (state fire services often suggest 5,000 to 10,000 L or more, check yours), with metal fittings and a fire brigade fitting (often a Storz coupling) so the brigade can use it.</li>
<li>Petrol or diesel engine, not mains electric (power fails in fires). Shield the pump and hoses from radiant heat.</li>
<li>25 mm hoses that reach every side of the house. Start and run it monthly in fire season.</li></ul>
<p>Engine care is the same as any small engine: see <a href="books.html#land/small">Small engines</a>.</p>` },
{ id: 'outage', icon: '🕯️', t: 'Power out at home: what to do', k: 'blackout power outage cut storm fallen power lines life support fridge food',
body: `<ol>
<li><b>Fallen power lines:</b> stay at least 10 m away (further if the ground is wet) and keep others away. Call 000 and your electricity network. Assume every fallen line is live.</li>
<li>Check whether it's just you: look at neighbours, the network's outage map. If only you, check your switchboard: a tripped safety switch may be the cause (turn everything off, reset, then turn on one by one to find the fault).</li>
<li>Turn off and unplug sensitive gear so the surge when power returns doesn't hurt it. Leave one light on to know when it's back.</li>
<li>Keep the fridge and freezer shut. A full freezer keeps food frozen for about 24 to 48 hours. For food safety see <a href="xapp:2/books.html#keep">Food, Water &amp; Health</a>.</li>
<li>Torches and lanterns, not candles if you can (fire risk). Never bring a barbecue, camp stove or generator indoors.</li>
<li>Medical equipment at home: register with your electricity retailer as a <b>life support</b> customer and have a backup plan.</li>
<li>Check on neighbours, especially older people.</li>
</ol>
<div data-list="outagekit"></div>` },
{ id: 'uhf', icon: '📻', t: 'UHF CB radio: channels and use', k: 'uhf cb radio channel 5 35 emergency channel 40 truckies 10 4wd 18 caravans repeater duplex 80 channel handheld',
body: `<p>UHF CB is free to use in Australia (no licence needed, under ACMA's class licence). Every 4WD, truckie, farmer and caravanner should have one.</p>
<table><tr><th>Channel</th><th>Use</th></tr>
<tr><td><b>5 and 35</b></td><td><b>Emergency only</b> (5 is the duplex repeater channel, 35 its input). Do not count on anyone listening. Call 000 if you have any phone signal.</td></tr>
<tr><td>11</td><td>Calling channel: make contact, then move to another channel</td></tr>
<tr><td>10</td><td>4WD clubs, convoys and national parks</td></tr>
<tr><td>18</td><td>Caravans and campers</td></tr>
<tr><td>40</td><td>Highways and trucks (road channel)</td></tr>
<tr><td>22, 23</td><td>Data and telemetry only: no voice</td></tr>
<tr><td>61 to 63</td><td>Reserved: don't use</td></tr>
<tr><td>1 to 8 and 41 to 48</td><td>Repeater outputs: use "duplex" mode for repeaters; avoid simplex chat here</td></tr></table>
<ul>
<img class="fig" src="img/fig_repeater.svg" alt="How a UHF repeater works">
<li><b>Range:</b> handhelds a few km; car radio with a good antenna 5 to 20 km on flat ground; much more from hills or through a repeater (often 50 km or more).</li>
<li>Buy an 80-channel radio. An older 40-channel one still talks on the main 40 channels, and the radio authority (ACMA) still lists those channels in its rules.</li>
<li>Antenna: high and clear. Low-gain (3 dB) for hills, high-gain (6 to 9 dB) for flat open country.</li>
<li>Talk: press, wait a second, speak, let go. Keep it short. Use your vehicle or call name.</li>
<li><b>Emergency call:</b> channel 5 duplex (or 35, or simplex 5 out of repeater range). "Emergency, emergency, emergency, this is ..." Give location, problem and people. If no answer, try channel 40 and anyone else listening.</li>
</ul>` },
{ id: 'procedure', icon: '🗣️', t: 'Radio procedure and the phonetic alphabet', k: 'phonetic alphabet alpha bravo charlie radio procedure over out roger say again spelling numbers',
body: `<h3>How to talk on any radio</h3>
<ol><li>Listen first. Don't talk over others.</li><li>Think what you'll say, press, wait a second, then speak across the microphone (not into it), steady and clear.</li><li>"[Who you're calling], this is [you]." Then the message. Let go.</li><li>Short and plain. Numbers digit by digit: "one five three", not "a hundred and fifty-three".</li></ol>
<table><tr><th>Word</th><th>Means</th></tr>
<tr><td>Over</td><td>I've finished, your turn</td></tr><tr><td>Out</td><td>Conversation finished (never "over and out")</td></tr>
<tr><td>Roger</td><td>Message received</td></tr><tr><td>Wilco</td><td>Will comply</td></tr>
<tr><td>Say again</td><td>Repeat please</td></tr><tr><td>Affirm / Negative</td><td>Yes / No</td></tr>
<tr><td>Standby</td><td>Wait</td></tr><tr><td>Mayday / Pan pan</td><td>Life in danger / urgent</td></tr></table>
<h3>Phonetic alphabet</h3>
<table><tr><td>A Alpha</td><td>B Bravo</td><td>C Charlie</td><td>D Delta</td></tr>
<tr><td>E Echo</td><td>F Foxtrot</td><td>G Golf</td><td>H Hotel</td></tr>
<tr><td>I India</td><td>J Juliett</td><td>K Kilo</td><td>L Lima</td></tr>
<tr><td>M Mike</td><td>N November</td><td>O Oscar</td><td>P Papa</td></tr>
<tr><td>Q Quebec</td><td>R Romeo</td><td>S Sierra</td><td>T Tango</td></tr>
<tr><td>U Uniform</td><td>V Victor</td><td>W Whiskey</td><td>X X-ray</td></tr>
<tr><td>Y Yankee</td><td>Z Zulu</td><td>9 Niner</td><td>0 Zero</td></tr></table>
<p>Give locations in a form rescuers can use: GPS coordinates (read from your phone's compass or maps app), or a distance and direction from a named place ("5 km north of the Smith Creek crossing on the Gibb River Road").</p>` },
{ id: 'inverter', icon: '🔁', t: 'Inverters: 12 V to 230 V', k: 'inverter pure sine modified sine sizing 230v from battery surge cable fuse',
body: `<ul>
<li><b>Pure sine wave</b> inverters give clean power for everything; cheap <b>modified sine</b> ones can damage chargers, fridges, motors and medical gear.</li>
<li><b>Size:</b> the inverter's continuous rating must cover everything running at once; motors need about 3 times their running watts to start.</li>
<li><b>Battery current is huge:</b> 1,000 W at 12 V is about 90 A, plus losses. Use short, thick cables (often 35 to 50 mm² or more), a proper fuse or breaker close to the battery, and a battery big enough to supply it.</li>
<li>Inverters waste 10 to 20 W just switched on: turn them off when not needed.</li>
<li>The output is as dangerous as mains power. Plug appliances directly into the inverter's own outlets with an RCD-protected inverter; connecting an inverter to fixed house or caravan wiring is work for a licensed electrician.</li>
<li>Keep it cool, dry and ventilated, and away from where batteries vent gas.</li>
</ul>
<div data-calc="ohm"></div>` },
{ id: 'ham', icon: '🗼', t: 'Ham (amateur) radio', k: 'ham amateur radio licence foundation standard advanced callsign hf vhf wia acma morse long distance',
body: `<p>Amateur radio lets you talk across the state or the world without phone towers, using HF (long distance) and VHF/UHF (local). Hams also help in disasters.</p>
<ul>
<li><b>Licence:</b> you need a qualification and a callsign. Levels are <b>Foundation</b> (basic, low power, some bands), <b>Standard</b> and <b>Advanced</b> (full power, all bands). Exams are run by ACMA-approved assessors, mostly through the Wireless Institute of Australia (WIA) and local clubs.</li>
<li><b>Bands:</b> 80 m and 40 m for state-wide contacts (40 m by day, 80 m at night), 20 m for overseas, 2 m and 70 cm for local and repeaters.</li>
<li><b>HF antennas</b> can be a simple wire dipole strung between trees: length in metres ≈ 143 ÷ frequency in MHz (for the whole dipole).</li>
<li>Solar and battery power makes a ham station work in a blackout.</li>
<li><b>Morse code</b> is no longer needed for a licence, but it still gets through when voice can't.</li>
<li>Join a local club: they'll lend gear, train you and run the exam.</li>
</ul>
<img class="fig" src="img/fig_dipole.svg" alt="Wire dipole antenna">
<div class="law">Only licensed amateurs may transmit on amateur bands (except in a genuine emergency to save life, when anyone may call for help on any radio). Listening is legal for anyone.</div>
<div data-calc="dipole"></div>` },
{ id: 'windhydro', icon: '🌬️', t: 'Wind and small hydro power', k: 'wind turbine micro hydro water wheel stream power off grid generator',
body: `<h3>Small wind turbines</h3>
<ul><li>Only worth it where the wind is steady (coasts, open ridges, the south in winter). Most backyards are too sheltered.</li>
<li>Height matters: a turbine needs clean wind, at least 9 m above anything within 150 m. Towers need engineering and often council approval.</li>
<li>They pair well with solar: windy, cloudy winter days fill the gap.</li>
<li>They need a proper controller with a "dump load" so the turbine can't over-speed when the battery is full. Use the furl or brake in storms.</li></ul>
<h3>Micro-hydro</h3>
<ul><li>A creek that falls steeply can make power day and night. Power (watts) ≈ fall (metres) × flow (litres a second) × 5 (allowing for losses).</li>
<li>Example: 20 m of fall and 5 L a second ≈ 500 W, all day, every day: 12 kWh a day, more than most houses use.</li>
<li>Measure flow in the driest month with a bucket and a stopwatch.</li>
<li>Taking water from a creek usually needs a water licence or permit from the state, and fish passage and environmental flows must be kept.</li></ul>
<div data-calc="hydro"></div>
<p>As with solar, anything over 50 V AC or 120 V DC, or connected to the house, goes through a licensed electrician.</p>` },
{ id: 'beacons', icon: '🛰️', t: 'Beacons, satellite and long-range comms', k: 'plb epirb satellite messenger sat phone inreach spot hf radio vks737 starlink phone satellite sms',
body: `<ul>
<li><b>PLB</b> (personal locator beacon, 406 MHz with GPS): the last-resort "come and get me". Register it free with AMSA. Only set it off in a real emergency (life or serious injury). Keep it on your body, not in the car.</li>
<li><b>EPIRB:</b> the boat version, floats and switches on in water.</li>
<li><b>Satellite messengers:</b> two-way text and SOS through satellites, with a subscription. Good for "we're OK, running late" messages that stop needless searches.</li>
<li><b>Satellite phones:</b> voice anywhere with a clear sky view. Expensive per minute.</li>
<li><b>Phone satellite texting:</b> newer phones and some Australian networks offer satellite messaging. Check what yours supports before relying on it.</li>
<li><b>HF radio networks:</b> the outback HF network (such as VKS-737) still runs for travellers with an HF set and membership.</li>
<li><b>Starlink and similar:</b> internet anywhere with power and sky view; great at camp, but not a beacon.</li>
</ul>
<div class="tip">Best remote kit: a UHF CB for nearby people, a PLB for life-or-death, and a satellite messenger for everything in between.</div>` },
{ id: 'repair', icon: '🧯', t: 'Simple electrical repairs (low voltage)', k: 'repair fuse replace soldering crimp heat shrink broken wire torch lamp fix',
body: `<ul>
<li><b>Blown fuse:</b> replace with the same rating. If it blows again, there's a fault: find it. Never fit a bigger fuse or a nail.</li>
<li><b>Broken 12 V wire:</b> cut back to bright copper, join with a butt crimp or solder, cover with heat-shrink. Same size wire or bigger.</li>
<li><b>Soldering:</b> clean, heat the wire (not the solder), let solder flow in, don't move it while it sets. Use crimps on vehicles (vibration cracks solder joints).</li>
<li><b>Corroded terminals:</b> disconnect, clean with baking soda and water (for lead-acid) and a wire brush, rinse, dry, refit, coat with grease.</li>
<li><b>Torches and lanterns:</b> most faults are batteries, contacts (clean with an eraser) or a loose switch.</li>
<li><b>230 V appliances and leads:</b> don't open or repair them unless you're licensed. Replace damaged leads. Workplaces need test and tag.</li>
</ul>` }
  ]
});
