/* The combat arena: hero left, enemies right, incoming-damage readout and
   contextual hint line so every decision is informed. */
(function () {
  'use strict';
  function hintText(run) {
    var c = run.combat;
    var incoming = CW.totalIncoming(c);
    if (CW.selectedCard) return '🎯 Choose a target for ' + CW.CARDS[CW.selectedCard.id].name + ' (Esc to cancel)';
    if (CW.pendingPotion !== null && CW.pendingPotion !== undefined) return '🎯 Choose a target for the potion (Esc to cancel)';
    var playable = c.hand.filter(function (inst) { return CW.canPlay(run, inst); }).length;
    if (!playable) return 'No playable cards — End Turn (Space) and brace for ' + incoming + ' incoming damage.';
    if (incoming > c.hero.block + 8) return '⚠️ ' + incoming + ' damage incoming vs ' + c.hero.block + ' Block — block, weaken, or kill first!';
    return '⚔️ ' + incoming + ' damage incoming · your Block ' + c.hero.block + ' · click a glowing card, then a target.';
  }
  function renderCombat(run, stage) {
    var c = run.combat;
    var arena = CW.el('div', 'arena');
    var heroSide = CW.el('div', 'hero-side');
    heroSide.appendChild(CW.heroElement(run));
    arena.appendChild(heroSide);
    var foeSide = CW.el('div', 'foe-side');
    c.enemies.forEach(function (e) { foeSide.appendChild(CW.enemyElement(run, e)); });
    arena.appendChild(foeSide);
    stage.appendChild(arena);
    var hint = CW.el('div', 'maplegend', CW.esc(hintText(run)));
    hint.style.position = 'absolute';
    hint.style.top = '8px';
    hint.style.left = '50%';
    hint.style.transform = 'translateX(-50%)';
    hint.style.zIndex = '5';
    stage.appendChild(hint);
    var turnTag = CW.el('div', 'hudstat', (c.kind === 'boss' ? '👑 BOSS · ' : c.kind === 'elite' ? '💀 ELITE · ' : '') + 'Turn ' + c.turn);
    turnTag.style.position = 'absolute';
    turnTag.style.top = '8px';
    turnTag.style.right = '14px';
    stage.appendChild(turnTag);
    if (c.powers.length) {
      var powers = CW.el('div', 'statusrow');
      powers.style.position = 'absolute';
      powers.style.left = '14px';
      powers.style.top = '8px';
      c.powers.forEach(function (p) {
        var chip = CW.el('span', 'status good', CW.CARDS[p.id].glyph + ' ' + CW.CARDS[p.id].name + (p.up ? '+' : ''));
        chip.title = CW.cardText(p).replace(/<[^>]+>/g, '');
        powers.appendChild(chip);
      });
      stage.appendChild(powers);
    }
  }
  CW.renderCombat = renderCombat;
  CW.hintText = hintText;
})();
