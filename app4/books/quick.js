Book.add({ id: 'quick', title: 'What do I do?', icon: '⚡', sub: 'Quick answers', tile: 'Straight answers to common problems, then where to read more', wide: true,
  intro: 'Short, direct answers for the moment you need them. Each one gives the first steps, then links to the full chapter.',
  chapters: [
  { id: 'slacker', icon: '😤', t: 'Someone in the group won\'t pull their weight', k: 'lazy slacker not working unfair chores',
    body: '<ol><li>Check it is real: look at the roster, not the gossip.</li><li>Talk to them <b>privately</b> first. Ask what\'s going on: sickness, grief, and depression often look like laziness.</li>' +
    '<li>Agree one specific job and a time. Check it is done.</li><li>If nothing changes, raise it at the group meeting under the house rules, and apply the agreed consequence the same as for anyone.</li></ol>' +
    '<p>Read: <a href="books.html#rules/slackers">Sharing the work</a> · <a href="books.html#rules/conflict">Sorting out conflict</a> · <a href="books.html#mind/mind-long">Depression</a></p>' },
  { id: 'fight', icon: '🥊', t: 'Two people are about to fight', k: 'fight argument angry violence break up',
    body: '<ol><li>Your safety first: don\'t step between two people swinging.</li><li>Calm voice, use names, give each a way out: "Can you give me a hand with the water tank for a minute?"</li>' +
    '<li>Separate them to different places for at least 20 minutes.</li><li>Later the same day, sort it out with a go-between.</li><li>Weapons, serious threats or injury: call 000.</li></ol>' +
    '<p>Read: <a href="books.html#security/sec-personal">Calming angry people</a> · <a href="books.html#rules/conflict">Sorting out conflict</a></p>' },
  { id: 'panic', icon: '😰', t: 'Someone is panicking', k: 'panic attack anxiety breathing scared hyperventilating',
    body: '<ol><li>Stay calm and close. "You\'re safe. This will pass. Breathe with me."</li><li>Slow breathing together: in for 4, out for 6–8, ten times.</li>' +
    '<li>Grounding: ask them to name 5 things they can see, 4 they can hear.</li><li>Don\'t tell them to "calm down"; just stay with them.</li><li>Chest pain, fainting, or it doesn\'t pass in 20 minutes: treat it as medical and call 000.</li></ol>' +
    '<p>Read: <a href="books.html#mind/mind-early">If you are not OK right now</a> · <a href="books.html#mind/mind-early">Helping someone else</a></p>' },
  { id: 'suicide', icon: '🆘', t: 'I\'m worried someone might take their life', k: 'suicide worried self harm',
    body: '<ol><li><b>Ask directly</b>: "Are you thinking about killing yourself?" It does not put the idea in their head.</li><li>Listen. Don\'t argue or lecture.</li>' +
    '<li>Don\'t leave them alone if they say yes. Remove means (firearms through a licensed friend or police, stockpiled medicines).</li><li>Call Lifeline <b>13 11 14</b> together, or 000 if in immediate danger.</li></ol>' +
    '<p>Read: <a href="books.html#mind/mind-early">Helping someone else</a></p>' },
  { id: 'ration', icon: '🍚', t: 'Food or water is running low', k: 'ration running out food water short share',
    body: '<ol><li>Count everything today. Work out days left with the <a href="books.html#maths/money">How long will it last</a> calculator.</li><li>Agree a sharing rule at a meeting, write it down, and post it.</li>' +
    '<li>Children, pregnant women, the sick and people doing hard physical work get priority; nobody goes without water.</li><li>Cut waste first, then portions. Plan how to get more (garden, trade, relief centres).</li></ol>' +
    '<p>Read: <a href="books.html#maths/fractions">Fair shares</a> · <a href="xapp:2/books.html#water">Water (Food, Water &amp; Health)</a></p>' },
  { id: 'stayleave', icon: '🚗', t: 'Should we stay or leave?', k: 'evacuate stay leave go decide bushfire flood',
    body: '<ol><li>If authorities say leave: <b>leave</b>. Don\'t wait to see.</li><li>Otherwise, ask: is it getting worse? Can we get out later if we wait? Who here can\'t cope (babies, elderly, sick)?</li>' +
    '<li>Score it quickly with the <a href="books.html#rules/decide">compare options</a> tool: safety counts most, and "can we undo it" matters.</li><li>Leaving early is almost always safer than leaving late.</li></ol>' +
    '<p>Read: <a href="books.html#rules/decide">Fast decisions</a> · <a href="xapp:1/survive.html#/g/disaster">Disasters (Survive &amp; Hunt)</a></p>' },
  { id: 'stranger', icon: '🚪', t: 'Strangers turn up asking for help', k: 'stranger door asking help food refugee newcomer',
    body: '<ol><li>Talk at the gate or door, with another adult nearby. Be polite.</li><li>Ask what they need and where they\'re heading. Point them to the nearest evacuation or relief centre.</li>' +
    '<li>Help within what the group agreed beforehand (a meal, water, directions).</li><li>Joining the group is a group decision, not one person\'s promise.</li><li>Threats: go inside, lock up, call 000.</li></ol>' +
    '<p>Read: <a href="books.html#startgroup/newcomers">Newcomers</a> · <a href="books.html#security/sec-personal">Keeping quiet about what you have</a></p>' },
  { id: 'kids', icon: '🧸', t: 'The children are scared and can\'t settle', k: 'kids scared nightmares children upset',
    body: '<ol><li>Simple, honest words: what happened and what we\'re doing to keep you safe.</li><li>Keep bedtime the same; night light, extra cuddles.</li>' +
    '<li>Give them a small real job tomorrow.</li><li>Expect some going backwards (bedwetting, clinginess) for a while.</li><li>Kids Helpline <b>1800 55 1800</b>.</li></ol>' +
    '<p>Read: <a href="books.html#mind/mind-long">Children and stress</a> · <a href="books.html#mind/mind-long">When children are worried</a></p>' },
  { id: 'licence', icon: '⚖️', t: 'Do I need a licence for this?', k: 'licence permit need legal allowed',
    body: '<table><tr><th>Thing</th><th>Licence?</th></tr>' +
    '<tr><td>Firearm</td><td>Yes, always, with a genuine reason (never self-defence)</td></tr>' +
    '<tr><td>Fixed wiring, gas, most plumbing</td><td>Yes: licensed tradie only</td></tr>' +
    '<tr><td>UHF CB radio</td><td>No</td></tr><tr><td>Ham radio, marine VHF</td><td>Yes</td></tr>' +
    '<tr><td>Drone for fun</td><td>No, but CASA rules apply</td></tr>' +
    '<tr><td>Powered boat</td><td>Usually yes (not in the NT)</td></tr><tr><td>Fishing</td><td>Depends on state</td></tr>' +
    '<tr><td>Cattle, sheep, goats, pigs</td><td>PIC needed</td></tr><tr><td>One beehive</td><td>Registration in most states</td></tr>' +
    '<tr><td>Burning off in fire season</td><td>Permit</td></tr></table>' +
    '<p>Read: <a href="books.html#laws">Licences and laws</a></p>' },
  { id: 'trade', icon: '🔄', t: 'Someone wants to swap with me', k: 'swap trade barter deal',
    body: '<ol><li>Meet in public, in daylight. Bring only what you\'re trading.</li><li>Test it in front of each other.</li>' +
    '<li>Check it\'s fair with the <a href="books.html#trade/trade-basics">fair swap</a> calculator.</li><li>Anything owed later: write it down, both sign.</li><li>No firearms, ammo, prescription medicine or alcohol trades: they need licences.</li></ol>' +
    '<p>Read: <a href="books.html#trade">Trading and barter</a></p>' },
  { id: 'nosoap', icon: '🧼', t: 'We\'ve run out of soap', k: 'no soap run out hygiene wash',
    body: '<ol><li>Hand washing still works without soap if you scrub hard for 20 seconds under running water; ash rubbed on hands helps lift grease.</li><li>Keep hand washing before food and after the toilet no matter what.</li>' +
    '<li>Make soap from fat and caustic soda, or soft soap from wood ash lye (goggles and gloves).</li><li>Trade for it: soap is one of the best trade goods.</li></ol>' +
    '<p>Read: <a href="xapp:3/books.html#craft/soap">Making soap (Machines, Power &amp; Build)</a> · <a href="xapp:3/books.html#scibasics/home_summary">Lye calculator</a></p>' },
  { id: 'lost', icon: '🧭', t: 'No compass and need to know which way is south', k: 'direction south north lost no compass',
    body: '<ol><li><b>Night</b>: Southern Cross and Pointers, line to the south celestial pole, drop to the horizon.</li><li><b>Day</b>: at midday the sun is north (outside the tropics), so your shadow points south.</li>' +
    '<li><b>Sunrise and sunset</b> are roughly east and west (exactly at the equinoxes).</li><li>A watch or phone with a compass app works offline.</li></ol>' +
    '<p>Read: <a href="xapp:1/books.html#skytime/s-sky">Southern Cross</a> · <a href="xapp:1/survive.html#/g/navigation">Navigation (Survive &amp; Hunt)</a></p>' },
  { id: 'date', icon: '📅', t: 'We\'ve lost track of the date', k: 'date calendar lost track day',
    body: '<ol><li>Agree a best guess now and start a tally (one mark a day), kept by two people.</li><li>Watch the moon: full moons are 29½ days apart.</li>' +
    '<li>Mark sunrise on the horizon each week: when it stops moving and turns back, that is a solstice (about 21 June or 21 December).</li><li>Ask neighbours and listen to the radio when you can.</li></ol>' +
    '<p>Read: <a href="xapp:1/books.html#skytime/s-sky">Keeping a calendar</a></p>' },
  { id: 'nobody', icon: '🧑‍🤝‍🧑', t: 'Nobody is in charge and nothing gets decided', k: 'no leader chaos decisions meeting organise',
    body: '<ol><li>Call a short meeting: same time every day from now on.</li><li>Pick a coordinator for one week, with a backup. Rotate after that if you like.</li>' +
    '<li>Write roles and who decides what on one page.</li><li>Write every decision down: what, who, by when.</li></ol>' +
    '<p>Read: <a href="books.html#startgroup/roles">Roles and who decides</a> · <a href="books.html#rules/meetings">Short meetings</a> · <a href="books.html#rules/decide">Deciding as a group</a></p>' }
  ] });
