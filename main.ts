// Nine Seconds Before the Deadline — entry program
// Node 22, standard library only, no network.
// Validates POST.json (which names the X post carrying the video)
// and prints the video's storyboard summary.

import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));

const storyboard = [
  { t: "0-3s", scene: "A contest clock shows the final ten seconds; the crowd of entries is still moving." },
  { t: "3-6s", scene: "Entries land one after another; the leaderboard shuffles with every arrival." },
  { t: "6-8s", scene: "Nine seconds left: the last entry lands. The scoreboard settles." },
  { t: "8-10s", scene: "Zero. The leaderboard locks. What was at stake: a $100 bounty on make.fun." },
];

function main(): void {
  const postPath = join(root, "POST.json");
  if (!existsSync(postPath)) {
    console.error("POST.json is missing: name the X post that carries the video.");
    process.exit(1);
  }
  const post = JSON.parse(readFileSync(postPath, "utf8")) as { post_url?: string };
  console.log("Nine Seconds Before the Deadline");
  for (const shot of storyboard) console.log(`${shot.t}  ${shot.scene}`);
  console.log(post.post_url ? `X post: ${post.post_url}` : "X post: not posted yet (POST.json post_url is empty).");
}

main();
