/* "Call a licensed pro" pages (Project rule: fixed wiring, gas, asbestos and structural work always go to a licensed
   tradesperson). Shared part: later apps (Build, Power & Electronics) link here instead of giving how-to steps. */
Book.add({
  id: 'pro', title: 'Jobs for a licensed pro', icon: '👷', sub: 'Safety',
  intro: 'Some jobs are illegal or deadly to do yourself in Australia. This app tells you how to stay safe and who to call, not how to do the job.',
  chapters: [
    { id: 'electrical', icon: '⚡', t: 'Fixed wiring and electrical work', k: 'electrician wiring power point switchboard licensed electrical',
      body: '<div class="danger"><b>Call a licensed electrician.</b> In every Australian state it is illegal for anyone else to do fixed wiring: power points, light fittings, switchboards, hard-wired appliances, solar and battery connections.</div><ul>' +
        '<li><b>What you can do:</b> plug in appliances, change a light globe, reset a safety switch, use a properly rated extension lead.</li>' +
        '<li><b>Power lines down:</b> stay at least 10 metres away (about two car lengths or more), keep others away, and call 000 and the electricity distributor. Treat every line as live.</li>' +
        '<li><b>Electric shock:</b> do not touch the person until the power is off. Then follow the Survive book\'s electric shock card.</li>' +
        '<li>After a flood or fire, have an electrician check the house before turning power back on.</li>' +
        '<li>Ask for the electrician\'s licence number and a certificate of compliance for the work.</li></ul>' },
    { id: 'gas', icon: '🔥', t: 'Gas fitting and gas leaks', k: 'gas fitter leak lpg bottle natural gas smell',
      body: '<div class="danger"><b>Call a licensed gasfitter</b> for any work on gas pipes, appliances, regulators or installed LPG cylinders. It is illegal and dangerous to do it yourself.</div><ul>' +
        '<li><b>Smell gas inside?</b> No flames, no smoking, and do not turn switches on or off. Open doors and windows, turn off the gas at the meter or cylinder if it is safe, get everyone out, and call the gas distributor\'s emergency line or 000 from outside.</li>' +
        '<li>Portable camping gas: check hoses and fittings with soapy water (bubbles mean a leak), use outdoors only, and never use a gas heater or cooker inside a tent, caravan annex or car: carbon monoxide kills.</li>' +
        '<li>LPG bottles must be in date (tested every 10 years), upright, outside and away from drains.</li></ul>' },
    { id: 'asbestos', icon: '☣️', t: 'Asbestos', k: 'asbestos fibro sheeting cement removal licensed',
      body: '<div class="danger"><b>Assume any house or shed built before 1990 may have asbestos.</b> Fibro sheeting, eaves, roofing, vinyl floor backing, and old pipe lagging are common places.</div><ul>' +
        '<li>Do not drill, cut, sand, water-blast or break it. Fibres in the air cause cancers decades later.</li>' +
        '<li>Removal must be done by a <b>licensed asbestos removalist</b>, for all crumbly (friable) asbestos and, in most states, for more than 10 square metres of bonded sheeting. Rules differ by state; check your state work safety authority and council.</li>' +
        '<li>After a fire or storm, keep away from broken fibro, wet it down lightly only if told to by authorities, and call the council or a licensed assessor.</li>' +
        '<li>Never dump asbestos. Disposal is only at approved sites.</li></ul>' },
    { id: 'structural', icon: '🏚️', t: 'Structural work and damaged buildings', k: 'structural builder engineer wall roof collapse damaged building permit',
      body: '<div class="danger"><b>Call a licensed builder or structural engineer</b> before removing or changing walls, beams, roof framing, retaining walls or footings. Most structural work also needs council approval.</div><ul>' +
        '<li><b>After a storm, flood, fire or earthquake:</b> do not go into a building with cracked or leaning walls, a sagging roof or moved footings. Call the SES on 132 500 for storm and flood damage help.</li>' +
        '<li>Temporary fixes you can do safely: tarps over a roof from the ground or a stable ladder in calm weather only (the SES does dangerous roofs), and keeping people away from damaged areas.</li>' +
        '<li>Trees on houses or near power lines: call the SES or an arborist; near lines, call the electricity distributor first.</li></ul>' },
    { id: 'others', icon: '🔧', t: 'Other licensed trades', k: 'plumber drainage licensed trade permit',
      body: '<ul><li><b>Plumbing and drainage</b> (anything connected to mains water or sewer) needs a licensed plumber in every state.</li>' +
        '<li><b>Air conditioning and refrigeration gas</b> needs an ARCtick licensed technician.</li>' +
        '<li><b>Firearms repairs and changes</b> are done only by licensed firearms dealers or armourers.</li>' +
        '<li><b>Vehicle roadworthy and modifications</b> need an approved inspector or engineer for registration.</li>' +
        '<li>Always ask for the licence number and check it on your state licensing website.</li></ul>' }
  ]
});
