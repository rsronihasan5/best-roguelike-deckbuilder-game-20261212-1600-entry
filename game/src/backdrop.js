/* Painted backdrop on canvas: flooded spire arches, lanterns, drifting embers.
   Tint shifts per act; drawn once per screen, embers animate cheaply. */
(function () {
  'use strict';
  var ACT_TINT = { 1: [16, 52, 62], 2: [58, 34, 22], 3: [34, 24, 58] };
  var embers = [], raf = null;
  function drawBackdrop(act) {
    var canvas = document.getElementById('backdrop');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var W = canvas.width, H = canvas.height;
    var tint = ACT_TINT[act] || ACT_TINT[1];
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, 'rgb(' + tint[0] + ',' + tint[1] + ',' + tint[2] + ')');
    grad.addColorStop(0.7, '#0a1a20');
    grad.addColorStop(1, '#050d10');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    /* Moon and halo */
    var moon = ctx.createRadialGradient(1080, 110, 8, 1080, 110, 150);
    moon.addColorStop(0, 'rgba(255,233,176,.95)');
    moon.addColorStop(0.25, 'rgba(255,201,94,.35)');
    moon.addColorStop(1, 'rgba(255,201,94,0)');
    ctx.fillStyle = moon;
    ctx.fillRect(900, 0, 380, 300);
    /* Spire arches, three depths */
    for (var depth = 0; depth < 3; depth++) {
      var baseY = H - depth * 46, alpha = 0.32 + depth * 0.24, w = 190 - depth * 34;
      ctx.fillStyle = 'rgba(4,12,16,' + alpha + ')';
      for (var x = -40 + depth * 70; x < W + w; x += w + 56) {
        ctx.beginPath();
        ctx.moveTo(x, baseY);
        ctx.lineTo(x, baseY - 330 + depth * 40);
        ctx.quadraticCurveTo(x + w / 2, baseY - 460 + depth * 40, x + w, baseY - 330 + depth * 40);
        ctx.lineTo(x + w, baseY);
        ctx.lineTo(x + w - 26, baseY);
        ctx.lineTo(x + w - 26, baseY - 310 + depth * 40);
        ctx.quadraticCurveTo(x + w / 2, baseY - 410 + depth * 40, x + 26, baseY - 310 + depth * 40);
        ctx.lineTo(x + 26, baseY);
        ctx.closePath();
        ctx.fill();
      }
    }
    /* Floodwater sheen */
    var water = ctx.createLinearGradient(0, H - 130, 0, H);
    water.addColorStop(0, 'rgba(70,150,170,0)');
    water.addColorStop(1, 'rgba(70,150,170,.28)');
    ctx.fillStyle = water;
    ctx.fillRect(0, H - 130, W, 130);
    /* Hanging lanterns */
    for (var i = 0; i < 9; i++) {
      var lx = 70 + i * 142, ly = 66 + ((i * 53) % 90);
      ctx.strokeStyle = 'rgba(0,0,0,.6)';
      ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, ly); ctx.stroke();
      var glow = ctx.createRadialGradient(lx, ly + 14, 2, lx, ly + 14, 44);
      glow.addColorStop(0, 'rgba(255,214,120,.95)');
      glow.addColorStop(1, 'rgba(255,160,40,0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(lx, ly + 14, 44, 0, 7); ctx.fill();
      ctx.fillStyle = '#8a5a1d';
      ctx.beginPath(); ctx.arc(lx, ly + 13, 11, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffd95e';
      ctx.fillRect(lx - 5, ly + 5, 10, 16);
    }
    seedEmbers(W, H);
  }
  function seedEmbers(W, H) {
    embers = [];
    for (var i = 0; i < 46; i++) embers.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.4, s: 0.2 + Math.random() * 0.6 });
  }
  function animateEmbers() {
    var canvas = document.getElementById('backdrop');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    function frame() {
      embers.forEach(function (e) {
        e.y -= e.s; e.x += Math.sin(e.y / 40) * 0.4;
        if (e.y < -4) { e.y = canvas.height + 4; e.x = Math.random() * canvas.width; }
        ctx.fillStyle = 'rgba(255,190,90,.75)';
        ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, 7); ctx.fill();
      });
      raf = requestAnimationFrame(frame);
    }
    if (!raf) frame();
  }
  CW.drawBackdrop = drawBackdrop;
  CW.animateEmbers = animateEmbers;
})();
