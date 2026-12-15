# One Formula, Same Face

[![make.fun · u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![rank](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/aangerk/same-face-20261215/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![reward](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/aangerk/same-face-20261215/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)

One reusable AI image formula that locks an original character's face,
the illustration style, and the light at once — only the bracketed slots
change between scenes. See the bounty:
https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631

## The entry (988 characters)

> SAME-FACE:change only [slots];locks verbatim,never paraphrase.
> FACE LOCK:Sora Vale,31,oval face,heavy straight brows,LEFT-cheek mole,RIGHT-jaw scar,black low ponytail,1 copper hoop earring.
> STYLE+LIGHT LOCK:matte gouache,flat shapes,dry-brush grain;low warm window light camera-left,teal shadows;palette only #173F3A/#E8B04B/#C65D3B/#F3E5CF.
> TEMPLATE:[FACE]+[STYLE+LIGHT]+[scene/action]+[wardrobe/prop]+[50mm eye-level close-up],seed 7319,3 refs(front/3-4/profile);face-ID/LoRA sora_v1 fixed,refs outrank text.Negative:new/mirrored face,mole/scar moved,age shift,2nd earring,photoreal,neon,extra fingers,text.
> SAME SORA x3:1 dawn bakery,flour apron,tray;2 rainy tram stop,rust coat,map;3 rooftop observatory dusk,teal sweater,telescope.Slots:no light/palette/age.
> CHECK(all pass):mole-LEFT,scar-RIGHT,brows/ponytail/1 earring,age31;gouache not photo;warm left light+teal shadows;same 4 hexes all 3 scenes;clean hands.Fail:raise refs,restore locks,lower creativity,seed+-1;never edit FACE.

## Why this formula

- **Asymmetric face anchors:** Sora Vale's LEFT-cheek mole and RIGHT-jaw
  scar (capitalised in both lock and checklist) make mirroring and
  likeness drift instantly visible, backed by brows, ponytail, single
  earring and a fixed age.
- **Style and light locked together:** matte gouache with dry-brush
  grain, warm window light always from camera-left, teal shadows, and
  an exact 4-hex palette — no scene may smuggle in its own lighting,
  because slots ban light/palette/age words.
- **Copy-paste template:** only `[scene/action]` and `[wardrobe/prop]`
  change; seed, three face refs and face-ID/LoRA trigger stay fixed,
  and the negative prompt names the exact drift modes to reject.
- **Proof in three scenes:** bakery, rainy tram stop and rooftop
  observatory vary place, wardrobe and prop while face, style, light
  direction and palette visibly hold.
- **Checklist with fixes:** every acceptance test (face sides, age,
  medium, light side, palette across all three scenes, hands) pairs
  with one repair move, and the FACE lock itself is never edited.

## The program (`main.ts`)

Writes the formula above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no network,
no randomness, no clock — fully deterministic, with a self-check that the
entry is 1–1000 characters including the trailing newline and contains
every required element (face/style/light locks, template slots, seed,
negative prompt, three scenes, checklist).

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 988 characters (989 with the trailing newline, 989 bytes
  ASCII), inside the 1–1000 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
