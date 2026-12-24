/* Living Australia: plants, trees and fungi. Own words. Names and ranges checked against the Atlas of Living Australia
   (open data, CC BY). Bush food facts only where already published and widely known (Isaacs 1987, Low 1988; see Credits). */
Book.add({
  id: 'plants', title: 'Living Australia: plants and fungi', icon: '🌿', sub: 'Book 10', tile: 'Bush food, useful trees, edible weeds, and the plants and mushrooms that kill.',
  intro: 'Australia has some of the best bush foods in the world, and some of the deadliest plants. <b>Never eat a wild plant or mushroom unless you are 100% sure what it is.</b> When unsure, don\'t. Respect Country: much of this land is under native title or national park, where picking is restricted or banned. Ask Traditional Owners and check park rules.',
  chapters: [
    { id: 'rules', icon: '⚠️', t: 'Rules for wild food', k: 'edibility rules safe wild food identify',
      body: '<div class="tip keypts"><b>Key points</b><ul><li>Not 100% sure what it is? Don\'t eat it.</li><li>No taste test is safe for Australian plants.</li><li>Wild mushrooms: don\'t, unless an expert identified them.</li><li>Poisons Information 13 11 26.</li></ul></div><ul><li><b>Be sure of the identity</b> from at least five features (such as leaf, flower, fruit, bark and smell) and a good local guide. Many deadly plants look like edible ones.</li>' +
        '<li>There is <b>no general taste test</b> that is safe for Australian plants. The "universal edibility test" from overseas manuals can still kill you with some plants (for example cycad seeds and some fungi taste fine and poison you days later).</li>' +
        '<li><b>Milky sap, almond smell, bitter taste, three-leaf groups, umbrella-shaped flower heads:</b> leave it, unless you know it for sure.</li>' +
        '<li>Some foods need <b>processing</b> (leaching, roasting) that took generations to develop. Don\'t try that from a book.</li>' +
        '<li>Avoid plants from roadsides, drains, sprayed farmland and old mine sites (chemicals).</li>' +
        '<li>Eat a small amount the first time; allergies happen.</li>' +
        '<li>Poisoning: <b>Poisons Information 13 11 26</b>. Keep a piece of the plant.</li></ul>' +
        '<div class="law">Picking plants in national parks and reserves is illegal without a permit. On private land you need permission. Some native plants are protected species everywhere.</div>' },
    { id: 'bushfood', icon: '🍇', t: 'Well-known bush foods', k: 'bush tucker native food finger lime lemon myrtle quandong macadamia warrigal greens wattleseed',
      body: '<p>These are now grown and sold commercially, so you can learn them from a nursery plant first.</p>' +
        '<table><tr><th>Plant</th><th>Where</th><th>What you eat</th><th>Notes</th></tr>' +
        '<tr><td>Macadamia</td><td>Qld and northern NSW rainforest</td><td>Nuts</td><td>Only the smooth-shelled and rough-shelled edible species; some wild relatives are bitter and toxic.</td></tr>' +
        '<tr><td>Finger lime</td><td>NSW/Qld rainforest</td><td>"Citrus caviar" pulp</td><td>Thorny shrub.</td></tr>' +
        '<tr><td>Lemon myrtle</td><td>Qld coast</td><td>Leaves as flavouring, tea</td><td>Strong: use a little.</td></tr>' +
        '<tr><td>Quandong (desert quandong)</td><td>Arid and semi-arid inland</td><td>Red fruit flesh; kernel</td><td>Tart fruit; dries well.</td></tr>' +
        '<tr><td>Kakadu plum (gubinge)</td><td>Top End, Kimberley</td><td>Small green fruit</td><td>Very high vitamin C.</td></tr>' +
        '<tr><td>Davidson\'s plum</td><td>NSW/Qld rainforest</td><td>Dark sour fruit</td><td>Jam, sauces.</td></tr>' +
        '<tr><td>Lilly pillies (Syzygium, many)</td><td>East coast</td><td>Pink to purple fruit</td><td>Most are edible; learn the local ones.</td></tr>' +
        '<tr><td>Warrigal greens (Tetragonia)</td><td>Coasts, all states</td><td>Leaves, <b>cooked</b></td><td>Blanch 3 minutes and throw out the water (oxalates).</td></tr>' +
        '<tr><td>Pigface (Carpobrotus)</td><td>Coasts and saline areas</td><td>Ripe fruit; leaves</td><td>Salty leaves, sweet fruit.</td></tr>' +
        '<tr><td>Saltbush (Atriplex)</td><td>Inland, salty soils</td><td>Leaves (flavour), seeds</td><td>Stock feed too.</td></tr>' +
        '<tr><td>Muntries</td><td>SA and Vic coast</td><td>Small berries</td><td>Apple flavour.</td></tr>' +
        '<tr><td>Wattleseed (some Acacia, e.g. A. victoriae)</td><td>Inland</td><td>Roasted ground seed</td><td>Only known edible species: many wattles have toxic seed.</td></tr>' +
        '<tr><td>Bush tomato (Solanum centrale)</td><td>Central deserts</td><td>Dried ripe fruit</td><td><b>Unripe fruit and many look-alike Solanum are toxic.</b></td></tr>' +
        '<tr><td>Bunya nut</td><td>SE Queensland</td><td>Nuts, boiled or roasted</td><td>Cones up to 10 kg fall in summer: don\'t camp under them.</td></tr>' +
        '<tr><td>Native raspberries</td><td>East coast</td><td>Berries</td><td>Like garden raspberries.</td></tr></table>' +
        '<p>Aboriginal people developed the use of these plants over tens of thousands of years. For published history and uses, see Isaacs, <i>Bush Food</i> (1987) and Low, <i>Wild Food Plants of Australia</i> (1988).</p>' },
    { id: 'weeds', icon: '🌼', t: 'Edible weeds (often easier than bush food)', k: 'edible weeds dandelion purslane nettle fat hen wild greens',
      body: '<ul><li><b>Dandelion:</b> young leaves (bitter), flowers, roasted root. Look-alike flatweed (catsear) is also edible.</li>' +
        '<li><b>Purslane (pigweed):</b> fleshy leaves and stems, raw or cooked. Rich in omega-3. Look-alike: some spurges (Euphorbia) with <b>milky sap</b>: avoid those.</li>' +
        '<li><b>Stinging nettle:</b> young tops, cooked (cooking stops the sting). Wear gloves to pick.</li>' +
        '<li><b>Fat hen and amaranth:</b> leaves cooked like spinach; seeds. Don\'t eat lots raw (oxalates and nitrates).</li>' +
        '<li><b>Chickweed, wild brassicas (wild turnip, mustard), sow thistle, wood sorrel</b> (small amounts): common across southern Australia.</li>' +
        '<li><b>Prickly pear fruit:</b> peel carefully (tiny spines).</li>' +
        '<li>Avoid weeds from sprayed areas, roadsides and drains.</li></ul>' },
    {"id": "garden", "icon": "🏡", "t": "Natives worth planting at home", "k": "plant natives garden bush food grow lemon myrtle finger lime warrigal", "body": "<p>The easiest way to learn bush foods is to grow them. All of these are sold by nurseries; pick ones that suit your climate.</p><ul><li><b>Warrigal greens:</b> spreads fast, grows almost anywhere frost-free. Cook before eating.</li><li><b>Lemon myrtle and aniseed myrtle:</b> flavour leaves; frost-tender when young.</li><li><b>Finger lime:</b> slow, thorny, prized fruit. Warm temperate to subtropical.</li><li><b>Lilly pillies:</b> hedges with edible fruit. Choose psyllid-resistant varieties.</li><li><b>Macadamia:</b> big tree, years to bear, then decades of nuts. Warm, frost-free.</li><li><b>Native mint and river mint:</b> herb, moist shade.</li><li><b>Old man saltbush:</b> drought-proof, for flavour and stock.</li><li><b>Muntries:</b> groundcover with berries, southern coastal areas.</li><li><b>Native raspberry and Davidson's plum:</b> subtropical.</li><li><b>Quandong:</b> semi-parasitic: plant with a host plant nearby. Arid and semi-arid areas.</li></ul><p>Buy from nurseries rather than digging from the bush: taking plants from the wild is illegal in most places.</p>"},
    { id: 'trees', icon: '🌳', t: 'Useful trees and plants', k: 'eucalyptus paperbark melaleuca timber firewood fibre rope tinder',
      body: '<ul><li><b>Paperbark (Melaleuca):</b> soft bark layers make tinder, bandage pads, shelter lining and food wrapping.</li>' +
        '<li><b>Eucalypts:</b> firewood (ironbark, red gum and box burn long and hot), timber, shade. River red gums and some others drop huge branches without warning ("widow makers"): don\'t camp under them.</li>' +
        '<li><b>Grass trees (Xanthorrhoea):</b> resin was used as glue; dry flower spikes as fire drills. Protected in many areas.</li>' +
        '<li><b>Lomandra, flax lily and some sedges:</b> leaf fibre for string and weaving.</li>' +
        '<li><b>Kurrajong:</b> inner bark fibre for string. Seeds are edible roasted (hairs removed).</li>' +
        '<li><b>Casuarina (she-oak):</b> dense firewood; cones good for kindling.</li>' +
        '<li><b>Banksia cones:</b> burn slowly, good for carrying fire.</li>' +
        '<li><b>Spinifex resin:</b> used as a glue, from published accounts.</li>' +
        '<li><b>Fast firewood trees to plant:</b> some wattles grow in 3 to 5 years; many eucalypts coppice (regrow from the stump) after cutting.</li></ul>' +
        '<p class="xnote">Rope, cordage and building with timber: <a class="xapp" href="xapp:3/index.html">Machines, Power &amp; Build</a>. Fire lighting: <a class="xapp" href="xapp:1/survive.html#/guides">Survive &amp; Hunt</a>.</p>' },
    { id: 'fungi', icon: '🍄', t: 'Mushrooms and fungi', k: 'mushroom fungi death cap yellow stainer edible pine mushroom slippery jack',
      body: '<div class="danger"><b>Death cap mushrooms (Amanita phalloides)</b> grow under oak trees in Canberra, Melbourne, Adelaide and elsewhere. One mushroom can kill an adult. Symptoms start 6 to 24 hours later, seem to get better, then the liver fails. People have died in Australia, including from cooking them by mistake. Cooking does not make them safe.</div>' +
        '<ul><li><b>Yellow-staining mushroom</b> looks like a supermarket mushroom but bruises bright yellow at the stem base and smells of ink or phenol. It causes most mushroom poisonings in Australia (vomiting, cramps).</li>' +
        '<li><b>Ghost fungus</b> (glows green at night on dead wood) is poisonous.</li>' +
        '<li>Commonly foraged introduced species (saffron milk cap and slippery jack under pine trees) have look-alikes. Learn from an expert in person first.</li>' +
        '<li>Australian native fungi are poorly studied: many have never been tested for safety.</li>' +
        '<li><b>Health departments in every state advise: don\'t eat wild mushrooms</b> unless an expert has identified them.</li>' +
        '<li>Ate a wild mushroom and feel unwell? Call <b>000</b>. Feel fine? Call <b>Poisons Information 13 11 26</b> straight away and don\'t wait for symptoms. Keep the leftovers.</li></ul>' },
    { id: 'deadly', icon: '☠️', t: 'Deadly and harmful plants', k: 'poisonous plants oleander cycad castor gympie stinging tree white cedar lantana rhubarb leaves angels trumpet',
      body: '<table><tr><th>Plant</th><th>Danger</th></tr>' +
        '<tr><td><b>Oleander</b> (common garden hedge)</td><td>Every part, even smoke from burning it and water from vases, can stop the heart. Never use the sticks for cooking.</td></tr>' +
        '<tr><td><b>Cycads and burrawangs</b> (Macrozamia, Cycas)</td><td>Seeds are very toxic raw; traditional processing took weeks. Also kill livestock.</td></tr>' +
        '<tr><td><b>Gympie-gympie (stinging tree)</b>, Qld and northern NSW rainforest</td><td>Fine hairs cause severe pain lasting weeks or months. Heart-shaped fuzzy leaves. Don\'t touch; remove hairs with wax strips, don\'t rub.</td></tr>' +
        '<tr><td><b>Castor oil plant</b> (weed along creeks)</td><td>Seeds contain ricin; chewing a few can kill.</td></tr>' +
        '<tr><td><b>Angel\'s trumpet</b> (Brugmansia, Datura)</td><td>Hallucinations, racing heart, death. Even touching eyes after handling dilates pupils.</td></tr>' +
        '<tr><td><b>White cedar</b> (Melia) berries</td><td>Poisonous to people and dogs.</td></tr>' +
        '<tr><td><b>Lantana</b></td><td>Green berries toxic to children; leaves kill stock.</td></tr>' +
        '<tr><td><b>Rhubarb leaves</b></td><td>Oxalic acid: eat the stalks only.</td></tr>' +
        '<tr><td><b>Green or sprouting potatoes</b></td><td>Solanine: cut off green and sprouts, throw very green ones out.</td></tr>' +
        '<tr><td><b>Hemlock, fool\'s parsley</b> (weeds that look like carrot and parsley)</td><td>Deadly. Never eat wild carrot-family plants (umbrella-shaped flower heads).</td></tr>' +
        '<tr><td><b>Rosary pea</b> (red and black seeds, Qld)</td><td>Extremely toxic if chewed.</td></tr>' +
        '<tr><td><b>Mushrooms</b></td><td>See <a href="books.html#plants/fungi">Mushrooms and fungi</a>.</td></tr></table>' +
        '<p><b>For pets and stock:</b> avocado (birds, goats), grapes and onions (dogs), lilies (cats), plus many weeds (Paterson\'s curse, some ferns, pimelea). Ask Local Land Services about toxic plants in your paddocks.</p>' +
        '<p>Poisoning: <b>13 11 26</b>. Collapse, fits or trouble breathing: <b>000</b>.</p>' }
  ]
});
