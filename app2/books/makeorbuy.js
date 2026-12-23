/* Make it or buy it: cost and time maths. Own words; prices are rough 2026 Australian examples, the calculators use your numbers. */
Book.add({
  id: 'makeorbuy', title: 'Make it or buy it', icon: '⚖️', sub: 'Book 6', tile: 'Is it worth growing, raising or making it yourself? The money and time maths.',
  intro: 'Doing it yourself is not always cheaper. Sometimes it costs more but buys you skill, quality and independence. This book helps you decide with real numbers. Prices are rough examples: put your own into the calculators.',
  chapters: [
    { id: 'how', icon: '🧮', t: 'How to do the maths', k: 'cost per hour value time',
      body: '<ol><li>Find the <b>shop price</b> of what you would make.</li><li>Add up your <b>costs</b>: ingredients, feed, seed, water, power, gas, containers, and a share of equipment (a $400 pressure canner used for 10 years is $40 a year).</li>' +
        '<li>Count your <b>time</b>, including cleaning up and shopping for ingredients.</li><li>Saving ÷ hours = what you "earn" per hour. Compare that with what your time is worth to you.</li></ol>' +
        '<p>Then add the things money doesn\'t show: freshness, knowing what is in it, a skill you can use when shops are shut, and enjoyment. Or the minus side: time away from family, failures, and storage space.</p>' +
        '<div data-calc="makebuy"></div>' },
    { id: 'usually', icon: '✅', t: 'Usually worth doing yourself', k: 'worth it herbs eggs bread',
      body: '<ul><li><b>Herbs and salad greens:</b> a $4 punnet of seedlings becomes months of picking. The best value in the garden.</li>' +
        '<li><b>Bread:</b> flour, yeast and salt for a loaf cost about $1 to $1.50 vs $5 to $8 for a bakery loaf. A bread maker or a no-knead method cuts the time to minutes.</li>' +
        '<li><b>Tomatoes, zucchini, beans, chillies, silverbeet:</b> heavy croppers; homegrown taste much better.</li>' +
        '<li><b>Stock, soups and meals from scratch:</b> large savings over ready-made.</li>' +
        '<li><b>Fruit trees:</b> slow to start, then decades of fruit for little work.</li>' +
        '<li><b>Composting:</b> free fertiliser and less rubbish.</li>' +
        '<li><b>Mending and sharpening:</b> a 10-minute repair saves a replacement.</li></ul>' },
    { id: 'depends', icon: '🤔', t: 'It depends', k: 'eggs chickens honey meat preserving',
      body: '<ul><li><b>Eggs:</b> with bought feed, backyard eggs often cost about the same as free-range eggs from the shop. They get cheaper with scraps and free-ranging, and better: fresher, and the hens eat weeds and make manure. Use the Backyard eggs calculator.</li>' +
        '<li><b>Honey:</b> the hive, suit and extractor cost a few hundred dollars; a good year pays it back. Bad years happen.</li>' +
        '<li><b>Meat birds and rabbits:</b> often cost the same as cheap supermarket meat, but you know how they lived.</li>' +
        '<li><b>Preserving gluts:</b> worth it when you grew or were given the fruit; often not if you buy fruit to bottle.</li>' +
        '<li><b>Potatoes and onions:</b> cheap in shops. Grow them for food security and taste, not to save money.</li></ul>' },
    { id: 'rarely', icon: '❌', t: 'Rarely worth it for money alone', k: 'wheat grain flour milk cow',
      body: '<ul><li><b>Grain (wheat, oats, rice):</b> needs a lot of land, machinery and processing. Buy and store it; grow potatoes and sweet potato instead for home calories.</li>' +
        '<li><b>Sugar and cooking oil:</b> very hard to make at home. Store them. (Honey and sunflower or olive oil are the home options.)</li>' +
        '<li><b>A house cow:</b> great milk and a lot of daily work; cheaper to buy milk unless you use it all (cheese, butter, calves, pigs).</li>' +
        '<li><b>Clothes from scratch:</b> fabric often costs more than cheap clothes. Mending is the money-saver. (Sewing and leather work: <a class="xapp" href="xapp:3/index.html">Machines, Power &amp; Build</a>.)</li></ul>' +
        '<p>"Rarely worth it for money" doesn\'t mean "don\'t". In a long emergency, being able to do it at all is what counts. Learn the skill small, store the bulk.</p>' },
    { id: 'skills', icon: '🧠', t: 'Skills that pay the most', k: 'skills trade barter learn',
      body: '<ul><li>Cooking from basic ingredients.</li><li>Growing calorie crops and saving seed.</li><li>Keeping chickens healthy.</li><li>Safe preserving (drying, fermenting, pressure canning).</li><li>First aid (see <a href="books.html#medicine">Medicine</a>).</li><li>Fixing things: tools, pumps, small engines, fences.</li><li>Water treatment.</li></ul>' +
        '<p>Skills are also what you can trade with neighbours after a disaster. Trading, groups and community: <a class="xapp" href="xapp:4/index.html">Knowledge &amp; People</a>.</p><h3>How to learn them fast</h3><ul><li>Learn from people: local gardening clubs, Country Women\'s Association, Men\'s Sheds, beekeeping and poultry clubs, TAFE short courses.</li><li>One skill a month: practise until you can do it without the book.</li><li>Teach it back to someone: it is the quickest way to find what you don\'t know.</li><li>Keep a skills list for your household or group: who can do what, and who is learning it.</li></ul><h3>Skills worth most in a long emergency</h3><table><tr><th>Skill</th><th>Why</th></tr><tr><td>Safe water and sanitation</td><td>Stops the diseases that kill most people</td></tr><tr><td>Calorie gardening and seed saving</td><td>Food every year</td></tr><tr><td>Animal husbandry and butchering</td><td>Protein, fat, leather, manure</td></tr><tr><td>Preserving</td><td>Turns a harvest into a year of food</td></tr><tr><td>First aid and nursing</td><td>Keeps people alive and working</td></tr><tr><td>Repairs, tools, small engines</td><td>Keeps everything else running</td></tr></table>' }
  ]
});
