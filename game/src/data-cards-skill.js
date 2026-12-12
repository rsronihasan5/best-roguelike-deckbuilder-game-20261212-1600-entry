/* Skill cards: block, draw, energy, status tricks and deck manipulation. */
(function () {
  'use strict';
  CW.CARDS = CW.CARDS || {};
  function add(c) { c.type = 'skill'; CW.CARDS[c.id] = c; }
  add({ id: 'defend', name: 'Raise Shield', cost: 1, rarity: 'starter', hue: 215, glyph: '🛡️', block: 5, up: { block: 8 } });
  add({ id: 'brace', name: 'Brace', cost: 1, rarity: 'common', hue: 230, glyph: '🧱', block: 8, up: { block: 11 } });
  add({ id: 'sidestep', name: 'Sidestep', cost: 0, rarity: 'common', hue: 160, glyph: '💨', block: 4, up: { block: 6 } });
  add({ id: 'second-wind', name: 'Second Wind', cost: 1, rarity: 'common', hue: 140, glyph: '🌬️', draw: 2, up: { draw: 3 } });
  add({ id: 'kindle', name: 'Kindle', cost: 0, rarity: 'common', hue: 36, glyph: '🕯️', energy: 1, exhaust: true, up: { energy: 2 } });
  add({ id: 'oil-slick', name: 'Oil Slick', cost: 1, rarity: 'common', hue: 70, glyph: '🛢️', weak: 2, aoe: true, up: { weak: 3 } });
  add({ id: 'expose', name: 'Expose Weakness', cost: 1, rarity: 'common', hue: 320, glyph: '🔍', vuln: 2, up: { vuln: 3 } });
  add({ id: 'smoke-bomb', name: 'Smoke Bomb', cost: 1, rarity: 'common', hue: 250, glyph: '💣', block: 6, weak: 1, aoe: true, up: { block: 9, weak: 2 } });
  add({ id: 'bandage', name: 'Field Bandage', cost: 1, rarity: 'common', hue: 350, glyph: '🩹', heal: 5, exhaust: true, up: { heal: 8 } });
  add({ id: 'shrug-off', name: 'Shrug It Off', cost: 1, rarity: 'common', hue: 205, glyph: '🤷', block: 7, draw: 1, up: { block: 10 } });
  add({ id: 'tripwire', name: 'Tripwire', cost: 1, rarity: 'uncommon', hue: 100, glyph: '🪢', weak: 2, vuln: 1, up: { weak: 3, vuln: 2 } });
  add({ id: 'fortify', name: 'Fortify', cost: 2, rarity: 'uncommon', hue: 225, glyph: '🏰', block: 14, up: { block: 19 } });
  add({ id: 'battle-trance', name: 'Battle Trance', cost: 0, rarity: 'uncommon', hue: 275, glyph: '🧘', draw: 3, exhaust: true, up: { draw: 4 } });
  add({ id: 'adrenaline', name: 'Adrenaline', cost: 0, rarity: 'uncommon', hue: 355, glyph: '💉', energy: 1, draw: 1, exhaust: true, up: { energy: 2 } });
  add({ id: 'mirror-guard', name: 'Mirror Guard', cost: 1, rarity: 'uncommon', hue: 190, glyph: '🪞', block: 6, thorns: 3, up: { block: 8, thorns: 5 } });
  add({ id: 'purge', name: 'Purge', cost: 1, rarity: 'uncommon', hue: 130, glyph: '🧹', cleanse: true, block: 5, up: { block: 8 } });
  add({ id: 'scavenge', name: 'Scavenge', cost: 1, rarity: 'uncommon', hue: 42, glyph: '🎒', draw: 2, energy: 1, exhaust: true, up: { draw: 3 } });
  add({ id: 'taunt', name: 'Lantern Taunt', cost: 1, rarity: 'uncommon', hue: 28, glyph: '📣', block: 9, vuln: 1, aoe: true, up: { block: 13, vuln: 2 } });
  add({ id: 'impervious', name: 'Impervious', cost: 2, rarity: 'rare', hue: 240, glyph: '💠', block: 28, exhaust: true, up: { block: 36 } });
  add({ id: 'offering', name: 'Blood Offering', cost: 0, rarity: 'rare', hue: 0, glyph: '🩸', selfDmg: 4, energy: 2, draw: 3, exhaust: true, up: { selfDmg: 3 } });
  add({ id: 'time-dilation', name: 'Time Dilation', cost: 2, rarity: 'rare', hue: 265, glyph: '⏳', energy: 2, draw: 2, exhaust: true, up: { cost: 1 } });
  add({ id: 'phoenix-heart', name: 'Phoenix Heart', cost: 2, rarity: 'rare', hue: 22, glyph: '❤️‍🔥', heal: 14, exhaust: true, up: { heal: 20 } });
  add({ id: 'warcry', name: 'Warcry', cost: 1, rarity: 'rare', hue: 12, glyph: '🦁', strGain: 3, exhaust: true, up: { strGain: 4 } });
  add({ id: 'lantern-wall', name: 'Lantern Wall', cost: 2, rarity: 'uncommon', hue: 44, glyph: '🧱', block: 11, thorns: 2, up: { block: 15, thorns: 3 } });
  add({ id: 'curse-doubt', name: 'Doubt', cost: 1, rarity: 'curse', hue: 290, glyph: '❓', type: 'curse', curseText: 'Unplayable. At end of turn, lose 1 HP.' });
  add({ id: 'curse-regret', name: 'Regret', cost: 1, rarity: 'curse', hue: 270, glyph: '🌧️', type: 'curse', curseText: 'Unplayable. Clogs your hand.' });
})();
