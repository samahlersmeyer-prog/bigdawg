// Den winner check: `node tools/den.mjs`. Runs the real denToday() from js/arcade.js on made-up days.
import assert from "assert";
import fs from "fs";
import vm from "vm";
const src = fs.readFileSync(new URL("../js/arcade.js", import.meta.url), "utf8");
const fn = src.slice(src.indexOf("function denToday()"), src.indexOf("const ordinal ="));
const day = (games, me, mine = {}) => {
  const ctx = { DEN_PUZ: ["a", "b", "c", "d", "e", "f"], me, myDenScore: k => mine[k] || 0, arcade: { games: {} } };
  Object.keys(games).forEach(k => ctx.arcade.games[k] = { today: games[k].map(([id, n, at]) => ({ id, name: id, n, at })) });
  vm.createContext(ctx); vm.runInContext(fn, ctx); return vm.runInContext("denToday()", ctx);
};
const order = l => l.map(x => `${x.pl}${x.id}${x.n}/${x.all}`).join(" ");
const four = { a: [["X", 900, 2], ["Y", 900, 6]], b: [["X", 900, 3], ["Y", 900, 7]], c: [["X", 900, 4], ["Y", 900, 8]], d: [["X", 900, 9], ["Y", 900, 5]] };
assert.equal(order(day(four)), "1Y20/20 2X20/20"); // dead even: Y's fourth went in first (row 8 vs 9)
assert.equal(order(day({ ...four, e: [["X", 100, 10]] })), "1X20/25 2Y20/20"); // a fifth puzzle breaks it
assert.equal(order(day({ ...four, e: [["X", 900, 10], ["Y", 100, 11]] })), "1X20/25 2Y20/24");
assert.equal(order(day({ a: [["X", 9, 1]], b: [["Y", 9, 2], ["X", 8, 3]] })), "1X9/9 2Y5/5"); // points still come first
assert.equal(order(day(four, { id: "X", name: "X" }, { e: 50 })), "1X20/25 2Y20/20"); // my score counts before it's sent
assert.equal(order(day({ a: [["X", 9], ["Y", 9]] })), "1X5/5 2Y5/5"); // no `at` from the server: still one winner
console.log("den: one winner ok");
