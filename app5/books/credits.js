/* Credits and sources for app 5 Rebuild Library. Only free and legal material. */
Book.add({
  id: 'credits', title: 'Credits and sources', icon: '📚', sub: 'Every source and licence', hidden: true,
  intro: 'The library holds other people\'s work, so every title shows its author and licence. The short descriptions are our own words.',
  chapters: [
    { id: 'manuals', icon: '📘', t: 'Manuals (27)', k: 'credits manuals archive.org us army navy usda public domain',
      body: '<p>US Army, US Navy and USDA works are not under copyright in the United States (17 U.S.C. 105). Copies from the Internet Archive (archive.org); each source address is in the app\'s CREDITS_AND_LICENCES.md. H. Holford, The 20th Century Toolsmith and Steelworker (1902): public domain.</p>' },
    { id: 'wiki', icon: '🔎', t: 'Offline Wikipedia', k: 'credits wikipedia kiwix cc by-sa',
      body: '<p>Text from Wikipedia, the free encyclopedia, by the Wikipedia contributors, via the Kiwix offline editions (wikipedia_en_chemistry_nopic 2026-10, wikipedia_en_mathematics_nopic 2026-09, wikipedia_en_physics_nopic 2026-10). Licence: CC BY-SA 4.0. Pictures left out.</p>' },
    { id: 'software', icon: '⚙️', t: 'Software', k: 'credits pdf.js mozilla apache',
      body: '<p>PDF.js by Mozilla, Apache License 2.0 (licence in pdfjs/LICENSE.txt). Icons and app engine: original, made for Survival Knowledge.</p>' },
    { id: 'rules', icon: '⚖️', t: 'Licence rules we follow', k: 'credits licence rules',
      body: '<ul><li>Public domain in Australia, the US and Europe: author died before 1956, or a US government work.</li><li>CC0, CC BY and CC BY-SA with credit. Never non-commercial (NC) material.</li><li>Project Gutenberg branding removed from any text taken from it.</li><li>Not legal advice: an Australian IP lawyer checks before any store release.</li></ul>' }
  ]
});
