/* Status effects on any combatant: vulnerable, weak, poison, strength,
   dexterity, thorns, regen. One place owns the arithmetic. */
(function () {
  'use strict';
  function freshStatuses() {
    return { vulnerable: 0, weak: 0, poison: 0, strength: 0, dexterity: 0, thorns: 0, regen: 0 };
  }
  var META = {
    vulnerable: { glyph: '💔', label: 'Vulnerable', bad: true, tip: 'Takes 50% more attack damage' },
    weak: { glyph: '🪶', label: 'Weak', bad: true, tip: 'Deals 25% less attack damage' },
    poison: { glyph: '☠️', label: 'Poison', bad: true, tip: 'Loses HP equal to Poison each turn, then Poison -1' },
    strength: { glyph: '💪', label: 'Strength', bad: false, tip: 'Attacks deal +N damage' },
    dexterity: { glyph: '🤸', label: 'Dexterity', bad: false, tip: 'Block cards give +N Block' },
    thorns: { glyph: '🌵', label: 'Thorns', bad: false, tip: 'Attackers take N damage' },
    regen: { glyph: '💗', label: 'Regen', bad: false, tip: 'Heals N HP each turn' }
  };
  function attackDamage(base, attacker, defender) {
    var dmg = base + (attacker.status.strength || 0);
    if (attacker.status.weak > 0) dmg = Math.floor(dmg * 0.75);
    if (defender.status.vulnerable > 0) dmg = Math.floor(dmg * 1.5);
    return Math.max(0, dmg);
  }
  function blockGain(base, who) { return Math.max(0, base + (who.status.dexterity || 0)); }
  /* Apply damage through block; returns HP actually lost. */
  function applyDamage(target, dmg) {
    var blocked = Math.min(target.block, dmg);
    target.block -= blocked;
    var lost = dmg - blocked;
    target.hp -= lost;
    return lost;
  }
  function tickDown(status) {
    if (status.vulnerable > 0) status.vulnerable--;
    if (status.weak > 0) status.weak--;
  }
  function statusBadges(status) {
    var out = [];
    Object.keys(META).forEach(function (key) {
      var v = status[key];
      if (v) out.push({ key: key, glyph: META[key].glyph, label: META[key].label, value: v, bad: META[key].bad, tip: META[key].tip });
    });
    return out;
  }
  CW.freshStatuses = freshStatuses;
  CW.attackDamage = attackDamage;
  CW.blockGain = blockGain;
  CW.applyDamage = applyDamage;
  CW.tickDown = tickDown;
  CW.statusBadges = statusBadges;
  CW.STATUS_META = META;
})();
