Book.add({ id: 'hacks', title: 'Clever shortcuts', icon: '💡', sub: 'Knowledge', tile: 'Surprising tricks that save time, effort and mistakes', wide: true,
  intro: 'Smart, tested shortcuts for learning, remembering, measuring, organising people, trading and finding your way. Each one works for a clear reason, which is explained so you can trust it and adapt it. Field tricks for direction, water, fire and camp are in <a href="xapp:1/books.html#shortcuts">Survive &amp; Hunt</a>.',
  chapters: [
  { id: 'memory', icon: '🧠', t: 'Remember anything: the memory palace', k: 'memory palace method of loci remember list mnemonic',
    body: '<p>Memory champions remember hundreds of items using a technique over 2,000 years old: the <b>method of loci</b>. It works because the brain is far better at remembering places and vivid images than lists.</p><ol>' +
    '<li>Picture a route you know well: your house, from the front door through each room.</li><li>Choose 10 fixed spots along it (door, hall table, couch, fridge...).</li>' +
    '<li>Place each thing to remember at a spot as a strange, vivid, moving image. To remember "water filter, matches, antibiotics": a waterfall pouring through the front door, the hall table on fire, a giant pill bouncing on the couch.</li>' +
    '<li>To recall, walk the route in your mind.</li></ol>' +
    '<p>Use it for supply lists, speeches, procedures and phone numbers when there is no paper.</p>' },
  { id: 'spaced', icon: '📅', t: 'Learn twice as fast: spacing and testing', k: 'spaced repetition retrieval practice study learn faster flashcards',
    body: '<ul><li><b>Test yourself instead of re-reading.</b> Trying to recall something, even failing, makes it stick far better than reading it again (the "testing effect", one of the most solid findings in learning research).</li>' +
    '<li><b>Space it out.</b> Review after 1 day, then 3 days, a week, two weeks, a month. Each review just before you would forget locks it in.</li>' +
    '<li><b>Flashcards in three boxes</b>: box 1 daily, box 2 every 3 days, box 3 weekly. Right answers move up a box, wrong ones go back to box 1.</li>' +
    '<li><b>Teach it.</b> Explaining to someone else exposes gaps immediately.</li><li><b>Mix topics</b> in a practice session rather than doing all of one kind in a row.</li></ul>' },
  { id: 'skill20', icon: '⏱️', t: 'Get useful at a new skill in 20 hours', k: 'learn skill fast practice deliberate 20 hours',
    body: '<ol><li><b>Decide exactly what "good enough" means</b> ("sharpen an axe so it shaves", not "learn blacksmithing").</li>' +
    '<li><b>Break it into parts</b> and find the 2 or 3 that matter most.</li><li><b>Learn just enough</b> theory to start and correct yourself; stop reading and start doing.</li>' +
    '<li><b>Remove barriers</b>: lay the tools out the night before.</li><li><b>Practise in short focused blocks</b> (25 to 45 minutes) at the edge of your ability, with feedback from someone who can do it.</li></ol>' +
    '<p>Most of the frustration of a new skill is in the first few hours. Push through them on purpose.</p>' },
  { id: 'mathtricks', icon: '🔢', t: 'Mental maths tricks', k: 'mental maths tricks multiply square percent quick',
    body: '<ul><li><b>Multiply by 11</b> (two digits): 43 × 11 → split 4_3, add 4+3=7 in the middle → 473.</li>' +
    '<li><b>Square a number ending in 5</b>: 35² → 3 × 4 = 12, then add 25 → 1225.</li>' +
    '<li><b>Percent swap</b>: x% of y = y% of x. 8% of 50 = 50% of 8 = 4.</li>' +
    '<li><b>Divide by 5</b>: double it, then divide by 10. 230 ÷ 5 = 460 ÷ 10 = 46.</li>' +
    '<li><b>Check a sum with 9s</b> ("casting out nines"): add the digits of each number until single digits; the same must work for the answer.</li>' +
    '<li><b>Rule of 72</b>: 72 ÷ growth rate = years to double (debts, populations, rabbits).</li></ul>' },
  { id: 'estimate', icon: '🎲', t: 'Fast estimates that impress', k: 'estimate crowd horizon distance binary fingers fermi nines',
    body: '<ul><li><b>Crowd size</b>: estimate the area people occupy in m², then multiply by 1 (loose crowd), 2 (comfortable standing) or 4 (packed). A 30 m × 20 m packed area holds about 2,400 people.</li>' +
    '<li><b>Distance to the horizon</b>: about 3.6 × √(eye height in metres) km. Standing on a beach (1.7 m) the horizon is about 4.7 km away; from a 100 m hill about 36 km. Something tall beyond it can still be seen.</li>' +
    '<li><b>Count to 31 on one hand</b>: each finger is a binary digit (1, 2, 4, 8, 16). Thumb up = 1, index = 2, both = 3, and so on. Two hands count to 1,023, handy for tallies.</li>' +
    '<li><b>The 9 times table on your fingers</b>: hold up 10 fingers, fold down the 4th for 9 × 4. Fingers left of the fold (3) are tens, right of it (6) are ones: 36. Children love it.</li>' +
    '<li><b>Fermi estimate</b>: break an unknown into parts you can guess. "How much firewood for winter?" = days of fires × hours a day × armfuls an hour. Even rough guesses multiply out to a usable answer.</li></ul>' },
  { id: 'measure', icon: '📏', t: 'Measuring with what\'s in your pocket', k: 'measure coin card paper size reference length weight',
    body: '<table><tr><th>Item</th><th>Size</th></tr>' +
    '<tr><td>Bank card / licence</td><td>85.6 × 54 mm</td></tr><tr><td>A4 paper</td><td>210 × 297 mm; 80 g/m² paper weighs about 5 g a sheet</td></tr>' +
    '<tr><td>Australian $1 coin</td><td>25 mm across, 9 g</td></tr><tr><td>Australian 5c coin</td><td>19.4 mm across, 2.8 g</td></tr><tr><td>1 litre of water</td><td>1 kg</td></tr>' +
    '<tr><td>Standard house brick</td><td>230 × 110 × 76 mm</td></tr></table>' +
    '<p><b>Weigh without scales</b>: balance a stick on a pivot, hang the unknown on one side and full water bottles (1 kg each) on the other; move them until it balances. Weight = known × distance ÷ unknown\'s distance.</p>' },
  { id: 'meetings', icon: '🗣️', t: 'Run a meeting that actually decides things', k: 'meeting tips decide fast stand up timebox',
    body: '<ul><li><b>Stand up</b>: meetings held standing are shorter and just as good.</li><li><b>Write the decision needed</b> at the top of the page before starting.</li>' +
    '<li><b>Silent first</b>: everyone writes their idea before anyone speaks. You get more ideas and the loudest person doesn\'t steer everyone.</li>' +
    '<li><b>Two-minute rule</b> per speaker per item. Use a timer.</li><li><b>"Disagree and commit"</b>: once decided, everyone backs it, and it gets reviewed on a fixed date.</li>' +
    '<li><b>End by reading out</b>: what, who, by when.</li></ul>' },
  { id: 'people', icon: '🤝', t: 'Getting people on side', k: 'persuade influence cooperation people psychology',
    body: '<ul><li><b>Ask for a small favour first</b>: people who have helped you once become more willing to help again.</li>' +
    '<li><b>Use their name</b> and remember one detail about them.</li><li><b>Give choices, not orders</b>: "Would you rather do wood or water today?" Both choices get the job done.</li>' +
    '<li><b>Say why</b>: requests with a reason, even a simple one, are agreed to far more often.</li>' +
    '<li><b>Make the good choice the easy one</b>: put the hand-washing water by the toilet door, the roster where everyone walks past it.</li>' +
    '<li><b>Praise specifically</b>: "the way you stacked that wood keeps it dry" beats "good job".</li></ul>' },
  { id: 'fair', icon: '🍰', t: 'Fair sharing without arguments', k: 'fair division share cut choose dispute',
    body: '<ul><li><b>I cut, you choose</b>: one person divides, the other picks first. The divider has every reason to make it even. Works for food, land and jobs.</li>' +
    '<li><b>Three or more people</b>: one cuts a slice they think is fair; each person in turn may trim it if they think it is too big. The last to trim takes it. Repeat.</li>' +
    '<li><b>Rotate first pick</b> each week for things that can\'t be divided (the best bed, the good tool).</li><li><b>Draw lots</b> for unpopular jobs, in front of everyone.</li></ul>' },
  { id: 'trade', icon: '🔄', t: 'Trading smarter', k: 'trade barter negotiate tips value',
    body: '<ul><li><b>Know your walk-away point</b> before you start, and the other person\'s likely need.</li><li><b>Trade what is cheap for you and valuable to them</b>: your surplus eggs for their spare skill.</li>' +
    '<li><b>Bundle</b>: "two loaves and I\'ll sharpen your saw" beats arguing over one item.</li><li><b>Let them name a number first</b> when you don\'t know the value.</li>' +
    '<li><b>Repeat trades beat one-off wins.</b> A fair reputation brings people back.</li></ul>' },
  { id: 'time', icon: '⏳', t: 'Time savers around the house and camp', k: 'time saving hacks chores organise routine',
    body: '<ul><li><b>Batch jobs</b>: one fire heats water for washing, cooking and dishes.</li><li><b>Mise en place</b>: lay everything out before starting a job; it halves the time and errors.</li>' +
    '<li><b>One home for everything</b>: tools hung on a board with their outlines painted behind them show at a glance what is missing.</li>' +
    '<li><b>Two-minute rule</b>: if a job takes under two minutes, do it now.</li><li><b>Prepare tomorrow tonight</b>: kindling, water, clothes, tools.</li>' +
    '<li><b>Label shelves, not boxes</b>: things can move, but they always go back to the labelled spot.</li></ul>' },
  { id: 'decide', icon: '🎯', t: 'Decision tricks', k: 'decision tricks coin flip 10 10 10 regret',
    body: '<ul><li><b>The coin flip test</b>: assign options to heads and tails and flip. Your gut reaction to the result tells you what you really want.</li>' +
    '<li><b>10-10-10</b>: how will I feel about this in 10 minutes, 10 months, 10 years?</li><li><b>Reversible or not?</b> Decide reversible things fast; slow down only for the ones you can\'t undo.</li>' +
    '<li><b>Ask "what would I tell a friend to do?"</b>: distance makes the answer clearer.</li><li><b>Sleep on big ones</b> when you can.</li></ul>' },
  { id: 'teach', icon: '🧑‍🏫', t: 'Teaching tricks that work', k: 'teach children adults tricks learning explain',
    body: '<ul><li><b>I do, we do, you do</b>: show it, do it together, then watch them do it alone.</li><li><b>One new thing at a time</b>, connected to something they already know.</li>' +
    '<li><b>Ask them to predict</b> before showing the answer: guessing wrong first makes the right answer stick.</li>' +
    '<li><b>Short, daily, real</b>: ten minutes of reading the seed packet beats an hour of drills.</li><li><b>Make them the teacher</b> of a younger child.</li></ul>' },
  { id: 'calm', icon: '🌬️', t: 'Stay calm under pressure', k: 'calm stress breathing box breathing tactical pressure',
    body: '<ul><li><b>Box breathing</b> (used by soldiers and first responders): in for 4, hold 4, out for 4, hold 4. Repeat four times. It slows the heart and clears thinking.</li>' +
    '<li><b>The physiological sigh</b>: two quick breaths in through the nose, then a long slow breath out. One or two of these calm you fast.</li>' +
    '<li><b>Name it</b>: saying "I\'m scared" or "this is stress" out loud reduces its grip.</li><li><b>Next small step</b>: shrink the problem to the very next action and do only that.</li></ul>' },
  { id: 'night', icon: '🔦', t: 'Seeing and working at night', k: 'night vision dark red light peripheral',
    body: '<ul><li><b>Look slightly to one side</b> of a faint object: the edges of your eye see dim light better than the centre.</li>' +
    '<li><b>Red light</b> keeps night vision; full dark adaptation takes 20 to 30 minutes and one white flash undoes it.</li>' +
    '<li><b>Close one eye</b> when switching on a bright light, then use that eye when it goes off again.</li><li><b>Headlamp on low</b> and pointed down when talking to others.</li></ul>' },
  { id: 'records', icon: '📒', t: 'Notes that you can actually find again', k: 'notes notebook index organise record',
    body: '<ul><li><b>Number every page</b> of a notebook and keep an index on the first two pages: topic, page number.</li>' +
    '<li><b>One topic per page</b>, dated, with a clear heading.</li><li><b>Write the conclusion first</b>, then the detail.</li>' +
    '<li><b>Photograph</b> important pages while phones work, and keep the paper anyway.</li></ul>' }
  ] });
