/* Run score and meta progression: ascension unlocks persist between runs. */
(function () {
  'use strict';
  function runScore(run, victory) {
    var s = run.stats;
    var lines = [
      ['Floors climbed', run.floor * 10],
      ['Combats won', s.combatsWon * 25],
      ['Elites slain', s.elitesSlain * 60],
      ['Bosses slain', s.bossesSlain * 200],
      ['Cards in deck', run.deck.length * 5],
      ['Relics held', run.relics.length * 40],
      ['Gold held', Math.floor(run.gold / 2)],
      ['Ascension bonus', run.ascension * 150]
    ];
    if (victory) lines.push(['🏆 The spire is lit', 500]);
    var total = lines.reduce(function (a, l) { return a + l[1]; }, 0);
    return { lines: lines, total: total };
  }
  function loadMeta() {
    try {
      var raw = localStorage.getItem('cinderward-meta');
      if (raw) return JSON.parse(raw);
    } catch (e) { /* storage unavailable: fresh meta */ }
    return { runs: 0, wins: 0, bestScore: 0, ascensionUnlocked: 0 };
  }
  function recordRunEnd(run, victory) {
    var meta = loadMeta();
    var score = runScore(run, victory).total;
    meta.runs++;
    if (victory) {
      meta.wins++;
      if (run.ascension >= meta.ascensionUnlocked && meta.ascensionUnlocked < 10) meta.ascensionUnlocked++;
    }
    if (score > meta.bestScore) meta.bestScore = score;
    try { localStorage.setItem('cinderward-meta', JSON.stringify(meta)); } catch (e) { /* ignore */ }
    return meta;
  }
  CW.runScore = runScore;
  CW.loadMeta = loadMeta;
  CW.recordRunEnd = recordRunEnd;
})();
