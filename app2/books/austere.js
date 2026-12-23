/* Medicine without hospitals: for when help is days away or gone. Own words, based on the principles taught in
   wilderness and remote-area first aid courses, ANZCOR guidelines, healthdirect and the Royal Children's Hospital
   Melbourne (RCH) Kids Health Info for children's doses. These skills need hands-on training: this is a reference, not a course. */
Book.add({
  id: 'austere', title: 'Medicine without hospitals', icon: '⛑️', sub: 'Book 9', wide: true,
  tile: 'When help is days away or gone: closing wounds, infection without antibiotics, broken bones, teeth, children\'s doses, nursing the sick.',
  intro: 'Use this only when you cannot reach a doctor, ambulance or hospital. When help can be reached, call 000 and follow the first aid in the Medicine book. Every skill here is safer when learned hands-on: do a remote area or wilderness first aid course, and if you can, learn from nurses, paramedics or doctors in your group.',
  chapters: [
    { id: 'principles', icon: '🧭', t: 'Principles when there is no hospital', k: 'austere medicine principles triage no doctor',
      body: '<ol><li><b>Prevent first.</b> Clean water, hand washing, safe toilets, good food, vaccinations, boots and gloves prevent most of what you cannot treat.</li>' +
        '<li><b>Do no harm.</b> If you are not sure a procedure will help, keep the person clean, comfortable, warm, fed and hydrated, and watch closely.</li>' +
        '<li><b>Clean beats clever.</b> Washing a wound well matters more than any stitch or ointment.</li>' +
        '<li><b>Write everything down:</b> pulse, breathing, temperature, how alert they are, what you gave and when.</li>' +
        '<li><b>Triage:</b> when many are hurt, treat first those who will die without simple help (blocked airway, severe bleeding), then those who can wait.</li>' +
        '<li><b>Know your limits</b> and get the most skilled person available.</li></ol>' },
    { id: 'closing', icon: '🪡', t: 'Closing wounds: strips, glue and stitches', k: 'suture stitches sutures closing wound glue steri strips needle',
      body: '<div class="warn"><b>Only close a wound that is clean, fresh (under about 6 hours, up to 12 to 24 on the face), and not a bite or puncture.</b> A closed dirty wound becomes an abscess. When in doubt, leave it open and dress it.</div>' +
        '<h3>Wound closure strips (best first choice)</h3><ol><li>Clean and dry the skin around the cut. Stop the bleeding.</li><li>Apply strips across the cut about 3 mm apart, starting in the middle, pulling the edges together without bunching.</li><li>Add a strip along each side to anchor them. Leave them on 7 to 10 days.</li></ol>' +
        '<h3>Skin glue</h3><p>For small, low-tension cuts. Hold edges together, glue on top (not inside) the wound, a thin layer.</p>' +
        '<h3>Stitches (only with training and a sterile kit)</h3><ul><li>Kit: sterile suture packs (nylon 4-0 for most skin, 5-0 for the face), needle holder, forceps, scissors, local anaesthetic if you are trained to use it, gloves, saline.</li>' +
        '<li>Clean and flush the wound thoroughly first. Simple separate (interrupted) stitches, each tied off, about 5 to 10 mm apart and the same distance from the edge, just tight enough to bring the edges together.</li>' +
        '<li><b>Removal:</b> face 5 days, scalp 7 to 10, body and arms 10 to 14, over joints and on legs about 14 days.</li>' +
        '<li>Watch daily for infection: if a wound becomes red, hot, swollen or oozes pus, take out a stitch or two to let it drain.</li></ul>' +
        '<p>Don\'t close: bites, deep punctures, crush wounds, very dirty wounds, or anything with exposed bone, tendon or a joint.</p>' },
    { id: 'noantibiotic', icon: '🦠', t: 'Infection care without antibiotics', k: 'infection without antibiotics abscess drain honey warm compress cellulitis',
      body: '<p>Before antibiotics, infections killed many people. What still works without them:</p>' +
        '<ul><li><b>Clean early and often.</b> Flush wounds well on day one and every day after with clean, boiled and cooled water.</li>' +
        '<li><b>Let it drain.</b> Leave infected wounds open. Pus trapped under skin must come out.</li>' +
        '<li><b>Warm soaks:</b> a clean cloth wrung out in warm (not hot) water, 15 to 20 minutes, 4 times a day, helps a boil "come to a head" and drain on its own.</li>' +
        '<li><b>Honey dressings:</b> sterile medical-grade honey has evidence for wound healing; jar honey is a last resort.</li>' +
        '<li><b>Rest and raise</b> the limb above the heart. Movement spreads infection in the limb.</li>' +
        '<li><b>Food, fluids, sleep</b> and warmth help the body fight.</li>' +
        '<li><b>Don\'t cut into</b> swellings on the face, neck, hands, armpit or groin, or anything that pulses; these need a doctor. A small boil that has come to a soft white head may drain if a trained person nicks it with a sterile blade.</li></ul>' +
        '<div class="danger"><b>Spreading redness, red streaks up the limb, fever with shivers, confusion or a fast heart</b> mean the infection is in the blood (sepsis). This kills without antibiotics: get the person to medical care by any means possible.</div>' +
        '<p>Talk to your GP now about a written plan and prescribed antibiotics for remote living or travel. Never take leftover or someone else\'s antibiotics: wrong drugs breed resistant germs and can cause harm.</p>' },
    { id: 'bones', icon: '🦴', t: 'Broken bones and dislocations when help is days away', k: 'set bone fracture reduce traction dislocation shoulder finger splint heal',
      body: '<div class="warn">Realigning bones and joints is taught on wilderness and remote area first aid courses. Without training, splint the limb as it lies and evacuate if at all possible.</div>' +
        '<h3>Broken long bones (arm, leg)</h3><ul><li>Check the circulation past the break: colour, warmth, feeling, pulse.</li>' +
        '<li>If the limb is badly bent <b>and</b> the hand or foot is cold, pale or without a pulse, and help is days away, wilderness courses teach gentle <b>in-line traction</b>: one person steadies the limb above the break, the other pulls slowly and steadily along the line of the bone to bring it straight. Stop if the pain sharply increases or there is resistance. Then splint.</li>' +
        '<li>Splint so the joints above and below can\'t move, padded well. Check circulation every 15 to 30 minutes.</li>' +
        '<li>Healing: most adult arm bones 6 to 8 weeks, leg bones 8 to 12 weeks or more. Keep it splinted and don\'t take weight on a broken leg (make crutches).</li>' +
        '<li>Open fractures (bone through skin): flush gently with lots of clean water, cover, splint. Very high infection risk.</li></ul>' +
        '<h3>Dislocations</h3><ul><li><b>Finger:</b> commonly put back by pulling gently along the line of the finger while pushing the base back into place. Then buddy-strap it to the next finger.</li>' +
        '<li><b>Shoulder:</b> several gentle methods are taught on courses (for example slowly turning the forearm outwards with the elbow at the side, or hanging the arm with a light weight while lying face down). They rely on muscle relaxation, not force. Never pull hard or use a foot in the armpit.</li>' +
        '<li><b>Kneecap:</b> often slips back when the knee is slowly straightened.</li>' +
        '<li>Hips, elbows, ankles, and any dislocation with a possible break need skilled help.</li>' +
        '<li>Afterwards: a sling or splint for 2 to 3 weeks, then gentle movement.</li></ul>' },
    { id: 'dental', icon: '🦷', t: 'Dental care without a dentist', k: 'dentistry dental toothache abscess filling extraction tooth pulled',
      body: '<ul><li><b>Prevention is everything:</b> brush twice a day (salt or baking soda work if toothpaste runs out), floss, cut sugar. A chewing stick (frayed twig of a non-toxic tree) cleans teeth in a pinch.</li>' +
        '<li><b>Store a dental kit:</b> temporary filling material, dental wax, clove oil, gauze, floss, a dental mirror, and pain relief.</li>' +
        '<li><b>Lost filling or broken tooth:</b> clean and dry it, press in temporary filling material. Replace every few weeks.</li>' +
        '<li><b>Toothache:</b> pain relief, salt-water rinses, avoid hot, cold and sweet food. A tooth that hurts for minutes after cold or heat, or wakes you at night, is often dying.</li>' +
        '<li><b>Dental abscess</b> (throbbing pain, swollen gum or face, bad taste): warm salt-water rinses many times a day; the abscess may drain through the gum. Swelling spreading to the eye, under the jaw or neck, or trouble swallowing or breathing, is life-threatening.</li>' +
        '<li><b>Pulling teeth</b> needs local anaesthetic, proper forceps and training; done badly it breaks the tooth, the jaw or spreads infection. In history it was often done anyway: learn from a dentist now if you expect to be the person who must.</li>' +
        '<li><b>Knocked-out adult tooth:</b> put it back in the socket within 30 to 60 minutes (see <a href="books.html#medicine/teeth">Teeth</a>).</li></ul>' },
    { id: 'kiddoses', icon: '⚖️', t: 'Children\'s doses by weight', k: 'children dose weight paracetamol ibuprofen mg kg calculator kids',
      body: '<p>Children\'s doses depend on <b>weight</b>, not age. Always use the strength printed on your bottle and the measuring device in the box. Source: Royal Children\'s Hospital Melbourne Kids Health Info and the product labels.</p>' +
        '<ul><li><b>Paracetamol:</b> 15 mg per kg, every 4 to 6 hours, no more than 4 doses in 24 hours.</li>' +
        '<li><b>Ibuprofen:</b> 5 to 10 mg per kg, every 6 to 8 hours, no more than 3 doses in 24 hours, with food. Not for babies under 3 months, or children who are dehydrated, have asthma made worse by it, or chickenpox.</li>' +
        '<li>Babies under 3 months with a fever need a doctor, not just medicine.</li></ul>' +
        '<div data-calc="kiddose"></div>' +
        '<div class="danger">Too much paracetamol harms the liver. Never give two products that both contain paracetamol. If you think a child had too much: <b>Poisons Information 13 11 26</b>, even if they seem well.</div>' },
    { id: 'nursing', icon: '🛏️', t: 'Nursing someone sick at home', k: 'nursing care bedridden pressure sores bed bath fluids feeding sick room',
      body: '<ul><li><b>Fluids:</b> a sick adult needs about 2 to 3 litres a day unless a doctor said otherwise. Check urine: pale and regular is good.</li>' +
        '<li><b>Food:</b> small, frequent, easy meals: soup, porridge, eggs.</li>' +
        '<li><b>Pressure sores</b> start within hours on hips, heels, tailbone and shoulders of someone who can\'t move. Turn them every 2 hours, keep skin clean and dry, use soft padding.</li>' +
        '<li><b>Bed bath</b> daily, mouth care, keep nails short.</li>' +
        '<li><b>Breathing:</b> sit them up, encourage deep breaths and coughing to prevent pneumonia.</li>' +
        '<li><b>Infection control:</b> one main carer, hand washing before and after, their own cup and towel, waste and soiled linen handled with gloves and washed hot.</li>' +
        '<li><b>Chart it:</b> temperature, pulse, breathing, fluids in and out, medicines, twice a day.</li>' +
        '<li>Look after the carer too: rest, food, someone to swap with.</li></ul>' },
    { id: 'pain', icon: '💆', t: 'Pain and comfort without strong drugs', k: 'pain relief comfort cold heat splint positioning',
      body: '<ul><li><b>Splinting</b> and support reduce the pain of injuries more than people expect.</li>' +
        '<li><b>Cold</b> for new injuries (first 48 hours), <b>warmth</b> for muscle pain and stiffness later.</li>' +
        '<li><b>Position:</b> pillows to support painful parts; raise injured limbs.</li>' +
        '<li><b>Paracetamol and ibuprofen together</b> (each at its normal dose and timing) often work better than either alone, if the person can take both.</li>' +
        '<li><b>Calm and company</b> lower pain and fear. Explain what you are doing.</li>' +
        '<li>Willow bark (salicin) has some evidence for back pain; it carries aspirin\'s risks.</li></ul>' },
    { id: 'dying', icon: '🕯️', t: 'When someone is dying, and after a death', k: 'dying death end of life burial body',
      body: '<ul><li><b>Comfort:</b> keep them clean, turned and pain-free as you can; moisten the mouth; quiet company. Hearing is thought to last until near the end: keep talking to them.</li>' +
        '<li><b>Signs that death is near:</b> long pauses in breathing, rattly breathing, cool and mottled hands and feet, little or no response.</li>' +
        '<li><b>After death:</b> today, call a doctor or 000 so death can be certified; the police may need to attend. Only in a true long-term collapse should a community handle it alone.</li>' +
        '<li><b>Hygiene:</b> gloves when handling the body; wash hands. Bodies of people who died of disease such as cholera need extra care.</li>' +
        '<li><b>Burial:</b> at least 30 m from wells, springs and creeks, downhill of them, and deep enough that animals can\'t dig it up (about 1.5 m or more where possible). Record who, when and where.</li>' +
        '<li>Grief is real work: give people time, ritual and company.</li></ul>' }
  ]
});
