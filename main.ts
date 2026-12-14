// Deterministic entry generator: no dependencies, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `LOCK THE LOOK — same original character every shot
1) Bible: reference sheet: front/side/back, 6 expressions, 4 poses. Anchors verbatim: face, eyes/brows, skin, hair shape+color, proportions (6 heads), outfit/shoes, 5-color hex palette, 1 prop.
2) Shot=1 action, 3-5s: [ANCHORS]+[action/emotion]+[camera size/lens/angle/move]+[place/time]+[light]+[style]. Negative: morphing, extra fingers, outfit/color change, text, watermark.
3) Continuity: same seed; reference image/shot, high weight; LoRA/adapter if supported; lock wardrobe/props/background; match eyeline/direction; cut on action; start/end-frame transitions.
4) Sound: 1 voice profile (age/accent/pitch/pace); dialogue first, beats timed to it, lip-sync to final audio; ambience bed; music -12dB under speech; SFX on hits.
5) QC: check face/hair/outfit/frame; re-roll/inpaint/deflicker; upscale last; interpolate 24/30fps; H.264, -14 LUFS.
Fix: drift>raise ref weight/shorten; voice shift>reuse profile; flicker>lock seed+light.`;

let dir = "/output";
try {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), entry, "utf8");
} catch {
  dir = join(process.cwd(), "output");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), entry, "utf8");
}
console.log(`${entry.length} characters -> ${join(dir, "entry.txt")}`);
