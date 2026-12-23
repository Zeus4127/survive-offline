/* gear_end.js: puts all the real-gear guide chapters (gear_*.js) into one book. Must come after every gear_*.js file. */
(function () {
  Book.add({ id: 'gear', ski: 'tools', title: 'Real gear guides: brands, parts and manuals', icon: '🔧', sub: 'Named makes and models, step by step', wide: true,
    tile: 'Honda, Yamaha, Stihl, Husqvarna, Briggs & Stratton, Victron, Redarc and more: how they work, how to service and fix them, part numbers, swaps and the real manual',
    intro: 'This book takes the machines people in Australia actually own and walks through them the way a good workshop manual does: what the machine is, how it works, what you need, every step with the reason for it, how to check your work, the mistakes people make, a fault table, the differences between models, part numbers and the parts you can swap in when the genuine one is not available, and where to get the maker\'s own manual. Specs come from the makers\' owner\'s manuals. Makers\' manuals are copyrighted, so we name them and say where to download them free; government and military manuals that are public domain are in the Rebuild Library app in full.',
    chapters: (window.GEAR || []).slice() });
})();
