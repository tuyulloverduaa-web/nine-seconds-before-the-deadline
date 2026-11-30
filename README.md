# Nine Seconds Before the Deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/tuyulloverduaa-web/nine-seconds-before-the-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/tuyulloverduaa-web/nine-seconds-before-the-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

My entry for the make.fun bounty "Nine seconds before the deadline" ($100 in
USDC, shared by the top 50 posts): a short vertical video about the last
seconds before a contest closes. Entries keep landing, the leaderboard keeps
shuffling, and at zero everything locks. The video closes with make.fun's
referral end card carrying my own referral code.

- Bounty page: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
- The entry post on X: https://x.com/Tuyullover69760/status/2127305257197937050
- My referral code: 2hyg23h7 — https://make.fun/r/2hyg23h7

## How the entry works

The X post is the entry. This repository holds the small program the graders
run plus the file that names the post:

- `main.ts` reads `POST.json`, sanity-checks that its url is an X post
  address, and copies the file into the output directory.
- `POST.json` holds the post's address and nothing else.
- `storyboard.md` is the second-by-second plan the video was made from.

Run the program the same way the grader does:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22 or later, standard library only, no network needed.
