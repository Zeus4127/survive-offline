/* Credits and sources page (shown at books.html#credits). */
Book.add({
  id: 'credits', title: 'Credits and sources', icon: '📚', hidden: true,
  intro: 'Who made what is in this app, and where the facts come from.',
  chapters: [
    { id: 'credits', t: 'Credits and sources', body:
      '<h3>Map data</h3><p>Map data © OpenStreetMap contributors, available under the Open Database Licence (ODbL). See the licence file in the map pack.</p>' +
      '<h3>Survive book and Hunting &amp; Fishing book</h3><p>From the companion apps Survive Offline (v4.20) and Aussie Hunter\'s Handbook (v1.9.6). Their own credit pages (inside each book, under Settings or Credits) list every photo, sound and data source with its licence.</p>' +
      '<h3>Terrain &amp; Fieldcraft and Outdoors &amp; Extreme</h3><p>Written for this app. Background reading: US Army field manuals on land navigation and survival (public domain), Bureau of Meteorology, state SES services, AMSA (beacons), state national park services, Surf Life Saving Australia, SAFA and APF safety information.</p>' +
      '<h3>First aid</h3><p>First aid steps follow the Australian and New Zealand Committee on Resuscitation (ANZCOR) guidelines. This app is not a substitute for a first aid course or medical advice. In an emergency call 000.</p>' +
      '<h3>Weather</h3><p>Weather alerts use free forecast data from Open-Meteo.com, licensed CC BY 4.0.</p>' +
      '<h3>Pictures and design</h3><p>The diagrams, icons and the Survival Knowledge design were made for these apps. Photos, videos and sounds in the Survive and Hunting books are free-licence or public domain; each is credited inside those books.</p>' +
      '<h3>Laws</h3><p>Laws and licence rules change. Always check the official state or territory website before you hunt, fish, boat or camp.</p>' }
  ]
});
