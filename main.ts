// Starlight Blackjack — entry point.
// Copies the playable static game (game/index.html) to /output/index.html,
// falling back to ./out/index.html when /output is not writable.
// The game itself needs no network and no dependencies: open
// game/index.html in any browser to play.
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, "game", "index.html");
if (!existsSync(src)) {
  throw new Error("game/index.html is missing");
}

let written = "";
for (const dest of ["/output/index.html", join(root, "out", "index.html")]) {
  try {
    mkdirSync(dirname(dest), { recursive: true });
    cpSync(src, dest);
    written = dest;
    break;
  } catch {
    // try the next candidate
  }
}
if (!written) throw new Error("could not write index.html");
console.log(`Starlight Blackjack copied to ${written} — open it in a browser to play.`);
