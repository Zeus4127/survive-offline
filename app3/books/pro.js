Book.add({ id: 'pro', ski: 'phone', title: 'Call a licensed pro', icon: '📞', sub: 'Book 9', tile: 'Wiring, gas, asbestos, structural, permits',
  intro: 'Some jobs are against the law to do yourself in Australia, because mistakes cause deaths, house fires and long-term illness. These pages explain why, what you can safely do while you wait, and who to call.',
  chapters: [
{ id: 'electrical', icon: '⚡', t: 'Electrical: fixed wiring and 230 V', k: 'electrician licensed electrical work wiring switchboard power point shock',
body: `<div class="law">All electrical work on fixed wiring, switchboards, power points, lights, hard-wired appliances, generator connections and grid-connected solar must be done by a <b>licensed electrician</b> in every state and territory. Penalties are heavy and insurance may not pay.</div>
<h3>What you can do safely</h3>
<ul><li>Turn off the main switch, reset a safety switch, change a globe with the light switched off.</li>
<li>Unplug and stop using damaged leads and appliances.</li>
<li>Test your safety switches (RCDs) by pressing the test button every 3 months.</li>
<li>Extra-low voltage (12 V and 24 V) work: see <a href="books.html#power/twelve">12 V systems</a>.</li></ul>
<h3>Call an electrician (or 000) when</h3>
<ul><li>Someone gets a shock, even a small tingle from a tap or appliance. Call the network or an electrician: it can mean a dangerous fault. Badly shocked person: <b>call 000</b>; don't touch them until the power is off. First aid: <a href="xapp:1/survive.html#/g/firstaid">Survive &amp; Hunt</a>.</li>
<li>Burning smells, scorch marks, buzzing, or power points that are hot.</li>
<li>Safety switch keeps tripping.</li>
<li>Storm or flood water has reached wiring or the switchboard: don't turn power back on until an electrician checks it.</li></ul>
<p>Check a licence on your state regulator's website (for example Fair Trading, Energy Safe Victoria, the Electrical Safety Office).</p>` },
{ id: 'gas', icon: '🔥', t: 'Gas: LPG and natural gas', k: 'gas fitter lpg bottle leak smell natural gas appliance licensed gasfitter',
body: `<div class="law">Installing, moving or repairing gas pipes, appliances and fixed LPG cylinders is work for a <b>licensed gasfitter</b>. Caravan and RV gas systems also need a licensed gasfitter and a compliance plate or certificate in most states.</div>
<h3>Smell gas?</h3><ol><li>No flames, no switches (on or off), no phones in the room.</li><li>Turn off the gas at the meter or the cylinder valve if it's safe.</li><li>Open doors and windows, get everyone out.</li><li>From outside, call your gas distributor's emergency line or 000.</li></ol>
<h3>What you can do</h3>
<ul><li>Swap portable barbecue cylinders (in date: they must be re-tested every 10 years; the date is stamped on the collar).</li>
<li>Check hoses and fittings with soapy water: bubbles mean a leak. Never use a flame.</li>
<li>Store cylinders upright, outside, away from drains and ignition.</li>
<li>Never use outdoor gas heaters or barbecues inside a tent, caravan, house or garage: carbon monoxide.</li></ul>` },
{ id: 'asbestos', icon: '☠️', t: 'Asbestos', k: 'asbestos fibro cement sheet roof removal licensed removalist mesothelioma',
body: `<div class="danger">Asbestos fibres cause mesothelioma and other cancers decades later. There is no safe level. Australia banned it in 2003, but it is still in many buildings from before 1990: fibro walls, eaves, roofs, vinyl floors, pipe lagging, sheds, fences, and old car brake parts.</div>
<ul><li>If you're not sure, assume it's asbestos until a lab test says it isn't.</li>
<li><b>Don't</b> cut, drill, sand, grind, scrape, break or water-blast it. Don't sweep or vacuum the dust with a normal vacuum.</li>
<li>Painted, undamaged sheeting left alone is lower risk.</li>
<li>In most states you can remove only a small amount of bonded asbestos yourself (commonly up to 10 m²) following strict rules. Anything more, and any friable (crumbly) asbestos, needs a <b>licensed asbestos removalist</b>.</li>
<li>Damaged after a storm or fire: keep people away, wet it down gently, call your council or SafeWork for advice.</li>
<li>Disposal only at licensed sites.</li></ul>
<p>Good free guidance: asbestossafety.gov.au and your state's asbestos website.</p>` },
{ id: 'structural', icon: '🏗️', t: 'Structural work', k: 'structural engineer load bearing wall retaining wall builder licence footing deck',
body: `<div class="law">Removing load-bearing walls, retaining walls over set heights (often around 1 m), decks above set heights, big sheds, extensions and any house need engineering design, council or private certifier approval, and in most states a <b>licensed builder</b> for work over a set value.</div>
<ul><li>Signs of a structural problem: new cracks wider than a few millimetres, doors and windows suddenly sticking, sagging roof lines, leaning retaining walls, rotten posts or bearers. Get a building inspector or engineer.</li>
<li>After a storm, flood, earthquake or fire: don't go into a building that looks damaged until it's checked. Call the SES on <b>132 500</b> for storm and flood help.</li>
<li>Small non-structural builds you can do: garden sheds within exempt sizes, garden beds, low walls, fences within the rules, furniture. See <a href="books.html#build/plan">Build &amp; Make</a>.</li></ul>` },
{ id: 'plumbing', icon: '🚰', t: 'Plumbing, drainage and wastewater', k: 'plumber licensed plumbing septic drainage hot water',
body: `<div class="law">Connecting to mains water or sewer, hot water systems, septic and treatment systems and most drainage is licensed plumbing work. On-site wastewater systems need council approval.</div>
<ul><li>You can usually: change tap washers, clear a blocked trap, maintain garden irrigation after the backflow valve, and connect rainwater tanks to gardens.</li>
<li>Tanks connected to a house supply need a licensed plumber and often backflow prevention.</li>
<li>Water supply and treatment are covered in <a href="xapp:2/books.html#water">Food, Water &amp; Health</a>.</li></ul>
<h3>Plumbing emergencies you can handle</h3><ul><li><b>Burst pipe:</b> turn off at the main stop valve (usually at the water meter near the front boundary) and open a low tap to drain. Know where yours is before you need it.</li>
<li><b>Hot water leak:</b> turn off the cold supply valve to the heater and its power or gas. Then call a plumber.</li>
<li><b>Toilet overflowing:</b> turn the small isolation valve on the wall behind it clockwise.</li>
<li><b>Blocked drain:</b> a plunger first; a hand auger (drain snake) second. Don't mix chemical drain cleaners.</li>
<li><b>Sewer overflow outside:</b> keep people and pets away, it carries disease; call a plumber or your water authority.</li></ul>` },
{ id: 'permits', icon: '📝', t: 'Permits and approvals', k: 'council approval development application building permit planning certifier exempt development',
body: `<ul>
<li><b>Planning</b> (can you use the land this way?) and <b>building</b> approval (is the building safe and to code?) are separate steps.</li>
<li>Many small structures are exempt or "complying" if they meet set sizes, heights and setbacks. Each state publishes the rules (for example NSW's exempt and complying development codes).</li>
<li>Living in a shed, caravan or tiny house on your own land is controlled by council: some allow it for a set time while you build.</li>
<li>Bushfire-prone land needs a Bushfire Attack Level (BAL) assessment for new homes.</li>
<li>Clearing native vegetation, building near waterways and on heritage land have their own rules.</li>
<li>Call your council's duty planner before you start. It's free, and much cheaper than being told to pull a building down.</li>
</ul>` },
{ id: 'firearms', icon: '🚫', t: 'Things this app will never cover', k: 'not covered guns ammunition explosives silencers break in hot wire',
body: `<p>This app does not include, and never will include, instructions for:</p>
<ul><li>Making or modifying guns, ammunition, explosives or silencers. These are serious crimes in Australia and deadly in untrained hands.</li>
<li>Breaking into or hot-wiring vehicles. For your own vehicle see <a href="books.html#land/lockout">Locked out of your own vehicle</a>.</li></ul>
<p>Licensed firearm owners should follow their state's firearms laws and licensed dealers and gunsmiths. Hunting safety is in <a href="xapp:1/hunt.html#/home">Survive &amp; Hunt</a>.</p>` }
  ]
});
