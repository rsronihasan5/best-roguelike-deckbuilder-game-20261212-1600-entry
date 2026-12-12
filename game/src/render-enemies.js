/* Combatants: hero and enemies with HP bars, block badges, status chips and
   big readable intent badges above every enemy head. */
(function () {
  'use strict';
  function statusRow(status) {
    var row = CW.el('div', 'statusrow');
    CW.statusBadges(status).forEach(function (b) {
      var chip = CW.el('span', 'status ' + (b.bad ? 'bad' : 'good'), b.glyph + ' ' + b.label + ' ' + b.value);
      chip.title = b.label + ': ' + b.tip;
      row.appendChild(chip);
    });
    return row;
  }
  function hpBlock(hp, maxHp, block) {
    var wrap = CW.el('div', 'hpwrap');
    var pct = Math.max(0, Math.round(hp / maxHp * 100));
    wrap.innerHTML = '<span class="hpbar"><i style="width:' + pct + '%"></i></span>' +
      '<div class="hptext">❤️ ' + Math.max(0, hp) + ' / ' + maxHp + '</div>';
    if (block > 0) wrap.appendChild(CW.el('span', 'blockbadge', '🛡️ Block ' + block));
    return wrap;
  }
  function heroElement(run) {
    var c = run.combat;
    var node = CW.el('div', 'combatant');
    node.innerHTML = '<div class="sprite">' + CW.heroSvg() + '</div>' +
      '<div class="nameplate">🏮 The Lantern Keeper</div>';
    node.appendChild(hpBlock(run.hp, run.maxHp, c.hero.block));
    node.appendChild(statusRow(c.hero.status));
    return node;
  }
  function enemyElement(run, enemy) {
    var c = run.combat;
    var node = CW.el('div', 'combatant' + (enemy.hp <= 0 ? ' dying' : ''));
    var intent = CW.describeIntent(enemy.intent, enemy, c.hero);
    var targeting = CW.selectedCard || CW.pendingPotion !== null && CW.pendingPotion !== undefined;
    if (enemy.hp > 0 && targeting) node.classList.add('targetable');
    node.innerHTML = '<div class="intent ' + intent.cls + '">' + CW.esc(intent.text) + '</div>' +
      '<div class="sprite">' + CW.enemySvg(enemy.def, enemy.def.boss) + '</div>' +
      '<div class="nameplate">' + enemy.def.glyph + ' ' + CW.esc(enemy.def.name) + (enemy.def.boss ? ' 👑' : '') + '</div>';
    node.appendChild(hpBlock(enemy.hp, enemy.maxHp, enemy.block));
    node.appendChild(statusRow(enemy.status));
    node.onclick = function () { CW.onEnemyClick(enemy); };
    return node;
  }
  CW.heroElement = heroElement;
  CW.enemyElement = enemyElement;
  CW.statusRow = statusRow;
})();
