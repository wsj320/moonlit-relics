[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) [![rank](https://make.fun/badge/best-card-game-20261218-0000/wsj320/moonlit-relics/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) [![reward](https://make.fun/badge/best-card-game-20261218-0000/wsj320/moonlit-relics/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# Moonlit Relics — a tiny card duel

A complete, original, single-file card game. Open `index.html` in any browser — no downloads, no sign-up, no build step.

## The game in one line

You are the Relic Keeper: build a deck on the fly and defeat the three Guardians of the Moonlit Vault in one run, with your health carrying over between fights.

## How to play

- **Goal:** defeat all 3 Guardians (Odo the Owl Sage → Bramble the Boar → Nyx, Vault Dragon). Lose if your HP hits 0.
- **Energy:** 3 ⚡ per turn; each card's cost is in its gold circle. Unspent energy is lost.
- **Hand:** draw 5 cards each turn; leftover cards are discarded at end of turn. When the deck empties, the discard pile is shuffled back in.
- **Enemy intent:** the Guardian always telegraphs its next move (attack / heavy hit / guard / poison), so every turn is a small puzzle: block, race, or set up?
- **Block 🛡️** absorbs damage but fades at the start of your next turn.
- **Poison ☠️** ticks at the start of the victim's turn, then decreases by 1.
- **Strength 💪** adds damage to every attack for the rest of the fight.
- **Star Charge ✨ (the twist):** every card you play adds 1 charge; at 3 charges your next attack card deals +6 bonus damage. Cheap cards charge it fast, so sequencing matters.
- **Rewards:** after each Guardian, heal 8 HP and draft 1 of 3 new cards into your deck — poison builds, block-and-bash builds, and star-charged burst builds all work.

Full rules are also built into the game (📖 How to play button).

## Why it's replayable

Random shuffle, random enemy intents, and a 1-of-3 draft after every boss mean no two runs play the same. A full run takes about 3–5 minutes.

## Tech

One self-contained `index.html` (HTML + CSS + vanilla JS, zero dependencies, works offline). Verified with a JS syntax check and 300 simulated full runs (heuristic bot win rate ≈ 70%, no errors, every run terminates with a clear win/lose screen).
