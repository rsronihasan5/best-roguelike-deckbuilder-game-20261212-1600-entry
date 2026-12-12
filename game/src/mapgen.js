/* Branching route map per act: 15 floors of nodes wired so every path reaches
   the boss. Node kinds: combat, elite, shop, rest, event, treasure, boss. */
(function () {
  'use strict';
  var FLOORS = 15, WIDTH = 7;
  var KIND_GLYPH = { combat: '⚔️', elite: '💀', shop: '🛒', rest: '🔥', event: '❓', treasure: '🎁', boss: '👑' };
  var KIND_LABEL = { combat: 'Combat', elite: 'Elite', shop: 'Shop', rest: 'Rest site', event: 'Unknown', treasure: 'Treasure', boss: 'Boss' };
  function pickKind(rng, floor) {
    if (floor === 0) return 'combat';
    if (floor === 8) return 'treasure';
    if (floor === FLOORS - 2) return 'rest';
    return rng.weighted([['combat', 46], ['event', 20], ['elite', 9], ['rest', 11], ['shop', 9], ['treasure', 5]]);
  }
  function generateMap(rng, act) {
    var floors = [], f, i;
    for (f = 0; f < FLOORS - 1; f++) {
      var count = f === 0 ? 3 : rng.int(2, 4);
      var cols = rng.shuffle([0, 1, 2, 3, 4, 5, 6].slice()).slice(0, count).sort(function (a, b) { return a - b; });
      var row = cols.map(function (col) {
        return { id: 'a' + act + 'f' + f + 'c' + col, floor: f, col: col, kind: pickKind(rng, f), next: [] };
      });
      floors.push(row);
    }
    var boss = { id: 'a' + act + 'boss', floor: FLOORS - 1, col: 3, kind: 'boss', next: [] };
    floors.push([boss]);
    /* Wire each node to 1-2 nodes on the next floor within reach, then repair
       orphans so the whole map stays connected to the boss. */
    for (f = 0; f < FLOORS - 1; f++) {
      var cur = floors[f], nxt = floors[f + 1];
      cur.forEach(function (node) {
        var near = nxt.filter(function (n) { return Math.abs(n.col - node.col) <= 2; });
        if (!near.length) near = [nxt.reduce(function (a, b) {
          return Math.abs(b.col - node.col) < Math.abs(a.col - node.col) ? b : a;
        })];
        rng.shuffle(near);
        var links = rng.chance(0.45) && near.length > 1 ? 2 : 1;
        for (i = 0; i < links; i++) if (node.next.indexOf(near[i].id) < 0) node.next.push(near[i].id);
      });
      nxt.forEach(function (node) {
        var hasParent = cur.some(function (n) { return n.next.indexOf(node.id) >= 0; });
        if (!hasParent) {
          var parent = cur.reduce(function (a, b) {
            return Math.abs(b.col - node.col) < Math.abs(a.col - node.col) ? b : a;
          });
          parent.next.push(node.id);
        }
      });
    }
    return { act: act, floors: floors, bossId: boss.id };
  }
  function nodeById(map, id) {
    for (var f = 0; f < map.floors.length; f++)
      for (var i = 0; i < map.floors[f].length; i++)
        if (map.floors[f][i].id === id) return map.floors[f][i];
    return null;
  }
  function reachableNodes(run) {
    if (!run.currentNode) return run.map.floors[0].slice();
    var cur = nodeById(run.map, run.currentNode);
    return cur ? cur.next.map(function (id) { return nodeById(run.map, id); }) : [];
  }
  CW.generateMap = generateMap;
  CW.nodeById = nodeById;
  CW.reachableNodes = reachableNodes;
  CW.KIND_GLYPH = KIND_GLYPH;
  CW.KIND_LABEL = KIND_LABEL;
  CW.MAP_FLOORS = FLOORS;
})();
