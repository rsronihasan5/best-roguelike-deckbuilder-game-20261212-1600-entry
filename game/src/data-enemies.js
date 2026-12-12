/* Enemies of the flooded spire: 14 types plus 3 act bosses, each with a move
   pattern the intent system telegraphs one turn ahead. Art is inline SVG. */
(function () {
  'use strict';
  function foe(id, name, hp, act, glyph, hue, moves, extra) {
    var e = { id: id, name: name, hp: hp, act: act, glyph: glyph, hue: hue, moves: moves };
    if (extra) for (var k in extra) e[k] = extra[k];
    return e;
  }
  CW.ENEMIES = {
    'mire-rat': foe('mire-rat', 'Mire Rat', 22, 1, '🐀', 90, [
      { kind: 'attack', dmg: 6, label: 'Gnaw' }, { kind: 'attack', dmg: 4, hits: 2, label: 'Double Bite' },
      { kind: 'debuff', weak: 1, label: 'Foul Breath' }]),
    'candle-wisp': foe('candle-wisp', 'Candle Wisp', 18, 1, '🕯️', 40, [
      { kind: 'attack', dmg: 7, label: 'Flare' }, { kind: 'buff', str: 2, label: 'Feed the Flame' },
      { kind: 'attack', dmg: 5, vuln: 1, label: 'Blinding Flash' }]),
    'rust-knight': foe('rust-knight', 'Rust Knight', 44, 1, '♞', 25, [
      { kind: 'attack', dmg: 10, label: 'Rusty Cleave' }, { kind: 'block', block: 12, label: 'Raise Aegis' },
      { kind: 'attack', dmg: 7, hits: 2, label: 'Twin Arc' }]),
    'drowned-acolyte': foe('drowned-acolyte', 'Drowned Acolyte', 30, 1, '🧎', 195, [
      { kind: 'debuff', vuln: 2, label: 'Drowning Prayer' }, { kind: 'attack', dmg: 8, label: 'Cold Grasp' },
      { kind: 'buff', str: 2, label: 'Chant' }]),
    'spore-sac': foe('spore-sac', 'Spore Sac', 26, 1, '🍄', 130, [
      { kind: 'debuff', weak: 2, label: 'Spore Cloud' }, { kind: 'attack', dmg: 6, poison: 2, label: 'Toxic Burst' },
      { kind: 'block', block: 9, label: 'Harden' }]),
    'gear-hound': foe('gear-hound', 'Gear Hound', 36, 2, '🐕', 35, [
      { kind: 'attack', dmg: 9, label: 'Snap' }, { kind: 'attack', dmg: 5, hits: 3, label: 'Gear Mauling' },
      { kind: 'buff', str: 3, label: 'Overwind' }]),
    'mirror-wraith': foe('mirror-wraith', 'Mirror Wraith', 40, 2, '👻', 265, [
      { kind: 'attack', dmg: 11, label: 'Reflection Slash' }, { kind: 'debuff', weak: 2, vuln: 1, label: 'Shattered Gaze' },
      { kind: 'block', block: 14, label: 'Glass Veil' }], { thorns: 2 }),
    'bell-golem': foe('bell-golem', 'Bell Golem', 68, 2, '🔔', 48, [
      { kind: 'attack', dmg: 14, label: 'Tolling Slam' }, { kind: 'block', block: 18, label: 'Bronze Shell' },
      { kind: 'attack', dmg: 8, hits: 2, label: 'Double Toll' }]),
    'tide-serpent': foe('tide-serpent', 'Tide Serpent', 52, 2, '🐍', 175, [
      { kind: 'attack', dmg: 10, poison: 3, label: 'Venom Coil' }, { kind: 'debuff', vuln: 2, label: 'Hypnotic Sway' },
      { kind: 'attack', dmg: 15, label: 'Crush' }]),
    'ash-duelist': foe('ash-duelist', 'Ash Duelist', 48, 3, '🤺', 15, [
      { kind: 'attack', dmg: 8, hits: 2, label: 'Ember Riposte' }, { kind: 'buff', str: 3, label: 'Honour Stance' },
      { kind: 'attack', dmg: 17, label: 'Final Thrust' }]),
    'void-moth': foe('void-moth', 'Void Moth', 42, 3, '🦋', 290, [
      { kind: 'debuff', weak: 2, vuln: 2, label: 'Dust of Doubt' }, { kind: 'attack', dmg: 13, label: 'Wing Razor' },
      { kind: 'buff', str: 2, label: 'Drink the Dark' }]),
    'clockwork-warden': foe('clockwork-warden', 'Clockwork Warden', 84, 3, '🕰️', 42, [
      { kind: 'attack', dmg: 16, label: 'Pendulum Axe' }, { kind: 'block', block: 22, label: 'Lockdown' },
      { kind: 'attack', dmg: 9, hits: 2, label: 'Escapement' }, { kind: 'buff', str: 3, label: 'Wind Up' }]),
    'ember-imp': foe('ember-imp', 'Ember Imp', 20, 1, '😈', 10, [
      { kind: 'attack', dmg: 5, hits: 2, label: 'Cinder Claws' }, { kind: 'debuff', vuln: 1, label: 'Taunt' }]),
    'grave-tortoise': foe('grave-tortoise', 'Grave Tortoise', 58, 2, '🐢', 110, [
      { kind: 'block', block: 16, label: 'Withdraw' }, { kind: 'attack', dmg: 12, label: 'Slow Crush' }], { thorns: 3 })
  };
  CW.BOSSES = {
    1: foe('the-flooded-choir', 'The Flooded Choir', 120, 1, '🎭', 200, [
      { kind: 'attack', dmg: 11, hits: 2, label: 'Drowning Hymn' }, { kind: 'debuff', vuln: 2, weak: 1, label: 'Verse of Silt' },
      { kind: 'attack', dmg: 20, label: 'Crescendo' }, { kind: 'buff', str: 3, label: 'Swell' }], { boss: true }),
    2: foe('the-bell-foundry', 'The Bell Foundry', 165, 2, '🏭', 28, [
      { kind: 'attack', dmg: 15, label: 'Molten Pour' }, { kind: 'block', block: 24, label: 'Cast Shell' },
      { kind: 'attack', dmg: 9, hits: 3, label: 'Hammer Chorus' }, { kind: 'buff', str: 4, label: 'Stoke' }], { boss: true }),
    3: foe('the-last-lantern', 'The Last Lantern', 220, 3, '🏮', 45, [
      { kind: 'attack', dmg: 18, label: 'Extinguish' }, { kind: 'debuff', weak: 2, vuln: 2, label: 'Guttering Light' },
      { kind: 'attack', dmg: 12, hits: 2, label: 'Twin Shadows' }, { kind: 'buff', str: 4, label: 'Burn Brighter' },
      { kind: 'attack', dmg: 28, label: 'Final Flicker' }], { boss: true })
  };
  CW.ELITES = ['rust-knight', 'bell-golem', 'clockwork-warden'];
  /* Encounter tables per act: arrays of enemy ids, scaled by ascension. */
  CW.ENCOUNTERS = {
    1: [['mire-rat', 'mire-rat'], ['candle-wisp', 'ember-imp'], ['drowned-acolyte'], ['spore-sac', 'mire-rat'],
        ['rust-knight'], ['ember-imp', 'ember-imp', 'candle-wisp'], ['drowned-acolyte', 'spore-sac']],
    2: [['gear-hound', 'gear-hound'], ['mirror-wraith'], ['tide-serpent'], ['bell-golem'],
        ['gear-hound', 'spore-sac'], ['grave-tortoise', 'candle-wisp'], ['mirror-wraith', 'ember-imp']],
    3: [['ash-duelist'], ['void-moth', 'void-moth'], ['clockwork-warden'], ['ash-duelist', 'ember-imp'],
        ['tide-serpent', 'void-moth'], ['bell-golem', 'mirror-wraith']]
  };
  /* Procedural enemy portrait: hooded silhouette, glowing eyes, act-tinted halo. */
  CW.enemySvg = function (def, big) {
    var h = def.hue;
    return '<svg viewBox="0 0 160 200">' +
      '<circle cx="80" cy="86" r="66" fill="hsl(' + h + ',60%,22%)" opacity=".55"/>' +
      '<circle cx="80" cy="86" r="50" fill="hsl(' + h + ',65%,30%)" opacity=".6"/>' +
      '<path d="M80 18 C46 18 34 52 36 92 L30 196 L130 196 L124 92 C126 52 114 18 80 18Z" fill="hsl(' + h + ',45%,16%)"/>' +
      '<path d="M80 34 C58 34 50 56 51 82 C52 104 64 118 80 118 C96 118 108 104 109 82 C110 56 102 34 80 34Z" fill="hsl(' + h + ',50%,26%)"/>' +
      '<circle cx="66" cy="78" r="5.5" fill="#ffd95e"/><circle cx="94" cy="78" r="5.5" fill="#ffd95e"/>' +
      '<text x="80" y="172" font-size="' + (big ? 58 : 46) + '" text-anchor="middle">' + def.glyph + '</text></svg>';
  };
  CW.heroSvg = function () {
    return '<svg viewBox="0 0 160 200">' +
      '<circle cx="80" cy="86" r="66" fill="hsl(42,85%,30%)" opacity=".5"/>' +
      '<path d="M80 16 C48 16 36 50 38 90 L32 196 L128 196 L122 90 C124 50 112 16 80 16Z" fill="#274b5c"/>' +
      '<path d="M80 32 C60 32 52 54 53 80 C54 102 65 116 80 116 C95 116 106 102 107 80 C108 54 100 32 80 32Z" fill="#e8c39a"/>' +
      '<path d="M48 44 Q80 12 112 44 L104 52 Q80 30 56 52Z" fill="#17333d"/>' +
      '<circle cx="68" cy="78" r="4" fill="#241503"/><circle cx="92" cy="78" r="4" fill="#241503"/>' +
      '<path d="M70 98 Q80 104 90 98" stroke="#8a5a34" stroke-width="3" fill="none"/>' +
      '<rect x="118" y="96" width="26" height="38" rx="6" fill="#3a2a10" stroke="#ffc95e" stroke-width="3"/>' +
      '<circle cx="131" cy="115" r="9" fill="#ffd95e"/><circle cx="131" cy="115" r="16" fill="#ffbe3c" opacity=".35"/></svg>';
  };
})();
