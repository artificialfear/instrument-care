/* Raven Band Instrument Care — guide content.
   Edit text here; no code changes needed.
   Step fields: title, text, anim {s: sceneName, ...params}, tip, warn, only: [variantIds]
   Routine fields: id, title, icon, when, time, needs: [supplyIds], mode: 'steps' | 'list', steps: [] */
window.CARE = {
  instruments: [
    { id: 'flute', name: 'Flute', family: 'Woodwind', aliases: ['flute', 'piccolo', 'flt', 'fl'] },
    { id: 'oboe', name: 'Oboe', family: 'Woodwind', aliases: ['oboe', 'ob'] },
    { id: 'bassoon', name: 'Bassoon', family: 'Woodwind', aliases: ['bassoon', 'bsn'] },
    { id: 'clarinet', name: 'Clarinet', family: 'Woodwind', aliases: ['clarinet', 'bbclarinet', 'clar', 'cl', 'cla'] },
    { id: 'bass-clarinet', name: 'Bass Clarinet', family: 'Woodwind', aliases: ['bassclarinet', 'bassclar', 'bcl', 'bcla'] },
    { id: 'alto-sax', name: 'Alto Saxophone', family: 'Woodwind', aliases: ['altosaxophone', 'altosax', 'saxophone', 'sax', 'asx', 'tenorsaxophone', 'tenorsax', 'baritonesaxophone', 'baritonesax', 'barisax'] },
    { id: 'trumpet', name: 'Trumpet', family: 'Brass', aliases: ['trumpet', 'tpt', 'cornet', 'tp'] },
    { id: 'horn', name: 'French Horn', family: 'Brass', aliases: ['frenchhorn', 'horn', 'fhorn', 'hn', 'hrn'] },
    { id: 'trombone', name: 'Trombone', family: 'Brass', aliases: ['trombone', 'basstrombone', 'tbn', 'tbone'] },
    { id: 'euphonium', name: 'Euphonium', family: 'Brass', aliases: ['euphonium', 'euph', 'baritonehorn', 'baritone', 'bar'] },
    { id: 'tuba', name: 'Tuba', family: 'Brass', aliases: ['tuba', 'sousaphone', 'tba'] },
    { id: 'percussion', name: 'Percussion', family: 'Percussion', aliases: ['percussion', 'perc', 'drums', 'drum', 'snare', 'snaredrum', 'mallets', 'bells', 'timpani', 'xylophone', 'marimba', 'drumset'] }
  ],

  guides: {
    /* ======================= TRUMPET ======================= */
    trumpet: {
      supplies: [
        { id: 'oil', name: 'Valve oil' },
        { id: 'grease', name: 'Tuning slide grease' },
        { id: 'cloth', name: 'Soft cloth', note: 'microfiber' },
        { id: 'mpbrush', name: 'Mouthpiece brush' },
        { id: 'snake', name: 'Snake (flexible) brush' },
        { id: 'casingbrush', name: 'Valve casing brush' },
        { id: 'tub', name: 'Tub or sink', note: 'lukewarm water' },
        { id: 'soap', name: 'Mild dish soap' },
        { id: 'towel', name: 'Old towel' }
      ],
      routines: [
        {
          id: 'daily', title: 'Every Day', icon: '☀️', when: 'After you play, before the case closes', time: '2 min',
          needs: ['cloth'],
          steps: [
            { title: 'Empty the water', text: 'Hold the trumpet with the bell pointing down a little. Press the water key and blow air through (no buzzing). Hold down valve 3 and tip the trumpet to drain the 3rd slide too.', anim: { s: 'waterKey', where: 'waterKey' } },
            { title: 'Take the mouthpiece out', text: 'Twist it gently out of the trumpet and put it in its spot in the case.', anim: { s: 'mpOut', where: 'mouthpiece' }, warn: 'A mouthpiece left in the trumpet can get stuck — and a bump in the case can jam it in for good.' },
            { title: 'Wipe off fingerprints', text: 'Use a soft cloth on the valves, leadpipe, and bell. The oil and sweat from your hands eats away at the finish over time.', anim: { s: 'wipe', t: 'trumpet' } },
            { title: 'Case it and latch it', text: 'Lay the trumpet in the case the way it fits. Don\'t jam music or folders on top of the valves. Close the lid and latch every latch.', anim: { s: 'inCase', t: 'trumpet' }, tip: 'Pick up the case to make sure it\'s really latched before you walk away.' }
          ]
        },
        {
          id: 'weekly', title: 'Weekly', icon: '🛠️', when: 'Once a week (or whenever a valve feels slow)', time: '5 min',
          needs: ['oil', 'grease', 'cloth', 'mpbrush'],
          steps: [
            { title: 'Oil the valves — one at a time', text: 'Unscrew the top cap of valve 1. Lift the valve halfway out — don\'t take it all the way out. Put 2–3 drops of valve oil on the shiny part of the valve.', anim: { s: 'valveOil', where: 'valves' }, warn: 'Do ONE valve at a time. The valves are numbered and only work in their own casing.' },
            { title: 'Slide it back and click it in', text: 'Push the valve back down and turn it slowly until you feel it click into place. Screw the cap back on (don\'t cross-thread it), then press the valve a few times. Repeat for valves 2 and 3.', anim: { s: 'valveClick', where: 'valves' }, tip: 'If air won\'t go through after oiling, a valve isn\'t clicked in. Unscrew and turn it until it clicks.' },
            { title: 'Grease the main tuning slide', text: 'Pull the main tuning slide out. Wipe the old grease off the inside tubes with your cloth, rub on a thin layer of new slide grease, and push it back in. Wipe off the extra.', anim: { s: 'slideGrease', where: 'mainSlide' } },
            { title: 'Valve slides: press while you pull', text: 'The 1st, 2nd, and 3rd valve slides only come out if you hold that valve down while you pull. Grease the 2nd slide like the main slide. The 1st and 3rd slides move while you play — use a thin layer of light grease or slide oil so they stay fast.', anim: { s: 'slideGrease', press: true, kind: 'oil', where: 'valveSlides' } },
            { title: 'Brush the mouthpiece', text: 'Run lukewarm water through the mouthpiece and push the mouthpiece brush through a few times. Rinse and dry.', anim: { s: 'mpBrush', where: 'mouthpiece' } }
          ]
        },
        {
          id: 'deep', title: 'Monthly Bath', icon: '🛁', when: 'Once a month (bring it home on a weekend)', time: '45 min + drying',
          needs: ['tub', 'soap', 'towel', 'snake', 'casingbrush', 'mpbrush', 'oil', 'grease'],
          steps: [
            { title: 'Get the tub ready', text: 'Put an old towel in the bottom of a tub or sink. Fill it with lukewarm water and a few drops of mild dish soap.', anim: { s: 'tub', t: 'empty', label: 'Get the tub ready' }, warn: 'Hot water can damage the finish. Lukewarm only.' },
            { title: 'Take the valves out first', text: 'Take the valves out and lay them on a towel in order: 1, 2, 3. The valves do NOT go in the tub — the felts on them should stay dry.', anim: { s: 'noSoak', t: 'valves', label: 'Valves stay OUT of the water' } },
            { title: 'Pull every slide', text: 'With the valves out, the slides come out easily — no need to press anything. Pull them all out and take off the bottom valve caps.', anim: { s: 'slideGrease', where: 'mainSlide' } },
            { title: 'Soak the trumpet and slides', text: 'Gently lower the trumpet body, slides, and caps into the water. Let them soak 10–15 minutes.', anim: { s: 'tub', t: 'brass' } },
            { title: 'Snake brush the tubes', text: 'Push the snake brush through the leadpipe, every slide, and the tubing. Use the valve casing brush inside each valve casing.', anim: { s: 'snake' } },
            { title: 'Clean the valves by hand', text: 'Wipe each valve with a damp cloth. Keep the felts and cork bumpers dry.', anim: { s: 'wipe', t: 'trumpet', label: 'Damp cloth on the valves — keep felts dry' } },
            { title: 'Rinse and dry', text: 'Rinse everything in clean lukewarm water. Dry with a towel, then let it air dry on the towel.', anim: { s: 'towelDry' } },
            { title: 'Put it back together', text: 'Grease every slide and push it back in. Oil each valve and put it back in its own numbered casing until it clicks. Play a few notes to check.', anim: { s: 'valveOil', where: 'valves' }, tip: 'Brush the mouthpiece too while you\'re at it.' }
          ]
        },
        {
          id: 'mouthpiece', title: 'Mouthpiece Care', icon: '🎺', when: 'Every time you handle it', time: 'All the time',
          needs: ['mpbrush'],
          steps: [
            { title: 'Twist — never tap', text: 'Put the mouthpiece in with a gentle twist. Never tap or smack it in. That\'s how mouthpieces get stuck.', anim: { s: 'mpOut', where: 'mouthpiece' } },
            { title: 'Keep it in its spot', text: 'When it\'s not in the trumpet, it\'s in its spot in the case — not loose, not in your pocket, not on the floor. A dropped mouthpiece can get a dented shank and won\'t fit right.', anim: { s: 'inCase', t: 'trumpet' } },
            { title: 'Clean it every week', text: 'Lukewarm water and a mouthpiece brush. Your mouthpiece goes in your mouth — keep it clean.', anim: { s: 'mpBrush', where: 'mouthpiece' } },
            { title: "Don't share", text: 'Don\'t play on someone else\'s mouthpiece or let them play yours unless Mr. Graham says it\'s okay and it gets cleaned first.', anim: { s: 'tell', msg: "Your mouthpiece is yours. Don't share." } }
          ]
        },
        {
          id: 'uhoh', title: 'Uh-Oh!', icon: '⚠️', when: 'Something is stuck, broken, or wrong', mode: 'list', needs: [],
          steps: [
            { title: 'The mouthpiece is stuck', text: 'Do NOT use pliers, a door, your teeth, or a friend to pull it out. Mr. Graham has a special tool that gets it out without hurting the trumpet.', anim: { s: 'stop', msg: "Stuck mouthpiece? Don't pull or twist hard. Bring it to Mr. Graham." } },
            { title: 'A slide is stuck', text: 'Don\'t pull on it with tools or hit it — you can bend the tubing. Make sure you\'re pressing the valve for valve slides. Still stuck? Bring it to Mr. Graham.', anim: { s: 'stop', msg: 'Stuck slide? Never force it. Bring it to Mr. Graham.' } },
            { title: 'A valve is slow or sticky', text: 'Unscrew it, check that it\'s the right valve (the number matches the casing), wipe it, oil it, and click it back in. Still sticky? Bring it to Mr. Graham.', anim: { s: 'valveClick', where: 'valves' } },
            { title: 'No air goes through', text: 'A valve is probably not clicked in, or it\'s in the wrong casing. Check each valve number and turn it until it clicks.', anim: { s: 'valveClick', where: 'valves' } },
            { title: 'It got dropped or dented', text: 'Tell Mr. Graham the same day. Don\'t try to bend anything back — that makes it worse and costs more to fix.', anim: { s: 'tell', msg: 'Dropped or dented? Tell Mr. Graham right away!' } }
          ]
        }
      ]
    },

    /* ======================= CLARINET ======================= */
    clarinet: {
      supplies: [
        { id: 'swab', name: 'Clarinet swab', note: 'silk or microfiber with a weight' },
        { id: 'corkgrease', name: 'Cork grease' },
        { id: 'reedguard', name: 'Reed guard', note: 'holds 4 reeds' },
        { id: 'reeds', name: 'Reeds', note: '6th grade: 2–2.5 • 7th & 8th: 2.5–3' },
        { id: 'cap', name: 'Mouthpiece cap' },
        { id: 'cloth', name: 'Soft cloth' },
        { id: 'mpbrush', name: 'Mouthpiece brush' },
        { id: 'brush', name: 'Small soft brush', note: 'like a clean makeup brush' },
        { id: 'padpaper', name: 'Pad cleaning paper' }
      ],
      routines: [
        {
          id: 'daily', title: 'Every Day', icon: '☀️', when: 'After you play, before the case closes', time: '3 min',
          needs: ['swab', 'reedguard', 'cap', 'cloth'],
          steps: [
            { title: 'Ligature off, reed off', text: 'Loosen the ligature and slide it off. Take the reed off and slide it into your reed guard flat side down.', anim: { s: 'reedGuard', where: 'mouthpiece' }, warn: 'A reed left on the mouthpiece warps and gets moldy.' },
            { title: 'Mouthpiece off', text: 'Twist and pull the mouthpiece off the barrel. Then put the ligature and cap back on the mouthpiece so they don\'t get lost or bent.', anim: { s: 'mpOffWW', where: 'mouthpiece' } },
            { title: 'Take it apart gently', text: 'Use small twists to take off the barrel and bell. Grab the joints, not the long rods and keys.', anim: { s: 'clarinetApart' }, warn: 'Twist, don\'t pull straight.' },
            { title: 'Watch the bridge key', text: 'Before you twist the upper and lower joints apart, press down the left-hand keys on the upper joint. That lifts the bridge key so it clears the lower joint. Then use small twists. Do the same thing when you put the clarinet together.', anim: { s: 'bridgeKey', where: 'bridgeKey' }, warn: 'If the bridge key is down when you twist, it can bend or break off — and it can damage the keys around it.' },
            { title: 'Swab every piece', text: 'Drop the weight into the top end of each piece and pull the swab out the bottom. Do it 2–3 times per piece. Don\'t swab the mouthpiece with the big swab.', anim: { s: 'swab', where: 'body' }, tip: 'If the swab gets stuck, STOP. Don\'t yank it. Bring it to Mr. Graham.' },
            { title: 'Wipe off fingerprints', text: 'Wipe the keys and body with a soft cloth.', anim: { s: 'wipe', t: 'clarinet' } },
            { title: 'Case it and latch it', text: 'Every piece goes in its own spot. Swab goes in the case loose and spread out — not stuffed inside the clarinet. Latch every latch.', anim: { s: 'inCase', t: 'clarinet' } }
          ]
        },
        {
          id: 'weekly', title: 'Weekly', icon: '🛠️', when: 'Once a week', time: '5 min',
          needs: ['corkgrease', 'mpbrush', 'reedguard'],
          steps: [
            { title: 'Check the corks', text: 'If a joint is hard to twist together, rub a tiny bit of cork grease on that cork with your finger. Wipe your hands off before you touch the keys.', anim: { s: 'corkGrease', where: 'corks' }, warn: 'Too much grease makes joints slide apart and gets gunk everywhere. A little goes a long way.' },
            { title: 'Wash the mouthpiece', text: 'Take the reed and ligature off. Run lukewarm water through the mouthpiece and use a mouthpiece brush. Let it air dry.', anim: { s: 'mpBrush', t: 'clarinet', where: 'mouthpiece', label: 'LUKEWARM water — hot water can warp it' } },
            { title: 'Rotate your reeds', text: 'Number your 4 reeds and take turns playing them. Each reed lasts longer when it gets days off.', anim: { s: 'reedRotate' } }
          ]
        },
        {
          id: 'deep', title: 'Monthly Deep Clean', icon: '🧽', when: 'Once a month', time: '15 min',
          needs: ['brush', 'padpaper', 'swab', 'cloth', 'mpbrush'],
          steps: [
            { title: 'No bath for clarinets!', text: 'Woodwinds never go in water. Water ruins the pads and can crack a wooden clarinet. A deep clean is a careful clean, not a soak.', anim: { s: 'noSoak', t: 'clarinet' } },
            { title: 'Dust under the keys', text: 'Use a small, soft, clean brush to sweep dust out from under the keys and around the tone holes.', anim: { s: 'dustBrush', where: 'keys' } },
            { title: 'Fix sticky pads', text: 'If a pad sticks, slide a piece of pad cleaning paper under it, gently close the key, and slide the paper out. Try it 2–3 times.', anim: { s: 'padPaper', where: 'keys' } },
            { title: 'Look it over', text: 'Check for loose screws, bent keys, torn or missing pads, and corks coming off. Find something? Tell Mr. Graham.', anim: { s: 'inspect', t: 'clarinet', label: 'Look closely at every key', sub: 'Loose, bent, torn, or missing → tell Mr. Graham' } },
            { title: 'Check every reed', text: 'Throw away reeds that are chipped, cracked, or warped. Get new ones so you always have 4 good reeds.', anim: { s: 'reedCheck' } },
            { title: 'Wash the swab', text: 'Hand wash your swab with a little soap, rinse, and let it dry completely before you use it again.', anim: { s: 'towelDry', t: 'clarinet', label: 'Wash the swab and let it dry', sub: 'A dirty swab just spreads the gunk around' } }
          ]
        },
        {
          id: 'mouthpiece', title: 'Reeds & Mouthpiece', icon: '🎵', when: 'Every time you play', time: 'All the time',
          needs: ['reeds', 'reedguard', 'cap'],
          steps: [
            { title: 'Wet the reed first', text: 'Wet the reed in your mouth (or a little water) for about 30 seconds before you put it on. Don\'t chew or bite it.', anim: { s: 'reedGuard', where: 'mouthpiece' } },
            { title: 'Line it up and tighten gently', text: 'Flat side of the reed on the mouthpiece. Line up the tip of the reed with the tip of the mouthpiece. Slide the ligature over the reed and tighten it until it\'s snug — not cranked.', anim: { s: 'reedOn', where: 'mouthpiece' } },
            { title: 'Cap on, always', text: 'When you\'re not playing, the cap goes on. One bump on the tip can chip the mouthpiece or split the reed.', anim: { s: 'tell', msg: 'Not playing? Cap on.' } },
            { title: 'Know when a reed is done', text: 'Chipped tip, crack, or it\'s turned dark and squeaky? Toss it. Playing on a broken reed teaches bad habits.', anim: { s: 'reedCheck' } }
          ]
        },
        {
          id: 'uhoh', title: 'Uh-Oh!', icon: '⚠️', when: 'Something is stuck, broken, or wrong', mode: 'list', needs: [],
          steps: [
            { title: 'The swab is stuck inside', text: 'Stop pulling. Pulling harder jams it tighter and can rip the swab or damage the bore.', anim: { s: 'stop', msg: 'Swab stuck? Stop pulling. Bring it to Mr. Graham.' } },
            { title: 'A joint is too tight', text: 'Try a little cork grease. If it still won\'t twist, don\'t force it — you can crack the clarinet or bend a key.', anim: { s: 'corkGrease', where: 'corks' } },
            { title: 'A cork came off', text: 'Save the cork piece and bring it with the clarinet to Mr. Graham. Don\'t glue it yourself.', anim: { s: 'tell', msg: 'Cork came off? Save it and tell Mr. Graham.' } },
            { title: 'A key is bent or a spring popped', text: 'Don\'t bend it back yourself. Keys are easy to break off. (The bridge key is the one that bends most — always hold the left-hand keys down when you take the clarinet apart or put it together.)', anim: { s: 'stop', msg: "Bent key or popped spring? Don't fix it yourself. Bring it to Mr. Graham." } },
            { title: 'You see a crack', text: 'Stop playing it and tell Mr. Graham right away. Cracks get bigger fast.', anim: { s: 'tell', msg: 'Crack? Stop playing and tell Mr. Graham today.' } }
          ]
        }
      ]
    },

    /* ======================= PERCUSSION ======================= */
    percussion: {
      supplies: [
        { id: 'stickbag', name: 'Stick bag' },
        { id: 'sticks', name: 'Your sticks & mallets' },
        { id: 'pad', name: 'Practice pad' },
        { id: 'cloth', name: 'Soft dry cloth' },
        { id: 'covers', name: 'Instrument covers', note: 'keyboards & timpani' }
      ],
      routines: [
        {
          id: 'daily', title: 'Every Day', icon: '☀️', when: 'Pack-up time — every class', time: '3 min',
          needs: ['stickbag', 'covers'],
          steps: [
            { title: 'Sticks & mallets in the bag', text: 'Every stick and mallet goes back in your stick bag or the mallet rack. Nothing gets left on a drum, keyboard, or chair.', anim: { s: 'sticksBag' } },
            { title: 'Snares off', text: 'Flip the throw-off lever so the snares are OFF, then put the snare drum back in its spot.', anim: { s: 'snareOff' } },
            { title: 'Keyboard covers on', text: 'Bells, xylophone, marimba, and vibes get their covers — pulled flat and straight all the way across.', anim: { s: 'keyCover' } },
            { title: 'Timpani: pedals down, covers on', text: 'Push each timpani pedal all the way down (heel down, lowest note) to release the tension on the head. Then set the cover on gently.', anim: { s: 'timpCover' }, tip: 'Loose heads last longer. Never leave a timpani tuned high overnight.' },
            { title: 'Small instruments put away', text: 'Triangle, tambourine, shakers, woodblock, and anything else small go back in their bin or drawer.', anim: { s: 'auxBin' } },
            { title: 'Nothing on top', text: 'Check that nothing is sitting on a drum or keyboard: no bags, water bottles, music, or phones.', anim: { s: 'noStuff' }, tip: 'Percussion Captains: this is your final check before class change.' }
          ]
        },
        {
          id: 'weekly', title: 'Weekly', icon: '🛠️', when: 'Once a week', time: '5 min',
          needs: ['cloth'],
          steps: [
            { title: 'Dust the keyboards', text: 'Wipe the bars with a soft, dry cloth. No water, no sprays, no cleaners.', anim: { s: 'wipe', t: 'bars', label: 'Dry cloth only — no water or spray' } },
            { title: 'Wipe the drums', text: 'Wipe the shells and rims of the drums with a dry cloth. Heads get a dry cloth only.', anim: { s: 'wipe', t: 'snare', label: 'Dry cloth on shells, rims, and heads' } },
            { title: 'Check the drums', text: 'Look for dents or tears in the heads, loose tension rods, and anything that rattles. Report it — don\'t tune or fix it yourself.', anim: { s: 'inspect', t: 'snare' } }
          ]
        },
        {
          id: 'deep', title: 'Monthly Check', icon: '🔍', when: 'Once a month', time: '10 min',
          needs: ['cloth', 'stickbag', 'pad'],
          steps: [
            { title: 'Check every stick and mallet', text: 'Look for splinters, cracked tips, chipped heads, and yarn coming unwrapped. Damaged sticks damage instruments.', anim: { s: 'inspect', t: 'sticks', label: 'Check every stick and mallet', sub: 'Splinters, cracks, unwrapping yarn → tell Mr. Graham' } },
            { title: 'Clean out your stick bag', text: 'Empty it out, shake out the dust, and put everything back neatly.', anim: { s: 'sticksBag' } },
            { title: 'Check the keyboards', text: 'Look for loose bars, broken cords, or missing pins on every keyboard.', anim: { s: 'inspect', t: 'bars', label: 'Look over every bar', sub: 'Loose bar, broken cord, missing pin → tell Mr. Graham' } },
            { title: 'Wipe down the storage spots', text: 'Dust the cabinets, shelves, and bins where percussion gear lives.', anim: { s: 'dustBrush', t: 'bars', label: 'Dust the storage areas', sub: 'A clean spot keeps gear from getting scratched' } }
          ]
        },
        {
          id: 'mouthpiece', title: 'Sticks & Mallets', icon: '🥁', when: 'Every time you play', time: 'All the time',
          needs: ['sticks', 'stickbag'],
          steps: [
            { title: 'Right mallet, right instrument', text: 'Yarn mallets: marimba and vibes. Hard rubber: xylophone. Plastic or brass: bells and xylophone ONLY. Timpani mallets: timpani only. Snare sticks: snare drum and practice pad.', anim: { s: 'malletMatch' }, warn: 'Hard mallets on a marimba can crack the bars. Those bars are expensive to replace.' },
            { title: 'Play in the middle', text: 'Hit the center of the bar or the playing spot on the head and let the stick bounce off. Don\'t bury it into the head.', anim: { s: 'strikeCenter' } },
            { title: 'Only play the instrument', text: 'Sticks never hit chairs, stands, walls, the floor, or other people. That\'s how sticks splinter and gear breaks.', anim: { s: 'stop', msg: 'Sticks only touch the instrument. Nothing else.' } },
            { title: 'Store them, don\'t toss them', text: 'Sticks and mallets go in the bag. Never throw them or drop them on the bars.', anim: { s: 'sticksBag' } }
          ]
        },
        {
          id: 'uhoh', title: 'Uh-Oh!', icon: '⚠️', when: 'Something is broken or wrong', mode: 'list', needs: [],
          steps: [
            { title: 'A drum head broke or tore', text: 'Stop playing that drum and tell Mr. Graham. Don\'t try to tune or tape it.', anim: { s: 'tell', msg: 'Broken head? Stop and tell Mr. Graham.' } },
            { title: 'A bar fell off or a cord broke', text: 'Don\'t try to restring it. Set the bar somewhere safe and tell Mr. Graham.', anim: { s: 'tell', msg: 'Loose bar or broken cord? Tell Mr. Graham.' } },
            { title: 'A timpani pedal won\'t stay put', text: 'If the pedal slips or the pitch keeps changing, stop and tell Mr. Graham.', anim: { s: 'tell', msg: 'Slipping timpani pedal? Tell Mr. Graham.' } },
            { title: 'A cymbal has a crack', text: 'Stop playing it right away. Cracks spread every time it\'s played.', anim: { s: 'stop', msg: 'Cracked cymbal? Stop playing it and tell Mr. Graham.' } },
            { title: 'You broke something by accident', text: 'Accidents happen. Tell Mr. Graham right away — hiding it is what gets you in trouble.', anim: { s: 'tell', msg: 'Broke something? Tell Mr. Graham right away. Honesty first.' } }
          ]
        }
      ]
    }
  }
};

/* ======================= BRASS: HORN, TROMBONE, EUPHONIUM, TUBA ======================= */
(function () {
  const G = window.CARE.guides;
  const mouthpieceCare = (name) => ({
    id: 'mouthpiece', title: 'Mouthpiece Care', icon: '🎺', when: 'Every time you handle it', time: 'All the time', needs: ['mpbrush'],
    steps: [
      { title: 'Twist — never tap', text: 'Put the mouthpiece in with a gentle twist. Never tap or smack it in. That\'s how mouthpieces get stuck.', anim: { s: 'mpOut', where: 'mouthpiece' } },
      { title: 'Keep it in its slot', text: `When it's not in the ${name}, it's in its slot in the case — not loose, not in your pocket, not on the floor. A dropped mouthpiece can get a dented shank and won't fit right.`, anim: { s: 'inCase', t: G.__t } },
      { title: 'Clean it every week', text: 'Lukewarm water and a mouthpiece brush. Your mouthpiece goes in your mouth — keep it clean.', anim: { s: 'mpBrush', where: 'mouthpiece' } },
      { title: "Don't share", text: 'Don\'t play on someone else\'s mouthpiece or let them play yours unless Mr. Graham says it\'s okay and it gets cleaned first.', anim: { s: 'tell', msg: "Your mouthpiece is yours. Don't share." } }
    ]
  });
  const brassSupplies = (extra) => [
    ...extra,
    { id: 'grease', name: 'Tuning slide grease' },
    { id: 'cloth', name: 'Soft cloth', note: 'microfiber' },
    { id: 'mpbrush', name: 'Mouthpiece brush' },
    { id: 'snake', name: 'Snake (flexible) brush' },
    { id: 'tub', name: 'Tub or bathtub', note: 'lukewarm water' },
    { id: 'soap', name: 'Mild dish soap' },
    { id: 'towel', name: 'Old towel' }
  ];
  const uhohBrass = (name, more) => ({
    id: 'uhoh', title: 'Uh-Oh!', icon: '⚠️', when: 'Something is stuck, broken, or wrong', mode: 'list', needs: [],
    steps: [
      { title: 'The mouthpiece is stuck', text: `Do NOT use pliers, a door, or a friend to pull it out. Mr. Graham has a special tool that gets it out without hurting the ${name}.`, anim: { s: 'stop', msg: "Stuck mouthpiece? Don't pull or twist hard. Bring it to Mr. Graham." } },
      { title: 'A slide is stuck', text: 'Don\'t pull on it with tools or hit it — you can bend the tubing. Make sure you\'re pressing the valve or lever for that slide. Still stuck? Bring it to Mr. Graham.', anim: { s: 'stop', msg: 'Stuck slide? Never force it. Bring it to Mr. Graham.' } },
      ...more,
      { title: 'It got dropped or dented', text: 'Tell Mr. Graham the same day. Don\'t try to bend anything back — that makes it worse and costs more to fix.', anim: { s: 'tell', msg: 'Dropped or dented? Tell Mr. Graham right away!' } }
    ]
  });

  /* ---------- FRENCH HORN ---------- */
  G.__t = 'horn';
  G.horn = {
    variants: { label: 'My horn is a', options: [{ id: 'double', name: 'Double horn' }, { id: 'single', name: 'Single horn' }], help: 'Double horns have a 4th lever for your thumb.' },
    supplies: brassSupplies([
      { id: 'rotoroil', name: 'Rotor oil' },
      { id: 'spindleoil', name: 'Spindle & bearing oil', note: 'light oil with a needle tip' }
    ]),
    routines: [
      {
        id: 'daily', title: 'Every Day', icon: '☀️', when: 'After you play, before the case closes', time: '3 min', needs: ['cloth'],
        steps: [
          { title: 'Mouthpiece out', text: 'Twist the mouthpiece gently out of the leadpipe and put it in its slot in the case.', anim: { s: 'mpOut', where: 'mouthpiece' } },
          { title: 'Dump the water', text: 'Hold the horn in both hands and slowly turn it around like a steering wheel. The water runs out of the leadpipe. If you can still hear water, pull the main tuning slide and pour it out.', anim: { s: 'hornDump', where: 'leadpipe' } },
          { title: 'Wipe off fingerprints', text: 'Use a soft cloth on the levers, the tubing you hold, and the bell.', anim: { s: 'wipe', t: 'horn' } },
          { title: 'Case it and latch it', text: 'Mouthpiece in its slot, horn in its cutout. Close the lid and latch every latch.', anim: { s: 'inCase', t: 'horn' } }
        ]
      },
      {
        id: 'weekly', title: 'Weekly', icon: '🛠️', when: 'Once a week (or when a lever feels slow)', time: '8 min', needs: ['rotoroil', 'spindleoil', 'grease', 'mpbrush'],
        steps: [
          { title: 'Rotor oil through a slide', text: 'Press the lever for valve 1 and gently pull out its valve slide. Put 2–3 drops of rotor oil into the open tube. Push the slide back in and work the lever a few times. Do the same for valves 2 and 3.', anim: { s: 'rotorOil', where: 'slides' }, warn: 'Always press the lever before you pull a valve slide, and push it back in while pressing the lever.' },
          { title: 'Don\'t forget the thumb valve', only: ['double'], text: 'Double horn: press the thumb lever and do the same thing for the thumb valve. Then oil valves 1–3 again with the thumb lever pressed, so both sides of each valve get oil.', anim: { s: 'rotorOil', where: 'rotors' } },
          { title: 'One drop on the spindle and bearing', text: 'Put ONE drop of spindle/bearing oil where the spindle comes through, under the stop arm on top of each valve, and ONE drop on the bearing on the back. Work the lever and wipe off the extra.', anim: { s: 'spindleOil', where: 'rotors' } },
          { title: 'Grease the slides', text: 'Pull one slide at a time (press the lever first for valve slides). Wipe off the old grease and put a thin new layer on the raw, dull brass only. Push it back in and wipe off the extra.', anim: { s: 'slideGrease', where: 'mainSlide' } },
          { title: 'Brush the mouthpiece', text: 'Lukewarm water and the mouthpiece brush, then rinse and dry.', anim: { s: 'mpBrush', where: 'mouthpiece' } }
        ]
      },
      {
        id: 'deep', title: 'Monthly Bath', icon: '🛁', when: 'Once a month (bring it home on a weekend)', time: '45 min + drying', needs: ['tub', 'soap', 'towel', 'snake', 'grease', 'rotoroil', 'spindleoil'],
        steps: [
          { title: 'Rotors stay IN', text: 'Never take the rotary valves apart. The valves stay in the horn for the bath — only the slides come out.', anim: { s: 'stop', msg: 'Never take a rotary valve apart. Rotors stay in the horn.' } },
          { title: 'Get the tub ready', text: 'Old towel in the bottom, lukewarm water, a few drops of mild dish soap.', anim: { s: 'tub', t: 'empty', label: 'Get the tub ready' }, warn: 'Hot water can damage the finish and the valve corks. Lukewarm only.' },
          { title: 'Pull the slides', text: 'Mouthpiece out. Pull out every slide one at a time — press the right lever first for each valve slide. Lay them on a towel so you remember where each one goes.', anim: { s: 'slideGrease', press: true, where: 'slides' } },
          { title: 'Soak, then snake', text: 'Gently put the horn and slides in the water for 10–15 minutes. Push the snake brush through the leadpipe and each slide. Don\'t force the snake around tight bends.', anim: { s: 'snake' } },
          { title: 'Rinse and dry', text: 'Rinse in clean lukewarm water. Dry with a towel and let it air dry. Turn the horn around a few times to get water out of the rotors.', anim: { s: 'towelDry' } },
          { title: 'Grease and oil', text: 'Grease each slide on the raw brass and put it back (lever pressed). Then rotor oil through the slides and one drop of spindle/bearing oil on each valve.', anim: { s: 'rotorOil' } }
        ]
      },
      mouthpieceCare('horn'),
      uhohBrass('horn', [
        { title: 'A lever is slow or sticky', text: 'Try rotor oil through the slide and one drop on the spindle. Still slow? Bring it to Mr. Graham.', anim: { s: 'spindleOil' } },
        { title: 'A valve string broke', text: 'Some horns use a string to connect the lever to the rotor. If it breaks, the lever goes floppy. Mr. Graham can restring it — don\'t try it yourself.', anim: { s: 'tell', msg: 'Broken valve string? Tell Mr. Graham.' } },
        { title: 'A rotor won\'t turn / no air', text: 'Don\'t force the lever. Bring the horn to Mr. Graham.', anim: { s: 'stop', msg: "Rotor won't turn? Don't force it. Bring it to Mr. Graham." } }
      ])
    ]
  };

  /* ---------- TROMBONE ---------- */
  G.__t = 'trombone';
  G.trombone = {
    variants: { label: 'My trombone is', options: [{ id: 'straight', name: 'Straight (no trigger)' }, { id: 'f', name: 'F-attachment (trigger)' }], help: 'An F-attachment has a thumb trigger and extra tubing behind the bell.' },
    supplies: brassSupplies([
      { id: 'cream', name: 'Slide cream + spray bottle', note: 'or slide oil' },
      { id: 'rod', name: 'Slide cleaning rod + cloth' },
      { id: 'rotoroil', name: 'Rotor oil', note: 'F-attachment' },
      { id: 'spindleoil', name: 'Spindle & bearing oil', note: 'F-attachment' }
    ]),
    routines: [
      {
        id: 'daily', title: 'Every Day', icon: '☀️', when: 'After you play, before the case closes', time: '3 min', needs: ['cloth'],
        steps: [
          { title: 'Slide lock ON', text: 'Any time the trombone isn\'t on your face, the slide lock is on.', anim: { s: 'slideLock', where: 'lock' }, warn: 'A slide that slips off and hits the floor gets dented, and a dented slide stops working.' },
          { title: 'Empty the water', text: 'Point the slide toward the floor, press the water key on the slide crook, and blow air through (no buzzing).', anim: { s: 'waterKey', where: 'waterKey' } },
          { title: 'Mouthpiece out', text: 'Twist the mouthpiece gently out and put it in its slot in the case.', anim: { s: 'mpOut', where: 'mouthpiece' } },
          { title: 'Take it apart', text: 'Keep the slide locked. Loosen the bell lock nut and lift the bell section off the slide. Hold the slide by its braces, never by the slide tubes.', anim: { s: 'tbnApart', where: 'bellLock' } },
          { title: 'Wipe off fingerprints', text: 'Wipe the bell section and the outside of the slide with a soft cloth.', anim: { s: 'wipe', t: 'trombone' } },
          { title: 'Case it and latch it', text: 'Slide in its slot with the lock on, bell section in its slot, mouthpiece in its slot. Latch every latch.', anim: { s: 'inCase', t: 'trombone' } }
        ]
      },
      {
        id: 'weekly', title: 'Weekly', icon: '🛠️', when: 'Once a week (or when the slide feels slow)', time: '8 min', needs: ['cream', 'grease', 'cloth', 'mpbrush'],
        steps: [
          { title: 'Clean and cream the slide', text: 'Hold the slide by the brace and gently slide the outer slide off. Wipe the inner slide clean. Put small dots of slide cream on the stockings — the slightly thicker ends of the inner slide. Slide the outer slide back on, work it up and down, and mist it with water from the spray bottle.', anim: { s: 'slideCream', where: 'stockings' }, tip: 'If your section uses slide oil instead of cream, put a few drops of oil on the stockings and skip the water.' },
          { title: 'Grease the tuning slide', text: 'Pull the tuning slide on the bell section. Wipe off the old grease and put a thin layer on the raw, dull brass only. Push it back in.', anim: { s: 'slideGrease', where: 'tuningSlide' } },
          { title: 'Oil the F rotor', only: ['f'], text: 'Press the trigger and pull the F slide. Put 2–3 drops of rotor oil into the open tube, push the slide back in, and work the trigger.', anim: { s: 'rotorOil', where: 'rotor' } },
          { title: 'Spindle and bearing', only: ['f'], text: 'ONE drop of spindle/bearing oil on the front spindle and ONE on the back bearing of the rotor. Work the trigger and wipe the extra.', anim: { s: 'spindleOil', where: 'rotor' } },
          { title: 'Brush the mouthpiece', text: 'Lukewarm water and the mouthpiece brush, then rinse and dry.', anim: { s: 'mpBrush', where: 'mouthpiece' } }
        ]
      },
      {
        id: 'deep', title: 'Monthly Bath', icon: '🛁', when: 'Once a month (bring it home on a weekend)', time: '45 min + drying', needs: ['tub', 'soap', 'towel', 'snake', 'rod', 'cream', 'grease'],
        steps: [
          { title: 'Get the tub ready', text: 'A bathtub works best. Old towel in the bottom, lukewarm water, a few drops of mild dish soap.', anim: { s: 'tub', t: 'empty', label: 'Get the tub ready' }, warn: 'Hot water can damage the finish. Lukewarm only.' },
          { title: 'Bell section: soak and snake', text: 'Pull the tuning slide. Soak the bell section and tuning slide for 10–15 minutes, then push the snake brush through the tubing.', anim: { s: 'snake' } },
          { title: 'Outer slide: cleaning rod only', text: 'Take the outer slide off. Wrap the cloth all the way over the tip of the cleaning rod and push it through each outer slide tube. Never use a bare snake or rod inside the slide.', anim: { s: 'slideRod', where: 'slide' }, warn: 'The inside of the slide must stay perfectly smooth. Bare metal scratches it.' },
          { title: 'Inner slide: wash gently', text: 'Rinse the inner slide in lukewarm soapy water and wipe it with a soft cloth. Never bend it or set it down on the tubes.', anim: { s: 'wipe', t: 'trombone', label: 'Wipe the inner slide gently — never bend it' } },
          { title: 'Rinse and dry', text: 'Rinse everything in clean lukewarm water. Dry with a towel and let it air dry.', anim: { s: 'towelDry' } },
          { title: 'Cream the slide, grease the tuning slide', text: 'Cream the slide stockings and mist with water. Grease the tuning slide on the raw brass. F-attachment: oil the rotor too.', anim: { s: 'slideCream' } }
        ]
      },
      mouthpieceCare('trombone'),
      uhohBrass('trombone', [
        { title: 'The slide has a dent or feels rough', text: 'Stop playing and don\'t force it — a dent can lock the slide or scratch it more. Bring it to Mr. Graham.', anim: { s: 'stop', msg: "Dented or rough slide? Stop. Don't force it. Bring it to Mr. Graham." } },
        { title: 'The slide feels slow', text: 'Clean the inner slide, re-cream the stockings, and mist with water. Still slow? Tell Mr. Graham.', anim: { s: 'slideCream' } },
        { title: 'The bell lock nut is stuck', text: 'Don\'t use pliers. Bring the trombone to Mr. Graham.', anim: { s: 'tell', msg: 'Bell lock stuck? Tell Mr. Graham.' } },
        { title: 'The trigger is stuck', only: ['f'], text: 'Try rotor oil and one drop on the spindle. Still stuck? Don\'t force it — bring it to Mr. Graham.', anim: { s: 'spindleOil' } }
      ])
    ]
  };

  /* ---------- EUPHONIUM + TUBA (piston valves) ---------- */
  const uprightGuide = (t, name, valvesText, bathNote, variants) => {
    G.__t = t;
    return {
      variants,
      supplies: brassSupplies([{ id: 'oil', name: 'Valve oil' }, { id: 'casingbrush', name: 'Valve casing brush' }]),
      routines: [
        {
          id: 'daily', title: 'Every Day', icon: '☀️', when: 'After you play, before the case closes', time: '3 min', needs: ['cloth'],
          steps: [
            { title: 'Empty the water', text: `Press each water key and blow air through (no buzzing). Your ${name} may have more than one water key — check the main slide and the valve slides.`, anim: { s: 'waterKey', where: 'waterKey' } },
            { title: 'Mouthpiece out', text: 'Twist the mouthpiece gently out of the leadpipe and put it in its slot in the case.', anim: { s: 'mpOut', where: 'mouthpiece' } },
            { title: 'Wipe off fingerprints', text: 'Use a soft cloth on the valves, the leadpipe, and anywhere your hands touch.', anim: { s: 'wipe', t } },
            { title: 'Case it and latch it', text: `Mouthpiece in its slot, ${name} in its cutout. Close the lid and latch every latch.`, anim: { s: 'inCase', t } }
          ]
        },
        {
          id: 'weekly', title: 'Weekly', icon: '🛠️', when: 'Once a week (or whenever a valve feels slow)', time: '6 min', needs: ['oil', 'grease', 'cloth', 'mpbrush'],
          steps: [
            { title: 'Oil the valves — one at a time', text: `Unscrew the top cap of valve 1 and lift the valve halfway out. Put 2–3 drops of valve oil on the silver part with the holes. ${valvesText}`, anim: { s: 'valveOil', where: 'valves' }, warn: 'Do ONE valve at a time. Each valve is numbered and only works in its own casing.' },
            { title: 'Click it back in', text: 'Push the valve back down and turn it slowly until it clicks into its guide. Screw the cap on straight, then press the valve a few times.', anim: { s: 'valveClick', where: 'valves' } },
            { title: 'Grease the main tuning slide', text: 'Pull the main tuning slide. Wipe off the old grease and put a thin layer on the raw, dull brass only. Push it back in.', anim: { s: 'slideGrease', where: 'mainSlide' } },
            { title: 'Valve slides: press while you pull', text: 'Hold that valve down while you pull its slide, and while you push it back in. Grease only the raw brass.', anim: { s: 'slideGrease', press: true, where: 'valveSlides' } },
            ...(t === 'euphonium' ? [{ title: 'Compensating slides', only: ['comp'], text: 'Your compensating euphonium has an extra set of slides that the 4th valve uses. Press that valve AND the 4th valve together before you pull one of those slides.', anim: { s: 'slideGrease', press: true, where: 'comp' } }] : []),
            { title: 'Brush the mouthpiece', text: 'Lukewarm water and the mouthpiece brush, then rinse and dry.', anim: { s: 'mpBrush', where: 'mouthpiece' } }
          ]
        },
        {
          id: 'deep', title: 'Monthly Bath', icon: '🛁', when: 'Once a month (bring it home on a weekend)', time: '1 hour + drying', needs: ['tub', 'soap', 'towel', 'snake', 'casingbrush', 'oil', 'grease'],
          steps: [
            { title: 'Get the tub ready', text: `${bathNote} Old towel in the bottom, lukewarm water, a few drops of mild dish soap.`, anim: { s: 'tub', t: 'empty', label: 'Get the tub ready' }, warn: 'Hot water can damage the finish. Lukewarm only.' },
            { title: 'Take the valves out first', text: 'Take the valves out and lay them on a towel in order. The valves do NOT go in the tub — the felts on them should stay dry.', anim: { s: 'noSoak', t: 'valves', label: 'Valves stay OUT of the water' } },
            { title: 'Pull every slide', text: 'With the valves out, the slides come out easily. Take off the bottom valve caps too.', anim: { s: 'slideGrease', where: 'mainSlide' } },
            { title: 'Soak, then snake', text: 'Soak the body, slides, and caps for 10–15 minutes. Push the snake brush through the tubing and slides, and use the casing brush in each valve casing.', anim: { s: 'snake' } },
            { title: 'Wipe the valves by hand', text: 'Wipe each valve with a damp cloth. Keep the felts dry.', anim: { s: 'wipe', t, label: 'Damp cloth on the valves — keep felts dry' } },
            { title: 'Rinse, dry, put it back together', text: 'Rinse in clean lukewarm water and let it air dry. Grease each slide, oil each valve, and put every valve back in its own numbered casing until it clicks.', anim: { s: 'valveOil', where: 'valves' } }
          ]
        },
        mouthpieceCare(name),
        uhohBrass(name, [
          { title: 'A valve is slow or sticky', text: 'Unscrew it, check the number matches the casing, wipe it, oil it, and click it back in. Still sticky? Bring it to Mr. Graham.', anim: { s: 'valveClick', where: 'valves' } },
          { title: 'No air goes through', text: 'A valve probably isn\'t clicked in, or it\'s in the wrong casing. Check each valve number and turn it until it clicks.', anim: { s: 'valveClick', where: 'valves' } }
        ])
      ]
    };
  };
  G.euphonium = uprightGuide('euphonium', 'euphonium', 'Push it back in, then do the same for every valve, including the 4th valve if your euphonium has one.', 'A bathtub works best.',
    { label: 'My euphonium is', options: [{ id: 'noncomp', name: 'Non-compensating' }, { id: 'comp', name: 'Compensating' }], help: 'Not sure which one you have? Ask Mr. Graham.' });
  G.tuba = uprightGuide('tuba', 'tuba', 'Push it back in, then do the same for every valve.', 'Use a bathtub, and get an adult to help lift — tubas are heavy.', null);
  delete G.__t;
})();

/* ======================= WOODWINDS: FLUTE, OBOE, BASSOON, BASS CLARINET, ALTO SAX ======================= */
(function () {
  const G = window.CARE.guides;
  const clean = (o) => JSON.parse(JSON.stringify(o));
  const singleReedRoutine = () => clean(G.clarinet.routines.find(r => r.id === 'mouthpiece'));
  const monthly = (t, swabWord, extra = []) => ({
    id: 'deep', title: 'Monthly Deep Clean', icon: '🧽', when: 'Once a month', time: '15 min', needs: ['brush', 'padpaper', 'cloth'],
    steps: [
      { title: 'No bath!', text: 'Woodwinds never go in water. Water ruins the pads. A deep clean is a careful clean, not a soak.', anim: { s: 'noSoak', t } },
      { title: 'Dust under the keys', text: 'Use a small, soft, clean brush to sweep dust out from under the keys and around the tone holes.', anim: { s: 'dustBrush', where: 'keys' } },
      { title: 'Fix sticky pads', text: 'If a pad sticks, slide a piece of pad cleaning paper under it, gently close the key, and slide the paper out. Try it 2–3 times. Never pull a key open.', anim: { s: 'padPaper', where: 'keys' } },
      ...extra,
      { title: 'Look it over', text: 'Check for loose screws, bent keys or rods, torn pads, and corks or felts coming off. Find something? Tell Mr. Graham.', anim: { s: 'inspect', t } },
      { title: `Wash the ${swabWord}`, text: `Hand wash your ${swabWord} with a little soap, rinse, and let it dry completely before you use it again.`, anim: { s: 'towelDry', t: 'clarinet', label: `Wash the ${swabWord} and let it dry`, sub: 'A dirty swab just spreads the gunk around' } }
    ]
  });
  const uhohWW = (more) => ({
    id: 'uhoh', title: 'Uh-Oh!', icon: '⚠️', when: 'Something is stuck, broken, or wrong', mode: 'list', needs: [],
    steps: [
      ...more,
      { title: 'A key is bent or a spring popped', text: 'Don\'t bend it back yourself. Keys and rods break easily.', anim: { s: 'stop', msg: "Bent key or popped spring? Don't fix it yourself. Bring it to Mr. Graham." } },
      { title: 'A pad is torn or falling out', text: 'Stop playing it and tell Mr. Graham. Don\'t glue it.', anim: { s: 'tell', msg: 'Torn or loose pad? Tell Mr. Graham.' } },
      { title: 'It got dropped', text: 'Tell Mr. Graham the same day, even if it looks fine. A small bend can make notes stop working.', anim: { s: 'tell', msg: 'Dropped? Tell Mr. Graham right away!' } }
    ]
  });

  /* ---------- FLUTE ---------- */
  G.flute = {
    supplies: [
      { id: 'rod', name: 'Cleaning rod' },
      { id: 'swabcloth', name: 'Cleaning cloth', note: 'thin cotton or silk' },
      { id: 'cloth', name: 'Polishing cloth', note: 'untreated microfiber — no silver polish' },
      { id: 'brush', name: 'Small soft brush' },
      { id: 'padpaper', name: 'Pad cleaning paper' }
    ],
    routines: [
      {
        id: 'daily', title: 'Every Day', icon: '☀️', when: 'After you play, before the case closes', time: '3 min', needs: ['rod', 'swabcloth', 'cloth'],
        steps: [
          { title: 'Take it apart gently', text: 'Hold the headjoint and the top end of the body (where there are no keys) and twist the headjoint off. Then hold the body\'s bottom end and the end of the footjoint and twist the footjoint off.', anim: { s: 'fluteApart', where: 'joints' }, warn: 'Never squeeze the keys or rods while you twist. That\'s how flutes get bent.' },
          { title: 'Clean the inside with the rod', text: 'Put a corner of the cleaning cloth through the slot in the rod and wrap the rest over the tip so no metal shows. Push it through the body and footjoint with a gentle twist. Do the headjoint from the open end only.', anim: { s: 'fluteRod', where: 'body' } },
          { title: 'Wipe off fingerprints', text: 'Wipe the body, keys, and lip plate with the polishing cloth. No silver polish, no sprays.', anim: { s: 'wipe', t: 'flute' } },
          { title: 'Case it and latch it', text: 'Each piece goes in its own slot. Close the lid and latch every latch.', anim: { s: 'inCase', t: 'flute' } }
        ]
      },
      {
        id: 'weekly', title: 'Weekly', icon: '🛠️', when: 'Once a week', time: '5 min', needs: ['cloth', 'brush'],
        steps: [
          { title: 'Clean the lip plate', text: 'Wipe the lip plate and around the hole with a damp cloth, then dry it right away.', anim: { s: 'wipe', t: 'flute', label: 'Damp cloth on the lip plate, then dry it' } },
          { title: 'Dust under the keys', text: 'Use a small, soft, clean brush to sweep dust from under the keys and rods.', anim: { s: 'dustBrush', where: 'keys' } },
          { title: 'Check the headjoint cork', text: 'Put the cleaning rod (without the cloth) into the headjoint. The line on the rod should be in the middle of the lip-plate hole. If it\'s off, tell Mr. Graham — don\'t twist the crown to fix it.', anim: { s: 'fluteCrown', where: 'crown' } }
        ]
      },
      monthly('flute', 'cleaning cloth'),
      {
        id: 'mouthpiece', title: 'Headjoint Care', icon: '🎶', when: 'Every time you play', time: 'All the time', needs: ['cloth'],
        steps: [
          { title: 'Never twist the crown', text: 'The crown on the end of the headjoint holds a cork inside. Twisting it moves the cork and makes the flute out of tune.', anim: { s: 'fluteCrown', where: 'crown' } },
          { title: 'Hold the tube, not the lip plate', text: 'Pick up the headjoint by the tube. The lip plate can bend or come loose.', anim: { s: 'fluteApart', where: 'headjoint' } },
          { title: 'Set it down keys UP', text: 'If you have to set your flute down, lay it on a flat surface with the keys facing up — never on the keys, never on a chair or music stand.', anim: { s: 'tell', msg: 'Set the flute down keys UP — never on the keys.' } }
        ]
      },
      uhohWW([
        { title: 'A joint is hard to twist', text: 'Wipe both ends of the joint with a clean, dry cloth. Never use grease or oil on a flute joint. Still tight? Tell Mr. Graham.', anim: { s: 'stop', msg: 'Never grease a flute joint. Wipe it clean. Still tight? Tell Mr. Graham.' } },
        { title: 'The cloth is stuck inside', text: 'Stop pushing. Pull the rod back out the way it came in. Still stuck? Bring it to Mr. Graham.', anim: { s: 'stop', msg: 'Cloth stuck? Stop pushing. Bring it to Mr. Graham.' } },
        { title: 'The crown is loose', text: 'Don\'t try to tighten it to a certain spot. Bring it to Mr. Graham.', anim: { s: 'tell', msg: 'Loose crown? Tell Mr. Graham.' } }
      ])
    ]
  };

  /* ---------- OBOE ---------- */
  G.oboe = {
    supplies: [
      { id: 'swab', name: 'Oboe swab', note: 'thin pull-through' },
      { id: 'corkgrease', name: 'Cork grease' },
      { id: 'reedcase', name: 'Reed case', note: 'holds 3 reeds' },
      { id: 'cup', name: 'Small cup for water' },
      { id: 'cloth', name: 'Soft cloth' },
      { id: 'brush', name: 'Small soft brush' },
      { id: 'padpaper', name: 'Pad cleaning paper' }
    ],
    routines: [
      {
        id: 'daily', title: 'Every Day', icon: '☀️', when: 'After you play, before the case closes', time: '4 min', needs: ['swab', 'reedcase', 'cloth'],
        steps: [
          { title: 'Reed out and into its case', text: 'Twist the reed out by its cork. Rinse it with clean water, gently blow the water out from the cork end, and put it in your reed case.', anim: { s: 'reedCase', where: 'reed' } },
          { title: 'Take it apart gently', text: 'Use small twists. The oboe has bridge keys between the joints — press the keys that lift them before you twist, both taking it apart and putting it together.', anim: { s: 'bridgeKey', where: 'joints' }, warn: 'If a bridge key is down when you twist, it can bend or break off.' },
          { title: 'Swab each joint', text: 'Drop the weight into the SMALL end of each joint and pull the swab out the BIG end. Go slowly.', anim: { s: 'swab', where: 'body', label: 'Small end in, big end out — go slowly' }, warn: 'The top of the oboe is very narrow. Never pull a swab toward the small end — it can get stuck.' },
          { title: 'Wipe off fingerprints', text: 'Wipe the keys and body with a soft cloth.', anim: { s: 'wipe', t: 'oboe' } },
          { title: 'Case it and latch it', text: 'Each joint goes in its own slot and the reed case in its spot. Latch every latch.', anim: { s: 'inCase', t: 'oboe' } }
        ]
      },
      {
        id: 'weekly', title: 'Weekly', icon: '🛠️', when: 'Once a week', time: '5 min', needs: ['corkgrease', 'brush'],
        steps: [
          { title: 'Check the corks', text: 'If a joint is hard to twist together, rub a tiny bit of cork grease on that cork. Wipe your hands before you touch the keys.', anim: { s: 'corkGrease', where: 'joints' } },
          { title: 'Dust under the keys', text: 'Use a small, soft, clean brush to sweep dust from under the keys.', anim: { s: 'dustBrush', where: 'keys' } },
          { title: 'Check your reeds', text: 'Look at every reed in your case. Toss any with a chipped tip or a crack.', anim: { s: 'reedCheck', kind: 'oboe', where: 'reed' } }
        ]
      },
      monthly('oboe', 'swab'),
      {
        id: 'mouthpiece', title: 'Reed Care', icon: '🎵', when: 'Every time you play', time: 'All the time', needs: ['reedcase', 'cup'],
        steps: [
          { title: 'Soak the tip first', text: 'Put just the tip of the reed in a small cup of clean water for 1–2 minutes before you play.', anim: { s: 'reedSoak', kind: 'oboe', where: 'reed' } },
          { title: 'Hold it by the cork', text: 'Hold the reed by the cork and thread, never the tip. The tip is paper thin and cracks easily.', anim: { s: 'reedSoak', kind: 'oboe' } },
          { title: 'Always in the reed case', text: 'When you\'re done, rinse it, blow it out, and put it in the reed case. Never leave it on the oboe or loose in the case.', anim: { s: 'reedCase' } },
          { title: 'Rotate your reeds', text: 'Keep 2–3 good reeds and take turns playing them so each one lasts longer.', anim: { s: 'reedRotate', kind: 'oboe' } }
        ]
      },
      uhohWW([
        { title: 'The swab is stuck', text: 'Stop pulling. Pulling harder jams it tighter. Bring it to Mr. Graham.', anim: { s: 'stop', msg: 'Swab stuck? Stop pulling. Bring it to Mr. Graham.' } },
        { title: 'You see a crack', text: 'Stop playing it and tell Mr. Graham right away. Wood oboes can crack when they get cold fast — warm the top joint in your hands before you play in a cold room.', anim: { s: 'tell', msg: 'Crack? Stop playing and tell Mr. Graham today.' } },
        { title: 'Your reed cracked or chipped', text: 'Toss it and use another one. Playing on a broken reed teaches bad habits.', anim: { s: 'reedCheck', kind: 'oboe' } }
      ])
    ]
  };

  /* ---------- BASSOON ---------- */
  G.bassoon = {
    supplies: [
      { id: 'swab', name: 'Bassoon swabs', note: 'wing + boot' },
      { id: 'bocalbrush', name: 'Bocal brush' },
      { id: 'corkgrease', name: 'Cork grease' },
      { id: 'reedcase', name: 'Reed case' },
      { id: 'cup', name: 'Small cup for water' },
      { id: 'cloth', name: 'Soft cloth' },
      { id: 'brush', name: 'Small soft brush' },
      { id: 'padpaper', name: 'Pad cleaning paper' }
    ],
    routines: [
      {
        id: 'daily', title: 'Every Day', icon: '☀️', when: 'After you play, before the case closes', time: '6 min', needs: ['swab', 'reedcase', 'cloth'],
        steps: [
          { title: 'Reed off and into its case', text: 'Take the reed off the bocal, rinse it, blow the water out, and put it in your reed case.', anim: { s: 'reedCase', kind: 'bassoon', where: 'reed' } },
          { title: 'Bocal out — carefully', text: 'Press the whisper key lock so the pad lifts away from the bocal. Hold the bocal near its cork and twist it gently out. Do the same thing when you put it in, and line the little hole up under the pad.', anim: { s: 'bocalCare', where: 'bocal' }, warn: 'Never hold or bend the thin end of the bocal. A bent bocal has to be replaced.' },
          { title: 'Take it apart', text: 'Take off the bell, then the long joint, then the wing joint. Small twists, and hold the wood, not the keys. Watch the key bridges between the wing and long joints.', anim: { s: 'bridgeKey', where: 'joints' } },
          { title: 'Swab the boot joint', text: 'Drop the weight down the SMALL bore of the boot, turn the boot over, and pull the swab out the BIG bore.', anim: { s: 'bootSwab', where: 'boot' } },
          { title: 'Swab the wing joint', text: 'Drop the weight into the small end of the wing joint and pull the swab out the big end.', anim: { s: 'swab', c: 'wood', where: 'wing', label: 'Small end in, big end out — go slowly' } },
          { title: 'Wipe and case it', text: 'Wipe off fingerprints. Each piece goes in its own slot, bocal in its spot, and latch every latch.', anim: { s: 'inCase', t: 'bassoon' } }
        ]
      },
      {
        id: 'weekly', title: 'Weekly', icon: '🛠️', when: 'Once a week', time: '6 min', needs: ['bocalbrush', 'corkgrease', 'brush'],
        steps: [
          { title: 'Clean the bocal', text: 'Run lukewarm water through the bocal and push the bocal brush through gently from the big end. Shake out the water and let it dry.', anim: { s: 'snake', label: 'Bocal brush + lukewarm water', sub: 'From the big end, gently — never bend the bocal' } },
          { title: 'Check the corks', text: 'If a joint is hard to put together, rub a tiny bit of cork grease on that cork (or the thread wrap, if that\'s what your bassoon has). Wipe your hands after.', anim: { s: 'corkGrease', c: 'wood', where: 'joints' } },
          { title: 'Dust under the keys', text: 'Use a small, soft, clean brush to sweep dust from under the keys.', anim: { s: 'dustBrush', where: 'keys' } }
        ]
      },
      monthly('bassoon', 'swabs'),
      {
        id: 'mouthpiece', title: 'Reed Care', icon: '🎵', when: 'Every time you play', time: 'All the time', needs: ['reedcase', 'cup'],
        steps: [
          { title: 'Soak the whole reed', text: 'Put the whole reed in a small cup of clean water for 2–3 minutes before you play.', anim: { s: 'reedSoak', kind: 'bassoon', where: 'reed' } },
          { title: 'Hold it by the tube', text: 'Hold the reed by the wires and thread wrap, never the tip.', anim: { s: 'reedSoak', kind: 'bassoon' } },
          { title: 'Always in the reed case', text: 'Rinse it, blow it out, and put it in the reed case when you\'re done.', anim: { s: 'reedCase', kind: 'bassoon' } },
          { title: 'Rotate your reeds', text: 'Keep 2–3 good reeds and take turns playing them.', anim: { s: 'reedRotate', kind: 'bassoon' } }
        ]
      },
      uhohWW([
        { title: 'The bocal is bent or dented', text: 'Stop using it and tell Mr. Graham. Don\'t try to straighten it.', anim: { s: 'stop', msg: "Bent bocal? Don't straighten it. Bring it to Mr. Graham." } },
        { title: 'The swab is stuck', text: 'Stop pulling. Bring it to Mr. Graham.', anim: { s: 'stop', msg: 'Swab stuck? Stop pulling. Bring it to Mr. Graham.' } },
        { title: 'The whisper key pad is torn', text: 'Tell Mr. Graham — the bocal won\'t seal without it.', anim: { s: 'tell', msg: 'Torn whisper key pad? Tell Mr. Graham.' } },
        { title: 'Your reed cracked or chipped', text: 'Toss it and use another one.', anim: { s: 'reedCheck', kind: 'bassoon' } }
      ])
    ]
  };

  /* ---------- BASS CLARINET ---------- */
  const bcReed = singleReedRoutine();
  bcReed.steps.forEach(s => { if (s.anim) s.anim.where = s.anim.where ? 'mouthpiece' : s.anim.where; });
  G['bass-clarinet'] = {
    supplies: [
      { id: 'swab', name: 'Bass clarinet swab', note: 'long, with a weight' },
      { id: 'neckswab', name: 'Small neck swab' },
      { id: 'corkgrease', name: 'Cork grease' },
      { id: 'reedguard', name: 'Reed guard', note: 'holds 4 reeds' },
      { id: 'reeds', name: 'Bass clarinet reeds', note: '6th grade: 2–2.5 • 7th & 8th: 2.5–3' },
      { id: 'cap', name: 'Mouthpiece cap' },
      { id: 'cloth', name: 'Soft cloth' },
      { id: 'mpbrush', name: 'Mouthpiece brush' },
      { id: 'brush', name: 'Small soft brush' },
      { id: 'padpaper', name: 'Pad cleaning paper' }
    ],
    routines: [
      {
        id: 'daily', title: 'Every Day', icon: '☀️', when: 'After you play, before the case closes', time: '5 min', needs: ['swab', 'neckswab', 'reedguard', 'cap'],
        steps: [
          { title: 'Ligature off, reed off', text: 'Loosen the ligature and slide it off. Take the reed off and slide it into your reed guard.', anim: { s: 'reedGuard', where: 'mouthpiece' } },
          { title: 'Mouthpiece off the neck', text: 'Twist and pull the mouthpiece off the neck. Hold the neck by the tube, not the keys. Ligature and cap back on the mouthpiece for the case.', anim: { s: 'mpOffWW', c: 'gold', where: 'mouthpiece' } },
          { title: 'Neck off, peg up', text: 'Loosen the neck screw and twist the neck off gently. Pull the floor peg all the way up and tighten its screw.', anim: { s: 'bcPeg', where: 'peg' }, warn: 'If your bass clarinet comes apart in the middle, it has a bridge key — press the keys that lift it before you twist.' },
          { title: 'Swab the body', text: 'Drop the weight into the top of the body and pull the swab slowly out through the bell. If it catches in the curve, stop and pull it back out the top.', anim: { s: 'swab', where: 'body', label: 'Top in, out through the bell — slowly' } },
          { title: 'Swab the neck', text: 'Pull the small neck swab through the neck, from the mouthpiece end out the big end.', anim: { s: 'swab', where: 'neck', label: 'Neck: small end in, big end out' } },
          { title: 'Wipe and case it', text: 'Wipe off fingerprints. Body, neck, and mouthpiece each go in their own spot. Latch every latch.', anim: { s: 'inCase', t: 'bass-clarinet' } }
        ]
      },
      {
        id: 'weekly', title: 'Weekly', icon: '🛠️', when: 'Once a week', time: '5 min', needs: ['corkgrease', 'mpbrush', 'reedguard'],
        steps: [
          { title: 'Check the corks', text: 'If the mouthpiece or a joint is hard to twist on, rub a tiny bit of cork grease on that cork. Wipe your hands after.', anim: { s: 'corkGrease', where: 'joints' } },
          { title: 'Wash the mouthpiece', text: 'Reed and ligature off. Lukewarm water and a mouthpiece brush, then let it air dry.', anim: { s: 'mpBrush', t: 'clarinet', where: 'mouthpiece', label: 'LUKEWARM water — hot water can warp it' } },
          { title: 'Rotate your reeds', text: 'Number your 4 reeds and take turns playing them.', anim: { s: 'reedRotate' } }
        ]
      },
      monthly('bass-clarinet', 'swabs'),
      bcReed,
      uhohWW([
        { title: 'The swab is stuck', text: 'Stop pulling. Pulling harder jams it tighter. Bring it to Mr. Graham.', anim: { s: 'stop', msg: 'Swab stuck? Stop pulling. Bring it to Mr. Graham.' } },
        { title: 'The neck won\'t go on', text: 'Make sure the neck screw is loose. Never force it. Still stuck? Tell Mr. Graham.', anim: { s: 'stop', msg: "Neck won't go on? Loosen the screw. Never force it." } },
        { title: 'The floor peg slips', text: 'Tighten the peg screw. If it still slips, tell Mr. Graham.', anim: { s: 'bcPeg', where: 'peg' } }
      ])
    ]
  };

  /* ---------- ALTO SAX ---------- */
  const saxReed = singleReedRoutine();
  saxReed.steps.forEach(s => { if (s.anim && s.anim.where) s.anim.where = 'mouthpiece'; });
  G['alto-sax'] = {
    supplies: [
      { id: 'swab', name: 'Sax body swab' },
      { id: 'neckswab', name: 'Neck swab' },
      { id: 'corkgrease', name: 'Cork grease', note: 'for the neck cork' },
      { id: 'reedguard', name: 'Reed guard', note: 'holds 4 reeds' },
      { id: 'reeds', name: 'Alto sax reeds', note: '6th grade: 2–2.5 • 7th & 8th: 2.5–3' },
      { id: 'cap', name: 'Mouthpiece cap' },
      { id: 'endplug', name: 'End plug' },
      { id: 'cloth', name: 'Soft cloth' },
      { id: 'mpbrush', name: 'Mouthpiece brush' },
      { id: 'brush', name: 'Small soft brush' },
      { id: 'padpaper', name: 'Pad cleaning paper' }
    ],
    routines: [
      {
        id: 'daily', title: 'Every Day', icon: '☀️', when: 'After you play, before the case closes', time: '5 min', needs: ['swab', 'neckswab', 'reedguard', 'cap', 'endplug'],
        steps: [
          { title: 'Ligature off, reed off', text: 'Loosen the ligature and slide it off. Take the reed off and slide it into your reed guard.', anim: { s: 'reedGuard', where: 'mouthpiece' } },
          { title: 'Mouthpiece off', text: 'Twist and pull the mouthpiece off the neck cork. Ligature and cap back on the mouthpiece for the case.', anim: { s: 'mpOffWW', c: 'gold', where: 'mouthpiece' } },
          { title: 'Neck off', text: 'Loosen the neck screw. Hold the neck by the tube — never the octave key — and twist it gently up and off.', anim: { s: 'saxNeck', where: 'neck' }, warn: 'The octave key on the neck bends easily. A bent octave key makes the high notes stop working.' },
          { title: 'Swab the body', text: 'Drop the weight into the bell, turn the sax over, and pull the swab out the top. Then pull the small neck swab through the neck, big end in and small end out.', anim: { s: 'saxSwab', where: 'body' } },
          { title: 'End plug in', text: 'Put the end plug into the top of the body. It protects the octave key pin.', anim: { s: 'endPlug', where: 'octave' } },
          { title: 'Wipe and case it', text: 'Wipe off fingerprints. Body, neck, and mouthpiece in their own spots. Screw the neck screw back into the body so it doesn\'t get lost. Latch every latch.', anim: { s: 'inCase', t: 'alto-sax' } }
        ]
      },
      {
        id: 'weekly', title: 'Weekly', icon: '🛠️', when: 'Once a week', time: '5 min', needs: ['corkgrease', 'mpbrush', 'reedguard'],
        steps: [
          { title: 'Grease the neck cork', text: 'If the mouthpiece is hard to twist on, rub a tiny bit of cork grease on the neck cork. Wipe your hands after.', anim: { s: 'corkGrease', c: 'gold', where: 'neck' } },
          { title: 'Wash the mouthpiece', text: 'Reed and ligature off. Lukewarm water and a mouthpiece brush, then let it air dry.', anim: { s: 'mpBrush', t: 'clarinet', where: 'mouthpiece', label: 'LUKEWARM water — hot water can warp it' } },
          { title: 'Rotate your reeds', text: 'Number your 4 reeds and take turns playing them.', anim: { s: 'reedRotate' } },
          { title: 'Check your neck strap', text: 'Make sure the hook closes and the strap isn\'t frayed. A broken strap means a dropped sax.', anim: { s: 'inspect', t: 'alto-sax', label: 'Check the neck strap hook', sub: 'Frayed or broken? Tell Mr. Graham before you play' } }
        ]
      },
      monthly('alto-sax', 'swabs'),
      saxReed,
      uhohWW([
        { title: 'The neck won\'t go on', text: 'Make sure the neck screw is loose. Never force it. Still stuck? Tell Mr. Graham.', anim: { s: 'stop', msg: "Neck won't go on? Loosen the screw. Never force it." } },
        { title: 'The octave key is bent', text: 'Don\'t bend it back. Bring the sax to Mr. Graham.', anim: { s: 'stop', msg: "Bent octave key? Don't bend it back. Bring it to Mr. Graham." } },
        { title: 'The G# key sticks', text: 'It\'s the stickiest pad on the sax. Try pad cleaning paper. Still sticking? Tell Mr. Graham.', anim: { s: 'padPaper' } },
        { title: 'The swab is stuck', text: 'Stop pulling. Bring it to Mr. Graham.', anim: { s: 'stop', msg: 'Swab stuck? Stop pulling. Bring it to Mr. Graham.' } }
      ])
    ]
  };
})();
