/* Potions: one-shot flasks used from the HUD during combat. */
(function () {
  'use strict';
  CW.POTIONS = {
    'healing-draught': { name: 'Healing Draught', glyph: '🧪', color: '#e84a6a', text: 'Heal 20% of max HP.' },
    'fire-flask': { name: 'Fire Flask', glyph: '🔥', color: '#f06a23', text: 'Deal 20 damage to an enemy.' },
    'block-brew': { name: 'Block Brew', glyph: '🛡️', color: '#3a8fd8', text: 'Gain 12 Block.' },
    'energy-tonic': { name: 'Energy Tonic', glyph: '⚡', color: '#ffd95e', text: 'Gain 2 Energy.' },
    'strength-elixir': { name: 'Strength Elixir', glyph: '💪', color: '#c94a2e', text: 'Gain 2 Strength.' },
    'swift-draught': { name: 'Swift Draught', glyph: '💨', color: '#5ad8a8', text: 'Draw 3 cards.' },
    'venom-vial': { name: 'Venom Vial', glyph: '☠️', color: '#7ac74a', text: 'Apply 10 Poison to an enemy.' },
    'weakness-mist': { name: 'Weakness Mist', glyph: '🌫️', color: '#a88fd8', text: 'Apply 3 Weak to ALL enemies.' }
  };
  CW.potionNeedsTarget = function (id) { return id === 'fire-flask' || id === 'venom-vial'; };
})();
