/* daytoday.js (SK Pro, 18 Nov 2026): new guide for SK People & Groups: "Running the group day to day".
   Long-form chapters with example rosters, a staffing table, work crews, neighbours and alliances, moving the whole
   group, births, deaths and succession, and worked case studies. Second writing round: owner wants depth, not summaries.
   Written in our own words. */
Book.add({
  id: 'daytoday', title: 'Running the group day to day', icon: 'clock',
  sub: 'Routines, rosters, who does what at 10 and at 70, neighbours, moving, and hard cases worked through',
  intro: 'Starting a group and writing its rules are covered in the first two guides. This one is about the ordinary weeks that follow: who gets up when, how the work is shared, how many people each job really needs, how to live beside other groups, and what to do when the hard things happen.',
  chapters: [

  { id: 'routine', icon: 'clock', t: 'A daily and weekly routine that holds',
    k: 'routine daily timetable schedule week rest day bell wake meals work blocks night quiet hours rhythm',
    q: 'Fix the times that never move: wake, the morning meeting, meals, the end of work, quiet time and the change of watch. Work in two blocks with the heaviest jobs in the cool of the morning. One full rest day a week. A routine that everyone can recite removes a hundred small decisions and arguments a day.',
    body: `
<h3>Why routine matters more than it seems</h3>
<p>After a disaster people are frightened, grieving and tired, and every open question ("when do we eat, who is getting water, do I have to do that again") is one more weight. A fixed routine answers those questions before they are asked. It also makes problems visible: when breakfast is at 7 every day, everyone notices the morning it is not, and the missing person is looked for at once. Armies, ships, monasteries, shearing sheds and hospitals all run on bells and fixed times for the same reason: it lets tired people do hard things for a long time.</p>
<h3>A day that works in most seasons</h3>
<table><tr><th>Time</th><th>What</th><th>Notes</th></tr>
<tr><td>First light (about 5:30 to 6:30)</td><td>Wake. Fires lit, animals fed and let out, water checked</td><td>Morning watch wakes the cooks first</td></tr>
<tr><td>7:00</td><td>Breakfast</td><td>Hot, every day. Porridge and tea do more for morale than their calories.</td></tr>
<tr><td>7:30</td><td>Stand-up meeting, 10 to 15 minutes</td><td>See Meetings that take 15 minutes</td></tr>
<tr><td>7:45 to 11:30</td><td>First work block: heavy outdoor work</td><td>Digging, building, wood, water hauling, field work. A 15 minute break at 9:30.</td></tr>
<tr><td>8:30 to 11:30</td><td>School</td><td>See Teaching and passing on skills</td></tr>
<tr><td>11:30 to 1:30</td><td>Midday meal and rest</td><td>In hot weather stretch this to 3:00 and work later</td></tr>
<tr><td>1:30 to 5:00</td><td>Second work block: lighter and skilled work</td><td>Workshop, mending, food preserving, records, teaching apprentices, garden watering late</td></tr>
<tr><td>5:00</td><td>Tools cleaned and put away, animals in, water containers filled for the night</td><td>The day is not finished until the tools are back</td></tr>
<tr><td>6:00</td><td>Evening meal, all together</td><td>The main meal. News and thanks.</td></tr>
<tr><td>7:00</td><td>Free time: music, games, stories, washing, mending</td><td></td></tr>
<tr><td>8:30 or dark</td><td>Quiet time. Night watch begins.</td><td>Fires banked, lamps out except the watch</td></tr></table>
<h3>The week</h3>
<ul><li><b>Six working days and one rest day.</b> On the rest day only the essential jobs are done (water, animals, cooking, watch), by a rotating skeleton crew who take their rest day on another day.</li>
<li><b>A half day midweek</b> for washing clothes, cleaning living spaces and personal jobs. Groups that skip this find people doing those jobs during work time anyway, resentfully.</li>
<li><b>One evening for the weekly meeting,</b> the same evening every week.</li>
<li><b>One fixed day for the stores count</b> and for checking the water system, the fire gear and the first aid kit.</li></ul>
<h3>Signals</h3>
<p>Use one loud signal everyone knows: a bell, a length of steel pipe hung and struck, a whistle. Agree the codes and post them: one long ring for meals and meetings, a rapid continuous ring for fire or danger (everyone to their emergency place), three slow rings for "all clear". Practise the danger signal once a month so children know it without thinking.</p>
<h3>Seasons change the day</h3>
<ul><li><b>Summer and the north:</b> start at first light, stop outdoor work by 11, rest in shade until 3 or 4, work again until dusk. Heat illness takes people out for days; an early start costs nothing.</li>
<li><b>Winter and the south:</b> start later, one long work block through the warmest hours, indoor work (mending, tool making, teaching, spinning, records) in the long evenings.</li>
<li><b>Planting and harvest:</b> everyone works the fields for the days it takes, and school and other jobs stop. Say so in advance, feed people well, and mark the end with a feast.</li></ul>
<h3>Protecting sleep</h3>
<p>People who sleep badly make poor decisions, get sick and quarrel. Quiet time is a rule, not a suggestion. Night watch shifts are 2 hours, never more than 3. Whoever stood the midnight-to-2 or 2-to-4 watch starts work two hours later the next day, and this is written on the roster so nobody resents it. Babies, the sick and snorers are housed with thought for others. Nobody is woken at night except for a real emergency or their own watch.</p>
<h3>When the routine breaks</h3>
<p>It will, in the first storm, the first death, the first big argument. Return to it the next morning. The leader's job after any upset is to ring the bell at the usual time.</p>
<h3>Common mistakes</h3>
<ul><li>No rest day "until things are better". After three weeks people are making slow, dangerous mistakes and the work done per week falls.</li>
<li>Meals at whatever time the cook finishes. Fixed meal times are the frame the rest hangs on.</li>
<li>Working through the midday heat to look tough.</li>
<li>A routine only the leader knows. Write it up beside the roster.</li></ul>`,
    scale: { 1: '<p>Alone the routine is your backbone: fixed waking, eating and sleeping times, three jobs written for the day, one rest day. People alone who lose their routine often lose their will next.</p>',
      10: '<p>About 10: one timetable on the wall, one bell, everyone at the same meals and the same morning meeting.</p>',
      70: '<p>Up to 70: the same fixed times for all, but households run their own mornings and send their people to the work crews. Two meal sittings if the kitchen is small. A duty person each day rings the bell and keeps the time.</p>' },
    src: 'Our own words, drawing on shift-work and fatigue guidance from Safe Work Australia and on camp management practice in the UNHCR Emergency Handbook' },

  { id: 'rosters', icon: 'list', t: 'Rosters: worked examples for 6, 12 and 70 people',
    k: 'roster rota example week jobs rotation watch kitchen water toilets fair hours template worked example',
    q: 'List every job that must be done every day, and how many person-hours each takes. Fill the roster so that the unpleasant jobs rotate, the skilled jobs have a regular person and a learner, nobody has two night watches in a row, and everyone can see everyone else\'s hours. Post it a week ahead.',
    body: `
<h3>Step 1: count the daily jobs</h3>
<p>These are typical person-hours per day for the jobs that cannot be skipped. Your numbers will differ: time them for a week and correct the table.</p>
<table><tr><th>Job</th><th>6 people</th><th>12 people</th><th>70 people</th></tr>
<tr><td>Cooking and washing up</td><td>4</td><td>6</td><td>40 (head cook and 5 helpers in two shifts)</td></tr>
<tr><td>Water: carrying, treating, checking tanks</td><td>1 to 2</td><td>2 to 3</td><td>8 to 12</td></tr>
<tr><td>Firewood: cutting, splitting, carrying</td><td>2</td><td>3</td><td>16 to 24</td></tr>
<tr><td>Toilets, hand-wash points, rubbish</td><td>0.5</td><td>1</td><td>6</td></tr>
<tr><td>Animals: feed, water, milking, eggs</td><td>1</td><td>2</td><td>12 to 16</td></tr>
<tr><td>Garden and fields (average over the year)</td><td>6</td><td>12</td><td>100 or more (15 to 20 people at peak)</td></tr>
<tr><td>Night watch (10 hours of darkness, one post)</td><td>10</td><td>10</td><td>20 (two posts)</td></tr>
<tr><td>Children: school and minding</td><td>2</td><td>4</td><td>20</td></tr>
<tr><td>Health: sick bay, checks</td><td>0.5</td><td>1</td><td>8 to 16</td></tr>
<tr><td>Records, stores, planning</td><td>0.5</td><td>1</td><td>10</td></tr>
<tr><td>Repairs, building, workshop</td><td>4</td><td>10</td><td>60 or more</td></tr>
<tr><td><b>Total</b></td><td><b>about 32</b></td><td><b>about 53</b></td><td><b>about 310 to 330</b></td></tr></table>
<p>Compare with the hours you have. Six adults working 6 hours a day is 36 hours plus watch: there is almost no slack, which is why very small groups are exhausting and should cut what they can (dogs and alarms instead of a full night watch, one cooked meal a day). Twelve adults have about 72 hours plus watch. Fifty working adults in a group of 70 have about 300 hours plus watch: enough, if little is wasted.</p>
<h3>Step 2: example week for 12 people (8 working adults, 2 teenagers, 2 children)</h3>
<table><tr><th>Job</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th><th>Sun (rest)</th></tr>
<tr><td>Cook (with a teen helper)</td><td>Ana</td><td>Ana</td><td>Ben</td><td>Ben</td><td>Cal</td><td>Cal</td><td>Dee</td></tr>
<tr><td>Water and wood</td><td>Eli, Fay</td><td>Gus, Hal</td><td>Eli, Fay</td><td>Gus, Hal</td><td>Ana, Dee</td><td>Ben, Eli</td><td>Fay</td></tr>
<tr><td>Toilets and wash points</td><td>Hal</td><td>Dee</td><td>Cal</td><td>Ana</td><td>Gus</td><td>Fay</td><td>Eli</td></tr>
<tr><td>Animals</td><td>Dee + teen</td><td>Dee + teen</td><td>Dee + teen</td><td>Fay + teen</td><td>Fay + teen</td><td>Fay + teen</td><td>Gus</td></tr>
<tr><td>Garden and fields</td><td>All free hands, mornings</td><td>same</td><td>same</td><td>same</td><td>same</td><td>same</td><td>Watering only: Hal</td></tr>
<tr><td>Workshop and building (afternoons)</td><td>Gus, Cal</td><td>Eli, Cal</td><td>Gus, Hal</td><td>Eli, Cal</td><td>Hal, Ben</td><td>Gus, Hal</td><td>none</td></tr>
<tr><td>School, 8:30 to 11:30</td><td>Ben</td><td>Fay</td><td>Ana</td><td>Dee</td><td>Eli</td><td>none</td><td>none</td></tr>
<tr><td>Watch 8 to 10 pm</td><td>Ana</td><td>Ben</td><td>Cal</td><td>Dee</td><td>Eli</td><td>Fay</td><td>Gus</td></tr>
<tr><td>Watch 10 to 12</td><td>Ben</td><td>Cal</td><td>Dee</td><td>Eli</td><td>Fay</td><td>Gus</td><td>Hal</td></tr>
<tr><td>Watch 12 to 2</td><td>Cal</td><td>Dee</td><td>Eli</td><td>Fay</td><td>Gus</td><td>Hal</td><td>Ana</td></tr>
<tr><td>Watch 2 to 4</td><td>Dee</td><td>Eli</td><td>Fay</td><td>Gus</td><td>Hal</td><td>Ana</td><td>Ben</td></tr>
<tr><td>Watch 4 to 6</td><td>Eli</td><td>Fay</td><td>Gus</td><td>Hal</td><td>Ana</td><td>Ben</td><td>Cal</td></tr></table>
<p>How it was built: cooking changes every two days so the cook can plan across them. The toilet job moves to a new person every day so nobody carries it. Each watch slot moves one person along each night, so everybody takes each hour in turn and nobody stands the 12 to 2 twice running. With eight adults and five slots, each adult stands watch five nights in eight. That is heavy: this group should get dogs and cut to one roving check each two hours as soon as it feels safe to.</p>
<h3>Step 3: at 70, roster teams, not people</h3>
<p>Nobody can roster 50 adults by name each week. Form five or six standing crews of 6 to 10 people, each with a leader, and roster the crews. The crew leader places individuals.</p>
<table><tr><th>Crew</th><th>People</th><th>Does</th></tr>
<tr><td>Kitchen and stores</td><td>7</td><td>All meals, bread, preserving, stores ledger</td></tr>
<tr><td>Fields and gardens</td><td>12 (everyone at planting and harvest)</td><td>All crops, seed, compost</td></tr>
<tr><td>Stock</td><td>4</td><td>All animals, milking, fences</td></tr>
<tr><td>Works</td><td>10</td><td>Building, wood, water system, toilets, workshop, vehicles</td></tr>
<tr><td>Care</td><td>5</td><td>Sick bay, school, small children, the old and frail</td></tr>
<tr><td>Watch and gate</td><td>6 by day in turn, plus the night roster drawn from all crews</td><td>Gate, patrol, fire watch, radio</td></tr>
<tr><td>Coordinator, records, mediator</td><td>3</td><td>See Who decides what</td></tr></table>
<p>The unpleasant shared jobs (toilets, rubbish, night watch) are rostered across all crews by household, one household a day, so they are seen to be shared.</p>
<h3>Rules that keep a roster fair</h3>
<ul><li>Everyone on it, including the leaders. A coordinator who never cleans a toilet has lost the group already.</li>
<li>Swaps are fine if both agree and it is written on the roster.</li>
<li>Exemptions are decided by the council and written down: late pregnancy, illness, age, injury. Light duties replace heavy ones; almost nobody does nothing.</li>
<li>Children have real jobs sized to them: eggs, kindling, setting tables, watering, minding smaller children.</li>
<li>Hours are totted up weekly (the Work and watch roster in Tools does this) and read out. Thank the top; talk privately to the bottom.</li></ul>`,
    scale: { 1: '<p>Alone you are every job. Write the list anyway and decide what you will not do: there is no night watch for one person, so rely on a dog, noise traps and a hidden sleeping place.</p>',
      10: '<p>About 10: a named roster like the example, redone each Saturday for the week ahead.</p>',
      70: '<p>Up to 70: standing crews with leaders, the shared dirty jobs rotated by household, and a records person who publishes hours each week.</p>' },
    src: 'Our own words; workload figures are planning estimates built from Sphere Handbook 2018 service levels and from small-farm labour studies (FAO), to be corrected by timing your own jobs' },

  { id: 'staffing', icon: 'people', t: 'The jobs a group needs, and who can do them',
    k: 'roles jobs skills staffing who is needed specialists medic farmer mechanic teacher cook builder positions list',
    q: 'A group of 10 needs every adult to hold two or three roles. A group of 70 needs about fifteen named roles, each with a deputy. Fill the life-critical ones first: health, water, food growing, cooking, security, and someone who keeps people working together. Then train a second person for each within the first three months.',
    body: `
<h3>The roles, in the order to fill them</h3>
<table><tr><th>Role</th><th>What they hold</th><th>Useful background</th><th>At 10</th><th>At 70</th></tr>
<tr><td>Coordinator</td><td>The daily plan, the meeting, the overall picture</td><td>Anyone calm, fair and organised: site foremen, head nurses, shearing contractors, school principals, sergeants</td><td>1, part time</td><td>1 full time plus a deputy</td></tr>
<tr><td>Health lead</td><td>Sick bay, medicines, hygiene rules, births</td><td>Nurse, paramedic, doctor, vet, pharmacist, first aider, anyone who has cared for the sick</td><td>1, part time</td><td>2 to 3</td></tr>
<tr><td>Water lead</td><td>Sources, treatment, tanks, pumps, toilets sited safely</td><td>Plumber, farmer, pool owner, council water worker</td><td>1, part time</td><td>1 plus helpers</td></tr>
<tr><td>Food growing lead</td><td>Crop plan, seed, soil, harvest</td><td>Farmer, market gardener, serious home gardener</td><td>1</td><td>1 plus a crew of 12</td></tr>
<tr><td>Stock lead</td><td>Animals, breeding, feed, fences</td><td>Farmer, stockman, vet nurse, hobby farmer</td><td>the food lead</td><td>1 plus 3</td></tr>
<tr><td>Head cook and stores</td><td>Meals, rations, preserving, the ledger</td><td>Chef, camp cook, canteen manager, big-family cook, storeman</td><td>1</td><td>2 (cook and storekeeper, different people)</td></tr>
<tr><td>Security lead</td><td>Watch roster, gate, drills, radio</td><td>Police, military, security, fire brigade, SES volunteers</td><td>1, part time</td><td>1 plus watch leaders</td></tr>
<tr><td>Works lead</td><td>Building, repairs, tools, firewood</td><td>Builder, carpenter, fitter, farmer</td><td>1</td><td>1 plus a crew of 10</td></tr>
<tr><td>Mechanic and power</td><td>Vehicles, engines, generators, solar, batteries</td><td>Mechanic, auto electrician, electrician, farmer</td><td>the works lead</td><td>1 to 2</td></tr>
<tr><td>Teacher</td><td>School, apprenticeships, the library</td><td>Teacher, childcare worker, parent, anyone patient who reads well</td><td>1, mornings</td><td>1 plus helpers</td></tr>
<tr><td>Records keeper</td><td>The six books, the board, the map</td><td>Bookkeeper, clerk, anyone neat and trusted</td><td>the coordinator or teacher</td><td>1</td></tr>
<tr><td>Mediator</td><td>Disputes, hearings panel list, welfare checks</td><td>Counsellor, elder, minister, union delegate, a respected grandparent</td><td>1, when needed</td><td>1 to 2, not on the council</td></tr>
<tr><td>Trade and outside contact</td><td>Dealings with neighbours and other groups</td><td>Salesperson, publican, stock agent: someone people like</td><td>the coordinator</td><td>1</td></tr>
<tr><td>Makers</td><td>Clothes, boots, soap, tools, smithing</td><td>Sewers, knitters, leatherworkers, welders, hobbyists</td><td>whoever can</td><td>3 to 5</td></tr></table>
<h3>Finding out what you really have</h3>
<p>People undersell themselves. Asking "what was your job?" misses most of what a group needs. In the first week sit down with each adult and teenager for ten minutes and ask:</p>
<ol><li>What paid work have you done, ever, including as a teenager?</li>
<li>What did you grow up doing? (Farm kids, fishing families, mechanics' children know a great deal.)</li>
<li>What do you do for a hobby or for the house? Gardening, sewing, brewing, hunting, woodwork, restoring cars, baking, bees, amateur radio.</li>
<li>What have you looked after? Children, old people, sick relatives, animals.</li>
<li>What can you teach someone else?</li>
<li>What would you like to learn? What do you never want to do?</li>
<li>Any health limits, medicines needed, or things we should know to keep you safe?</li></ol>
<p>Write the answers into the people register (Tools). Then mark each vital job with the number of people who could do it alone. Anything with a 0 or a 1 is this month's training priority: see No skill held by one person only.</p>
<h3>People who seem to have "no skills"</h3>
<p>There are none. Someone must mind children so parents can work, sit with the sick, keep the fire, carry water, sort and wash, keep records, keep spirits up. An older person who cannot dig may be the only one who remembers how to preserve fruit, set a broody hen or kill a pig. Teenagers given a real job and a skilled adult become skilled adults in a year or two. A group that sorts its members into useful and useless will soon lose the ones it called useless, and their friends.</p>
<h3>The gaps you cannot fill</h3>
<p>Few groups will have a doctor, a dentist or a vet. Plan for it: know which neighbouring group has one, what you could offer them in return (food, labour, repairs), and how to send for them. Use the guides in the SK apps to train your best available person, and write down what you learn from every case in the health book.</p>`,
    scale: { 1: '<p>Alone you hold every role badly. Decide the three that will kill you first if neglected (for most: water, food, health) and learn those from the guides.</p>',
      10: '<p>About 10: each adult holds two or three roles from the table. Write them beside each name on the wall.</p>',
      70: '<p>Up to 70: a named person and a named deputy for every role, reviewed every three months at the all-adult meeting.</p>' },
    src: 'UNHCR Emergency Handbook, camp coordination and community structures; Sphere Handbook 2018; our own words' },

  { id: 'crews', icon: 'worker', t: 'Running a work crew so the job gets done and nobody is hurt',
    k: 'work crew team leader briefing toolbox talk safety job planning tools injury prevention heavy lifting supervision',
    q: 'Before any job: say what done looks like, who does which part, what could hurt someone, and when you stop. Match the job to the people and the tools. Check in at the half-way point. Finish by cleaning and returning tools and saying what was achieved. An injury costs a small group far more than a slow day.',
    body: `
<h3>The five-minute briefing</h3>
<p>Every crew, every job, however small. Standing at the job, the crew leader covers:</p>
<ol><li><b>The job:</b> "Today we dig the second toilet pit here, 1 metre across and 2 deep, and line the top half metre with these boards."</li>
<li><b>Done looks like:</b> "Pit dug, lined, covered with the slab, spoil stacked there for covering. By the midday bell."</li>
<li><b>Who does what:</b> two digging in turns of 15 minutes, one hauling the bucket, one cutting boards.</li>
<li><b>What can hurt us:</b> the sides caving in, at any depth (so we shore the sides and nobody works alone in it), the sun, the mattock near feet.</li>
<li><b>If something goes wrong:</b> who goes for the health lead, where the water and first aid kit are.</li>
<li><b>Questions.</b> Then start.</li></ol>
<h3>Matching work to people</h3>
<ul><li>Pair an experienced person with a learner on every skilled task. The job is slower today and twice as fast next month.</li>
<li>Rotate heavy tasks within the crew every 15 to 30 minutes. Tired people get hurt.</li>
<li>Nobody uses a chainsaw, axe, grinder, ladder above 2 metres or any engine-driven tool alone or without being shown. Chainsaws are the tool most likely to kill or cripple in a group like yours: chaps, boots, eye and ear protection, two people, and never above shoulder height.</li>
<li>Children help only where a slip cannot hurt them: carrying, sorting, fetching, holding the dumb end of the tape.</li></ul>
<h3>Lifting and carrying</h3>
<ul><li>Two people for anything over about 20 to 25 kg, or awkward. Use a barrow, a pole between two shoulders, rollers, a lever or a rope and pulley rather than backs.</li>
<li>Lift with the legs, load close to the body, no twisting while holding weight. A back injury takes a worker out for weeks and never fully mends.</li>
<li>Water is 1 kg per litre: a 20 litre drum is a two-person job over any distance. Carry two half-full buckets rather than one full one.</li></ul>
<h3>Heat, cold and breaks</h3>
<ul><li>Water at the job, a drink every 20 minutes in heat whether thirsty or not, shade for breaks, hats and sleeves.</li>
<li>Stop outdoor heavy work when it is over about 35 °C, or earlier in high humidity. Anyone who stops sweating, gets a headache, cramps or seems confused stops at once and is cooled (see the heat cards in SK Survive &amp; Hunt).</li>
<li>In cold and wet: dry gloves and socks to change into, a fire or warm room at breaks, hot drinks.</li></ul>
<h3>Tools</h3>
<ul><li>A tool store with a place for each tool, outlined on the wall, so a gap shows. One person responsible.</li>
<li>Sharpen at the start, not when it has become dangerous. A blunt axe or knife slips.</li>
<li>Clean, dry and oil steel tools at the end of the day. Check handles for cracks and looseness; soak loose axe and hammer heads overnight in water or linseed oil, then wedge them.</li>
<li>Anything broken is tagged and put on the repair bench, not back in the rack.</li></ul>
<h3>Finishing</h3>
<p>Walk the job with the crew. Say what was done and what is left, in front of everyone. Tell the coordinator in one sentence so it goes on the board. People work for a leader who notices what they did.</p>
<h3>When someone is hurt</h3>
<ol><li>Stop the job. Treat the person (first aid is in SK Survive &amp; Hunt).</li>
<li>Write it in the incident book the same day: who, what, how, what was done.</li>
<li>Next morning, tell the whole group what happened and what changes, without blame. The aim is that it happens once.</li></ol>
<h3>Common mistakes</h3>
<ul><li>"Just get on with it" and no briefing: two people do the same part and nobody brings the tool that was needed.</li>
<li>The leader doing the hardest part themselves instead of watching the crew.</li>
<li>Pushing on at dusk to finish. Most injuries happen in the last hour.</li></ul>`,
    scale: { 1: '<p>Alone: brief yourself aloud, tell someone or leave a note where you are working, and do not do the truly dangerous jobs (felling, roof work, deep pits) alone if there is any way to wait for a second person.</p>',
      10: '<p>About 10: crews of 2 to 4, one named leader each morning, the same briefing every time.</p>',
      70: '<p>Up to 70: standing crews with trained leaders, a weekly leaders\' meeting on safety, and an incident book reviewed monthly by the council.</p>' },
    src: 'Safe Work Australia guidance on manual tasks, working in heat and chainsaws; pre-start (toolbox) briefing practice from Australian construction and farming; our own words' },

  { id: 'neighbours', icon: 'globe', t: 'Living beside other groups: contact, agreements and alliances',
    k: 'neighbours other groups alliance treaty agreement contact first meeting mutual aid boundary dispute trade route diplomacy',
    q: 'Your neighbours are your best security and your best market, or your worst problem. Make contact early, in daylight, with two calm people and a small gift. Find out what each side has and needs. Agree simple things first: a boundary, a signal, a market day, a promise to warn each other. Write agreements down and keep every promise, however small.',
    body: `
<h3>Why it matters</h3>
<p>No group of 10 or even 70 holds every skill, tool, breeding animal or seed it needs. Groups that trade and marry between each other survive bad years that kill isolated ones: your failed potato crop is their surplus, their broken pump is your mechanic's afternoon. And a neighbour who knows your faces and has eaten at your table is unlikely to raid you and likely to warn you.</p>
<h3>Making first contact</h3>
<ol><li><b>Look first.</b> From a distance, over a day or two: how many, how organised, are there children and gardens (a good sign), do they post a watch?</li>
<li><b>Send two people,</b> not the leader and not a crowd: calm, friendly, one of them a woman or an older person if you can. Unarmed in appearance, in daylight, by the obvious road, making noise.</li>
<li><b>Stop well short of their gate</b> and call out who you are and where you are from. Wait to be invited.</li>
<li><b>Bring a small real gift:</b> eggs, a loaf, seedlings, a jar of honey. It says "we have enough to give" and "we mean well" in one gesture.</li>
<li><b>Say little about what you hold.</b> Ask what they need. Offer one concrete thing: "our mechanic could look at that pump".</li>
<li><b>Agree the next meeting</b> before you leave: a day, a place between the two sites, how many each.</li></ol>
<h3>What to agree, in order</h3>
<table><tr><th>Stage</th><th>Agreement</th><th>Example wording</th></tr>
<tr><td>1. Recognition</td><td>Who we are, how to make contact</td><td>"We are the people at the school on Mill Road, about 40 of us. To reach us, come to the front gate in daylight and ring the bell. We will do the same at your woolshed."</td></tr>
<tr><td>2. Boundaries</td><td>Where each group works, hunts and gathers wood and water</td><td>"The creek is the line. Both may take water from it. The town is open to both; what is found goes to the finder."</td></tr>
<tr><td>3. Warning</td><td>Tell each other about fire, sickness and dangerous strangers</td><td>"Three shots or the bell rung for five minutes means danger. A runner follows. If either has sickness spreading, a flag at the gate and no visits until it is down."</td></tr>
<tr><td>4. Trade</td><td>A market day and measures</td><td>"First Saturday each month at the crossroads, from mid-morning. Weights by the school's scale, checked by both."</td></tr>
<tr><td>5. Mutual aid</td><td>Help in emergencies</td><td>"If either calls for help against fire or attack, the other sends whoever it can spare, and is fed while there."</td></tr>
<tr><td>6. Shared work</td><td>Things neither can do alone</td><td>"We will both give ten people for four days to repair the weir. Water is shared half and half."</td></tr>
<tr><td>7. Disputes</td><td>How to settle them</td><td>"Any quarrel between our people goes to a panel of three: one from each group and one from the church group at Oakleigh."</td></tr></table>
<p>Write each agreement on one page, two copies, signed by both, read out to both groups. Review it yearly.</p>
<h3>Keeping the relationship good</h3>
<ul><li>Keep every promise, especially small ones. Return what you borrow, on time, cleaned and sharpened.</li>
<li>Deal with your own troublemakers. If one of yours steals from or harms a neighbour, hold a hearing, make restitution openly, and tell them what you did.</li>
<li>Share good fortune a little: the first of a big harvest, a kill too large to keep.</li>
<li>Visit when nothing is wrong. Send the children to each other's celebrations.</li>
<li>Let young people meet. Partnerships between groups are the oldest alliances there are, and a group of 70 is too small to find partners within for long.</li></ul>
<h3>Neighbours you cannot trust</h3>
<ul><li>Signs: they ask a lot and tell little, visit at odd hours, count your people, want to see inside, offer deals that are too good, speak of other groups with contempt.</li>
<li>Stay polite, give nothing away, meet only on neutral ground, keep your watch alert, and strengthen ties with every other neighbour. Groups that prey on others are usually afraid of several groups acting together.</li>
<li>Do not start a feud. Losing a few sheep is cheaper than a year of raids and a funeral. Answer theft with better locks, dogs and an open complaint to their leader in front of others.</li></ul>
<h3>Joining groups together</h3>
<p>Two small groups often do better as one. Before merging: live as close neighbours for a season, work together on one big job, compare charters clause by clause, agree how stores are pooled and how the council will be made up (seats in proportion to numbers, with a guaranteed seat for the smaller group), and set a trial of three months after which either can separate with what it brought.</p>`,
    scale: { 1: '<p>Alone, good relations with a nearby group are worth more than any stockpile. Offer work and skills, keep your word, and ask to join when trust is built.</p>',
      10: '<p>About 10: know every household and group within half a day\'s walk, and have at least the warning agreement with each.</p>',
      70: '<p>Up to 70: a named person for outside contact, a monthly market, written agreements with each neighbour, and a yearly gathering of all the nearby groups.</p>' },
    src: 'Ostrom, Governing the Commons (1990), on agreements between neighbouring users; Fisher and Ury, Getting to Yes; our own words' },

  { id: 'moving', icon: 'arrow', t: 'Moving the whole group: when, where and how',
    k: 'evacuate move relocate bug out convoy walking march order route plan destination carry loads leave site decision',
    q: 'Move only when staying is worse: no water, fire or flood coming, sickness in the site, or a threat you cannot hold off. Decide early while you can still choose the time. Know the destination and that it has water. Send scouts first. Move in daylight, as one body, slowest in front, with a head count at every stop.',
    body: `
<h3>The decision</h3>
<p>Leaving a site costs you your garden, your stores beyond what you can carry, your shelter and your known water. Most groups that leave without a clear destination are worse off within a week. Use the decision steps in Who decides what, with these questions:</p>
<ul><li>What exactly will kill or break us if we stay, and by when?</li>
<li>Is there a destination we have seen (not heard of) with water, shelter and no one already holding it?</li>
<li>Can everyone travel? Who cannot walk, and how will they be moved?</li>
<li>What can we carry, and what is the plan for the rest: hide it, lock it, leave a guard, or come back?</li></ul>
<p>Agree in advance on the triggers that mean "we go now without a meeting": fire within a set distance and wind toward you, flood water at a marked level, a named signal from the watch.</p>
<h3>Scouting</h3>
<p>Two or three fit people go ahead by a day or more, with a map and notebook. They report: distance and time, water points on the way, obstacles, other people met, the state of the destination, and a recommended route and a second route. Never move a whole group on rumour.</p>
<h3>What a group on foot can do</h3>
<table><tr><th>Group</th><th>Per day on roads</th><th>Loads</th></tr>
<tr><td>Fit adults</td><td>20 to 25 km</td><td>15 to 20 kg each, a quarter of body weight at most</td></tr>
<tr><td>Mixed group with children and old people</td><td>8 to 12 km</td><td>Adults 10 to 15 kg, children their own water and a little more</td></tr>
<tr><td>With carts, barrows, prams or bicycles pushed</td><td>10 to 15 km</td><td>A loaded bicycle pushed carries 50 to 80 kg; a garden cart 100 kg</td></tr></table>
<p>Water rules the plan: at 4 litres each a day, 30 people need 120 kg of water a day. You cannot carry more than two days of it. Plan from water point to water point.</p>
<h3>What to take, in order</h3>
<ol><li>Water containers (full) and the means to treat water.</li>
<li>Medicines, the first aid kit, the health book.</li>
<li>Food: the most calories for the weight. Oil, flour, rice, oats, sugar, dried meat, salt. About 0.6 kg of dry food per person per day.</li>
<li>Shelter and warmth: tarps, blankets, a change of dry clothes, fire-lighting gear, one cooking pot per 10 people.</li>
<li>Seed, in several people's packs so it cannot all be lost.</li>
<li>Tools that rebuild: axe, saw, spade, hoe heads, knives, files, cordage, needles.</li>
<li>The records box, maps, this phone and a way to charge it.</li>
<li>Breeding animals on foot if possible: they are next year's food.</li></ol>
<h3>Order of march</h3>
<ul><li><b>Scouts</b> 200 to 500 metres ahead, in sight or radio contact.</li>
<li><b>Leader and the slowest walkers at the front</b> of the main body, setting the pace. A group that puts its fastest in front arrives in pieces.</li>
<li><b>Children, the old and the carts in the middle,</b> each child with a named adult.</li>
<li><b>Health lead and a strong pair at the back</b> to help stragglers. The last person is the tail-ender and nobody is ever behind them.</li>
<li>Walk 50 minutes, rest 10. A longer stop at midday out of the sun. Count heads at every stop and write the number.</li>
<li>Camp with two hours of light left, near water but not on it, toilets dug first.</li></ul>
<h3>With vehicles</h3>
<ul><li>Fuel decides everything: work out litres per 100 km for each vehicle, loaded, and carry enough for the whole trip plus half again. See fuel and vehicle guides in SK Machines, Power &amp; Build.</li>
<li>Convoy: slowest vehicle second from the front, a capable vehicle with recovery gear last. Each driver keeps the one behind in the mirror and stops if it disappears. Agree headlight and horn signals and meeting points.</li>
<li>Spread people, water, food and medicines across vehicles so one breakdown does not lose a whole category.</li></ul>
<h3>Leaving the site</h3>
<p>Leave a sealed note for members who are away and anyone searching: who you are, when you left, where you are going by what route. Leave what you cannot carry tidy and covered: you may be back, and someone else may need it.</p>
<h3>Arriving</h3>
<p>The first hours at a new site are the first 72 hours again: head count, water, toilets, shelter, watch, stock count, meeting. See The first 72 hours.</p>`,
    scale: { 1: '<p>Alone you can move fast and quietly, 25 km a day, but one twisted ankle ends it. Leave a note and move from water to water.</p>',
      10: '<p>About 10: one group, 10 to 15 km a day, a hand cart or two, a scout ahead and a tail-ender.</p>',
      70: '<p>Up to 70: move in three or four parties an hour apart, each with a leader, a first aider and a head count sheet, all meeting at set camps. Send an advance party a day ahead to find water and set up toilets and a kitchen.</p>' },
    src: 'UNHCR Emergency Handbook (population movement and site planning); Australian Army field marching guidance on pace and load; Sphere Handbook 2018; our own words' },

  { id: 'lifeevents', icon: 'heart', t: 'Births, deaths, partnerships and losing a leader',
    k: 'birth death funeral burial marriage partnership orphan children inheritance succession leader dies record register',
    q: 'Record every birth, death and partnership in the people register with the date and witnesses. Give every death a proper farewell and a marked grave. Decide in the charter who cares for children whose parents die, what happens to a dead person\'s belongings, and who steps in the day a leader dies or leaves.',
    body: `
<h3>Births</h3>
<ul><li>Record: the child's name, date and place of birth, mother, father, who attended. One line in the people register and a page in the health book for the birth itself.</li>
<li>The mother is off the heavy roster from about seven months and for at least six weeks after, longer after a hard birth. Light jobs suit most women late in pregnancy and are better than idleness.</li>
<li>A new baby is the group's future: mark it. A naming day, a shared meal, a tree planted.</li>
<li>The care side (pregnancy, labour, newborns) is in SK Food, Water &amp; Health.</li></ul>
<h3>Deaths</h3>
<ol><li><b>Be sure.</b> <b>If someone has just collapsed and is not breathing normally, start CPR and call 000.</b> Do not decide that a very cold person, or one pulled from water, is dead. Call a doctor, an ambulance or the police to confirm any death. If nobody can be reached, wait for the body to cool and stiffen over the following hours. If any doubt, treat them as alive.</li>
<li><b>Record:</b> name, age, date, time, place, what happened, who was there. If any police or government exists, report it. A death by violence or an unexplained one is written up in full by two people on the same day.</li>
<li><b>Care for the body:</b> close the eyes and mouth, straighten the limbs, wash and wrap or dress. Family should be able to sit with the body if they wish. In warm weather burial within a day.</li>
<li><b>Bury</b> at least 1.5 metres deep, at least 200 metres from wells, springs and creeks, and downhill of any well, in ground the group sets aside as its burial place. Mark the grave with a name and date that will last: carved timber, a stone, a metal plate. Draw it on the site map.</li>
<li><b>A farewell</b> the same day or the next, with everyone present: someone speaks about the person, people may add a memory, silence, then the grave is filled by the group. It does not need a religion, but follow the family's faith if they have one. People who are not allowed to grieve properly carry it for years.</li>
<li><b>The week after:</b> the family is excused from the roster for some days, then brought back gently; work is the best help for many. Watch them for months (see Grief and loss).</li></ol>
<h3>What happens to their belongings and their dependants</h3>
<p>Settle this in the charter before it is needed. A workable rule: personal belongings go as the person said, or to their partner and children, or to their household. Tools and stores that were in common use stay with the group. Nothing is taken by whoever gets there first. Children whose parents die stay with the surviving parent, or close family, or the household that already knows them best, by the council's decision with the child's own wish heard; siblings are kept together. The whole group owes those children food, schooling and a trade.</p>
<h3>Partnerships and separations</h3>
<ul><li>Record partnerships in the register when a couple asks, with two witnesses. It matters for who is next of kin and who the children belong with.</li>
<li>Both must be adults and freely willing. Nobody is given or promised to anyone. The council refuses to record anything else.</li>
<li>When a couple separates, a mediator helps them agree who lives where, how the children are shared and how belongings are split. Move one of them to another household or crew. A separated couple forced to keep sharing a room and a workplace is a fire waiting for wind.</li>
<li>Jealousy and affairs break small groups. The only workable rule is honesty and letting people part. Violence between partners is violence: it goes to a hearing like any other.</li></ul>
<h3>Losing a leader</h3>
<ul><li><b>Before it happens:</b> every lead role has a named deputy who has run the job for at least a week. The coordinator's deputy chairs the meeting one week in four so the group is used to them.</li>
<li><b>The day it happens</b> (death, serious illness, or the leader walks out): the deputy rings the bell at the usual time and runs the day as normal. That afternoon the council meets and confirms the deputy as acting coordinator.</li>
<li><b>Within two weeks:</b> the all-adult meeting chooses a coordinator for the rest of the term by vote. The acting coordinator may stand.</li>
<li><b>If the council itself falls apart</b> (several leave or die at once): the oldest remaining adult calls an all-adult meeting within two days, which elects three people for one month to hold things together and organise a proper election.</li></ul>
<h3>Keeping the memory of the group</h3>
<p>Keep a plain chronicle: one or two lines a day in a bound book. Weather, work done, visitors, births, deaths, decisions, lessons. Read the year's entries aloud at the anniversary of the group's founding. A group that knows its own story holds together through things that scatter one that does not.</p>`,
    scale: { 1: '<p>Alone: keep a diary, and a sealed note somewhere it will be found saying who you are, who to tell, and what you want done with your things.</p>',
      10: '<p>About 10: one register, one burial place, and a deputy for the coordinator and the health lead at least.</p>',
      70: '<p>Up to 70: expect a birth or two and a death or two a year. A records keeper for the register and chronicle, a set burial ground, written rules for dependants and belongings, and a deputy for every role.</p>' },
    src: 'WHO and International Committee of the Red Cross, Management of Dead Bodies after Disasters: a field manual for first responders (2nd ed., 2016); Sphere Handbook 2018; civil registration principles (UN Statistics Division); our own words' }
  ]
});
