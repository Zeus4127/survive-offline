Book.add({ id: 'weapons', title: 'Weapons through history', icon: '🏺', sub: 'History', tile: 'From stone to steel, history only', wide: true,
  intro: 'A short history of how people hunted and fought, from stone tools to modern firearms, and how each change reshaped societies. This is history only: there are no instructions for making or modifying any weapon in this app, by design. For safe firearm handling and the licences you need, see Survive &amp; Hunt and <a href="books.html#laws/firearms">Licences and laws</a>.',
  chapters: [
  { id: 'stone', icon: '🪨', t: 'Stone, wood and bone', k: 'stone age hand axe spear club prehistory',
    body: '<ul><li>The oldest known shaped stone tools are around <b>3.3 million years</b> old, from Kenya. For most of human history, the same tool cut meat, scraped hides and defended the camp.</li>' +
    '<li>The <b>hand axe</b>, a teardrop-shaped stone, was made almost unchanged for over a million years across Africa, Europe and Asia.</li>' +
    '<li>Wooden spears from Schöningen in Germany are about <b>200,000 to 300,000 years</b> old (the dating has been revised more than once) and were used to hunt horses.</li>' +
    '<li>Hafting, fixing a stone point to a shaft with glue and binding, was a big leap: it needed planning, several materials and know-how passed between generations.</li></ul>' +
    '<p>The lesson for history: the earliest "weapons" were really <b>tools for getting food</b>. Hunting skill, cooperation and sharing meat shaped human societies long before warfare did.</p>' },
  { id: 'australia', icon: '🪃', t: 'The first Australians', k: 'aboriginal boomerang woomera spear shield club australia',
    body: '<p>Aboriginal and Torres Strait Islander peoples developed a sophisticated toolkit over more than 60,000 years, matched to Country and to each job.</p><ul>' +
    '<li>The <b>woomera</b> (spear-thrower, with many names across hundreds of languages) acts like a longer arm, throwing a spear much further and harder. Many also carried a stone cutting edge and served as a tray or fire-making tool.</li>' +
    '<li><b>Boomerangs</b> come in many shapes. Most were heavy <b>non-returning</b> hunting and fighting sticks. The returning kind was used in some regions for play and for flushing birds. Wooden boomerangs about 10,000 years old were found preserved in Wyrie Swamp, South Australia.</li>' +
    '<li><b>Shields</b>, <b>clubs</b> and many spear types were made for particular game, fish and ceremony, as well as for conflict.</li></ul>' +
    '<p>Many of these objects are cultural property with deep meaning. See them in museums (the National Museum of Australia, state museums) and Aboriginal-run cultural centres, and learn from the people whose culture they belong to.</p>' },
  { id: 'bow', icon: '🏹', t: 'Bows and arrows', k: 'bow arrow archery longbow composite crossbow history',
    body: '<ul><li>Small stone points from Sibudu Cave in South Africa suggest bows and arrows were in use more than <b>60,000 years</b> ago.</li>' +
    '<li>Bows let hunters strike from a distance, safer than a spear at close range.</li>' +
    '<li><b>Ötzi the Iceman</b>, who died in the Alps about 5,300 years ago, was carrying an unfinished yew bow and a quiver of arrows.</li>' +
    '<li><b>Composite bows</b> of wood, horn and sinew, used by steppe horsemen like the Scythians and Mongols, packed great power into a short bow that could be shot from horseback.</li>' +
    '<li>The English <b>longbow</b> was famous at Crécy (1346) and Agincourt (1415). Archers trained from boyhood, which was required by law in England.</li>' +
    '<li>The <b>crossbow</b> was used in China over 2,000 years ago and in medieval Europe. It needed far less training than a longbow, which worried the knightly class; a church council in 1139 tried, without success, to limit its use among Christians.</li></ul>' +
    '<p>Archery today is a popular Olympic sport. Bow hunting is legal for some species in some states with conditions: see <a href="xapp:1/hunt.html#/states">Survive &amp; Hunt</a>.</p>' },
  { id: 'metal', icon: '⚔️', t: 'Bronze and iron', k: 'bronze age iron age sword shield armour metal',
    body: '<ul><li>The <b>Bronze Age</b> (from about 3300 BC in the Near East) brought the first metal swords, spearheads and armour. Bronze needs copper and tin, often from far apart, so control of trade routes became power.</li>' +
    '<li><b>Iron</b> spread from about 1200 BC. Iron ore is common, so metal weapons and tools became cheaper and more widespread. Iron farm tools changed farming as much as iron swords changed war.</li>' +
    '<li>Armies became organised: the Greek <b>hoplite phalanx</b> of shields and spears, the Roman <b>legion</b> with its short sword, big rectangular shield and strict drill. Discipline and supply often won more battles than better blades.</li>' +
    '<li>Steel-making improved over centuries: famous examples include Indian wootz steel and Japanese sword-making traditions.</li></ul>' },
  { id: 'medieval', icon: '🏰', t: 'Knights, castles and pikes', k: 'medieval knight castle armour pike chainmail plate',
    body: '<ul><li>Mail armour (interlinked rings) protected warriors for over a thousand years. <b>Plate armour</b> appeared in the 1300s–1400s. A full suit weighed about 20–25 kg, spread over the body; a fit man could run and climb in it.</li>' +
    '<li>Mounted knights dominated some battlefields, but well-drilled foot soldiers with <b>pikes</b> (Swiss, Scottish, Flemish) could stop a cavalry charge.</li>' +
    '<li><b>Castles</b> were as much about controlling land, roads and taxes as fighting. Long sieges were usually won by hunger and disease, not assault.</li>' +
    '<li>Similar warrior classes rose elsewhere: the <b>samurai</b> of Japan, the mamluks of Egypt, the Rajput warriors of India.</li></ul>' },
  { id: 'gunpowder', icon: '🧨', t: 'Gunpowder changes everything', k: 'gunpowder history china cannon fire lance',
    body: '<ul><li>Gunpowder was discovered in <b>China</b> by about the 9th century, reportedly by alchemists searching for an elixir of life. Early uses were fire arrows, fire lances and fireworks.</li>' +
    '<li>Knowledge spread along trade routes to the Islamic world and Europe by the 1200s.</li>' +
    '<li><b>Cannon</b> appeared in the 1300s. By 1453 huge cannon helped the Ottoman Empire break the walls of Constantinople, and stone castle walls were no longer enough. Forts were rebuilt low and angled to deflect shot.</li>' +
    '<li>Gunpowder armies were expensive, so they helped build strong central states that could raise taxes, and swept away many local lords.</li></ul>' +
    '<div class="danger">This page is history. Making or experimenting with gunpowder, fireworks or any explosive is dangerous and illegal without licences in Australia. This app will not explain how.</div>' },
  { id: 'firearms', icon: '🕰️', t: 'A timeline of firearms', k: 'matchlock flintlock musket rifle percussion cartridge bolt action machine gun history',
    body: '<table><tr><th>When</th><th>What changed</th></tr>' +
    '<tr><td>1400s</td><td><b>Matchlock</b>: a smouldering cord lit the powder. Slow and useless in rain, but it let ordinary soldiers fight armoured knights.</td></tr>' +
    '<tr><td>1500s</td><td><b>Wheellock</b>: a spinning steel wheel made sparks. Costly; mostly for the rich and for cavalry pistols.</td></tr>' +
    '<tr><td>1600s–1830s</td><td><b>Flintlock</b>: flint striking steel. The musket of the British redcoats and of the First Fleet in 1788.</td></tr>' +
    '<tr><td>1800s</td><td><b>Rifling</b> (spiral grooves in the barrel) spun the bullet for accuracy, used widely after the Minié ball of the 1840s–50s.</td></tr>' +
    '<tr><td>1820s–1850s</td><td><b>Percussion cap</b>: a small cap ignited the charge, reliable in wet weather.</td></tr>' +
    '<tr><td>1860s</td><td><b>Metal cartridges and breech-loading</b>: much faster to load; the American Civil War saw the change happen.</td></tr>' +
    '<tr><td>1880s</td><td><b>Bolt-action rifles</b> with magazines and smokeless powder. The <b>Maxim gun</b> (1884), the first true machine gun.</td></tr>' +
    '<tr><td>1900s</td><td>World Wars: mass-produced rifles, machine guns and artillery cause most casualties; armour returns as tanks.</td></tr></table>' +
    '<p>Each step made killing easier for less-trained people, which shifted power from small warrior classes to mass armies and states.</p>' },
  { id: 'aushistory', icon: '🇦🇺', t: 'Firearms in Australian history', k: 'australia history frontier gold rush ned kelly anzac owen gun port arthur buyback',
    body: '<ul><li><b>Colonial era</b>: firearms came with the First Fleet. The <b>Frontier Wars</b>, more than a century of violent conflict between colonists and Aboriginal peoples, cost many thousands of lives. The University of Newcastle\'s free online <i>Colonial Frontier Massacres</i> map records hundreds of massacre sites.</li>' +
    '<li><b>Gold rush and bushrangers</b> (1850s–1880): <b>Ned Kelly</b>\'s gang made armour from plough parts for their last stand at Glenrowan in 1880. The armour is in the State Library Victoria.</li>' +
    '<li><b>Eureka Stockade</b> (1854): miners at Ballarat fought soldiers and police over licence fees and rights; it is often linked to the growth of Australian democracy.</li>' +
    '<li><b>World Wars</b>: Australians at Gallipoli and on the Western Front carried the Lee–Enfield rifle. In WWII the <b>Owen gun</b>, designed by Evelyn Owen of Wollongong, was valued for working in jungle mud.</li>' +
    '<li><b>1996</b>: after the Port Arthur massacre in Tasmania, all states and the Commonwealth agreed the <b>National Firearms Agreement</b>: licensing, registration, genuine-reason rules, safe storage, and bans on automatic and most semi-automatic long arms. A national buyback collected and destroyed roughly <b>650,000</b> firearms.</li></ul>' +
    '<p>Today\'s licence rules: <a href="books.html#laws/firearms">Licences and laws</a>.</p>' },
  { id: 'defence', icon: '🛡️', t: 'Armour, forts and defence', k: 'armour fort wall defence trench helmet history',
    body: '<p>Every new weapon brought a defence, and every defence a new weapon:</p><ul>' +
    '<li>Shields → stronger spears and axes. Walls → siege towers and catapults. Stone castles → cannon. Angled star forts → bigger guns.</li>' +
    '<li>Armour disappeared from most soldiers by the 1700s because muskets made it too heavy to be worth it, and came back as the steel helmet in 1915.</li>' +
    '<li>Trenches in WWI were a defence against machine guns and artillery; tanks were built to cross them.</li>' +
    '<li>Today, most "defence" for ordinary people is about avoiding danger, building community and the rule of law. See <a href="books.html#security">Security</a>.</li></ul>' },
  { id: 'world', icon: '🌏', t: 'Around the world', k: 'samurai zulu maori viking mongol world history warriors',
    body: '<ul><li><b>Mongols</b> (1200s): horse archers with composite bows, superb scouting and messengers, built the largest land empire in history. Their real edge was organisation and mobility.</li>' +
    '<li><b>Vikings</b> (around 800–1100): famous for raids in fast shallow boats, but most were farmers and traders who reached North America and Baghdad.</li>' +
    '<li><b>Samurai</b> (Japan): warriors who used the bow first and the sword second; firearms arrived in 1543 and were made in large numbers within decades, then tightly controlled under the Tokugawa shoguns.</li>' +
    '<li><b>Māori</b> (Aotearoa New Zealand): skilled in close combat with wooden and stone clubs (patu, taiaha) and built fortified hilltop pā that later held off British artillery remarkably well.</li>' +
    '<li><b>Zulu</b> (southern Africa, 1800s): the short stabbing spear and the "horns of the buffalo" encircling tactic; defeated a British force at Isandlwana in 1879.</li></ul>' +
    '<p>The common thread: training, discipline, logistics and leadership usually decided outcomes more than any one weapon.</p>' },
  { id: 'museums', icon: '🏛️', t: 'Where to see history', k: 'museum war memorial visit history learn',
    body: '<ul><li><b>Australian War Memorial</b>, Canberra (awm.gov.au): huge free collection and online records.</li>' +
    '<li><b>National Museum of Australia</b>, Canberra: First Nations collections and colonial history.</li>' +
    '<li><b>State Library Victoria</b>, Melbourne: Ned Kelly\'s armour.</li><li><b>Museum of Australian Democracy at Eureka</b> (M.A.D.E.), Ballarat.</li>' +
    '<li>State museums in every capital and many regional historical societies.</li><li>Overseas: the Royal Armouries (Leeds, UK), the British Museum, the Metropolitan Museum of Art arms and armour galleries (New York); many have free online collections.</li></ul>' }
  ] });
