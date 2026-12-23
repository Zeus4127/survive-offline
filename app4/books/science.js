Book.add({ id: 'science', title: 'Science basics', icon: '🔬', sub: 'Knowledge', tile: 'How things work, and how to find out',
  intro: 'Science is a method before it is a pile of facts: guess, test, look honestly at the result. This book covers the method and the handful of ideas that explain most of what you deal with day to day: forces, heat, light, electricity, weather and germs.',
  chapters: [
  { id: 'method', icon: '🧪', t: 'The scientific method, for real life', k: 'experiment test hypothesis fair test evidence trial',
    body: '<p>When something isn\'t working (seeds won\'t sprout, the stove smokes, the hens stopped laying), work it like a scientist:</p><ol>' +
    '<li><b>Write down what you see.</b> Facts only: dates, numbers, what changed.</li>' +
    '<li><b>Guess a reason.</b> One clear guess you can test.</li>' +
    '<li><b>Change one thing.</b> If you change the soil, the water and the seed at once, you learn nothing.</li>' +
    '<li><b>Keep a control.</b> Leave one tray, one batch, one bed exactly as before to compare against.</li>' +
    '<li><b>Repeat it.</b> One result can be luck. Three that agree are worth believing.</li>' +
    '<li><b>Believe the result, not your hope.</b> If the test says you were wrong, you were wrong. That is useful.</li></ol>' +
    '<div class="tip">Keep a plain notebook for every project. Date every entry. Most hard-won knowledge on farms and workshops is lost because nobody wrote it down.</div>' +
    '<h3>Spotting rubbish claims</h3><ul><li>Who gains if you believe it?</li><li>Is there a test, or just a story?</li><li>Did they compare with doing nothing?</li><li>Does it claim to fix everything? Nothing fixes everything.</li></ul>' },
  { id: 'machines', icon: '⚙️', t: 'Levers, pulleys and ramps (the idea)', k: 'lever pulley ramp simple machine mechanical advantage',
    body: '<p>Every simple machine trades distance for force: you push further, but not as hard. A lever with the pivot close to the load, a pulley block with more rope sections, or a long gentle ramp all multiply your effort. Nothing gives energy for free.</p>' +
    '<img class="fig" src="img/fig_lever.svg" alt="Lever with pivot near the rock"><img class="fig" src="img/fig_pulley.svg" alt="Single pulley and two-to-one pulley">' +
    '<p class="xnote">How to use them on real jobs (moving logs, lifting engines, rigging, screws and wedges): <a href="xapp:3/books.html#rebuild/machines">Simple machines in Machines, Power &amp; Build</a>.</p>' },
  { id: 'heat', icon: '🔥', t: 'Heat, insulation and keeping warm or cool', k: 'heat conduction convection radiation insulation cool warm thermal mass',
    body: '<p>Heat moves three ways, and every trick for staying warm or cool blocks one of them.</p><ul>' +
    '<li><b>Conduction</b>: through touch. Sitting on cold ground drains heat fast. Put insulation (dry grass, a pack, foam) under you.</li>' +
    '<li><b>Convection</b>: carried by moving air or water. Wind chill and wet clothes. Block the wind; stay dry.</li>' +
    '<li><b>Radiation</b>: straight through space as infrared, like sun or a fire. Shiny surfaces reflect it, dark matt ones soak it up.</li></ul>' +
    '<h3>Insulation is trapped still air</h3><p>Wool, down, straw and foam all work by trapping air in tiny pockets. Squash them or wet them and they stop working (wool is the best of them when damp).</p>' +
    '<h3>Thermal mass</h3><p>Heavy things (water, stone, brick, earth) soak up heat slowly and give it back slowly. A brick wall in winter sun gives off warmth into the night. In summer, shade the mass and open it to cool night air.</p>' +
    '<h3>Cooling without power</h3><ul><li>Evaporation: wet cloth in a breeze cools the air and anything wrapped in it (the old Coolgardie safe).</li><li>Shade the roof and walls; a shaded wall can be 10 °C cooler.</li><li>Hot air rises: open low on the cool side and high on the hot side to make a draught.</li></ul>' +
    '<p>Heat illness and cold injury first aid: <a href="xapp:1/survive.html#/g/heat">Survive &amp; Hunt</a>.</p>' },
  { id: 'electric', icon: '🔋', t: 'Electricity: the four words', k: 'volts amps watts ohm electricity basics',
    body: '<ul><li><b>Volts</b>: the push (like water pressure).</li><li><b>Amps</b>: the flow (like litres a second).</li><li><b>Watts</b> = volts × amps: the work done.</li><li><b>Ohms</b>: resistance. Volts = amps × ohms.</li></ul>' +
    '<div class="danger">Mains (230 V) wiring is licensed work in Australia.</div>' +
    '<p class="xnote">Batteries, 12 V systems, solar, inverters and safe repairs: <a href="xapp:3/books.html#power/basics">Electricity basics</a> and <a href="xapp:3/books.html#power/twelve">12 V systems</a> in Machines, Power &amp; Build.</p><div data-calc="watts"></div>' },
  { id: 'light', icon: '💡', t: 'Light, lenses and mirrors', k: 'light lens mirror magnify focus signal reflect',
    body: '<ul><li>Light travels in straight lines, which is why shadows have sharp edges and a pinhole makes an upside-down image (a pinhole camera is a safe way to watch a solar eclipse).</li>' +
    '<li><b>Mirrors</b> bounce light at the same angle it comes in. That is how a signal mirror aims: see the <a href="xapp:1/survive.html#/g/signal">signalling guide</a>.</li>' +
    '<li><b>Lenses</b> bend light. A magnifying glass focuses sunlight to a hot point. Reading glasses for long-sighted people work the same way.</li>' +
    '<li><b>Colours</b>: white light is all colours mixed. Things look coloured because they soak up the others. Dark things get hotter in sun.</li>' +
    '<li><b>Red light</b> at night keeps your night vision. It takes 20 to 30 minutes for eyes to fully adjust to dark, and one white torch flash resets it.</li></ul>' +
    '<div class="danger">Never look at the sun, even briefly or through sunglasses. Damage is permanent and does not hurt while it happens.</div>' },
  { id: 'weather', icon: '⛅', t: 'Why weather happens', k: 'weather pressure front cloud humidity dew rain wind',
    body: '<p>The sun heats the ground unevenly. Warm air rises, cool air flows in to replace it, and that is wind. Rising air cools; cool air holds less water; the water comes out as cloud and rain.</p>' +
    '<ul><li><b>High pressure</b>: sinking air, usually clear and settled. In the southern hemisphere wind turns anticlockwise around a high.</li>' +
    '<li><b>Low pressure</b>: rising air, cloud, wind and rain. Wind turns clockwise around a low down here (the opposite of the northern hemisphere, so be careful with overseas books).</li>' +
    '<li><b>Cold front</b> (southern Australia): hot northerly winds, then a sharp change to cool south-westerly, often with storms and a jump in fire danger just before.</li>' +
    '<li><b>Dew point</b>: air cools to the point it can\'t hold its water. Clear, still nights make dew and frost.</li></ul>' +
    '<p>Reading the sky for the next few hours (cloud types, signs of storms) is in <a href="xapp:1/survive.html#/g/weather">Survive &amp; Hunt</a>.</p>' },
  { id: 'germs', icon: '🦠', t: 'Germs and why cleanliness works', k: 'germs bacteria virus hygiene infection microbe hand washing',
    body: '<p>Most disease after a disaster is not exotic. It is diarrhoea, skin infections and chest infections, spread by dirty hands, dirty water and crowded sleeping.</p>' +
    '<ul><li><b>Bacteria</b> are tiny living cells. Some make you sick, most don\'t. Heat, drying, salt, sugar, acid and cold slow or kill them, which is the science behind all food preserving.</li>' +
    '<li><b>Viruses</b> are smaller and can only multiply inside living cells. Antibiotics do nothing to them.</li>' +
    '<li><b>Soap</b> works by breaking up the oily coat on germs and lifting them off skin so water can rinse them away. Twenty seconds of scrubbing matters more than the type of soap.</li>' +
    '<li><b>The faecal-oral route</b> is the big one: toilet → hands → food → mouth. Keep toilets well away from water and kitchens, and wash hands every single time.</li></ul>' +
    '<p>Making soap: <a href="xapp:3/books.html#craft/soap">Machines, Power &amp; Build</a>. Water treatment and medicine: <a href="xapp:2/books.html#water">Food, Water &amp; Health</a>.</p>' },
  { id: 'sound', icon: '🔊', t: 'Sound and listening', k: 'sound speed echo hearing noise thunder distance',
    body: '<ul><li>Sound travels about 340 m a second in air: about 1 km every 3 seconds. Count from lightning to thunder and divide by 3 for kilometres.</li>' +
    '<li>Sound carries further at night, over water and in cold still air, because cool air near the ground bends sound back down.</li>' +
    '<li>Low sounds travel further than high ones. A deep horn beats a whistle at long range; a whistle beats shouting.</li>' +
    '<li>Protect your hearing: chainsaws, generators and gunshots cause permanent damage. Use earmuffs. Hearing loss is cumulative and permanent.</li></ul>' },
  { id: 'body', icon: '🫀', t: 'Your body as a machine', k: 'calories energy food water body temperature sleep',
    body: '<ul><li><b>Energy</b>: an active adult doing hard physical work can burn 3,000 to 4,000 kilocalories a day. Sitting still, about 2,000. Fat stores about 9 kcal per gram, carbohydrate and protein about 4.</li>' +
    '<li><b>Water</b>: you lose 2 to 3 litres a day sitting in mild weather, and many more in heat and hard work.</li>' +
    '<li><b>Temperature</b>: your core runs near 37 °C. A couple of degrees either way and judgement goes first, well before you feel very ill.</li>' +
    '<li><b>Sleep</b>: after a day or two with little sleep, reaction time and judgement fall off badly. Plan watch rosters so people sleep (see <a href="books.html#security/watch">Security</a>).</li></ul>' +
    '<p>Food and nutrition in detail: <a href="xapp:2/index.html">Food, Water &amp; Health</a>.</p>' },
  { id: 'water', icon: '🚰', t: 'Water pressure, siphons and gravity feed', k: 'water pressure head siphon gravity feed tank height kpa bar pipe',
    body: '<ul><li><b>Head</b>: water pressure comes from height. Every 10 m of height gives about 100 kPa (1 bar, about 14.5 psi). A tank on a stand 2 m above the tap gives only about 20 kPa: a slow trickle, but enough for a garden drip line or filling buckets.</li>' +
    '<li>Pressure depends on <b>height, not tank size</b>. A tall narrow pipe of water pushes as hard at the bottom as a huge tank of the same height.</li>' +
    '<li><b>Pipe size matters</b>: friction in long, thin pipes eats pressure. For gravity systems use the widest pipe you can afford and keep runs short.</li>' +
    '<li><b>A siphon</b> moves water over a rim and down to a lower point with no pump. Fill the hose completely with water, block both ends, put one end in the tank and the other lower down, and let go. It only works while the outlet is lower than the water surface in the tank.</li>' +
    '<li>Never start a siphon by mouth on fuel, chemicals or dirty water. Use a hand pump or fill it from a tap.</li></ul>' +
    '<p>Tanks, filters and water treatment: <a href="xapp:2/books.html#water">Food, Water &amp; Health</a>.</p>' },
  { id: 'friction', icon: '🛞', t: 'Friction, grip and wear', k: 'friction grip lubricate bearing wear slip tyre rope',
    body: '<ul><li>Friction is why you can walk, why knots hold and why brakes work, and also why engines wear out and axles squeal.</li>' +
    '<li><b>Lubricating</b> (oil, grease, even soap or tallow on a wooden runner) separates surfaces so they slide and wear less. Keep grit out: dirt in grease acts like sandpaper.</li>' +
    '<li><b>Rollers and wheels</b> swap sliding for rolling, which takes far less effort. Old-timers moved huge loads on log rollers, moving the back roller to the front as they went.</li>' +
    '<li><b>Wrapping a rope around a post</b> multiplies grip: each extra full turn lets you hold a much heavier load with the same hand. This is how sailors and tree workers control heavy loads.</li>' +
    '<li>Wet, dusty, icy or oily surfaces lose grip suddenly. Slow down on them, on foot or in a vehicle.</li></ul>' },
  { id: 'plants', icon: '🌱', t: 'How plants grow', k: 'plants photosynthesis soil nitrogen nutrients seeds germination compost',
    body: '<ul><li>Plants make food from <b>light, water and carbon dioxide</b> (photosynthesis). No light, no growth, however good the soil.</li>' +
    '<li>They take minerals from soil: <b>N</b> (nitrogen, leafy growth), <b>P</b> (phosphorus, roots and flowers), <b>K</b> (potassium, fruit and toughness). Yellow older leaves often mean low nitrogen.</li>' +
    '<li><b>Legumes</b> (beans, peas, clover, wattles) host bacteria in root nodules that pull nitrogen from the air: grow them before hungry crops.</li>' +
    '<li><b>Compost</b> feeds the soil life that feeds plants. Aim for about 2–3 parts brown (dry leaves, straw) to 1 part green (scraps, grass) by volume, damp like a wrung-out sponge.</li>' +
    '<li><b>Seeds</b> need water, warmth and air to germinate; most don\'t need light. Old seed germinates less: test 10 on wet paper first.</li></ul>' +
    '<p>Growing food: <a href="xapp:2/books.html#grow">Food, Water &amp; Health</a>.</p>' },
  { id: 'materials', icon: '🧱', t: 'Materials: why things break', k: 'materials strength tension compression wood steel concrete rope',
    body: '<ul><li><b>Tension</b> (pulling) and <b>compression</b> (squashing) are different. Concrete and stone are strong squashed, weak pulled: that is why concrete has steel bars in it.</li>' +
    '<li><b>Wood</b> is far stronger along the grain than across it. A beam on its edge (tall) is much stiffer than the same beam lying flat.</li>' +
    '<li><b>Rope and webbing</b> lose a lot of strength at knots and over sharp edges, and with sun damage. Retire rope that is stiff, faded or furry.</li>' +
    '<li><b>Triangles</b> don\'t change shape; rectangles do. Add a diagonal brace to any frame that wobbles.</li>' +
    '<li><b>Metal fatigue</b>: bending something back and forth breaks it far below its normal strength. Check trailers, hitches and brackets for small cracks.</li></ul>' +
    '<div class="warn">Structural work on houses (load-bearing walls, roofs, retaining walls) needs a licensed builder or engineer. See <a href="xapp:3/index.html">Machines, Power &amp; Build</a>.</div>' }
  ] });
