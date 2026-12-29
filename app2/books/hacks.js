/* Clever shortcuts: tricks that really work, each with why it works. Own words. Safety rules apply: nothing here replaces
   the first aid, water treatment or canning rules elsewhere in the app. */
Book.add({
  id: 'hacks', title: 'Clever shortcuts', icon: '⚡', sub: 'Book 1', wide: true,
  tile: 'Smart, surprising tricks for water, food, garden, animals and health that actually work, and why they work.',
  intro: 'Most "survival hacks" online fail in real life. These ones work, and each says why, so you can adapt it. Where a trick touches health or food safety it stays inside the rules in the rest of the app.',
  chapters: [
    { id: 'water', icon: '💧', t: 'Water shortcuts', k: 'water hacks tricks tarp rain hot water tank transpiration bag freeze bottles',
      body: '<ol>' +
        '<li><b>The 9-litre-per-millimetre tarp.</b> A 3 × 3 m tarp catches about 9 litres for every millimetre of rain. A 10 mm shower fills a 90 L drum. Tie it with one low corner over a bucket. <i>Why:</i> 1 mm on 1 m² is 1 litre.</li>' +
        '<li><b>Your house is a tank.</b> The hot water system (100 to 400 L) and the pipes hold clean water. Power or gas off, open a high tap, drain from the bottom valve. <i>Why:</i> it was town water when it went in.</li>' +
        '<li><b>Freeze your water store.</b> Fill spare freezer space with bottles of water two-thirds full. In a power cut they keep the freezer cold for longer, then become drinking water. <i>Why:</i> ice is stored cold and stored water at once.</li>' +
        '<li><b>Bag a tree.</b> Tie a clear plastic bag over a leafy branch in the sun: it collects water the leaves breathe out, often a cup or more a day. Never on oleander, castor oil plant or other poisonous plants. <i>Why:</i> transpiration.</li>' +
        '<li><b>Two buckets, no muddy water.</b> Let water settle in bucket one, scoop the clear top into bucket two through a cloth, then treat. <i>Why:</i> germs hide in mud; bleach and UV work far better on clear water.</li>' +
        '<li><b>Measure bleach with a syringe.</b> A 1 mL syringe is about 20 drops. Tape one to your bleach bottle. <i>Why:</i> drop sizes vary; syringes don\'t.</li>' +
        '<li><b>The clear-bottle disinfector.</b> PET bottle, label off, flat on a tin roof in full sun for 6 hours. <i>Why:</i> UV plus heat; the metal reflects and warms.</li>' +
        '<li><b>Drip line from a bottle.</b> Pierce a small hole in the cap of a 2 L bottle, bury it upside down next to a plant: a slow drip for a day. <i>Why:</i> water goes to roots, not into the air.</li></ol>' },
    { id: 'food', icon: '🥫', t: 'Food and kitchen shortcuts', k: 'food hacks coin freezer power cut haybox beans sprout dehydrator car',
      body: '<ol>' +
        '<li><b>The coin-in-the-freezer test.</b> Freeze a cup of water, put a coin on top. If you come back after a power cut and the coin is at the bottom, everything thawed and refroze: throw out the risky food. <i>Why:</i> you can\'t see a thaw any other way.</li>' +
        '<li><b>Soak beans and halve the fuel.</b> Overnight soaking cuts cooking time a lot; a pressure cooker gets most dried beans done in about 25 to 40 minutes. <i>Why:</i> water does the slow part for free.</li>' +
        '<li><b>Sleeping-bag slow cooker.</b> Boil a stew or rice for 5 to 10 minutes, wrap the lidded pot in a sleeping bag or doona, leave 2 to 4 hours. <i>Why:</i> a haybox keeps food above cooking temperature with no fuel.</li>' +
        '<li><b>Car-dashboard dryer.</b> On a hot day the inside of a parked car passes 60 °C. Fruit slices on a rack on the dashboard dry in a day. Not for meat (needs 71 °C), and keep children and pets out of hot cars. <i>Why:</i> greenhouse effect.</li>' +
        '<li><b>Oven dehydrator.</b> Lowest setting, wooden spoon in the door. <i>Why:</i> lets the moisture out.</li>' +
        '<li><b>Jar sprouts = fresh greens from the pantry.</b> Mung beans or lentils in a jar, soak overnight, rinse twice a day; eat in 2 to 4 days. <i>Why:</i> sprouting creates vitamin C that dry seeds lack.</li>' +
        '<li><b>Shake-a-jar butter.</b> Fill a jar half full of cream and shake for 10 to 15 minutes. <i>Why:</i> fat globules clump together.</li>' +
        '<li><b>Frying-pan bread.</b> Flatbread dough cooked in a dry pan, 1 minute a side. No oven needed.</li>' +
        '<li><b>Esky that lasts 4 days.</b> Pre-chill it, use frozen 2 L bottles instead of loose ice, keep it in shade under a wet towel, open it rarely. <i>Why:</i> big frozen blocks melt slower; evaporation cools.</li>' +
        '<li><b>Store rice and flour in the freezer for 3 days first.</b> <i>Why:</i> kills weevil eggs for free.</li></ol>' },
    { id: 'garden', icon: '🌱', t: 'Garden shortcuts', k: 'garden hacks regrow spring onion cardboard solarise toilet roll seed tape chicken tractor',
      body: '<ol>' +
        '<li><b>Regrow spring onions from the shop.</b> Put the white root ends in a glass of water: new green tops in days, and they grow again in soil. Celery and lettuce bases regrow a little too.</li>' +
        '<li><b>Plant potato peelings.</b> Thick peels with eyes, planted 10 cm deep, grow new plants. <i>Why:</i> the eye is the bud.</li>' +
        '<li><b>Cardboard kills lawn without digging.</b> Wet cardboard over grass, compost on top, plant into it. In 2 to 3 months you have a bed. <i>Why:</i> no light kills the grass, worms do the digging.</li>' +
        '<li><b>Cook weeds with the sun.</b> In summer, water a bare bed and cover it tightly with clear plastic for 4 to 6 weeks. <i>Why:</i> the soil heats enough to kill many weed seeds and pests (solarisation).</li>' +
        '<li><b>Toilet-roll seedling pots.</b> Plant the whole tube; it rots away. Great for beans and peas that hate root disturbance.</li>' +
        '<li><b>DIY seed tape.</b> Flour-and-water paste dots on strips of toilet paper, one tiny seed (carrot, lettuce) per dot, dry, lay in the furrow. <i>Why:</i> perfect spacing, no thinning.</li>' +
        '<li><b>Chicken tractor.</b> A movable run on a bed for a week: hens eat weeds and grubs, scratch it over, and manure it. Then plant.</li>' +
        '<li><b>Milk-bottle cloches.</b> Cut the bottom off a 2 L bottle and put it over seedlings: frost, wind and snail protection. Take the cap off on warm days.</li>' +
        '<li><b>Hand-pollinate pumpkins.</b> No fruit? Pick a male flower (thin stem), peel the petals, dab its pollen into a female flower (tiny pumpkin behind it) in the morning.</li>' +
        '<li><b>Weed tea fertiliser.</b> A bucket of weeds and water, lid on, 2 to 3 weeks, dilute 1:10. <i>Why:</i> returns the nutrients the weeds took.</li></ol>' },
    { id: 'animals', icon: '🐔', t: 'Animal shortcuts', k: 'chicken hacks fake egg frozen bottle deep litter eggshell calcium',
      body: '<ol>' +
        '<li><b>Fake eggs teach hens where to lay.</b> A golf ball or ceramic egg in the nest box. <i>Why:</i> hens lay where eggs already are.</li>' +
        '<li><b>Frozen bottles in a heatwave.</b> Put frozen 2 L bottles in the shade and in the water. Chickens and rabbits lie against them.</li>' +
        '<li><b>Deep litter.</b> Keep adding dry leaves, straw or wood shavings to the coop floor instead of cleaning out weekly; clean out once or twice a year and you have compost. <i>Why:</i> the litter composts in place and stays dry if topped up.</li>' +
        '<li><b>Eggshells back to the hens.</b> Bake shells dry, crush, feed back. <i>Why:</i> calcium for strong shells, and baking stops them learning to eat their own eggs.</li>' +
        '<li><b>Rotate grazing with a cheap electric tape.</b> Moving animals every few days grows much more grass than leaving them in one paddock.</li>' +
        '<li><b>Fill water troughs from the roof.</b> A downpipe from a shed into a tank and float valve to the trough saves daily carting.</li></ol>' },
    { id: 'health', icon: '🩹', t: 'First aid and health shortcuts', k: 'first aid hacks cling wrap burns pad dressing frozen peas duct tape blister credit card sting marker snake bandage',
      body: '<ol>' +
        '<li><b>Cling film for burns.</b> After 20 minutes of cool running water, lay cling film loosely over the burn (never wrapped around a limb, never on the face or on chemical burns). <i>Why:</i> clean, non-stick, and you can see the wound (ANZCOR Guideline 9.1.3).</li>' +
        '<li><b>Sanitary pads make great dressings.</b> Clean, sealed, very absorbent: use as a pad over a bleeding wound, held with a bandage.</li>' +
        '<li><b>Frozen peas = ice pack.</b> They mould around joints. Always wrap in a cloth, 15 to 20 minutes.</li>' +
        '<li><b>Duct tape over a hot spot stops blisters.</b> Tape smooth onto clean, dry skin before the blister forms.</li>' +
        '<li><b>Scrape out a bee sting.</b> Use a fingernail or card edge sideways; speed matters more than method.</li>' +
        '<li><b>Mark the bite on the bandage.</b> After putting on a snakebite pressure bandage, mark the bite spot on it with a pen so the hospital can find it without unwrapping. Call 000 (AU) or 111 (NZ) immediately for any snakebite or life-threatening emergency.</li>' +
        '<li><b>Water-bottle lantern.</b> A head torch strapped to a full water bottle facing in lights a whole room.</li>' +
        '<li><b>Tippy tap.</b> A bottle hung on a stick, tipped by a foot loop: hands-free hand washing on a cup of water.</li>' +
        '<li><b>Write the time on the person.</b> In a serious emergency, write times (bite, tourniquet, medicine given) on the skin with a marker.</li>' +
        '<li><b>Phone in airplane mode lasts days.</b> Turn it on a couple of times a day to check messages. Keep a power bank warm in cold weather.</li></ol>' },
    { id: 'home', icon: '🏠', t: 'Home and cleaning shortcuts', k: 'cleaning hacks bicarb vinegar sun bleach ash soap bubble wrap windows one room heat',
      body: '<ol>' +
        '<li><b>Sun bleaches and disinfects.</b> Dry whites, nappies and cloths in full sun. <i>Why:</i> UV light.</li>' +
        '<li><b>Bubble-wrap windows.</b> Spray the glass with water and press bubble wrap on: a cheap clear insulating layer.</li>' +
        '<li><b>Heat one room, not the house.</b> Blankets over doorways, everyone in one small room. <i>Why:</i> far less space to heat.</li>' +
        '<li><b>Bicarb and vinegar for drains.</b> Half a cup of bicarb, then a cup of vinegar, wait, flush with boiling water.</li>' +
        '<li><b>Wood ash scrubs pots.</b> A pinch of fine ash on a wet cloth cuts grease. <i>Why:</i> ash is alkaline, like soap.</li>' +
        '<li><b>Solar garden lights as night lights.</b> Bring them in at night in a blackout, back in the sun by day.</li>' +
        '<li><b>Never mix bleach with vinegar or ammonia</b> cleaners: the gas is toxic. Some "hacks" online get this badly wrong.</li></ol>' },
    { id: 'myths', icon: '🚫', t: 'Popular hacks that don\'t work (or are dangerous)', k: 'myths fake hacks dont work dangerous',
      body: '<ul>' +
        '<li><b>Drinking your urine or sea water:</b> makes dehydration worse.</li>' +
        '<li><b>The "universal edibility test" for wild plants:</b> doesn\'t protect you from Australia\'s worst plant poisons or deadly mushrooms.</li>' +
        '<li><b>Solar stills as a main water source:</b> usually make less than a cup a day, and you sweat more digging one.</li>' +
        '<li><b>Cutting and sucking a snakebite, or a tourniquet for snakebite:</b> harmful. Use a pressure bandage.</li>' +
        '<li><b>Butter, toothpaste or ice on burns:</b> harmful. Cool running water for 20 minutes.</li>' +
        '<li><b>Oven canning, or turning jars upside down to seal:</b> can cause botulism.</li>' +
        '<li><b>Garlic, colloidal silver or essential oils instead of antibiotics:</b> don\'t treat infections.</li>' +
        '<li><b>Charcoal water filters you make yourself make water safe:</b> they improve taste and clarity only; you still need to boil or disinfect.</li>' +
        '<li><b>Running a generator in the garage "with the door open":</b> still kills with carbon monoxide.</li></ul>' }
  ]
});
