/* Juice: floating damage numbers, screen shake, turn banners, hit flashes.
   Combat emits events; this file turns them into motion and sound. */
(function () {
  'use strict';
  var listeners = {};
  function on(name, fn) { (listeners[name] = listeners[name] || []).push(fn); }
  function emit(name, data) {
    (listeners[name] || []).forEach(function (fn) { fn(data); });
  }
  function stageRect() {
    var s = document.getElementById('stage');
    return s ? s.getBoundingClientRect() : { left: 0, top: 0, width: 1280, height: 480 };
  }
  function floatText(text, cls, xFrac, yFrac) {
    var layer = document.getElementById('fxlayer');
    if (!layer) return;
    var r = stageRect();
    var n = CW.el('div', 'dmgnum ' + (cls || ''), text);
    n.style.left = (r.left + r.width * xFrac) + 'px';
    n.style.top = (r.top + r.height * yFrac) + 'px';
    layer.appendChild(n);
    setTimeout(function () { n.remove(); }, 1050);
  }
  function shake() {
    var app = document.getElementById('app');
    if (!app) return;
    app.classList.remove('shake');
    void app.offsetWidth;
    app.classList.add('shake');
  }
  function banner(text) {
    var stage = document.getElementById('stage');
    if (!stage) return;
    var b = CW.el('div', 'banner', CW.esc(text));
    stage.appendChild(b);
    setTimeout(function () { b.remove(); }, 1550);
  }
  function enemyX(run, enemy) {
    var c = run.combat;
    if (!c) return 0.75;
    var alive = c.enemies;
    var idx = alive.indexOf(enemy);
    return 0.62 + idx * 0.17;
  }
  function wireFx() {
    on('damage', function (d) {
      if (CW.run) floatText('-' + d.lost, '', enemyX(CW.run, d.target), 0.34);
      CW.sfx('hit');
    });
    on('heroDamage', function (d) {
      if (d.lost > 0) { floatText('-' + d.lost, 'hurt', 0.2, 0.34); shake(); CW.sfx('hurt'); }
      else if (d.amount > 0) floatText('Blocked!', 'block', 0.2, 0.34);
    });
    on('block', function (d) { floatText('🛡️ +' + d.amount, 'block', 0.2, 0.44); CW.sfx('block'); });
    on('heal', function (d) { floatText('+' + d.amount + ' HP', 'heal', 0.2, 0.3); CW.sfx('heal'); });
    on('playCard', function () { CW.sfx('playCard'); });
    on('death', function () { CW.sfx('death'); });
    on('banner', function (t) { banner(t); });
    on('potion', function () { CW.sfx('potion'); });
    on('victory', function () { CW.sfx('victory'); });
    on('defeat', function () { CW.sfx('defeat'); });
  }
  CW.on = on;
  CW.emit = emit;
  CW.floatText = floatText;
  CW.shake = shake;
  CW.banner = banner;
  CW.wireFx = wireFx;
})();
