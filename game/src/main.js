/* Cinderward controller: screen flow from title through 3 acts to the ending.
   Every room transition funnels through enterNode / leaveRoom so saving,
   scoring and act progression stay consistent. */
(function () {
  'use strict';
  function render() {
    var run = CW.run;
    CW.renderHud(run);
    var stage = document.getElementById('stage');
    stage.innerHTML = '';
    CW.drawBackdrop(run ? run.act : 1);
    if (!run) CW.renderTitle(stage);
    else if (run.screen === 'map') CW.renderMap(run, stage);
    else if (run.screen === 'combat') CW.renderCombat(run, stage);
    else if (run.screen === 'reward') CW.renderReward(run, stage);
    else if (run.screen === 'shop') CW.renderShop(run, stage);
    else if (run.screen === 'rest') CW.renderRest(run, stage);
    else if (run.screen === 'event') CW.renderEvent(run, stage);
    else if (run.screen === 'victory') CW.renderEnd(run, stage, true);
    else if (run.screen === 'defeat') CW.renderEnd(run, stage, false);
    if (run && run.screen === 'combat') CW.renderHand(run);
    else document.getElementById('handbar').innerHTML = '';
  }
  function beginRun(seedWord, ascension) {
    var run = CW.newRun(seedWord, ascension);
    run.map = CW.generateMap(run.rng, 1);
    CW.run = run;
    CW.selectedCard = null;
    CW.pendingPotion = null;
    CW.log(run, '🏮 The descent begins. Seed "' + seedWord + '".');
    CW.saveRun(run);
    render();
  }
  function onStartRun() {
    var seedInput = document.getElementById('seedinput');
    var ascInput = document.getElementById('ascinput');
    var seed = seedInput && seedInput.value.trim()
      ? seedInput.value.trim()
      : 'lantern-' + Math.floor(Math.random() * 89999 + 10000);
    var asc = ascInput ? CW.clamp(parseInt(ascInput.value, 10) || 0, 0, 10) : 0;
    CW.sfx('click');
    CW.startMusic();
    beginRun(seed, asc);
  }
  function onContinueRun() {
    var run = CW.loadRun();
    if (run) { CW.run = run; render(); }
  }
  function onBackToTitle() {
    if (CW.run && CW.run.screen !== 'victory' && CW.run.screen !== 'defeat') CW.saveRun(CW.run);
    CW.run = null;
    render();
  }
  function enterNode(nodeId) {
    var run = CW.run;
    var node = CW.nodeById(run.map, nodeId);
    if (!node) return;
    run.currentNode = nodeId;
    run.visited[nodeId] = true;
    run.floor = (run.act - 1) * CW.MAP_FLOORS + node.floor + 1;
    CW.sfx('click');
    if (node.kind === 'combat' || node.kind === 'elite' || node.kind === 'boss') {
      run.screen = 'combat';
      CW.startCombat(run, node.kind);
    } else if (node.kind === 'shop') {
      run.screen = 'shop';
      run.shopStock = CW.stockShop(run);
    } else if (node.kind === 'rest') {
      run.screen = 'rest';
    } else if (node.kind === 'event') {
      run.screen = 'event';
      run.eventState = { event: run.rng.pick(CW.EVENTS), result: null };
    } else if (node.kind === 'treasure') {
      run.screen = 'reward';
      run.pendingReward = CW.treasureReward(run);
      CW.sfx('coin');
    }
    CW.saveRun(run);
    render();
  }
  function onNodeClick(nodeId) {
    var reachable = CW.reachableNodes(CW.run).map(function (n) { return n.id; });
    if (reachable.indexOf(nodeId) >= 0) enterNode(nodeId);
  }
  function afterCombatAction() {
    var run = CW.run;
    if (!run) return;
    if (run.screen === 'defeat') {
      CW.recordRunEnd(run, false);
      CW.clearSave();
      render();
      return;
    }
    if (run.combat && run.combat.over && run.screen === 'combat') {
      var kind = run.combat.kind;
      run.pendingReward = CW.combatReward(run, kind);
      run.screen = 'reward';
      CW.sfx('coin');
    }
    render();
  }
  function advanceAfterRoom() {
    var run = CW.run;
    var node = CW.nodeById(run.map, run.currentNode);
    if (node && node.kind === 'boss') {
      if (run.act >= 3) {
        run.screen = 'victory';
        CW.recordRunEnd(run, true);
        CW.clearSave();
        render();
        return;
      }
      run.act++;
      run.map = CW.generateMap(run.rng, run.act);
      run.currentNode = null;
      run.visited = {};
      CW.log(run, '🗺️ Act ' + CW.roman(run.act) + ' begins.');
      CW.banner('ACT ' + CW.roman(run.act));
    }
    run.screen = 'map';
    CW.saveRun(run);
    render();
  }
  function onRewardPick(inst) {
    var run = CW.run;
    if (inst) {
      run.deck.push(inst);
      CW.log(run, '🂠 Added ' + CW.CARDS[inst.id].name + (inst.up ? '+' : '') + ' to the deck.');
      CW.sfx('playCard');
    }
    run.pendingReward = null;
    run.combat = null;
    advanceAfterRoom();
  }
  function onLeaveRoom() { advanceAfterRoom(); }
  function onBuy(item) {
    if (CW.buyItem(CW.run, item)) CW.sfx('coin');
    render();
  }
  function onRemovePick(uid) {
    if (CW.removeCard(CW.run, uid)) CW.sfx('coin');
    render();
  }
  function onRestHeal() {
    CW.restHeal(CW.run);
    CW.sfx('heal');
    advanceAfterRoom();
  }
  function onSmithPick(uid) {
    CW.smithCard(CW.run, uid);
    CW.sfx('block');
    advanceAfterRoom();
  }
  function onEventChoice(choice) {
    var run = CW.run;
    run.eventState.result = CW.applyEventChoice(run, choice.apply);
    CW.sfx('click');
    render();
  }
  CW.render = render;
  CW.beginRun = beginRun;
  CW.onStartRun = onStartRun;
  CW.onContinueRun = onContinueRun;
  CW.onBackToTitle = onBackToTitle;
  CW.onNodeClick = onNodeClick;
  CW.afterCombatAction = afterCombatAction;
  CW.onRewardPick = onRewardPick;
  CW.onLeaveRoom = onLeaveRoom;
  CW.onBuy = onBuy;
  CW.onRemovePick = onRemovePick;
  CW.onRestHeal = onRestHeal;
  CW.onSmithPick = onSmithPick;
  CW.onEventChoice = onEventChoice;
  document.addEventListener('DOMContentLoaded', function () {
    CW.wireFx();
    CW.bindKeyboard();
    if (CW.setupShotScene && CW.setupShotScene()) return;
    render();
  });
})();
