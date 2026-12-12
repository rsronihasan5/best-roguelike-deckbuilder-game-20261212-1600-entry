/* Synthesized WebAudio: card snaps, hits, coins, and a slow lantern drone.
   No audio files; everything is oscillators and filtered noise. Mutable. */
(function () {
  'use strict';
  var ctx = null, master = null, muted = false, musicTimer = null;
  function ensureCtx() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.5;
    master.connect(ctx.destination);
    return ctx;
  }
  function tone(freq, dur, type, vol, slideTo) {
    if (!ensureCtx()) return;
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
    g.gain.setValueAtTime(vol || 0.2, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.connect(g); g.connect(master);
    o.start(); o.stop(ctx.currentTime + dur);
  }
  function noise(dur, vol, freq) {
    if (!ensureCtx()) return;
    var len = Math.floor(ctx.sampleRate * dur);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = ctx.createBufferSource(); src.buffer = buf;
    var filter = ctx.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = freq || 900;
    var g = ctx.createGain(); g.gain.value = vol || 0.25;
    src.connect(filter); filter.connect(g); g.connect(master);
    src.start();
  }
  var SFX = {
    playCard: function () { noise(0.12, 0.2, 2400); tone(660, 0.1, 'triangle', 0.12, 880); },
    hit: function () { noise(0.16, 0.35, 500); tone(140, 0.18, 'sawtooth', 0.16, 70); },
    hurt: function () { tone(220, 0.25, 'sawtooth', 0.18, 110); },
    block: function () { tone(420, 0.14, 'square', 0.1, 300); noise(0.08, 0.12, 1600); },
    coin: function () { tone(1180, 0.09, 'square', 0.08); setTimeout(function () { tone(1560, 0.14, 'square', 0.08); }, 70); },
    heal: function () { tone(523, 0.3, 'sine', 0.14, 784); },
    death: function () { tone(320, 0.5, 'triangle', 0.2, 60); noise(0.4, 0.2, 300); },
    victory: function () { [523, 659, 784, 1046].forEach(function (f, i) { setTimeout(function () { tone(f, 0.35, 'triangle', 0.16); }, i * 130); }); },
    defeat: function () { [392, 330, 262, 196].forEach(function (f, i) { setTimeout(function () { tone(f, 0.45, 'triangle', 0.16); }, i * 200); }); },
    click: function () { tone(840, 0.05, 'triangle', 0.08); },
    potion: function () { tone(500, 0.22, 'sine', 0.14, 990); }
  };
  function startMusic() {
    if (musicTimer || !ensureCtx()) return;
    var scale = [220, 261.6, 293.7, 329.6, 392, 440];
    var step = 0;
    musicTimer = setInterval(function () {
      if (muted) return;
      tone(scale[step % scale.length] / 2, 1.6, 'sine', 0.05);
      if (step % 4 === 0) tone(scale[(step / 4) % scale.length], 1.2, 'triangle', 0.035);
      step++;
    }, 1400);
  }
  function toggleMute() {
    muted = !muted;
    if (master) master.gain.value = muted ? 0 : 0.5;
    return muted;
  }
  CW.sfx = function (name) { if (SFX[name]) SFX[name](); };
  CW.startMusic = startMusic;
  CW.toggleMute = toggleMute;
  CW.isMuted = function () { return muted; };
})();
