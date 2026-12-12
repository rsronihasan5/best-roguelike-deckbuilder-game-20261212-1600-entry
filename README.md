# 🏮 Cinderward — a roguelike deckbuilder

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/rsronihasan5/best-roguelike-deckbuilder-game-20261212-1600-entry/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/rsronihasan5/best-roguelike-deckbuilder-game-20261212-1600-entry/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

Entry for the make.fun bounty **"Make the best roguelike deckbuilder game"**:
https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600

You are the Lantern Keeper, descending a flooded clockwork spire. Build your
deck card by card, read every enemy's telegraphed intent, choose your road
through branching rooms, and relight the Last Lantern.

## Play

Open `game/index.html` in a desktop browser — no build step, no network.
Or serve it: `python3 -m http.server -d game 8080`.

- **Mouse**: click a glowing card, then click its target. Click glowing map
  rooms to climb. Click potions in the top bar to use them.
- **Keyboard**: `1`–`9` play hand cards, `Space` ends the turn, `Esc` cancels,
  `D` views your deck, `P` pauses, `M` mutes.

## What's inside

- **3 acts**, each a 15-floor branching route map (combat, elite, shop, rest,
  event, treasure, boss) generated from your run seed — every path reaches the boss.
- **64 cards** across attacks, skills, powers and curses, in four rarities,
  every one upgradeable; draft 1 of 3 after each fight or skip to stay lean.
- **14 enemy types + 3 bosses**, each with a move pattern telegraphed one turn
  ahead as a readable intent badge (damage, block, buff, debuff).
- **Status system**: Vulnerable, Weak, Poison, Strength, Dexterity, Thorns, Regen.
- **18 relics**, **8 potions**, a shop with card removal, rest sites
  (heal or smith), and 8 story events with real choices.
- **Meta progression**: ascension levels 0–10 unlock on victory, career stats,
  run score breakdown, seeded runs, and save/continue in `localStorage`.
- **Feel**: card hover lift and playable glow, floating damage numbers, screen
  shake, turn banners, synthesized WebAudio SFX and ambient music (mutable).
- Original names, art (CSS/SVG/canvas drawn in code) and music throughout.

## Structure

`game/` is plain static files: `index.html` loads 32 one-job modules from
`game/src/` (data, engine, renderers, input, audio, fx) and 3 stylesheets
from `game/css/`. `main.ts` hands the game in by copying `game/` and
`screenshots/` to the output directory and writing `dossier.json` via
`vendor/makefun-game.ts` (the kit library, unchanged).

## Verify

```sh
node tests/logic.test.mjs          # engine tests: combat, map, shop, boss…
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. Built for the bounty above; screenshots in `screenshots/` are
real renders of the game (`?shot=cover|map|shop|boss`).
