/* startgroup.js (SK Pro, 18 Nov 2026): new guide for SK People & Groups.
   Starting a group of 1 to 70 people with no government: the first 72 hours, the first 30 days, the first year,
   roles, rosters, taking people in. Written in our own words. Sources named per chapter. */
Book.add({
  id: 'startgroup', title: 'Starting a group', icon: 'people',
  sub: 'The first 72 hours, 30 days and year, for 1 to 70 people',
  intro: 'What to do, in what order, when the systems stop and people have to rely on each other. Each chapter starts with a quick answer, then the full guide, then what changes for one person, about 10, and up to 70.',
  chapters: [

  { id: 'first72', icon: 'clock', t: 'The first 72 hours',
    k: 'first three days priorities emergency headcount water shelter injuries take stock plan meeting',
    q: 'In order: get everyone safe and accounted for, treat injuries, secure water, get warm and dry, then take stock of food, fuel, medicine and tools. Hold one short meeting a day. Do not make big moves in the first night unless staying is dangerous.',
    body: `
<h3>Why the order matters</h3>
<p>In the first days after a disaster, people die from injuries left untreated, from cold or heat, from bad water and from panicked decisions made in the dark. Food matters far less: a healthy adult lasts weeks without it. So the first 72 hours are about people, water and shelter, in that order, then about knowing what you have.</p>
<h3>Hour 0 to 6: people</h3>
<ol><li><b>Headcount.</b> Who is here, who is missing, who is hurt. Write it down. Name one person to keep the list.</li>
<li><b>Danger check.</b> Fire, gas, flood water, damaged buildings, downed power lines, fallout. Move everyone away from anything that can still kill.</li>
<li><b>Injuries.</b> Worst first: not breathing, bleeding badly, unconscious, burns, broken bones. First aid steps are in SK Survive &amp; Hunt.</li>
<li><b>Warm, dry and together.</b> Cold kills faster than hunger. Get everyone under cover, out of wet clothes, off cold ground.</li>
<li><b>One leader for now.</b> Somebody has to decide. Pick the calmest capable person for the next 72 hours only. Say out loud that it is temporary.</li></ol>
<h3>Hour 6 to 24: water and safety</h3>
<ul><li><b>Water first.</b> Fill every bath, bucket and bottle while taps still run. Count the litres. Ration at 3 litres to drink per person a day until you have a source. Treat anything from outside (see Water in SK Food, Water &amp; Health).</li>
<li><b>Toilet.</b> Set one up away from water and food on day one: a bucket with a lid and sawdust or soil, or a pit at least 30 metres from any water. Gastro spreads faster than anything else in a crowded house.</li>
<li><b>Night watch.</b> One person awake at all times, in 2 to 3 hour shifts. Not for fighting: to notice fire, intruders, someone getting sicker.</li>
<li><b>Keep quiet about supplies.</b> Do not tell neighbours or strangers what you hold yet.</li></ul>
<h3>Day 2 to 3: take stock and plan</h3>
<ol><li><b>Count everything:</b> water in litres, food in days (see Records and rations), fuel, medicines, batteries, tools, vehicles.</li>
<li><b>Find out what happened.</b> Radio (ABC local radio is the emergency broadcaster in Australia), neighbours, a careful look around. Write down what you know and what is rumour.</li>
<li><b>Decide: stay or go.</b> Stay if you have water, shelter and no direct danger. Go early, by daylight, with a destination, if any of those fails.</li>
<li><b>First group meeting.</b> 15 minutes, standing up. What happened, what we have, the plan for the next 7 days, who does what. Agree the next meeting time.</li></ol>
<h3>Common mistakes</h3>
<ul><li>Spending the first day gathering food while nobody fills water containers.</li>
<li>Everyone awake all night, then nobody can think on day two.</li>
<li>Arguing about who is in charge for the long term before the immediate danger is over.</li>
<li>Eating the best food first. Eat what spoils first: fridge, then freezer, then fresh, then stores.</li></ul>`,
    scale: { 1: '<p>Alone: write your own list, tell someone where you are if any phone works, and set a time to leave if things are no better. Sleep in short blocks.</p>',
      10: '<p>About 10: one leader, one person on headcount and first aid, one on water, one on stock-taking, and a watch roster of 2-hour shifts.</p>',
      70: '<p>Up to 70: split into households of 6 to 10 with a head each. Leaders of households meet twice a day. One central list of people, one central water and medicine store, and a written roster from day one.</p>' },
    src: 'Australian Red Cross, Emergency REDiPlan; NSW SES and state emergency service household planning guides; Sphere Handbook 2018; ANZCOR guidelines (first aid priorities)' },

  { id: 'first30', icon: 'sun', t: 'The first 30 days',
    k: 'first month routine roster water source food plan sanitation work days settle',
    q: 'Turn the emergency into a routine. A daily timetable, a written roster for water, cooking, cleaning, watch and care of the sick. Find a lasting water source, set up a proper toilet and washing area, start a garden, and move from one emergency leader to a small council.',
    body: `
<h3>What changes after day 3</h3>
<p>The emergency becomes a way of life. Groups that survive the first month do it with routine, fair work and clean water. Groups that fail run out of water, get sick, or fall out over who does the work.</p>
<h3>Week 1: routine</h3>
<ul><li><b>A daily timetable:</b> same wake time, meals, work blocks, rest, meeting, lights out. Routine lowers fear and conflict.</li>
<li><b>A written roster</b> for water, cooking, washing up, toilets, watch, child care and care of the sick. Rotate the unpleasant jobs.</li>
<li><b>Hygiene station:</b> hand washing with soap at the toilet and the kitchen. This one habit prevents most of the illness that kills groups.</li>
<li><b>Lasting water:</b> roof catchment into tanks, a creek with treatment, a bore. Measure how much it gives.</li></ul>
<h3>Week 2: food and skills</h3>
<ul><li><b>Food plan:</b> how many days you hold (stores ÷ people ÷ daily ration). Start rationing early, not late.</li>
<li><b>Garden and animals:</b> fast greens and potatoes now. Hens if you can get them.</li>
<li><b>Skills register:</b> list what everyone can do (see Teaching and skills). Put people where they are strongest.</li></ul>
<h3>Week 3 to 4: organise for the long haul</h3>
<ul><li><b>From one leader to a council</b> of 3 to 5 people (see Rules and justice). The emergency leader steps back on the agreed date.</li>
<li><b>Write the group's rules</b> on one page and read them out. Everyone agrees or leaves.</li>
<li><b>Map the area:</b> water, shelter, food sources, hazards, neighbours, roads, and where to go if you must leave.</li>
<li><b>Contact neighbours</b> carefully: trade and mutual help make everyone safer.</li></ul>
<h3>Check at day 30</h3>
<table><tr><th>Ask</th><th>Good</th><th>Act now if</th></tr>
<tr><td>Water</td><td>A lasting source, treated, 15 L a person a day</td><td>Still living on stored water</td></tr>
<tr><td>Food</td><td>90 days or more in hand, a garden started</td><td>Under 30 days</td></tr>
<tr><td>Health</td><td>Nobody with diarrhoea, toilets clean</td><td>Two or more sick with the same thing</td></tr>
<tr><td>Work</td><td>Roster followed, no one doing double</td><td>The same few people doing everything</td></tr>
<tr><td>Morale</td><td>Meetings short, people laugh</td><td>Secrets, private stores, shouting</td></tr></table>`,
    scale: { 1: '<p>Alone, routine is even more important: a written day plan, a weekly goal, and contact with at least one other person or group.</p>',
      10: '<p>About 10: one council of 3, a roster on the wall, a garden of about 1,000 m² started, two people who can do first aid.</p>',
      70: '<p>Up to 70: a council of 5, named people in charge of water, food, health, security and records, households as working teams, and a weekly all-group meeting.</p>' },
    src: 'Sphere Handbook 2018; UNHCR Emergency Handbook (camp coordination); WHO, Guide to sanitation and hygiene in emergencies' },

  { id: 'firstyear', icon: 'leaf', t: 'The first year',
    k: 'first year plan seasons self sufficiency food year round skills goals milestones',
    q: 'The first year is about getting through one full round of seasons without outside help: grow and store enough food for winter, keep water and sanitation reliable, keep people healthy, train two people for every key job, and agree how the group will run.',
    body: `
<h3>The milestones</h3>
<table><tr><th>By</th><th>Aim</th></tr>
<tr><td>Month 2</td><td>Water reliable; toilets and washing working; garden producing greens</td></tr>
<tr><td>Month 3</td><td>Council and rules agreed; skills register done; records kept every day</td></tr>
<tr><td>Month 6</td><td>Staple crops in (potatoes, pumpkin, corn, beans); food store counted; firewood for winter cut and stacking</td></tr>
<tr><td>Month 9</td><td>Harvest stored: enough to reach next harvest; seed saved; two trained people per key job</td></tr>
<tr><td>Month 12</td><td>A full year's records; a plan for year 2 based on what actually happened</td></tr></table>
<h3>Key jobs that need two trained people each</h3>
<p>Water treatment, first aid and nursing, food growing, food preserving, cooking for the group, firewood and fuel, vehicle and machine repair, power, security and watch, records and stores, teaching children.</p>
<h3>What usually goes wrong in year one</h3>
<ul><li><b>The first winter.</b> Not enough firewood, stored food or warm clothes. Plan from month 3.</li>
<li><b>Burnout.</b> The capable few do everything and break. Enforce rest days.</li>
<li><b>One crop, one source, one person.</b> Anything with a single point of failure fails.</li>
<li><b>Slow drift into private stores and cliques.</b> Keep records open and meetings regular.</li></ul>`,
    scale: { 1: '<p>Alone, a year without others is very hard. Make joining or forming a group a goal for the first year.</p>',
      10: '<p>About 10 can reach year two with a good garden, hens, roof water and one working vehicle.</p>',
      70: '<p>Up to 70 needs field crops, animals, a workshop, a school and a sick bay by the end of the year. See the other SK apps for each.</p>' },
    src: 'FAO, crop calendars and home food production guides; Sphere Handbook 2018' },

  { id: 'roles', icon: 'worker', t: 'Who does what: roles and rosters',
    k: 'roles jobs roster rota leader council water food health security records rotate fair work hours',
    q: 'Name one person responsible for each key area (water, food, health, security, records, children, repairs) and a backup. Put everyday chores on a written roster that rotates. Everyone able-bodied works about 6 hours a day on group work, with one rest day a week.',
    body: `
<h3>Areas and what each one covers</h3>
<table><tr><th>Area</th><th>Covers</th></tr>
<tr><td>Water</td><td>Source, treatment, storage, testing, toilets and washing</td></tr>
<tr><td>Food</td><td>Garden, animals, stores, rations, cooking</td></tr>
<tr><td>Health</td><td>First aid, sick bay, medicines, hygiene checks</td></tr>
<tr><td>Security</td><td>Watch roster, gate, visitors, fire watch</td></tr>
<tr><td>Records</td><td>People list, stores ledger, decisions log, map</td></tr>
<tr><td>Children</td><td>Care, lessons, safety</td></tr>
<tr><td>Repairs and power</td><td>Tools, machines, vehicles, power, fuel</td></tr></table>
<h3>Making a roster that works</h3>
<ol><li>List every recurring job and how many hours it takes a day.</li>
<li>Add them up. Divide by the number of able people. That is each person's share.</li>
<li>Rotate the unpleasant jobs (toilets, washing up, night watch) weekly so nobody is stuck.</li>
<li>Pin it up. Swaps are allowed but must be written on it.</li>
<li>Review it at the weekly meeting.</li></ol>
<p>Use the Work and watch roster tool in this app to keep it on the phone too.</p>
<h3>Fairness rules that prevent most fights</h3>
<ul><li>Everyone who can work, works. Those who cannot (the very old, very young, sick, nursing mothers) are cared for without complaint.</li>
<li>Leaders do roster jobs too.</li>
<li>Hours are written down. Disputes about who does more are settled by the record, not by memory.</li></ul>`,
    scale: { 1: '<p>Alone, write your own daily list and do the hardest job first while you are fresh.</p>',
      10: '<p>About 10: most people cover two areas. Leaders of areas are also on the roster.</p>',
      70: '<p>Up to 70: each area has a lead and a team. Households take whole jobs for a week at a time.</p>' },
    src: 'UNHCR Emergency Handbook; community emergency planning guides from Australian state emergency services' },

  { id: 'newcomers', icon: 'arrow', t: 'Taking people in, and people leaving',
    k: 'newcomers strangers join group trial period quarantine skills leaving expel',
    q: 'Decide your rules for newcomers before anyone turns up. Meet strangers at the gate, not inside. A trial period of 2 to 4 weeks, a separate sleeping area for the first 10 to 14 days, a health check, and a clear list of what they must agree to. People who leave go with their own things and a fair share.',
    body: `
<h3>Before anyone arrives</h3>
<ul><li>Agree how many more people your water, food and shelter can support. Write the number down.</li>
<li>Agree who can say yes: the council, not whoever answers the gate.</li>
<li>Agree what newcomers must accept: the rules, the roster, sharing what they bring.</li></ul>
<h3>At the gate</h3>
<ol><li>Two people meet them outside the main area. Others stay back and watch.</li>
<li>Ask: who are you, where from, what do you need, what can you do, are you sick or hurt, who else is with you.</li>
<li>Give water, and first aid if needed. That is basic decency and it costs little.</li>
<li>Do not show your stores or your numbers.</li>
<li>Take the request to the council. Give an answer within a day.</li></ol>
<h3>The trial period</h3>
<ul><li>Separate sleeping and eating area for 10 to 14 days (illness can be carried in).</li>
<li>Full share of work from day one.</li>
<li>A buddy from the group who shows them how things work.</li>
<li>At the end, the council decides: in, longer trial, or leave with supplies for a few days.</li></ul>
<h3>When people leave</h3>
<p>Anyone may leave. They take what they brought and a fair share of food for the road. People who are made to leave (see Rules and justice) are treated the same way, unless they stole or hurt someone.</p>`,
    scale: { 1: '<p>Alone, joining a group is usually the better choice. Offer skills, follow their rules, be patient with the trial.</p>',
      10: '<p>About 10: every newcomer is a large change. Take one household at a time.</p>',
      70: '<p>Up to 70: a newcomers area, a written intake form, and a set number you can take each season.</p>' },
    src: 'UNHCR Emergency Handbook (registration and reception); WHO guidance on quarantine for infectious disease' }
  ]
});
