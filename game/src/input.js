/* Input and overlays: card/enemy/potion clicks, keyboard play, deck viewer,
   pile viewer, smith and removal pickers, help and pause. */
(function () {
  'use strict';
  CW.selectedCard = null;
  CW.pendingPotion = null;
  function overlay(html) {
    var o = document.getElementById('overlay');
    o.innerHTML = '';
    var p = CW.el('div', 'panel', html);
    o.appendChild(p);
    o.classList.add('open');
    return p;
  }
  function closeOverlay() {
    var o = document.getElementById('overlay');
    o.classList.remove('open');
    o.innerHTML = '';
  }
  function closeButton(p, label) {
    var btn = CW.el('button', 'bigbtn', label || 'Close');
    btn.onclick = closeOverlay;
    p.appendChild(CW.el('div', '', '<br>'));
    p.appendChild(btn);
    return btn;
  }
  function showDeckOverlay(run) {
    var p = overlay('<h1>🂠 Your Deck (' + run.deck.length + ' cards)</h1>');
    var grid = CW.el('div', 'deckgrid');
    run.deck.slice().sort(function (a, b) {
      return CW.CARDS[a.id].cost - CW.CARDS[b.id].cost || a.id.localeCompare(b.id);
    }).forEach(function (inst) { grid.appendChild(CW.cardElement(inst)); });
    p.appendChild(grid);
    closeButton(p);
  }
  function showPileOverlay(title, pile, hideOrder) {
    var p = overlay('<h1>' + CW.esc(title) + ' (' + pile.length + ')</h1>' +
      (hideOrder ? '<p>Shown sorted — draw order stays secret.</p>' : ''));
    var grid = CW.el('div', 'deckgrid');
    var list = pile.slice();
    if (hideOrder) list.sort(function (a, b) { return a.id.localeCompare(b.id); });
    list.forEach(function (inst) { grid.appendChild(CW.cardElement(inst)); });
    if (!list.length) grid.appendChild(CW.el('p', '', 'Empty.'));
    p.appendChild(grid);
    closeButton(p);
  }
  function showSmithOverlay(run) {
    var p = overlay('<h1>⚒️ Smith — choose a card to upgrade</h1>');
    var grid = CW.el('div', 'deckgrid');
    var options = CW.upgradeableCards(run);
    options.forEach(function (inst) {
      grid.appendChild(CW.cardElement({ uid: inst.uid, id: inst.id, up: true }, {
        onclick: function () { closeOverlay(); CW.onSmithPick(inst.uid); }
      }));
    });
    if (!options.length) grid.appendChild(CW.el('p', '', 'Every card is already upgraded.'));
    p.appendChild(grid);
    var back = CW.el('button', 'ghostbtn', 'Back');
    back.onclick = closeOverlay;
    p.appendChild(back);
  }
  function showRemovalOverlay(run) {
    var p = overlay('<h1>🗑️ Remove a card — 🪙 ' + run.shopStock.removalPrice + '</h1><p>Thinner decks draw their best cards more often.</p>');
    var grid = CW.el('div', 'deckgrid');
    run.deck.forEach(function (inst) {
      grid.appendChild(CW.cardElement(inst, {
        onclick: function () { closeOverlay(); CW.onRemovePick(inst.uid); }
      }));
    });
    p.appendChild(grid);
    var back = CW.el('button', 'ghostbtn', 'Back');
    back.onclick = closeOverlay;
    p.appendChild(back);
  }
  function showHelpOverlay() {
    var p = overlay('<h1>📖 How to Play Cinderward</h1><div class="helpcols"><div>' +
      '<h3>The climb</h3><p>🏮 You are the Lantern Keeper. Cross 3 acts of branching rooms — ' +
      '⚔️ combat, 💀 elites, 🛒 shops, 🔥 rest sites, ❓ events, 🎁 treasure — and defeat each act\'s 👑 boss.</p>' +
      '<h3>Combat</h3><p>Each turn you draw 5 cards and gain 3 ⚡ Energy. Click a glowing card; ' +
      'attacks then ask for a target. Enemy <b>intent badges</b> show exactly what they will do next — plan around them!</p>' +
      '<p>🛡️ Block absorbs damage and expires each turn. 💔 Vulnerable = +50% damage taken. ' +
      '🪶 Weak = −25% damage dealt. ☠️ Poison ticks down each turn.</p></div><div>' +
      '<h3>Deckbuilding</h3><p>After each fight, draft 1 of 3 cards or skip — a lean deck is a strong deck. ' +
      'Upgrade cards at rest sites, remove weak ones at shops, and collect ✨ relics that bend the rules.</p>' +
      '<h3>Controls</h3><p>🖱️ Mouse: click cards, enemies, map rooms.<br>⌨️ Keys 1–9 play hand cards · ' +
      'Space ends turn · Esc cancels · D views deck · M mutes · P pauses.</p>' +
      '<p>🧪 Click a potion in the top bar to use it. Your run auto-saves at every room.</p></div></div>');
    closeButton(p, 'Back to the Climb');
  }
  function showPauseOverlay() {
    var p = overlay('<h1>⏸ Paused</h1><p>The lantern waits, patient as ever.</p>');
    var resume = CW.el('button', 'bigbtn', 'Resume');
    resume.onclick = closeOverlay;
    p.appendChild(resume);
    p.appendChild(CW.el('span', '', ' &nbsp; '));
    var quit = CW.el('button', 'ghostbtn', 'Save & Title');
    quit.onclick = function () { closeOverlay(); CW.onBackToTitle(); };
    p.appendChild(quit);
  }
  function onCardClick(inst) {
    var run = CW.run;
    if (!run || run.screen !== 'combat' || !CW.canPlay(run, inst)) return;
    CW.startMusic();
    if (CW.needsTarget(inst)) {
      CW.selectedCard = CW.selectedCard === inst ? null : inst;
      CW.render();
    } else {
      CW.selectedCard = null;
      CW.playCard(run, inst, null);
      CW.afterCombatAction();
    }
  }
  function onEnemyClick(enemy) {
    var run = CW.run;
    if (!run || run.screen !== 'combat' || enemy.hp <= 0) return;
    if (CW.pendingPotion !== null) {
      var idx = CW.pendingPotion;
      CW.pendingPotion = null;
      CW.usePotion(run, idx, enemy);
      CW.afterCombatAction();
    } else if (CW.selectedCard) {
      var inst = CW.selectedCard;
      CW.selectedCard = null;
      CW.playCard(run, inst, enemy);
      CW.afterCombatAction();
    }
  }
  function onPotionClick(index) {
    var run = CW.run;
    if (!run || run.screen !== 'combat') return;
    var id = run.potions[index];
    if (!id) return;
    if (CW.potionNeedsTarget(id)) {
      CW.pendingPotion = CW.pendingPotion === index ? null : index;
      CW.selectedCard = null;
      CW.render();
    } else {
      CW.usePotion(run, index, null);
      CW.afterCombatAction();
    }
  }
  function onEndTurn() {
    var run = CW.run;
    if (!run || run.screen !== 'combat') return;
    CW.selectedCard = null;
    CW.pendingPotion = null;
    CW.endPlayerTurn(run);
    CW.afterCombatAction();
  }
  function bindKeyboard() {
    document.addEventListener('keydown', function (ev) {
      var run = CW.run;
      if (ev.key === 'Escape') {
        CW.selectedCard = null; CW.pendingPotion = null; closeOverlay();
        if (run) CW.render();
        return;
      }
      if (ev.key === 'm' || ev.key === 'M') { CW.toggleMute(); CW.render(); return; }
      if (!run) return;
      if (ev.key === 'd' || ev.key === 'D') { showDeckOverlay(run); return; }
      if (ev.key === 'p' || ev.key === 'P') { showPauseOverlay(); return; }
      if (run.screen !== 'combat') return;
      if (ev.key === ' ') { ev.preventDefault(); onEndTurn(); return; }
      var n = parseInt(ev.key, 10);
      if (n >= 1 && n <= 9 && run.combat.hand[n - 1]) onCardClick(run.combat.hand[n - 1]);
    });
  }
  CW.overlay = overlay;
  CW.closeOverlay = closeOverlay;
  CW.showDeckOverlay = showDeckOverlay;
  CW.showPileOverlay = showPileOverlay;
  CW.showSmithOverlay = showSmithOverlay;
  CW.showRemovalOverlay = showRemovalOverlay;
  CW.showHelpOverlay = showHelpOverlay;
  CW.onCardClick = onCardClick;
  CW.onEnemyClick = onEnemyClick;
  CW.onPotionClick = onPotionClick;
  CW.onEndTurn = onEndTurn;
  CW.bindKeyboard = bindKeyboard;
})();
