Book.add({ id: 'trade', title: 'Trading and barter', icon: '🔄', sub: 'People', tile: 'Swap goods and skills fairly',
  intro: 'When money is short or the shops are shut, people go back to swapping. Done well, trading builds friendships and gets everyone what they need. Done badly, it starts feuds. This book covers what holds value, how to deal fairly, and the rules that still apply.',
  chapters: [
  { id: 'value', icon: '💎', t: 'What holds value', k: 'barter value goods trade items useful',
    body: '<p>In a long disruption, the things that trade best are things people use up and can\'t easily make:</p><ul>' +
    '<li><b>Everyday consumables</b>: salt, sugar, coffee and tea, cooking oil, matches and lighters, batteries, soap, toilet paper, sanitary products.</li>' +
    '<li><b>Health</b>: basic first aid supplies, over-the-counter pain relief (never prescription medicine: supplying it is illegal), reading glasses, sunscreen, insect repellent.</li>' +
    '<li><b>Food production</b>: seeds (open-pollinated, so they breed true), seedlings, laying hens, fertile eggs.</li>' +
    '<li><b>Fixing things</b>: nails, screws, wire, tape, cable ties, glue, thread and needles, small tools.</li>' +
    '<li><b>Fuel</b>: firewood, gas bottles (stored and swapped safely).</li></ul>' +
    '<div class="tip">Things people say will be "currency" (ammunition, alcohol, cigarettes) come with legal problems: you need a licence to hold or transfer ammunition, and selling alcohol or tobacco needs licences too. Stick to everyday goods and skills.</div>' },
  { id: 'skills', icon: '🛠️', t: 'Skills are the best trade goods', k: 'skills services labour trade hours',
    body: '<p>Goods runs out; skills don\'t. Every one of these is worth a lot when the tradies can\'t come:</p><ul>' +
    '<li>First aid and nursing; childcare; teaching.</li><li>Sewing and mending; shoe and boot repair.</li><li>Small engine, bike and chainsaw repair; sharpening tools.</li>' +
    '<li>Butchering and preserving; baking bread; brewing for your own use.</li><li>Gardening, seed saving, animal care.</li><li>Haircuts, carpentry, fencing.</li></ul>' +
    '<p>A <b>time bank</b> works well in a community: one hour of anyone\'s work = one hour credit, whatever the job. It keeps things simple and fair, and values the carer and the mechanic equally.</p>' },
  { id: 'fair', icon: '🤝', t: 'Dealing fairly', k: 'fair trade honest deal negotiate',
    body: '<ol><li><b>Agree the swap clearly</b> before handing anything over: what, how much, what condition, when.</li>' +
    '<li><b>Show it working.</b> Test tools and gear in front of each other.</li><li><b>Write it down</b> for anything big or anything owed later. Both people keep a copy.</li>' +
    '<li><b>Don\'t take advantage</b> of desperate people. Word spreads; next time you will be the one in need.</li><li><b>Keep promises</b>, even small ones. Your reputation is the one thing you can\'t replace.</li></ol>' +
    '<div data-calc="swap"></div>' },
  { id: 'worth', icon: '🏷️', t: 'Rough swap values', k: 'value worth price eggs bread hour swap table',
    body: '<p>There are no fixed prices in barter, but a starting point helps. Count in <b>hours of work</b> (one hour of anyone\'s work = one unit):</p><table>' +
    '<tr><th>Item or job</th><th>Rough value</th></tr><tr><td>A dozen eggs</td><td>about 1 hour</td></tr><tr><td>A homemade loaf of bread</td><td>about 1 hour</td></tr>' +
    '<tr><td>A bar of cured homemade soap</td><td>about 1 hour</td></tr><tr><td>A tray of 24 vegie seedlings</td><td>2–3 hours</td></tr>' +
    '<tr><td>Sharpening an axe or chainsaw chain</td><td>about 1 hour</td></tr><tr><td>A haircut</td><td>about 1 hour</td></tr>' +
    '<tr><td>A trailer load of split firewood</td><td>6–8 hours</td></tr><tr><td>A day of babysitting or farm work</td><td>8 hours</td></tr></table>' +
    '<p>Adjust for scarcity: in a shortage, fuel, salt, batteries and medicines can be worth far more than their work time. Be fair anyway. Check a deal with the <a href="books.html#trade/trade-basics">fair swap calculator</a>.</p>' },
  { id: 'market', icon: '🏪', t: 'Running a swap meet or market', k: 'swap meet market organise community',
    body: '<ul><li>Pick a safe, public, regular spot and time (Saturday morning at the hall).</li><li>Set simple rules: no weapons, no alcohol, no prescription medicines, food must be labelled with what is in it and when it was made.</li>' +
    '<li>Have a notice board for skills offered and wanted.</li><li>A couple of volunteers keep an eye on things and settle disputes.</li>' +
    '<li>Check with council: markets on public land usually need permission, and food sold to the public is covered by food safety rules.</li></ul>' },
  { id: 'scams', icon: '🚩', t: 'Trading safely', k: 'trade safety meet stranger scam fake',
    body: '<ul><li>Meet in public, in daylight, with someone else around. Don\'t invite strangers to your stores.</li><li>Bring only what you are trading.</li>' +
    '<li>Watch for watered fuel, short weights, fake brands, dead batteries and "fresh" eggs that aren\'t.</li><li>Carry small amounts and small items so you don\'t need change.</li>' +
    '<li>If a deal feels pressured or too good, walk away.</li></ul>' },
  { id: 'records', icon: '📒', t: 'Keeping records', k: 'records ledger credit debt owe',
    body: '<p>A simple ledger book: date, who, what you gave, what you got, anything still owed, both signatures for big deals. Settle debts regularly. Arguments over "I thought we were square" can be ended in seconds with a written record.</p>' +
    '<table><tr><th>Date</th><th>With</th><th>We gave</th><th>We got</th><th>Owed</th><th>Signed</th></tr>' +
    '<tr><td>3 Mar</td><td>J. Nguyen</td><td>2 doz eggs</td><td>Saw sharpened</td><td>Nil</td><td>JN / ZH</td></tr>' +
    '<tr><td>5 Mar</td><td>Hall family</td><td>Day of fencing (8 h)</td><td>20 kg potatoes (5 h)</td><td>3 h to us</td><td>MH / ZH</td></tr></table>' +
    '<ul><li><b>Balance monthly</b>: add up what each household owes and agree it out loud.</li><li><b>Write in ink</b>, never rub out; correct with a single line and initials.</li>' +
    '<li><b>Keep a copy</b> with the other party for big deals.</li><li>The phone version is under <a href="tools.html#t-ledger">Tools &gt; Records &gt; Barter ledger</a>; the paper version is in the <a href="forms.html">printable forms</a>.</li></ul>' },
  { id: 'tax', icon: '🧾', t: 'Barter and the law', k: 'tax ato gst barter law consumer rights',
    body: '<div class="law"><ul><li>Swapping things privately between neighbours is generally fine.</li>' +
    '<li>If you barter <b>as part of a business</b>, the ATO treats it like a sale: it counts as income and GST may apply. See ato.gov.au, "barter and trade exchanges".</li>' +
    '<li>Selling food to the public, alcohol, tobacco, firearms, ammunition, prescription medicines and some animals and plants all need licences or are banned. Moving plants, soil and some produce between states can be restricted for pest and disease reasons.</li>' +
    '<li>Australian Consumer Law gives buyers rights when goods are sold by a business; private swaps have far less protection, so check before you trade.</li></ul></div>' },
  { id: 'agreements', icon: '✍️', t: 'Simple written agreements', k: 'agreement contract written deal lend borrow tools',
    body: '<p>For any deal that runs over time (lending a tool, sharing a cow, work now for food later), write a few lines and both sign:</p><ul>' +
    '<li>Date, both names.</li><li>What each person gives, how much, and when.</li><li>Condition it is in now (for loans: photo it).</li>' +
    '<li>What happens if it breaks, dies or isn\'t delivered.</li><li>When the deal ends.</li></ul>' +
    '<p>It feels awkward between friends. It is far less awkward than a fight later. A simple written agreement between private people can be a legally binding contract, so keep it fair and clear.</p>' },
  { id: 'lending', icon: '🔧', t: 'Sharing tools and equipment', k: 'tool library share lend borrow equipment community',
    body: '<ul><li>A <b>street tool library</b>: one list of who owns what (trailer, chainsaw, ladder, generator, pressure canner), a sign-out book, and a rule that it comes back clean, sharp and fuelled.</li>' +
    '<li>Big items can be <b>bought in shares</b>; write down who owns what share and who stores it.</li>' +
    '<li>Dangerous tools (chainsaws, splitters) only lent to people who have shown they can use them safely.</li>' +
    '<li>Many councils and libraries already run free tool libraries and repair cafés: join one now.</li></ul>' }
  ] });
