/* Event resolution: every choice in data-events.js lands here exactly once. */
(function () {
  'use strict';
  function addRandomCard(run, rarity) {
    var card = CW.cardInst(run.rng.pick(CW.cardPool(rarity)));
    run.deck.push(card);
    return CW.CARDS[card.id].name;
  }
  function applyEventChoice(run, apply) {
    switch (apply) {
      case 'heal25': return 'The shrine\'s water closes your wounds. Healed ' + CW.heal(run, Math.round(run.maxHp * 0.25)) + ' HP.';
      case 'goldCurse':
        CW.gainGold(run, 90);
        run.deck.push(CW.cardInst('curse-doubt'));
        return 'Ninety gold, and a cold weight in your pack. A Curse joins your deck.';
      case 'smithUpgrade': {
        if (run.gold < 50) return 'You cannot afford her price. She shrugs and keeps hammering.';
        run.gold -= 50;
        var up = CW.upgradeableCards(run);
        if (!up.length) return 'Nothing left to sharpen. She keeps the gold as a lesson.';
        var card = run.rng.pick(up);
        CW.smithCard(run, card.uid);
        return 'Sparks fly. ' + CW.CARDS[card.id].name + ' is now ' + CW.CARDS[card.id].name + '+.';
      }
      case 'gainUncommon': return 'You memorise her technique. Gained ' + addRandomCard(run, 'uncommon') + '.';
      case 'duplicateCard': {
        var src = run.rng.pick(run.deck);
        run.deck.push(CW.cardInst(src.id, src.up));
        return 'Your reflection hands you a second ' + CW.CARDS[src.id].name + '.';
      }
      case 'hurtRelic': {
        run.hp = Math.max(1, run.hp - 8);
        var r = CW.rollRelic(run);
        return 'Glass bites, but the pool gives up ' + (r ? CW.RELICS[r].name : 'only gold') + '.';
      }
      case 'gamble': {
        if (run.gold < 60) return 'The ghost laughs at your empty purse and fades.';
        run.gold -= 60;
        if (run.rng.chance(0.5)) { CW.gainGold(run, 150); return 'The phantom cards fall your way. You win 150 gold!'; }
        return 'The ghost sweeps your stake into the dark. Gone.';
      }
      case 'gold40': CW.gainGold(run, 40); return 'He marks a salvage cache on your map. +40 gold.';
      case 'rareHurt':
        run.hp = Math.max(1, run.hp - 10);
        return 'Thorns tear at you, but you claim ' + addRandomCard(run, 'rare') + '.';
      case 'herbs': {
        CW.rollPotion(run);
        return 'Bitter herbs and a stoppered flask. Healed ' + CW.heal(run, 10) + ' HP, gained a potion.';
      }
      case 'shareOil':
        run.hp = Math.max(1, run.hp - 6);
        run.maxHp += 6;
        return 'Two flames burn steadier than one. Max HP +6.';
      case 'payRelic': {
        if (run.gold < 40) return 'Your purse is too light. The child nods bravely and walks on.';
        run.gold -= 40;
        var r2 = CW.rollRelic(run);
        return 'The child presses ' + (r2 ? CW.RELICS[r2].name : 'a warm stone') + ' into your hand.';
      }
      case 'feedCard': {
        var idx = Math.floor(run.rng.next() * run.deck.length);
        var eaten = run.deck.splice(idx, 1)[0];
        CW.gainGold(run, 75);
        return 'The machine chews ' + CW.CARDS[eaten.id].name + ' and pays out 75 gold.';
      }
      case 'twoPotions':
        CW.rollPotion(run); CW.rollPotion(run);
        return 'A compartment clicks open: two flasks, still cold.';
      case 'feast':
        CW.heal(run, run.maxHp);
        run.deck.push(CW.cardInst('curse-regret'));
        return 'You feast until the candles drown. Full HP — and a Curse of Regret.';
      case 'heal15': return 'A cautious nibble. Healed ' + CW.heal(run, 15) + ' HP.';
      default: return 'You leave it behind and climb on.';
    }
  }
  CW.applyEventChoice = applyEventChoice;
})();
