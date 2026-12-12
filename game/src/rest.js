/* Rest sites: heal by the fire, or smith one card into its upgraded form. */
(function () {
  'use strict';
  function restHeal(run) {
    var amount = Math.round(run.maxHp * 0.3);
    var healed = CW.heal(run, amount);
    CW.log(run, '🔥 Rested by the lantern-fire, healed ' + healed + ' HP.');
    return healed;
  }
  function upgradeableCards(run) {
    return run.deck.filter(function (c) { return !c.up && CW.CARDS[c.id].up; });
  }
  function smithCard(run, uid) {
    var card = run.deck.find(function (c) { return c.uid === uid; });
    if (!card || card.up) return false;
    card.up = true;
    CW.log(run, '⚒️ Upgraded ' + CW.CARDS[card.id].name + '+.');
    return true;
  }
  CW.restHeal = restHeal;
  CW.upgradeableCards = upgradeableCards;
  CW.smithCard = smithCard;
})();
