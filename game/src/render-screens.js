/* Non-combat screens: title, reward draft, shop, rest, event, win and lose. */
(function () {
  'use strict';
  function panel(stage, html) {
    var wrap = CW.el('div', 'titlewrap');
    var p = CW.el('div', 'panel', html);
    wrap.appendChild(p);
    stage.appendChild(wrap);
    return p;
  }
  function renderTitle(stage) {
    var meta = CW.loadMeta();
    var wrap = CW.el('div', 'titlewrap');
    wrap.innerHTML =
      '<div class="gametitle">CINDERWARD</div>' +
      '<div class="subtitle">🏮 A roguelike deckbuilder descent into the flooded spire 🏮</div>' +
      '<div class="subtitle" style="font-size:16px">Build your deck card by card. Read enemy intents. ' +
      'Choose your road through 3 acts — and relight the Last Lantern.</div>';
    var cards = CW.el('div', 'titlecards');
    ['lantern-nova', 'mirror-guard', 'serpent-fang'].forEach(function (id) {
      cards.appendChild(CW.cardElement(CW.cardInst(id, true)));
    });
    wrap.appendChild(cards);
    var btns = CW.el('div', 'menubtns');
    var start = CW.el('button', 'bigbtn', '▶ Begin the Descent');
    start.onclick = function () { CW.onStartRun(); };
    btns.appendChild(start);
    if (CW.hasSave()) {
      var cont = CW.el('button', 'ghostbtn', '↩ Continue Run');
      cont.onclick = function () { CW.onContinueRun(); };
      btns.appendChild(cont);
    }
    var how = CW.el('button', 'ghostbtn', '📖 How to Play');
    how.onclick = function () { CW.showHelpOverlay(); };
    btns.appendChild(how);
    wrap.appendChild(btns);
    var seedRow = CW.el('div', 'seedrow');
    seedRow.innerHTML = '<label>Seed <input id="seedinput" placeholder="random" maxlength="24"></label>' +
      '<label>Ascension <input id="ascinput" type="number" min="0" max="' + meta.ascensionUnlocked +
      '" value="0" style="width:64px"></label>' +
      '<span>Runs ' + meta.runs + ' · Wins ' + meta.wins + ' · Best score ' + meta.bestScore +
      ' · Ascension unlocked ' + meta.ascensionUnlocked + '</span>';
    wrap.appendChild(seedRow);
    stage.appendChild(wrap);
  }
  function renderReward(run, stage) {
    var r = run.pendingReward;
    var p = panel(stage, '<h1>🏆 Victory!</h1><p>You gain <b style="color:#ffd95e">🪙 ' + r.gold + ' gold</b>' +
      (r.relic ? ' and the relic <b>' + CW.RELICS[r.relic].glyph + ' ' + CW.RELICS[r.relic].name + '</b> (' + CW.RELICS[r.relic].text + ')' : '') +
      (r.potion ? ' and a <b>' + CW.POTIONS[r.potion].glyph + ' ' + CW.POTIONS[r.potion].name + '</b>' : '') +
      (r.bossBonus ? '<br>👑 ' + r.bossBonus : '') + '</p>' +
      (r.cards.length ? '<h2>Choose a card for your deck — or skip</h2>' : ''));
    if (r.cards.length) {
      var row = CW.el('div', 'rewardrow');
      r.cards.forEach(function (inst) {
        row.appendChild(CW.cardElement(inst, { onclick: function () { CW.onRewardPick(inst); } }));
      });
      p.appendChild(row);
      var skip = CW.el('button', 'ghostbtn', 'Skip — keep the deck lean');
      skip.onclick = function () { CW.onRewardPick(null); };
      p.appendChild(skip);
    } else {
      var go = CW.el('button', 'bigbtn', 'Climb On ▶');
      go.onclick = function () { CW.onRewardPick(null); };
      p.appendChild(go);
    }
  }
  function renderShop(run, stage) {
    var p = panel(stage, '<h1>🛒 The Flooded Market</h1><p>"Everything must go, keeper. The water is rising." ' +
      'You hold <b style="color:#ffd95e">🪙 ' + run.gold + '</b>.</p>');
    var grid = CW.el('div', 'shopgrid');
    run.shopStock.items.forEach(function (item) {
      var cell = CW.el('div', 'shopitem' + (item.sold ? ' sold' : ''));
      if (item.kind === 'card') {
        cell.appendChild(CW.cardElement(item.card, { onclick: function () { CW.onBuy(item); } }));
      } else if (item.kind === 'relic') {
        var box = CW.el('div', 'card rarity-rare', '<div class="cname">' + CW.RELICS[item.id].name + '</div>' +
          '<div class="cart" style="font-size:44px;text-align:center;line-height:66px">' + CW.RELICS[item.id].glyph + '</div>' +
          '<div class="ctype">relic</div><div class="ctext">' + CW.RELICS[item.id].text + '</div>');
        box.onclick = function () { CW.onBuy(item); };
        cell.appendChild(box);
      } else {
        var pot = CW.el('div', 'card rarity-uncommon', '<div class="cname">' + CW.POTIONS[item.id].name + '</div>' +
          '<div class="cart" style="font-size:44px;text-align:center;line-height:66px">' + CW.POTIONS[item.id].glyph + '</div>' +
          '<div class="ctype">potion</div><div class="ctext">' + CW.POTIONS[item.id].text + '</div>');
        pot.onclick = function () { CW.onBuy(item); };
        cell.appendChild(pot);
      }
      cell.appendChild(CW.el('div', 'price', item.sold ? 'SOLD' : '🪙 ' + item.price));
      grid.appendChild(cell);
    });
    p.appendChild(grid);
    var removeBtn = CW.el('button', 'ghostbtn',
      '🗑️ Remove a card from your deck — 🪙 ' + run.shopStock.removalPrice);
    removeBtn.onclick = function () { CW.showRemovalOverlay(run); };
    p.appendChild(removeBtn);
    p.appendChild(CW.el('span', '', ' &nbsp; '));
    var leave = CW.el('button', 'bigbtn', 'Leave ▶');
    leave.onclick = function () { CW.onLeaveRoom(); };
    p.appendChild(leave);
  }
  function renderRest(run, stage) {
    var p = panel(stage, '<h1>🔥 Rest Site</h1><p>A dry ledge, a small fire, a moment to breathe. ' +
      'HP <b>' + run.hp + '/' + run.maxHp + '</b>.</p>');
    var healBtn = CW.el('button', 'bigbtn', '😴 Rest — heal ' + Math.round(run.maxHp * 0.3) + ' HP');
    healBtn.onclick = function () { CW.onRestHeal(); };
    p.appendChild(healBtn);
    p.appendChild(CW.el('span', '', ' &nbsp; '));
    var smithBtn = CW.el('button', 'ghostbtn', '⚒️ Smith — upgrade a card');
    smithBtn.onclick = function () { CW.showSmithOverlay(run); };
    p.appendChild(smithBtn);
  }
  function renderEvent(run, stage) {
    var ev = run.eventState.event;
    var p = panel(stage, '<div class="eventart">' + ev.glyph + '</div><h1>' + CW.esc(ev.title) + '</h1><p>' + CW.esc(ev.body) + '</p>');
    if (run.eventState.result) {
      p.appendChild(CW.el('p', '', '<b>' + CW.esc(run.eventState.result) + '</b>'));
      var go = CW.el('button', 'bigbtn', 'Climb On ▶');
      go.onclick = function () { CW.onLeaveRoom(); };
      p.appendChild(go);
    } else {
      ev.choices.forEach(function (choice) {
        var btn = CW.el('button', 'choicebtn', CW.esc(choice.label));
        btn.onclick = function () { CW.onEventChoice(choice); };
        p.appendChild(btn);
      });
    }
  }
  function renderEnd(run, stage, victory) {
    var score = CW.runScore(run, victory);
    var meta = CW.loadMeta();
    var rows = score.lines.map(function (l) {
      return '<tr><td>' + l[0] + '</td><td>' + l[1] + '</td></tr>';
    }).join('');
    var p = panel(stage,
      '<h1>' + (victory ? '🏮 THE SPIRE IS LIT!' : '🌑 Your lantern gutters out…') + '</h1>' +
      '<p>' + (victory
        ? 'The Last Lantern bows its flame to yours. Dawn finds the floodwaters receding, and every bell in the spire rings once, softly, for you.'
        : 'The dark keeps what it catches — this time. The deck you built, the road you chose: the spire remembers, and so will you.') + '</p>' +
      '<p>Seed <b>' + CW.esc(run.seedWord) + '</b> · Act ' + CW.roman(run.act) + ' · Floor ' + run.floor +
      ' · ' + run.stats.cardsPlayed + ' cards played · ' + run.stats.damageDealt + ' damage dealt</p>' +
      '<table class="scoretable">' + rows + '<tr><td><b>Total score</b></td><td>' + score.total + '</td></tr></table>' +
      '<p>Career: ' + meta.runs + ' runs · ' + meta.wins + ' wins · best ' + meta.bestScore + '</p>');
    var again = CW.el('button', 'bigbtn', '▶ Descend Again');
    again.onclick = function () { CW.onBackToTitle(); };
    p.appendChild(again);
  }
  CW.renderTitle = renderTitle;
  CW.renderReward = renderReward;
  CW.renderShop = renderShop;
  CW.renderRest = renderRest;
  CW.renderEvent = renderEvent;
  CW.renderEnd = renderEnd;
})();
