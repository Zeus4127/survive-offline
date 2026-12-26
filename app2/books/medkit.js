/* Medical kit, medicines worth stocking, healing plants. Every dose names its source (see doses-check.md):
   adult paracetamol and ibuprofen: TGA-approved Australian over-the-counter labels; child paracetamol 15 mg/kg: healthdirect
   and the product label; aspirin 300 mg: ANZCOR Guideline 9.2.1. Herb evidence: NCCIH (US NIH) summaries and Cochrane reviews. */
Book.add({
  id: 'medkit', title: 'Medical kit and healing plants', icon: '💊', sub: 'Book 8', tile: 'What to stock, safe doses with their source, and which healing plants actually work.',
  intro: 'A well-stocked kit and knowing what each thing is for. Doses here are the standard Australian adult doses printed on the packet, with the source named. <b>Always read the label, check what else the person takes, and ask a pharmacist if unsure.</b> Healing plants are shown with how strong the evidence really is: they never replace first aid or a doctor.',
  chapters: [
    { id: 'kit', icon: '🧰', t: 'What to keep in the kit', k: 'first aid kit contents list supplies',
      body: '<ul><li><b>Bleeding and wounds:</b> gloves, non-stick dressings, combine pads, roller bandages, 2+ broad elastic (snake) bandages, wound closure strips, tape, saline tubes, a 20 mL syringe for flushing, a tourniquet if trained.</li>' +
        '<li><b>Breaks:</b> SAM splint or padded splints, triangular bandages.</li>' +
        '<li><b>Burns:</b> burn gel dressings, cling wrap.</li>' +
        '<li><b>Tools:</b> scissors, tweezers, tick remover, thermometer, torch, safety pins, notepad and pen.</li>' +
        '<li><b>Medicines:</b> see the next chapters.</li>' +
        '<li><b>Extras for remote living:</b> pulse oximeter, blood pressure cuff, dental kit, eye wash cup, emergency blanket, a first aid manual.</li></ul>' +
        '<div data-list="medkit"></div>' },
    { id: 'pain', icon: '💊', t: 'Pain relief and fever', k: 'paracetamol ibuprofen dose panadol nurofen aspirin pain fever',
      body: '<div class="tip keypts"><b>Key points</b><ul><li>Paracetamol adult: 0.5 to 1 g every 4 to 6 hours, max 4 g a day.</li><li>Ibuprofen adult: 200 to 400 mg every 6 to 8 hours with food, max 1,200 mg a day.</li><li>Aspirin 300 mg chewed for a suspected heart attack only.</li></ul></div><h3>Paracetamol (e.g. Panadol)</h3><p><b>Adults and children 12+:</b> 500 mg to 1 g (1 or 2 standard tablets) every 4 to 6 hours. <b>No more than 4 g (8 standard tablets) in 24 hours.</b> <i>Source: TGA-approved Australian product labels.</i></p>' +
        '<p><b>Children:</b> 15 mg per kg of body weight every 4 to 6 hours, no more than 4 doses in 24 hours, using the children\'s liquid and the dosing device in the box. <i>Source: healthdirect Australia and the product label.</i></p>' +
        '<div class="danger">Paracetamol overdose damages the liver with no early signs. Many cold and flu products also contain paracetamol: don\'t double up. Overdose or a child got into them: <b>Poisons Information 13 11 26</b> even if they seem fine.</div>' +
        '<h3>Ibuprofen (e.g. Nurofen)</h3><p><b>Adults and children 12+:</b> 200 to 400 mg every 6 to 8 hours with food. <b>No more than 1,200 mg in 24 hours</b> without a doctor\'s advice. <i>Source: TGA-approved Australian over-the-counter labels.</i></p>' +
        '<p><b>Don\'t take ibuprofen</b> if: stomach ulcer or bleeding, kidney disease, heart failure, on blood thinners, asthma made worse by anti-inflammatories, dehydrated (it can harm the kidneys), or pregnant (talk to a doctor). Good for sprains, teeth and period pain.</p>' +
        '<h3>Aspirin</h3><p>Keep some for <b>suspected heart attack: 300 mg chewed once</b> (ANZCOR Guideline 9.2.1). Not for children or teenagers (Reye\'s syndrome), not for anyone with an aspirin allergy. If they take blood thinners, ask the 000 operator first.</p>' },
    { id: 'other', icon: '🩺', t: 'Other medicines worth stocking', k: 'antihistamine loratadine ors loperamide hydrocortisone antiseptic',
      body: '<p>Follow the packet for every one of these. A pharmacist can tell you which suit your family.</p><ul>' +
        '<li><b>Non-drowsy antihistamine</b> (loratadine or cetirizine): hay fever, itchy rashes, insect bites. Does <b>not</b> treat anaphylaxis.</li>' +
        '<li><b>Oral rehydration sachets</b>: gastro and heat. The most useful cheap item in the kit.</li>' +
        '<li><b>Loperamide</b> (Imodium): only for adults with ordinary diarrhoea when you must travel. Not with fever or blood in the poo, not for children.</li>' +
        '<li><b>Hydrocortisone 1% cream</b>: itchy rashes, bites, mild eczema.</li>' +
        '<li><b>Antiseptic</b> (povidone-iodine or chlorhexidine): skin around wounds. Clean water flushing matters more.</li>' +
        '<li><b>Antifungal cream</b>: tinea, jock itch. Common when washing is hard.</li>' +
        '<li><b>Saline eye drops</b> and <b>lubricating eye drops</b>.</li>' +
        '<li><b>Sunscreen SPF 50+</b> and <b>insect repellent</b> (DEET or picaridin): prevention is cheaper than treatment.</li>' +
        '<li><b>Your family\'s own prescription medicines</b>, with a spare supply (see <a href="books.html#medicine/chronic">Long-term conditions</a>).</li>' +
        '<li><b>Adrenaline autoinjectors and asthma relievers</b> for anyone who has them prescribed.</li></ul>' +
        '<p class="muted">Antibiotics, strong pain killers and anything prescription-only: only with a doctor\'s prescription and instructions.</p>' },
    {"id": "vehicle", "icon": "🚙", "t": "Remote travel and vehicle kit", "k": "remote travel kit vehicle 4wd medical kit outback", "body": "<ul><li>A bigger first aid kit than the house: 4+ broad elastic bandages, combine dressings, a tourniquet (if trained), SAM splint, burn dressings, saline, gloves, emergency blanket.</li><li>Water: at least 7 L per person a day in the outback (10 in extreme heat), plus 20 L for emergencies.</li><li>A <b>PLB</b> (registered with AMSA) or satellite messenger, plus UHF radio (channel 5 and 35 emergency, 40 highways).</li><li>Everyone's medicines for the trip plus a week spare, in a cool bag, out of the sun.</li><li>A written medical summary for each person and the RFDS and nearest-hospital numbers.</li><li>Sunscreen, hats, insect repellent, sunglasses.</li></ul><p class=\"xnote\">Trip planning, 4WD and remote touring checklists: <a class=\"xapp\" href=\"xapp:1/index.html\">Survive &amp; Hunt, Tools</a>. Vehicle repairs: <a class=\"xapp\" href=\"xapp:3/index.html\">Machines, Power &amp; Build</a>.</p>"},
    { id: 'storage', icon: '📦', t: 'Storing medicines', k: 'storage expiry heat medicines car',
      body: '<ul><li>Below 25 °C, dry and dark. Not in the bathroom, and <b>never in a hot car or ute</b> (it can pass 60 °C).</li>' +
        '<li>Out of reach of children, ideally locked.</li><li>Check dates twice a year (when the clocks change). Return old medicines to any pharmacy free (Return Unwanted Medicines program).</li>' +
        '<li>Keep the box and leaflet: they hold the dose and warnings.</li></ul><h3>Expiry dates in a long emergency</h3><ul><li>Most tablets and capsules kept cool and dry keep most of their strength for some time after the date (US military shelf-life testing found many lasted years), but there is no guarantee. Use in-date stock first.</li><li><b>Never rely on expired:</b> adrenaline autoinjectors, insulin, eye drops, liquid antibiotics, nitroglycerin spray, or anything that has changed colour, smell or texture.</li><li><b>Tetracycline-type antibiotics</b> that have expired should not be taken.</li><li>Keep a written stock list with dates (Tools > Records > Medicines held).</li></ul><h3>Heat and travel</h3><ul><li>In a car or ute, keep medicines in an esky or cool bag, out of the sun.</li><li>Insulin and adrenaline must not freeze or overheat: clay pot cooler or insulated wallet.</li></ul>' },
    { id: 'healing', icon: '🌿', t: 'Healing plants: what the evidence says', k: 'herbal medicine healing plants aloe tea tree honey ginger evidence natural remedy',
      body: '<p>Evidence tags: <span class="ev strong">good</span> several good human trials agree, <span class="ev some">some</span> small or mixed trials, <span class="ev weak">weak</span> mostly lab or animal studies, <span class="ev none">none</span> no good evidence. <b>None of these replace first aid, a doctor or a prescribed medicine.</b></p>' +
        '<table><tr><th>Plant or product</th><th>Used for</th><th>Evidence</th><th>Watch out</th></tr>' +
        '<tr><td>Aloe vera gel</td><td>Minor burns, sunburn</td><td><span class="ev some">some</span></td><td>Cool water first (20 min). Don\'t swallow the latex (yellow sap).</td></tr>' +
        '<tr><td>Honey (medical grade, e.g. manuka or Australian jarrah/leptospermum)</td><td>Wound and burn dressings</td><td><span class="ev some">some</span></td><td>Use sterile medical honey dressings, not jar honey. Never for babies under 1 by mouth.</td></tr>' +
        '<tr><td>Ginger</td><td>Nausea (including pregnancy morning sickness, motion)</td><td><span class="ev some">some</span></td><td>Can add to bleeding risk with blood thinners in large doses.</td></tr>' +
        '<tr><td>Peppermint oil capsules</td><td>Irritable bowel cramps</td><td><span class="ev some">some</span></td><td>Can cause heartburn.</td></tr>' +
        '<tr><td>Tea tree oil (diluted, 5%)</td><td>Acne, tinea</td><td><span class="ev some">some</span></td><td><b>Poisonous if swallowed</b>, especially for children. Can cause skin allergy.</td></tr>' +
        '<tr><td>Eucalyptus oil (steam inhaled)</td><td>Blocked nose (comfort)</td><td><span class="ev weak">weak</span></td><td><b>Poisonous if swallowed</b>: a teaspoon can be very dangerous to a child. A common call to Poisons Information.</td></tr>' +
        '<tr><td>Willow bark</td><td>Pain (contains salicin, related to aspirin)</td><td><span class="ev some">some</span> for back pain</td><td>Same cautions as aspirin; not for children.</td></tr>' +
        '<tr><td>Salt-water gargle</td><td>Sore throat comfort</td><td><span class="ev weak">weak</span></td><td>Harmless.</td></tr>' +
        '<tr><td>Cranberry</td><td>Preventing repeat bladder infections in some women</td><td><span class="ev some">some</span></td><td>Does not treat an infection. See a doctor.</td></tr>' +
        '<tr><td>Kakadu plum, citrus, rosehip</td><td>Vitamin C (prevents scurvy)</td><td><span class="ev strong">good</span> as food</td><td>Food, not a cure for illness.</td></tr>' +
        '<tr><td>Lemon myrtle, other native oils</td><td>Germ-killing</td><td><span class="ev weak">weak</span> (lab only)</td><td>Concentrated oils irritate skin; don\'t swallow.</td></tr>' +
        '<tr><td>Garlic</td><td>"Natural antibiotic"</td><td><span class="ev none">none</span> for infections</td><td>Raw garlic on skin causes chemical burns.</td></tr>' +
        '<tr><td>Colloidal silver</td><td>Many claims</td><td><span class="ev none">none</span></td><td>Can turn skin permanently blue-grey (argyria). Not recommended by the TGA.</td></tr></table>' +
        '<p>Aboriginal people have used many plants as medicine for tens of thousands of years. That knowledge belongs to its communities. For published accounts, see the books listed in <a href="books.html#credits/nature">Credits</a>; this app does not give recipes for traditional medicines.</p>' },
    { id: 'animalmed', icon: '🐌', t: 'Healing from animals and old remedies', k: 'maggot therapy leeches old remedies home remedies',
      body: '<ul><li><b>Maggot therapy</b> <span class="ev strong">good</span> in hospitals: sterile medical-grade green bottle fly maggots clean dead tissue from wounds. Wild fly maggots carry germs: a maggoty wound in the field needs a doctor.</li>' +
        '<li><b>Leeches</b> <span class="ev some">some</span>: used in hospitals after some reattachment surgery. Not a home treatment. Remove bush leeches with salt or a fingernail sliding the sucker sideways.</li>' +
        '<li><b>Vinegar on box jellyfish stings</b> <span class="ev strong">good</span> in tropical waters (ANZCOR Guideline 9.4.5), then 000. Not for bluebottles: use hot water for them.</li>' +
        '<li><b>Spider web on cuts, cow dung poultices, cutting and sucking snakebites, tourniquets for snakebite, kerosene on wounds:</b> <span class="ev none">harmful</span>. Don\'t.</li></ul>' }
  ]
});
