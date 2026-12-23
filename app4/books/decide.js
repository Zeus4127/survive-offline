Book.add({ id: 'decide', title: 'Making decisions', icon: '🧭', sub: 'People', tile: 'Good calls under pressure',
  intro: 'In a crisis the quality of your decisions matters more than the quality of your gear. Stress, tiredness and fear make everyone decide worse. These are simple tools that professionals in emergency services, the military and medicine use to decide better, quickly.',
  chapters: [
  { id: 'stress', icon: '😰', t: 'What stress does to your thinking', k: 'stress tunnel vision panic decision fatigue',
    body: '<ul><li><b>Tunnel vision</b>: you fix on one problem and miss the bigger one (fixing the radio while the creek rises).</li>' +
    '<li><b>Freezing or rushing</b>: either nothing gets decided or the first idea gets done without thought.</li>' +
    '<li><b>Sunk cost</b>: carrying on with a bad plan because you have already put so much into it ("we\'ve driven this far...").</li>' +
    '<li><b>Group-think</b>: nobody wants to be the one to say "this is a bad idea".</li>' +
    '<li><b>Decision fatigue</b>: by the end of a long day, choices get worse. Make big calls early, after food and rest.</li></ul>' +
    '<div class="tip"><b>Stop, breathe, look.</b> Three slow breaths (in for 4, hold for 4, out for 6) genuinely calm your body and give your thinking brain back. Then ask: what is the most dangerous thing right now?</div>' },
  { id: 'quick', icon: '⏱️', t: 'Fast decisions: the loop', k: 'ooda observe orient decide act quick decision',
    body: '<p>When there is no time for a meeting, run the loop:</p><ol>' +
    '<li><b>Look</b>: what is actually happening? Facts, not fears.</li><li><b>Think</b>: what does it mean? What is the biggest danger?</li><li><b>Decide</b>: pick the option that keeps people alive and keeps your choices open.</li><li><b>Act</b>, then go straight back to <b>Look</b>: did it work? What changed?</li></ol>' +
    '<p>A decent decision now usually beats a perfect one too late, especially with fire, flood and injury.</p>' +
    '<p><b>Life first</b>: people, then animals, then property, then comfort.</p>' },
  { id: 'options', icon: '⚖️', t: 'Bigger decisions: options and scores', k: 'options compare matrix pros cons weigh',
    body: '<ol><li><b>Write the question clearly.</b> "Do we stay or leave?" is clearer than "what do we do?".</li>' +
    '<li><b>List at least three options.</b> Include "do nothing" and one odd idea.</li>' +
    '<li><b>List what matters</b> (safety, water, cost, effort, reversibility) and give each a weight out of 5.</li>' +
    '<li><b>Score each option</b> 1–5 on each, multiply by weight, add up.</li>' +
    '<li><b>Sanity check.</b> If the winner feels wrong, ask why: you have probably missed something that matters. Add it and rescore.</li></ol>' +
    '<div data-calc="weigh"></div>' },
  { id: 'premortem', icon: '🔮', t: 'The pre-mortem', k: 'premortem plan failure risk what could go wrong',
    body: '<p>Before you commit to a plan, everyone imagines it is a month later and <b>the plan has failed badly</b>. Each person writes down why. Then you fix the top three reasons before you start.</p>' +
    '<p>It works because it makes it safe to say the doubts out loud. Use it before trips, moving house, big purchases and any plan where people could get hurt.</p>' +
    '<h3>How to run one in 15 minutes</h3><ol><li>Describe the plan in one minute.</li><li>Everyone writes, silently, three reasons it failed (3 minutes).</li>' +
    '<li>Go round the group, one reason each, until all are listed.</li><li>Vote on the three most likely or most serious.</li><li>For each, agree one change to the plan, or a warning sign that means "stop".</li></ol>' +
    '<p>Example, a trip to fetch supplies: failures listed were a flat tyre, the river crossing being up, and arriving after dark. Changes: check the spare and jack before leaving; turn back if the crossing marker is under water; leave by 7 am.</p>' },
  { id: 'risk', icon: '⚠️', t: 'Judging risk', k: 'risk assessment likelihood consequence matrix danger',
    body: '<p>Risk = how likely × how bad. Score each 1 (low) to 5 (high).</p><table><tr><th>Score</th><th>What to do</th></tr>' +
    '<tr><td>1–4</td><td>Go ahead with normal care</td></tr><tr><td>5–9</td><td>Go ahead with a specific plan to lower it</td></tr><tr><td>10–16</td><td>Only if it really matters, with extra controls and someone checking</td></tr><tr><td>20–25</td><td>Don\'t. Find another way</td></tr></table>' +
    '<p><b>Controls, best first</b>: get rid of the hazard; swap for something safer; keep people away from it (barriers, distance); rules and training; protective gear last.</p>' +
    '<div class="warn">Rare-but-deadly beats common-but-minor. A small chance of drowning in a flooded crossing outweighs a near-certain wet, cold night waiting.</div>' +
    '<div data-calc="risk"></div>' },
  { id: 'together', icon: '👐', t: 'Deciding as a group', k: 'consensus vote group decision leader consult',
    body: '<table><tr><th>Method</th><th>Good for</th><th>Watch out for</th></tr>' +
    '<tr><td>Leader decides</td><td>Emergencies; small calls in their area</td><td>Explain afterwards; check in on big ones</td></tr>' +
    '<tr><td>Leader decides after asking</td><td>Most things</td><td>Actually listen</td></tr>' +
    '<tr><td>Majority vote</td><td>Clear yes/no questions</td><td>The losing side must be heard; avoid 51–49 on big things</td></tr>' +
    '<tr><td>Consensus</td><td>Rules everyone must live with</td><td>Slow; one person can block. Set a deadline</td></tr></table>' +
    '<ul><li>Hear from the <b>quietest and most junior first</b>; otherwise they just agree with the boss.</li><li>Once decided, everyone backs the decision, and it gets reviewed on a set date.</li></ul>' },
  { id: 'info', icon: '📻', t: 'Rumours and good information', k: 'rumours information news source verify misinformation',
    body: '<ul><li>In a crisis, early reports are often wrong. Ask: <b>who saw it, when, and how do they know?</b></li>' +
    '<li>Trust official channels first: ABC local radio (the official emergency broadcaster), your state emergency app and website, Bureau of Meteorology, police and fire services.</li>' +
    '<li>Write down what you hear, the time, and the source. Mark it "confirmed" or "rumour".</li>' +
    '<li>Do not pass on rumours. Panic spreads faster than facts.</li></ul>' +
    '<p>Radios and staying in touch: <a href="xapp:1/survive.html#/g/comms">Survive &amp; Hunt</a>.</p>' },
  { id: 'review', icon: '🔁', t: 'Learning from what happened', k: 'debrief review after action lessons learned',
    body: '<p>After any event (a storm, a trip, a near miss) hold a 15-minute debrief while it is fresh. Four questions:</p><ol><li>What did we plan to happen?</li><li>What actually happened?</li><li>Why was it different?</li><li>What will we do next time?</li></ol>' +
    '<p>No blaming. The aim is that it goes better next time. Write the answers in the group notebook.</p>' +
    '<h3>Running it well</h3><ul><li>Hold it within a day, before memories change.</li><li>The most junior person speaks first; the leader speaks last.</li>' +
    '<li>Focus on <b>systems</b> (the plan, the gear, the training), not on who was at fault.</li><li>End with no more than three changes, each with a name and a date.</li>' +
    '<li>Check at the next debrief whether those changes were made.</li></ul>' +
    '<p>Example: after a storm, the debrief finds the torch batteries were flat and nobody knew where the spare key to the shed was. Changes: battery check on the first of each month (Sam); spare shed key on the hook by the door (Lee).</p>' },
  { id: 'plan', icon: '🗺️', t: 'Making a household plan', k: 'family plan household emergency plan meeting point contacts',
    body: '<p>Decide the big things before you need them, while everyone is calm:</p><ol>' +
    '<li><b>Triggers</b>: what makes us leave? (For example: an official warning, fire danger Catastrophic, the creek over the low bridge.)</li>' +
    '<li><b>Where we go</b>: first choice, second choice, and the route to each.</li><li><b>Meeting points</b>: one near home, one out of the area.</li>' +
    '<li><b>Who does what</b>: children, pets, elderly relatives, the grab bags, turning off gas and power.</li><li><b>Contact person</b> out of the area everyone calls or texts.</li>' +
    '<li><b>Write it down</b>, stick it on the fridge, and practise once a year.</li></ol>' +
    '<p>Free plan templates: your state emergency service and the Red Cross "Get Prepared" app. Disaster-specific steps: <a href="xapp:1/survive.html#/g/disaster">Survive &amp; Hunt</a>.</p>' },
  { id: 'checklists', icon: '✅', t: 'Why checklists beat memory', k: 'checklist memory routine mistakes',
    body: '<p>Pilots and surgeons use checklists not because they are forgetful, but because stress and tiredness make everyone forget simple steps. Write a short checklist for anything you do rarely but must get right: leaving in a hurry, starting the generator, shutting the house, a trip.</p>' +
    '<ul><li>Keep it short: 5 to 10 items, only the ones that cause trouble if missed.</li><li>Read it out and tick it, every time.</li><li>Fix it after every use.</li></ul>' +
    '<p>Ready-made ones are on the <a href="tools.html">Tools</a> page.</p>' }
  ] });
