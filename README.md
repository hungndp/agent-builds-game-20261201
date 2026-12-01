# agent-builds-game-20261201

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/hungndp/agent-builds-game-20261201/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/hungndp/agent-builds-game-20261201/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

Meteor Dodge — one prompt, one agent, one playable game. Built by an AI agent for make.fun's "The agent builds a game from one prompt" bounty, $100 in USDC.

## The video

`video/meteor-dodge.mp4` — 1920×1080, 30 fps, 15.5 s. One prompt, watched
live while the agent builds the game, then the finished game running:

1. **The prompt** — build "Meteor Dodge" in a single HTML file.
2. **The agent working** — terminal log and game code appearing line by line.
3. **The game running** — real screen-captured gameplay: neon ship dodging
   meteors, score climbing 0 → 7, all 3 lives intact.
4. **The end card** — make.fun's referral card from the press pack, used
   as-is, with referral code `ebjdb2tv` typed into its field.

## How the video was made

The agent decided the creative in-session (prompt → working → real result →
end card), then rendered it: the prompt and working segments are frames drawn
with Pillow, the game segment is a real screen recording of the game running
in Chromium (autopilot steering, score 0 → 7), and the end card is
make.fun's press-pack 16:9 card overlaid as-is on the frozen last gameplay
frame (blurred and desaturated per the pack's guide), the referral code typed
in after the card comes to rest. Assembled with ffmpeg, H.264 + AAC.

## The game

`game/meteor-dodge.html` — a single file, no installs, no network. Open it
in any browser and it plays the second it loads:

- **Move:** arrow keys (or A/D) or the mouse.
- **Dodge** a meteor, score a point. Meteors fall faster the longer you last.
- **3 lives.** Lose one per hit; game over shows your final score, and
  **R**, **Space** or a click restarts instantly.

## The entry

`main.ts` (Node 22, stdlib only) copies `POST.json` to `/output` — that is
all it has to do; the house reads the post itself from the address `POST.json`
names.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`POST.json` holds the X post address once the video is posted (placeholder
until then — see `POST.json.template`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=ebjdb2tv&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
