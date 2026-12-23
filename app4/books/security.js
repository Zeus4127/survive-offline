Book.add({ id: 'security', title: 'Security', icon: '🛡️', sub: 'People', tile: 'Stay safe, lawfully',
  intro: 'Real security is mostly boring: good locks, good lighting, good neighbours, knowing what is normal, and not making yourself a target. This book is about staying safe and staying inside Australian law. In danger, always call 000 first.',
  chapters: [
  { id: 'aware', icon: '👀', t: 'Situational awareness', k: 'awareness alert notice baseline normal danger signs',
    body: '<ul><li><b>Know what normal looks like</b> on your street: which cars, which dogs, what time people come and go. Danger shows up as something different from normal.</li>' +
    '<li><b>Heads up, phone down</b> in car parks, at night, at fuel stations.</li><li><b>Trust the gut feeling.</b> If something feels off, leave. You don\'t need to explain it.</li>' +
    '<li><b>Know your exits</b> in any building: where you came in, plus one more.</li>' +
    '<li><b>Don\'t advertise.</b> Empty boxes from a new TV on the kerb, posts about holidays, and showing off your supplies all tell people what you have.</li></ul>' },
  { id: 'home', icon: '🏠', t: 'Home security basics', k: 'locks doors windows lighting alarm dog fence home',
    body: '<p>Most break-ins are opportunistic: an unlocked door, an open window, a key under the mat. Make your place harder than the next one.</p><ul>' +
    '<li>Solid doors with deadlocks; lock them even when home. Window locks on ground-floor windows.</li><li>Sensor lights at the doors, side paths and sheds.</li>' +
    '<li>Trim bushes near windows so nobody can hide there.</li><li>Lock sheds, ladders and tools (they get used to break into your house).</li>' +
    '<li>A dog that barks is one of the best alarms.</li><li>Engrave or photograph valuables and record serial numbers.</li><li>Keep car keys out of sight from doors and windows.</li></ul>' +
    '<div data-list="homecheck"></div>' +
    '<div class="law">Booby traps of any kind are illegal and you can be charged if anyone, including a burglar or a firefighter, is hurt.</div>' },
  { id: 'watch', icon: '🌙', t: 'Watch rosters', k: 'watch roster night guard shift sleep',
    body: '<p>If things are bad enough that someone should be awake overnight:</p><ul>' +
    '<li><b>Shifts of 2 hours</b> are about the limit for staying alert at night; 3 hours at most.</li><li>Pair a tired-prone person with a sharp one, or overlap shifts by 15 minutes.</li>' +
    '<li>The watch\'s job is to <b>notice and wake people</b>, not to confront anyone. Agree a signal (a whistle, a call).</li><li>Keep a log: time, what was seen or heard.</li><li>Protect sleep: nobody should do watch two nights running if it can be helped.</li></ul>' +
    '<div data-calc="roster"></div>' },
  { id: 'deescalate', icon: '🕊️', t: 'Calming angry people', k: 'de-escalation angry aggressive calm talk down',
    body: '<ol><li><b>Keep distance</b>: more than two arm lengths, side-on, with a way out behind you.</li><li><b>Lower your voice</b> and slow down. Calm is catching, and so is shouting.</li>' +
    '<li><b>Open hands</b>, visible, at waist height.</li><li><b>Listen and name it</b>: "You\'re really angry about the water. I get it." People calm down when they feel heard.</li>' +
    '<li><b>Offer choices</b>, not orders: "We can sort this out here or over a cup of tea."</li><li><b>Don\'t argue facts</b> or try to win. Win by everyone walking away.</li><li><b>Leave</b> if it is not working. Your things is not worth getting hurt over.</li></ol>' },
  { id: 'selfdefence', icon: '⚖️', t: 'Self-defence and the law', k: 'self defence law reasonable force weapon knife pepper spray legal australia',
    body: '<div class="law"><b>The general rule across Australia:</b> you may use force to defend yourself or others only if you genuinely believe it is necessary, and the force is <b>reasonable</b> for the threat as you saw it. Force to protect property alone is much more limited. Excessive force is a crime even if they started it. Each state words it differently: check your state\'s Crimes Act or legal aid service.</div><ul>' +
    '<li><b>Self-defence is not a lawful reason</b> to get a firearms licence anywhere in Australia, and is generally not a lawful excuse to carry a knife in public.</li>' +
    '<li><b>Pepper spray, batons, knuckledusters, tasers</b> and similar are prohibited or tightly restricted in most states. Check before you buy anything sold as "self-defence".</li>' +
    '<li>The best self-defence is <b>not being there</b>: avoid, leave, lock, call 000.</li><li>After any incident, call police, tell the truth, and get legal advice before making a long statement.</li></ul>' +
    '<p>More law: <a href="books.html#laws">Licences and laws</a>.</p>' },
  { id: 'opsec', icon: '🤫', t: 'Keeping quiet about what you have', k: 'opsec privacy supplies secret social media',
    body: '<ul><li>Talk about preparedness in general terms; don\'t list your stores, your generator or your water to people you don\'t trust.</li>' +
    '<li>Check photos before posting: they can show your address, your shed contents, and when you are away.</li>' +
    '<li>In a long emergency, a house with lights and the smell of cooking when everyone else has none attracts attention. Use curtains; share with neighbours when you can, because friends are better security than secrets.</li></ul>' },
  { id: 'scams', icon: '🎣', t: 'Scams and fraud', k: 'scam fraud phishing fake charity disaster text email',
    body: '<p>Scammers love disasters: fake charities, fake tradies and fake government payments.</p><ul>' +
    '<li>Government agencies and banks never ask for passwords, codes or card numbers by text or call.</li><li>Don\'t click links in texts. Go to the website or app yourself.</li>' +
    '<li>Tradies: get a quote in writing, check their licence on the state register, never pay the full amount up front.</li><li>Charity: give through known names (Red Cross, Salvos, Vinnies, local councils\' appeals).</li>' +
    '<li>Report scams to <b>Scamwatch</b> (scamwatch.gov.au) and to your bank straight away.</li></ul>' },
  { id: 'travel', icon: '🚗', t: 'Moving safely', k: 'travel convoy road evacuate plan check-in',
    body: '<ul><li>Leave a trip plan: route, who, when you expect to arrive, and when to raise the alarm.</li><li>Keep fuel above half in uncertain times.</li>' +
    '<li>Travel in daylight; avoid roadblocks you can\'t confirm are official (real police and emergency services will have marked vehicles and uniforms).</li>' +
    '<li>Lock doors when driving slowly in towns. Keep valuables out of sight.</li></ul>' +
    '<p>Evacuating, bushfire and flood plans: <a href="xapp:1/survive.html#/g/disaster">Survive &amp; Hunt</a>.</p>' },
  { id: 'phone', icon: '📱', t: 'Phone and online security', k: 'phone password scam account security hacked two factor',
    body: '<ul><li>Lock your phone with a PIN or fingerprint. Turn on "find my phone".</li><li>Use a different password for email and banking, and turn on two-step verification (a code by app or text).</li>' +
    '<li>Your email is the master key: whoever has it can reset everything else. Protect it most.</li>' +
    '<li>Update your phone when asked: updates fix security holes.</li><li>Back up photos and documents to a second place (a USB stick kept elsewhere, or the cloud).</li>' +
    '<li>If you think you\'ve been hacked or scammed: call your bank first, then change passwords, then report at cyber.gov.au (ReportCyber).</li></ul>' },
  { id: 'street', icon: '🏘️', t: 'Watching out for each other', k: 'neighbourhood watch street community safety lookout',
    body: '<ul><li>A street that knows each other is the best security there is. Share a group chat and a printed contact list.</li>' +
    '<li>Agree simple signals: a porch light on means "all OK", a towel on the gate means "please check on me".</li>' +
    '<li>Report suspicious behaviour to police (131 444 non-urgent, 000 urgent) with times, descriptions and number plates. Don\'t confront.</li>' +
    '<li>Neighbourhood Watch groups run in every state and are free to join.</li></ul>' },
  { id: 'perimeter', icon: '🚧', t: 'Securing a property or settlement', k: 'perimeter fence gate access control lighting settlement layout',
    body: '<p>Good security is mostly layout and routine. Think in rings from the outside in:</p><ol>' +
    '<li><b>Approach</b>: know every road, track and creek line leading in. Fewer, well-watched entry points are easier to manage than many.</li>' +
    '<li><b>Boundary</b>: sound fences and locked gates slow people down and make intentions clear. Clear signage ("Private property, please call at the main gate") avoids misunderstandings.</li>' +
    '<li><b>Main gate</b>: one place where visitors are met, with a bell or call point, good lighting and a clear view.</li>' +
    '<li><b>Clear ground</b>: keep vegetation low near buildings. This is good bushfire protection and good security at the same time.</li>' +
    '<li><b>Buildings</b>: solid doors and locks, stores in the most secure building, valuables out of sight.</li></ol>' +
    '<div class="law">Barbed wire is fine on rural fences, but electric fences must meet Australian standards and carry warning signs. Traps, spikes, trip-wires or anything designed to injure are illegal and dangerous to family, firefighters and emergency workers.</div>' },
  { id: 'comms', icon: '📻', t: 'Radio procedure for a watch', k: 'radio procedure call sign watch report check in log',
    body: '<ul><li>Give each post and person a <b>call sign</b> (Gate, House, Patrol 1).</li><li>Format: "<b>House, this is Gate.</b>" Wait for "Gate, House, go ahead." Then the message. End with "<b>over</b>" (your turn) or "<b>out</b>" (finished).</li>' +
    '<li>Keep messages short: who, what, where, when. "Gate. One vehicle, white ute, two people, stopped at the gate, 2140. Over."</li>' +
    '<li><b>Check in</b> on the hour; if a post misses two check-ins, send someone to look.</li><li>Agree a short <b>code word</b> that means "I need help now" and one that means "all clear".</li>' +
    '<li>Log every call: time, from, to, message.</li><li>UHF CB channels 5 and 35 are for emergencies only. Pick a quiet working channel.</li></ul>' +
    '<p>Radio equipment: <a href="xapp:3/books.html#power/uhf">UHF CB in Machines, Power &amp; Build</a>.</p>' },
  { id: 'incident', icon: '📝', t: 'When something happens: incident steps', k: 'incident report response trespass theft break in record',
    body: '<ol><li><b>Make people safe first.</b> Get people inside, lock doors, account for everyone.</li><li><b>Call 000</b> if anyone is in danger or a crime is in progress.</li>' +
    '<li><b>Observe, don\'t confront.</b> Note descriptions, vehicles, number plates, direction of travel, time.</li><li><b>Preserve evidence</b>: don\'t touch or clean up until police have seen it, if they can come.</li>' +
    '<li><b>Write it up</b> the same day in the incident log, signed by those who saw it.</li><li><b>Debrief</b>: what can be changed to stop it happening again?</li></ol>' },
  { id: 'visitors', icon: '👋', t: 'Meeting visitors at the gate', k: 'visitors gate strangers approach greeting procedure',
    body: '<ul><li>Two people meet visitors, one talking and one a few metres back, both with a radio.</li><li>Be courteous and calm. Most visitors are neighbours, officials or people in need.</li>' +
    '<li>Ask names, where they are from and what they need. Check identification for anyone claiming to be an official.</li><li>Do not invite unknown people in or show them your stores.</li>' +
    '<li>Offer what the council has agreed (water, directions, a meal at the gate, news). Decisions about anything more go to the coordinator.</li>' +
    '<li>Record every visit in the gate log.</li></ul>' },
  { id: 'fireguard', icon: '🔥', t: 'Fire watch', k: 'fire watch bushfire night patrol embers',
    body: '<p>In fire season a night watch is as much about fire as people. Fire watchers:</p><ul><li>Walk the property each hour on high fire danger days and nights.</li>' +
    '<li>Check for embers, smoke smell, glow on the horizon; check the fire service app or ABC radio.</li><li>Know where the hoses, pumps, buckets and knapsack sprayers are, and that they work.</li>' +
    '<li>Wake everyone at the first sign of fire nearby; follow the household bushfire plan.</li></ul>' +
    '<p>Bushfire plans: <a href="xapp:1/survive.html#/g/disaster">Survive &amp; Hunt</a>.</p>' }
  ] });
