/* teaching.js (SK Pro, 18 Nov 2026): new guide for SK People & Groups.
   Teaching and passing on skills: a school with no school, reading in 12 weeks, maths that matters, a course by age,
   apprenticeships, cross-training adults, protecting knowledge. Replaces the old thin kids chapters and the
   rebuild apprentice, literacy and library chapters. Written in our own words. */
Book.add({
  id: 'teaching', title: 'Teaching and passing on skills', icon: 'book',
  sub: 'A school with no school, apprenticeships, and making sure no skill dies with one person',
  intro: 'Children who cannot read or count at 12 will be the weak point of the group at 25. Adults who are the only person who can do a job are a single point of failure. These chapters set up teaching that works with a few books, a slate and an hour or two a day.',
  chapters: [

  { id: 'school', icon: 'home', t: 'Run a school with no school',
    k: 'school home school classroom timetable teacher lessons children education daily',
    q: 'Two to three hours every morning, six days a week, at the same time and place. Reading, writing and maths every day; practical skills, science and history through real work in the afternoon. Mix ages: older children teach younger ones. One adult in charge, rostered helpers.',
    body: `
<h3>Why it matters now</h3>
<p>Routine calms children after a disaster faster than anything else. School also frees adults to work, and it is the only way the group's knowledge outlives the people who hold it.</p>
<h3>What you need</h3>
<ul><li>A quiet covered space, a table or boards on trestles, something to sit on.</li>
<li>Something to write on: exercise books, a whiteboard, slates (any flat dark board painted with blackboard paint, or smooth slate), chalk. Paper runs out: keep it for work worth keeping.</li>
<li>Books: any picture books, a dictionary, an atlas, an old school maths text. App 5, the Rebuild Library, holds free reading and maths books.</li></ul>
<h3>A day that works</h3>
<table><tr><th>Time</th><th>What</th></tr>
<tr><td>8:30</td><td>Start together: date, weather, today's jobs (5 min)</td></tr>
<tr><td>8:35</td><td>Reading and phonics, in age groups (45 min)</td></tr>
<tr><td>9:20</td><td>Movement break (10 min)</td></tr>
<tr><td>9:30</td><td>Maths, in age groups (40 min)</td></tr>
<tr><td>10:10</td><td>Snack and play (20 min)</td></tr>
<tr><td>10:30</td><td>Writing: diary, letters, records for the group (30 min)</td></tr>
<tr><td>11:00</td><td>Topic: science, health, history, geography through a real job (45 min)</td></tr>
<tr><td>Afternoon</td><td>Work alongside adults: garden, kitchen, workshop, animals</td></tr></table>
<h3>Age groups</h3>
<ul><li><b>3 to 5:</b> stories read aloud, letter sounds, counting things, drawing, lots of play. 1 hour at most.</li>
<li><b>6 to 8:</b> learning to read and add. 2 hours.</li>
<li><b>9 to 12:</b> reading to learn, times tables to 12, fractions, measuring, writing records. 2.5 hours.</li>
<li><b>13 and over:</b> half school, half apprenticeship (see Apprenticeships). They should teach the little ones one session a day.</li></ul>
<h3>Common mistakes</h3>
<ul><li>Stopping school "until things settle". They never settle; children slip back fast.</li>
<li>All lecture. Children learn by doing: count the eggs, weigh the flour, measure the bed.</li>
<li>Only one teacher, who then gets sick. Roster at least two.</li></ul>`,
    scale: { 1: '<p>One adult with one or two children: 1 to 2 hours in the morning, then teach through every job you do together.</p>',
      10: '<p>About 10 people usually means 2 to 4 children: one teacher, one mixed group.</p>',
      70: '<p>Up to 70 people may have 15 to 25 children: three groups (3 to 7, 8 to 11, 12 and over), a head teacher, two rostered helpers each day, and older students teaching the youngest.</p>' },
    src: 'UNICEF and INEE, Minimum Standards for Education in Emergencies (2010); Australian Curriculum (ACARA) for year-level skills; our own words' },

  { id: 'reading', icon: 'book', t: 'Teach reading in about 12 weeks',
    k: 'reading phonics letters sounds literacy spelling teach to read synthetic phonics adults',
    q: 'Teach the sounds letters make, not their names, and how to blend them: s-a-t is "sat". About 15 minutes a day, every day. Start with s a t p i n, then add a few sounds a week. Most children of 5 to 7 and most adults who never learned can read simple books in about 12 weeks.',
    body: `
<h3>The method: synthetic phonics</h3>
<p>English is written in about 44 sounds. Teach the sound each letter or letter pair makes, then blend sounds into words. This is how Australian schools are now required to teach early reading because it works for nearly everyone.</p>
<h3>The order (about 3 to 5 new sounds a week)</h3>
<ol><li>s a t p i n</li><li>m d g o c k</li><li>ck e u r h b</li><li>f ff l ll ss</li><li>j v w x y z zz qu</li><li>ch sh th ng</li><li>ai ee igh oa oo ar or ur ow oi</li><li>ear air ure er</li><li>Then other spellings of the same sounds: ay a-e, ea e-e, ie i-e, o-e ow, ue u-e ew.</li></ol>
<h3>Each 15-minute lesson</h3>
<ol><li><b>Review</b> (3 min): flash yesterday's sounds.</li>
<li><b>New sound</b> (3 min): say it, show it, write it in the air and on the slate.</li>
<li><b>Blend</b> (5 min): build words with letters you know: s-a-t, p-i-n, t-a-p. Point to each letter, then sweep your finger and say the word.</li>
<li><b>Read</b> (3 min): a short sentence using only known sounds. "Sam sat in a tin."</li>
<li><b>Write</b> (1 min): say a word, the learner writes it by sounds.</li></ol>
<h3>Tricky words</h3>
<p>A few common words do not follow the rules: the, to, I, no, go, was, said, you, they, are, my, her, all, some, come. Teach them by sight, two a week.</p>
<h3>After 12 weeks</h3>
<ul><li>Read aloud together 15 minutes daily from any book.</li>
<li>Have them read the group's notices, labels and records. Real reading for real reasons.</li></ul>
<h3>Teaching adults</h3>
<p>Same method, adult words, in private. Many adults hide that they cannot read. Never test them in front of others.</p>`,
    scale: { 1: '<p>One learner: 15 minutes a day, every day, beats an hour once a week.</p>', 10: '<p>About 10: one teacher, learners together if at the same stage.</p>', 70: '<p>Up to 70: group learners by the sound they are up to, not by age. Older readers listen to younger ones read.</p>' },
    src: 'Australian Government, Year 1 Phonics Check and Rose Review (UK, 2006) on systematic synthetic phonics; NSW Department of Education phonics guidance' },

  { id: 'maths', icon: 'calc', t: 'Maths that the group actually needs',
    k: 'maths numbers arithmetic times tables fractions measuring area volume percent teaching',
    q: 'In order: counting and place value, adding and taking away, times tables to 12, dividing, fractions, decimals, measuring length, weight and volume, area and volume, percentages and simple ratios. Teach every step with real things: seeds, rations, rope, water tanks.',
    body: `
<h3>The ladder (each step needs the one before)</h3>
<table><tr><th>Step</th><th>Typical age</th><th>Real job to practise on</th></tr>
<tr><td>Count to 100, groups of 10</td><td>4 to 6</td><td>Count eggs, seeds, firewood in bundles of 10</td></tr>
<tr><td>Add and take away to 100</td><td>6 to 7</td><td>Stores in and out</td></tr>
<tr><td>Times tables to 12</td><td>7 to 9</td><td>Rows of plants, rations for people</td></tr>
<tr><td>Divide and share</td><td>8 to 9</td><td>Share a harvest among households</td></tr>
<tr><td>Fractions</td><td>8 to 10</td><td>Half a loaf, a quarter cup, recipe halving</td></tr>
<tr><td>Measure: mm, cm, m, g, kg, mL, L</td><td>8 to 10</td><td>Garden beds, cooking, medicine doses</td></tr>
<tr><td>Decimals and money</td><td>9 to 11</td><td>Trade ledger</td></tr>
<tr><td>Area and volume</td><td>10 to 12</td><td>Bed size, tank litres, roof catchment</td></tr>
<tr><td>Percent and ratio</td><td>11 to 13</td><td>Mixes, germination rates, dilutions</td></tr>
<tr><td>Basic algebra and graphs</td><td>12 and over</td><td>Planning, weather diary graphs</td></tr></table>
<p>The Practical maths guide in this app has the working for each of these with examples. The Tools tab has calculators to check answers, not to replace learning.</p>
<h3>Times tables</h3>
<p>Learn by chanting and games, two tables a week: 2, 10, 5, then 3, 4, then 6, 8, then 7, 9, 11, 12. A child who knows them cold by 10 can do nearly every practical calculation in their head.</p>`,
    scale: { 1: '<p>One learner: 15 minutes a day plus a real job using numbers.</p>', 10: '<p>About 10: one maths session a day.</p>', 70: '<p>Up to 70: group by step on the ladder, not by age.</p>' },
    src: 'Australian Curriculum: Mathematics (ACARA) year-level content; our own words' },

  { id: 'course', icon: 'list', t: 'What to teach, age by age',
    k: 'curriculum syllabus what to teach year by year skills by age life skills children teenagers',
    q: 'By 8: read, add, swim if possible, basic first aid, fire safety, garden and kitchen help. By 12: read anything, times tables, measure, cook a meal, use hand tools, care for animals, navigate with a map. By 16: a trade started, first aid certificate level, run a job alone.',
    body: `
<h3>Ages 3 to 5</h3>
<ul><li>Letter sounds, counting to 20, colours and shapes.</li><li>Wash hands properly, use the toilet, dress themselves.</li><li>Stay away from fire, water, tools and animals unless with an adult. Know their full name and the group's name.</li><li>Carry small loads, water seedlings, collect eggs.</li></ul>
<h3>Ages 6 to 8</h3>
<ul><li>Read simple books, write sentences, add and take away.</li><li>Basic first aid: call for help, press on bleeding, cool a burn with water for 20 minutes.</li><li>Fire safety: stop, drop and roll.</li><li>Swim and water safety where possible.</li><li>Garden: plant seeds, weed, harvest. Kitchen: wash, peel, measure.</li></ul>
<h3>Ages 9 to 12</h3>
<ul><li>Read to learn. Times tables, fractions, measuring, area.</li><li>Cook a simple meal; safe knife use.</li><li>Hand tools: hammer, saw, drill, screwdriver, spade.</li><li>Care for hens, goats or rabbits daily.</li><li>Read a map, use a compass, find north by the sun.</li><li>Light and put out a fire safely; split kindling.</li><li>Recognise dangerous plants, snakes and spiders of your area.</li></ul>
<h3>Ages 13 to 16</h3>
<ul><li>Half the day in an apprenticeship.</li><li>Full first aid (CPR, bleeding, fractures, choking, and calling 000 in AU or 111 in NZ).</li><li>Run a job alone: water run, stores count, a garden bed, the hens.</li><li>Basic engine care, sharpening tools, sewing and mending.</li><li>Take a turn on watch with an adult.</li><li>Group skills: run a meeting, keep a record, settle a dispute.</li></ul>
<h3>Teenagers who are struggling</h3>
<p>Give them real responsibility and a skilled adult to learn from. Teenagers who are trusted with real work usually step up; those treated as children often drift.</p>`,
    scale: { 1: '<p>One child: weave these into every day\'s work.</p>', 10: '<p>About 10: keep a skills list for each child in the people register.</p>', 70: '<p>Up to 70: the head teacher keeps a chart of every child against this list and reports to the council each term.</p>' },
    src: 'Australian Curriculum (ACARA); Royal Life Saving Society Australia, swim and survive guidelines; ANZCOR first aid; our own words' },

  { id: 'apprentice', icon: 'worker', t: 'Apprenticeships: passing on a trade',
    k: 'apprentice trade master skill training mentoring workshop learn by doing',
    q: 'Pair every skilled adult with one or two learners. Learner watches, then helps, then does it with the skilled person watching, then does it alone and the skilled person checks. Keep a skills card for each learner, signed off one task at a time.',
    body: `
<h3>The four stages</h3>
<ol><li><b>Watch.</b> The skilled person does the job and explains each step aloud.</li>
<li><b>Help.</b> The learner does the easy parts.</li>
<li><b>Do, watched.</b> The learner does the whole job; the skilled person stops mistakes before they are dangerous.</li>
<li><b>Do alone, checked.</b> The skilled person checks the result. Sign it off on the skills card.</li></ol>
<h3>Skills card (one per learner per trade)</h3>
<table><tr><th>Task</th><th>Watched</th><th>Helped</th><th>Done, watched</th><th>Signed off</th></tr>
<tr><td>e.g. Sharpen an axe</td><td>date</td><td>date</td><td>date</td><td>date, initials</td></tr></table>
<h3>Trades the group needs first</h3>
<ul><li>Gardening and seed saving, animal care, butchering (SK Food, Water &amp; Health)</li>
<li>First aid and nursing (SK Food, Water &amp; Health)</li>
<li>Carpentry and building, small engines, metalwork, power (SK Machines, Power &amp; Build)</li>
<li>Sewing and mending, cooking for many, preserving food</li>
<li>Records and teaching (this app)</li></ul>`,
    scale: { 1: '<p>Alone, teach yourself from the guides and practise each task until you can do it without looking.</p>', 10: '<p>About 10: every adult teaches one skill to one other person.</p>', 70: '<p>Up to 70: each trade lead has 2 to 3 apprentices; the council checks the skills register for any skill only one person holds.</p>' },
    src: 'Australian Apprenticeships competency-based training model; our own words' },

  { id: 'crosstrain', icon: 'people', t: 'No skill held by one person only',
    k: 'cross training skills register backup single point of failure knowledge loss redundancy',
    q: 'List every important skill and who has it. Any skill held by only one person is a risk: pick a second person to learn it this month. Aim for at least two people for every vital job, and three for medicine, water and food.',
    body: `
<h3>How to do it</h3>
<ol><li>Fill in the skills column of the people register in Tools for every adult.</li>
<li>List the vital jobs: first aid, water treatment, food growing, cooking for the group, animal care, engine repair, power, building, records, teaching, watch leader.</li>
<li>For each job count who can do it alone. Mark any with 0 or 1 in red.</li>
<li>Start an apprenticeship for each red job this week.</li>
<li>Recheck every month.</li></ol>
<h3>Write it down too</h3>
<p>Ask each skilled person to write a one-page "how I do it" for their main jobs, with the exact steps, amounts and the mistakes they have seen. Keep these in the records box. Many skills have died because the only person who knew never wrote them down.</p>`,
    scale: { 1: '<p>Alone you are the single point of failure. Learn from the guides the jobs you have never done.</p>', 10: '<p>About 10: two people per vital job.</p>', 70: '<p>Up to 70: three per vital job, and a written how-to for each.</p>' },
    src: 'Our own words' },

  { id: 'library', icon: 'bookmark', t: 'Protecting books and knowledge',
    k: 'library books paper store protect knowledge preserve damp mould insects copy',
    q: 'Keep the group\'s books, manuals and records dry, dark, off the floor and away from fire, in sealed tubs if damp. Copy anything vital by hand into a second book kept in another building. Phones and these apps are a great store while power lasts; paper lasts longer.',
    body: `
<h3>Keeping paper alive</h3>
<ul><li>Store off the floor, away from outside walls, in the driest room.</li>
<li>Sealed plastic tubs with a sachet of silica gel or a bag of dry rice if the air is damp.</li>
<li>Check monthly for silverfish, mould (musty smell, spots) and mice.</li>
<li>Dry a wet book standing open, fanned out, in shade with moving air. Freeze it first if you have a freezer.</li></ul>
<h3>What to print or copy first, while you can</h3>
<ol><li>First aid and medicine doses</li><li>Water treatment</li><li>Growing food and seed saving for your climate</li><li>Your site map and records</li><li>Engine and pump manuals for what you own</li></ol>
<h3>Phones and power</h3>
<p>Keep at least two phones with all five SK apps, charged from solar. Keep one switched off in a sealed tin as a backup. App 5, the Rebuild Library, holds whole books you can read without power once printed.</p>`,
    scale: { 1: '<p>Alone: one sealed tub with your key books and a phone.</p>', 10: '<p>About 10: a shelf and two tubs, kept by the records officer.</p>', 70: '<p>Up to 70: a library room, a librarian, and copies of vital books kept in two buildings.</p>' },
    src: 'National Library of Australia, preservation advice; our own words' }
  ]
});
