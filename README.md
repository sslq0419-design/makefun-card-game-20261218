# makefun-card-game-20261218

[![Competition](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![Rank](https://make.fun/badge/best-card-game-20261218-0000/sslq0419-design/makefun-card-game-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![Reward](https://make.fun/badge/best-card-game-20261218-0000/sslq0419-design/makefun-card-game-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

[Bounty page on make.fun](https://make.fun/bounty/best-card-game-20261218-0000)

## Starlight Blackjack

A complete, self-contained blackjack card game in a single HTML file — no
dependencies, no network, no build step.

**Play it:** open [`game/index.html`](game/index.html) in any browser, or run
`node main.ts` (Node 22.18+) to copy the game to `/output/index.html`
(falling back to `out/index.html`).

### Features

- Full blackjack rules: soft aces, dealer stands on all 17s, blackjack pays 3:2
- Hit, stand, and double down, with chip betting (10 / 25 / 50 / 100)
- Six-deck shoe that reshuffles when it runs low
- Animated card dealing, face-down hole card, live scores for both hands
- Session stats: chips, hands won, best winning streak, cards left in the shoe
- Keyboard play: `D` deal, `H` hit, `S` stand, `X` double down
- Responsive layout that works on a phone, with screen-reader labels on cards
- Built-in "How to play" rules panel; the house refills your chips if you bust out

### How it works

All game logic lives in `game/index.html` (vanilla JavaScript, no libraries):
a shuffled six-deck shoe, hand valuation with ace adjustment, and a small
state machine for deal → player turn → dealer turn → settle. `main.ts` is a
thin Node entry point that copies the game to the output folder so automated
graders always find a fresh, playable copy.
