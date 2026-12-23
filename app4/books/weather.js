Book.add({ id: 'weather', title: 'Weather and seasons', icon: '⛅', sub: 'Knowledge', tile: 'Read the sky, forecast without the internet, plan the year',
  intro: 'Without forecasts on a phone, farmers, sailors and travellers read the weather themselves. This book covers the clouds, wind and pressure signs that tell you what the next day will bring, home-made instruments, Australia\'s seasons and climate zones, and how to keep weather records that improve your forecasts every year. Short-term danger signs while out in the bush are also in Survive &amp; Hunt.',
  chapters: [
  { id: 'clouds', icon: '☁️', t: 'Reading the clouds', k: 'clouds cirrus cumulus stratus nimbus cumulonimbus forecast types',
    body: '<table><tr><th>Cloud</th><th>Looks like</th><th>Usually means</th></tr>' +
    '<tr><td>Cirrus</td><td>High, thin wisps or "mares\' tails"</td><td>Fine now; if thickening and spreading over hours, a front or rain may arrive within 12 to 24 hours</td></tr>' +
    '<tr><td>Cirrostratus</td><td>Thin white veil, halo around sun or moon</td><td>Moisture increasing; rain often within a day</td></tr>' +
    '<tr><td>Altocumulus</td><td>Rows of small puffy patches ("mackerel sky")</td><td>Change coming; on humid summer mornings, storms later in the day</td></tr>' +
    '<tr><td>Altostratus</td><td>Grey sheet, sun seen as through frosted glass</td><td>Rain likely within hours</td></tr>' +
    '<tr><td>Nimbostratus</td><td>Thick, dark, low grey layer</td><td>Steady rain now</td></tr>' +
    '<tr><td>Stratus</td><td>Flat low grey layer, fog lifted off the ground</td><td>Drizzle at most; often clears by midday</td></tr>' +
    '<tr><td>Cumulus (small)</td><td>Separate white "cotton wool" puffs</td><td>Fair weather</td></tr>' +
    '<tr><td>Cumulus (towering)</td><td>Tall, growing, cauliflower tops</td><td>Showers or storms building within hours</td></tr>' +
    '<tr><td>Cumulonimbus</td><td>Huge tower with a flat anvil top, dark base</td><td>Thunderstorm: lightning, heavy rain, hail, damaging wind gusts. Get to shelter.</td></tr></table>' +
    '<div class="tip">One sighting means little. Watch how the sky <b>changes</b> over several hours: thickening, lowering cloud means worsening weather; thinning, rising cloud means improving.</div>' },
  { id: 'signs', icon: '🌅', t: 'Weather signs that work', k: 'weather lore red sky halo dew wind signs forecast rules',
    body: '<p>Some old sayings have a real physical reason behind them. These are the reliable ones:</p><ul>' +
    '<li><b>Red sky at night</b>: in Australia weather mostly moves from west to east. A red sunset means clear sky to the west, so fine weather is likely to come. <b>Red sky in the morning</b> can mean moisture arriving.</li>' +
    '<li><b>Halo around the sun or moon</b>: ice crystals in high cloud ahead of a front. Rain is more likely in the next day.</li>' +
    '<li><b>Heavy dew or frost at dawn</b>: the night was clear and calm. The day usually starts fine.</li>' +
    '<li><b>No dew on a clear night</b>: wind or cloud overnight, sometimes a sign of change.</li>' +
    '<li><b>Sounds and smells carry further</b>: humid, still air before rain.</li>' +
    '<li><b>Wind backing</b> (turning anticlockwise, for example north to north-west to west): in southern Australia often ahead of a cold front.</li>' +
    '<li><b>Swallows and insects flying low</b>: insects stay low in humid, unsettled air, so birds follow them.</li></ul>' +
    '<p>Unreliable: aching joints, ants and "it always rains on long weekends". Keep records and test any sign before trusting it.</p>' },
  { id: 'pressure', icon: '🧭', t: 'Pressure and the barometer', k: 'barometer pressure hpa falling rising forecast storm',
    body: '<p>Air pressure is measured in hectopascals (hPa). Average sea-level pressure is about 1013 hPa. The <b>change</b> over a few hours matters more than the number.</p><table>' +
    '<tr><th>Change over 3 hours</th><th>Likely weather</th></tr>' +
    '<tr><td>Rising steadily</td><td>Improving, settling</td></tr><tr><td>Steady</td><td>Little change</td></tr>' +
    '<tr><td>Falling 1–3 hPa</td><td>Change coming; cloud and wind increasing</td></tr>' +
    '<tr><td>Falling more than 3 hPa</td><td>Strong winds and rain likely soon</td></tr>' +
    '<tr><td>Falling very fast (5+ hPa)</td><td>A storm, strong cold front or cyclone is near: secure everything</td></tr></table>' +
    '<p>Many phones have a pressure sensor that works offline (search for a barometer app while you have internet). Old aneroid barometers from second-hand shops work without power.</p>' +
    '<div data-calc="pressure"></div>' },
  { id: 'fronts', icon: '🌬️', t: 'Highs, lows, fronts and wind', k: 'cold front high low trough wind change southerly buster',
    body: '<ul><li><b>Highs</b> bring sinking air, light winds, clear skies, frost in winter and heat build-up in summer. In the southern hemisphere wind circulates anticlockwise around a high.</li>' +
    '<li><b>Lows</b> bring rising air, cloud, rain and wind. Wind circulates clockwise around a low.</li>' +
    '<li><b>Cold fronts</b> (southern Australia, mostly autumn to spring): hot, dry, gusty northerly winds ahead, then a sudden change to cooler south-westerly winds, often with showers or storms. The hours before the change are the most dangerous for bushfires.</li>' +
    '<li><b>Southerly buster</b> (NSW coast, summer): a sudden strong, cool southerly after a hot day.</li>' +
    '<li><b>Sea breeze</b>: on warm days the land heats faster than the sea, drawing cool air onshore in the afternoon. At night a weaker land breeze can blow out to sea.</li></ul>' },
  { id: 'storms', icon: '⛈️', t: 'Thunderstorms, hail and lightning', k: 'thunderstorm lightning hail storm safety 30 30',
    body: '<ul><li>Count the seconds from flash to thunder and divide by 3 for kilometres. Under 30 seconds (10 km): you are in range of a strike. Get into a building or a hard-topped car.</li>' +
    '<li>Wait <b>30 minutes</b> after the last thunder before going back out.</li>' +
    '<li>Outdoors with no shelter: keep away from tall isolated trees, ridges, water and wire fences. Crouch low on dry ground, feet together. Groups spread out.</li>' +
    '<li>Green or very dark storm clouds and sudden cold gusts often mean hail.</li>' +
    '<li>Storm season: most of Australia from spring to autumn; afternoons and evenings in the tropics.</li></ul>' +
    '<p>Storm first aid and shelter: <a href="xapp:1/survive.html#/g/weather">Survive &amp; Hunt</a>.</p>' },
  { id: 'instruments', icon: '🛠️', t: 'Make your own weather instruments', k: 'rain gauge wind vane barometer thermometer make instruments',
    body: '<h3>Rain gauge</h3><p>A straight-sided clear container with a flat bottom, at least 10 cm wide, placed in the open away from trees and roofs, about 30 cm off the ground and level. Mark millimetres on the side with a ruler. Read and empty it at 9 am each day (the official reading time).</p>' +
    '<h3>Wind vane</h3><p>A thin board or card arrow on a nail or rod, free to turn, with the larger tail at the back. Mount it high and clear. Mark N, E, S, W below using true south found from the stars or noon shadow. The arrow points to where the wind is coming <b>from</b>.</p>' +
    '<h3>Wind strength without instruments</h3><table><tr><td>Calm</td><td>Smoke rises straight up</td></tr><tr><td>Light</td><td>Leaves rustle, felt on the face</td></tr><tr><td>Moderate</td><td>Small branches move, dust raised</td></tr><tr><td>Strong</td><td>Large branches sway, hard to use an umbrella</td></tr><tr><td>Gale</td><td>Twigs break off, hard to walk into</td></tr><tr><td>Storm</td><td>Trees uprooted, roof damage</td></tr></table>' +
    '<h3>Thermometer placement</h3><p>In shade, about 1.2 m above grass, with air around it (a ventilated white box is ideal). A thermometer in sun reads several degrees too high.</p>' },
  { id: 'records', icon: '📒', t: 'Keeping a weather diary', k: 'weather records diary log rainfall temperature frost dates',
    body: '<p>Records turn guesses into knowledge. After one year you know your frost dates and wet months; after five you can plan with confidence.</p>' +
    '<p>Record each day at 9 am: date, rainfall (mm), minimum and maximum temperature, wind direction and strength, cloud, pressure if you have it, and notes (frost, fog, storm, first blossom, birds arriving).</p>' +
    '<ul><li>Note the <b>first and last frost</b> each year: these set your planting dates.</li><li>Total rain by month and compare years.</li>' +
    '<li>Write down how often your signs (a falling barometer, a halo) were followed by rain. Keep the signs that work locally.</li></ul>' },
  { id: 'frost', icon: '❄️', t: 'Predicting frost', k: 'frost forecast night clear calm dew point garden protect',
    body: '<p>Frost is most likely when the evening is <b>clear, calm and dry</b>, especially after a cold change in autumn to spring.</p><ul>' +
    '<li>If the temperature at sunset is already below about 8 °C with a clear sky and no wind, frost is likely in low-lying areas.</li>' +
    '<li>Cold air flows downhill and pools in hollows and valleys ("frost hollows"). Hillsides frost less than the valley floor.</li>' +
    '<li>Protect plants by covering them before dark (sheets, hessian, buckets), watering the soil in the afternoon (wet soil holds heat), and keeping them off the coldest low ground.</li></ul>' },
  { id: 'zones', icon: '🗺️', t: 'Australia\'s climate zones', k: 'climate zones tropical temperate arid wet dry season australia',
    body: '<table><tr><th>Zone</th><th>Where</th><th>Pattern</th></tr>' +
    '<tr><td>Tropical (wet and dry)</td><td>The Top End, Kimberley, Cape York, north Queensland</td><td>Wet season roughly November to April with monsoon rain and cyclones; dry season May to October, warm days, cooler nights</td></tr>' +
    '<tr><td>Subtropical</td><td>South-east Queensland, northern NSW coast</td><td>Hot humid summers with storms, mild dry winters</td></tr>' +
    '<tr><td>Temperate</td><td>Most of NSW, Victoria, Tasmania, south-east SA, south-west WA</td><td>Four seasons; winter rain in the south and west, more even rain in the east; frost inland</td></tr>' +
    '<tr><td>Grassland and semi-arid</td><td>Inland belts</td><td>Hot summers, cool winters, unreliable rain</td></tr>' +
    '<tr><td>Desert</td><td>Central Australia</td><td>Very low, irregular rain; extreme heat by day, cold nights in winter</td></tr></table>' +
    '<p>Australia has some of the most variable rainfall in the world. Plan for droughts and floods as normal, not unusual.</p>' },
  { id: 'cycles', icon: '🔄', t: 'El Niño, La Niña and long-range patterns', k: 'el nino la nina enso indian ocean dipole drought flood outlook',
    body: '<ul><li><b>El Niño</b>: warmer waters in the central and eastern Pacific. In eastern Australia often brings drier, hotter conditions and higher bushfire risk, especially in winter and spring.</li>' +
    '<li><b>La Niña</b>: the reverse. Often wetter in eastern and northern Australia, with more flooding and cyclones.</li>' +
    '<li><b>Indian Ocean Dipole</b>: a negative phase often brings wetter winter and spring to southern Australia; a positive phase, drier.</li>' +
    '<li>These patterns last months to a year or more. Without official outlooks, your own records of an unusually dry or wet run are the best guide: plan crops and water storage for a long dry spell whenever one begins.</li></ul>' },
  { id: 'calendar', icon: '📆', t: 'A seasonal calendar for planning', k: 'seasons calendar planning year months tasks southern',
    body: '<p>Southern temperate Australia (adjust 1 to 2 months earlier in the north, later in cold highlands):</p><table>' +
    '<tr><th>Months</th><th>Season</th><th>Main tasks</th></tr>' +
    '<tr><td>Dec–Feb</td><td>Summer</td><td>Fire readiness, water conservation, harvest summer crops, preserve fruit</td></tr>' +
    '<tr><td>Mar–May</td><td>Autumn</td><td>Plant winter crops, cut and stack firewood, collect seed, prepare for cold</td></tr>' +
    '<tr><td>Jun–Aug</td><td>Winter</td><td>Repair tools and buildings, prune, plan, clean tanks and gutters before spring</td></tr>' +
    '<tr><td>Sep–Nov</td><td>Spring</td><td>Plant summer crops after the last frost, clear firebreaks, shear, breed animals</td></tr></table>' +
    '<p>Aboriginal peoples across Australia recognise their own seasons, often six or more, based on local signs such as flowering, animal behaviour and wind. The Bureau of Meteorology has published several of these calendars, shared with permission, in its Indigenous Weather Knowledge pages.</p>' +
    '<p>What to plant when: <a href="xapp:2/books.html#grow">Food, Water &amp; Health</a>.</p>' },
  { id: 'extremes', icon: '🌡️', t: 'Heatwaves, cyclones and floods: the warning signs', k: 'heatwave cyclone flood warning signs season',
    body: '<ul><li><b>Heatwave</b>: three or more days of unusually high maximum and minimum temperatures. Hot nights are the dangerous part because the body cannot recover.</li>' +
    '<li><b>Cyclone</b> (tropics, November to April): falling pressure, increasing swell, high thin cloud, then thickening cloud and rising wind over a day or two.</li>' +
    '<li><b>Flood</b>: heavy rain upstream, even where you are dry. Creeks rising and turning muddy, debris floating, roaring sounds upstream. Flash floods can arrive within minutes in gorges and dry creek beds.</li></ul>' +
    '<p>What to do in each: <a href="xapp:1/survive.html#/g/disaster">Survive &amp; Hunt</a>.</p>' }
  ] });
