[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/oy-builds/lock-the-look-20261214/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/oy-builds/lock-the-look-20261214/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

# Lock the Look

A dense, reusable AI-video formula (987 characters) for keeping the same original animated character recognizable across scenes, shots, expressions and poses, with a constant voice: reference sheet and identity anchors, a shot-prompt template, continuity controls (seed, reference images, LoRA/adapter), sound and lip-sync workflow, QC/export settings, and a troubleshooting checklist.

## Run

Requires Node.js 22 or newer. No dependencies, no network.

```sh
node main.ts
```

This writes the entry to `/output/entry.txt` (falling back to `./output/entry.txt` when `/output` is not writable) and prints the character count.
