/* Save/continue: the run (minus its RNG closure) persists in localStorage. */
(function () {
  'use strict';
  var KEY = 'cinderward-save';
  function saveRun(run) {
    if (!run || run.screen === 'victory' || run.screen === 'defeat') return;
    var data = {
      seedWord: run.seedWord, ascension: run.ascension, act: run.act, floor: run.floor,
      hp: run.hp, maxHp: run.maxHp, gold: run.gold,
      deck: run.deck, relics: run.relics, potions: run.potions, potionSlots: run.potionSlots,
      map: run.map, currentNode: run.currentNode, visited: run.visited,
      stats: run.stats, phoenixUsed: run.phoenixUsed, removalsBought: run.removalsBought,
      rngState: run.rngState || 0
    };
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* ignore */ }
  }
  function hasSave() {
    try { return !!localStorage.getItem(KEY); } catch (e) { return false; }
  }
  function loadRun() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var d = JSON.parse(raw);
      var run = CW.newRun(d.seedWord, d.ascension);
      Object.keys(d).forEach(function (k) { run[k] = d[k]; });
      run.rng = CW.makeRng(CW.hashSeedWord(d.seedWord + ':act' + d.act + ':floor' + d.floor));
      run.screen = 'map';
      run.combat = null;
      return run;
    } catch (e) { return null; }
  }
  function clearSave() {
    try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  }
  CW.saveRun = saveRun;
  CW.hasSave = hasSave;
  CW.loadRun = loadRun;
  CW.clearSave = clearSave;
})();
