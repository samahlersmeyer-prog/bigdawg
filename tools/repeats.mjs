// Repeat checker for the four daily puzzles (Five, Groups, Mini, Strands). Run from the repo root:
//
//   node tools/repeats.mjs          fail if any puzzle not played yet repeats an earlier one (stamp.py runs this)
//   node tools/repeats.mjs all      also list repeats among puzzles already played (for reference)
//
// A repeat is: Five - same word. Groups - same category name, or two groups sharing 2+ words.
// Mini/Midi - see the crossword note below. Strands - same theme title, same spangram,
// or 2+ theme words in common. Puzzles already played (bank index <= today) are left alone.
// It also warns when a bank is about to run out and start over (that is a repeat too).
import fs from "node:fs";
import vm from "node:vm";

const ctx = { setTimeout() {}, fetch() {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("js/data.js", "utf8") + "\n;this.B={ANSWERS,PUZZLES,MINIS,STRANDS};", ctx);
const { ANSWERS, PUZZLES, MINIS, STRANDS } = ctx.B;

const EPOCH = Date.UTC(2026, 9, 6), now = new Date();
const DAY = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - EPOCH) / 864e5);
const showAll = process.argv[2] === "all";
const out = [], past = [];
const flag = (game, i, j, why) => (j > DAY ? out : past).push(`${game} #${i} vs #${j}: ${why}`);
const shared = (a, b) => a.filter(x => b.includes(x));
const norm = s => s.toLowerCase().replace(/[^a-z_]/g, "");

ANSWERS.forEach((w, j) => { const i = ANSWERS.findIndex(x => x.toLowerCase() === w.toLowerCase()); if (i < j) flag("Five", i, j, w); });

const groups = PUZZLES.flatMap((p, i) => p.map(([n, w]) => ({ i, n, w })));
groups.forEach((x, a) => groups.slice(a + 1).forEach(y => {
  if (x.i === y.i) return;
  const s = shared(x.w, y.w);
  if (norm(x.n) === norm(y.n) || s.length >= 2) flag("Groups", x.i, y.i, `"${x.n}" / "${y.n}"${s.length ? " " + s.join(",") : ""}`);
}));

// Crosswords: the Mini (5x5, js/data.js) and the Midi (7x7, games/g_midi.js) on one timeline by play date,
// since people play both every day. An upcoming grid may not reuse any clue already used in either game,
// a 3-letter answer used in the last 30 days, or a 4+ letter answer used in the last 60 days (Sam's call on
// Dec 14, 2026: never-repeat ran out of common words and made both crosswords too hard).
const BLACK = { A: [0, 24], B: [4, 20], C: [0, 4, 20, 24] };
const miniEntries = m => {
  const g = Array(25).fill(""), bl = BLACK[m.p];
  for (let r = 0; r < 5; r++) { let k = 0; for (let c = 0; c < 5; c++) if (!bl.includes(r * 5 + c)) g[r * 5 + c] = m.a[r][k++]; }
  const downs = [0, 1, 2, 3, 4].map(c => [0, 1, 2, 3, 4].map(r => g[r * 5 + c]).join(""));
  return [...m.a.map((w, i) => [w, m.ca[i]]), ...downs.map((w, i) => [w, m.cd[i]])];
};
const MIDIS = JSON.parse(fs.readFileSync("games/g_midi.js", "utf8").match(/const PUZ = (\[.*?\]);\n/s)[1]);
const midiEntries = p => {
  const b = i => p.g[i] === "#", A = [], D = [];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
    const i = r * 7 + c; if (b(i)) continue;
    if ((c === 0 || b(i - 1)) && c < 6 && !b(i + 1)) { let w = ""; for (let k = c; k < 7 && !b(r * 7 + k); k++) w += p.g[r * 7 + k]; A.push(w); }
    if ((r === 0 || b(i - 7)) && r < 6 && !b(i + 7)) { let w = ""; for (let k = r; k < 7 && !b(k * 7 + c); k++) w += p.g[k * 7 + c]; D.push(w); }
  }
  return [...A.map((w, i) => [w, p.a[i]]), ...D.map((w, i) => [w, p.d[i]])];
};
const MIDI_OFF = 29; // Midi day 1 = Nov 4, 2026 = Mini day 30
const grids = [...MINIS.map((m, i) => ({ game: "Mini", i, day: i, e: miniEntries(m) })),
  ...MIDIS.map((m, i) => ({ game: "Midi", i, day: i + MIDI_OFF, e: midiEntries(m) }))].sort((a, b) => a.day - b.day);
const clueKey = c => String(c).toLowerCase().replace(/[^a-z0-9_]/g, "");
const seenW = new Map(), seenC = new Map(), done = [];
for (const g of grids) {
  const why = [];
  for (const [w0, c] of g.e) {
    const w = w0.toLowerCase(), pw = seenW.get(w), pc = seenC.get(clueKey(c));
    const gap = g.day - (pw ? pw.day : 0);
    if (pw && (gap <= (w.length >= 4 ? 60 : 30))) why.push(`${w.toUpperCase()} (${pw.game} #${pw.i + 1})`);
    if (pc) why.push(`clue "${c}" (${pc.game} #${pc.i + 1})`);
  }
  // no grid may share 3+ answers of 4+ letters with any earlier grid (stops whole puzzles coming back)
  const long = new Set(g.e.map(([w]) => w.toLowerCase()).filter(w => w.length >= 4));
  for (const h of done) { const n = h.long.filter(w => long.has(w)).length; if (n >= 3) why.push(`${n} answers shared with ${h.game} #${h.i + 1}`); }
  done.push({ game: g.game, i: g.i, long: [...long] });
  for (const [w, c] of g.e) { seenW.set(w.toLowerCase(), g); seenC.set(clueKey(c), g); }
  if (why.length) (g.day > DAY ? out : past).push(`${g.game} #${g.i + 1}: ${why.join(", ")}`);
}

STRANDS.forEach((a, i) => STRANDS.slice(i + 1).forEach((b, k) => {
  const wa = a.w.map(x => x[0]), wb = b.w.map(x => x[0]), s = shared(wa, wb), why = [];
  if (norm(a.t) === norm(b.t)) why.push("same title");
  if (wa[0] === wb[0]) why.push("same spangram " + wa[0]);
  if (s.length >= 2) why.push(s.join(","));
  if (why.length) flag("Strands", i, i + 1 + k, `"${a.t}" / "${b.t}" ${why.join("; ")}`);
}));

if (showAll && past.length) console.log("Already played (left alone):\n  " + past.join("\n  "));
for (const [name, bank, off = 0] of [["Five", ANSWERS], ["Groups", PUZZLES], ["Mini", MINIS], ["Midi", MIDIS, MIDI_OFF], ["Strands", STRANDS]]) {
  const left = bank.length - 1 - (DAY - off);
  if (left < 21) console.warn(`repeats: ${name} bank starts over in ${left + 1} day(s) (on day #${bank.length + 1}) - add more puzzles`);
}
if (out.length) { console.error("repeats: upcoming puzzles repeat earlier ones:\n  " + out.join("\n  ")); process.exit(1); }
console.log(`repeats: no repeats in upcoming puzzles (today is day #${DAY + 1})`);
