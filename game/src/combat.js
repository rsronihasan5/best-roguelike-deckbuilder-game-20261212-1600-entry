/* Combat engine: turns, energy, draw/discard/exhaust piles, card resolution,
   enemy phases, victory and defeat. Rendering subscribes via CW.onCombatEvent. */
(function () {
  'use strict';
  function makeEnemy(run, id, hpScale) {
    var def = CW.ENEMIES[id] || CW.BOSSES[run.act];
    var hp = Math.round(def.hp * hpScale * (0.92 + run.rng.next() * 0.16));
    var e = { def: def, hp: hp, maxHp: hp, block: 0, status: CW.freshStatuses(), intent: null, history: [] };
    if (def.thorns) e.status.thorns = def.thorns;
    return e;
  }
  function startCombat(run, kind) {
    var scale = 1 + run.ascension * 0.08 + (run.act - 1) * 0.12;
    var ids;
    if (kind === 'boss') ids = [CW.BOSSES[run.act].id];
    else if (kind === 'elite') ids = [CW.ELITES[run.act - 1]];
    else ids = run.rng.pick(CW.ENCOUNTERS[run.act]);
    var hero = { hp: run.hp, maxHp: run.maxHp, block: 0, status: CW.freshStatuses() };
    var combat = {
      kind: kind, hero: hero, turn: 0, energy: 0, maxEnergy: 3,
      drawPile: run.rng.shuffle(run.deck.map(function (c) { return { uid: c.uid, id: c.id, up: c.up }; })),
      hand: [], discardPile: [], exhaustPile: [], powers: [],
      enemies: ids.map(function (id) { return makeEnemy(run, id, scale * (kind === 'elite' ? 1.35 : 1)); }),
      firstCardFree: run.relics.indexOf('echo-bell') >= 0, attacksThisTurn: 0, over: false
    };
    if (run.relics.indexOf('brass-lantern') >= 0) hero.block += 6;
    if (run.relics.indexOf('iron-buckle') >= 0) hero.status.dexterity += 1;
    if (run.relics.indexOf('whetstone') >= 0) hero.status.strength += 1;
    if (run.relics.indexOf('thorn-crown') >= 0) hero.status.thorns += 3;
    if (run.relics.indexOf('crown-of-ashes') >= 0) { hero.status.strength += 2; hero.status.dexterity += 2; }
    if (run.relics.indexOf('storm-core') >= 0) combat.maxEnergy += 1;
    run.combat = combat;
    combat.enemies.forEach(function (e) { CW.chooseIntent(run.rng, e); });
    CW.log(run, '⚔️ ' + combat.enemies.map(function (e) { return e.def.name; }).join(' + ') + ' blocks the way!');
    beginPlayerTurn(run);
    return combat;
  }
  function drawCards(run, n) {
    var c = run.combat, drawn = 0;
    while (n-- > 0) {
      if (!c.drawPile.length) {
        if (!c.discardPile.length) break;
        c.drawPile = run.rng.shuffle(c.discardPile);
        c.discardPile = [];
        CW.log(run, '🔀 Discard pile reshuffled into the deck.');
      }
      if (c.hand.length >= 10) { c.discardPile.push(c.drawPile.pop()); continue; }
      c.hand.push(c.drawPile.pop());
      drawn++;
    }
    return drawn;
  }
  function beginPlayerTurn(run) {
    var c = run.combat;
    c.turn++;
    run.stats.turnsTaken++;
    c.attacksThisTurn = 0;
    if (!hasPower(c, 'iron-will') || c.turn === 1) c.hero.block = c.turn === 1 ? c.hero.block : 0;
    c.energy = c.maxEnergy + powerSum(c, 'energyPerTurn');
    if (c.hero.status.poison > 0) hurtHero(run, c.hero.status.poison, 'Poison');
    if (c.hero.status.regen > 0) { run.hp = CW.clamp(run.hp + c.hero.status.regen, 0, run.maxHp); c.hero.hp = run.hp; }
    var auraBlock = powerSum(c, 'auraBlock');
    if (auraBlock) c.hero.block += auraBlock;
    var auraDmg = powerSum(c, 'auraDmg');
    if (auraDmg) c.enemies.forEach(function (e) { if (e.hp > 0) damageEnemy(run, e, auraDmg, true); });
    var draw = 5 + powerSum(c, 'drawPerTurn');
    if (c.turn === 1 && run.relics.indexOf('swift-boots') >= 0) draw += 1;
    if (run.relics.indexOf('hourglass') >= 0) draw += 1;
    drawCards(run, draw);
    CW.emit('banner', 'YOUR TURN ' + c.turn);
    checkCombatEnd(run);
  }
  function hasPower(c, id) { return c.powers.some(function (p) { return p.id === id; }); }
  function powerSum(c, field) {
    var total = 0;
    c.powers.forEach(function (p) { var s = CW.cardStats(p); if (s[field]) total += s[field]; });
    return total;
  }
  function cardCost(run, inst) {
    var c = run.combat;
    if (c && c.firstCardFree) return 0;
    return CW.cardStats(inst).cost;
  }
  function needsTarget(inst) {
    var s = CW.cardStats(inst);
    return !s.aoe && (s.dmg || s.vuln || s.weak || s.poison) && s.type !== 'power';
  }
  function canPlay(run, inst) {
    var c = run.combat, s = CW.cardStats(inst);
    if (!c || c.over || s.type === 'curse') return false;
    return cardCost(run, inst) <= c.energy;
  }
  function damageEnemy(run, enemy, dmg, piercing) {
    var c = run.combat;
    var lost = piercing ? (enemy.hp -= dmg, dmg) : CW.applyDamage(enemy, dmg);
    run.stats.damageDealt += Math.max(0, lost);
    CW.emit('damage', { target: enemy, amount: dmg, lost: lost });
    if (enemy.hp <= 0 && !enemy.counted) {
      enemy.counted = true;
      CW.log(run, '💀 ' + enemy.def.name + ' is extinguished.');
      CW.emit('death', { target: enemy });
    }
    return lost;
  }
  function hurtHero(run, dmg, source) {
    var c = run.combat;
    var lost = CW.applyDamage(c.hero, dmg);
    run.hp = c.hero.hp;
    run.stats.damageTaken += Math.max(0, lost);
    CW.emit('heroDamage', { amount: dmg, lost: lost, source: source });
    if (run.hp <= 0) {
      if (run.relics.indexOf('phoenix-feather') >= 0 && !run.phoenixUsed) {
        run.phoenixUsed = true;
        run.hp = c.hero.hp = Math.round(run.maxHp * 0.3);
        CW.log(run, '🪶 The Phoenix Feather flares — you rise again!');
        CW.emit('banner', 'REBORN!');
      } else {
        c.over = true;
        run.screen = 'defeat';
        CW.emit('defeat', {});
      }
    }
    return lost;
  }
  function playCard(run, inst, target) {
    var c = run.combat;
    if (!canPlay(run, inst)) return false;
    var s = CW.cardStats(inst);
    var idx = c.hand.indexOf(inst);
    if (idx < 0) return false;
    c.energy -= cardCost(run, inst);
    c.firstCardFree = false;
    c.hand.splice(idx, 1);
    run.stats.cardsPlayed++;
    CW.log(run, '🃏 ' + s.name + (inst.up ? '+' : '') + (target ? ' → ' + target.def.name : ''));
    CW.emit('playCard', { card: inst });
    var targets = s.aoe ? c.enemies.filter(function (e) { return e.hp > 0; }) : (target ? [target] : []);
    if (s.type === 'attack') {
      c.attacksThisTurn++;
      var echo = hasPower(c, 'echo-chamber') && c.attacksThisTurn === 1;
      var rounds = echo ? 2 : 1;
      for (var r = 0; r < rounds; r++) {
        targets.forEach(function (e) {
          if (e.hp <= 0) return;
          var hits = s.hits || 1;
          for (var h = 0; h < hits; h++) {
            var base = s.dmg || 0;
            if (s.bonusLow && e.hp < e.maxHp / 2) base += s.bonusLow;
            if (s.bonusVuln && e.status.vulnerable > 0) base += s.bonusVuln;
            damageEnemy(run, e, CW.attackDamage(base, c.hero, e));
            if (e.hp > 0 && c.hero.status.thorns && false) { /* thorns answer attacks, not cards */ }
          }
          if (s.poison) e.status.poison += s.poison;
          var coat = powerSum(c, 'poisonOnHit');
          if (coat && e.hp > 0) e.status.poison += coat;
        });
      }
      if (run.relics.indexOf('vampire-fang') >= 0) { CW.heal(run, 1); c.hero.hp = run.hp; }
    }
    if (!s.aoe || s.type !== 'attack') {
      targets.forEach(function (e) {
        if (s.vuln) e.status.vulnerable += s.vuln;
        if (s.weak) e.status.weak += s.weak;
        if (s.poison && s.type !== 'attack') e.status.poison += s.poison;
      });
    } else {
      targets.forEach(function (e) {
        if (s.vuln) e.status.vulnerable += s.vuln;
        if (s.weak) e.status.weak += s.weak;
      });
    }
    if (s.block) { c.hero.block += CW.blockGain(s.block, c.hero); CW.emit('block', { amount: s.block }); }
    if (s.strGain) c.hero.status.strength += s.strGain;
    if (s.dexGain) c.hero.status.dexterity += s.dexGain;
    if (s.thorns) c.hero.status.thorns += s.thorns;
    if (s.regen) c.hero.status.regen += s.regen;
    if (s.weakSelf) c.hero.status.weak += s.weakSelf;
    if (s.cleanse) { c.hero.status.vulnerable = 0; c.hero.status.weak = 0; c.hero.status.poison = 0; }
    if (s.energy) c.energy += s.energy;
    if (s.heal) { CW.heal(run, s.heal); c.hero.hp = run.hp; CW.emit('heal', { amount: s.heal }); }
    if (s.healOnHit) { CW.heal(run, s.healOnHit); c.hero.hp = run.hp; }
    if (s.selfDmg) hurtHero(run, s.selfDmg, s.name);
    if (s.draw) drawCards(run, s.draw);
    if (s.type === 'power') c.powers.push(inst);
    else if (s.exhaust) c.exhaustPile.push(inst);
    else c.discardPile.push(inst);
    checkCombatEnd(run);
    return true;
  }
  function endPlayerTurn(run) {
    var c = run.combat;
    if (!c || c.over) return;
    c.hand.forEach(function (inst) {
      if (inst.id === 'curse-doubt') hurtHero(run, 1, 'Doubt');
      c.discardPile.push(inst);
    });
    c.hand = [];
    CW.tickDown(c.hero.status);
    CW.emit('banner', 'ENEMY TURN');
    c.enemies.forEach(function (e) {
      if (c.over || e.hp <= 0) return;
      e.block = 0;
      if (e.status.poison > 0) {
        damageEnemy(run, e, e.status.poison, true);
        e.status.poison--;
        if (e.hp <= 0) return;
      }
      var move = e.intent;
      if (move) {
        CW.log(run, e.def.glyph + ' ' + e.def.name + ': ' + move.label);
        if (move.kind === 'attack') {
          var hits = move.hits || 1;
          for (var h = 0; h < hits; h++) {
            hurtHero(run, CW.attackDamage(move.dmg, e, c.hero), move.label);
            if (c.hero.status.thorns > 0 && e.hp > 0) damageEnemy(run, e, c.hero.status.thorns, true);
            if (c.over) break;
          }
          if (move.vuln) c.hero.status.vulnerable += move.vuln;
          if (move.poison) c.hero.status.poison += move.poison;
        } else if (move.kind === 'block') e.block += move.block;
        else if (move.kind === 'buff') e.status.strength += move.str || 0;
        else if (move.kind === 'debuff') {
          if (move.weak) c.hero.status.weak += move.weak;
          if (move.vuln) c.hero.status.vulnerable += move.vuln;
        }
      }
      CW.tickDown(e.status);
      if (e.hp > 0) CW.chooseIntent(run.rng, e);
    });
    if (!c.over && !checkCombatEnd(run)) beginPlayerTurn(run);
  }
  function checkCombatEnd(run) {
    var c = run.combat;
    if (!c || c.over) return true;
    if (c.enemies.every(function (e) { return e.hp <= 0; })) {
      c.over = true;
      run.hp = c.hero.hp;
      run.stats.combatsWon++;
      if (c.kind === 'elite') run.stats.elitesSlain++;
      if (c.kind === 'boss') run.stats.bossesSlain++;
      if (run.relics.indexOf('ember-heart') >= 0) CW.heal(run, 4);
      CW.log(run, '🏆 Victory on turn ' + c.turn + '!');
      CW.emit('victory', { kind: c.kind });
      return true;
    }
    return false;
  }
  function usePotion(run, index, target) {
    var c = run.combat, id = run.potions[index];
    if (!id || !c || c.over) return false;
    var mult = run.relics.indexOf('bottomless-flask') >= 0 ? 2 : 1;
    run.potions.splice(index, 1);
    run.stats.potionsUsed++;
    CW.log(run, '🧪 Used ' + CW.POTIONS[id].name + '.');
    if (id === 'healing-draught') { CW.heal(run, Math.round(run.maxHp * 0.2) * mult); c.hero.hp = run.hp; }
    else if (id === 'fire-flask' && target) damageEnemy(run, target, 20 * mult);
    else if (id === 'block-brew') c.hero.block += 12 * mult;
    else if (id === 'energy-tonic') c.energy += 2 * mult;
    else if (id === 'strength-elixir') c.hero.status.strength += 2 * mult;
    else if (id === 'swift-draught') drawCards(run, 3 * mult);
    else if (id === 'venom-vial' && target) target.status.poison += 10 * mult;
    else if (id === 'weakness-mist') c.enemies.forEach(function (e) { e.status.weak += 3 * mult; });
    CW.emit('potion', { id: id });
    checkCombatEnd(run);
    return true;
  }
  CW.startCombat = startCombat;
  CW.drawCards = drawCards;
  CW.beginPlayerTurn = beginPlayerTurn;
  CW.cardCost = cardCost;
  CW.needsTarget = needsTarget;
  CW.canPlay = canPlay;
  CW.playCard = playCard;
  CW.endPlayerTurn = endPlayerTurn;
  CW.checkCombatEnd = checkCombatEnd;
  CW.usePotion = usePotion;
  CW.damageEnemy = damageEnemy;
  CW.hurtHero = hurtHero;
})();
