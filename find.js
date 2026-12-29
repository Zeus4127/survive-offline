/* find.js: "what is happening?" -> the right emergency card, in plain or misspelt words. Works offline, instantly, before any book loads.
   SKFind.hits('my wife is not breathing') -> [{id:'cpr', t:'Someone is not breathing', href:'...'}]
   It sits ABOVE each book's own search. The books' own search order is not changed.
   Only names and links live here: the steps stay in the checked cards. */
(function (W) {
  'use strict';
  var NZ = !!(W.SKC && W.SKC.code === 'nz');
  var T = {
    cpr: 'Someone is not breathing', cprchild: 'A child or baby is not breathing', choke: 'Adult is choking', chokebaby: 'Baby is choking', bleed: 'Severe bleeding', neckbleed: 'Bleeding from the neck',
    pregbleed: 'Bleeding or pain in pregnancy', bloodthinner: 'Bleeding on blood thinners', vomitblood: 'Vomiting or coughing up blood', nosebleed: 'Nosebleed', shock: 'Signs of shock', sepsis: 'Possible sepsis (serious infection)', heart: 'Heart attack', stroke: 'Stroke', seizure: 'Seizure or fit',
    febrile: 'Child has a fit with a fever', asthma: 'Asthma attack', nopuffer: 'Asthma attack with no puffer', croup: 'Child with croup or wheezing', anaph: 'Severe allergic reaction', allergymild: 'Mild allergic reaction', unres: 'Unconscious but breathing',
    faint: 'Someone faints', head: 'Head injury', spine: 'Possible neck or back injury', fracture: 'Broken bone', ribs: 'Broken ribs', sprain: 'Sprain or strain', burn: 'Burns', chemburn: 'Chemical burn', airwayburn: 'Burns to the face or breathed in smoke', sunburn: 'Bad sunburn',
    electric: 'Electric shock', poison: 'Swallowed poison', overdose: 'Drug or alcohol overdose', battery: 'Child swallowed a button battery or magnet', mushroompoison: 'Ate a wild mushroom or plant', petpoison: 'Pet ate something poisonous',
    heatstroke: 'Heatstroke', heatex: 'Heat exhaustion', hypotherm: 'Hypothermia', coldbaby: 'Baby or small child very cold', babyfever: 'Baby or child with a high fever', hypo: 'Low blood sugar (diabetes)', highsugar: 'High blood sugar (diabetes)', dehyd: 'Dehydration', vomiting: 'Vomiting and diarrhoea', drown: 'Someone drowning', birth: 'Baby coming fast',
    crisis: 'Someone may hurt themselves', eyeinjury: 'Cut or blow to the eye', eyechem: 'Chemical in the eye', tooth: 'Knocked-out tooth', toothache: 'Toothache or broken tooth with no dentist',
    snake: 'Snakebite', seasnake: 'Sea snake bite', petsnake: 'Pet bitten by a snake', snakemeet: 'Snake in your path', spider: 'Spider bite', funnelweb: 'Funnel-web or mouse spider bite', redback: 'Redback or widow spider bite', sting: 'Bee or wasp sting', tick: 'Tick bite',
    jelly: 'Jellyfish sting', bluebottle: 'Bluebottle or other jellyfish sting', boxjelly: 'Box jellyfish or Irukandji sting', blueringed: 'Blue-ringed octopus or cone shell', marine: 'Stingray, stonefish or cone shell', croc: 'Crocodile', shark: 'Shark', animalbite: 'Dog or animal bite',
    bushfire: 'Bushfire or wildfire nearby', carfire: 'Trapped by a bushfire in a car', housefire: 'House fire', vehiclefire: 'Car on fire', grease: 'Kitchen or oil fire', smoke: 'Heavy bushfire smoke', alarm: 'Smoke alarm at night', flood: 'Flood or flash flood', floodcar: 'Car in floodwater', carwater: 'Car sinking in water',
    cyclone: 'Cyclone or hurricane', tsunami: 'Tsunami warning', quakein: 'Earthquake (indoors)', quakeout: 'Earthquake (outdoors)', storm: 'Severe storm coming', lightning: 'Thunderstorm and lightning', rip: 'Caught in a rip current',
    lost: 'Lost in the bush or forest', lostchild: 'Child lost in a crowd', dementia: 'Person with dementia is missing', carremote: 'Car broken down in a remote area', childcar: 'Child or pet locked in a hot car', carcrash: 'Car crash', powerline: 'Powerlines down',
    gas: 'Smell of gas', co: 'Carbon monoxide alarm or symptoms', blackout: 'Power outage', longblackout: 'Blackout lasting days', powermed: 'Power cut and someone needs medical equipment', fridgefood: 'Food after a power cut', cleanwater: 'Need to make water safe now', boilwater: 'Boil water notice', nowater: 'Running out of water', evacuate: 'Told to evacuate', dv: 'Unsafe at home', panic: 'Panic attack', numbers: 'Emergency phone numbers'
  };
  /* spellings people really type. Whole words only. */
  var FIX = {
    breathing: 'breething breathin brething breating breatheing breathng beathing breething', breath: 'breth', breathe: 'breeth breathe', choking: 'chocking chokeing choaking chokking chokin', choked: 'chocked', bleeding: 'bleding bleedin bleading bleeing bledding bleeding bleedng', bleed: 'bleeed blead',
    snake: 'snak snaek snke', bite: 'byte bitee', bitten: 'biten bittin bited', burnt: 'burnd', scald: 'skald scalld scold', scalded: 'skalded scolded', asthma: 'asma astma asthsma azma athsma asthama', allergic: 'alergic allergick alergick', allergy: 'alergy allergey', anaphylaxis: 'anaphalaxis anaphylaxsis anaphalactic anafilaxis anaphylactic anaphilaxis anaphlaxis',
    seizure: 'siezure seisure seizer seazure seezure', sepsis: 'sepsus sepses sepis', unconscious: 'unconcious unconsious unconscience unconsciouss uncontious unconshus', concussion: 'concusion concushion', stroke: 'stroake strok stroak', heart: 'hart haert', attack: 'atack attak', diarrhoea: 'diarrhea diahorea diarrea diarhea diorrhea diahrea diahorrea diarhoea diarea', vomiting: 'vomitting vomting vommiting',
    spider: 'spidder spyder spidar', poison: 'posion poisen poisin', poisoned: 'poisend', poisoning: 'posioning', drowning: 'drownding drowing', drowned: 'drownded', hypothermia: 'hypothemia hypathermia hipothermia hypothermya hipothermya', hyperthermia: 'hyperthemia hyperthermya', electrocuted: 'electricuted electrocuated', fracture: 'fractur frakture', broken: 'brocken brokan',
    bushfire: 'bushfires bushfir bushfyre buschfire', flood: 'flud floood', tsunami: 'sunami tsunamy tusnami tsunamee tsunamie', earthquake: 'earthquick earthqake erthquake', cyclone: 'cyclon syclone', evacuate: 'evacute evacuat', emergency: 'emergancy emergensy', tourniquet: 'tornaket tourniqet turniquet tourniket torniquet', water: 'watter warter', dehydrated: 'dehidrated dehydrate', fever: 'feaver', swallowed: 'swallowd swalowed', suicide: 'suiside sucide suicde', pregnant: 'pregnent', jellyfish: 'jelyfish', stung: 'stong', purify: 'purifie'
  };
  var SP = {}; Object.keys(FIX).forEach(function (k) { FIX[k].split(' ').forEach(function (w) { if (w !== k) SP[w] = k; }); });
  function norm(q) {
    return (' ' + String(q || '').toLowerCase().replace(/['’`]/g, '').replace(/[^a-z0-9]+/g, ' ') + ' ').replace(/[a-z]+/g, function (w) { return SP.hasOwnProperty(w) ? SP[w] : w; })
      .replace(/ snake ?bite?s? | snakebites? | snakebyte /g, ' snakebite ').replace(/ (can|could) ?not /g, ' cant ').replace(/ (cannot|couldnt|unable to) /g, ' cant ').replace(/ bush fires? /g, ' bushfire ').replace(/ grass ?fires? | wild ?fires? | forest fires? /g, ' bushfire ').replace(/ +/g, ' ');
  }
  var BABY = / (baby|babys|babies|bub|infant|newborn) /, CHILD = / (child|childs|children|kid|kids|toddler|son|daughter|boy|girl) /, PET = / (dog|dogs|cat|cats|puppy|pet|pets|horse) /;
  var pregnant = / (pregnan\w*|miscarr\w*) /;
  /* first match wins; each gives the cards in order */
  var RULES = [
    [/ (suicid\w*|self harm\w*|kill (my|him|her|them)(self|selves)|killing (my|him|her)self|want to die|end my life) /, ['crisis']],
    [function (s) { return !/ (engine|brakes?|motor) /.test(s) && (/ (not|isnt|isn t|arent|stopped|stops|wont|no longer|never|quit) (breathing|breathe|breath) /.test(s) || / (no|without) (breath|breathing|pulse|heartbeat) /.test(s) || / (cpr|cardiac arrest|resuscitat\w*|heart (has )?stopped|defibrillator|aed) /.test(s)); },
      function (s) { return BABY.test(s) || CHILD.test(s) ? ['cprchild', 'cpr'] : PET.test(s) ? null : ['cpr', 'cprchild']; }],
    [function (s) { return !/ (chain|cable|carb\w*|carburettor|mower|engine|valve|lead|knob|motor|start\w*|collar) /.test(s) && / (choke|choking|choked|chokes|stuck in (my |his |her |their |babys |the )?throat|blocked airway|heimlich) /.test(s); }, function (s) { return BABY.test(s) ? ['chokebaby', 'cprchild'] : ['choke', 'chokebaby']; }],
    [/ (throat|tongue|face|lips?) (is |are |keeps? )?(swelling|swollen|closing|swelled)|swollen (throat|tongue|face|lips?) |anaphyla\w*|epi ?pen | severe allerg\w* /, ['anaph']],
    [/ (asthma\w*|inhaler|puffer|wheez\w*) /, function (s) { return / puffer ?fish /.test(s) ? null : / (no|without|lost|forgot|empty|ran out) .*(puffer|inhaler) | no (puffer|inhaler) /.test(s) ? ['nopuffer', 'asthma'] : ['asthma', 'nopuffer']; }],
    [function (s) { return / (cant|trouble|difficulty|hard|struggling|short|shortness|gasping|fighting)( \w+){0,2} (breath|breathe|breathing) /.test(s) || / gasping /.test(s); }, function (s) { return PET.test(s) ? null : BABY.test(s) ? ['chokebaby', 'croup', 'cprchild'] : ['choke', 'asthma', 'anaph', 'heart']; }],
    [/ (heart attack|chest (is )?(pains?|tight\w*|hurts|crushing|pressure)|pains? in (my |his |her |the )?chest) /, ['heart']],
    [function (s) { return !/ (2|two|4|four) stroke | (heat|sun) ?stroke | stroke (oil|mix\w*|engine|motor|fuel|rate) | (paint\w*|swim\w*|back|breast|brush) ?stroke /.test(s) && / stroke | (face|mouth) (is )?droop\w* | droop\w* (face|mouth) | slurr\w* speech | speech (is )?slurr\w* /.test(s); }, ['stroke']],
    [/ (vomit\w*|cough\w*|spew\w*|throwing) (up )?blood /, ['vomitblood']],
    [/ nose ?bleed\w* | nose .*bleed\w* | bleed\w* nose | blood\w* nose /, ['nosebleed']],
    [function (s) { return !/ (brakes?|diesel|fuel|air|radiator|injectors?|clutch|hydraulic\w*|system|lines?|pump|carcass|animal|deer|pig|goat|roo|kangaroo|heart) /.test(s) && / (bleed|bleeding|bleeds|bled|haemorrhage|hemorrhage|tourniquet|stabbed|stab wound|slashed|deep cut|blood everywhere|lots of blood|losing blood|spurting|gushing|pouring blood) | cut (my |his |her |their |the )?(artery|vein|wrist) /.test(s); },
      function (s) { return PET.test(s) ? null : pregnant.test(s) ? ['pregbleed', 'bleed'] : / neck /.test(s) ? ['neckbleed', 'bleed'] : / (warfarin|thinners?) /.test(s) ? ['bloodthinner', 'bleed'] : ['bleed', 'shock']; }],
    [function (s) { return / snakebite | (bit|bitten|bite|bites|struck) .*(snake|taipan|dugite|death adder|copperhead) | (snake|taipan|dugite|death adder|copperhead) .*(bit|bitten|bite|bites|struck) /.test(s); }, function (s) { return PET.test(s) ? ['petsnake'] : / (sea|ocean|reef) /.test(s) ? ['seasnake', 'snake'] : ['snake']; }],
    [/^ (a |brown |tiger |black |big )*snakes? $| snake (in|near|on|under|inside|outside) /, ['snake', 'snakemeet']],
    [/ funnel ?web /, ['funnelweb']], [/ (redback|red back) /, ['redback', 'spider']],
    [/ spider .*(bit|bitten|bite|bites) | (bit|bitten|bite) .*spider |^ spiders? $/, ['spider', 'funnelweb', 'redback']],
    [/ blue ?bottles? /, ['bluebottle']], [/ (box jellyfish|irukandji) /, ['boxjelly']], [/ blue ?ringe?d? octopus | cone (shell|snail) /, ['blueringed']], [/ jelly ?fish /, ['jelly', 'boxjelly', 'bluebottle']],
    [/ (stingray|stone ?fish) /, ['marine']], [/ (bee|wasp) (sting|stung|stings) | stung (by|me) |^ (bee|wasp) $| sting $/, ['sting', 'anaph']], [/ (tick bite|ticks?|tick on|tick in) /, ['tick']],
    [function (s) { return / (croc|crocodile) /.test(s) && !/ (skin|meat|recipe|clip\w*|leather) /.test(s); }, ['croc']], [/ shark (attack|bite|bit) |^ sharks? $/, ['shark', 'bleed']],
    [/ dog (bit|bite|bites|bitten|attack\w*) | (bit|bitten) by .*dog /, ['animalbite', 'bleed']],
    [/ (sun ?burn\w*|burnt by the sun) /, ['sunburn']],
    [/ (acid|chemical|caustic|battery acid) .*(burn|burnt|skin|eyes?|splash\w*) | chemical burn /, function (s) { return / eyes? /.test(s) ? ['eyechem', 'chemburn'] : ['chemburn', 'burn']; }],
    [function (s) { return / (car|ute|truck|vehicle|caravan) (is |was )?(on|caught) fire /.test(s); }, ['vehiclefire']],
    [function (s) { return / (bushfire|fire (is )?(coming|near|nearby|approaching|front|close)|fires? near (me|us)|fire over the hill|trapped (in|by) .*(fire|bushfire)|fire .*trapped .*(car|ute|vehicle|truck)) /.test(s); }, function (s) { return / (car|ute|driving|vehicle|truck) /.test(s) ? ['carfire', 'bushfire'] : / smoke /.test(s) ? ['smoke', 'bushfire'] : ['bushfire', 'carfire']; }],
    [/ (kitchen|oil|pan|grease|fat|stove) (is )?(on )?fire /, ['grease', 'housefire']], [/ (house|home|unit|flat|caravan|building|kitchen|bedroom|lounge) (is )?(on )?fire /, ['housefire']],
    [function (s) { var inj = / (burnt|burned|scald|scalds|scalded|scalding) | (hand|hands|finger|fingers|arm|arms|leg|legs|foot|feet|skin|face|body|chest|back|child|baby) /.test(s); return !/ (off|firewood|wood|calories|back|fuel|charcoal|garden|rubbish|barrel) /.test(s) && (inj || !/ (oven|stove) /.test(s)) && !/ (how long|will|does|do) .*burn /.test(s) && / (burn|burns|burnt|burned|scald|scalds|scalded|scalding) /.test(s); }, function (s) { return / (face|throat|airway|mouth) /.test(s) ? ['airwayburn', 'burn'] : ['burn']; }],
    [/^ smoke $| (breath\w*|inhal\w*) (in )?.*smoke | smoke (inhal\w*|everywhere|outside|in my (house|lungs|eyes))|^ (smoky|smokey|heavy smoke|thick smoke) $| bushfire smoke /, function (s) { return / inhal\w* | breath/.test(s) ? ['airwayburn', 'smoke', 'housefire'] : ['smoke', 'housefire', 'airwayburn']; }],
    [/ smoke alarm /, ['alarm', 'housefire']],
    [/ (electrocut\w*|electric shock|electrical shock|zapped|shocked by (power|electric\w*)) /, ['electric']], [/ power ?lines? /, ['powerline', 'electric']],
    [/ (gas leak|leaking gas|gas smell|smells? (of |like )?gas|smell gas|rotten eggs?) /, ['gas']], [/ (carbon monoxide|monoxide) /, ['co']],
    [/ (car|driving|drive|vehicle|ute|truck) .*(flood\w*|river|creek|sinking|water) | flood\w* road /, function (s) { return /flood/.test(s) ? ['floodcar', 'flood'] : / sinking /.test(s) ? ['carwater', 'floodcar'] : null; }],
    [function (s) { return / (flood|floods|flooding|flooded|flash flood) /.test(s) && !/ (light|lights|irrigat\w*|carb|engine|mould|after) /.test(s); }, ['flood', 'floodcar']],
    [/ (cyclone|hurricane|typhoon) /, ['cyclone']], [/ tsunami | tidal wave /, ['tsunami']], [/ (earth ?quake|ground shaking) /, ['quakein', 'quakeout']], [/ (severe|big|bad|wild) storm |^ storms? $| storm (coming|warning) /, ['storm', 'lightning']],
    [/ (caught in a rip|rip current|rip tide) |^ rip $/, ['rip']], [/ (drown\w*|pulled from (the )?(water|pool)) /, ['drown', 'cpr']],
    [/ dementia /, ['dementia']], [/ (lost|missing) .*(child|kid|son|daughter|toddler) | (child|kid|son|daughter|toddler) (is )?(lost|missing) /, ['lostchild', 'lost']],
    [/ lost (in|at|on|while|when) .*(bush|forest|scrub|outback|park|mountain|desert|walk\w*|hik\w*) |^ (help )?(i am |im |we are |were |i m |got |get )?lost $| lost my way | dont know where (i am|we are) /, ['lost']],
    [/ (broken?|broke|fractured?|snapped) .*(rib|ribs) /, ['ribs']], [/ (broken|broke|fractured?|snapped) (\w+ )?(bone|bones|leg|arm|wrist|ankle|finger|toe|hip|collarbone|elbow|foot|hand|shoulder|thumb|knee) | fractured? /, function (s) { return / (chair|table|tent|pump) /.test(s) ? null : ['fracture']; }],
    [/ (neck|spine|spinal|back) (injur\w*|broken|broke) | broken (neck|back) | cant (feel|move) (my |his |her |their )?legs | (fell|fall|fallen|roof|ladder|tree|horse|dive|dived|crash\w*) .*(neck|back|spine) (hurts?|pain|sore|injur\w*) | (neck|back|spine) (hurts?|pain) .*(fell|fall|fallen|roof|ladder|crash\w*) /, ['spine']],
    [/ (concuss\w*|head (injur\w*|knock|wound|hit)|(hit|knock\w*|bang\w*|bump\w*|smash\w*) (my |his |her |their |the )?head) /, ['head']],
    [/ sprain\w* | twisted (ankle|knee) | rolled (my |his |her )?ankle /, ['sprain', 'fracture']],
    [function (s) { return / (seizure|seizures|convuls\w*|epilep\w*|having a fit|had a fit|taking a fit) |^ (fits?|fitting) $| (is|started|keeps) fitting /.test(s); }, function (s) { return PET.test(s) ? null : BABY.test(s) || CHILD.test(s) || / fever /.test(s) ? ['febrile', 'seizure'] : ['seizure']; }],
    [/ (overdos\w*|took too many (pills|tablets)|od) /, ['overdose', 'poison']], [/ (button|coin) batter(y|ies) | (swallow\w*|ate|eaten) .*(battery|batteries|magnet\w*) /, ['battery']],
    [function (s) { return !/ (tank|tanks|toilet|drain|pipes?|system|pumping|leach|grease|trench) /.test(s) && / (sepsis|septic|blood poisoning) /.test(s); }, ['sepsis']],
    [/ (ate|eaten|eating|swallow\w*) .*(mushroom\w*|toadstool\w*|berry|berries|wild plant|plant) | mushroom poison\w* /, function (s) { return PET.test(s) ? ['petpoison'] : ['mushroompoison', 'poison']; }],
    [function (s) { return !/ (ivy|oak|rat|rats|mouse|mice|weeds?|bait|baiting|food) /.test(s) && / (poison|poisoned|poisoning|poisons) | (swallow\w*|drank|drunk) .*(bleach|chemical\w*|petrol|cleaner|detergent|pills|tablets|kerosene|turps) /.test(s) && !/ (number|line|centre|center|phone|information) /.test(s); }, function (s) { return PET.test(s) ? ['petpoison'] : ['poison', 'overdose']; }],
    [/ allerg\w* | hives /, ['anaph', 'allergymild']],
    [function (s) { return !/ (certificate|control|goat|cow|cows|sheep|calf|calving|lamb\w*|mare|pig|sow) /.test(s) && / (birth|giving birth|childbirth|having a baby|baby (is )?coming|baby is coming|in labou?r|gone into labou?r|contractions|waters? (has |have )?(broke|broken)) /.test(s); }, ['birth', 'pregbleed']],
    [/ (baby|child|kid|toddler|infant) .*fever | fever .*(baby|child|kid|toddler|infant) /, ['babyfever', 'febrile']],
    [function (s) { return (BABY.test(s) || CHILD.test(s) || PET.test(s)) && / (locked|stuck|left) in .*(car|ute|van) /.test(s); }, ['childcar', 'heatstroke']],
    [function (s) { return !PET.test(s) && !/ (car|engine|motor|radiator|ute) /.test(s) && / (heat ?stroke|sun ?stroke|hyperthermia|too hot) /.test(s); }, ['heatstroke', 'heatex']],
    [function (s) { return (BABY.test(s) || CHILD.test(s)) && / (hypothermia|too cold|freezing|very cold|blue lips|floppy) /.test(s); }, ['coldbaby', 'hypotherm']],
    [function (s) { return !/ (hot|heat|high|food|fridge|engine|car|smoke|frame) /.test(s) && / (hypothermia|too cold|freezing cold|freezing|very cold) /.test(s); }, ['hypotherm']],
    [/ (low blood sugar|hypoglyc\w*|hypo|insulin reaction|sugar low|diabetic .*(shak\w*|sweat\w*|confus\w*|faint\w*|collapse\w*|low)|shak\w* .*diabetic) /, ['hypo']],
    [/ (high blood sugar|hyperglyc\w*|ketoacidosis|dka) /, ['highsugar']],
    [/ (unconscious|unresponsive|passed out|wont wake( up)?|not waking|not responding|collapsed|knocked out) /, function (s) { return PET.test(s) || / tooth /.test(s) ? null : ['unres', 'cpr', 'faint']; }], [/ (faint|fainted|fainting|faints) /, ['faint', 'unres']],
    [/ (diarrhoea|gastro|vomiting|vomit|throwing up|spewing|the runs|food poisoning) /, function (s) { return PET.test(s) ? null : ['vomiting', 'dehyd']; }], [/ dehydrat\w* /, ['dehyd', 'nowater']],
    [/ (car (crash|accident)|crashed (my|the|our) (car|ute)|road accident) /, ['carcrash']],
    [/ (hits me|hitting me|beats me|domestic violence|scared of my (husband|wife|partner)|unsafe at home) /, ['dv']],
    [/ (oxygen|cpap|dialysis|ventilator|medical (equipment|machine)) .*(power|blackout) | (power|blackout) .*(oxygen|cpap|dialysis|ventilator|medical) /, ['powermed', 'blackout']],
    [/ (fridge|freezer) .*(power|blackout|off|safe|thaw\w*|food) | food .*(fridge|freezer|blackout|power) /, function (s) { return / (without|no|12v|build|make) /.test(s) ? null : ['fridgefood', 'blackout']; }],
    [/ black ?outs? | power (is |has |has gone |went |gone )?(out|off|cut|cuts|outage|failure) | power ?outage | no (power|electricity) /, ['blackout', 'longblackout', 'fridgefood']],
    [/ boil water (notice|alert) /, ['boilwater', 'cleanwater']],
    [/ (no|out of|run out of|running out of|without) (drinking )?water /, ['nowater', 'cleanwater']],
    [/ (purif\w*|clean|treat|disinfect|steriliz\w*|sterilis\w*|filter|boil|boiling|bleach|safe|dirty|drinking) (\w+ ){0,3}water | water (\w+ ){0,3}(purif\w*|safe|clean|dirty|bleach|treatment) |^ water $| (how much|drops of) bleach /, ['cleanwater', 'boilwater', 'nowater']],
    [/ evacuat\w* /, ['evacuate']],
    [/ panic attacks? | panicking /, ['panic']],
    [/ (emergency|poisons?|ses|ambulance|police|fire brigade|triple zero) (\w+ )?(phone |contact )?(numbers?|line|contacts?|centre) | who (do i |to |should i )?call |^ (triple zero|triple 0|000|112|111|ses|ambulance|poisons) $/, ['numbers']],
    [/ (knocked out|lost) (a |my |his |her )?(tooth|teeth) | tooth (knocked|fell) /, ['tooth']], [/ tooth ?ache /, ['toothache']], [/ (chemical|bleach|acid) .*eyes? /, ['eyechem']], [/ eye (injury|cut|wound) | (poked|hit) in the eye /, ['eyeinjury']]
  ];
  var NZT = { tsunami: ['nz/tsunami', 'Tsunami'], quakein: ['nz/quake', 'Earthquake'], quakeout: null };
  function root() { return (W.SK_SITE && W.SK_SITE.root) || ''; }
  function card(id) {
    if (id === 'numbers') return { id: id, t: T[id], href: root() + 'index.html#emergency' };
    if (NZ && id in NZT) return NZT[id] && { id: id, t: NZT[id][1], href: root() + 'app1/index.html#/r/' + NZT[id][0] };
    if (!T[id]) return null;
    return { id: id, t: T[id], href: root() + 'app1/index.html#/r/cards/' + id };
  }
  function hits(q) {
    var s = norm(q); if (s.trim().length < 2) return [];
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i], ok = typeof r[0] === 'function' ? r[0](s) : r[0].test(s); if (!ok) continue;
      var ids = typeof r[1] === 'function' ? r[1](s) : r[1]; if (!ids) continue;
      return ids.map(card).filter(Boolean);
    }
    return [];
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function html(list) {
    return list.length ? '<div class="em-hits" role="group" aria-label="Emergency cards"><p>Emergency? Open this first</p>' + list.map(function (c, i) {
      return '<a class="em-hit' + (i ? '' : ' top') + '" href="' + esc(c.href) + '"' + (c.id === 'numbers' ? ' data-emergency-now="1"' : '') + '><span>' + esc(c.t) + '</span><i aria-hidden="true">›</i></a>'; }).join('') + '</div>' : '';
  }
  W.SKFind = { hits: hits, html: html, titles: T, norm: norm };

  /* ---------- on the book pages: put the right card above that page's own search results ---------- */
  if (!W.document || !(W.SK_SITE && W.SK_SITE.app)) return;
  var st = document.createElement('style');
  st.textContent = '.em-hits{margin:12px 0;padding:10px;border:2px solid #C81E1E;border-radius:14px;background:#FFF1F0;color:#1D1414}.em-hits p{margin:0 4px 8px;font:700 15px/1.3 system-ui,sans-serif;color:#8C1D16}'
    + '.em-hit{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:52px;margin:6px 0 0;padding:10px 14px;border-radius:10px;background:#fff;color:#1D1414!important;border:1px solid #E7B9B5;font:700 17px/1.25 system-ui,sans-serif;text-decoration:none}.em-hit.top{background:#C81E1E;color:#fff!important;border-color:#C81E1E}.em-hit i{font-style:normal;font-size:24px}'
    + '.qa-open{padding:4px 16px 14px;font:400 17px/1.5 system-ui,sans-serif;background:var(--surface,#fff);color:var(--ink,#14202b)}';
  (document.head || document.documentElement).appendChild(st);
  var box = null, lastQ = null, lastSpot = null;
  function show() {
    var inp = document.querySelector('main #q, #q'); if (!inp) return;
    var q = inp.value, spot = document.querySelector('#res') || (document.querySelector('.res') || document.querySelector('.empty'));
    if (!q.trim()) { if (box) box.remove(); lastQ = null; return; }
    if (!spot || !spot.parentNode) return;
    if (q === lastQ && spot === lastSpot && box && box.isConnected) return;
    lastQ = q; lastSpot = spot;
    if (box) box.remove(); var h = html(hits(q)); if (!h) return;
    box = document.createElement('div'); box.innerHTML = h; spot.parentNode.insertBefore(box, spot);
  }
  function start() {
    var t = 0; new MutationObserver(function () { clearTimeout(t); t = setTimeout(show, 30); }).observe(document.body, { childList: true, subtree: true });
    document.addEventListener('input', function () { setTimeout(show, 150); }); show();
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  /* a question opens its answer right here, instead of sending people to a list of 236 questions */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.res a.row[href="survive.html#/qa"]'); if (!a || !W.Book) return;
    var b = W.Book.get('survive'), t = a.querySelector('b').textContent, c = b && b.chapters.filter(function (x) { return x.t === t; })[0]; if (!c) return;
    e.preventDefault();
    var n = a.nextElementSibling; if (n && n.className === 'qa-open') { n.remove(); a.setAttribute('aria-expanded', 'false'); return; }
    var d = document.createElement('div'); d.className = 'qa-open'; d.innerHTML = c.body; a.parentNode.insertBefore(d, a.nextSibling); a.setAttribute('aria-expanded', 'true');
  });
})(typeof window !== 'undefined' ? window : self);
