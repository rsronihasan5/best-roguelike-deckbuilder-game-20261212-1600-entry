/* Attack cards of the Lantern Keeper: strikes, multi-hits, poison and payoffs.
   Fields drive combat.js; `up` holds the upgraded numbers shown with a + name. */
(function () {
  'use strict';
  CW.CARDS = CW.CARDS || {};
  function add(c) { c.type = 'attack'; CW.CARDS[c.id] = c; }
  add({ id: 'strike', name: 'Lantern Strike', cost: 1, rarity: 'starter', hue: 32, glyph: '🏮', dmg: 6, up: { dmg: 9 } });
  add({ id: 'heavy-swing', name: 'Heavy Swing', cost: 2, rarity: 'common', hue: 18, glyph: '🔨', dmg: 14, up: { dmg: 18 } });
  add({ id: 'quick-jab', name: 'Quick Jab', cost: 0, rarity: 'common', hue: 200, glyph: '👊', dmg: 4, up: { dmg: 6 } });
  add({ id: 'twin-flames', name: 'Twin Flames', cost: 1, rarity: 'common', hue: 24, glyph: '🔥', dmg: 5, hits: 2, up: { dmg: 7 } });
  add({ id: 'ember-lash', name: 'Ember Lash', cost: 1, rarity: 'common', hue: 8, glyph: '〰️', dmg: 7, vuln: 1, up: { dmg: 9, vuln: 2 } });
  add({ id: 'rusty-hook', name: 'Rusty Hook', cost: 1, rarity: 'common', hue: 90, glyph: '🪝', dmg: 6, weak: 1, up: { dmg: 8, weak: 2 } });
  add({ id: 'venom-dart', name: 'Venom Dart', cost: 1, rarity: 'common', hue: 120, glyph: '🎯', dmg: 3, poison: 4, up: { dmg: 4, poison: 6 } });
  add({ id: 'sweeping-arc', name: 'Sweeping Arc', cost: 1, rarity: 'common', hue: 45, glyph: '🌙', dmg: 8, aoe: true, up: { dmg: 11 } });
  add({ id: 'pommel', name: 'Pommel Tap', cost: 1, rarity: 'common', hue: 210, glyph: '⚔️', dmg: 9, draw: 1, up: { dmg: 11, draw: 2 } });
  add({ id: 'glass-shard', name: 'Glass Shard', cost: 0, rarity: 'common', hue: 185, glyph: '🔷', dmg: 5, selfDmg: 2, up: { dmg: 8 } });
  add({ id: 'iron-wave', name: 'Iron Wave', cost: 1, rarity: 'common', hue: 220, glyph: '🌊', dmg: 5, block: 5, up: { dmg: 7, block: 7 } });
  add({ id: 'cinder-burst', name: 'Cinder Burst', cost: 2, rarity: 'uncommon', hue: 14, glyph: '💥', dmg: 11, aoe: true, vuln: 1, up: { dmg: 14, vuln: 2 } });
  add({ id: 'flurry', name: 'Flurry of Sparks', cost: 1, rarity: 'uncommon', hue: 50, glyph: '✨', dmg: 3, hits: 3, up: { dmg: 4 } });
  add({ id: 'executioner', name: 'Executioner', cost: 2, rarity: 'uncommon', hue: 280, glyph: '🪓', dmg: 12, bonusLow: 12, up: { dmg: 15, bonusLow: 16 } });
  add({ id: 'drain-touch', name: 'Drain Touch', cost: 1, rarity: 'uncommon', hue: 300, glyph: '🖐️', dmg: 8, healOnHit: 3, up: { dmg: 11, healOnHit: 4 } });
  add({ id: 'shatterpoint', name: 'Shatterpoint', cost: 1, rarity: 'uncommon', hue: 195, glyph: '💎', dmg: 6, bonusVuln: 8, up: { dmg: 8, bonusVuln: 11 } });
  add({ id: 'serpent-fang', name: 'Serpent Fang', cost: 2, rarity: 'uncommon', hue: 135, glyph: '🐍', dmg: 7, poison: 7, up: { dmg: 9, poison: 10 } });
  add({ id: 'reckless-charge', name: 'Reckless Charge', cost: 1, rarity: 'uncommon', hue: 0, glyph: '🐗', dmg: 13, weakSelf: 1, up: { dmg: 17 } });
  add({ id: 'lantern-nova', name: 'Lantern Nova', cost: 3, rarity: 'rare', hue: 40, glyph: '🌟', dmg: 16, aoe: true, up: { dmg: 21 } });
  add({ id: 'guillotine', name: 'Guillotine Bell', cost: 3, rarity: 'rare', hue: 260, glyph: '🔔', dmg: 26, up: { dmg: 34 } });
  add({ id: 'thousand-cuts', name: 'Thousand Cuts', cost: 2, rarity: 'rare', hue: 170, glyph: '🌀', dmg: 2, hits: 6, up: { dmg: 3 } });
  add({ id: 'heartseeker', name: 'Heartseeker', cost: 2, rarity: 'rare', hue: 340, glyph: '💘', dmg: 10, strGain: 2, up: { dmg: 13, strGain: 3 } });
  add({ id: 'wildfire', name: 'Wildfire', cost: 2, rarity: 'rare', hue: 20, glyph: '🔥', dmg: 9, aoe: true, poison: 3, exhaust: true, up: { dmg: 12, poison: 5 } });
  add({ id: 'final-bell', name: 'The Final Bell', cost: 4, rarity: 'rare', hue: 55, glyph: '🛎️', dmg: 40, exhaust: true, up: { dmg: 52 } });
  add({ id: 'chain-lightning', name: 'Chain Lightning', cost: 2, rarity: 'uncommon', hue: 52, glyph: '⚡', dmg: 8, aoe: true, draw: 1, up: { dmg: 11 } });
  add({ id: 'soul-rend', name: 'Soul Rend', cost: 1, rarity: 'uncommon', hue: 310, glyph: '👁️', dmg: 9, poison: 2, up: { dmg: 12, poison: 3 } });
})();
