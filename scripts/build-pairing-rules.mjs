// Regenerate pairing-rules.json from the single source of truth in script.js.
// Run from the winepair folder: node scripts/build-pairing-rules.mjs
// The test suite checks the file still matches App.pairingRules(), so a stale
// file fails tests instead of silently drifting.
import { writeFile } from "node:fs/promises";
import { App } from "../script.js";

const rules = App.pairingRules();
await writeFile(new URL("../pairing-rules.json", import.meta.url), `${JSON.stringify(rules, null, 2)}\n`);
console.log(`wrote pairing-rules.json (version ${rules.version}, ${rules.wines.length} wines, ${rules.dishes.length} dishes)`);
