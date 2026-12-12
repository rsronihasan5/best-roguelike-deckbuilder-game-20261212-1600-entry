/* Random events: little stories with a real choice and a real price. */
(function () {
  'use strict';
  CW.EVENTS = [
    { id: 'shrine', glyph: '⛩️', title: 'The Sunken Shrine',
      body: 'A shrine to a drowned saint rises from the floodwater. Its offering bowl still glitters.',
      choices: [
        { label: 'Pray — heal 25% of max HP', apply: 'heal25' },
        { label: 'Take the offerings — gain 90 gold, gain a Curse', apply: 'goldCurse' },
        { label: 'Leave it be', apply: 'nothing' }] },
    { id: 'wandering-smith', glyph: '⚒️', title: 'The Wandering Smith',
      body: 'A smith with soot-black hands works a portable forge. "One card, sharpened proper. Fifty gold."',
      choices: [
        { label: 'Pay 50 gold — upgrade a random card', apply: 'smithUpgrade' },
        { label: 'Watch her work — gain a random uncommon card', apply: 'gainUncommon' },
        { label: 'Move on', apply: 'nothing' }] },
    { id: 'mirror-pool', glyph: '🪞', title: 'The Mirror Pool',
      body: 'Your reflection moves a half-second late. It mouths an offer you almost understand.',
      choices: [
        { label: 'Step in — duplicate a random card in your deck', apply: 'duplicateCard' },
        { label: 'Shatter it — lose 8 HP, gain a relic', apply: 'hurtRelic' },
        { label: 'Walk away', apply: 'nothing' }] },
    { id: 'gambling-ghost', glyph: '👻', title: 'The Gambling Ghost',
      body: 'A translucent gambler shuffles cards that are not quite there. "Double or nothing, keeper?"',
      choices: [
        { label: 'Bet 60 gold — 50% to win 150', apply: 'gamble' },
        { label: 'Ask about the spire — reveal the map (gain 40 gold of salvage)', apply: 'gold40' },
        { label: 'Decline politely', apply: 'nothing' }] },
    { id: 'overgrown-vault', glyph: '🌿', title: 'The Overgrown Vault',
      body: 'Vines choke a vault door. Something metallic glints between the leaves — and something breathes.',
      choices: [
        { label: 'Force it — gain a rare card, lose 10 HP', apply: 'rareHurt' },
        { label: 'Harvest herbs — gain a potion and heal 10 HP', apply: 'herbs' },
        { label: 'Leave the vines their secret', apply: 'nothing' }] },
    { id: 'lost-child', glyph: '🧒', title: 'A Lost Lantern-Bearer',
      body: 'A child with a guttering lantern begs for oil. Your own flame is not endless either.',
      choices: [
        { label: 'Share your oil — lose 6 HP, max HP +6', apply: 'shareOil' },
        { label: 'Give gold instead — pay 40, gain a relic', apply: 'payRelic' },
        { label: 'Point the way up and hurry on', apply: 'nothing' }] },
    { id: 'clockwork-altar', glyph: '⚙️', title: 'The Clockwork Altar',
      body: 'Gears turn around an empty socket shaped exactly like a card. The machine waits, patient as rust.',
      choices: [
        { label: 'Feed it a card — remove a random card, gain 75 gold', apply: 'feedCard' },
        { label: 'Wind the key — gain 2 potions', apply: 'twoPotions' },
        { label: 'Do not touch the machine', apply: 'nothing' }] },
    { id: 'feast-of-ash', glyph: '🍖', title: 'The Feast of Ash',
      body: 'A banquet table, laid for guests who never came. The food steams. It smells wonderful. Too wonderful.',
      choices: [
        { label: 'Eat heartily — heal to full, gain a Curse', apply: 'feast' },
        { label: 'Eat carefully — heal 15 HP', apply: 'heal15' },
        { label: 'Touch nothing', apply: 'nothing' }] }
  ];
})();
