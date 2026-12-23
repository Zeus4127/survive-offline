Book.add({ id: 'maths', title: 'Practical maths', icon: '🧮', sub: 'Knowledge', tile: 'Measure, mix, divide and estimate',
  intro: 'The maths you actually use when the shops are shut and the calculator is flat: measuring, mixing, sharing out, estimating and checking. No exams, just methods that work on paper or in your head.',
  chapters: [
  { id: 'head', icon: '🧠', t: 'Doing sums in your head', k: 'mental arithmetic rounding times tables',
    body: '<p>Most real sums only need to be close. Get used to rounding first, working it out, then adjusting.</p><ul>' +
    '<li><b>Round and fix.</b> 48 × 6: think 50 × 6 = 300, then take off 2 × 6 = 12. Answer 288.</li>' +
    '<li><b>Split it up.</b> 23 × 14 = 23 × 10 + 23 × 4 = 230 + 92 = 322.</li>' +
    '<li><b>Halve and double.</b> 16 × 25 is the same as 8 × 50, which is 4 × 100 = 400.</li>' +
    '<li><b>Times 5</b> = times 10, then halve. 36 × 5 = 360 ÷ 2 = 180.</li>' +
    '<li><b>Times 9</b> = times 10, take one lot off. 9 × 47 = 470 − 47 = 423.</li>' +
    '<li><b>Adding a column</b>: add the tens first, then the ones. 38 + 45 + 27 = (30+40+20) + (8+5+7) = 90 + 20 = 110.</li></ul>' +
    '<div class="tip"><b>Check it a second way.</b> If you worked it out by rounding up, check by rounding down. Two methods that agree are worth more than one careful one.</div>' +
    '<h3>Times table you should know cold</h3><p>Up to 12 × 12. If you have children, drill these in the car. Everything else (fractions, percentages, mixing ratios) rests on them.</p>' },
  { id: 'fractions', icon: '🍰', t: 'Fractions, ratios and sharing out', k: 'fraction ratio share divide parts proportion',
    body: '<p>A ratio is just parts. "1 to 4" means 1 part of one thing to 4 parts of another, so 5 parts in total.</p>' +
    '<h3>Sharing by ratio</h3><ol><li>Add up the parts (1 + 4 = 5).</li><li>Divide the total by the parts (20 litres ÷ 5 = 4 litres a part).</li><li>Multiply out (1 part = 4 L, 4 parts = 16 L).</li></ol>' +
    '<h3>Fractions quickly</h3><ul><li>Half of something: divide by 2. A quarter: halve it twice. An eighth: halve it three times.</li>' +
    '<li>A third: divide by 3. Two-thirds: find a third and double it.</li>' +
    '<li>Adding fractions: make the bottoms the same. ½ + ⅓ = 3/6 + 2/6 = 5/6.</li>' +
    '<li>Fraction to decimal: top ÷ bottom. ⅜ = 3 ÷ 8 = 0.375.</li></ul>' +
    '<h3>Fair shares</h3><p>Rations shared among people who work different amounts: decide the rule before the food is on the table (equal shares, or shares by hours worked, with a minimum for children and the sick). Write it down. Arguments over shares cause more trouble than short rations.</p>' +
    '<div data-calc="ratio"></div>' },
  { id: 'percent', icon: '💯', t: 'Percentages', k: 'percent percentage discount increase interest',
    body: '<ul><li><b>10%</b>: move the decimal point one place left. 10% of 240 = 24.</li>' +
    '<li><b>5%</b>: half of 10%. <b>1%</b>: move two places left. <b>25%</b>: a quarter. <b>50%</b>: a half.</li>' +
    '<li><b>Build any percentage</b> from those. 15% of 80 = 10% (8) + 5% (4) = 12.</li>' +
    '<li><b>Percent change</b> = (new − old) ÷ old × 100. Price went from 40 to 50: (10 ÷ 40) × 100 = 25% up.</li>' +
    '<li><b>Careful:</b> up 50% then down 50% does not get you back. 100 → 150 → 75.</li></ul>' +
    '<h3>Interest and debt</h3><p>Simple interest = amount × rate × years. $1,000 at 10% for 3 years = $300. Compound interest grows on itself: $1,000 at 10% compounded yearly is $1,331 after 3 years. The <b>rule of 72</b>: divide 72 by the yearly rate to get roughly how many years until money (or a debt) doubles. At 8%, about 9 years. At 24% (a typical credit card), 3 years.</p>' +
    '<div data-calc="percent"></div>' },
  { id: 'measure', icon: '📏', t: 'Measuring without a tape', k: 'measure body ruler pace span cubit estimate length',
    body: '<p>Measure your own body once with a real tape and write the numbers on the back page of your notebook. Then you always have a ruler.</p>' +
    '<table><tr><th>Body part</th><th>Typical adult</th><th>Yours</th></tr>' +
    '<tr><td>Thumb width (top joint)</td><td>about 2.5 cm</td><td></td></tr>' +
    '<tr><td>Hand span (thumb tip to little finger tip, spread)</td><td>about 20–23 cm</td><td></td></tr>' +
    '<tr><td>Elbow to fingertip</td><td>about 45 cm</td><td></td></tr>' +
    '<tr><td>Arm span (fingertip to fingertip)</td><td>about your height</td><td></td></tr>' +
    '<tr><td>One pace (two steps)</td><td>about 1.4–1.6 m</td><td></td></tr></table>' +
    '<h3>Pace counting</h3><p>Walk 100 m on a measured track and count every second step. Most adults land around 60–70 paces. Uphill, in scrub or carrying weight you take more. Tie knots in a cord or move a pebble between pockets every 100 m. (Using this with a map and compass is in <a href="xapp:1/survive.html#/g/navigation">Survive &amp; Hunt</a>.)</p>' +
    '<h3>Make a measuring stick</h3><p>Copy a known length (a banknote is 13 to 16 cm long depending on the note; an A4 sheet is 21 × 29.7 cm; a standard house brick is about 23 cm) onto a straight stick and mark it off. Fold a string in half again and again to get halves, quarters and eighths.</p>' },
  { id: 'height', icon: '🌳', t: 'Heights, widths and distances', k: 'height tree shadow triangle river width distance estimate',
    body: '<h3>Height by shadow</h3><p>Stand a stick upright. Measure the stick and its shadow. Measure the tree\'s shadow at the same time. Tree height = tree shadow × stick height ÷ stick shadow.</p>' +
    '<div data-calc="shadow"></div>' +
    '<h3>Height by the stick trick</h3><p>Hold a stick upright at arm\'s length, the part above your hand as long as your arm. Walk back until the stick exactly covers the tree from base to top. The distance from you to the tree is about its height. (It works because the triangle is the same shape: arm length to stick length is 1 to 1.)</p>' +
    '<h3>Width of a river without crossing</h3><ol><li>Pick a mark on the far bank (a tree). Stand opposite it at A.</li><li>Walk along your bank at a right angle, say 40 paces, put in a stick at B.</li><li>Walk another 40 paces to C.</li><li>Turn away from the river at a right angle and walk until the stick at B lines up with the far tree. Stop at D.</li><li>The distance C to D equals the river width.</li></ol>' +
    '<img class="fig" src="img/fig_river.svg" alt="Measuring river width with pegs A, B, C and D">' +
    '<h3>Distance by sight (rough)</h3><ul><li>Count windows or fence posts if you know the spacing.</li><li>Your thumb jump: hold your arm out, close one eye, then the other. The thumb jumps sideways about one-tenth of the distance to the object. If it jumps the width of a house (about 10 m), the house is about 100 m away.</li><li>Sound: count seconds between seeing a flash or axe strike and hearing it, divide by 3 for kilometres.</li></ul>' },
  { id: 'area', icon: '📐', t: 'Area and volume', k: 'area volume tank litres garden concrete square circle cylinder',
    body: '<table><tr><th>Shape</th><th>Area</th></tr><tr><td>Rectangle</td><td>length × width</td></tr><tr><td>Triangle</td><td>base × height ÷ 2</td></tr><tr><td>Circle</td><td>3.14 × radius × radius</td></tr></table>' +
    '<table><tr><th>Shape</th><th>Volume</th></tr><tr><td>Box</td><td>length × width × depth</td></tr><tr><td>Round tank or drum</td><td>3.14 × radius × radius × height</td></tr><tr><td>Cone or heap</td><td>one-third of the cylinder it fits in</td></tr></table>' +
    '<p><b>Litres:</b> 1 cubic metre = 1,000 litres. 1 litre of water weighs 1 kg. So a 1 m × 1 m × 1 m tank holds a tonne of water.</p>' +
    '<p><b>Garden planning:</b> a 10 m × 3 m bed = 30 m². If seed packets say 20 cm spacing, that is 25 plants a square metre in a grid.</p>' +
    '<div data-calc="tank"></div>' +
    '<div class="tip">Tanks and water use are covered in <a href="xapp:2/books.html#water">Food, Water &amp; Health</a>. This page is just the maths.</div>' },
  { id: 'units', icon: '⚖️', t: 'Units and conversions', k: 'convert metric imperial inch foot pound gallon mile cup',
    body: '<p>Australia is metric, but old books, tools and American guides are not.</p><table>' +
    '<tr><td>1 inch</td><td>2.54 cm</td></tr><tr><td>1 foot</td><td>30.5 cm</td></tr><tr><td>1 yard</td><td>0.91 m</td></tr><tr><td>1 mile</td><td>1.61 km</td></tr>' +
    '<tr><td>1 pound (lb)</td><td>0.454 kg</td></tr><tr><td>1 ounce (oz)</td><td>28.3 g</td></tr><tr><td>1 stone</td><td>6.35 kg</td></tr>' +
    '<tr><td>1 US gallon</td><td>3.79 L</td></tr><tr><td>1 imperial gallon</td><td>4.55 L</td></tr><tr><td>1 Australian cup</td><td>250 mL</td></tr><tr><td>1 tablespoon (Aus)</td><td>20 mL</td></tr><tr><td>1 teaspoon</td><td>5 mL</td></tr>' +
    '<tr><td>1 acre</td><td>0.405 ha (4,047 m²)</td></tr><tr><td>1 hectare</td><td>10,000 m² (100 m × 100 m)</td></tr>' +
    '<tr><td>°C to °F</td><td>× 9 ÷ 5 + 32</td></tr><tr><td>°F to °C</td><td>− 32, × 5 ÷ 9</td></tr></table>' +
    '<div class="warn">An Australian tablespoon is 20 mL, a US or UK one is 15 mL. That matters for strong things like bleach, lye and medicine.</div>' +
    '<div data-calc="convert"></div>' },
  { id: 'angles', icon: '📐', t: 'Right angles and setting out', k: 'square right angle 3 4 5 setting out level slope fall',
    body: '<h3>The 3-4-5 rule</h3><p>To get a perfect square corner for a shed, garden bed or fence: measure 3 units along one line, 4 units along the other. When the diagonal between those two marks is exactly 5 units, the corner is square. Use 0.6, 0.8 and 1.0 m, or 3, 4 and 5 m for big jobs.</p>' +
    '<img class="fig" src="img/fig_345.svg" alt="3-4-5 triangle for a square corner">' +
    '<h3>Check a rectangle</h3><p>Measure both diagonals. If they are equal, it is square.</p>' +
    '<h3>Level without a spirit level</h3><p>Fill a clear hose with water (no bubbles). Hold the two ends up: the water sits at the same height at both ends, even over 30 m and around corners. Old builders used this to set out whole houses.</p>' +
    '<h3>Slope and fall</h3><p>Fall is height drop ÷ length. Drains and gutters need about 1 in 100 (1 cm per metre) at least. A path or ramp people walk on is comfortable at 1 in 14 or flatter.</p>' },
  { id: 'money', icon: '💵', t: 'Budgets and stores', k: 'budget ration store days weeks consumption count',
    body: '<p>The same maths runs a household budget and a food store: what comes in, what goes out, how long it lasts.</p>' +
    '<ul><li><b>Days it lasts</b> = amount you have ÷ amount used a day. 50 kg of rice, a family eats 0.6 kg a day: about 83 days.</li>' +
    '<li><b>Count, don\'t guess.</b> Do a real stocktake once a month. Write the date and number on the shelf edge.</li>' +
    '<li><b>First in, first out.</b> New stock goes to the back.</li>' +
    '<li><b>Track use for two weeks</b> before planning. People always underestimate.</li></ul>' +
    '<div data-calc="lasts"></div>' +
    '<p>Food storage itself (what to store and how) is in <a href="xapp:2/books.html#pantry">Food, Water &amp; Health</a>.</p>' },
  { id: 'stats', icon: '📊', t: 'Averages, odds and not being fooled', k: 'average mean median odds probability chance statistics',
    body: '<ul><li><b>Average (mean)</b>: add them up, divide by how many. One huge number drags it. <b>Median</b>: line them up, take the middle one. For incomes and house prices the median is more honest.</li>' +
    '<li><b>Odds</b>: a 1 in 10 chance each time, ten times, is <b>not</b> certain: it is about a 65% chance it happens at least once. Small risks repeated often add up, which is why you wear the seatbelt every trip.</li>' +
    '<li><b>"Doubles the risk"</b> sounds scary, but double of 1 in a million is 2 in a million. Always ask "out of how many?".</li>' +
    '<li><b>Small samples lie.</b> Three hens laying well on a new feed proves little. Test on more, for longer.</li>' +
    '<li><b>Graphs</b>: check where the scale starts. A chart that starts at 95 instead of 0 makes a small change look huge.</li></ul>' },
  { id: 'worked', icon: '✏️', t: 'Worked examples: real jobs', k: 'worked examples problems practice fence paint concrete fuel seed',
    body: '<h3>1. Fencing a paddock</h3><p>A paddock is 120 m × 80 m. Posts every 4 m, 4 strands of wire.</p><ul><li>Perimeter = 2 × (120 + 80) = <b>400 m</b>.</li><li>Posts = 400 ÷ 4 = <b>100</b> (on a closed loop, the number of posts equals the number of gaps).</li><li>Wire = 400 × 4 strands = 1,600 m, plus about 5% for ties and joins = <b>about 1,680 m</b>.</li></ul>' +
    '<h3>2. Painting a shed</h3><p>Walls 6 m and 4 m long, 2.4 m high; one door 2 m × 0.9 m. Paint covers 12 m² a litre per coat; 2 coats.</p><ul><li>Walls = 2 × (6 + 4) × 2.4 = 48 m². Minus door 1.8 m² = <b>46.2 m²</b>.</li><li>Two coats = 92.4 m² ÷ 12 = <b>7.7 L</b>, so buy 8 L (two 4 L tins).</li></ul>' +
    '<h3>3. Concrete for a slab</h3><p>Slab 3 m × 2 m, 100 mm thick.</p><ul><li>Volume = 3 × 2 × 0.1 = <b>0.6 m³</b>.</li><li>A 20 kg bag of premix makes roughly 0.01 m³, so about <b>60 bags</b> (add 10% for waste: 66). At that size, a small truck delivery is usually cheaper and easier.</li></ul>' +
    '<h3>4. Fuel for a generator</h3><p>Generator uses 0.8 L an hour at half load. You run it 4 hours a day for 2 weeks.</p><ul><li>0.8 × 4 × 14 = <b>44.8 L</b>, so store three 20 L cans (and rotate fuel every 6 to 12 months, using stabiliser).</li></ul>' +
    '<h3>5. Seed for a vegie bed</h3><p>Bed 1.2 m × 6 m; carrots in rows 20 cm apart, thinned to 5 cm.</p><ul><li>Rows across the 1.2 m width along 6 m: 6 ÷ 0.2 = 30 rows, each 1.2 m long.</li><li>Plants per row = 1.2 ÷ 0.05 = 24, so 30 × 24 = <b>720 carrots</b>. Sow about 3 times as many seeds and thin.</li></ul>' +
    '<h3>6. Scaling a recipe</h3><p>Recipe for 4 needs 300 g rice; you are feeding 11.</p><ul><li>Scale = 11 ÷ 4 = 2.75. Rice = 300 × 2.75 = <b>825 g</b>.</li></ul>' +
    '<div class="tip">Always write the units next to every number. Most real mistakes are mixing metres and millimetres, or litres and millilitres.</div>' },
  { id: 'practice', icon: '📝', t: 'Practice problems (answers below)', k: 'practice questions quiz answers exercises maths children',
    body: '<ol><li>A water tank is 2 m across and 1.5 m deep. How many litres?</li><li>You have 36 kg of flour. Six people use 150 g each a day. How many days?</li>' +
    '<li>A 1-in-5 slope rises how much over 30 m?</li><li>Mix 2-stroke fuel at 50:1. How much oil for 5 L of petrol?</li>' +
    '<li>A tree\'s shadow is 18 m when a 1.5 m post\'s shadow is 2 m. How tall is the tree?</li><li>What is 15% of $240?</li>' +
    '<li>Share 45 eggs between three households in the ratio 2 : 2 : 1.</li><li>Convert 65 miles to kilometres.</li></ol>' +
    '<h3>Answers</h3><ol><li>3.14 × 1 × 1 × 1.5 = 4.71 m³ ≈ <b>4,710 L</b></li><li>36,000 ÷ 900 = <b>40 days</b></li><li>30 ÷ 5 = <b>6 m</b></li>' +
    '<li>5,000 mL ÷ 50 = <b>100 mL</b></li><li>18 × 1.5 ÷ 2 = <b>13.5 m</b></li><li><b>$36</b></li><li>45 ÷ 5 = 9 a part: <b>18, 18, 9</b></li><li>65 × 1.61 ≈ <b>105 km</b></li></ol>' }
  ] });
