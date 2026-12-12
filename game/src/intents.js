/* Enemy intents: pick next move (never the same three times running), and
   describe it as a readable badge so the player can plan around it. */
(function () {
  'use strict';
  function chooseIntent(rng, enemy) {
    var moves = enemy.def.moves, pick = null, guard = 0;
    while (guard++ < 12) {
      pick = moves[Math.floor(rng.next() * moves.length)];
      var h = enemy.history;
      if (h.length >= 2 && h[h.length - 1] === pick.label && h[h.length - 2] === pick.label) continue;
      break;
    }
    enemy.history.push(pick.label);
    enemy.intent = pick;
    return pick;
  }
  function intentDamage(move, enemy, hero) {
    if (!move || move.kind !== 'attack') return 0;
    return CW.attackDamage(move.dmg, enemy, hero);
  }
  function describeIntent(move, enemy, hero) {
    if (!move) return { text: '…', cls: '' };
    if (move.kind === 'attack') {
      var per = intentDamage(move, enemy, hero);
      var text = '⚔️ ' + move.label + ' ' + per + (move.hits > 1 ? '×' + move.hits : '');
      if (move.vuln) text += ' +Vuln';
      if (move.poison) text += ' +Poison';
      return { text: text, cls: '' };
    }
    if (move.kind === 'block') return { text: '🛡️ ' + move.label + ' ' + move.block, cls: 'blockintent' };
    if (move.kind === 'buff') return { text: '⬆️ ' + move.label + ' +Str', cls: 'buff' };
    var bits = [];
    if (move.weak) bits.push(move.weak + ' Weak');
    if (move.vuln) bits.push(move.vuln + ' Vuln');
    return { text: '🌀 ' + move.label + ' ' + bits.join(', '), cls: 'debuff' };
  }
  function totalIncoming(combat) {
    var total = 0;
    combat.enemies.forEach(function (e) {
      if (e.hp > 0 && e.intent && e.intent.kind === 'attack')
        total += intentDamage(e.intent, e, combat.hero) * (e.intent.hits || 1);
    });
    return total;
  }
  CW.chooseIntent = chooseIntent;
  CW.describeIntent = describeIntent;
  CW.intentDamage = intentDamage;
  CW.totalIncoming = totalIncoming;
})();
