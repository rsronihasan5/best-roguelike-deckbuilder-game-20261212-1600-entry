/* Screenshot scenes (?shot=cover|map|shop|boss): real game states built through
   the same engine a player uses, frozen mid-decision for the dossier. */
(function () {
  'use strict';
  function richRun() {
    var run = CW.newRun('cinderward-cover', 2);
    run.act = 2;
    run.floor = 23;
    run.hp = 58; run.maxHp = 87; run.gold = 214;
    run.relics = ['brass-lantern', 'ember-heart', 'echo-bell', 'thorn-crown', 'storm-core'];
    run.potions = ['fire-flask', 'healing-draught', 'energy-tonic'];
    ['strike', 'strike', 'strike', 'defend', 'defend', 'defend', 'ember-lash', 'kindle',
     'twin-flames', 'sweeping-arc', 'venom-dart', 'brace', 'second-wind', 'flurry',
     'shatterpoint', 'mirror-guard', 'ember-form', 'lantern-nova', 'adrenaline', 'expose'
    ].forEach(function (id, i) { run.deck.push(CW.cardInst(id, i % 5 === 0)); });
    run.map = CW.generateMap(run.rng, 2);
    return run;
  }
  function coverScene() {
    var run = richRun();
    CW.run = run;
    run.screen = 'combat';
    CW.startCombat(run, 'combat');
    var c = run.combat;
    /* Three foes mid-fight, statuses ticking, intents telegraphed. */
    c.enemies = ['rust-knight', 'candle-wisp', 'drowned-acolyte'].map(function (id) {
      var def = CW.ENEMIES[id];
      return { def: def, hp: Math.round(def.hp * 0.68), maxHp: def.hp, block: id === 'rust-knight' ? 8 : 0,
               status: CW.freshStatuses(), intent: null, history: [] };
    });
    c.enemies[0].status.vulnerable = 2;
    c.enemies[0].status.poison = 5;
    c.enemies[1].status.strength = 2;
    c.enemies[2].status.weak = 1;
    c.enemies.forEach(function (e) { CW.chooseIntent(run.rng, e); });
    c.enemies[0].intent = CW.ENEMIES['rust-knight'].moves[2];
    c.enemies[1].intent = CW.ENEMIES['candle-wisp'].moves[0];
    c.enemies[2].intent = CW.ENEMIES['drowned-acolyte'].moves[0];
    c.hero.block = 11;
    c.hero.status.strength = 2;
    c.hero.status.thorns = 3;
    c.powers = [CW.cardInst('ember-form'), CW.cardInst('lantern-aura', true)];
    c.turn = 4; c.firstCardFree = false;
    c.energy = 3; c.maxEnergy = 4;
    c.hand = ['lantern-nova', 'twin-flames', 'mirror-guard', 'shatterpoint', 'second-wind']
      .map(function (id, i) { return CW.cardInst(id, i === 3); });
    c.drawPile = run.deck.slice(0, 12);
    c.discardPile = run.deck.slice(12, 17);
    c.exhaustPile = [CW.cardInst('kindle')];
    run.log = ['⚔️ Rust Knight + Candle Wisp + Drowned Acolyte block the way!',
               '🃏 Ember Lash → Rust Knight (Vulnerable 2)',
               '☠️ Poison ticks: Rust Knight -5',
               '🛡️ Mirror Guard: +6 Block, +3 Thorns'];
    CW.render();
  }
  function mapScene() {
    var run = richRun();
    CW.run = run;
    run.screen = 'map';
    var floors = run.map.floors;
    run.currentNode = floors[6][0].id;
    for (var f = 0; f <= 6; f++) run.visited[floors[f][0].id] = true;
    CW.render();
  }
  function shopScene() {
    var run = richRun();
    CW.run = run;
    run.screen = 'shop';
    run.shopStock = CW.stockShop(run);
    CW.render();
  }
  function bossScene() {
    var run = richRun();
    run.act = 3;
    run.floor = 44;
    run.hp = 41;
    CW.run = run;
    run.screen = 'combat';
    CW.startCombat(run, 'boss');
    var c = run.combat;
    var boss = c.enemies[0];
    boss.hp = 96; boss.maxHp = 220; boss.block = 14;
    boss.status.strength = 4;
    boss.status.poison = 8;
    boss.intent = CW.BOSSES[3].moves[4];
    c.hero.block = 16;
    c.hero.status.strength = 3;
    c.hero.status.dexterity = 2;
    c.hero.status.regen = 3;
    c.powers = [CW.cardInst('eternal-flame'), CW.cardInst('second-heart'), CW.cardInst('storm-engine')];
    c.turn = 7; c.firstCardFree = false;
    c.energy = 4; c.maxEnergy = 4;
    c.hand = ['guillotine', 'impervious', 'flurry', 'expose', 'adrenaline']
      .map(function (id, i) { return CW.cardInst(id, i === 0); });
    c.drawPile = run.deck.slice(0, 9);
    c.discardPile = run.deck.slice(9, 18);
    run.log = ['👑 The Last Lantern gathers its final flame…',
               '🃏 Guillotine Bell+ → The Last Lantern',
               '⚠️ Final Flicker telegraphed: 28 damage!'];
    CW.render();
  }
  function setupShotScene() {
    var match = /[?&]shot=([a-z]+)/.exec(window.location.search);
    if (!match) return false;
    CW.wireFx();
    CW.bindKeyboard();
    if (match[1] === 'cover') coverScene();
    else if (match[1] === 'map') mapScene();
    else if (match[1] === 'shop') shopScene();
    else if (match[1] === 'boss') bossScene();
    else return false;
    return true;
  }
  CW.setupShotScene = setupShotScene;
})();
