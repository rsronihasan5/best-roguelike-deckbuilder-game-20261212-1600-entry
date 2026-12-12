/* Power cards: lasting combat effects that stay on the table once played. */
(function () {
  'use strict';
  CW.CARDS = CW.CARDS || {};
  function add(c) { c.type = 'power'; CW.CARDS[c.id] = c; }
  add({ id: 'ember-form', name: 'Ember Form', cost: 2, rarity: 'uncommon', hue: 26, glyph: '🔥', strGain: 2, up: { strGain: 3 } });
  add({ id: 'stone-skin', name: 'Stone Skin', cost: 2, rarity: 'uncommon', hue: 210, glyph: '🪨', dexGain: 2, up: { dexGain: 3 } });
  add({ id: 'thorn-mail', name: 'Thorn Mail', cost: 1, rarity: 'uncommon', hue: 110, glyph: '🌵', thorns: 4, up: { thorns: 6 } });
  add({ id: 'lantern-aura', name: 'Lantern Aura', cost: 2, rarity: 'uncommon', hue: 46, glyph: '🔆', auraBlock: 4, up: { auraBlock: 6 } });
  add({ id: 'venom-coat', name: 'Venom Coat', cost: 1, rarity: 'uncommon', hue: 125, glyph: '🧪', poisonOnHit: 2, up: { poisonOnHit: 3 } });
  add({ id: 'second-heart', name: 'Second Heart', cost: 2, rarity: 'rare', hue: 345, glyph: '💗', regen: 3, up: { regen: 4 } });
  add({ id: 'storm-engine', name: 'Storm Engine', cost: 3, rarity: 'rare', hue: 200, glyph: '⚙️', energyPerTurn: 1, up: { cost: 2 } });
  add({ id: 'glass-cannon', name: 'Glass Cannon', cost: 2, rarity: 'rare', hue: 180, glyph: '🔮', strGain: 5, dexGain: -2, up: { strGain: 7 } });
  add({ id: 'eternal-flame', name: 'Eternal Flame', cost: 3, rarity: 'rare', hue: 34, glyph: '♾️', auraDmg: 4, up: { auraDmg: 6 } });
  add({ id: 'iron-will', name: 'Iron Will', cost: 2, rarity: 'rare', hue: 235, glyph: '🦾', retainBlock: true, up: { cost: 1 } });
  add({ id: 'echo-chamber', name: 'Echo Chamber', cost: 2, rarity: 'rare', hue: 285, glyph: '🔊', echoFirst: true, up: { cost: 1 } });
  add({ id: 'blood-pact', name: 'Blood Pact', cost: 1, rarity: 'uncommon', hue: 355, glyph: '🤝', drawPerTurn: 1, selfDmg: 3, up: { selfDmg: 0 } });
  CW.cardDef = function (id) { return CW.CARDS[id]; };
  CW.cardPool = function (rarity) {
    return Object.keys(CW.CARDS).filter(function (id) { return CW.CARDS[id].rarity === rarity; });
  };
  /* Effective numbers for a card instance, applying its upgrade if present. */
  CW.cardStats = function (inst) {
    var def = CW.CARDS[inst.id], out = {}, k;
    for (k in def) out[k] = def[k];
    if (inst.up && def.up) for (k in def.up) out[k] = def.up[k];
    return out;
  };
  CW.cardText = function (inst) {
    var s = CW.cardStats(inst), parts = [];
    if (s.curseText) return s.curseText;
    if (s.dmg) parts.push('Deal <b>' + s.dmg + '</b>' + (s.hits > 1 ? ' × ' + s.hits : '') + (s.aoe ? ' to ALL' : '') + ' damage.');
    if (s.bonusLow) parts.push('+' + s.bonusLow + ' vs enemies below half HP.');
    if (s.bonusVuln) parts.push('+' + s.bonusVuln + ' vs Vulnerable.');
    if (s.block) parts.push('Gain <b>' + s.block + '</b> Block.');
    if (s.vuln) parts.push('Apply <b>' + s.vuln + '</b> Vulnerable' + (s.aoe ? ' to ALL' : '') + '.');
    if (s.weak) parts.push('Apply <b>' + s.weak + '</b> Weak' + (s.aoe ? ' to ALL' : '') + '.');
    if (s.poison) parts.push('Apply <b>' + s.poison + '</b> Poison.');
    if (s.strGain) parts.push('Gain <b>' + s.strGain + '</b> Strength.');
    if (s.dexGain) parts.push((s.dexGain > 0 ? 'Gain <b>' + s.dexGain + '</b>' : 'Lose <b>' + (-s.dexGain) + '</b>') + ' Dexterity.');
    if (s.thorns) parts.push('Gain <b>' + s.thorns + '</b> Thorns.');
    if (s.draw) parts.push('Draw <b>' + s.draw + '</b>.');
    if (s.energy) parts.push('Gain <b>' + s.energy + '</b> Energy.');
    if (s.heal) parts.push('Heal <b>' + s.heal + '</b> HP.');
    if (s.healOnHit) parts.push('Heal <b>' + s.healOnHit + '</b> HP.');
    if (s.selfDmg) parts.push('Lose <b>' + s.selfDmg + '</b> HP.');
    if (s.weakSelf) parts.push('Gain <b>' + s.weakSelf + '</b> Weak.');
    if (s.cleanse) parts.push('Remove all your debuffs.');
    if (s.auraBlock) parts.push('Each turn, gain <b>' + s.auraBlock + '</b> Block.');
    if (s.auraDmg) parts.push('Each turn, deal <b>' + s.auraDmg + '</b> to ALL.');
    if (s.regen) parts.push('Heal <b>' + s.regen + '</b> HP each turn.');
    if (s.energyPerTurn) parts.push('Gain <b>' + s.energyPerTurn + '</b> Energy each turn.');
    if (s.drawPerTurn) parts.push('Draw <b>' + s.drawPerTurn + '</b> extra each turn.');
    if (s.poisonOnHit) parts.push('Attacks apply <b>' + s.poisonOnHit + '</b> Poison.');
    if (s.retainBlock) parts.push('Block no longer expires.');
    if (s.echoFirst) parts.push('Your first Attack each turn hits twice.');
    if (s.exhaust) parts.push('<i>Exhaust.</i>');
    return parts.join(' ');
  };
})();
