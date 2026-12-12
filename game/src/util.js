/* Small DOM and formatting helpers shared by every renderer. */
(function () {
  'use strict';
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function roman(n) {
    var table = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']], out = '';
    for (var i = 0; i < table.length; i++) while (n >= table[i][0]) { out += table[i][1]; n -= table[i][0]; }
    return out;
  }
  /* Procedural card art: a lantern-lit SVG scene tinted per card, drawn in code. */
  function cardArtSvg(card) {
    var hue = card.hue, glyph = card.glyph;
    return '<svg viewBox="0 0 120 72" preserveAspectRatio="none">' +
      '<defs><linearGradient id="g' + card.id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="hsl(' + hue + ',55%,30%)"/>' +
      '<stop offset="1" stop-color="hsl(' + ((hue + 40) % 360) + ',65%,14%)"/></linearGradient></defs>' +
      '<rect width="120" height="72" fill="url(#g' + card.id + ')"/>' +
      '<circle cx="92" cy="16" r="9" fill="hsl(45,95%,72%)" opacity=".9"/>' +
      '<path d="M0 58 L28 34 L52 52 L78 30 L120 56 L120 72 L0 72 Z" fill="rgba(0,0,0,.42)"/>' +
      '<text x="60" y="50" font-size="34" text-anchor="middle">' + glyph + '</text></svg>';
  }
  CW.el = el; CW.esc = esc; CW.clamp = clamp; CW.roman = roman; CW.cardArtSvg = cardArtSvg;
})();
