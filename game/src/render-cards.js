/* Card faces and the hand bar: energy orb, draw/discard/exhaust piles, log. */
(function () {
  'use strict';
  function cardElement(inst, opts) {
    opts = opts || {};
    var s = CW.cardStats(inst);
    var card = CW.el('div', 'card rarity-' + s.rarity + ' type-' + s.type + (opts.cls ? ' ' + opts.cls : ''));
    card.innerHTML =
      '<div class="cost">' + (opts.cost !== undefined ? opts.cost : s.cost) + '</div>' +
      '<div class="cname">' + CW.esc(s.name) + (inst.up ? ' <span class="upg">+</span>' : '') + '</div>' +
      '<div class="cart">' + CW.cardArtSvg(s) + '</div>' +
      '<div class="ctype">' + s.type + ' · ' + s.rarity + '</div>' +
      '<div class="ctext">' + CW.cardText(inst) + '</div>';
    if (opts.onclick) card.onclick = opts.onclick;
    return card;
  }
  function pileElement(id, glyph, label, count, onclick) {
    var pile = CW.el('div', 'pilebtn');
    pile.id = id;
    pile.innerHTML = '<div class="pileart">' + glyph + '</div><div class="pilelabel">' + label + ' <b>' + count + '</b></div>';
    if (onclick) pile.onclick = onclick;
    return pile;
  }
  function renderHand(run) {
    var bar = document.getElementById('handbar');
    bar.innerHTML = '';
    var c = run.combat;
    if (!c || run.screen !== 'combat') return;
    bar.appendChild(pileElement('drawpile', '🂠', 'Draw', c.drawPile.length, function () {
      CW.showPileOverlay('Draw pile (shuffled order hidden)', c.drawPile, true);
    }));
    var orb = CW.el('div', 'energyorb',
      '<div class="enum">' + c.energy + '/' + c.maxEnergy + '</div><div class="elab">ENERGY</div>');
    bar.appendChild(orb);
    var hand = CW.el('div', 'hand');
    c.hand.forEach(function (inst, i) {
      var playable = CW.canPlay(run, inst);
      var cls = (playable ? 'playable' : 'unplayable') + (CW.selectedCard === inst ? ' selected' : '');
      var card = cardElement(inst, {
        cls: cls, cost: CW.cardCost(run, inst),
        onclick: function () { CW.onCardClick(inst); }
      });
      card.title = 'Key ' + (i + 1) + ' — ' + CW.CARDS[inst.id].name;
      hand.appendChild(card);
    });
    if (!c.hand.length) hand.appendChild(CW.el('div', '', '<span style="opacity:.7">Your hand is empty — end the turn.</span>'));
    bar.appendChild(hand);
    var endBtn = CW.el('button', 'bigbtn', 'End Turn ⏭');
    endBtn.id = 'endturn';
    endBtn.onclick = function () { CW.onEndTurn(); };
    bar.appendChild(endBtn);
    bar.appendChild(pileElement('discardpile', '🗑️', 'Discard', c.discardPile.length, function () {
      CW.showPileOverlay('Discard pile', c.discardPile, false);
    }));
    bar.appendChild(pileElement('exhaustpile', '🔥', 'Exhaust', c.exhaustPile.length, function () {
      CW.showPileOverlay('Exhausted this combat', c.exhaustPile, false);
    }));
    var log = CW.el('div', 'logbox');
    log.innerHTML = run.log.slice(-6).map(function (l) { return '<div>' + CW.esc(l) + '</div>'; }).join('');
    bar.appendChild(log);
  }
  CW.cardElement = cardElement;
  CW.renderHand = renderHand;
})();
