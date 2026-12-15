// One Formula, Same Face: a reusable AI image recipe.
// Writes the formula to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; deterministic: no network, clock, or randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "SAME-FACE:change only [slots];locks verbatim,never paraphrase.",
  "FACE LOCK:Sora Vale,31,oval face,heavy straight brows,LEFT-cheek mole,RIGHT-jaw scar,black low ponytail,1 copper hoop earring.",
  "STYLE+LIGHT LOCK:matte gouache,flat shapes,dry-brush grain;low warm window light camera-left,teal shadows;palette only #173F3A/#E8B04B/#C65D3B/#F3E5CF.",
  "TEMPLATE:[FACE]+[STYLE+LIGHT]+[scene/action]+[wardrobe/prop]+[50mm eye-level close-up],seed 7319,3 refs(front/3-4/profile);face-ID/LoRA sora_v1 fixed,refs outrank text.Negative:new/mirrored face,mole/scar moved,age shift,2nd earring,photoreal,neon,extra fingers,text.",
  "SAME SORA x3:1 dawn bakery,flour apron,tray;2 rainy tram stop,rust coat,map;3 rooftop observatory dusk,teal sweater,telescope.Slots:no light/palette/age.",
  "CHECK(all pass):mole-LEFT,scar-RIGHT,brows/ponytail/1 earring,age31;gouache not photo;warm left light+teal shadows;same 4 hexes all 3 scenes;clean hands.Fail:raise refs,restore locks,lower creativity,seed+-1;never edit FACE.",
].join("\n");

const required = [
  "Sora Vale", "FACE LOCK", "STYLE+LIGHT LOCK", "TEMPLATE", "[scene/action]",
  "seed 7319", "Negative:", "SAME SORA x3", "bakery", "tram", "observatory",
  "CHECK", "mole-LEFT", "teal shadows", "palette",
];
for (const term of required) {
  if (!entry.includes(term)) throw new Error(`entry missing: ${term}`);
}
if (entry.length < 1 || entry.length + 1 > 1000) {
  throw new Error(`entry length ${entry.length} (+newline) outside 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${entry.length} chars + newline)`);
