/* The flooded market: cards, a relic, potions and card removal for gold. */
(function () {
  'use strict';
  function priceFor(run, base) {
    var p = base;
    if (run.relics.indexOf('merchant-seal') >= 0) p = Math.round(p * 0.8);
    return p;
  }
  function stockShop(run) {
    var items = [], seen = {};
    while (items.length < 5) {
      var rarity = run.rng.weighted([['common', 45], ['uncommon', 38], ['rare', 17]]);
      var id = run.rng.pick(CW.cardPool(rarity));
      if (seen[id]) continue;
      seen[id] = true;
      var base = rarity === 'rare' ? 160 : rarity === 'uncommon' ? 95 : 55;
      items.push({ kind: 'card', card: CW.cardInst(id), price: priceFor(run, base + run.rng.int(-8, 12)), sold: false });
    }
    var pool = CW.relicPool(run.relics);
    if (pool.length) items.push({ kind: 'relic', id: run.rng.pick(pool), price: priceFor(run, 175), sold: false });
    items.push({ kind: 'potion', id: run.rng.pick(Object.keys(CW.POTIONS)), price: priceFor(run, 48), sold: false });
    items.push({ kind: 'potion', id: run.rng.pick(Object.keys(CW.POTIONS)), price: priceFor(run, 48), sold: false });
    return { items: items, removalPrice: priceFor(run, 75 + run.removalsBought * 25) };
  }
  function buyItem(run, item) {
    if (item.sold || run.gold < item.price) return false;
    if (item.kind === 'potion' && run.potions.length >= run.potionSlots) return false;
    run.gold -= item.price;
    item.sold = true;
    if (item.kind === 'card') { run.deck.push(item.card); CW.log(run, '🛒 Bought ' + CW.CARDS[item.card.id].name + '.'); }
    if (item.kind === 'relic') {
      run.relics.push(item.id);
      if (item.id === 'potion-belt') run.potionSlots += 1;
      CW.log(run, '✨ Relic bought: ' + CW.RELICS[item.id].name);
    }
    if (item.kind === 'potion') run.potions.push(item.id);
    return true;
  }
  function removeCard(run, uid) {
    var shop = run.shopStock;
    if (!shop || run.gold < shop.removalPrice) return false;
    var idx = run.deck.findIndex(function (c) { return c.uid === uid; });
    if (idx < 0) return false;
    run.gold -= shop.removalPrice;
    run.removalsBought++;
    CW.log(run, '🗑️ Removed ' + CW.CARDS[run.deck[idx].id].name + ' from the deck.');
    run.deck.splice(idx, 1);
    shop.removalPrice = priceFor(run, 75 + run.removalsBought * 25);
    return true;
  }
  CW.stockShop = stockShop;
  CW.buyItem = buyItem;
  CW.removeCard = removeCard;
  CW.shopPrice = priceFor;
})();
