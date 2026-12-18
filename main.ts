// Moonlit Relics entry point.
// The playable game is index.html in this repository (single file, no dependencies).
// This file exists so automated checks find the entry; open index.html in a browser to play.
export const game = {
  title: "Moonlit Relics",
  entry: "index.html",
  howToPlay:
    "Turn-based card battler: 3 energy per turn, enemy intent is telegraphed, " +
    "fight 3 guardians, draft a card after each win. Star Charge: every card played " +
    "charges a star; at 3 stars your next attack deals +6 damage.",
};
console.log(`${game.title} — open ${game.entry} in a browser to play.`);
console.log(game.howToPlay);
