/* Credits and sources. zac's rule: only free and legal material. All text in this app is our own words. Where facts or
   numbers come from a source, that source is free to read and is named here. No copied text, photos or map tiles. */
Book.add({
  id: 'credits', title: 'Credits and sources', icon: '📚', sub: 'Where the facts come from', hidden: true,
  intro: 'Every word in this app is written fresh for Survival Knowledge. Facts, numbers and safety rules were checked against the free official sources below. No text or maps were copied from anyone. Diagrams are drawings made for this app; photos in the Picture guide are free-licence photos from Wikimedia Commons, each with its author and licence.',
  chapters: [
    { id: 'health', icon: '🩺', t: 'Health and first aid', k: 'sources anzcor tga healthdirect',
      body: '<ul><li><b>ANZCOR Guidelines</b> (Australian and New Zealand Committee on Resuscitation), anzcor.org: first aid and CPR. First aid steps in this app follow them.</li>' +
        '<li><b>Therapeutic Goods Administration (TGA)</b>, tga.gov.au, and the medicine labels approved by it: over-the-counter doses.</li>' +
        '<li><b>healthdirect Australia</b> (Australian Government), healthdirect.gov.au: when to see a doctor, common illnesses.</li>' +
        '<li><b>Australian Government Department of Health</b>: Immunisation Handbook (tetanus), food safety and heat health.</li>' +
        '<li><b>Australian Poisons Information Centres</b>: 13 11 26.</li>' +
        '<li><b>Royal Flying Doctor Service</b> public health information, flyingdoctor.org.au: remote area care.</li>' +
        '<li><b>NHMRC</b> Australian Dietary Guidelines and Nutrient Reference Values: food and vitamins.</li>' +
        '<li><b>NCCIH</b> (US National Institutes of Health, public domain): evidence summaries for herbs.</li></ul>' },
    { id: 'water', icon: '💧', t: 'Water', k: 'sources nhmrc enhealth',
      body: '<ul><li><b>NHMRC Australian Drinking Water Guidelines</b> (2011, updated): chlorine levels, boiling, bleach.</li>' +
        '<li><b>enHealth: Guidance on use of rainwater tanks</b> (Australian Government).</li>' +
        '<li><b>NSW Health: Private water supply guidelines</b> and tank chlorination fact sheets.</li>' +
        '<li><b>State water agencies</b> (WaterNSW, Southern Rural Water, Qld DRDMW, WA DWER and others): bore and dam rules.</li>' +
        '<li><b>US CDC and FEMA</b> (public domain): emergency water storage and treatment.</li></ul>' },
    { id: 'food', icon: '🥫', t: 'Food, growing and preserving', k: 'sources usda fsanz',
      body: '<ul><li><b>USDA Complete Guide to Home Canning</b> (2015, public domain) and the National Center for Home Food Preservation: canning methods and times.</li>' +
        '<li><b>Food Standards Australia New Zealand (FSANZ)</b> and the <b>Food Safety Information Council</b>: the 2-hour/4-hour rule, temperatures, power cuts.</li>' +
        '<li><b>State agriculture departments</b> (NSW DPI, Agriculture Victoria, Qld DAF, WA DPIRD): poultry, livestock, bees, PIC and NLIS rules, gardening by climate.</li>' +
        '<li><b>Survive Offline v4.20</b> (zac\'s own app): self-reliance levels, food store calculator, tips, grow and keep-food guides were moved into this app.</li></ul>' },
    { id: 'nature', icon: '🌿', t: 'Plants, animals and fungi', k: 'sources ala atlas living australia',
      body: '<ul><li><b>Wikimedia Commons</b> (commons.wikimedia.org): the photos in the Picture guide, only public domain, CC0 or CC BY, each credited under the photo and in Picture guide &gt; Photo credits.</li><li><b>Atlas of Living Australia</b> (ala.org.au, open data, CC BY): names, where species live.</li>' +
        '<li><b>Australian state herbaria and museums</b> (for example the Australian Museum, Queensland Museum): dangerous animals.</li>' +
        '<li><b>Australian Venom Research Unit</b> (University of Melbourne) public information.</li>' +
        '<li><b>Aboriginal and Torres Strait Islander knowledge</b>: only facts that are already published and widely known are mentioned, with credit to the books they come from. This app does not record cultural knowledge. For more, read: Jennifer Isaacs, <i>Bush Food: Aboriginal Food and Herbal Medicine</i> (1987); Tim Low, <i>Wild Food Plants of Australia</i> (1988) and <i>Bush Medicine</i> (1990). Respect Country: ask Traditional Owners before collecting on their land.</li></ul>' },
    { id: 'licence', icon: '⚖️', t: 'Licence and disclaimer', k: 'licence disclaimer legal',
      body: '<p>Text and drawings: made for zac\'s Survival Knowledge apps. Facts from the sources above are used under their free terms (public domain US government works; Australian government material under CC BY 4.0 where stated; open data under CC BY with credit).</p>' +
        '<p>This app is general information, not medical, legal or professional advice. Laws and licences change and differ between states: always check the official site. In an emergency call 000.</p>' }
  ]
});
