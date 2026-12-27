Book.add({ id: 'stars', title: 'Stars, sun and time', icon: '⭐', sub: 'Knowledge', tile: 'Find south, tell the time, keep a calendar',
  intro: 'The sky is a clock, a compass and a calendar that never needs batteries. This book is for the southern hemisphere: northern-hemisphere books (Pole Star, "sun in the south") will steer you wrong here. Map and compass skills, and quick night navigation for walking, are in Survive &amp; Hunt.',
  chapters: [
  { id: 'south', icon: '✝️', t: 'Find south with the Southern Cross', k: 'southern cross crux pointers south celestial pole navigation night',
    body: '<p>There is no bright "south star". Instead you find the empty spot in the sky the stars turn around (the south celestial pole), then drop straight down to the horizon.</p><ol>' +
    '<li>Find the <b>Southern Cross</b>: four bright stars in a kite shape, plus a fainter fifth. Do not confuse it with the larger, dimmer "False Cross" nearby, which has no bright pointers next to it.</li>' +
    '<li>Find the <b>Pointers</b>: two very bright stars side by side (Alpha and Beta Centauri) pointing at the Cross.</li>' +
    '<li>Run an imaginary line along the <b>long axis</b> of the Cross, from top to foot, and keep going about <b>4½ times</b> the length of the Cross.</li>' +
    '<li>Draw a second line out at right angles from the <b>middle of the Pointers</b>. Where the two lines meet is the south celestial pole.</li>' +
    '<li>Drop straight down to the horizon. That point is <b>true south</b>. Pick a landmark under it.</li></ol>' +
    '<img class="fig" src="img/fig_cross_south.svg" alt="Southern Cross and Pointers with lines meeting at the south celestial pole">' +
    '<div class="tip">Hand check: with your arm out straight, the south pole is <b>about one and a third hand spans (about 27 degrees)</b> (fingers spread) from the foot of the Cross along that line.</div>' +
    '<p>In most of southern Australia the Cross never sets. Further north it dips below the horizon some evenings, mostly in spring and early summer; use Orion or the rising and setting points (next page) then.</p>' +
    '<p>Quick night walking methods: <a href="xapp:1/survive.html#/g/nightnav">Survive &amp; Hunt</a>.</p>' },
  { id: 'eastwest', icon: '🌅', t: 'East, west and other star tricks', k: 'orion belt saucepan rise east set west planets',
    body: '<ul><li><b>Orion\'s Belt</b> (the bottom of "the Saucepan" as seen from Australia) rises almost exactly due east and sets almost exactly due west, anywhere on Earth.</li>' +
    '<li><b>Any star</b> rises in the east and sets in the west. Watch a star low on the horizon against a stick for a few minutes: rising means you face roughly east, sinking means roughly west.</li>' +
    '<li><b>The Moon</b>: the lit side faces the sun. A line through the tips of a crescent, carried down to the horizon, points roughly north in Australia.</li>' +
    '<li><b>Planets</b> do not twinkle much and follow the same path as the sun and moon across the sky (the ecliptic), which in Australia is in the northern half of the sky.</li></ul>' },
  { id: 'latitude', icon: '🌐', t: 'Your latitude from the sky', k: 'latitude angle altitude pole sextant fist degrees',
    body: '<p>The height of the south celestial pole above the horizon equals your latitude. Sydney (34° S) sees it 34° up; Darwin (12° S) only 12° up.</p>' +
    '<p><b>Measuring angles by hand</b> (arm straight out): little finger about 1°, three middle fingers together about 5°, a closed fist about 10°, a spread hand span about 20°. Rough, but good enough to know if you are in Victoria or Queensland.</p>' +
    '<p>At midday the sun is highest and due north (except in the tropics in summer, where it can be overhead or even slightly south). Its height then, along with the date, also gives latitude: that is how sailors did it for centuries with a sextant.</p>' },
  { id: 'suntime', icon: '☀️', t: 'Telling the time by the sun', k: 'sun time hand fingers sunset daylight left noon shadow',
    body: '<h3>How long until sunset</h3><p>Hold your hand at arm\'s length, fingers together and sideways, little finger on the horizon. Count finger-widths up to the bottom of the sun. Each finger is about <b>15 minutes</b>; a whole hand (four fingers) is about an hour. Works best in the middle latitudes; the sun sets more steeply in the tropics, so it runs a little fast there.</p>' +
    '<div class="danger">Do not look straight at the sun. Squint at it through your fingers, or judge from the edge of the glare.</div>' +
    '<h3>Midday</h3><p>The sun is highest and the shadows shortest at <b>solar noon</b>. Watch a stick\'s shadow: when it stops shrinking and starts growing, that is solar noon, and the shadow then points due south (outside the tropics). Solar noon is not 12:00 on the clock: it can be 30 minutes or more off, and an hour later again in daylight saving.</p>' +
    '<p>The shadow-stick method for direction: <a href="xapp:1/survive.html#/g/navigation">Survive &amp; Hunt</a>.</p>' +
    '<div data-calc="daylight"></div>' },
  { id: 'sundial', icon: '🕛', t: 'Make a sundial', k: 'sundial gnomon build hours clock',
    body: '<ol><li>Find true south and north (stars, or the shortest noon shadow).</li><li>Set a flat board level in a sunny spot.</li><li>Stand a pointer (gnomon) on it, pointing <b>south</b> and tilted up at an angle equal to your latitude (34° in Sydney, 37–38° in Melbourne, 27° in Brisbane). In the southern hemisphere, the gnomon\'s raised end is the south end, so the pointer itself points up at the south celestial pole.</li>' +
    '<li>On a sunny day, mark where the shadow falls on every hour by a watch (use standard time, not daylight saving). Draw the lines in.</li></ol>' +
    '<p>The dial runs anticlockwise in the southern hemisphere (the shadow moves from west in the morning to east in the afternoon, going through south at noon). It can drift by up to about 16 minutes through the year against the clock; that is normal (the "equation of time").</p>' },
  { id: 'nightclock', icon: '🌌', t: 'Telling the time at night', k: 'star clock southern cross rotate time night hours',
    body: '<p>The whole sky turns clockwise around the south celestial pole once a day, about <b>15° an hour</b> (one-and-a-half fists).</p><ul>' +
    '<li>Note where the Southern Cross sits at a known time on a clear night (draw it, or think of it as a clock hand pointing at the pole).</li>' +
    '<li>Later, see how far it has turned. A quarter-turn is about 6 hours.</li>' +
    '<li>The stars come back to the same place about <b>4 minutes earlier each night</b>, or 2 hours earlier a month. Adjust your note as the weeks go by.</li></ul>' +
    '<p>As a rough guide, on autumn evenings (April–May) the Cross stands upright high in the south-east to south; in spring evenings (October) it lies low and on its side in the south-west.</p>' },
  { id: 'moon', icon: '🌙', t: 'Moon phases', k: 'moon phase new full waxing waning crescent night light',
    body: '<img class="fig" src="img/fig_moon.svg" alt="Moon phases as seen from the southern hemisphere">' +
    '<ul><li>New moon to new moon takes <b>29½ days</b>.</li><li><b>Full moon</b> rises at sunset and is up all night: the best light for working outside. <b>New moon</b> nights are darkest: best for stars.</li>' +
    '<li>In the southern hemisphere, a <b>waxing</b> (growing) moon is lit on the <b>left</b>; a waning moon is lit on the right. (The opposite of northern books.)</li>' +
    '<li>The moon rises about <b>50 minutes later</b> each day.</li>' +
    '<li>First quarter (half lit, growing) is high at sunset; last quarter rises around midnight and is up in the morning.</li></ul>' },
  { id: 'calendar', icon: '📅', t: 'Keeping a calendar', k: 'calendar date days year solstice equinox season tally',
    body: '<p>If you lose track of the date, you lose track of planting times, medicine schedules and birthdays. Keep a written tally: one mark per day, a cross-stroke every seventh day, a line under each month. Two people keep separate tallies and compare weekly.</p>' +
    '<h3>Fixing the date from the sky</h3><table><tr><th>Event (southern hemisphere)</th><th>Date</th><th>What you see</th></tr>' +
    '<tr><td>Summer solstice</td><td>21–22 Dec</td><td>Longest day; sun rises furthest south of east; shortest noon shadow</td></tr>' +
    '<tr><td>Autumn equinox</td><td>20–21 Mar</td><td>Sun rises due east, sets due west; day and night about equal</td></tr>' +
    '<tr><td>Winter solstice</td><td>20–21 Jun</td><td>Shortest day; sun rises furthest north of east; longest noon shadow</td></tr>' +
    '<tr><td>Spring equinox</td><td>22–23 Sep</td><td>Sun rises due east again</td></tr></table>' +
    '<p>Mark where the sun rises against a fixed post and a distant landmark. When the rising point stops moving and turns back, that is a solstice. Within a couple of weeks of error you have the date back.</p>' },
  { id: 'tides', icon: '🌊', t: 'Tides', k: 'tide high low spring neap moon coast',
    body: '<ul><li>Most of the Australian coast has <b>two high and two low tides</b> a day, each about 50 minutes later than the day before. Some places (parts of WA and the Gulf of Carpentaria) get only one a day.</li>' +
    '<li><b>Spring tides</b> (biggest range) come around new and full moon. <b>Neap tides</b> (smallest) come at the half moons.</li>' +
    '<li>In the north-west (Broome, Derby) the range can be over 10 m: tides come in faster than you can walk. Check free tide tables from the Bureau of Meteorology before crossing flats or beaching a boat.</li></ul>' },
  { id: 'seasons', icon: '🌠', t: 'What\'s in the evening sky each season', k: 'constellations seasons orion scorpius sky map evening',
    body: '<p>About two hours after sunset, from southern Australia:</p><table><tr><th>Season</th><th>Look for</th></tr>' +
    '<tr><td>Summer (Dec–Feb)</td><td><b>Orion</b> high in the north (the Saucepan), bright <b>Sirius</b> nearby, <b>Canopus</b> (second-brightest star) high in the south</td></tr>' +
    '<tr><td>Autumn (Mar–May)</td><td>The <b>Southern Cross</b> and Pointers climbing high in the south-east, <b>Leo</b> in the north</td></tr>' +
    '<tr><td>Winter (Jun–Aug)</td><td><b>Scorpius</b> overhead (a long curved hook with red <b>Antares</b>), the Milky Way at its brightest, the <b>Emu in the Sky</b></td></tr>' +
    '<tr><td>Spring (Sep–Nov)</td><td>Southern Cross low in the south-west, the <b>Magellanic Clouds</b> (two faint fuzzy patches) high in the south, <b>Achernar</b> in the south-east</td></tr></table>' +
    '<p>When a constellation is in the same place at an earlier hour each night, the season is moving on: the sky is a calendar too (see <a href="books.html#stars/calendar">Keeping a calendar</a>).</p>' },
  { id: 'longitude', icon: '⏳', t: 'Longitude and keeping accurate time', k: 'longitude time noon clock watch navigation east west',
    body: '<ul><li>The Earth turns 15° of longitude every hour, 1° every 4 minutes.</li><li>If you know the exact time in Sydney (151° E) and see local solar noon 20 minutes later than Sydney\'s, you are about 5° west of Sydney.</li>' +
    '<li>That is why accurate clocks mattered so much to early navigators: an error of 4 minutes puts you 1° (around 90 km at Australian latitudes) out.</li>' +
    '<li>Keep at least one wind-up or solar watch and check it against the sun at noon on a sundial you have set up carefully.</li></ul>' },
  { id: 'firstastro', icon: '🪃', t: 'The first Australian astronomers', k: 'aboriginal astronomy emu sky dark constellation seasons',
    body: '<p>Aboriginal and Torres Strait Islander peoples have watched these skies for tens of thousands of years and used them as calendars for food and travel. One widely published example: many groups see an <b>Emu in the Sky</b> made from the dark dust lanes of the Milky Way, its head in the dark Coalsack next to the Southern Cross. When the emu stands high in the evening sky in autumn and winter, it is the season when emus lay eggs.</p>' +
    '<p>This is shared from published work (for example Ray Norris and Duane Hamacher\'s research, and the book <i>Emu Dreaming</i> by Ray and Cilla Norris). Knowledge differs between Nations and some is not for sharing; learn more from Aboriginal-led sources and local Traditional Owners.</p>' },
  { id: 'planets', icon: '🪐', t: 'Planets, satellites and shooting stars', k: 'planets venus jupiter mars satellites meteor shooting star',
    body: '<ul><li><b>Venus</b> is the brightest "star" you will ever see, low in the west after sunset or the east before dawn (the "evening star" and "morning star"). It never appears in the middle of the night.</li>' +
    '<li><b>Jupiter</b> is very bright and steady, with a creamy colour; binoculars held steady show up to four tiny moons in a line.</li>' +
    '<li><b>Mars</b> is reddish-orange and changes brightness a lot over two years.</li>' +
    '<li><b>Satellites</b> look like steady points of light moving smoothly across the sky in a few minutes, usually in the first two hours after dark. The International Space Station is the brightest.</li>' +
    '<li><b>Meteors</b> (shooting stars) are grains of dust burning up. The Geminids (mid-December) and Eta Aquariids (early May, best from the southern hemisphere) are good annual showers.</li>' +
    '<li>Planets all travel along the same path as the sun and moon, so they are never near the south celestial pole.</li></ul>' }
  ] });
