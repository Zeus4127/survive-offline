/* rules.js (SK Pro, 18 Nov 2026): new guide for SK People & Groups.
   Rules, decisions and fairness for a group of 1 to 70 with no outside government: the charter, who decides,
   meetings, settling disputes, fair hearings, penalties, people who will not work, keeping leaders honest.
   Replaces the old thin group, decide and rebuild (council, charter, justice) chapters. Written in our own words. */
Book.add({
  id: 'rules', title: 'Rules, decisions and fairness', icon: 'check',
  sub: 'Who decides, how disputes are settled, and how to stop a group tearing itself apart',
  intro: 'Groups after a disaster rarely fail from lack of food first. They fail from fights, unfairness, and one person taking over. These chapters give you working systems: a charter to copy, decision rules, a hearing process, a penalty scale and checks on leaders.',
  chapters: [

  { id: 'charter', icon: 'book', t: 'Write a group charter (template)',
    k: 'charter constitution agreement rules written founding document membership template signatures',
    q: 'Write one page in the first week: who is a member, how decisions are made, how leaders are chosen and removed, how stores are shared, how disputes are heard, and the few rules everyone must keep. Read it aloud, let people change it, and have every adult sign it.',
    body: `
<h3>Why write it down</h3>
<p>Rules that live only in someone's head become whatever that person wants on the day. A written charter means a newcomer, a child turning 16 or a tired leader can all check the same words. It also lets people disagree with a rule instead of with a person.</p>
<h3>What it must cover (keep it to one or two pages)</h3>
<ol>
<li><b>Purpose.</b> One sentence. "We live and work together to keep everyone safe, fed and well until normal services return, and longer if needed."</li>
<li><b>Members.</b> Who counts: everyone who lives here and has signed. Children are members; adults are 16 and over for voting.</li>
<li><b>Decisions.</b> Which decisions the leader makes alone, which the council makes, and which need the whole group (see Who decides what).</li>
<li><b>Leaders.</b> How chosen, for how long (3 months is a good first term), and how removed (a vote of two-thirds of adults at any meeting).</li>
<li><b>Shared and private property.</b> What goes into common stores and what stays your own (see Sharing stores fairly in Records, stores and rations).</li>
<li><b>Work.</b> Everyone able works a set number of hours a day for the group (6 is a sound start). Exceptions for the sick, the old, carers and children are written down.</li>
<li><b>Core rules.</b> Five to ten only. Fewer rules are kept better.</li>
<li><b>Disputes and penalties.</b> How a complaint is raised and heard, and the penalty scale.</li>
<li><b>Joining and leaving.</b> The trial period for newcomers, and what someone takes with them when they leave.</li>
<li><b>Changing the charter.</b> Two-thirds of adults at a meeting announced at least 3 days ahead.</li>
</ol>
<h3>A starter set of core rules</h3>
<ol>
<li>No violence against anyone in the group, except to stop violence.</li>
<li>No stealing from the common stores or from each other.</li>
<li>Water, toilet and food-hygiene rules are kept by everyone, every time.</li>
<li>Everyone able does their rostered work, or swaps it openly.</li>
<li>Nobody tells outsiders what we hold or how many we are.</li>
<li>Weapons (where legally held) are stored as agreed and never carried drunk.</li>
<li>Disagreements are raised at the meeting or with the mediator, not settled by force.</li>
</ol>
<h3>How to adopt it</h3>
<ol><li>Draft it with 2 or 3 people in an evening. Use the template below.</li>
<li>Read it aloud to the whole group. Take changes for 2 days.</li>
<li>Vote clause by clause on anything disputed. Then every adult signs and dates it.</li>
<li>Pin a copy where everyone eats. Keep a second copy in the records box.</li>
<li>Review it at the end of the first 3 months.</li></ol>
<h3>Template</h3>
<div class="box"><p><b>Charter of ______ (place), adopted ____ (date)</b></p>
<p>1. We are the people who live at ______ and have signed below.<br>
2. Adults are members aged 16 and over. Each adult has one vote.<br>
3. Day-to-day decisions: the coordinator. Big decisions (who joins, leaving the site, using reserve stores, penalties above a warning): the council of __ people. Changes to this charter: two-thirds of adults.<br>
4. The coordinator and council serve __ months and can be removed at any meeting by two-thirds of adults.<br>
5. Common stores are: ______. Own property is: ______.<br>
6. Every able adult works __ hours a day for the group. Exempt: ______.<br>
7. Our rules are: ______.<br>
8. Complaints go to ______. Hearings follow our hearing steps. Penalties follow our scale.<br>
9. Newcomers join after a __ week trial and a council vote. Anyone may leave with their own property and a fair share of what they brought.<br>
10. This charter can be changed by two-thirds of adults at a meeting announced 3 days ahead.</p>
<p>Signed: ____________________</p></div>
<h3>Common mistakes</h3>
<ul><li>Writing 40 rules. Nobody remembers them and the leader picks which to enforce.</li>
<li>No way to remove a leader. That is how a coordinator becomes a boss.</li>
<li>Leaving out what happens when someone leaves. Fights over property follow.</li></ul>`,
    scale: { 1: '<p>Alone you do not need a charter, but write your own rules for water, hygiene, sleep and watch. When you join a group, ask to see theirs before you hand over anything.</p>',
      10: '<p>About 10: one page, a coordinator and a council of 3 (the coordinator plus 2). Everyone signs.</p>',
      70: '<p>Up to 70: two pages, a council of 5 to 7 with one member from each household or work team, a separate mediator who is not on the council, and an all-adult meeting each week.</p>' },
    src: 'Ostrom, Governing the Commons (1990), design principles for groups that last; UNHCR Emergency Handbook, community participation; our own words' },

  { id: 'decide', icon: 'check', t: 'Who decides what',
    k: 'decision making vote consensus consent council coordinator emergency authority majority',
    q: 'Use three levels. Emergencies: one named person decides now and explains later. Daily running: the coordinator or the person in charge of that job. Big or lasting decisions: the council or a vote, after people have been heard. Write the levels down so nobody argues about who gets to decide.',
    body: `
<h3>Three levels</h3>
<table><tr><th>Level</th><th>Examples</th><th>Who decides</th><th>How fast</th></tr>
<tr><td>Emergency</td><td>Fire, intruder, flood rising, someone collapsed</td><td>The person on watch or the coordinator. Named in advance.</td><td>Seconds. Explain at the next meeting.</td></tr>
<tr><td>Running</td><td>Today's roster, what to cook, which bed to dig</td><td>The person in charge of that job</td><td>Same day</td></tr>
<tr><td>Big</td><td>Let someone join, leave the site, open reserve food, a penalty, trading a vehicle</td><td>Council, or all adults for the biggest</td><td>After a meeting. Can wait a day.</td></tr></table>
<h3>Ways to make a group decision</h3>
<ul>
<li><b>Majority vote.</b> Quick and clear. Use for choices between options when people mostly agree on the goal. Risk: a large unhappy minority.</li>
<li><b>Consent ("can you live with it?").</b> The proposal goes ahead unless someone has a reasoned objection that it is harmful. Good for councils of 3 to 7. Faster than full consensus.</li>
<li><b>Two-thirds vote.</b> For anything hard to reverse: removing a leader, expelling a member, changing the charter.</li>
<li><b>Expert call.</b> For technical questions (is this water safe, is this wall sound) the person who knows decides, and says why.</li>
</ul>
<h3>A decision in five steps</h3>
<ol><li><b>Say the question</b> in one sentence. "Do we take in the family at the gate for a 2-week trial?"</li>
<li><b>Facts first.</b> What do we know, what do we not know. Separate them out loud.</li>
<li><b>Options.</b> At least two, plus "do nothing".</li>
<li><b>Hear everyone</b> once, round the circle, 1 minute each. No interrupting.</li>
<li><b>Decide, write it down</b> with who does it and by when (use the Decisions log in Tools), and set a date to review it.</li></ol>
<h3>The pre-mortem (for any big plan)</h3>
<p>Before you commit, ask: "It is 3 months from now and this plan has failed badly. What went wrong?" Everyone writes two reasons. Fix the top three before you start. This catches what optimism hides.</p>
<h3>Thinking under stress</h3>
<ul><li>Fear narrows thinking: people grab the first option. Force a second option before deciding.</li>
<li>Tired people make poor decisions. No big decision after midnight unless it is an emergency.</li>
<li>Rumour feels like fact. Ask "who saw it, and when?"</li></ul>
<h3>Common mistakes</h3>
<ul><li>Voting on emergencies. Name the emergency decider in advance.</li>
<li>Decisions nobody writes down, then argument about what was agreed.</li>
<li>The loudest person deciding because nobody went round the circle.</li></ul>`,
    scale: { 1: '<p>Alone, use the same five steps on paper. Writing the options down stops panic choices.</p>',
      10: '<p>About 10: coordinator for running decisions, all adults for big ones by consent, round the circle every time.</p>',
      70: '<p>Up to 70: job leaders run their areas, a council of 5 to 7 makes big decisions by consent, all adults vote on the biggest by two-thirds. Publish decisions on a board the same day.</p>' },
    src: 'Klein, Sources of Power (decision making under pressure); Klein, the pre-mortem method (Harvard Business Review, 2007); sociocracy consent decision method; our own words' },

  { id: 'meetings', icon: 'people', t: 'Meetings that take 15 minutes',
    k: 'meeting agenda daily briefing standup chair minutes notes talking stick',
    q: 'A daily stand-up of 10 to 15 minutes at the same time: what happened, today\'s jobs, problems, and one decision at most. A longer weekly meeting for big decisions and complaints. One person chairs, one writes notes, and every meeting ends with who does what.',
    body: `
<h3>Daily stand-up (10 to 15 minutes, standing)</h3>
<ol><li><b>Safety first</b> (1 min): anything dangerous? Anyone sick or hurt?</li>
<li><b>Yesterday</b> (2 min): what got done, what did not.</li>
<li><b>Stores</b> (1 min): water and food days left, from the stores officer.</li>
<li><b>Today</b> (5 min): jobs and who does them. Read the roster aloud.</li>
<li><b>Problems</b> (3 min): name them only. Solve them later with the people involved.</li>
<li><b>Close</b> (1 min): next meeting time, and the watch for tonight.</li></ol>
<h3>Weekly meeting (45 to 60 minutes, sitting)</h3>
<ol><li>Reports: water, food, health, security, building, records (2 min each).</li>
<li>Decisions held over from the week. One at a time, using the five steps in Who decides what.</li>
<li>Complaints and disputes that could not be sorted privately.</li>
<li>Thanks: name people who did good work. It costs nothing and keeps people going.</li>
<li>Next week's priorities, no more than three.</li></ol>
<h3>Chairing well</h3>
<ul><li>Start on time even if people are missing.</li>
<li>One person speaks at a time. Use an object passed hand to hand if needed.</li>
<li>Stop speeches: "Thanks. In one sentence, what are you proposing?"</li>
<li>Rotate the chair monthly so it does not become the leader's stage.</li>
<li>The note-taker reads back decisions before everyone leaves.</li></ul>
<h3>Common mistakes</h3>
<ul><li>Solving every problem in the full meeting. Pass it to the two or three people it affects.</li>
<li>Meeting at meal times when people are hungry and short-tempered. Meet just after.</li>
<li>No notes, so the same argument comes back every week.</li></ul>`,
    scale: { 1: '<p>Alone, do the stand-up with yourself on paper each morning: safety, stores, today\'s three jobs.</p>',
      10: '<p>About 10: one daily stand-up for everyone, one weekly meeting.</p>',
      70: '<p>Up to 70: each household or team holds its own stand-up, then team leaders meet for 15 minutes. The weekly meeting is for all adults, with a written agenda posted 1 day ahead.</p>' },
    src: 'Our own words, drawing on emergency operations briefing practice (Australasian Inter-Service Incident Management System, AIIMS)' },

  { id: 'conflict', icon: 'heart', t: 'Settling a dispute before it becomes a fight',
    k: 'conflict mediation argument dispute calm down mediator talk resolve feud',
    q: 'Separate the people, let both cool down, then sit them with a neutral mediator. Each speaks without interruption, the mediator repeats back what each wants, and they agree one concrete change with a date to check. Most disputes are about work, food, noise, space or respect.',
    body: `
<h3>The causes, nearly always</h3>
<p>Unfair work, unfair food, noise and sleep, too little space, children, partners, and feeling disrespected. Find the real cause: an argument about a dropped tool is often about who works hardest.</p>
<h3>When it is heating up</h3>
<ol><li>Step between, calm voice, low and slow. "Let's sort this out properly, not here."</li>
<li>Separate them to different jobs for at least an hour. Anger takes 20 minutes or more to settle.</li>
<li>If anyone has a weapon or tool raised, everyone else steps back and the watch leader takes charge. Do not grab it unless trained.</li></ol>
<h3>Mediation in six steps</h3>
<ol><li><b>Neutral mediator.</b> Someone neither side is close to. Groups of 10 or more should name one in the charter.</li>
<li><b>Ground rules.</b> One speaks at a time, no insults, what is said stays in the room unless it is a crime or a danger.</li>
<li><b>Each tells it.</b> 3 to 5 minutes each, uninterrupted.</li>
<li><b>Repeat back.</b> The mediator says "So what you need is..." until each agrees that is right.</li>
<li><b>Options.</b> Both suggest changes. The mediator writes them down.</li>
<li><b>Agree one or two things</b> they will each do, and a date to check (usually 1 week). Write it, both sign.</li></ol>
<h3>If mediation fails</h3>
<p>Take it to a hearing (next chapter). If two people cannot live together, a change of household, work team or sleeping place is often the fix. That is not a punishment.</p>
<h3>Common mistakes</h3>
<ul><li>The leader taking sides with a friend. Use a mediator neither side is close to.</li>
<li>Talking it out while still angry.</li>
<li>Agreeing to "get along better". Agree something you can check: "Sam does the water run on Tuesdays, Ali on Thursdays."</li></ul>`,
    scale: { 1: '<p>Alone, the conflict is with yourself or with a group you meet. Stay calm, keep your word, and walk away from a trade that turns hostile.</p>',
      10: '<p>About 10: name one mediator and a backup. Most disputes are settled in one sitting.</p>',
      70: '<p>Up to 70: two or three trained mediators, a complaints box or a set time each week, and a written record of every agreement.</p>' },
    src: 'Fisher and Ury, Getting to Yes (interest-based negotiation); Australian community justice centres mediation model; our own words' },

  { id: 'hearing', icon: 'list', t: 'A fair hearing when someone breaks the rules',
    k: 'hearing trial justice accused evidence witnesses verdict fairness due process theft assault',
    q: 'Write down the complaint, tell the accused what it is, and hold the hearing within 3 days in front of three people who are not involved. Hear the complaint, the witnesses and the accused, then decide on the balance of what you heard. The accused can bring a friend to speak for them. Write the decision and the reason.',
    body: `
<h3>Why process matters</h3>
<p>When people believe punishment depends on who you are, they stop trusting the group, hide things and take sides. A short fair process protects the group as much as the accused. It also stops mob anger, which is how groups do terrible things to innocent people.</p>
<h3>Serious matters go outside if you can</h3>
<p class="warn">Serious crimes (assault causing injury, sexual assault, a death, a child at risk) are police matters. If any police or court is reachable, hand it over, keep the people apart and keep any evidence. Your hearing is for when no outside authority can be reached, and even then for keeping people safe, not for punishment beyond what your charter allows.</p>
<h3>The steps</h3>
<ol><li><b>The complaint in writing.</b> Who, what, when, where, who saw it.</li>
<li><b>Safety now.</b> If there is a risk of harm, keep the people apart until the hearing. That is not a finding of guilt.</li>
<li><b>Tell the accused</b> exactly what is said against them, at least a day before the hearing.</li>
<li><b>Panel of three</b> adults with no close tie to either side. Not the coordinator alone.</li>
<li><b>Hearing.</b> The complainant speaks, then witnesses, then the accused and anyone they bring. The panel asks questions. Everyone is calm and seated.</li>
<li><b>Decide privately.</b> Is it more likely than not that it happened? For serious penalties (leaving the group) the panel should be sure.</li>
<li><b>Announce</b> the finding, the penalty from the scale and the reason, in a sentence or two.</li>
<li><b>Record it</b> in the incident book. The accused can ask for one review by the full council.</li></ol>
<h3>Evidence that counts</h3>
<ul><li>What people saw and heard themselves, written down as soon as possible.</li>
<li>Things: missing stores counted against the ledger, damage, photos with the time.</li>
<li>Not rumour, not "everyone knows what he's like".</li></ul>
<h3>Common mistakes</h3>
<ul><li>Deciding in anger the same night.</li>
<li>Letting the victim\'s friends sit on the panel.</li>
<li>Penalties made up on the day. Use the scale.</li></ul>`,
    scale: { 1: '<p>Alone, this does not apply, but if you join a group, know their process before you need it.</p>',
      10: '<p>About 10: finding three people with no close tie is hard. Use two from your group and one trusted outsider from a neighbouring group if possible.</p>',
      70: '<p>Up to 70: a standing panel list of 6 to 9 people, three chosen for each hearing. A record clerk keeps the incident book.</p>' },
    src: 'Principles of natural justice (procedural fairness) as used in Australian administrative law; UN Basic Principles on the use of restorative justice programmes (2002); our own words' },

  { id: 'penalties', icon: 'list', t: 'Penalties that fit: a scale',
    k: 'punishment penalty consequences restitution extra work expulsion warning scale proportional',
    q: 'Use a written scale, lightest first: a talk, a formal warning, making it good (pay back or repair), extra work, loss of a privilege, being watched for a time, and last of all being asked to leave. Never physical punishment, never withholding water or medicine.',
    body: `
<h3>The scale</h3>
<table><tr><th>Step</th><th>Penalty</th><th>Used for</th></tr>
<tr><td>1</td><td>A private talk</td><td>First small slip: late for watch, left a mess</td></tr>
<tr><td>2</td><td>A written warning in the record</td><td>Repeat small slips, a loud fight with no harm</td></tr>
<tr><td>3</td><td>Make it good: replace, repair or pay back in work hours</td><td>Taking, wasting or breaking shared things</td></tr>
<tr><td>4</td><td>Extra work: 2 to 20 hours of an unpopular job</td><td>Skipping work, breaking hygiene rules, sleeping on watch</td></tr>
<tr><td>5</td><td>Loss of a privilege for a set time: no vote, no trades, no luxury share</td><td>Stealing, lying to a hearing</td></tr>
<tr><td>6</td><td>Probation: watched, no access to stores or keys, for 2 to 8 weeks</td><td>Serious theft, threats</td></tr>
<tr><td>7</td><td>Asked to leave, with own belongings and 3 days' food and water</td><td>Violence, repeated serious theft, putting the group in danger</td></tr></table>
<h3>Rules for using it</h3>
<ul><li>Start low for first offences. Most people never repeat after step 2 or 3.</li>
<li>Making it good (step 3) is usually the best answer. It repairs the harm and lets the person stay part of the group.</li>
<li>Write every step 2 and above in the record, so repeat offences are clear.</li>
<li>A penalty ends. When it is done, it is done. Do not keep punishing socially.</li>
<li class="danger">Never: beating, locking someone up without food, water or toilet, withholding medicine, punishing a person's children, or public humiliation. These are crimes and they destroy groups.</li></ul>
<h3>Asking someone to leave</h3>
<p>It is the most serious decision a group makes. Use a two-thirds council vote after a hearing. Give them their belongings, 3 days' food and water, and a map to the nearest other group or relief centre. Tell nearby groups only the plain facts. Change any locks or codes they knew.</p>`,
    scale: { 1: '<p>Alone, not needed.</p>', 10: '<p>About 10: steps 1 to 4 handle nearly everything.</p>', 70: '<p>Up to 70: publish the scale on the board. A record clerk keeps the penalty book and the panel checks it before each decision for consistency.</p>' },
    src: 'Restorative justice practice (NSW Youth Justice Conferencing); Ostrom, graduated sanctions principle, Governing the Commons (1990); our own words' },

  { id: 'slackers', icon: 'worker', t: 'People who will not pull their weight',
    k: 'lazy slacker freeloader not working shirking fair share work hours motivation',
    q: 'First find out why: illness, depression, grief, no skill for the job, or feeling the work is unfair. Fix those first. If someone simply will not work, link their share of luxuries (not of water, basic food or medicine) to hours worked, and track hours openly on the roster.',
    body: `
<h3>Find the reason first</h3>
<table><tr><th>Looks like</th><th>Often really is</th><th>What helps</th></tr>
<tr><td>Lying in bed all day</td><td>Depression, grief, illness</td><td>A health check, Staying sane chapters, small jobs with a partner</td></tr>
<tr><td>Avoiding one job</td><td>Can't do it, scared of it, injured</td><td>Teach it, or swap for another job</td></tr>
<tr><td>Doing it badly</td><td>Never shown how</td><td>Pair with someone skilled for a week</td></tr>
<tr><td>Stopped working after a fight</td><td>Feels the work split is unfair</td><td>Show the roster hours openly; fix any real unfairness</td></tr>
<tr><td>Won't work, takes more than share</td><td>Freeloading</td><td>See below</td></tr></table>
<h3>Make the work visible</h3>
<ul><li>Keep a roster with hours (Work and watch roster in Tools). When everyone can see the hours, most slacking stops on its own.</li>
<li>Give each person at least one job they own, not just "help".</li>
<li>Rotate the worst jobs (toilets, washing, night watch) so nobody is stuck with them.</li></ul>
<h3>When someone simply will not</h3>
<ol><li>Private talk with two council members. Plain facts: hours expected, hours done.</li>
<li>A written plan: the hours to make up, over two weeks.</li>
<li>Then: share of extras (tobacco, coffee, sugar, alcohol, the better cuts, trade goods) linked to hours worked.</li>
<li>If it goes on for a month with no reason, a hearing under the charter.</li></ol>
<p class="warn">Never cut water, basic rations or medicine for not working. That is the line between a fair group and a cruel one, and it is also how illness spreads.</p>`,
    scale: { 1: '<p>Alone, the slacker is you on a bad day. Set three jobs a day and tick them off.</p>',
      10: '<p>About 10: one person not working is 10% of the labour. Deal with it in the first week.</p>',
      70: '<p>Up to 70: team leaders track hours; the council only sees cases that teams cannot fix.</p>' },
    src: 'Ostrom, Governing the Commons (1990), monitoring principle; Psychological First Aid field guides (WHO 2011) for spotting distress; our own words' },

  { id: 'leaders', icon: 'star', t: 'Keeping leaders honest',
    k: 'leader power abuse tyrant corruption term limits accountability checks balance coordinator',
    q: 'Give leaders short terms (3 months to start), a way to remove them by vote, open books for stores, and no control of both the food and the weapons. Leaders eat the same rations as everyone and do some of the ordinary work. Anyone who wants to be leader for ever is the wrong person.',
    body: `
<h3>Warning signs</h3>
<ul><li>A leader eats, sleeps or lives better than the rest without a reason the group agreed.</li>
<li>Stores records are kept private or "lost".</li>
<li>Decisions are announced instead of discussed.</li>
<li>Critics are given the worst jobs, or are told to leave.</li>
<li>One person or small group holds the keys to food, water, fuel and any weapons.</li>
<li>Talk of "outsiders" as enemies to keep people in line.</li></ul>
<h3>Checks that work</h3>
<ol><li><b>Short terms.</b> 3 months first, then 6. A leader can stand again.</li>
<li><b>Removal by vote</b> written in the charter, two-thirds of adults.</li>
<li><b>Split the keys.</b> The stores officer is not the coordinator. Security is not stores. Two people for the reserve store.</li>
<li><b>Open books.</b> Stores ledger readable by any adult at the weekly meeting.</li>
<li><b>Same rations.</b> Leaders get no extra unless the group votes it (for example, for hard physical work).</li>
<li><b>Ordinary work.</b> Leaders do at least one ordinary rostered job a day.</li>
<li><b>A mediator and a hearing panel</b> who are not the leaders.</li></ol>
<h3>What a good leader does</h3>
<ul><li>Listens first, decides clearly, explains why.</li>
<li>Gives credit, takes blame.</li>
<li>Trains a deputy from week one.</li>
<li>Keeps people informed even when the news is bad.</li></ul>`,
    scale: { 1: '<p>Alone, you are the leader. Keep a diary of decisions so you can see your own mistakes.</p>',
      10: '<p>About 10: one coordinator and a deputy, a stores officer who is someone else.</p>',
      70: '<p>Up to 70: a council with fixed terms, separate stores, health and security leads, and an elected mediator. No one person holds more than one key role.</p>' },
    src: 'Ostrom, Governing the Commons (1990); Acemoglu and Robinson, Why Nations Fail (2012), on extractive leadership; our own words' },

  { id: 'rumours', icon: 'info', t: 'News, rumours and keeping people informed',
    k: 'rumour misinformation news radio information board panic morale truth',
    q: 'Keep one information board with three columns: Confirmed (who saw it and when), Unconfirmed, and Wrong. Update it after every radio listen or scout trip. Bad news told early and plainly does less harm than rumour.',
    body: `
<h3>The information board</h3>
<table><tr><th>Confirmed</th><th>Unconfirmed</th><th>Proved wrong</th></tr>
<tr><td>Fact, who saw or heard it, date and time</td><td>What people are saying, source</td><td>Rumours that were checked and false</td></tr></table>
<h3>Sources to rely on (Australia)</h3>
<ul><li>ABC local radio is the official emergency broadcaster. Note frequencies in the records box.</li>
<li>State emergency service and police announcements.</li>
<li>Your own scouts: two people, written notes, times and places.</li></ul>
<h3>Telling bad news</h3>
<ol><li>Tell the whole group at once, not in whispers.</li>
<li>Say what you know, what you don't, and what you are doing about it.</li>
<li>Give people a job. Action is the best cure for fear.</li></ol>`,
    scale: { 1: '<p>Alone, keep a notebook with the same three columns.</p>', 10: '<p>About 10: one board by the kitchen.</p>', 70: '<p>Up to 70: a board at each household and a records officer who keeps the master board.</p>' },
    src: 'ABC Emergency broadcasting; WHO risk communication guidance (2017); our own words' }
  ]
});
