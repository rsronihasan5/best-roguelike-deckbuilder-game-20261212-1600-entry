/* The branching route map: SVG nodes and paths, reachable rooms glowing. */
(function () {
  'use strict';
  var KIND_FILL = { combat: '#8a3b2e', elite: '#5e2a72', shop: '#2e6e5e', rest: '#a86f1d', event: '#33566e', treasure: '#8a7420', boss: '#7a1420' };
  function nodeXY(node) {
    return { x: 70 + node.col * 127, y: 30 + (CW.MAP_FLOORS - 1 - node.floor) * 36 };
  }
  function renderMap(run, stage) {
    var wrap = CW.el('div', 'mapwrap');
    var actNames = { 1: 'Act I — The Flooded Vestry', 2: 'Act II — The Bell Foundry', 3: 'Act III — The Dark Above' };
    wrap.appendChild(CW.el('h2', '', '🗺️ ' + actNames[run.act] + ' — choose your road'));
    var reachable = CW.reachableNodes(run).map(function (n) { return n.id; });
    var height = 30 + CW.MAP_FLOORS * 36;
    var svg = '<svg width="900" height="' + height + '" viewBox="0 0 900 ' + height + '">';
    run.map.floors.forEach(function (row) {
      row.forEach(function (node) {
        var a = nodeXY(node);
        node.next.forEach(function (nextId) {
          var b = nodeXY(CW.nodeById(run.map, nextId));
          var hot = run.currentNode === node.id && reachable.indexOf(nextId) >= 0;
          svg += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y +
            '" stroke="' + (hot ? '#ffd95e' : 'rgba(242,230,207,.4)') + '" stroke-width="' + (hot ? 4 : 2.5) +
            '" stroke-dasharray="' + (hot ? '0' : '6 5') + '"/>';
        });
      });
    });
    run.map.floors.forEach(function (row) {
      row.forEach(function (node) {
        var p = nodeXY(node);
        var cls = 'node' + (reachable.indexOf(node.id) >= 0 ? ' reachable' : '') +
          (run.visited[node.id] ? ' done' : '') + (run.currentNode === node.id ? ' current' : '');
        var r = node.kind === 'boss' ? 30 : node.kind === 'elite' ? 24 : 21;
        svg += '<g class="' + cls + '" data-node="' + node.id + '">' +
          '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + r + '" fill="' + KIND_FILL[node.kind] + '"/>' +
          '<text x="' + p.x + '" y="' + (p.y + 1) + '">' + CW.KIND_GLYPH[node.kind] + '</text>' +
          '<title>' + CW.KIND_LABEL[node.kind] + ' — floor ' + (node.floor + 1) + '</title></g>';
      });
    });
    svg += '</svg>';
    var scroll = CW.el('div', 'mapscroll', svg);
    wrap.appendChild(scroll);
    var legend = CW.el('div', 'maplegend');
    legend.innerHTML = Object.keys(CW.KIND_GLYPH).map(function (k) {
      return '<span>' + CW.KIND_GLYPH[k] + ' ' + CW.KIND_LABEL[k] + '</span>';
    }).join('') + '<span>✨ glowing = reachable</span>';
    wrap.appendChild(legend);
    stage.appendChild(wrap);
    scroll.scrollTop = scroll.scrollHeight;
    wrap.querySelectorAll('.node.reachable').forEach(function (g) {
      g.addEventListener('click', function () { CW.onNodeClick(g.getAttribute('data-node')); });
    });
  }
  CW.renderMap = renderMap;
})();
