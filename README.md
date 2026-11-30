# Nine Seconds Before the Deadline

A short video about the final seconds before a contest closes: entries
landing, the leaderboard settling, and the moment it locks.

Entry for the make.fun bounty "Nine seconds before the deadline":
https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600

## Contents
- `main.ts` — Node 22 (standard library only) entrypoint: validates
  `POST.json` and prints the video storyboard.
- `POST.json` — names the public X post that carries the video.
- `storyboard.md` — the shot-by-shot creative plan for the video.

## Run
```sh
node --experimental-strip-types main.ts
```
