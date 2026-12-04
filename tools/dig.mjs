// Dig bank checker: `node tools/dig.mjs`. stamp.py runs it and refuses to stamp if it fails.
// Each prompt needs 20+ answers (so every tier has some), no repeated prompt, and every answer and alias must
// match only itself (a "Stars" next to "Star" would steal its matches). Add prompts in groups of 7 (one day).
import fs from "fs";
import vm from "vm";
let def;
const ctx = { defGame: d => (def = d), KEY: "2026-12-04", me: null, store: { get() {}, set() {} }, API: () => Promise.resolve() };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL("../games/g_digd.js", import.meta.url), "utf8"), ctx);
const T = def._t, bad = [], seen = new Set();
if (T.BANK.length % 7) bad.push(`bank has ${T.BANK.length} prompts, not a multiple of 7`);
T.BANK.forEach(line => {
  const P = T.parse(line);
  if (seen.has(P.q)) bad.push(`repeated prompt: ${P.q}`); seen.add(P.q);
  if (P.a.length < 20) bad.push(`${P.q}: only ${P.a.length} answers`);
  const raw = line.split("|")[1].split(",").map(s => s.trim()).filter(Boolean).map(it => it.split("/").map(s => s.trim()));
  P.a.forEach((a, j) => raw[j].forEach(t => { const m = T.match(P, t); if (m.length !== 1 || P.a[m[0]] !== a) bad.push(`${P.q}: "${t}" matches ${m.map(i => P.a[i].label).join(" / ") || "nothing"}`); }));
});
if (bad.length) { console.log("Dig bank problems:\n  " + bad.join("\n  ")); process.exit(1); }
console.log(`dig: ${T.BANK.length} prompts (${T.BANK.length / 7} days) ok`);
