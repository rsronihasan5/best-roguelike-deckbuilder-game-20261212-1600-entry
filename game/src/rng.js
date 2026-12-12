/* Seeded RNG (mulberry32) so every run is reproducible from its seed word. */
window.CW = window.CW || {};
(function () {
  'use strict';
  function hashSeedWord(word) {
    var h = 2166136261;
    for (var i = 0; i < word.length; i++) { h ^= word.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function makeRng(seed) {
    var a = seed >>> 0;
    return {
      next: function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      },
      int: function (lo, hi) { return lo + Math.floor(this.next() * (hi - lo + 1)); },
      pick: function (arr) { return arr[Math.floor(this.next() * arr.length)]; },
      chance: function (p) { return this.next() < p; },
      shuffle: function (arr) {
        for (var i = arr.length - 1; i > 0; i--) {
          var j = Math.floor(this.next() * (i + 1));
          var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
        }
        return arr;
      },
      weighted: function (pairs) {
        var total = 0, i;
        for (i = 0; i < pairs.length; i++) total += pairs[i][1];
        var roll = this.next() * total;
        for (i = 0; i < pairs.length; i++) { roll -= pairs[i][1]; if (roll <= 0) return pairs[i][0]; }
        return pairs[pairs.length - 1][0];
      }
    };
  }
  CW.hashSeedWord = hashSeedWord;
  CW.makeRng = makeRng;
})();
