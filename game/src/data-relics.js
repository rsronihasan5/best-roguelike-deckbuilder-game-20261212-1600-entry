/* Relics: 18 passive treasures that bend the rules of a run. */
(function () {
  'use strict';
  CW.RELICS = {
    'brass-lantern': { name: 'Brass Lantern', glyph: '🏮', rarity: 'starter', text: 'Start each combat with 6 Block.' },
    'ember-heart': { name: 'Ember Heart', glyph: '❤️‍🔥', rarity: 'common', text: 'Heal 4 HP after each combat.' },
    'lucky-coin': { name: 'Lucky Coin', glyph: '🪙', rarity: 'common', text: 'Gain 25% more gold.' },
    'swift-boots': { name: 'Swift Boots', glyph: '🥾', rarity: 'common', text: 'Draw 1 extra card on turn 1.' },
    'iron-buckle': { name: 'Iron Buckle', glyph: '🔩', rarity: 'common', text: 'Start each combat with 1 Dexterity.' },
    'whetstone': { name: 'Whetstone', glyph: '🪨', rarity: 'common', text: 'Start each combat with 1 Strength.' },
    'potion-belt': { name: 'Potion Belt', glyph: '🧰', rarity: 'common', text: 'Hold 1 extra potion.' },
    'golden-idol': { name: 'Golden Idol', glyph: '🗿', rarity: 'uncommon', text: 'Elites drop an extra relic.' },
    'vampire-fang': { name: 'Vampire Fang', glyph: '🧛', rarity: 'uncommon', text: 'Heal 1 HP whenever you play an Attack.' },
    'echo-bell': { name: 'Echo Bell', glyph: '🔔', rarity: 'uncommon', text: 'Your first card each combat costs 0.' },
    'thorn-crown': { name: 'Thorn Crown', glyph: '👑', rarity: 'uncommon', text: 'Start each combat with 3 Thorns.' },
    'merchant-seal': { name: 'Merchant Seal', glyph: '📜', rarity: 'uncommon', text: 'Shop prices are 20% lower.' },
    'phoenix-feather': { name: 'Phoenix Feather', glyph: '🪶', rarity: 'rare', text: 'Revive once at 30% HP instead of dying.' },
    'storm-core': { name: 'Storm Core', glyph: '⚡', rarity: 'rare', text: 'Gain 1 extra Energy every turn.' },
    'bottomless-flask': { name: 'Bottomless Flask', glyph: '🍶', rarity: 'rare', text: 'Potions are twice as strong.' },
    'crown-of-ashes': { name: 'Crown of Ashes', glyph: '♛', rarity: 'rare', text: 'Start each combat with 2 Strength and 2 Dexterity.' },
    'hourglass': { name: 'Cracked Hourglass', glyph: '⏳', rarity: 'rare', text: 'Draw 1 extra card every turn.' },
    'soul-anchor': { name: 'Soul Anchor', glyph: '⚓', rarity: 'boss', text: 'Max HP +20. Heal 20 HP now.' }
  };
  CW.relicPool = function (owned) {
    return Object.keys(CW.RELICS).filter(function (id) {
      return owned.indexOf(id) < 0 && CW.RELICS[id].rarity !== 'starter' && CW.RELICS[id].rarity !== 'boss';
    });
  };
})();
