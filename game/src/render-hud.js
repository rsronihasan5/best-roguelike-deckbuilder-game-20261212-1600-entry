/* Top HUD: brand, HP, gold, floor/act, deck count, potions, relics, buttons. */
(function () {
  'use strict';
  function renderHud(run) {
    var hud = document.getElementById('hud');
    hud.innerHTML = '';
    hud.appendChild(CW.el('span', 'brand', '✦ CINDERWARD'));
    if (!run) {
      hud.appendChild(CW.el('span', 'hudstat', 'A roguelike deckbuilder descent'));
      return;
    }
    var hpPct = Math.max(0, Math.round(run.hp / run.maxHp * 100));
    hud.appendChild(CW.el('span', 'hudstat',
      '❤️ <b>' + run.hp + '/' + run.maxHp + '</b><span class="hpbar"><i style="width:' + hpPct + '%"></i></span>'));
    hud.appendChild(CW.el('span', 'hudstat', '🪙 <b>' + run.gold + '</b> gold'));
    hud.appendChild(CW.el('span', 'hudstat', 'Act <b>' + CW.roman(run.act) + '</b> · Floor <b>' + run.floor + '</b>'));
    if (run.ascension) hud.appendChild(CW.el('span', 'hudstat', '⬆️ Ascension <b>' + run.ascension + '</b>'));
    var deckBtn = CW.el('span', 'hudstat', '▦ Deck <b>' + run.deck.length + '</b>');
    deckBtn.style.cursor = 'pointer';
    deckBtn.title = 'View your deck';
    deckBtn.onclick = function () { CW.showDeckOverlay(run); };
    hud.appendChild(deckBtn);
    var potions = CW.el('span', 'relicrow');
    run.potions.forEach(function (id, i) {
      var p = CW.el('span', 'potion', CW.POTIONS[id].glyph);
      p.title = CW.POTIONS[id].name + ' — ' + CW.POTIONS[id].text + (run.screen === 'combat' ? ' (click to use)' : '');
      p.style.borderColor = CW.POTIONS[id].color;
      p.onclick = function () { CW.onPotionClick(i); };
      potions.appendChild(p);
    });
    for (var i = run.potions.length; i < run.potionSlots; i++) {
      var empty = CW.el('span', 'potion', '·');
      empty.style.opacity = '.35';
      potions.appendChild(empty);
    }
    hud.appendChild(potions);
    var relics = CW.el('span', 'relicrow');
    run.relics.forEach(function (id) {
      var r = CW.el('span', 'relic', CW.RELICS[id].glyph);
      r.title = CW.RELICS[id].name + ' — ' + CW.RELICS[id].text;
      relics.appendChild(r);
    });
    hud.appendChild(relics);
    var mute = CW.el('button', 'ghostbtn', CW.isMuted() ? '🔇' : '🔊');
    mute.onclick = function () { CW.toggleMute(); CW.render(); };
    hud.appendChild(mute);
    var help = CW.el('button', 'ghostbtn', '?');
    help.onclick = function () { CW.showHelpOverlay(); };
    hud.appendChild(help);
  }
  CW.renderHud = renderHud;
})();
