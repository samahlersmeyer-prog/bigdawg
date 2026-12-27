// ================= ARCADE: ZOOMIES =================
// A one-tap flyer. Just for fun: it never touches the daily scoreboard, league, awards or streaks.
// ---------- shared arcade bits ----------
const ARC = {
  zoomies: { name: "Zoomies", icon: ":dawgpog:", how: "Tap anywhere to flap. Fly through the gaps, don't touch the bones." },
  snake: { name: "Long Dawg", icon: "🦴", how: "Swipe to steer. Eat bones to grow longer. Don't hit the fence or your own tail." },
  fetch: { name: "Fetch Breakout", icon: "🎾", how: "Drag to move the dog bed. Tap to launch the ball. Smash every treat brick and don't let the ball get by you." }
};
function parseDare(text) { const m = String(text).match(/^(?:([a-z]+):)?(\d+)(.*)$/) || []; const game = ARC[m[1]] ? m[1] : "zoomies"; return { game, target: Number(m[2]) || 0, rest: (m[2] || "0") + (m[3] || "") }; }
let aDares = (store.get("bdd:dares") || []).map(d => Object.assign({ game: "zoomies" }, d)), aDare = null, arcade = null, arcTab = "zoomies";
const aBest = Object.assign({ zoomies: Number(store.get("bdd:zbest")) || 0, snake: 0, fetch: 0 }, store.get("bdd:abest") || {});
// Oct 10 glitch: other games' scores were filed under Zoomies. Real Zoomies runs never get near 300.
if (aBest.zoomies > 300) { aBest.zoomies = 0; store.set("bdd:zbest", 0); store.set("bdd:abest", aBest); }
// Nov 7: Rummy Dawgs moved to 3-round traditional scoring (300 + match total, +100 for the match win).
// An old single-hand score converts to old + 200 (same as a one-round match won); the Sheet rows were converted too.
if (!store.get("bdd:rummy2")) { if (aBest.rummy) aBest.rummy = Math.min(800, aBest.rummy + 200); store.set("bdd:rummy2", 1); store.set("bdd:abest", aBest); }
// Golf is lower-is-better (strokes); everything else is higher-is-better.
const lowG = g => !!(typeof GAMEDEFS !== "undefined" && GAMEDEFS[g] && GAMEDEFS[g].low);
const fmtG = (g, n) => (typeof GAMEDEFS !== "undefined" && GAMEDEFS[g] && GAMEDEFS[g].fmt && n > 0) ? GAMEDEFS[g].fmt(n) : String(n || 0);
const betterG = (g, a, b) => lowG(g) ? (a > 0 && (!(b > 0) || a < b)) : a > b;
function setBest(g, v) { if (betterG(g, v, aBest[g] || 0)) { aBest[g] = v; store.set("bdd:abest", aBest); return true; } return false; }
// Arcade bests and saved dares live on the phone, so tie them to whoever is signed in:
// if a different player signs in on this phone, start them clean (their real bests come back from the server).
function ownLocal() {
  if (!me) return;
  if (store.get("bdd:aowner") !== me.id) {
    if (store.get("bdd:aowner")) { aDares = []; Object.keys(aBest).forEach(k => aBest[k] = 0); store.set("bdd:dares", aDares); store.set("bdd:abest", aBest); store.set("bdd:zbest", 0); }
    store.set("bdd:aowner", me.id);
  }
  const n = aDares.length; aDares = aDares.filter(d => d.from !== me.id);
  if (aDares.length !== n) store.set("bdd:dares", aDares);
  if (aDare && aDare.from === me.id) aDare = null;
}
function dropDare(d) { aDares = aDares.filter(x => x.id !== d.id); store.set("bdd:dares", aDares); renderArcSub(); }
// Medals: bronze / silver / gold score targets per game (golf: strokes, lower is better).
const MEDALS = { boom: [500, 2000, 2800], cab: [300, 600, 1000], zoomies: [10, 30, 60], snake: [10, 25, 45], fetch: [500, 1500, 3500], pupman: [1000, 3000, 6000], putt: [330, 380, 420], putt18: [650, 750, 830],
  hop: [1000, 5000, 12000], blocks: [300, 1500, 5000], cross: [500, 1500, 4000], jump: [300, 800, 2000], smash: [300, 700, 1200], duck: [20000, 50000, 85000],
  derby: [2000, 6000, 10000], dawgball: [50, 150, 300], kickret: [20, 45, 80], hoops: [60, 110, 160], pks: [500, 1000, 1600], golf: [45, 36, 30], golf18: [90, 76, 68],
  retro: [1500, 2500, 3500], darts: [500, 900, 1300], bowl: [100, 150, 200], punch: [500, 3000, 6000], volley: [1000, 2000, 3000], swim: [1500, 3000, 4000], shred: [1000, 2500, 4500],
  fg: [200, 400, 550], airhockey: [300, 700, 1200], tennis: [500, 1000, 1500], drive: [400, 900, 1500], drip: [700, 1200, 1600], pool: [800, 1500, 2200],
  td: [5000, 20000, 40000], pop: [500, 1500, 3000], trail: [1000, 2500, 4000], archery: [60, 80, 92], party: [400, 650, 850], dash: [2000, 8000, 20000],
  harvest: [3000, 10000, 20000], dvz: [500, 1500, 3000], trap: [500, 1500, 3500],  mjrush: [2000, 6000, 15000], unfair: [2000, 4500, 7500], pede: [5000, 15000, 40000], cube: [5000, 15000, 35000], mad: [5000, 15000, 30000],
  };
const MEDAL_ICON = ["", "🥉", "🥈", "🥇"], MEDAL_NAME = ["", "BRONZE", "SILVER", "GOLD"];
function medalOf(g, v) { const m = MEDALS[g]; if (!m || !(v > 0)) return 0; let n = 0; m.forEach((t, i) => { if (lowG(g) ? v <= t : v >= t) n = i + 1; }); return n; }
// Game of the Day (from the server): today's game, its daily board, and yesterday's champ.
const gotds = () => arcade ? (arcade.gotds ? Object.values(arcade.gotds) : arcade.gotd ? [arcade.gotd] : []).filter(g => g && ARC[g.game]) : [];
const gotd = game => gotds().find(g => g.game === game) || null;           // the Game of the Day entry for this game, if it is one
const gotdFor = cat => cat === "den" ? null : gotds().find(g => (g.cat || arcCat(g.game)) === cat) || null; // the Den stays chill: no Game of the Day
// Start screen for a game: your best, any dares waiting for this game, and a Go button.
// The Den's card games keep it chill: no medals, dares or Game of the Day, just your best and a deal button.
function denStart(game, panel, onGo) {
  panel.innerHTML = ""; panel.hidden = false;
  panel.append(el("h2", null, ARC[game].name), el("p", null, (ARC[game].blurb || ARC_BLURB[game] || "").replace(/\.$/, "") + "."));
  if (aBest[game]) panel.append(el("p", null, `Your best: ${fmtG(game, aBest[game])}`));
  const how = el("button", "textbtn", "How to play"); how.addEventListener("click", e => { e.stopPropagation(); openModal([el("h2", null, "How to play " + ARC[game].name), el("p", "sub", ARC[game].how)]); }); panel.append(how);
  const sv = typeof G !== "undefined" && G.saved ? G.saved(game) : null;
  if (sv) { const cb = el("button", "pill solid", `▶ Continue · ${sv.label}`); cb.addEventListener("click", e => { e.stopPropagation(); onGo(sv); }); panel.append(cb); }
  const go = el("button", sv ? "pill" : "pill solid", sv ? "New game" : "Deal me in 🐶"); go.addEventListener("click", e => { e.stopPropagation(); if (sv) G.dropSave(game); onGo(); });
  panel.append(go);
}
function denOver(game, score, panel, onAgain, title) {
  const newBest = setBest(game, score) && score > 0;
  const posted = score > 0 && me ? postArcade(game, score, KEY) : null;
  panel.innerHTML = ""; panel.hidden = false;
  panel.append(el("h2", null, title || (newBest ? "New best! 🐶" : "Good game")), el("div", "zbig", fmtG(game, score)), el("p", null, newBest ? "That's your best yet." : `Best: ${fmtG(game, aBest[game] || 0)}`));
  const col = el("div", "col"), again = el("button", "pill solid", "Play again"); again.addEventListener("click", e => { e.stopPropagation(); onAgain(); });
  const back = el("button", "pill", "Back to The Den"); back.addEventListener("click", e => { e.stopPropagation(); show("den"); });
  col.append(again, back); panel.append(col);
  if (posted) panel.append(shadeUpRow(game, score, posted));
}
function arcStart(game, panel, onGo) {
  ownLocal(); if (arcCat(game) === "den") return denStart(game, panel, onGo);
  panel.innerHTML = ""; panel.hidden = false;
  const dare = aDare && aDare.game === game ? aDare : null;
  panel.append(el("h2", null, dare ? `Beat ${fmtG(game, dare.target)}` : ARC[game].name));
  panel.append(el("p", null, dare ? `${dare.fromName} dared you. Your next run counts.` : ARC[game].how));
  const md = medalOf(game, aBest[game]);
  panel.append(el("p", null, `Your best: ${aBest[game] ? fmtG(game, aBest[game]) + (md ? " " + MEDAL_ICON[md] : "") : "none yet"}`));
  if (MEDALS[game]) panel.append(el("p", "medals", MEDALS[game].map((v, i) => `${MEDAL_ICON[i + 1]} ${fmtG(game, v)}`).join("   ")));
  const gd = gotd(game); if (gd) panel.append(el("p", "gotdline", gd.board.length ? `🎯 Game of the Day! Leader: ${gd.board[0].name} ${fmtG(game, gd.board[0].n)}` : "🎯 Game of the Day! Nobody's played it yet today."));
  if (!dare) aDares.filter(d => d.game === game).slice(-3).forEach(d => {
    const row = el("div", "zdare"); row.append(el("span", null, `${d.fromName} dared you: beat ${fmtG(game, d.target)}`));
    const b = el("button", "pill", "Take it"); b.addEventListener("click", e => { e.stopPropagation(); aDare = d; arcStart(game, panel, onGo); });
    row.append(b); panel.append(row);
  });
  const sv = typeof G !== "undefined" && G.saved ? G.saved(game) : null;
  if (sv) { const cb = el("button", "pill solid", `▶ Continue · ${sv.label}`); cb.addEventListener("click", e => { e.stopPropagation(); onGo(sv); }); panel.append(cb); }
  const go = el("button", sv ? "pill" : "pill solid", sv ? "New game" : dare ? "🐶 Let's go" : "🐶 Start"); go.addEventListener("click", e => { e.stopPropagation(); if (sv) G.dropSave(game); onGo(); });
  panel.append(go);
}
// Game over: saves your best, answers a dare if you took one, offers a rematch or a dare.
// "So close": how far from your best, and who you'd pass next on the all-time board.
function soClose(game, score, prev) {
  const lines = [], low = lowG(game), gap = (a, b) => Math.abs(a - b);
  const all = arcade && arcade.games && arcade.games[game] ? arcade.games[game].all.filter(x => !me || x.id !== me.id) : [];
  if (score > 0 && prev > 0 && !betterG(game, score, prev)) lines.push(score === prev ? "Tied your best!" : `${gap(score, prev)} away from your best.`);
  if (score > 0 && all.length) {
    const above = all.filter(x => !betterG(game, score, x.n) && x.n !== score), beat = all.length - above.length;
    if (!above.length) lines.push(`👑 That beats everyone. You're #1!`);
    else { const t = above[above.length - 1]; lines.push(`${gap(score, t.n)}${low ? " fewer strokes" : " more"} to pass ${t.name} for #${above.length}.`); }
  }
  const gd = gotd(game); if (gd && score > 0) {
    const lead = gd.board.filter(x => !me || x.id !== me.id)[0];
    lines.push(!lead || betterG(game, score, lead.n) ? "🎯 You lead today's Game of the Day!" : `🎯 Today's leader: ${lead.name} ${fmtG(game, lead.n)}`);
  }
  return lines;
}
function arcOver(game, score, panel, onAgain, title) {
  if (arcCat(game) === "den") return denOver(game, score, panel, onAgain, title);
  const prev = aBest[game] || 0, prevMedal = medalOf(game, prev);
  const newBest = setBest(game, score) && score > 0;
  // Older servers only know Zoomies; don't let other games' scores land on its board.
  // Post the score. If the leaderboard hasn't loaded yet or the network hiccups, keep it and retry later
  // (it used to be skipped silently, which could lose a great round).
  const posted = score > 0 && me && (game === "zoomies" || !arcade || !arcade.games || arcade.games[game]) ? postArcade(game, score, KEY) : null;
  panel.innerHTML = ""; panel.hidden = false;
  panel.append(el("h2", null, newBest ? "New best! 🐶" : title || (score === 0 ? "Bonk." : "Ruff.")));
  panel.append(el("div", "zbig", fmtG(game, score)), el("p", null, `Best: ${fmtG(game, aBest[game] || 0)}`));
  const nm = medalOf(game, score); if (nm > prevMedal) panel.append(el("p", "medalwin", `${MEDAL_ICON[nm]} ${MEDAL_NAME[nm]} MEDAL!`));
  soClose(game, score, prev).forEach(s => panel.append(el("p", "soclose", s)));
  const msg = el("p"); panel.append(msg);
  const dare = aDare && aDare.game === game ? aDare : null;
  if (dare) {
    aDare = null; dropDare(dare);
    const won = betterG(game, score, dare.target);
    msg.textContent = won ? `You beat ${dare.fromName}'s ${fmtG(game, dare.target)}. They'll hear about it. 😎` : `${dare.fromName}'s ${fmtG(game, dare.target)} stands. Ouch.`;
    if (won) celebrate();
    if (me) API("answerDare", me.id, KEY, dare.id, score).catch(e => toast(errMsg(e), 2200));
  } else if (newBest && score >= 5) celebrate();
  const col = el("div", "col");
  const again = el("button", "pill solid", "Run it back"); again.addEventListener("click", e => { e.stopPropagation(); onAgain(); });
  col.append(again);
  const known = game === "zoomies" || (arcade && arcade.games && arcade.games[game]);
  if (score > 0 && me && arcade && !known) col.append(el("p", "sub", "This game is brand new: leaderboard scores and dares turn on once the server is updated."));
  if (score > 0 && me && (known || !arcade)) { const d = el("button", "pill", `🎯 Dare someone to beat ${fmtG(game, score)}`); d.addEventListener("click", e => { e.stopPropagation(); openDarePicker(game, score); }); col.append(d); }
  panel.append(col);
  if (posted) panel.append(shadeUpRow(game, score, posted));
}
function postArcade(game, score, day) {
  const pend = (store.get("bdd:apend") || []).filter(p => !(p.g === game && p.d === day && !betterG(game, score, p.s)));
  pend.push({ g: game, s: score, d: day, id: me.id }); store.set("bdd:apend", pend.slice(-30));
  return API("submitArcade", me.id, day, score, game).then(a => {
    store.set("bdd:apend", (store.get("bdd:apend") || []).filter(p => !(p.g === game && p.d === day && p.s === score)));
    arcade = a; arcAt = Date.now(); syncBests(); renderArcade(); renderArcSub();
  }).catch(e => { if (/newest server/.test(errMsg(e))) store.set("bdd:apend", (store.get("bdd:apend") || []).filter(p => p.g !== game)); });
}
function retryArcade() { if (!me) return; (store.get("bdd:apend") || []).filter(p => p.id === me.id).slice(0, 5).forEach(p => postArcade(p.g, p.s, p.d)); }
// A brand-new game's scores get rejected until the server knows it, and the phone drops them. Once the server
// takes the game, send this phone's best up once if the server still has nothing from this player.
function recoverBests(a) {
  if (!me || !a || !a.games) return;
  Object.keys(a.games).forEach(k => {
    const mine = aBest[k] || 0, f = "bdd:arecov:" + k + ":" + me.id;
    if (mine > 0 && !(a.games[k].myBest > 0) && !store.get(f) && mine <= 99999) { store.set(f, 1); postArcade(k, mine, KEY); }
  });
}
function syncBests() { if (!arcade) return; const g = arcade.games || { zoomies: { myBest: arcade.myBest } }; Object.keys(g).forEach(k => setBest(k, g[k].myBest || 0)); }
const Z = { state: "idle", raf: 0, last: 0, W: 0, H: 0, dpr: 1, y: 0, vy: 0, pipes: [], score: 0, t: 0, dist: 0, dead: 0 };
const ZC = { grav: 1500, flap: -440, r: 18, pw: 62, space: 210 };
const zImg = {};
function zFace(code) {
  if (zImg[code]) return zImg[code];
  const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(dawgSvg(code, 64).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
  return zImg[code] = img;
}
[":dawgW:", ":dawgpog:", ":dawgpain:"].forEach(k => { zFace(k).onload = () => { if (active === "zoomies" && Z.state !== "play" && Z.state !== "dying" && Z.W) zDraw(); }; });
function zDark() { const c = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim(); return c && parseInt(c.replace("#", "").slice(0, 2), 16) < 80; }
function zSize() {
  const w = $("zwrap"), c = $("zc"), r = w.getBoundingClientRect();
  Z.dpr = Math.min(window.devicePixelRatio || 1, 2); Z.W = r.width; Z.H = r.height;
  c.width = Math.round(r.width * Z.dpr); c.height = Math.round(r.height * Z.dpr);
}
function zGap() { return Math.max(150, Math.min(190, Z.H * 0.27)); }
function zSpeed() { return Math.min(235, 150 + Z.score * 4); }
function zReset() {
  Z.y = Z.H * 0.42; Z.vy = 0; Z.pipes = []; Z.score = 0; Z.t = 0; Z.dist = 0; Z.dead = 0;
  for (let x = Z.W + 120; x < Z.W * 2.5; x += ZC.space) zAddPipe(x);
}
function zAddPipe(x) {
  const g = zGap(), ground = Z.H - 56, top = 70, gy = top + Math.random() * Math.max(10, ground - top - g);
  Z.pipes.push({ x, gy, g, passed: false });
}
function zFlap() {
  if (Z.state === "over") return;
  if (Z.state !== "play") { Z.state = "play"; $("zpanel").hidden = true; $("zhud").hidden = false; $("zhud").textContent = "0"; Z.last = performance.now(); zLoop(); }
  Z.vy = ZC.flap; chime("pop");
}
function zLoop() {
  cancelAnimationFrame(Z.raf);
  Z.raf = requestAnimationFrame(now => {
    const dt = Math.min(1 / 30, (now - Z.last) / 1000); Z.last = now;
    if (Z.state === "play" || Z.state === "dying") zStep(dt);
    zDraw();
    if (Z.state === "play" || Z.state === "dying") zLoop();
  });
}
function zStep(dt) {
  Z.t += dt; Z.vy += ZC.grav * dt; Z.y += Z.vy * dt;
  const ground = Z.H - 56, dx = Z.W * 0.3;
  if (Z.state === "dying") { if (Z.y >= ground - ZC.r) { Z.y = ground - ZC.r; zOver(); } return; }
  const sp = zSpeed() * dt; Z.dist += sp;
  Z.pipes.forEach(p => p.x -= sp);
  if (Z.pipes.length && Z.pipes[0].x < -ZC.pw - 20) Z.pipes.shift();
  const lastX = Z.pipes.length ? Z.pipes[Z.pipes.length - 1].x : Z.W;
  if (lastX < Z.W + 40) zAddPipe(lastX + ZC.space);
  if (Z.y < ZC.r) { Z.y = ZC.r; Z.vy = 0; }
  let hit = Z.y >= ground - ZC.r;
  Z.pipes.forEach(p => {
    if (!p.passed && p.x + ZC.pw < dx - ZC.r) { p.passed = true; Z.score++; $("zhud").textContent = Z.score; if (Z.score % 10 === 0) chime("win"); }
    const r = ZC.r - 3; // a little forgiveness
    if (dx + r > p.x && dx - r < p.x + ZC.pw && (Z.y - r < p.gy || Z.y + r > p.gy + p.g)) hit = true;
  });
  if (hit) { Z.state = "dying"; Z.vy = Math.max(Z.vy, 120); chime("lose"); if (navigator.vibrate) try { navigator.vibrate(40); } catch (e) {} if (Z.y >= ground - ZC.r) zOver(); }
}
function zBone(c, x, y, w, h, up) {
  const bone = "#f3ead7", edge = "#c9b99a";
  c.fillStyle = bone; c.strokeStyle = edge; c.lineWidth = 3;
  c.beginPath(); if (c.roundRect) c.roundRect(x + 8, y, w - 16, h, 6); else c.rect(x + 8, y, w - 16, h); c.fill(); c.stroke();
  const ky = up ? y + h - 4 : y + 4; // knobby end at the gap
  [x + 12, x + w - 12].forEach(kx => { c.beginPath(); c.arc(kx, ky, 15, 0, Math.PI * 2); c.fill(); c.stroke(); });
  c.fillStyle = bone; c.fillRect(x + 10, up ? y + h - 22 : y + 6, w - 20, 16);
}
function zDraw() {
  const c = $("zc").getContext("2d"), W = Z.W, H = Z.H, dark = zDark(), ground = H - 56;
  c.setTransform(Z.dpr, 0, 0, Z.dpr, 0, 0);
  const sky = c.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, dark ? "#1b2340" : "#8fd3ff"); sky.addColorStop(1, dark ? "#3a2f4f" : "#d9f1ff");
  c.fillStyle = sky; c.fillRect(0, 0, W, H);
  // clouds / stars drift slowly
  c.fillStyle = dark ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.85)";
  for (let i = 0; i < 5; i++) {
    const x = ((i * 157 - Z.dist * 0.2) % (W + 120) + W + 120) % (W + 120) - 60, y = 40 + (i * 73) % (H * 0.45);
    if (dark) { c.beginPath(); c.arc(x, y, 1.6, 0, 7); c.fill(); }
    else { c.beginPath(); c.arc(x, y, 16, 0, 7); c.arc(x + 18, y - 6, 20, 0, 7); c.arc(x + 38, y, 15, 0, 7); c.fill(); }
  }
  Z.pipes.forEach(p => { zBone(c, p.x, -20, ZC.pw, p.gy + 20, true); zBone(c, p.x, p.gy + p.g, ZC.pw, ground - p.gy - p.g + 4, false); });
  // ground: grass + dirt with moving stripes
  c.fillStyle = dark ? "#3b5d2e" : "#7cc35b"; c.fillRect(0, ground, W, 12);
  c.fillStyle = dark ? "#4a3626" : "#c99a63"; c.fillRect(0, ground + 12, W, H - ground - 12);
  c.fillStyle = dark ? "rgba(0,0,0,0.18)" : "rgba(0,0,0,0.08)";
  for (let x = -(Z.dist % 28); x < W; x += 28) c.fillRect(x, ground + 20, 14, 6);
  // the dawg
  const img = zFace(Z.state === "dying" || Z.state === "over" ? ":dawgpain:" : Z.vy < -150 ? ":dawgpog:" : ":dawgW:");
  const ang = Z.state === "idle" ? 0 : Math.max(-0.45, Math.min(1.1, Z.vy / 600));
  const by = Z.state === "idle" ? Z.y + Math.sin(performance.now() / 260) * 6 : Z.y;
  c.save(); c.translate(W * 0.3, by); c.rotate(ang);
  if (img.complete) c.drawImage(img, -26, -26, 52, 52); else { c.fillStyle = "#c98b4f"; c.beginPath(); c.arc(0, 0, ZC.r, 0, 7); c.fill(); }
  c.restore();
}
function zIdle() {
  cancelAnimationFrame(Z.raf); Z.state = "idle"; zSize(); zReset();
  const idle = () => { if (Z.state !== "idle" || active !== "zoomies") return; zDraw(); Z.raf = requestAnimationFrame(idle); };
  idle();
}
function zPanelStart() { $("zhud").hidden = true; arcStart("zoomies", $("zpanel"), zFlap); }
function zOver() {
  Z.state = "over"; cancelAnimationFrame(Z.raf); zDraw();
  arcOver("zoomies", Z.score, $("zpanel"), () => { zIdle(); zPanelStart(); }, Z.score >= 10 ? hype(HYPE.win, 40 + Z.score) : null);
  Z.dead = performance.now();
}
function openDarePicker(game, score) {
  const others = (shade.players || []).filter(x => me && x.id !== me.id);
  if (!others.length) { toast("Nobody in your crews to dare yet. Invite some friends.", 2400); return; }
  const list = el("div", "pickgrid");
  const q = el("input"); q.placeholder = "Search names"; q.setAttribute("aria-label", "Search names");
  const draw = () => {
    list.innerHTML = ""; const t = q.value.trim().toLowerCase();
    others.filter(o => !t || o.name.toLowerCase().includes(t)).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 30).forEach(o => {
      const ga = arcade && arcade.games && arcade.games[game], theirs = ga ? ((ga.all || []).find(x => x.id === o.id) || {}).n || 0 : 0;
      const beaten = theirs > 0 && !betterG(game, score, theirs);
      const b = el("button", "pill", beaten ? `${o.name} · already has ${fmtG(game, theirs)}` : o.name);
      if (beaten) { b.disabled = true; b.style.opacity = "0.45"; }
      b.addEventListener("click", () => {
        b.disabled = true; b.textContent = "Sending…";
        API("sendDare", me.id, o.id, KEY, score, game).then(st => { shade = st; closeModal(); toast(`Dare sent to ${o.name} 🎯`, 1800); })
          .catch(e => { b.disabled = false; b.textContent = o.name; toast(errMsg(e), 2400); });
      });
      list.appendChild(b);
    });
  };
  q.addEventListener("input", draw); draw();
  openModal([el("h2", null, `Dare someone to beat ${fmtG(game, score)}`), el("p", "sub", `In ${ARC[game].name}. They get it next time they open the app.`), others.length > 6 ? q : el("span"), list]);
}
function zShown() { requestAnimationFrame(() => { zIdle(); zPanelStart(); }); if (!arcade) refreshArcade(); }
function zHidden() { if (Z.state === "play" || Z.state === "dying") { Z.state = "idle"; } cancelAnimationFrame(Z.raf); }
$("zwrap").addEventListener("pointerdown", e => { if (e.target.closest("button") || e.target.closest(".zpanel")) return; e.preventDefault(); zFlap(); });
document.addEventListener("keydown", e => { if (active === "zoomies" && (e.code === "Space" || e.key === "ArrowUp") && Z.state !== "over") { e.preventDefault(); zFlap(); } });
window.addEventListener("resize", () => { if (active === "zoomies" && Z.state === "idle") zIdle(); });
document.querySelectorAll(".arc-board").forEach(b => b.addEventListener("click", () => { arcTab = active === "game" ? G.key : ARC[active] ? active : arcTab; hofCat = active === "sports" || active === "den" ? active : active === "game" && ARC[arcTab] ? arcCat(arcTab) : "arcade"; hofOpen = ARC[arcTab] && (active === "game" || ARC[active]) ? arcTab : null; show("scores"); scoreTab("arcade"); refreshArcade(); renderArcade(); }));
// arcAt: when the boards last came from the server. The Den re-fetches when it's over a minute old, so other people's
// plays since you opened the app show up (it used to fetch once per app open and go stale).
let arcAt = 0, arcBusy = false, arcSeq = 0, denBoardFill = null;
function refreshArcade(auto) {
  if (!me || (auto && arcBusy)) return;
  arcBusy = true; const seq = ++arcSeq;
  ownLocal(); retryArcade(); API("getArcade", me.id, KEY).then(a => { arcBusy = false; if (seq !== arcSeq) return; arcAt = Date.now(); setTimeout(renderDenStrip); recoverBests(a); arcade = a; syncBests(); if (denBoardFill) denBoardFill(); renderArcade(); renderArcSub(); if (active === "scores") renderScores(); if (active === "arcade" || active === "sports" || active === "den") renderArcHub(active); }).catch(() => { arcBusy = false; });
}
// Hall of Fame: every game as one row with its champion and your best; tap a row for the top 10.
let hofCat = "arcade", hofOpen = null;
function renderArcade() {
  const box = $("hof"); if (!box) return;
  document.querySelectorAll("#hof-seg button").forEach(b => b.classList.toggle("on", b.dataset.cat === hofCat));
  box.innerHTML = "";
  const games = arcade && arcade.games;
  let keys = arcOrder().filter(k => hofCat === "mine" ? aBest[k] > 0 : arcCat(k) === hofCat);
  if (hofCat === "mine" && !keys.length) { box.appendChild(el("p", "note", "Play any arcade or sports game and your bests show up here.")); return; }
  // Same sections as the Arcade / Sports / Den screens. Anything unlisted lands in its category's last section.
  const secs = c => c === "den" ? DEN_SECTIONS.concat([{ icon: "🃏", name: "Card games & more", sub: "Play anytime.", keys: [] }]) : ARC_GROUPS[c] || [];
  const parts = (hofCat === "mine" ? ["arcade", "sports", "den"] : [hofCat]).flatMap(c => {
    const gs = secs(c), placed = new Set(gs.flatMap(g => g.keys)), inCat = keys.filter(k => arcCat(k) === c);
    if (!gs.length) return [[null, inCat]];
    return gs.map((g, i) => [g, (c === "den" ? g.keys.filter(k => inCat.includes(k)) : inCat.filter(k => g.keys.includes(k))).concat(i === gs.length - 1 ? inCat.filter(k => !placed.has(k)) : [])]);
  }).filter(x => x[1].length);
  parts.forEach(([g, ks]) => {
    if (g) { const h = el("div", "arc-sec arc-grp"); h.append(el("span", null, g.icon), el("b", null, g.name), el("small", null, g.sub)); box.appendChild(h); }
    ks.forEach(hofItem);
  });
  function hofItem(k) {
    if (games && games[k] && games[k].daily) return box.appendChild(dailyHof(k, games[k]));
    const g = games && games[k], list = (g && g.all) || [], top = list[0];
    const row = el("button", "hof-row" + (hofOpen === k ? " open" : ""));
    const ic = el("span", "gicon"); ic.appendChild(emo(ARC[k].icon, 24));
    const mid = el("span"); mid.append(el("b", null, ARC[k].name));
    const myRank = me ? list.findIndex(x => x.id === me.id) : -1;
    mid.appendChild(el("small", null, aBest[k] ? `You: ${fmtG(k, aBest[k])}${myRank >= 0 ? ` · #${myRank + 1}` : ""}` : "You: not played"));
    const ch = el("span", "champ");
    if (top) { ch.append(el("b", null, `👑 ${top.name}`)); ch.appendChild(el("small", null, fmtG(k, top.n))); }
    else ch.appendChild(el("small", null, arcade ? "No champ yet" : "…"));
    row.append(ic, mid, ch);
    row.addEventListener("click", () => { hofOpen = hofOpen === k ? null : k; arcTab = k; renderArcade(); });
    box.appendChild(row);
    if (hofOpen === k) {
      const d = el("div", "hof-detail"), ol = el("ol", "rank-list");
      if (!list.length) ol.appendChild(el("li", "dim", arcade ? "No scores yet. Be the first." : "Loading…"));
      list.forEach(x => { const rk = 1 + list.filter(y => betterG(k, y.n, x.n)).length; const li = el("li", (rk === 1 ? "lead" : "") + (me && x.id === me.id ? " league-me" : "")); li.append(el("span", "rk", rk), el("span", "nm", x.name), el("span", "ct", fmtG(k, x.n))); ol.appendChild(li); });
      const play = el("button", "pill solid", `🐶 Play ${ARC[k].name}`); play.dataset.play = k;
      d.append(ol, play); box.appendChild(d);
    }
  }
}
// Daily Den puzzles: Today · This week (best 5 days) · All time (average day, 5+ days to rank).
function dailyHof(k, g) {
  const wrap = el("div"), top = g.week[0], mw = g.myWeek;
  const row = el("button", "hof-row" + (hofOpen === k ? " open" : ""));
  const ic = el("span", "gicon"); ic.appendChild(emo(ARC[k].icon, 24));
  const mid = el("span"); mid.append(el("b", null, ARC[k].name));
  const wr = mw ? 1 + g.week.filter(x => x.n > mw.n).length : 0;
  mid.appendChild(el("small", null, mw ? `You: ${mw.n} this week · #${wr}` : "You: not played this week"));
  const ch = el("span", "champ");
  if (top) { ch.append(el("b", null, `👑 ${top.name}`)); ch.appendChild(el("small", null, `${top.n} this week`)); } else ch.appendChild(el("small", null, "No one yet this week"));
  row.append(ic, mid, ch); row.addEventListener("click", () => { hofOpen = hofOpen === k ? null : k; arcTab = k; renderArcade(); });
  wrap.appendChild(row);
  if (hofOpen === k) {
    const d = el("div", "hof-detail");
    const sect = (title, list, fmt, empty) => { d.appendChild(el("div", "arc-sec", title)); const ol = el("ol", "rank-list");
      if (!list.length) ol.appendChild(el("li", "dim", empty));
      list.forEach((x, i) => { const rk = i + 1; const li = el("li", (rk === 1 ? "lead" : "") + (me && x.id === me.id ? " league-me" : "")); li.append(el("span", "rk", rk), el("span", "nm", x.name), el("span", "ct", fmt(x))); ol.appendChild(li); });
      d.appendChild(ol); };
    sect("Today", (g.today || []).slice(0, 10), x => `${x.n}`, "Nobody's played today yet.");
    sect("This week · best 5 days", g.week, x => `${x.n} · ${x.days}d`, "Nobody's played this week yet.");
    sect("All time · average day", g.all, x => x.days >= 5 ? `${x.n} avg · ${x.days}d` : `${x.n} avg · ${x.days}d (needs 5)`, "No scores yet.");
    const play = el("button", "pill solid", `Play ${ARC[k].name}`); play.dataset.play = k; d.appendChild(play);
    wrap.appendChild(d);
  }
  return wrap;
}
document.querySelectorAll("#hof-seg button").forEach(b => b.addEventListener("click", () => { hofCat = b.dataset.cat; hofOpen = null; renderArcade(); }));
const ARC_BLURB = { zoomies: "Tap to fly. Dodge the bones.", snake: "Swipe to steer. Eat bones, grow longer.", fetch: "Bounce the ball. Smash the treats." };
const ARC_ORDER = ["unfair", "pede", "cube", "sgroups", "hive", "pips", "sudoku", "euchre", "crib", "crazy", "sevens", "rummy", "skipbo", "solitaire", "topdogs", "leash", "boneball", "mahjong", "party", "pupman", "pupshot", "blumji", "squad", "dig", "mjrush", "mjzen", "trap", "dash", "zoomies", "snake", "fetch", "mad", "drive", "hop", "blocks", "cross", "harvest", "td", "dvz", "pop", "trail", "putt", "putt18", "smash", "jump", "drip",
  "retro", "seven", "duck", "derby", "dawgball", "kickret", "fg", "hoops", "pks", "tennis", "volley", "punch", "airhockey", "golf", "golf18", "archery", "darts", "bowl", "pool", "swim", "shred"];
// Sections inside the Arcade (4) and Sports (3) hubs. Order inside a section follows ARC_ORDER.
// NEW / UPDATED tags. When a game ships or gets a real upgrade, add a line: key: ["new" or "upd", "YYYY-MM-DD"].
// The tag shows on its card (and a NEW/UPDATED flag on the home hub button) for 7 days, then drops off on its own.
const FRESH = { bmini: ["new", "2026-12-20"], retro: ["new", "2026-12-06"], digd: ["new", "2026-12-03"], hook: ["upd", "2026-11-26"], sevens: ["upd", "2026-11-30"], boom: ["new", "2026-11-26"], cab: ["upd", "2026-12-06"], dash: ["upd", "2026-11-26"], blumji: ["upd", "2026-11-26"], pupshot: ["upd", "2026-11-26"], feud: ["new", "2026-11-26"], mad: ["new", "2026-11-14"], seven: ["upd", "2026-11-08"], scapes: ["new", "2026-11-08"], skipbo: ["new", "2026-11-07"], rummy: ["upd", "2026-11-07"], unfair: ["new", "2026-11-07"], pede: ["new", "2026-11-07"], cube: ["new", "2026-11-07"], fall: ["new", "2026-11-06"], cliff: ["new", "2026-11-06"], waffle: ["new", "2026-11-04"], guess: ["new", "2026-11-04"], midi: ["new", "2026-11-04"], links: ["new", "2026-11-04"], dlords: ["upd", "2026-11-07"], dawgball: ["upd", "2026-11-02"] };
function freshTag(k) { const f = FRESH[k]; if (!f) return null; const age = (Date.now() - new Date(f[1] + "T00:00:00").getTime()) / 864e5; return age >= 0 && age < 7 ? f[0] : null; }
function freshEl(k, cls) { const t = freshTag(k); return t ? el("span", "fresh " + t + (cls ? " " + cls : ""), t === "new" ? "NEW" : "UPDATED") : null; }
function markFreshHubs() {
  ["arcade", "sports", "den"].forEach(cat => {
    const b = document.querySelector('.hub-btn[data-go="' + cat + '"]'); if (!b) return;
    const old = b.querySelector(".fresh"); if (old) old.remove();
    // Home only flags brand-new games, and only for their first 3 days, so the badge still means something.
    // (Updates still get their tag on the game's own card.)
    const ks = Object.keys(ARC).filter(k => arcCat(k) === cat && freshTag(k) === "new" && (Date.now() - new Date(FRESH[k][1] + "T00:00:00").getTime()) / 864e5 < 3);
    if (ks.length) b.appendChild(el("span", "fresh hub new", "NEW"));
  });
}
const ARC_GROUPS = {
  arcade: [
    { icon: "🕹️", name: "Retro Classics", sub: "Old-school arcade, Dawg style.", keys: ["unfair", "pede", "cube", "pupman", "squad", "dig", "fetch", "blocks", "cross"] },
    { icon: "🏃", name: "Run & Jump", sub: "Reflexes. Don't crash.", keys: ["cab", "mad", "fall", "cliff", "hook", "dash", "drive", "hop", "jump", "zoomies", "snake", "blumji", "pupshot", "harvest"] },
    { icon: "💥", name: "Blast & Battle", sub: "Shoot, smash, defend.", keys: ["boom", "dlords", "smash", "pop", "td", "dvz"] },
    { icon: "🧠", name: "Chill & Think", sub: "Puzzles, putts and party games.", keys: ["trap", "mjrush", "mjzen", "putt", "putt18", "drip", "trail", "party"] }
  ],
  sports: [
    { icon: "🏈", name: "Ball Games", sub: "Football, baseball, hoops, soccer.", keys: ["retro", "seven", "fg", "kickret", "dawgball", "derby", "hoops", "pks", "volley"] },
    { icon: "🎯", name: "Aim & Accuracy", sub: "Steady paws.", keys: ["golf", "golf18", "darts", "archery", "bowl", "pool", "duck"] },
    { icon: "🥊", name: "Head-to-Head & Racing", sub: "Beat the cat. Beat the clock.", keys: ["tennis", "airhockey", "punch", "swim", "shred"] }
  ]
};
const arcOrder = () => ARC_ORDER.filter(k => ARC[k]).concat(Object.keys(ARC).filter(k => !ARC_ORDER.includes(k)));
const arcCat = k => (ARC[k] && ARC[k].cat) || "arcade";
function renderArcSub() {
  ownLocal();
  ["arcade", "sports", "den"].forEach(cat => {
    const n = aDares.filter(d => ARC[d.game] && arcCat(d.game) === cat).length, total = arcOrder().filter(k => arcCat(k) === cat).length;
    let txt = n ? `🎯 ${n} dare${n > 1 ? "s" : ""}` : `${total} games`;
    if (cat === "den" && !n) { const ks = DEN_PUZ.filter(k => ARC[k]), d = ks.filter(k => denStatus(k)[1]).length; txt = d ? `${d} of ${ks.length} done today` : `${ks.length} new puzzles today`; }
    if ($("sub-" + cat)) $("sub-" + cat).textContent = txt;
  });
}
// ---- The Den's daily puzzles: home-style cards with today's status, and a NYT-style results card ----
// The Den's dailies, in two sections, in a fixed order (re-ranked by hand every month or so from play counts, so the
// order doesn't shift under people's thumbs day to day). NEW games are pinned first for their first week.
// Finished puzzles sink to the bottom of their section as a slim row.
// Feud: a temp Den game for Thanksgiving weekend 2026 (games/g_feud.js). After FEUD_END it isn't registered at all. Pulled a day early (Nov 29) at Sam's ask; set new dates to bring it back at Christmas.
const FEUD_END = "2026-11-28", FEUD_ON = KEY <= FEUD_END;
// Bonus Mini: a one-off 5x5 in games/g_midi.js (key bmini), shown through BONUS_END only.
const BONUS_END = "2026-12-21", BONUS_ON = KEY <= BONUS_END;
const DEN_SECTIONS = [
  { icon: "✏️", name: "Words", sub: "Crosswords, chains and word hunts.", keys: (FEUD_ON ? ["feud"] : []).concat(BONUS_ON ? ["bmini"] : [], ["links", "scapes", "digd", "waffle", "midi", "guess", "sgroups", "hive"]) },
  { icon: "🧩", name: "Logic", sub: "Numbers, grids and paths.", compact: true, keys: ["leash", "topdogs", "mahjong", "pips", "sudoku", "boneball"] }
];
const DEN_PUZ = DEN_SECTIONS.flatMap(g => g.keys);
function denRec(k, d) { return me ? store.get("bdd:den:" + k + ":" + KEY + (d === undefined ? "" : ":" + d) + ":" + me.id) : null; }
function denStatus(k) {
  if (k === "sgroups") { const r = denRec(k); return r && r.done ? ["Done", true, r.score ? `Solved · ${r.score} pts` : "Done for today"] : r && r.order ? ["Continue", false, "In progress"] : ["Play", false, null]; }
  if (k === "midi") { const r = denRec(k); return r && r.done ? ["Done", true, r.score ? `Solved · ${r.score} pts` : "Done for today"] : r && r.fill && r.fill.some(Boolean) ? ["Continue", false, "In progress"] : ["Play", false, null]; }
  if (k === "waffle") { const r = denRec(k); return r && r.done ? ["Done", true, r.score ? `${r.won ? "Fixed" : "Out of swaps"} · ${r.score} pts` : "Done for today"] : r && r.used ? ["Continue", false, `${15 - r.used} swaps left`] : ["Play", false, null]; }
  if (k === "scapes") { const r = denRec(k); return r && r.done ? ["Done", true, r.score ? `Filled · ${r.score} pts` : "Done for today"] : r && r.found && r.found.length ? ["Continue", false, `${r.found.length} of ${r.n} words`] : ["Play", false, null]; }
  if (k === "digd") { const r = denRec(k); return r && r.done ? ["Done", true, r.score != null ? `Dug ${r.score} ft` : "Done for today"] : r && r.ans && r.ans.length ? ["Continue", false, `${r.ans.length} of 7 prompts`] : ["Play", false, null]; }
  if (k === "guess") { const r = denRec(k); return r && r.done ? ["Done", true, r.score ? `${r.won ? "Got it" : "Missed"} · ${r.score} pts` : "Done for today"] : r && r.guesses && r.guesses.length ? ["Continue", false, `${r.guesses.length} of 15 guesses`] : ["Play", false, null]; }
  if (k === "links") { const r = denRec(k); return r && r.done ? ["Done", true, r.score ? `Linked · ${r.score} pts` : "Done for today"] : r && r.rev ? ["Continue", false, "In progress"] : ["Play", false, null]; }
  if (k === "hive") { const r = denRec(k); return r && r.found && r.found.length ? ["Continue", false, `${r.score} pts · ${r.found.length} words`] : ["Play", false, null]; }
  if (k !== "pips" && k !== "sudoku") { const r = denRec(k); return r && r.done ? ["Done", true, r.score ? `Solved · ${r.score} pts` : "Done for today"] : r && r.el ? ["Continue", false, "In progress"] : ["Play", false, null]; }
  const n = [0, 1, 2].filter(d => { const r = denRec(k, d); return r && r.done; }).length;
  return n === 3 ? ["Done", true, "All 3 solved"] : n ? ["Continue", false, `${n} of 3 solved`] : ["Play", false, null];
}
// Little drawn icons for the Den dailies, in the same spirit as the core four's (no emoji in a big box).
const DEN_ICONS = {
  feud: [5, 14.5, 24].map((y, i) => `<rect x="4" y="${y}" width="28" height="7.5" rx="2.5" fill="${i === 1 ? "#e9b949" : "#1f3a8a"}"/>`).join(""),
  midi: '<rect x="3" y="3" width="30" height="30" rx="2" fill="var(--ink)"/>' + [[0,0],[1,0],[2,0],[4,0],[0,1],[2,1],[3,1],[4,1],[0,2],[1,2],[3,2],[4,2],[0,3],[1,3],[2,3],[4,3],[1,4],[2,4],[3,4],[4,4]].map(([x, y]) => `<rect x="${4.5 + x * 5.6}" y="${4.5 + y * 5.6}" width="4.6" height="4.6" fill="var(--bg)"/>`).join(""),
  waffle: [0,1,2,3,4].flatMap(y => [0,1,2,3,4].filter(x => !(x % 2 && y % 2)).map(x => `<rect x="${3 + x * 6.2}" y="${3 + y * 6.2}" width="5.2" height="5.2" rx="1" fill="${(x + y * 3) % 4 ? "var(--hit)" : "var(--near)"}"/>`)).join(""),
  links: '<path d="M18 9v18" stroke="var(--ink)" stroke-width="2.5"/>' + [3, 14, 25].map((y, i) => `<rect x="6" y="${y}" width="24" height="8" rx="4" fill="${i === 1 ? "var(--near)" : "var(--hit)"}"/>`).join(""),
  scapes: '<circle cx="18" cy="18" r="14" fill="none" stroke="var(--ink)" stroke-width="2.5"/>' + [[18,9],[10,22],[26,22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="var(--st-span)"/>`).join("") + '<path d="M18 9L10 22L26 22" stroke="var(--st-span)" stroke-width="2" fill="none"/>',
  hive: [[18,18,"var(--g0)"],[18,6.5,"var(--ink)"],[28,12.2,"var(--ink)"],[28,23.8,"var(--ink)"],[18,29.5,"var(--ink)"],[8,23.8,"var(--ink)"],[8,12.2,"var(--ink)"]].map(([x, y, f]) => `<polygon points="${[0,1,2,3,4,5].map(a => (x + 5.6 * Math.cos(a * Math.PI / 3)).toFixed(1) + "," + (y + 5.6 * Math.sin(a * Math.PI / 3)).toFixed(1)).join(" ")}" fill="${f}" ${f === "var(--ink)" ? 'opacity=".55"' : ""}/>`).join(""),
  digd: '<rect x="3" y="3" width="30" height="30" rx="4" fill="#8a5a2e"/><rect x="3" y="3" width="30" height="8" rx="4" fill="#7cb342"/><rect x="3" y="23" width="30" height="10" rx="4" fill="#55351c"/><g transform="rotate(-25 18 22)"><rect x="11" y="20.5" width="14" height="3" fill="#f3ead8"/><circle cx="11" cy="20.5" r="2.4" fill="#f3ead8"/><circle cx="11" cy="23.5" r="2.4" fill="#f3ead8"/><circle cx="25" cy="20.5" r="2.4" fill="#f3ead8"/><circle cx="25" cy="23.5" r="2.4" fill="#f3ead8"/></g>',
  guess: '<circle cx="18" cy="18" r="15" fill="#5b8def"/><circle cx="18" cy="18" r="10.5" fill="#e9b949"/><circle cx="18" cy="18" r="6" fill="#e5603f"/><circle cx="18" cy="18" r="2" fill="var(--bg)"/>',
  sgroups: [[3,3,"var(--g0)"],[19,3,"var(--g1)"],[3,19,"var(--g2)"],[19,19,"var(--g3)"]].map(([x, y, f]) => `<circle cx="${x + 7}" cy="${y + 7}" r="7" fill="${f}"/>`).join(""),
  sudoku: '<rect x="3" y="3" width="30" height="30" rx="3" fill="none" stroke="var(--ink)" stroke-width="2.2"/><path d="M13 3v30M23 3v30M3 13h30M3 23h30" stroke="var(--ink)" stroke-width="1.2" opacity=".6"/>' + [[8,11,"5"],[28,11,"1"],[18,21,"9"],[8,31,"3"],[28,31,"7"]].map(([x, y, t]) => `<text x="${x}" y="${y}" font-size="8.5" font-weight="800" text-anchor="middle" fill="var(--ink)" font-family="sans-serif">${t}</text>`).join(""),
  pips: '<rect x="4" y="10" width="28" height="16" rx="3" fill="var(--ink)"/><path d="M18 12v12" stroke="var(--bg)" stroke-width="1.5"/>' + [[9,15],[13,21],[11,18],[23,15],[27,15],[23,21],[27,21]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="var(--bg)"/>`).join(""),
  topdogs: [[0,0,"var(--g2)"],[1,0,"var(--g2)"],[2,0,"var(--g0)"],[0,1,"var(--g3)"],[1,1,"var(--g1)"],[2,1,"var(--g0)"],[0,2,"var(--g3)"],[1,2,"var(--g1)"],[2,2,"var(--g1)"]].map(([x, y, f]) => `<rect x="${3 + x * 10.2}" y="${3 + y * 10.2}" width="9.6" height="9.6" fill="${f}"/>`).join("") + [[0,0],[2,1],[1,2]].map(([x, y]) => `<circle cx="${7.8 + x * 10.2}" cy="${7.8 + y * 10.2}" r="2.6" fill="var(--g-ink)"/>`).join(""),
  leash: '<path d="M7 7h22v7.3H7v7.4h22V29H7" stroke="var(--hit)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="7" r="4" fill="var(--ink)"/><circle cx="7" cy="29" r="4" fill="var(--ink)"/>',
  boneball: [[0,0,1],[1,0,0],[0,1,0],[1,1,1]].map(([x, y, b]) => b ? `<circle cx="${10 + x * 16}" cy="${10 + y * 16}" r="6" fill="#c8dc3c"/>` : `<g transform="translate(${10 + x * 16} ${10 + y * 16}) rotate(-35)"><rect x="-6" y="-1.8" width="12" height="3.6" fill="var(--ink)"/><circle cx="-6" cy="-1.8" r="2.2" fill="var(--ink)"/><circle cx="-6" cy="1.8" r="2.2" fill="var(--ink)"/><circle cx="6" cy="-1.8" r="2.2" fill="var(--ink)"/><circle cx="6" cy="1.8" r="2.2" fill="var(--ink)"/></g>`).join(""),
  mahjong: [[10,4,"var(--g2)"],[4,12,"var(--g-tile)"],[16,12,"var(--g-tile)"]].map(([x, y, f]) => `<rect x="${x}" y="${y}" width="15" height="20" rx="2.5" fill="${f}" stroke="var(--ink)" stroke-width="1.6"/>`).join("") + '<circle cx="11.5" cy="22" r="3" fill="none" stroke="#e5603f" stroke-width="1.6"/><path d="M23.5 18v8" stroke="var(--hit)" stroke-width="2"/>'
};
function denIcon(k, px) {
  if (!DEN_ICONS[k]) return emo(ARC[k].icon, px);
  const sp = document.createElement("span"); sp.className = "den-svg"; sp.style.width = sp.style.height = px + "px";
  sp.innerHTML = `<svg viewBox="0 0 36 36" width="${px}" height="${px}" aria-hidden="true">${DEN_ICONS[k]}</svg>`; return sp;
}
const denName = k => ARC[k] ? ARC[k].name.replace(/^The /, "") : k;
// ---- Den Four: a chill, separate leaderboard for The Den ----
// Each Den daily ranks the crew today (5 for 1st, 4, 3, 2, then 1 for finishing; ties share). Your best 4 count, so
// nobody has to grind all of them and a Waffle-only player can still win the day. Server mirrors the points in denFour_.
// One winner a day (Sam, Dec 27, 2026): tied points go to the most points over every Den puzzle played (`all`), then to
// whoever got their four in first (`at`, the last of their four rows in the Arcade tab). `pl` is the place, never shared.
function myDenScore(k) {
  if (!me) return 0;
  if (k === "pips" || k === "sudoku") return Math.max(0, ...[0, 1, 2].map(d => { const r = denRec(k, d); return (r && r.done && r.score) || 0; }));
  const r = denRec(k); return (r && (r.done || k === "hive") && r.score) || 0;
}
function denToday() {
  const pts = {}, names = {};
  DEN_PUZ.forEach(k => {
    const list = ((arcade && arcade.games && arcade.games[k] && arcade.games[k].today) || []).map(x => ({ id: x.id, name: x.name, n: x.n, at: x.at || Infinity }));
    const mine = myDenScore(k);
    if (me && mine > 0) { const m = list.find(x => x.id === me.id); if (!m) list.push({ id: me.id, name: me.name, n: mine, at: Infinity }); else m.n = Math.max(m.n, mine); }
    list.forEach(x => { names[x.id] = x.name; const better = list.filter(o => o.n > x.n).length; (pts[x.id] = pts[x.id] || []).push([k, Math.max(1, 5 - better), better + 1, x.at]); });
  });
  return Object.keys(pts).map(id => { const sum = l => l.reduce((a, x) => a + x[1], 0), p = pts[id].sort((a, b) => b[1] - a[1] || (a[3] === b[3] ? 0 : a[3] < b[3] ? -1 : 1)).slice(0, 4); return { id, name: me && id === me.id ? me.name : names[id], n: sum(p), all: sum(pts[id]), at: Math.max(...p.map(x => x[3])), picks: p }; })
    .sort((a, b) => b.n - a.n || b.all - a.all || (a.at === b.at ? (a.id < b.id ? -1 : 1) : a.at < b.at ? -1 : 1))
    .map((x, i) => Object.assign(x, { pl: i + 1 }));
}
const ordinal = n => n + (n % 100 > 10 && n % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
const placeOf = (list, id) => { const x = list.find(y => y.id === id); return x ? list.filter(y => y.n > x.n).length + 1 : 0; };
function renderDen4() {
  const box = $("den4"); if (!box) return; box.innerHTML = "";
  // While old numbers are being replaced, say so instead of showing a rank that's about to jump.
  const stale = !arcade || (arcBusy && Date.now() - arcAt > 60000); box.classList.toggle("stale", stale);
  const list = denToday(), mine = me && list.find(x => x.id === me.id), picks = mine ? mine.picks : [];
  const head = el("div", "d4-head"); head.append(el("b", null, "Your Den Four"), el("small", null, "Best 4 puzzles count")); box.appendChild(head);
  const slots = el("div", "d4-slots");
  for (let i = 0; i < 4; i++) {
    const p = picks[i], s = el("span", "d4-slot" + (p ? " on" : ""));
    s.append(el("small", null, p ? denName(p[0]) : "open"), el("b", null, p ? "+" + p[1] : "–")); slots.appendChild(s);
  }
  box.appendChild(slots);
  const foot = el("div", "d4-foot"), lead = list[0];
  if (mine) {
    const pl = mine.pl, next = list[1];
    foot.appendChild(el("span", "d4-rank" + (pl === 1 ? " top" : ""), `${pl === 1 ? "👑 " : ""}${ordinal(pl)} today · ${mine.n} pts`));
    if (pl > 1 && lead.n === mine.n) foot.appendChild(el("span", "d4-lead", (lead.all > mine.all ? `${lead.name} has the tiebreak, ${lead.all} to ${mine.all}.` : `${lead.name} got there first.`) + " Play another to pass them."));
    else if (pl === 1 && next && next.n === mine.n) foot.appendChild(el("span", "d4-lead", mine.all > next.all ? `Tiebreak over ${next.name}, ${mine.all} to ${next.all}` : `Tied with ${next.name}, you got there first`));
    else if (pl > 1) foot.appendChild(el("span", "d4-lead", `${lead.name} leads with ${lead.n}`));
    else if (picks.length < 4) foot.appendChild(el("span", "d4-lead", `${4 - picks.length} more puzzle${picks.length === 3 ? "" : "s"} can count`));
  } else foot.appendChild(el("span", "d4-lead", lead ? `${lead.name} leads with ${lead.n}. Play any puzzle to get on the board.` : "Nobody's on the board yet. Play any puzzle to start it."));
  if (stale) { foot.innerHTML = ""; foot.appendChild(el("span", "d4-lead", "Updating the board…")); }
  foot.appendChild(el("span", "d4-go", "›")); box.appendChild(foot);
}
function openDenBoard(tab) {
  tab = tab || "today";
  const seg = el("div", "seg d4-seg"), body = el("div", "d4-body");
  [["today", "Today"], ["week", "Week"], ["spec", "Specialists"]].forEach(([k, l]) => { const b = el("button", k === tab ? "on" : "", l); b.addEventListener("click", () => { tab = k; [...seg.children].forEach(c => c.classList.toggle("on", c === b)); fill(); }); seg.appendChild(b); });
  const row = (i, id, name, n, extra, lead) => {
    const li = el("li", (me && id === me.id ? "me " : "") + (lead ? "lead" : "")), nm = el("button", "nm", name); nm.dataset.card = id; nm.style.textAlign = "left";
    li.append(el("span", "rk", i), nm); if (extra) li.appendChild(el("span", "d4-picks", extra)); li.appendChild(el("span", "ct", n)); return li;
  };
  const fill = () => {
    body.innerHTML = ""; const ol = el("ol", "rank-list pboard"); body.appendChild(ol);
    if (tab === "today") {
      const list = denToday();
      if (!list.length) ol.appendChild(el("li", "dim", "Nobody's on the board yet today."));
      list.forEach(x => { const tied = list.some(y => y !== x && y.n === x.n); ol.appendChild(row(x.pl, x.id, x.name, x.n, (tied ? `Tiebreak ${x.all} · ` : "") + x.picks.map(p => denName(p[0])).join(" · "), x.pl === 1)); });
      body.appendChild(el("p", "sub d4-how", "Every Den puzzle ranks the crew: 5 points for 1st, 4 for 2nd, 3, 2, and 1 just for finishing. Your best 4 count, so pick your favorites. One winner a day: if it's tied, the most points across every Den puzzle you played wins, so a 5th or 6th puzzle can break it. Still tied, first to finish their four wins."));
    } else if (tab === "week") {
      const list = (arcade && arcade.den && arcade.den.week) || [];
      if (!list.length) ol.appendChild(el("li", "dim", arcade && arcade.den ? "No Den points yet this week." : "Loading the week…"));
      list.forEach(x => { const pl = placeOf(list, x.id); ol.appendChild(row(pl, x.id, x.name, x.n, `${x.days} day${x.days === 1 ? "" : "s"}`, pl === 1)); });
      body.appendChild(el("p", "sub d4-how", "Your best 5 days this week, like the league. Resets Monday."));
    } else {
      DEN_PUZ.filter(k => ARC[k]).forEach(k => {
        const g = arcade && arcade.games && arcade.games[k], top = g && g.week && g.week[0];
        const li = el("li", top && me && top.id === me.id ? "me" : ""), ic = el("span", "d4-ic"); ic.appendChild(denIcon(k, 22));
        const nm = el("span", "nm", denName(k)); li.append(ic, nm);
        if (top) { const who = el("button", "d4-who", "👑 " + top.name); who.dataset.card = top.id; li.appendChild(who); } else li.appendChild(el("span", "ct", "—"));
        ol.appendChild(li);
      });
      body.appendChild(el("p", "sub d4-how", "This week's best at each puzzle (best 5 days). Each puzzle's full board is under 📊 at the top of The Den."));
    }
  };
  fill(); denBoardFill = fill;
  openModal([el("h2", null, "Den board"), seg, body], () => { denBoardFill = null; });
  if (Date.now() - arcAt > 20000) refreshArcade(true);
}
// Shown on a Den puzzle's results card: what that puzzle did for your Den Four.
function den4Note(game) {
  const list = denToday(), mine = me && list.find(x => x.id === me.id); if (!mine) return "";
  const p = mine.picks.find(x => x[0] === game), pl = mine.pl;
  return (p ? `Den Four +${p[1]} · ${ordinal(p[2])} on this one` : "Not in your Den Four yet") + ` · ${ordinal(pl)} today (${mine.n} pts)`;
}
// Results card of a core game: point to its look-alike in The Den.
const DEN_PAIRS = { five: ["waffle", "guess"], groups: ["sgroups", "links", "digd"], mini: ["midi"], strands: ["scapes", "hive"] };
const DEN_PITCH = { waffle: "Liked Five? Try Waffle", guess: "Liked Five? Try Guess", sgroups: "Liked Groups? Try Sports Groups", links: "Liked Groups? Try Links", digd: "Liked Groups? Try Dig", midi: "Liked the Mini? Try The Midi", scapes: "Liked Strands? Try Scapes", hive: "Liked Strands? Try Hive" };
const DEN_WHY = { waffle: "Swap letters to fix six words", guess: "Hot or cold, find the pick", sgroups: "Groups, sports edition", links: "Link a chain of compound words", digd: "Name the rare answers", midi: "A bigger 7×7 crossword", scapes: "Swipe letters to fill a crossword", hive: "Make words from 7 letters" };
function denPairEl(game) {
  const k = (DEN_PAIRS[game] || []).find(x => ARC[x] && !denStatus(x)[1]); if (!k) return null;
  const b = el("button", "den-pair"), ic = el("span", "dp-ic"); ic.appendChild(denIcon(k, 24));
  const tx = el("span", "dp-tx"); tx.append(el("b", null, DEN_PITCH[k]), el("small", null, DEN_WHY[k]));
  b.append(ic, tx, el("span", "dp-go", "Play")); b.addEventListener("click", () => { closeModal(); playGame(k); });
  return b;
}
// ---- Home: The Den strip under the core four ----
// The Den is more daily puzzles, so it sits with the core four (not with Arcade/Sports). Once all four are done it
// grows into a "Want more?" card, since that's when people are in the mood for one more.
const DEN_TEASE = ["midi", "waffle", "links"];
function denPeople() {
  const ids = {}; DEN_PUZ.forEach(k => ((arcade && arcade.games && arcade.games[k] && arcade.games[k].today) || []).forEach(x => { if (!me || x.id !== me.id) ids[x.id] = x.name; }));
  return Object.values(ids);
}
// ---- Feud crew survey (Thanksgiving 2026): 5 questions, answered once, open through Saturday. The answers stay
// secret on the server until Sunday, when g_feud.js turns them into the Crew Edition board. ----
const FEUD_SURVEY_END = "2026-11-28";
const FEUD_QS = [
  "Besides the turkey, name something that gets stuffed on Thanksgiving.",
  "Name the person most likely to fall asleep on the couch before the pie comes out.",
  "Name an excuse people use to get out of doing the dishes.",
  "Name a dish that shows up every year even though nobody asked for it.",
  "Name something the dog is hoping falls off the table."
];
const feudSvKey = () => "bdd:feudsv:" + (me ? me.id : "");
function renderFeudSurvey() {
  const b = $("feud-survey"); if (!b) return;
  b.hidden = !(me && KEY <= FEUD_SURVEY_END && !store.get(feudSvKey())); if (b.hidden) return;
  b.innerHTML = ""; const tx = el("span", "ds-tx");
  tx.append(el("b", null, "🦃 Crew Survey"), el("span", "ds-sub", "5 quick questions. Your answers build Sunday's Feud."));
  b.append(tx, el("span", "ds-chev", "›"));
}
function openFeudSurvey() {
  const ins = FEUD_QS.map((q, i) => { const lab = el("label", "fs-q"), inp = el("input", "fs-in"); inp.type = "text"; inp.maxLength = 40; inp.autocomplete = "off"; inp.enterKeyHint = i < 4 ? "next" : "send"; lab.append(el("span", null, `${i + 1}. ${q}`), inp); return { lab, inp }; });
  const go = el("button", "pill solid", "Lock in my answers"), msg = el("p", "note center");
  const send = () => {
    const a = ins.map(x => x.inp.value.trim()), miss = a.findIndex(x => !x);
    if (miss >= 0) { msg.textContent = "Answer all 5 first."; ins[miss].inp.focus(); return; }
    go.disabled = true; msg.textContent = "Sending…";
    const done = () => { store.set(feudSvKey(), 1); closeModal(); renderFeudSurvey(); toast("Locked in! See your answers on Sunday's Feud 🦃", 2400); };
    API("sendFeudSurvey", me.id, a).then(done).catch(e => {
      if (/already answered/.test(errMsg(e))) return done();
      go.disabled = false; msg.textContent = /Unknown call/.test(errMsg(e)) ? "The survey is still warming up. Try again in a few minutes." : errMsg(e);
    });
  };
  ins.forEach((x, i) => x.inp.addEventListener("keydown", e => { if (e.key !== "Enter") return; if (i < 4) ins[i + 1].inp.focus(); else send(); }));
  go.addEventListener("click", send);
  openModal([el("h2", null, "Crew Survey"), el("p", "sub", "One short answer each, first thing that comes to mind. Nobody sees who said what. Open through Saturday.")].concat(ins.map(x => x.lab), [go, msg]));
}
if ($("feud-survey")) $("feud-survey").addEventListener("click", openFeudSurvey);
function renderDenStrip() {
  renderFeudSurvey();
  const b = $("den-strip"); if (!b) return; b.innerHTML = "";
  if (!arcade && me && !arcBusy) setTimeout(() => { if (!arcade) refreshArcade(true); }, 1200);
  const ks = DEN_PUZ.filter(k => ARC[k]), done = ks.filter(k => denStatus(k)[1]).length;
  const all4 = [fiveDone(), groupsDone(), S.strands.done, S.mini.done].every(Boolean);
  const ppl = denPeople(), lead = arcade ? denToday()[0] : null;
  const social = ppl.length ? (ppl.length === 1 ? `${ppl[0]} played today` : `${ppl[0]} + ${ppl.length - 1} played today`) : "";
  const icons = el("span", "ds-icons"); DEN_TEASE.forEach(k => { const i = el("span", "ds-ic"); i.appendChild(denIcon(k, all4 ? 22 : 18)); icons.appendChild(i); });
  b.classList.toggle("big", all4 && done < ks.length);
  if (all4 && done < ks.length) {
    b.append(el("small", "ds-kicker", "That's all 4 ✓  Want more?"), el("b", null, `${ks.length - done} more daily puzzle${ks.length - done === 1 ? "" : "s"} in The Den`));
    const line = lead && (!me || lead.id !== me.id) ? `👑 ${lead.name} leads today${ppl.length > 1 ? ` · ${ppl.length} friends played` : ""}` : social || "Same idea as the four: crosswords, word chains, logic grids.";
    b.appendChild(el("span", "ds-sub", line));
    const row = el("span", "ds-row"); row.append(icons, el("span", "ds-go", done ? "Back to the Den" : "Open the Den")); b.appendChild(row);
  } else {
    const tx = el("span", "ds-tx");
    tx.append(el("b", null, "The Den"), el("span", "ds-sub", [done ? `${done} of ${ks.length} done` : `${ks.length} more daily puzzles`, social].filter(Boolean).join(" · ")));
    b.append(icons, tx, el("span", "ds-chev", "›"));
  }
}
function renderDenPuz() {
  const box = $("den-puz"); if (!box) return; box.innerHTML = "";
  if (arcade && Date.now() - arcAt > 60000) refreshArcade(true);
  renderDen4();
  let ci = 0;
  DEN_SECTIONS.forEach(sec => {
    const keys = sec.keys.filter(k => ARC[k]); if (!keys.length) return;
    const h = el("div", "arc-sec arc-grp den-sec"); h.append(el("span", null, sec.icon), el("b", null, sec.name), el("small", null, sec.sub)); box.appendChild(h);
    const rows = keys.map((k, i) => ({ k, i, st: denStatus(k), ci: ci++, hot: freshTag(k) === "new" ? 1 : 0 }))
      .sort((x, y) => y.hot - x.hot || x.i - y.i);
    // The most-played four in a section get big cards; the rest are compact rows, so the list doesn't scroll forever.
    let big = 0;
    rows.filter(r => !r.st[1]).concat(rows.filter(r => r.st[1])).forEach(({ k, st, ci }) => {
      const [label, done, line] = st, td = arcade && arcade.games && arcade.games[k] && arcade.games[k].today;
      const compact = !done && (sec.compact || big++ >= 4);
      const b = el("button", "gcard c-den" + (ci % 7) + (done ? " gdone" : compact ? " gcompact" : "")); b.dataset.play = k;
      const ic = el("span", "gicon den"); ic.appendChild(denIcon(k, done || compact ? 24 : 34));
      const tx = el("span", "gtext"); const nm = el("b", null, ARC[k].name), fr = freshEl(k, "inline"); if (fr && !done) nm.appendChild(fr);
      tx.append(nm, el("span", "gsub", line || ARC[k].blurb.replace(/^Daily: (.)/, (m, ch) => ch.toUpperCase()).replace(/\.$/, "")));
      const n = (td || []).length + (me && myDenScore(k) > 0 && !(td || []).some(x => x.id === me.id) ? 1 : 0);
      const meta = [!done && td && td[0] && !(me && td[0].id === me.id) ? `👑 ${td[0].name}` : "", n ? `${n} played` : ""].filter(Boolean).join(" · ");
      if (meta && !done) tx.appendChild(el("span", "gmeta", meta));
      b.append(ic, tx, el("span", "gstat" + (done ? " done" : ""), done ? "✓" : label)); box.appendChild(b);
    });
  });
}
function puzzleResults(game, info) {
  const nodes = [el("h2", null, info.title || ARC[game].name)];
  if (info.sub) nodes.push(el("p", "sub", info.sub));
  if (info.grid) nodes.push(el("div", "preview pshare", info.grid));
  const d4 = DEN_PUZ.includes(game) ? el("p", "d4-note", den4Note(game)) : null; if (d4) { d4.hidden = !d4.textContent; nodes.push(d4); }
  nodes.push(el("h3", null, "Today's leaderboard"));
  const ol = el("ol", "rank-list pboard"); nodes.push(ol);
  const fill = () => {
    ol.innerHTML = ""; let list = ((arcade && arcade.games && arcade.games[game] && arcade.games[game].today) || []).slice();
    if (me && info.score > 0) { const m = list.find(x => x.id === me.id); if (!m) list.push({ id: me.id, name: me.name, n: info.score }); else if (info.score > m.n) m.n = info.score; }
    list.sort((a, b) => b.n - a.n);
    if (!list.length) ol.appendChild(el("li", "dim", "Nobody's on the board yet today."));
    list.slice(0, 10).forEach((x, i) => { const li = el("li", me && x.id === me.id ? "me" : ""); const nm = el("button", "nm", x.name); nm.dataset.card = x.id; nm.style.textAlign = "left"; li.append(el("span", "rk", i + 1), nm, el("span", "ct", `${x.n} pts`)); ol.appendChild(li); });
    if (d4) { d4.textContent = den4Note(game); d4.hidden = !d4.textContent; }
  };
  fill();
  if (info.next) { const nb = el("button", "pill solid", info.next.label); nb.addEventListener("click", () => { closeModal(); info.next.go(); }); nodes.push(nb); }
  const back = el("button", info.next ? "pill" : "pill solid", "Back to The Den"); back.addEventListener("click", () => { closeModal(); show("den"); });
  nodes.push(back);
  if (info.share) {
    const share = el("button", "pill", "Copy results"), ta = el("textarea", "copybox"); ta.rows = 5; ta.readOnly = true; ta.hidden = true;
    share.addEventListener("click", () => copy(info.share + (APP_URL ? "\n" + APP_URL : ""), ta)); nodes.push(share, ta);
  }
  openModal(nodes); return fill;
}
$("g-help").addEventListener("click", () => { if (!G.def) return; openModal([el("h2", null, "How to play " + G.def.name), el("p", "sub", G.def.how)]); });
// Same game in two lengths/modes shows as one tile; tapping it asks which. Scores stay separate.
const ARC_PAIRS = {
  golf: { name: "Dawg Golf", blurb: "9 or 18 holes. Mind the wind.", keys: ["golf", "golf18"], opts: ["Front nine · par 36", "Full 18 · par 74"] },
  putt: { name: "Putt Pup", blurb: "Backyard mini golf, 9 or 18.", keys: ["putt", "putt18"], opts: ["9 holes", "The full 18"] },
  mjrush: { name: "Endless Mahjong", blurb: "Tile matching, timed or chill.", keys: ["mjrush", "mjzen"], opts: ["Rush · race the clock", "Zen · no clock"] }
};
const ARC_PAIR_SECOND = { golf18: "golf", putt18: "putt", mjzen: "mjrush" };
function openPairPicker(k) {
  const p = ARC_PAIRS[k], col = el("div", "pair-pick");
  p.keys.forEach((g, i) => {
    if (!ARC[g]) return;
    const b = el("button", "pair-opt"), ic = el("span", "gicon"); ic.appendChild(emo(ARC[g].icon, 26));
    const tx = el("span"); tx.append(el("b", null, p.opts[i]), el("small", null, aBest[g] ? "Your best " + fmtG(g, aBest[g]) : "Not played yet"));
    b.append(ic, tx); b.addEventListener("click", () => { closeModal(); playGame(g); }); col.appendChild(b);
  });
  openModal([el("h2", null, p.name), col]);
}
// Favorites: press and hold a tile to pin it to the top section.
const arcFavs = () => (me && store.get("bdd:favs:" + me.id)) || [];
function toggleFav(k, cat) {
  if (!me) return;
  const f = arcFavs(), on = f.includes(k), nf = on ? f.filter(x => x !== k) : [k].concat(f);
  store.set("bdd:favs:" + me.id, nf); if (navigator.vibrate) navigator.vibrate(15);
  toast(on ? `Unpinned ${(ARC_PAIRS[k] || ARC[k]).name}` : `📌 Pinned ${(ARC_PAIRS[k] || ARC[k]).name}`); renderArcHub(cat);
}
function longPress(node, fn) {
  let t = 0, sx = 0, sy = 0;
  const cancel = () => { clearTimeout(t); t = 0; };
  node.addEventListener("pointerdown", e => { sx = e.clientX; sy = e.clientY; delete node.dataset.lp; t = setTimeout(() => { t = 0; node.dataset.lp = "1"; fn(); }, 500); });
  node.addEventListener("pointermove", e => { if (t && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) cancel(); });
  ["pointerup", "pointercancel", "pointerleave"].forEach(ev => node.addEventListener(ev, cancel));
  node.addEventListener("contextmenu", e => e.preventDefault());
  // A long press shouldn't also open the game.
  node.addEventListener("click", e => { if (node.dataset.lp) { e.stopImmediatePropagation(); e.preventDefault(); delete node.dataset.lp; } }, true);
}
function renderArcHub(cat) {
  ownLocal();
  cat = cat || "arcade";
  const box = $(cat === "sports" ? "sp-dares" : cat === "den" ? "den-dares" : "arc-dares"); box.innerHTML = "";
  aDares.filter(d => ARC[d.game] && arcCat(d.game) === cat).slice(-5).reverse().forEach(d => {
    const row = el("div", "zdare"); row.append(el("span", null, `${d.fromName} dared you: beat ${d.target} in ${ARC[d.game].name}`));
    const b = el("button", "pill", "Take it"); b.addEventListener("click", () => { aDare = d; playGame(d.game); });
    row.append(b); box.appendChild(row);
  });
  // Compact 3-across grid: icon, name, your best. Badges: 🎯 dares waiting, ▶ a saved game to continue.
  const gd = gotdFor(cat);
  if (gd) {
    const card = el("button", "gotd"); card.dataset.play = gd.game;
    const lead = gd.board[0];
    // One slim row: icon, name, today's leader, Play.
    const ic = el("span", "gicon"); ic.appendChild(emo(ARC[gd.game].icon, 24));
    const tx = el("span", "gotd-tx"), mine = me && gd.board.find(x => x.id === me.id);
    tx.append(el("b", null, `Game of the day: ${ARC[gd.game].name}`),
      el("span", null, lead ? `👑 ${lead.name} ${fmtG(gd.game, lead.n)}${mine && lead.id !== me.id ? ` · you ${fmtG(gd.game, mine.n)}` : mine ? " · that's you" : ""}` : "Nobody's played it yet. Be first."));
    card.append(ic, tx, el("span", "gotd-go", "Play"));
    box.prepend(card);
  }
  // Crowns: how many games you hold the all-time top score in, here. A reason to go take one back.
  if (cat !== "den" && arcade && arcade.games && me) {
    const ks = Object.keys(ARC).filter(k => arcCat(k) === cat && !ARC[k].puzzle), held = ks.filter(k => { const g = arcade.games[k]; return g && g.all && g.all[0] && g.all[0].id === me.id; });
    const counts = {}; ks.forEach(k => { const g = arcade.games[k], t = g && g.all && g.all[0]; if (t) counts[t.name] = (counts[t.name] || 0) + 1; });
    const top = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
    const c = el("div", "crowns");
    c.append(el("b", null, held.length ? `👑 You hold ${held.length} crown${held.length > 1 ? "s" : ""}` : "👑 No crowns yet"),
      el("small", null, top && top !== me.name ? `${top} has the most: ${counts[top]}` : top ? "You have the most" : "Every top score is up for grabs"));
    box.appendChild(c);
  }
  const list = $(cat === "sports" ? "sp-list" : cat === "den" ? "den-list" : "arc-list"); list.innerHTML = "";
  let all = arcOrder().filter(k => arcCat(k) === cat);
  if (cat === "den") { renderDenPuz(); all = all.filter(k => !DEN_PUZ.includes(k)); }
  all = all.filter(k => !ARC_PAIR_SECOND[k]);
  const favs = arcFavs().filter(k => all.includes(k));
  const recent = (store.get("bdd:recent") || []).map(k => ARC_PAIR_SECOND[k] || k).filter((k, i, a) => all.includes(k) && a.indexOf(k) === i && !favs.includes(k)).slice(0, 4);
  const champ = k => { const g = arcade && arcade.games && arcade.games[k], t = g && g.all && g.all[0]; return t || null; };
  const cell = k => {
    const pair = ARC_PAIRS[k], r = el("button", "arc-cell" + (favs.includes(k) ? " fav" : ""));
    if (pair) r.addEventListener("click", () => openPairPicker(k)); else r.dataset.play = k;
    const ic = el("span", "gicon"); ic.appendChild(emo(ARC[k].icon, 28));
    const dr = ARC[k].puzzle && denRec(k), name = pair ? pair.name : ARC[k].name;
    // Line under the name: your best once you've played, otherwise what the game is, so a new tile isn't blank.
    const keys = pair ? pair.keys : [k], bk = keys.find(x => aBest[x]);
    const line = ARC[k].puzzle ? (dr && dr.done ? `✓ Today · ${dr.score} pts` : dr ? "In progress" : "Daily puzzle")
      : bk ? "Best " + fmtG(bk, aBest[bk]) + (medalOf(bk, aBest[bk]) ? " " + MEDAL_ICON[medalOf(bk, aBest[bk])] : "") : (pair ? pair.blurb : ARC[k].blurb);
    r.append(ic, el("b", null, name), el("small", bk || ARC[k].puzzle ? "" : "blurb", line));
    if (gd && keys.includes(gd.game)) r.classList.add("isgotd");
    const td = arcade && arcade.games && arcade.games[k] && arcade.games[k].today;
    if (cat === "den" && td && td[0]) r.appendChild(el("small", "today", `👑 ${td[0].name}`));
    else if (cat !== "den") { const c = champ(k); if (c) r.appendChild(el("small", "today" + (me && c.id === me.id ? " mine" : ""), me && c.id === me.id ? "👑 You" : `👑 ${c.name}`)); }
    const n = aDares.filter(d => keys.includes(d.game)).length, sv = me && keys.some(x => store.get("bdd:gsave:" + x + ":" + me.id));
    if (n) r.appendChild(el("span", "badge", `🎯${n}`)); else if (sv) r.appendChild(el("span", "badge go", "▶"));
    const fr = freshEl(k); if (fr) r.appendChild(fr);
    if (favs.includes(k) && !n && !sv) r.appendChild(el("span", "favpin", "📌"));
    longPress(r, () => toggleFav(k, cat));
    return r;
  };
  // 3-across grid, one block per section.
  const section = (head, keys) => { if (!keys.length) return; list.appendChild(head); keys.forEach(k => list.appendChild(cell(k))); };
  const plain = (t, sub) => { const h = el("div", "arc-sec arc-grp"); h.append(el("b", null, t)); if (sub) h.appendChild(el("small", null, sub)); return h; };
  if (cat !== "den") {
    section(plain("📌 Your favorites"), favs);
    if (recent.length >= 2) section(plain("Jump back in"), recent);
  }
  const groups = ARC_GROUPS[cat];
  if (groups) {
    // Sections per hub. Any game not listed lands in the last section, so new games always show up.
    const placed = new Set(groups.flatMap(g => g.keys));
    groups.forEach((g, i) => {
      const keys = all.filter(k => g.keys.includes(k) || (i === groups.length - 1 && !placed.has(k)));
      const h = el("div", "arc-sec arc-grp"); h.append(el("span", null, g.icon), el("b", null, g.name), el("small", null, g.sub));
      section(h, keys);
    });
  } else section(plain("All games"), all);
  if (cat !== "den") list.appendChild(el("p", "arc-foot", `Just for fun: none of this counts on the daily scoreboard.${favs.length ? "" : " Press and hold any game to pin it to your favorites."}`));
  if (!arcade) refreshArcade(); else if (cat === "den" && Date.now() - arcAt > 60000) refreshArcade(true);
}
$("den4").addEventListener("click", () => openDenBoard());
// Coming back to the app (it stays open for hours as a home-screen app): fetch fresh boards in the background, so
// The Den is already current by the time you open it instead of flipping from old numbers to new ones.
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && arcade && Date.now() - arcAt > 60000) refreshArcade(true); });
$("ab-icon").appendChild(emo(":dawgpog:", 34)); $("sb-icon").appendChild(emo("🏆", 30));

// ================= ARCADE: LONG DAWG (snake) =================
const SN = { state: "idle", W: 0, H: 0, dpr: 1, cols: 15, rows: 20, cell: 20, ox: 0, oy: 0, body: [], dir: [1, 0], q: [], bone: null, score: 0, acc: 0, last: 0, raf: 0 };
function sSize() {
  const w = $("swrap"), c = $("sc"), r = w.getBoundingClientRect();
  SN.dpr = Math.min(window.devicePixelRatio || 1, 2); SN.W = r.width; SN.H = r.height;
  c.width = Math.round(r.width * SN.dpr); c.height = Math.round(r.height * SN.dpr);
  SN.cols = 15; SN.cell = Math.floor((r.width - 16) / SN.cols); SN.rows = Math.max(12, Math.floor((r.height - 16) / SN.cell));
  SN.ox = Math.round((r.width - SN.cols * SN.cell) / 2); SN.oy = Math.round((r.height - SN.rows * SN.cell) / 2);
}
function sReset() {
  const y = Math.floor(SN.rows / 2); SN.body = [[5, y], [4, y], [3, y]]; SN.dir = [1, 0]; SN.q = []; SN.score = 0; SN.acc = 0; sBone();
}
function sBone() {
  const free = []; for (let x = 0; x < SN.cols; x++) for (let y = 0; y < SN.rows; y++) if (!SN.body.some(b => b[0] === x && b[1] === y)) free.push([x, y]);
  SN.bone = free[Math.floor(Math.random() * free.length)];
}
function sTick() { return Math.max(95, 195 - SN.score * 3); } // a bit slower than the classic
function sTurn(dx, dy) {
  if (SN.state === "idle") return;
  const last = SN.q.length ? SN.q[SN.q.length - 1] : SN.dir;
  if ((dx === -last[0] && dy === -last[1]) || (dx === last[0] && dy === last[1])) return;
  if (SN.q.length < 2) SN.q.push([dx, dy]);
}
function sGo() { $("spanel").hidden = true; $("shud").hidden = false; sSize(); sReset(); SN.lives = 3; sHud(); SN.state = "play"; SN.last = performance.now(); sLoop(); }
function sLoop() {
  cancelAnimationFrame(SN.raf);
  SN.raf = requestAnimationFrame(now => {
    if (SN.state !== "play") return;
    SN.acc += Math.min(250, now - SN.last); SN.last = now;
    while (SN.acc >= sTick() && SN.state === "play") { SN.acc -= sTick(); sStep(); }
    sDraw(); if (SN.state === "play") sLoop();
  });
}
function sStep() {
  if (SN.q.length) SN.dir = SN.q.shift();
  const h = SN.body[0], n = [h[0] + SN.dir[0], h[1] + SN.dir[1]];
  const eat = SN.bone && n[0] === SN.bone[0] && n[1] === SN.bone[1];
  const tail = eat ? SN.body : SN.body.slice(0, -1);
  if (n[0] < 0 || n[1] < 0 || n[0] >= SN.cols || n[1] >= SN.rows || tail.some(b => b[0] === n[0] && b[1] === n[1])) { sDie(); return; }
  SN.body.unshift(n); if (!eat) SN.body.pop();
  if (eat) { SN.score++; sHud(); chime("pop"); if (SN.score % 10 === 0) chime("win"); sBone(); }
}
function sHud() { $("shud").textContent = `${SN.score}  ${"❤️".repeat(Math.max(0, SN.lives || 0))}`; }
function sDie() {
  chime("lose"); if (navigator.vibrate) try { navigator.vibrate(40); } catch (e) {}
  SN.lives = (SN.lives || 1) - 1;
  if (SN.lives > 0) { // lose a life: keep the score, start a fresh short dog after a beat
    SN.state = "pause"; sDraw(); toast(`Ouch! ${SN.lives} ${SN.lives > 1 ? "lives" : "life"} left`, 1100);
    setTimeout(() => { if (SN.state !== "pause" || active !== "snake") return; const sc = SN.score; sReset(); SN.score = sc; sHud(); SN.state = "play"; SN.last = performance.now(); sLoop(); }, 1100);
    return;
  }
  SN.state = "over";
  sDraw();
  arcOver("snake", SN.score, $("spanel"), () => { sIdle(); }, SN.score >= 15 ? hype(HYPE.win, 60 + SN.score) : SN.score === 0 ? "Bonk." : "Ruff.");
}
function sDraw() {
  const c = $("sc").getContext("2d"), dark = zDark(), k = SN.cell;
  c.setTransform(SN.dpr, 0, 0, SN.dpr, 0, 0);
  c.fillStyle = dark ? "#1d2a1a" : "#cfe8b8"; c.fillRect(0, 0, SN.W, SN.H);
  for (let x = 0; x < SN.cols; x++) for (let y = 0; y < SN.rows; y++) { c.fillStyle = (x + y) % 2 ? (dark ? "#24361f" : "#b9dd9c") : (dark ? "#2a3f24" : "#c6e5aa"); c.fillRect(SN.ox + x * k, SN.oy + y * k, k, k); }
  c.strokeStyle = dark ? "#6b4f33" : "#8a5a2b"; c.lineWidth = 4; c.strokeRect(SN.ox - 2, SN.oy - 2, SN.cols * k + 4, SN.rows * k + 4);
  if (SN.bone) { c.font = `${Math.round(k * 1.15)}px system-ui, "Apple Color Emoji"`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("🦴", SN.ox + SN.bone[0] * k + k / 2, SN.oy + SN.bone[1] * k + k / 2 + 1); }
  // the long dawg: a dachshund body with a bulldog head
  const pts = SN.body.map(b => [SN.ox + b[0] * k + k / 2, SN.oy + b[1] * k + k / 2]);
  if (pts.length > 1) {
    c.lineCap = "round"; c.lineJoin = "round";
    c.strokeStyle = "#7a4a22"; c.lineWidth = k * 0.86; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
    c.strokeStyle = "#b8763d"; c.lineWidth = k * 0.66; c.stroke();
    const t = pts[pts.length - 1]; c.fillStyle = "#7a4a22"; c.beginPath(); c.arc(t[0], t[1], k * 0.18, 0, 7); c.fill();
  }
  const h = pts[0]; if (h) { const img = zFace(SN.state === "over" || SN.state === "pause" ? ":dawgpain:" : ":dawgW:"); const s = k * 1.45; if (img.complete) c.drawImage(img, h[0] - s / 2, h[1] - s / 2, s, s); }
}
function sIdle() { cancelAnimationFrame(SN.raf); SN.state = "idle"; sSize(); sReset(); sDraw(); $("shud").hidden = true; arcStart("snake", $("spanel"), sGo); }
function sShown() { requestAnimationFrame(sIdle); if (!arcade) refreshArcade(); }
function sHidden() { if (SN.state === "play" || SN.state === "pause") { SN.state = "idle"; } cancelAnimationFrame(SN.raf); }
// Swipe anywhere on the board to steer (or use the arrow keys).
function swipe(elm, fn) {
  let sx = 0, sy = 0, on = false;
  elm.addEventListener("pointerdown", e => { if (e.target.closest("button") || e.target.closest(".zpanel")) return; on = true; sx = e.clientX; sy = e.clientY; e.preventDefault(); });
  elm.addEventListener("pointermove", e => { if (!on) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return; on = false; Math.abs(dx) > Math.abs(dy) ? fn(dx > 0 ? 1 : -1, 0) : fn(0, dy > 0 ? 1 : -1); });
  elm.addEventListener("pointerup", () => on = false); elm.addEventListener("pointercancel", () => on = false);
}
swipe($("swrap"), sTurn);
const KEYDIR = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
document.addEventListener("keydown", e => { const d = KEYDIR[e.key]; if (!d) return; if (active === "snake") { e.preventDefault(); sTurn(d[0], d[1]); } else if (active === "fetch" && d[1] === 0) { e.preventDefault(); FB.key = d[0]; } });
window.addEventListener("resize", () => { if (active === "snake" && SN.state !== "play") sIdle(); });

// ================= ARCADE: FETCH BREAKOUT =================
// Arkanoid-style: drag the dog bed, bounce the tennis ball, smash rows of treat bricks.
const FB = { state: "idle", W: 0, H: 0, dpr: 1, raf: 0, last: 0, px: 0, tx: 0, pw: 84, key: 0, balls: [], caps: [], shots: [], fx: {}, stuck: true, bricks: [], level: 1, score: 0, lives: 3, hurt: 0, pops: [] };
const TREATS = [["🦴", "#f3ead7"], ["🥓", "#f2a6a0"], ["🧀", "#f6d36b"], ["🍪", "#d9a86c"], ["🍖", "#e98d6b"], ["🥩", "#e57a7a"]];
function fSize() {
  const w = $("fwrap"), c = $("fc"), r = w.getBoundingClientRect();
  FB.dpr = Math.min(window.devicePixelRatio || 1, 2); FB.W = r.width; FB.H = r.height;
  c.width = Math.round(r.width * FB.dpr); c.height = Math.round(r.height * FB.dpr);
  FB.pw = Math.max(70, Math.min(110, r.width * 0.22));
}
// Power-ups drop from smashed treats: catch the capsule with the bed.
const FPUPS = [
  { k: "multi", e: "🎾", c: "#7cff6b", n: "MULTI BALL", w: 3 },
  { k: "wide", e: "↔️", c: "#4dd0e1", n: "BIG BED", w: 3, dur: 12 },
  { k: "fire", e: "🔥", c: "#ff7043", n: "FIRE BALL", w: 2, dur: 8 },
  { k: "laser", e: "📣", c: "#ffd23f", n: "BARK BLASTER", w: 2, dur: 8 },
  { k: "slow", e: "🐌", c: "#b39ddb", n: "SLOW-MO", w: 2, dur: 10 },
  { k: "life", e: "❤️", c: "#ff5c8a", n: "EXTRA BALL", w: 1 },
  { k: "tiny", e: "🔻", c: "#9e9e9e", n: "TINY BED", w: 2, dur: 10 }
];
function fPick() { const tot = FPUPS.reduce((a, p) => a + p.w, 0); let r = Math.random() * tot; for (const p of FPUPS) { r -= p.w; if (r <= 0) return p; } return FPUPS[0]; }
function fLevel() {
  const cols = 7, rows = Math.min(8, 3 + FB.level), gap = 5, bw = (FB.W - 20 - gap * (cols - 1)) / cols, bh = 22, pat = (FB.level - 1) % 4;
  FB.bricks = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (pat === 1 && Math.abs(c - 3) > r) continue;          // pyramid
    if (pat === 2 && (r + c) % 2) continue;                    // checkerboard
    if (pat === 3 && (c === 1 || c === 5) && r % 3 !== 0) continue; // pillars
    const hp = FB.level >= 4 && r === 0 ? 3 : FB.level >= 2 && r <= (FB.level >= 5 ? 1 : 0) ? 2 : 1;
    FB.bricks.push({ x: 10 + c * (bw + gap), y: 54 + r * (bh + gap), w: bw, h: bh, hp, max: hp, t: TREATS[(r + FB.level - 1) % TREATS.length] });
  }
  FB.caps = []; FB.shots = []; FB.fx = {}; fStick();
}
function fStick() { const py = FB.H - 64; FB.stuck = true; FB.balls = [{ x: FB.px, y: py - 9, vx: 0, vy: 0 }]; }
function fReset() { FB.level = 1; FB.score = 0; FB.lives = 3; FB.px = FB.tx = FB.W / 2; FB.pops = []; FB.msg = null; FB.fx = {}; fLevel(); }
function fSpeed() { return Math.min(580, 350 + FB.level * 30); }
function fLaunch() { if (FB.state !== "play" || !FB.stuck) return; FB.stuck = false; const a = -Math.PI / 2 + (Math.random() - 0.5) * 0.7, sp = fSpeed(); FB.balls.forEach(b => { b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; }); chime("pop"); }
function fGo() { $("fpanel").hidden = true; fSize(); fReset(); FB.state = "play"; FB.last = performance.now(); fLoop(); }
function fLoop() {
  cancelAnimationFrame(FB.raf);
  FB.raf = requestAnimationFrame(now => { const dt = Math.min(0.033, (now - FB.last) / 1000); FB.last = now; if (FB.state === "play") fStep(dt); fDraw(); if (FB.state === "play") fLoop(); });
}
function fBedW() { return FB.pw * (FB.fx.wide > 0 ? 1.6 : FB.fx.tiny > 0 ? 0.6 : 1); }
function fBreak(b, by) {
  b.hp--; if (b.hp > 0) return;
  FB.score += 10 * FB.level; FB.pops.push({ x: b.x + b.w / 2, y: b.y + b.h / 2, t: 0.4, e: b.t[0] }); chime("pop");
  if (Math.random() < 0.17 && FB.caps.length < 3) FB.caps.push(Object.assign({ x: b.x + b.w / 2, y: b.y + b.h / 2 }, { p: fPick() }));
}
function fPower(p) {
  FB.msg = { t: 1.3, txt: p.n, c: p.c }; chime("win");
  if (p.k === "multi") { const add = []; FB.balls.forEach(b => { const sp = Math.hypot(b.vx, b.vy) || fSpeed(), a = Math.atan2(b.vy || -1, b.vx); [-0.4, 0.4].forEach(d => add.push({ x: b.x, y: b.y, vx: Math.cos(a + d) * sp, vy: Math.sin(a + d) * sp })); }); FB.balls = FB.balls.concat(add).slice(0, 12); if (FB.stuck) fLaunch(); }
  else if (p.k === "life") FB.lives = Math.min(5, FB.lives + 1);
  else { FB.fx[p.k] = p.dur; if (p.k === "wide") FB.fx.tiny = 0; if (p.k === "tiny") FB.fx.wide = 0; }
}
function fStep(dt) {
  const py = FB.H - 64, R = 9;
  Object.keys(FB.fx).forEach(k => { if (FB.fx[k] > 0) FB.fx[k] -= dt; });
  if (FB.msg) { FB.msg.t -= dt; if (FB.msg.t <= 0) FB.msg = null; }
  const pw = fBedW();
  if (FB.key) FB.tx += FB.key * 420 * dt;
  FB.tx = Math.max(pw / 2 + 4, Math.min(FB.W - pw / 2 - 4, FB.tx));
  FB.px += (FB.tx - FB.px) * Math.min(1, dt * 18);
  // falling power-up capsules
  FB.caps.forEach(cp => { cp.y += 150 * dt; if (!cp.got && cp.y + 10 >= py && cp.y - 10 <= py + 14 && Math.abs(cp.x - FB.px) <= pw / 2 + 14) { cp.got = 1; fPower(cp.p); } });
  FB.caps = FB.caps.filter(cp => !cp.got && cp.y < FB.H + 20);
  // bark blaster: the bed shoots bones up
  if (FB.fx.laser > 0 && !FB.stuck) { FB.shotT = (FB.shotT || 0) - dt; if (FB.shotT <= 0) { FB.shotT = 0.32; FB.shots.push({ x: FB.px - pw / 2 + 8, y: py }, { x: FB.px + pw / 2 - 8, y: py }); } }
  FB.shots.forEach(s => { s.y -= 620 * dt; const b = FB.bricks.find(b => b.hp > 0 && s.x >= b.x && s.x <= b.x + b.w && s.y >= b.y && s.y <= b.y + b.h); if (b) { s.gone = 1; fBreak(b); } });
  FB.shots = FB.shots.filter(s => !s.gone && s.y > 30);
  if (FB.stuck) { FB.balls[0].x = FB.px; FB.balls[0].y = py - R; }
  else {
    const slow = FB.fx.slow > 0 ? 0.65 : 1, fire = FB.fx.fire > 0, n = 4;
    for (const ball of FB.balls) for (let i = 0; i < n && !ball.lost; i++) {
      const ox = ball.x, oy = ball.y; ball.x += ball.vx * slow * dt / n; ball.y += ball.vy * slow * dt / n;
      if (ball.x < R) { ball.x = R; ball.vx = Math.abs(ball.vx); } if (ball.x > FB.W - R) { ball.x = FB.W - R; ball.vx = -Math.abs(ball.vx); }
      if (ball.y < 30 + R) { ball.y = 30 + R; ball.vy = Math.abs(ball.vy); }
      if (ball.vy > 0 && ball.y + R >= py && ball.y + R <= py + 14 && Math.abs(ball.x - FB.px) <= pw / 2 + R) {
        const off = (ball.x - FB.px) / (pw / 2), sp = Math.min(fSpeed() + 40, Math.hypot(ball.vx, ball.vy) * 1.01), a = -Math.PI / 2 + Math.max(-1, Math.min(1, off)) * 1.05;
        ball.vx = Math.cos(a) * sp; ball.vy = Math.sin(a) * sp; ball.y = py - R; chime("pop");
      }
      for (const b of FB.bricks) {
        if (b.hp <= 0 || ball.x + R < b.x || ball.x - R > b.x + b.w || ball.y + R < b.y || ball.y - R > b.y + b.h) continue;
        if (fire) { b.hp = 1; fBreak(b); continue; } // fire ball plows straight through
        if (oy + R <= b.y || oy - R >= b.y + b.h) ball.vy = -ball.vy; else ball.vx = -ball.vx;
        ball.x = ox; ball.y = oy; fBreak(b);
        break;
      }
      if (ball.y > FB.H + R) ball.lost = 1;
    }
    FB.balls = FB.balls.filter(b => !b.lost);
    if (!FB.balls.length) {
      FB.lives--; chime("lose"); if (navigator.vibrate) try { navigator.vibrate(40); } catch (e) {}
      FB.fx = {}; FB.caps = []; FB.shots = [];
      if (FB.lives <= 0) { fDie(); return; }
      toast(`${FB.lives} ball${FB.lives > 1 ? "s" : ""} left`, 1000); fStick(); return;
    }
  }
  FB.pops.forEach(p => p.t -= dt); FB.pops = FB.pops.filter(p => p.t > 0);
  if (!FB.bricks.some(b => b.hp > 0)) { FB.score += 100 * FB.level; FB.level++; chime("win"); toast(`Level ${FB.level}! 🎾`, 1200); fLevel(); }
}
function fDie() { FB.state = "over"; fDraw(); arcOver("fetch", FB.score, $("fpanel"), fIdle, FB.level >= 3 ? hype(HYPE.win, 70 + FB.level) : "Ball's gone."); }
function fDraw() {
  const c = $("fc").getContext("2d"), W = FB.W, H = FB.H, py = H - 64, pw = fBedW();
  c.setTransform(FB.dpr, 0, 0, FB.dpr, 0, 0);
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#1f3b73"); g.addColorStop(1, "#3c6fb0"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = "rgba(255,255,255,0.06)"; for (let y = 0; y < H; y += 4) c.fillRect(0, y, W, 2); // CRT scanlines
  c.textAlign = "center"; c.textBaseline = "middle";
  FB.bricks.forEach(b => {
    if (b.hp <= 0) return;
    c.fillStyle = b.hp >= 3 ? "#8e8e9c" : b.hp > 1 ? "#c7c7d1" : b.t[1]; c.fillRect(b.x, b.y, b.w, b.h);
    c.fillStyle = "rgba(255,255,255,0.45)"; c.fillRect(b.x, b.y, b.w, 3); c.fillStyle = "rgba(0,0,0,0.22)"; c.fillRect(b.x, b.y + b.h - 3, b.w, 3);
    c.font = '14px system-ui, "Apple Color Emoji"'; c.fillText(b.hp > 1 ? "🔩" : b.t[0], b.x + b.w / 2, b.y + b.h / 2 + 1);
  });
  FB.pops.forEach(p => { c.globalAlpha = p.t / 0.4; c.font = '20px system-ui, "Apple Color Emoji"'; c.fillText(p.e, p.x, p.y - (0.4 - p.t) * 40); c.globalAlpha = 1; });
  (FB.caps || []).forEach(cp => { c.fillStyle = cp.p.c; c.beginPath(); if (c.roundRect) c.roundRect(cp.x - 17, cp.y - 11, 34, 22, 11); else c.rect(cp.x - 17, cp.y - 11, 34, 22); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 2; c.stroke(); c.font = '14px system-ui, "Apple Color Emoji"'; c.fillText(cp.p.e, cp.x, cp.y + 1); });
  (FB.shots || []).forEach(s => { c.font = '13px system-ui, "Apple Color Emoji"'; c.fillText("🦴", s.x, s.y); });
  // dog bed paddle with the Big Dawg riding it
  c.fillStyle = FB.fx.wide > 0 ? "#2a7f8a" : FB.fx.tiny > 0 ? "#6b6b6b" : "#8a4b2a"; c.beginPath(); if (c.roundRect) c.roundRect(FB.px - pw / 2, py, pw, 14, 7); else c.rect(FB.px - pw / 2, py, pw, 14); c.fill();
  c.fillStyle = "#e9c48f"; c.fillRect(FB.px - pw / 2 + 8, py + 3, pw - 16, 5);
  if (FB.fx.laser > 0) { c.font = '14px system-ui, "Apple Color Emoji"'; c.fillText("📣", FB.px - pw / 2 + 8, py - 6); c.fillText("📣", FB.px + pw / 2 - 8, py - 6); }
  const img = zFace(FB.state === "over" ? ":dawgpain:" : FB.stuck ? ":dawgpog:" : ":dawgW:"); if (img.complete) c.drawImage(img, FB.px - 15, py + 12, 30, 30);
  (FB.balls || []).forEach(b => { if (FB.fx.fire > 0) { c.fillStyle = "rgba(255,112,67,0.45)"; c.beginPath(); c.arc(b.x, b.y, 14, 0, 7); c.fill(); } c.font = '18px system-ui, "Apple Color Emoji"'; c.fillText("🎾", b.x, b.y + 1); });
  c.font = "11px 'Press Start 2P', monospace"; c.fillStyle = "#fff"; c.textAlign = "left"; c.fillText(`SCORE ${FB.score}`, 10, 16);
  c.textAlign = "right"; c.fillText("🎾".repeat(Math.max(0, FB.lives)), W - 8, 16);
  c.textAlign = "center"; c.fillStyle = "#ffd23f"; c.fillText(`LEVEL ${FB.level}`, W / 2, 16);
  const act = FPUPS.filter(p => p.dur && FB.fx && FB.fx[p.k] > 0); if (act.length) { c.font = '12px system-ui, "Apple Color Emoji"'; c.textAlign = "left"; act.forEach((p, i) => { c.fillStyle = "#fff"; c.fillText(`${p.e}${Math.ceil(FB.fx[p.k])}`, 10 + i * 44, 38); }); c.textAlign = "center"; }
  if (FB.msg) { c.font = "14px 'Press Start 2P', monospace"; c.fillStyle = "rgba(0,0,0,0.5)"; c.fillText(FB.msg.txt, W / 2 + 2, H * 0.55 + 2); c.fillStyle = FB.msg.c; c.fillText(FB.msg.txt, W / 2, H * 0.55); }
  if (FB.state === "play" && FB.stuck) { c.fillStyle = "#fff"; c.font = "10px 'Press Start 2P', monospace"; c.fillText("TAP TO LAUNCH", W / 2, py - 60); }
}
function fIdle() { cancelAnimationFrame(FB.raf); FB.state = "idle"; fSize(); fReset(); fDraw(); arcStart("fetch", $("fpanel"), fGo); }
function fShown() { requestAnimationFrame(fIdle); if (!arcade) refreshArcade(); }
function fHidden() { if (FB.state === "play") FB.state = "idle"; cancelAnimationFrame(FB.raf); }
(function () {
  const w = $("fwrap"); let drag = false, moved = 0, sx = 0;
  const at = e => { const r = w.getBoundingClientRect(); FB.tx = e.clientX - r.left; };
  w.addEventListener("pointerdown", e => { if (e.target.closest("button") || e.target.closest(".zpanel")) return; drag = true; moved = 0; sx = e.clientX; at(e); e.preventDefault(); });
  w.addEventListener("pointermove", e => { if (!drag) return; moved = Math.max(moved, Math.abs(e.clientX - sx)); at(e); });
  w.addEventListener("pointerup", () => { if (drag && moved < 12) fLaunch(); drag = false; });
  w.addEventListener("pointercancel", () => drag = false);
  document.addEventListener("keyup", e => { if (KEYDIR[e.key] && KEYDIR[e.key][1] === 0) FB.key = 0; });
  document.addEventListener("keydown", e => { if (active === "fetch" && (e.code === "Space" || e.key === "ArrowUp")) { e.preventDefault(); fLaunch(); } });
})();
window.addEventListener("resize", () => { if (active === "fetch" && FB.state !== "play") fIdle(); });

// ================= ARCADE ENGINE (shared by the newer games) =================
// Each game registers with defGame({...}). The engine handles the canvas, sizing, the game loop,
// touch/keyboard input, start/game-over screens, best scores and dares.
//
// Game definition fields:
//   key, name, icon, blurb, how, max   (max = highest believable score)
//   reset(G)            set up a fresh game (also used for the idle preview behind the start panel)
//   update(G, dt)       advance one frame (dt in seconds, already clamped)
//   draw(G, c)          paint the canvas (c is a 2D context already scaled to CSS pixels)
//   down/move/up(G,x,y) optional pointer handlers (x,y in CSS px inside the canvas)
//   swipe(G, dx, dy)    optional: called with -1/0/1 direction when the finger flicks 22px+
//   tap(G, x, y)        optional: a press that didn't turn into a swipe
//   onKey(G, k, isDown) optional: keyboard (k is e.key)
//   G.over(score, title) ends the run.  G.W/G.H are the canvas size in CSS px.
const GAMEDEFS = {};
function defGame(d) { const m = GAMEDEFS[d.key]; GAMEDEFS[d.key] = d; if (m && m.lazy) d.loaded = true; }
// Fast site: the menu only needs each game's name/icon; the game code itself is fetched the first time you open it.
function defGameMeta(list) { list.forEach(m => { if (!GAMEDEFS[m.key]) GAMEDEFS[m.key] = Object.assign({ lazy: m.file }, m); }); }
const gLoading = {};
function loadGame(key) {
  const d = GAMEDEFS[key]; if (!d || !d.lazy || d.update) return Promise.resolve(GAMEDEFS[key]);
  if (gLoading[d.lazy]) return gLoading[d.lazy];
  return gLoading[d.lazy] = new Promise((res, rej) => {
    const sc = document.createElement("script"); sc.src = "games/" + d.lazy + (window.GAMES_V ? "?v=" + GAMES_V : "");
    sc.onload = () => { const r = GAMEDEFS[key]; if (r && r.update) res(r); else rej(new Error("bad game file")); };
    sc.onerror = () => { delete gLoading[d.lazy]; rej(new Error("offline")); };
    document.head.appendChild(sc);
  });
}
const G = { key: null, def: null, state: "idle", W: 0, H: 0, dpr: 1, raf: 0, last: 0, t: 0, s: {} };
G.face = code => zFace(code);
G.dark = () => zDark();
G.sfx = k => chime(k);
G.buzz = () => { if (navigator.vibrate) try { navigator.vibrate(35); } catch (e) {} };
G.emoji = (c, ch, x, y, size) => { c.font = `${Math.round(size)}px system-ui, "Apple Color Emoji", "Segoe UI Emoji"`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(ch, x, y); };
G.text = (c, str, x, y, size, color, align) => { c.font = `${Math.round(size)}px 'Press Start 2P', ui-monospace, monospace`; c.fillStyle = color || "#fff"; c.textAlign = align || "center"; c.textBaseline = "middle"; c.fillText(str, x, y); };
G.img = (c, code, x, y, size, rot) => { const im = zFace(code); if (!im.complete) return; c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.drawImage(im, -size / 2, -size / 2, size, size); c.restore(); };
// Shared look for every game's top bar: G.hud(c, left, center, right, {h, color}) draws a dark translucent bar
// with three pixel-font labels. Use it instead of hand-placing HUD text so all games look consistent.
G.hud = (c, left, center, right, o = {}) => {
  const h = o.h || 34;
  c.save(); c.fillStyle = o.bg || "rgba(10,10,20,0.62)"; c.fillRect(0, 0, G.W, h);
  c.fillStyle = "rgba(255,255,255,0.12)"; c.fillRect(0, h - 2, G.W, 2);
  const sz = Math.max(10, Math.min(13, G.W / 30));
  if (left) G.text(c, left, 10, h / 2, sz, "#fff", "left");
  if (center) G.text(c, center, G.W / 2, h / 2, sz, o.color || "#ffd23f");
  if (right) G.text(c, right, G.W - 10, h / 2, sz, "#fff", "right");
  c.restore(); return h;
};
// A rounded hint pill near the bottom (e.g. "SWIPE UP TO KICK") that fades out after `secs` seconds of play.
G.hint = (c, msg, secs = 4, y) => {
  const a = Math.max(0, Math.min(1, secs - G.t)); if (a <= 0 || !msg) return;
  c.save(); c.globalAlpha = a; const sz = Math.max(10, Math.min(12, G.W / 34));
  c.font = `${sz}px 'Press Start 2P', ui-monospace, monospace`; const w = c.measureText(msg).width + 28, yy = y || G.H - 34;
  c.fillStyle = "rgba(0,0,0,0.6)"; c.beginPath(); if (c.roundRect) c.roundRect(G.W / 2 - w / 2, yy - 15, w, 30, 15); else c.rect(G.W / 2 - w / 2, yy - 15, w, 30); c.fill();
  G.text(c, msg, G.W / 2, yy, sz, "#fff"); c.restore();
};
// Playing cards for the card games. card = { r: 1..14 (11 J, 12 Q, 13 K, 14 or 1 = A), s: 0 ♠ 1 ♥ 2 ♦ 3 ♣ }.
// A joker is { j: true } (drawn purple with 🃏); { j: true, as: {s, r} } is a joker standing in for that card (purple corners show it, 🃏 top right). G.card(c, x, y, w, card, faceUp, { hl, dim, rot }) draws a card centered at x,y (height = 1.4 * width).
G.SUIT = ["♠", "♥", "♦", "♣"];
G.rankTxt = r => r === 1 || r === 14 ? "A" : r === 11 ? "J" : r === 12 ? "Q" : r === 13 ? "K" : String(r);
G.card = (c, x, y, w, card, up, o = {}) => {
  const h = w * 1.4, r = w * 0.12;
  c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); if (o.dim) c.globalAlpha = 0.45;
  const rr = (x0, y0, ww, hh, rad) => { c.beginPath(); if (c.roundRect) c.roundRect(x0, y0, ww, hh, rad); else c.rect(x0, y0, ww, hh); };
  c.fillStyle = "rgba(0,0,0,0.28)"; rr(-w / 2 + 2, -h / 2 + 3, w, h, r); c.fill();
  if (!up) {
    c.fillStyle = "#fff"; rr(-w / 2, -h / 2, w, h, r); c.fill();
    const gr = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); gr.addColorStop(0, "#c62828"); gr.addColorStop(1, "#8e1b1b");
    c.fillStyle = gr; rr(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, r * 0.7); c.fill();
    c.save(); rr(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, r * 0.7); c.clip();
    c.strokeStyle = "rgba(255,255,255,0.3)"; c.lineWidth = 1;
    for (let k = -h; k < h; k += 7) { c.beginPath(); c.moveTo(-w / 2, k); c.lineTo(w / 2, k + w); c.stroke(); }
    c.restore();
    G.emoji(c, "🐾", 0, 0, w * 0.42);
  } else {
    c.fillStyle = "#fffdf7"; rr(-w / 2, -h / 2, w, h, r); c.fill();
    c.strokeStyle = o.hl ? "#ffb300" : "rgba(0,0,0,0.25)"; c.lineWidth = o.hl ? 3 : 1; rr(-w / 2, -h / 2, w, h, r); c.stroke();
    const red = card.s === 1 || card.s === 2, col = card.j ? "#6a1b9a" : red ? "#d32f2f" : "#1a1a1a", rk = card.as ? G.rankTxt(card.as.r) : card.j ? "JK" : G.rankTxt(card.r), su = card.as ? G.SUIT[card.as.s] : card.j ? "★" : G.SUIT[card.s];
    c.fillStyle = col; c.textAlign = "center"; c.textBaseline = "middle";
    const fs = Math.round(w * 0.3);
    c.font = `800 ${fs}px system-ui, -apple-system, sans-serif`; c.fillText(rk, -w / 2 + w * 0.2, -h / 2 + fs * 0.75);
    c.font = `${Math.round(fs * 0.9)}px system-ui, sans-serif`; c.fillText(su, -w / 2 + w * 0.2, -h / 2 + fs * 1.65);
    c.save(); c.rotate(Math.PI); c.font = `800 ${fs}px system-ui, sans-serif`; c.fillText(rk, -w / 2 + w * 0.2, -h / 2 + fs * 0.75); c.font = `${Math.round(fs * 0.9)}px system-ui, sans-serif`; c.fillText(su, -w / 2 + w * 0.2, -h / 2 + fs * 1.65); c.restore();
    if (card.as) { c.fillStyle = "rgba(106,27,154,0.12)"; rr(-w / 2, -h / 2, w, h, r); c.fill(); G.emoji(c, "🃏", w / 2 - w * 0.22, -h / 2 + fs * 0.8, fs * 1.1); }
    if (card.j) G.emoji(c, "🃏", 0, h * 0.04, w * 0.5);
    else if (card.r >= 11 && card.r <= 13) {
      c.fillStyle = red ? "rgba(211,47,47,0.1)" : "rgba(0,0,0,0.07)"; rr(-w * 0.28, -h * 0.28, w * 0.56, h * 0.56, 6); c.fill();
      G.img(c, card.r === 11 ? ":dawgsus:" : card.r === 12 ? ":dawgpog:" : ":dawgW:", 0, h * 0.02, w * 0.5);
      if (card.r === 13) G.emoji(c, "👑", 0, -h * 0.2, w * 0.24);
      if (card.r === 12) G.emoji(c, "🎀", w * 0.14, -h * 0.17, w * 0.2);
    } else { c.fillStyle = col; c.font = `${Math.round(w * 0.55)}px system-ui, sans-serif`; c.fillText(su, 0, h * 0.04); }
  }
  c.restore();
};
// Big centered banner text with a shadow ("GOAL!", "STRIKE!").
G.banner = (c, msg, color, y, size) => {
  c.save(); const sz = size || Math.max(18, Math.min(30, G.W / 13));
  G.text(c, msg, G.W / 2 + 2, (y || G.H * 0.42) + 3, sz, "rgba(0,0,0,0.55)"); G.text(c, msg, G.W / 2, y || G.H * 0.42, sz, color || "#ffd23f"); c.restore();
};
// ---- Puzzle mode (The Den's daily puzzles: `puzzle: true`) ----
// These look and behave like the main four: no start screen, no replays, no dares or medals. The game posts its
// score once with G.post(score, info) and shows a results card; G.results(info) re-opens it without posting.
// info = { title, sub, share, score }.  G.pbar / G.pill draw the clean NYT-style top bar and buttons.
G.UI = 'system-ui, -apple-system, "Segoe UI", sans-serif';
G.TITLE = '"Zilla Slab", Rockwell, Georgia, serif';
G.pbar = (c, left, center, right) => {
  const dk = G.dark(), h = 40; c.save(); c.fillStyle = dk ? "#121213" : "#fff"; c.fillRect(0, 0, G.W, h);
  c.fillStyle = dk ? "#2c2c2e" : "#e3e3e3"; c.fillRect(0, h - 1, G.W, 1);
  c.fillStyle = dk ? "#fff" : "#121213"; c.textBaseline = "middle"; c.font = `600 15px ${G.UI}`;
  if (left) { c.textAlign = "left"; c.fillText(left, 14, h / 2); }
  if (center) { c.textAlign = "center"; c.font = `700 15px ${G.UI}`; c.fillText(center, G.W / 2, h / 2); c.font = `600 15px ${G.UI}`; }
  if (right) { c.textAlign = "right"; c.fillText(right, G.W - 14, h / 2); }
  c.restore(); return h;
};
G.pill = (c, x, y, w, h, label, solid, off) => {
  const dk = G.dark(), ink = dk ? "#fff" : "#121213", bg = dk ? "#121213" : "#fff";
  c.save(); if (off) c.globalAlpha = 0.35; c.beginPath(); if (c.roundRect) c.roundRect(x + 0.75, y + 0.75, w - 1.5, h - 1.5, h / 2); else c.rect(x, y, w, h);
  c.fillStyle = solid ? ink : bg; c.fill(); c.strokeStyle = ink; c.lineWidth = 1.5; c.stroke();
  c.fillStyle = solid ? bg : ink; c.font = `600 ${Math.min(15, h * 0.36)}px ${G.UI}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(label, x + w / 2, y + h / 2 + 1);
  c.restore(); return { x, y, w, h };
};
G.post = (score, info) => {
  score = Math.max(0, Math.floor(score || 0)); info = Object.assign({ score }, info || {});
  let refresh = null; try { setBest(G.key, score); } catch (e) {}
  refresh = puzzleResults(G.key, info);
  if (score > 0 && me) { const pr = postArcade(G.key, score, KEY); if (pr && pr.then) pr.then(() => refresh && refresh()); }
};
G.results = info => puzzleResults(G.key, info || {});
G.postQuiet = score => { score = Math.max(0, Math.floor(score || 0)); try { setBest(G.key, score); } catch (e) {} if (score > 0 && me) postArcade(G.key, score, KEY); };
// Save & continue: a game with save(G) -> {label, ...} (or null when it's not a good moment) and load(G, snap)
// gets a checkpoint per player, written about once a second and when the app is hidden. Cleared when the run ends.
const gSaveKey = k => "bdd:gsave:" + k + ":" + (me ? me.id : "");
function gCheckpoint() { if (G.state !== "play" || !G.def || !G.def.save) return; try { const sn = G.def.save(G); if (sn) store.set(gSaveKey(G.key), sn); } catch (e) {} }
G.saved = k => GAMEDEFS[k] && GAMEDEFS[k].save ? store.get(gSaveKey(k)) : null;
G.dropSave = k => store.del(gSaveKey(k));
G.over = (score, title) => {
  if (G.state !== "play") return;
  G.dropSave(G.key);
  G.state = "over"; cancelAnimationFrame(G.raf); gPaint();
  arcOver(G.key, Math.max(0, Math.floor(score || 0)), $("gpanel"), gIdle, title);
};
function gSize() {
  const w = $("gwrap"), c = $("gc"), r = w.getBoundingClientRect();
  G.dpr = Math.min(window.devicePixelRatio || 1, 2); G.W = r.width; G.H = r.height;
  c.width = Math.round(r.width * G.dpr); c.height = Math.round(r.height * G.dpr);
}
function gPaint() { const c = $("gc").getContext("2d"); c.setTransform(G.dpr, 0, 0, G.dpr, 0, 0); c.save(); try { G.def.draw(G, c); } finally { c.restore(); } }
function gIdle() {
  cancelAnimationFrame(G.raf); G.state = "idle"; gSize(); G.s = {}; G.t = 0;
  if (G.def.puzzle) { $("gpanel").hidden = true; return gGo(); } // puzzles open straight to today's board
  G.def.reset(G); gPaint();
  arcStart(G.key, $("gpanel"), gGo);
}
function gGo(resume) {
  $("gpanel").hidden = true; gSize(); G.s = {}; G.t = 0; G.def.reset(G);
  if (resume && G.def.load) { try { G.def.load(G, resume); G.t = 99; } catch (e) { G.def.reset(G); } }
  G.ck = 0;
  G.state = "play"; G.last = performance.now(); gLoop();
}
function gLoop() {
  cancelAnimationFrame(G.raf);
  G.raf = requestAnimationFrame(now => {
    if (G.state !== "play") return;
    const dt = Math.min(0.033, Math.max(0, (now - G.last) / 1000)); G.last = now; G.t += dt;
    G.def.update(G, dt);
    G.ck = (G.ck || 0) + dt; if (G.ck > 1) { G.ck = 0; gCheckpoint(); }
    if (G.state === "play") { gPaint(); gLoop(); }
  });
}
function gShown() { requestAnimationFrame(gIdle); if (!arcade) refreshArcade(); }
function gHidden() { try { if (G.state === "play" && G.def && G.def.leave) G.def.leave(G); } catch (e) {} gCheckpoint(); if (G.state === "play") G.state = "idle"; cancelAnimationFrame(G.raf); }
// Open any arcade game by key (the three original games keep their own screens).
function playGame(key) {
  try { store.set("bdd:recent", [key].concat((store.get("bdd:recent") || []).filter(k => k !== key)).slice(0, 6)); } catch (e) {}
  if (key === "zoomies" || key === "snake" || key === "fetch") { show(key); return; }
  let d = GAMEDEFS[key]; if (!d) return;
  if (!d.update) { toast("Loading " + d.name + "…", 1500); loadGame(key).then(() => playGame(key)).catch(() => toast("Couldn't load the game. Check your connection.", 2400)); return; }
  if (G.state === "play") gHidden();
  G.key = key; G.def = d; $("g-title").textContent = d.name; $("g-back").dataset.go = d.cat || "arcade";
  $("v-game").classList.toggle("puzzle", !!d.puzzle); if ($("g-help")) $("g-help").hidden = !d.puzzle;
  if (active === "game") gShown(); else show("game");
}
document.addEventListener("click", e => { const b = e.target.closest("[data-play]"); if (b) playGame(b.dataset.play); });
(function () {
  const w = $("gwrap"); let on = false, sx = 0, sy = 0, swiped = false;
  const pt = e => { const r = w.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  w.addEventListener("pointerdown", e => {
    if (e.target.closest("button") || e.target.closest(".zpanel") || G.state !== "play") return;
    e.preventDefault(); on = true; swiped = false; sx = e.clientX; sy = e.clientY;
    const [x, y] = pt(e); if (G.def.down) G.def.down(G, x, y);
  });
  w.addEventListener("pointermove", e => {
    if (!on || G.state !== "play") return;
    const [x, y] = pt(e); if (G.def.move) G.def.move(G, x, y);
    if (!swiped && G.def.swipe) { const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) >= 22) { swiped = true; Math.abs(dx) > Math.abs(dy) ? G.def.swipe(G, dx > 0 ? 1 : -1, 0) : G.def.swipe(G, 0, dy > 0 ? 1 : -1); } }
  });
  const end = e => {
    if (!on) return; on = false; if (G.state !== "play") return;
    const [x, y] = pt(e); if (G.def.up) G.def.up(G, x, y);
    if (!swiped && G.def.tap && Math.hypot(e.clientX - sx, e.clientY - sy) < 12) G.def.tap(G, x, y);
  };
  w.addEventListener("pointerup", end); w.addEventListener("pointercancel", () => on = false);
  const k = (e, d) => { if (active !== "game" || G.state !== "play" || !G.def.onKey) return; if (/^Arrow|^ $|^[wasd]$/.test(e.key)) e.preventDefault(); G.def.onKey(G, e.key, d); };
  document.addEventListener("keydown", e => k(e, true)); document.addEventListener("keyup", e => k(e, false));
  window.addEventListener("resize", () => { if (active === "game" && G.state !== "play") gIdle(); });
})();

defGameMeta([{"file": "g_boom.js", "key": "boom", "name": "Boomerang Dawgs", "icon": "🪃", "blurb": "Throw, slash, dash. One hit and you're out.", "how": "A boomerang brawl against Mittens, Rusty and Bao. One hit knocks anyone out. Drag the left side of the screen to move. THROW: hold for a longer throw. It bounces off walls and comes back, and if you're empty-handed, holding THROW calls it home. SLASH cuts whoever is in front of you and bats boomerangs away. DASH is a quick burst that gets you over water (walk in and you're out). Scrolls are power-ups: hold 3, kept all match. Pick how tough the CPUs are and a mode when it starts. Keyboard: arrows or WASD, Space throw, Z slash, X dash.", "max": 9999}, {"file": "g_cab.js", "key": "cab", "name": "Cab Dawg", "icon": "🚕", "blurb": "Pick up riders, beat the clock, upgrade the cab.", "how": "Drive the cab down the highway. Hold the screen to hit the gas and let go to slow down. Slide your finger left and right to change lanes (keyboard: up = gas, down = brake, left and right). Your family waits at stops on the right curb: come to a stop in the green box and they hop in. Then stop in the box with their color to drop them off and get paid. Blow past their stop and they bail. Slower cars share your lanes, oncoming cars use the left two, and a crash costs 3 seconds. Reach the finish before the clock runs out for a time bonus, then buy seats, engine, brakes, more time or a better meter. Score = every dollar you earn.", "max": 99999}, {"file": "g_unfair.js", "key": "unfair", "name": "Unfair Dawg", "icon": "😈", "blurb": "A cute little platformer. Totally fair. 9 lives.", "how": "Run right and touch the flag. Hold the left quarter of the screen to walk left, the next quarter to walk right, and tap the right half to jump (hold it to jump higher). Arrow keys and space work too. Bonk ? blocks for bones (+25) and stomp cats (+50). Each level is +1000, or +1500 with no deaths. Fair warning: the level is out to get you. Blocks hide where you jump, the ground falls away, spikes pop up and not every flag is real. You get 9 lives, like a cat.", "max": 99999}, {"file": "g_pede.js", "key": "pede", "name": "Dawgipede", "icon": "🐛", "blurb": "Blast the Catterpillar before it reaches you.", "how": "A Catterpillar winds down through the toadstools. Drag anywhere to move the Big Dawg (or use the arrow keys). Bones fire on their own, one at a time, so aim with your feet. Every segment you hit becomes a toadstool and splits the cat in two: heads are 100, body parts are 10. Squirrels zigzag through your area and eat toadstools: 300, 600 or 900 the closer they are. Birds dive-bomb and drop toadstools, 2 hits for 200. Touch anything and you lose a life. Clear the Catterpillar for a faster wave. Extra life every 12,000.", "max": 999999}, {"file": "g_cube.js", "key": "cube", "name": "Cube Dawg", "icon": "🧊", "blurb": "Hop the pyramid. Change every cube. Dodge the cat.", "how": "Tap the corner of the screen you want to hop toward: up-left, up-right, down-left or down-right of the Big Dawg (or use the arrow keys: up = up-right, right = down-right, down = down-left, left = up-left). Landing on a cube changes its color (+25). Turn every cube to the target color shown at the top to clear the round. Red yarn balls roll down the pyramid. The purple ball hatches into an alley cat at the bottom that chases you. Hop off the edge onto a spinning frisbee to fly back to the top, and if the cat is right behind you it jumps off after you (+500). Catch a tennis ball to freeze everything (+100) and catch squirrels before they undo your cubes (+300). Hop off the pyramid anywhere else and you fall. 4 lives.", "max": 999999}, {"file": "g_fall.js", "key": "fall", "name": "Fall Dawg", "icon": "⬇️", "blurb": "Roll through the gaps. Don't hit the spikes.", "how": "The bars keep rising. Hold the left or right side of the screen (or use the arrow keys) to roll the Big Dawg into a gap and drop through. Every row you drop is +10, and bones in the gaps are +25. If the bars push you up into the spikes at the top, it's over. It gets faster the longer you last.", "max": 99999}, {"file": "g_cliff.js", "key": "cliff", "name": "Cliff Dawg", "icon": "🏞️", "blurb": "Leap, steer, nail the tiny pool. 3 lives.", "how": "Hold anywhere to charge your jump (the meter swings up and down), then let go to leap off the cliff. Too weak and you hit the cliff, too strong and you hit the far wall. While you fall, hold the left or right side (or the arrow keys) to steer. The canyon gets narrower toward the bottom, and rocks stick out of the walls on deeper dives. Land in the pool to score, more for hitting the middle and +100 for a PERFECT. Every dive is deeper and tighter. You get 3 lives: hit a wall and you climb back up to try that same dive again. Lose all 3 and the run is over.", "max": 99999}, {"file": "g_hook.js", "key": "hook", "name": "Hook Dawg", "icon": "🪝", "blurb": "Hold to hook, let go to fling. Swing forever.", "how": "Hold anywhere to grab the glowing hook and swing. Let go to fling yourself forward. Let go on the upswing to fly far. Keep holding one hook and the swing winds up until you go all the way around; every full circle spins you faster, then let go to launch. Bounce pads at the bottom save you, but miss them and you're in the pit. Grab bones for +25, and do a full flip in the air for +50 (more for doubles). Hooks get farther apart and start to drift the farther you go.", "max": 99999},
{"file": "g_airhockey.js", "key": "airhockey", "name": "Paw Hockey", "icon": "🏒", "blurb": "Air hockey vs the cat. First to 7.", "how": "Drag anywhere in the bottom half and your bulldog mallet follows just above your thumb. Swing through the puck fast to hit it hard, and bank it off the walls into the cat's goal at the top. First to 7 wins. Each goal is 100, a win is +500, and every shot on goal adds a little bonus. The cat starts sleepy but wakes up as the game goes on.", "cat": "sports", "max": 9999},
{"file": "g_archery.js", "key": "archery", "name": "Bow Wow", "icon": "🏹", "blurb": "Archery. 10 arrows, mind the wind.", "how": "Put your thumb down and drag to move the crosshair onto the target, then let go to shoot. The wind pushes your arrow (watch the flag), and if you hold too long your aim starts to wobble. 10 arrows, bullseye is 10. Perfect is 100.", "cat": "sports", "max": 100},
{"file": "g_blocks.js", "key": "blocks", "name": "Block Dawg", "icon": "🧱", "blurb": "Stack the blocks. Clear the lines.", "how": "Shapes fall into the well. Fill a whole row to clear it. Buttons: move ◀ ▶, rotate ⟳, drop ⤓. Or swipe left/right to move, swipe down to drop, tap the well to rotate. Tap the HOLD box to stash a piece for later (once per piece). The outline shows where it will land. 4 lines at once = big points. Don't let the stack reach the top!", "max": 9999999},
{"file": "g_boneball.js", "key": "boneball", "name": "Bone Ball", "icon": "🎾", "blurb": "Daily: balance bones and balls.", "how": "Fill every square with a 🦴 or a 🎾. Each row and each column needs three of each. No more than two of the same can sit next to each other in a row or column. An = between two squares means they're the same; an × means they're different. Tap a square for a bone, again for a ball, again to clear. Gray squares are given. A new board every day, one go, one answer, and you never need to guess. Score: 700 for solving plus up to 300 for going quick. No clock on screen.", "cat": "den", "max": 1000, "puzzle": true},
{"file": "g_bowl.js", "key": "bowl", "name": "Bowl-a-Dawg", "icon": "🎳", "blurb": "10 frames. Swipe to roll. Curve it.", "how": "Swipe up from the bottom to roll. Where you start = where you stand, the swipe's direction = your aim, bend the swipe to hook it, flick faster for more speed. Hit the pocket (just beside the head pin) for strikes. 10 frames, real scoring, 300 is perfect.", "cat": "sports", "max": 300},
{"file": "g_crazy.js", "key": "crazy", "name": "Crazy Dawgs", "icon": "🎴", "blurb": "The color-matching card game vs 3 pups.", "how": "You vs Rex, Biscuit and Duke. Match the top card by color or by number/symbol. Skip ⊘ skips the next player, Reverse ⇄ flips direction, +2 makes the next player draw 2 and lose their turn, Wild lets you pick the color, Wild +4 picks the color and makes the next player draw 4. Can't play? Tap the deck to draw one (play it if it fits). Down to 2 cards? Tap BARK! before you play, or get caught and draw 2. Win a hand to score the cards left in everyone's hands (numbers = face value, action cards 20, wilds 50). First to 200 wins. Score: your points, +100 for winning the match.", "cat": "den", "max": 2000},
{"file": "g_sevens.js", "key": "sevens", "name": "7 Up 7 Down", "icon": "7️⃣", "blurb": "Build up and down from the 7s. First one out wins.", "how": "You vs Rex, Biscuit and Duke. The 7♠ starts. Build each suit up from its 7 to the K and down to the A. Spades are boss: the 8♥ needs the 7♥ and the 8♠ down. If a card fits you must play one. The 🃏 joker is wild: play it as any card that fits (you must if it's your only move), and the real card it covers is dead and worth 50 if you're stuck with it (marked DEAD 50 in your hand). Stuck? The player on your left gives you a card; when Duke is stuck, you give him one. First one out wins the hand. Cards left count against you: 2-7 = 5, 8-10 and faces = 10, A = 20, joker = 50. Three hands, low total wins. Score: 900 minus 2 per point, +100 for winning.", "cat": "den", "max": 1000},
{"file": "g_crib.js", "key": "crib", "name": "Cribbage", "icon": "📌", "blurb": "Cribbage vs Old Tom the cat. First to 121.", "how": "Two-player cribbage against Old Tom. Tap 2 cards to send to the crib, then TO CRIB. Then peg: take turns playing cards without going over 31 (15 and 31 = 2, pairs, runs, last card = 1). If you can't play, it's a Go. Then hands and the crib are counted for you, step by step. First to 121 wins; win before Tom reaches 91 for a skunk. Score: win = 100 + what you win by (+100 for a skunk).", "cat": "den", "max": 500},
{"file": "g_cross.js", "key": "cross", "name": "Dawgger", "icon": "🐸", "blurb": "Cross the street. Don't get flattened.", "how": "Swipe (or tap above/below/left/right of the pup) to hop one square. Dodge the traffic, ride the logs and floats across the creek (no swimming!), and hop into an empty dog house. Fill all 5 houses to level up. 30 seconds per crossing, 3 lives.", "max": 99999},
{"file": "g_darts.js", "key": "darts", "name": "Dawg Darts", "icon": "🎯", "blurb": "10 rounds, 3 darts. Steady paws.", "how": "Touch and hold to aim (the crosshair floats just above your thumb). It wobbles like a shaky paw, worse the longer you hold. Let go to throw. 10 rounds of 3 darts. Triple ring x3, double ring x2, bull 50. Same number 3 times in a round = +50 hat trick.", "cat": "sports", "max": 9999},
{"file": "g_dash.js", "key": "dash", "name": "Dawg Dash", "icon": "🛹", "blurb": "Endless runner. Swipe to dodge trains.", "how": "Swipe LEFT or RIGHT to switch tracks, UP to jump the low barriers, DOWN to slide under the high bars. Trains block a whole track: dodge them, or run up a ramp onto the roof and hop from car to car (and across to trains on other tracks). Grab bones for points. Red trains are moving and come at you fast. Swipe sideways into the side of a train and you only stumble, but the dogcatcher closes in, and a second stumble before he drops back gets you caught. 🧲 pulls bones in, ⭐ doubles points, 🛹 lets you survive one crash, 🚀 flies you over everything for a few seconds, 👟 lets you jump right onto train roofs. It gets faster the longer you go.", "max": 999999},
{"file": "g_dawgball.js", "key": "dawgball", "name": "Dawg Ball", "icon": "🧢", "blurb": "Doodle-style batting vs the Cats.", "how": "You bat, the Alley Cats pitch. Tap anywhere to swing. Any fair ball is a hit - the farther it goes, the more bases. The only way out is swinging and missing: 3 whiffs and the game is over (taking a pitch or fouling one off is free). Early pulls it to left, late goes to right, right on time crushes it. Every 3 runs a nastier pitcher comes in and the timing gets tighter. Score: runs x10.", "cat": "sports", "max": 999},
{"file": "g_derby.js", "key": "derby", "name": "Dawg Derby", "icon": "⚾", "blurb": "Home run derby. Time your swing.", "how": "The cat pitches, you tap anywhere to swing when the ball reaches the plate. Perfect timing = a moonshot. Any swing that isn't a homer is an out, and so is taking a strike. Balls wide of the plate are free: let them go. 10 outs. Score = total home-run feet.", "cat": "sports", "max": 99999},
{"file": "g_dig.js", "key": "dig", "name": "Dig Dawg", "icon": "⛏️", "blurb": "Dig tunnels, bark critters until they pop.", "how": "Press and drag in a direction to dig that way; let go to stop. Tap anywhere to BARK in the direction you're facing. Each bark puffs a mole or badger up a little; four barks and it pops. Stop barking and it shrinks back. Critters chase you through your tunnels and can sneak through dirt as ghostly eyes. Dig out the dirt under a 🪨 rock and it falls, squashing anything below (big points, and watch your own head). Deeper critters are worth more. Clear them all to go to the next yard. 3 lives.", "max": 999999},
{"file": "g_drip.js", "key": "drip", "name": "Dawg Drip", "icon": "👗", "blurb": "Style the pup. Win the runway.", "how": "Each round has a theme. You get 30 seconds: use the tabs at the bottom to pick a hat, top, eyewear, shoes, an accessory and a color. Hit WALK THE RUNWAY and 3 judges score theme match, color harmony and completeness. Perfect 10s earn bonus points. 5 rounds.", "max": 9999},
{"file": "g_drive.js", "key": "drive", "name": "Road Dawg", "icon": "🚙", "blurb": "Floor it. Weave through traffic.", "how": "Drag or hold anywhere: the car steers toward your finger. Quick tap = TURBO (3 s cooldown). Dodge traffic and oil slicks, stay off the grass, grab ⛽ before the tank runs dry. 🦴 = +50. 3 bonks and you're done.", "max": 99999},
{"file": "g_mad.js", "key": "mad", "name": "Mad Dawg", "icon": "🛻", "blurb": "Physics car levels. Don't flip!", "how": "Get the car to the checkered flag. Hold the RIGHT side of the screen to drive and the LEFT side to brake and back up (arrow keys work too). In the air, gas tips the nose up and brake tips it down, so use them to land on your wheels. If the Big Dawg's head (or a closed car's roof) touches anything, or you fall in a pit, the level restarts. Bridges, seesaws, crushers, wrecking balls, elevators and a new car every few levels. ↻ restarts, ☰ picks a level. Score is your career total: every level you beat counts once, 1000 + up to 500 for a fast time.", "max": 99999},
{"file": "g_duck.js", "key": "duck", "name": "Duck Dawg", "icon": "🦆", "blurb": "Tap the ducks before they fly off.", "how": "Ducks flap up out of the grass. Tap them to pop them with the tennis-ball launcher. 3 shots per release, 10 ducks a round (2 at a time from round 3). Hit at least 6 of 10 to pass (it goes up later). 500+ points a duck, more each round, 10/10 = perfect bonus.", "cat": "sports", "max": 99999},
{"file": "g_dvz.js", "key": "dvz", "name": "Dawgs vs Zombies", "icon": "🧟", "blurb": "Lane defense. Hold the yard.", "how": "Zombies shuffle in from the right. Tap a defender you've placed to UPGRADE it (★2 from wave 2, ★3 from wave 4) or DIG it up for half your bones back. Tap falling 🦴 to collect bones. Tap a card at the top, then tap a square to post it: 🥣 Bowls make bones, 🎾 Launchers shoot, 🏠 Doghouses block, ❄️ Snow Pups slow them down, 💣 Bark Bombs blow up everything nearby. Each lane has one lawn mower for emergencies. If a zombie gets past it, game over.", "max": 99999},
{"file": "g_euchre.js", "key": "euchre", "name": "Euchre", "icon": "🃏", "blurb": "You + Biscuit vs the cats. First to 10.", "how": "Classic euchre with you and your partner Biscuit (top) against two cats. Round 1: order up the turned card for trump, or pass. Round 2: name a different suit (the dealer has to call: stick the dealer). Tap ALONE to play without your partner for 4 points. Follow suit if you can; the jack of trump (right bower) and the other jack of the same color (left bower) are the top trumps. 3-4 tricks = 1 point, all 5 = 2, euchred = 2 for the other team. First to 10. Score: win = 100 + 10 for every point you win by.", "cat": "den", "max": 300},
{"file": "g_fg.js", "key": "fg", "name": "Kick Dawg", "icon": "🥅", "blurb": "Field goals. Read the wind. Split the uprights.", "how": "Two taps per kick. TAP to lock the swinging AIM arrow, then TAP to lock the POWER meter (the white line is about the least power that gets there). WIND (the box, and the flags on the posts) bends the ball, so aim into it. Kicks run 20 to 60 yards and move around the field: first the hashes, then wide angles from out by the numbers. Each make scores its yards plus an angle bonus. Hit 1,000 points and you're in PRO RANGE: nothing shorter than 40 yards and the wind really picks up. 3 misses and you're done.", "cat": "sports", "max": 9999},
{"file": "g_golf.js", "key": "golf", "name": "Dawg Golf", "icon": "🏌️", "blurb": "Front nine, par 36. Three-tap swing. Mind the wind.", "how": "Tap to start the swing, tap again while the marker is in the GREEN ZONE around the PIN flag (it already counts wind, lie and roll) to hit it the right distance, then tap the blue spot on the way back to hit it straight. On the green, one tap in the green zone putts. The club is picked for you; tap the yellow CLUB bar to switch. Water costs a stroke, trees knock the ball down, pick up at 8. Par 36: fewest strokes wins.", "cat": "sports", "max": 72, "low": true, "fmt": n => n > 0 ? n + " (" + (n === 36 ? "E" : (n > 36 ? "+" : "") + (n - 36)) + ")" : "—"},
{"file": "g_golf.js", "key": "golf18", "name": "Dawg Golf 18", "icon": "🏌️", "blurb": "The full 18, par 74. Back nine plays longer and windier.", "how": "Tap to start the swing, tap again while the marker is in the GREEN ZONE around the PIN flag (it already counts wind, lie and roll) to hit it the right distance, then tap the blue spot on the way back to hit it straight. On the green, one tap in the green zone putts. The club is picked for you; tap the yellow CLUB bar to switch. Water costs a stroke, trees knock the ball down, pick up at 8. Par 74 over 18 holes: fewest strokes wins.", "cat": "sports", "max": 144, "low": true, "fmt": n => n > 0 ? n + " (" + (n === 74 ? "E" : (n > 74 ? "+" : "") + (n - 74)) + ")" : "—"},
{"file": "g_guess.js", "key": "guess", "name": "Guess", "icon": "🔍", "blurb": "Daily: hot or cold? Find the pick.", "how": "Every day there's a hidden pick from a category: TV Shows, Movies, Animals or Pro Teams (it rotates). Start typing and tap a match to guess. Each guess gets a number: how similar it is to the answer, ranked against everything in the list. #1 is the answer, #2 is the most similar thing, and something like #80 is way off. Lower is warmer. Similar means things like genre, decade and network for shows and movies, class and habitat for animals, and league and city for teams. Your latest guess shows on top, and all your guesses are listed closest first. 15 guesses, one game a day. Score: 1000 for getting it in one, 50 less for each extra guess. Miss it and you get up to 200 for how close you got.", "cat": "den", "max": 1000, "puzzle": true}, {"file": "g_digd.js", "key": "digd", "name": "Dig", "icon": "🦴", "blurb": "Daily: rare answers dig deeper.", "how": "Seven prompts a day, like \"Name a pizza topping\". Tap Dig, then you have 25 seconds to type one answer and hit Dig again. Not on the list? Keep trying until the clock runs out. The rarer your answer, the deeper you dig: Topsoil 20 ft, Bone 60, Buried Bone 100, Fossil 140. Get all seven and you dig 20 more, so 1000 ft is the bottom. Everyone gets the same prompts. When you're done you'll see what the rest of the crew said, and an answer nobody else gave gets an Only Dawg badge.", "cat": "den", "max": 1000, "puzzle": true},
{"file": "g_harvest.js", "key": "harvest", "name": "Harvest Dawg", "icon": "🚜", "blurb": "Drive a giant combine. Clear the crops.", "how": "Hold your thumb down and drag: the combine drives toward your finger and its giant header cuts everything it rolls over. Clear 90% of the field before the clock runs out to move on (plus bonus time). Rocks stop you dead and cost 3 seconds. Don't run over the cows. Wheat, then corn, then sunflowers: worth more each field.", "max": 99999},
{"file": "g_hive.js", "key": "hive", "name": "Hive", "icon": "🐝", "blurb": "Daily: make words from 7 letters.", "how": "Make words of 4 or more letters using the 7 letters. Every word must use the center letter, and letters can be used more than once. 4-letter words are worth 1 point; longer words are worth 1 point per letter. A word that uses all 7 letters is a pangram and earns 7 extra points. Climb the ranks from Pup to Big Dawg. Come back any time today; your score posts to the leaderboard as you go.", "cat": "den", "max": 999, "puzzle": true},
{"file": "g_hoops.js", "key": "hoops", "name": "Dawg Hoops", "icon": "🏀", "blurb": "60 seconds. Flick it in.", "how": "Flick up from the ball toward the hoop to shoot. Faster flick = more power, aim with the angle. 2 points a bucket, 3 in the last 15 seconds, +1 for a swish, and 3 in a row doubles your points. Past 20 points the hoop starts moving!", "cat": "sports", "max": 9999},
{"file": "g_hop.js", "key": "hop", "name": "Hydrant Hop", "icon": "🧯", "blurb": "Run, jump the hydrants, grab the bones.", "how": "The pup runs on his own. Tap anywhere to jump, tap again in the air to double jump. Hop hydrants, puddles, mailboxes and the mailman. Stay LOW under pigeons and frisbees. Bones are +10. One bonk and it's over.", "max": 99999},
{"file": "g_jump.js", "key": "jump", "name": "Pup Jump", "icon": "🐶", "blurb": "Bounce up forever. Don't look down.", "how": "The pup bounces by itself. Hold the left or right side of the screen (or drag) to steer. Fly off one edge to come out the other. Bones launch you sky high, boxes break after one bounce. Land on cats and squirrels to bop them (+50), but don't bump into them. Don't fall!", "max": 999999},
{"file": "g_kickret.js", "key": "kickret", "name": "Dawg Return", "icon": "🏃", "blurb": "Return the kick. Juke the cats. Score.", "how": "Catch the kickoff and run it back. Hold and drag anywhere to steer: the dog runs toward your finger and speeds up while you hold. Your pups block cats they touch. DOUBLE-TAP to juke: a quick spin move that makes any cat who dives at you whiff (+1 point each), then it recharges for a few seconds. Touchdown = 7 points and the cats get faster. Tackled = yards/10 points. 3 returns.", "cat": "sports", "max": 9999},
{"file": "g_leash.js", "key": "leash", "name": "Leash", "icon": "🦮", "blurb": "Daily: one path, every square.", "how": "Walk the dog! Drag from 1 and draw a single path that hits the numbers in order (1, 2, 3…) and fills every square on the board. Move up, down, left or right, never diagonally. Drag back over your path to undo, or tap any square on it to cut the path there. A new board every day, one go, and there's only one answer. Score: 700 for solving, plus a bonus of up to 300 for going quick. No clock on screen, so take your time.", "cat": "den", "max": 1000, "puzzle": true},
{"file": "g_links.js", "key": "links", "name": "Links", "icon": "🔗", "blurb": "Daily: link the word chain.", "how": "Seven words in a chain. Each word plus the next one makes a compound word or phrase: SNOW → BALL (snowball) → PARK (ballpark) → WAY (parkway)… The top and bottom words are given, and every word in between shows its first letter. Tap a row, type your guess, and hit Enter. A wrong guess shows one more letter; stuck? Hint shows one too. Work from either end. Every chain can be finished, and you get one per day. Score: 900 for finishing, minus 40 for every extra letter shown, plus up to 100 for going quick. No clock on screen.", "cat": "den", "max": 1000, "puzzle": true},
{"file": "g_mahjong.js", "key": "mahjong", "name": "Mahjong", "icon": "🀄", "blurb": "Daily: match pairs, clear the board.", "how": "Clear the board by matching pairs of the same tile. You can only take a tile that's free: nothing stacked on top of it, and its left or right side open. Free tiles are bright; blocked ones are shaded. Stuck? Hint shows a pair and Shuffle mixes the tiles left; each costs a few points. Same board for everyone, one go per day, always solvable. Score: 1000 for clearing the board, plus a bonus of up to 500 for going quick, minus a little for each hint or shuffle. No clock on screen, so take your time.", "cat": "den", "max": 1500, "puzzle": true},
{"file": "g_midi.js", "key": "midi", "name": "The Midi", "icon": "📰", "blurb": "Daily: a 7×7 crossword.", "how": "A 7×7 crossword, a step up from the Mini. Tap a square to pick it; tap it again to switch between Across and Down. The clue shows above the keyboard; tap the arrows on either side to jump between clues. Type to fill in. Check marks any wrong squares red, but it costs 150 points, so only if you're stuck. One puzzle a day, the same for everyone. Score: 700 for solving plus up to 300 for speed (it fades over 15 minutes).", "cat": "den", "max": 1000, "puzzle": true},
{"file": "g_mjrush.js", "key": "mjrush", "name": "Mahjong Rush", "icon": "🀄", "blurb": "Endless tile matching vs the clock.", "how": "Match pairs of free tiles (nothing on top, left or right side open) before the clock runs out. Every match adds 2 seconds. Match again within 3 seconds to build a combo (x2, x3, up to x5) for bigger points. Clear the board for +25 seconds and a level bonus, then a new board deals. Out of matches? Shuffle is free but costs 5 seconds. Hint costs 5 seconds too.", "max": 999999},
{"file": "g_mjrush.js", "key": "mjzen", "name": "Mahjong Zen", "icon": "🍵", "blurb": "Relaxed endless tile matching. No clock.", "how": "The relaxed one: no clock, ever. Match pairs of free tiles (nothing on top, and the left or right side open). Clear a board and a new one deals. Hints and shuffles are free, and it reshuffles for you if you run out of matches. Leave any time; your board is saved. Tap Finish when you want to post your score: 10 per match and 200 per board cleared.", "max": 999999},
{"file": "g_party.js", "key": "party", "name": "Dawg Party", "icon": "🎉", "blurb": "5 random party minigames. One total score.", "how": "Five quick minigames, picked at random every run: Dawg Says, Floor Is Lava, Don't Wake Big Dawg, Face Lift, Tug of Woof and Treat Rain. Each one tells you what to do at the start. Your score is the total of all five.", "max": 1500},
{"file": "g_pips.js", "key": "pips", "name": "Pips", "icon": "🎲", "blurb": "Daily: dominoes that fit the rules.", "how": "Three new domino puzzles every day: Easy, Medium and Hard. Tap a domino, tap ROTATE to turn it, then tap the board to drop it. Tap a placed domino to pick it back up. Every colored region has a rule: a number means its pips add up to that, = means all the same, ≠ means all different, < and > mean the total is under or over. Use every domino. One try each per day; progress is saved. Score: solving is worth most of Easy 1000 / Medium 2000 / Hard 3000, plus a small bonus for going quick. No clock on screen, so take your time.", "cat": "den", "max": 3000, "puzzle": true},
{"file": "g_pks.js", "key": "pks", "name": "Pup Kicks", "icon": "⚽", "blurb": "Penalty kicks. Beat the cat keeper.", "how": "Flick up from the ball toward the goal. Aim left or right, flick longer to shoot higher (too long sails over). Bend your flick to curl it. Top corners are worth +50. The cat keeper learns your favorite side, so mix it up. 3 misses and you're out.", "cat": "sports", "max": 9999},
{"file": "g_pool.js", "key": "pool", "name": "Dawg Pool", "icon": "🎱", "blurb": "8-ball vs the pool shark cat.", "how": "One rack of 8-ball vs the pool shark cat. Drag anywhere to swing the cue (or tap a spot to aim at it). Pull the POWER slider down and let go to shoot. Sink your group (solids or stripes), then the 8. Scratch or miss = ball in hand: drag the cue ball. Early 8 loses the rack. Scoring: 50 per ball, +75 for each extra ball in one shot, a growing bonus for sinking shot after shot (RUN x3...), 300 for the rack, 500 for the win, and up to 600 more for winning in fewer shots.", "cat": "sports", "max": 9999},
{"file": "g_pop.js", "key": "pop", "name": "Pup Pop", "icon": "🎈", "blurb": "Fling darts, pop balloons.", "how": "Drag back anywhere and let go to fling a dart, like a slingshot. Darts arc and pop every balloon they fly through. Pop the target number before you run out of darts. 💣 balloons blow up their neighbors, 🎁 gives a bonus dart.", "max": 99999},
{"file": "g_punch.js", "key": "punch", "name": "Pup Punch", "icon": "🥊", "blurb": "Dodge, counter, knock 'em out.", "how": "Tap the left or right half to jab. Swipe left/right to dodge, swipe down to block. Watch the glowing glove: yellow = jab (dodge or block), orange = hook (dodge AWAY from that glove), red = uppercut (dodge, don't block). Hit back after they miss, or when a 🎯 shows on one side. 3 knockdowns = KO. Beat all 4 to be champ.", "cat": "sports", "max": 99999},
{"file": "g_pupman.js", "key": "pupman", "name": "Pup-Man", "icon": ":dawgW:", "blurb": "Gobble kibble. Dodge the mailmen.", "how": "Swipe (or tap a side of the dog) to steer through the maze and gobble every kibble. Turns are saved until the next opening. Big bones in the corners scare the chasers, so chomp them for 200, 400, 800, 1600. 3 lives.", "max": 999999},
{"file": "g_putt.js", "key": "putt", "name": "Putt Pup", "icon": "⛳", "blurb": "9 holes of backyard mini golf.", "how": "9 holes. Drag back from the tennis ball like a slingshot, then let go to putt. The further you pull, the harder the shot. Ace = 50, 2 strokes = 40, 3 = 30, 4 = 20, 5 = 10, 6 = 5. Water costs a stroke. Max 6 strokes per hole.", "max": 450},
{"file": "g_putt.js", "key": "putt18", "name": "Putt Pup 18", "icon": "⛳", "blurb": "The full 18. Back nine included.", "how": "18 holes. Drag back from the tennis ball like a slingshot, then let go to putt. The further you pull, the harder the shot. Ace = 50, 2 strokes = 40, 3 = 30, 4 = 20, 5 = 10, 6 = 5. Water costs a stroke. Max 6 strokes per hole. The back nine adds a loop-de-loop, deck tunnels, a sprinkler, a seesaw, lawnmowers, an island green and the doghouse.", "max": 900},
{"file": "g_pupshot.js", "key": "pupshot", "name": "Pup Shot", "icon": "🌀", "blurb": "Fling it, warp to it, dunk it. 20 courts.", "how": "Hold your thumb on the screen (or hold the space bar) to charge, then let go to shoot. The angle is always the same and your pup always shoots toward the hoop, so it's all about how long you hold: the power meter fills up, then drops back down if you hold too long. While the ball is flying, TAP anywhere (or press space) to warp your pup to the ball, then shoot again from right there, even in mid-air. Keep holding after the warp tap to start charging right away. Get it through the hoop. Each court is worth 500 if you make it in par shots (the stars), 100 less for each extra shot. Later courts add pink pads that bounce the ball higher, bombs that blast it away and magnets that bend its path. If the ball flies off the court it comes back to the start. Stuck? Tap ↺ to restart the court. 20 courts.", "max": 99999},
{"file": "g_blumji.js", "key": "blumji", "name": "Blumji Bounce", "icon": "🚩", "blurb": "Bounce platform to platform. Reach the flag. 20 stages.", "how": "Hold your thumb on the screen (or hold the space bar) to charge, then let go to bounce. The angle is always the same and your pup faces the next platform, so it's all about how long you hold: the power meter fills up, then drops back down if you hold too long. Land on a platform to stand there, then bounce again. Reach the 🚩 flag platform to clear the stage. Miss and you drop back to the last platform you stood on (that bounce still counts). Pink pads bounce you back up, blue platforms slide side to side and carry you with them. Spikes send you back to your last platform, and grey walls bounce you back the way you came. Each stage is worth 500 if you make it in par bounces (the stars), 100 less for each extra bounce. Stuck? Tap ↺ to restart the stage. 20 stages.", "max":  99999},
{"file": "g_rummy.js", "key": "rummy", "name": "Rummy Dawgs", "icon": "🧮", "blurb": "Number-tile rummy vs Rex and Duke. 3 rounds, classic scoring.", "how": "Get rid of all your tiles. Sets are RUNS (3+ in a row, same color, like 4-5-6 red) or GROUPS (3 or 4 of the same number, all different colors). The 🐶 joker can stand in for any tile. Your first play each round has to add up to 30+ using only your own tiles. After that, rework the table however you like: take tiles off sets, split them, combine them, as long as every set on the table is valid when you tap Done. Tap tiles to select them, then tap New set or the + at the end of a set to move them there. Undo puts the table back. Nothing to play? Tap Draw. Classic scoring, 3 rounds: when someone goes out, everyone else loses the face value of the tiles left in their rack (jokers 30) and the winner gains it all. If the pool runs out first, the lowest rack wins and the others lose the difference. Highest total after 3 rounds wins the match. Score: 300 + your match total, +100 for winning the match.", "cat": "den", "max": 800},
{"file": "g_skipbo.js", "key": "skipbo", "name": "Skip-Bo Dawgs", "icon": "🔢", "blurb": "The stockpile card game vs Rex and Duke.", "how": "Be the first to empty your stockpile (left, top card face up). The 4 building piles in the middle go up from 1 to 12, any color; at 12 a pile clears. Orange 🐶 cards are wild and count as whatever the pile needs. On your turn you fill up to 5 cards, then play as many cards as you like from your hand, the top of your stockpile, or the tops of your 4 discard piles: tap a card, then tap a building pile. Use your whole hand and you draw 5 more. To end your turn, tap a hand card and then one of your discard piles. Only the top card of each discard pile can be played, so stack them high-to-low. Quick game: 20-card stockpiles; Classic: 30. Win = 25 + 5 for each card left in the pups' stockpiles. Score: win = 100 + that; lose = 5 for every stockpile card you got rid of.", "cat": "den", "max": 500},
{"file": "g_waffle.js", "key": "waffle", "name": "Waffle", "icon": "🧇", "blurb": "Daily: swap letters, fix six words.", "how": "The waffle holds six five-letter words: three across and three down. Every letter is already on the board, just in the wrong spots. Tap a tile, then tap another to swap them. Green means right letter, right spot (it locks). Yellow means that letter belongs somewhere else in its row or column (tiles where words cross count for both). Gray means it's not in that row or column. Every board can be solved in 10 swaps and you get 15; each swap you have left when you finish is a star, up to 5. One board a day. Score: 500 for solving plus 100 per star. Run out of swaps and you get 10 per green tile.", "cat": "den", "max": 1000, "puzzle": true}, {"file": "g_scapes.js", "key": "scapes", "name": "Scapes", "icon": "🍂", "blurb": "Daily: swipe to fill the crossword.", "how": "Drag your finger from letter to letter on the wheel to spell a word, then let go. Words that fit the crossword drop into place. Every word uses only the wheel's letters, each letter once. Slide back over a letter to undo it. Real words that aren't in the crossword count as bonus words (🔍). 🔀 shuffles the wheel for a fresh look. 💡 shows one letter (it costs 50 pts). One board a day. Score: 700 for filling the board, minus 50 per hint (never below 300), plus 50 per bonus word, up to 6.", "cat": "den", "max": 1000, "puzzle": true},
{"file": "g_retro.js", "key": "retro", "name": "Retro Dawgs", "icon": "🏟️", "blurb": "Retro Bowl-style season. Win the Big Dawg Bowl.", "how": "A Retro Bowl-style season. You play offense; the cats' drives are simmed. The ball snaps itself. DRAG BACK anywhere and let go to lob a pass to the circle (lead your guy). TAP the RB (H) to hand off, SWIPE UP to scramble. With the ball, drag to steer, flick sideways to juke, flick up to dive. 4th down: go, punt or kick (swipe up through the posts). 12 games, top 4 make the playoffs, win the Big Dawg Bowl. Wins earn Bones 🦴 to train players and sign free agents. Score: points + 150 a win + 300 a playoff win + 1000 for the title.", "cat": "sports", "max": 9999},
{"file": "g_seven.js", "key": "seven", "name": "Dawg 7s", "icon": "🏈", "blurb": "7-on-7 passing football. Pick a play, hit the open dog.", "how": "7-on-7: no linemen, every play is a pass. Pick one of three plays, and your receivers run their routes. TAP a receiver once to pump-fake to him (the cats near him bite and jump the fake), DOUBLE-TAP to really throw. Green ring = open, yellow = tight, red = covered (picks happen!). Throw within 4 seconds or you get sacked. After the catch, DRAG to steer him through the cats. 4 downs to reach the yellow line 10 yards ahead, like real football. Touchdown = 7 points and the cats get quicker; every first down is +1. Turn it over 3 times and the game's over.", "cat": "sports", "max": 999},
{"file": "g_sgroups.js", "key": "sgroups", "name": "Sports Groups", "icon": "🏟️", "blurb": "Daily: Groups, sports edition.", "how": "Find four groups of four sports things that share something. Tap four tiles, then Submit. Watch for tiles that seem to fit more than one group. Gold is the easiest group, then green, blue, and purple. You get 4 mistakes and one go per day. Score: a solve is 900, minus 100 per mistake, plus a small bonus (up to 100) for going quick, so a perfect solve beats a fast sloppy one. Missing it is 50, plus 100 per group you found. No clock on screen, so take your time.", "cat": "den", "max": 1000, "puzzle": true},
{"file": "g_shred.js", "key": "shred", "name": "Shred Dawg", "icon": "⛷️", "blurb": "Ski the endless mountain. Outrun the snow-cat.", "how": "Hold anywhere and the dog turns to face your finger: straight down is fastest, sideways nearly stops you. Let go to keep your heading. Tap to hop over rocks, stumps, moguls, pups and small trees. Hit a ramp for big air and tap in the air to flip (+40 style), but finish the flip before you land. Ski between two flags for +10. Crashing just costs time. Past 2000 m the giant snow-cat chases you and it keeps getting faster. Score = meters + style.", "cat": "sports", "max": 99999},
{"file": "g_smash.js", "key": "smash", "name": "Squirrel Smash", "icon": "🐿️", "blurb": "Whack-a-mole. Bop squirrels, not pups.", "how": "Squirrels pop out of the holes. Tap them fast. Golden ones are worth extra. Don't bop the pups. 30 seconds on the clock.", "max": 9999},
{"file": "g_solitaire.js", "key": "solitaire", "name": "Solitaire", "icon": "🂡", "blurb": "Classic solitaire. Get every card home.", "how": "Build four piles at the top, one per suit, from Ace up to King. Down below, stack cards in descending order, alternating red and black (a red 7 on a black 8). Only a King can go in an empty column. Tap the deck to flip a card; tap the empty deck to turn the pile back over (as many times as you like). Tap any card to send it to its best spot, or drag it where you want. Undo as much as you want. Score: 10 for every card you get home, plus 300 for clearing the board and a small bonus for finishing quick. Max 1000.", "cat": "den", "max": 1000},
{"file": "g_squad.js", "key": "squad", "name": "Squirrel Squadron", "icon": "🚀", "blurb": "Blast the swooping squadron out of the sky.", "how": "Slide your thumb anywhere to move the bulldog left and right. He fires bones on his own. Squirrels, cats and big raccoons fly in and line up; then they peel off and dive at you, dropping acorns. Don't get hit! Raccoons take two bones. Hitting a flier while it's diving is worth double (raccoons 400). Clear the sky to start the next wave. 3 lives, plus a bonus life at 20,000.", "max": 999999},
{"file": "g_sudoku.js", "key": "sudoku", "name": "Sudoku", "icon": "🔢", "blurb": "Daily: Easy, Medium and Hard.", "how": "Three new sudokus every day, the same for everyone. Fill the grid so every row, column and 3x3 box has 1-9. Tap a square, then a number. NOTES lets you pencil in options. One try at each per day; your progress is saved if you leave. Score: solving is worth most of Easy 1000 / Medium 2000 / Hard 3000, with a small bonus for going quick. A wrong number just bounces back; it doesn't cost you anything. No clock on screen, so take your time. Your best of the three counts.", "cat": "den", "max": 3000, "puzzle": true},
{"file": "g_swim.js", "key": "swim", "name": "Doggy Paddle", "icon": "🏊", "blurb": "Race the pool. Tap left, right, left, right.", "how": "Tap the LEFT and RIGHT halves of the screen one after the other. Same side twice or mashing = SLIP. Tap when the shrinking ring hits your pup for a PERFECT stroke. Every 6 strokes tap the blue BREATH button or you slow down. At the far wall, SWIPE DOWN for a flip turn. 50m per heat: Heat 1, Semifinal, Final. Top 2 advance. 1000/600/300/100 per heat + time bonus. Keys: ← → strokes, space = breath, ↓ = turn.", "cat": "sports", "max": 9999},
{"file": "g_td.js", "key": "td", "name": "Yard Defense", "icon": "🏰", "blurb": "Tower defense. Post pups, guard the yard.", "how": "Critters march down the path. Pick a dog at the bottom, then tap a round pad to post it. Tap a posted dog to see its range and UPGRADE it (up to ★3) or SELL it back for 75% of what you spent. Rack up points to unlock better dogs (Tennis Cannon, Sprinkler, Howler, then Frisbee Ace, Hydrant, Thunder Woof): tap a ★3 dog to swap it for the new model. A boss shows up every 5 waves, and every wave gets tougher. 10 lives; bosses take 4 if they get through.", "max": 99999},
{"file": "g_lords.js", "key": "dlords", "name": "Dawg Lords", "icon": "👑", "blurb": "Hold back an endless cat horde. x99 gate. x2 tiles. Bosses.", "how": "An endless cat horde marches down the road and keeps getting bigger. Drag to move your cannon; each cannon fires one pup at a time. The middle of the road is one big x99 gate: every pup through it becomes 99, and every pup that hits the horde knocks out a cat and pushes them back. Each side lane is a conveyor held back by a barrier, and the barrier's number is how many pups it takes to break. Break it and the tiles behind it keep rolling down to you until the next barrier rolls in. Slide under them to catch them: blue +1 tiles on the left add a cannon each (20 behind every barrier), gold x2 tiles on the right double ALL your cannons. Missed tiles are gone. Each barrier is tougher than the last. The horde keeps multiplying, so late in a battle the x2s are what keep you alive. The catch: time spent on the sides is time not feeding the x99. Every so often a boss marches in with the horde; knock it out and catch its gold x2 drop. If the horde reaches your cannon it's over. Score is 10 points a second plus 250 per boss; coins buy permanent upgrades at camp, and the first battle each day pays double.", "max": 99999},
{"file": "g_tennis.js", "key": "tennis", "name": "Dawg Open", "icon": "🎾", "blurb": "Tennis vs the cat. Time your swings.", "how": "Your dawg runs to the ball by himself. Tap to swing as the ball reaches the ring: early = cross-court, late = down the line, right on time = a deep rocket. Swipe left/right to aim, swipe up to lob. Serve: tap to toss, tap again at the top. Real tennis scoring, first to 4 games takes the set.", "cat": "sports", "max": 9999},
{"file": "g_topdogs.js", "key": "topdogs", "name": "Top Dogs", "icon": "👑", "blurb": "Daily: one dog per row and column.", "how": "Place a 🐶 so every row, every column and every colored area has exactly one dog. Dogs can't touch each other, not even diagonally. Tap a square once to mark it ✕ (no dog here), twice for a dog, three times to clear. A new board every day, one go, and there's only one answer. Score: 700 for solving, plus a bonus of up to 300 for going quick. No clock on screen, so take your time.", "cat": "den", "max": 1000, "puzzle": true},
{"file": "g_trail.js", "key": "trail", "name": "Dawg Trail", "icon": "🐂", "blurb": "Wagon-trail adventure. Get the pack west.", "how": "Lead 4 pups 1,200 miles to the Great Dog Park. Tap TRAVEL to roll on a day. Fast pace covers more ground but eats more kibble and gets pups sick. HUNT to catch squirrels for kibble (tap them before they run off). REST heals sick pups. Cross rivers, shop at forts. Score: pups who make it, kibble and treats left, plus a speed bonus.", "max": 9999},
{"file": "g_trap.js", "key": "trap", "name": "Pup Trap", "icon": "🧀", "blurb": "Push crates. Trap the cats. Eat the cheese.", "how": "You're the pup. Tap or hold on the side you want to move. Walk into crates to push the whole row (if there's room at the end). Box in the cats: when EVERY cat on the board is stuck, they all turn into 🧀 cheese. Eat cheese for points. Clear 3 waves to finish a level. Gray rocks don't move. Get caught 3 times and it's over.", "max": 999999},
{"file": "g_volley.js", "key": "volley", "name": "Beach Dawgs", "icon": "🏐", "blurb": "2-on-2 beach volleyball. Bump, set, SPIKE.", "how": "Hold and drag anywhere to run: your dawg follows your finger. The big shadow on the sand shows where the ball will land, so get under it. Tap when the ball reaches your head to BUMP it to your pup. The pup sets it up by the net: tap to jump and SPIKE (hit it at the top of your jump). Tap to serve. Rally scoring, first to 11. Points x100, +500 for a win, +25 per spike kill.", "cat": "sports", "max": 9999}]);

if (BONUS_ON) defGameMeta([{ file: "g_midi.js", key: "bmini", name: "Bonus Mini", icon: "🎁", blurb: "A one-time extra Mini. Here through Monday.", how: "A bonus 5×5 Mini, the same for everyone, here through Monday only. Tap a square to pick it; tap it again to switch between Across and Down. Check marks wrong squares red but costs 150 points. Score: 700 for solving plus up to 300 for speed.", cat: "den", puzzle: true, max: 1000 }]);
if (FEUD_ON) defGameMeta([{ file: "g_feud.js", key: "feud", name: "Feud", icon: "🦃", blurb: "Survey says! Through Sunday.", how: "Five survey questions a day. Type an answer you think is on the board and hit Enter. Get it right and it flips over with its points. Miss and it's a strike, and three strikes ends the question (or tap Pass to move on). Thursday to Saturday use real polls, so you're guessing what America said, and the source is under each question. Sunday is the Crew Edition, built from the crew's own survey answers. Each question is worth up to 200: your share of the points on its board. Got a room full of people? Flip the switch at the top to Host: two teams on one screen, you flip the answers, hit Strike, and hand the pot to the team that wins the round. To put the board on a TV, open Feud on a computer, tap TV and type the code from the host's phone. Here through Sunday only.", cat: "den", puzzle: true, max: 1000 }]);

// Register the newer games with the shared arcade lists.
Object.values(GAMEDEFS).forEach(d => { ARC[d.key] = { name: d.name, icon: d.icon, how: d.how, cat: d.cat || "arcade", puzzle: !!d.puzzle, blurb: d.blurb || "" }; ARC_BLURB[d.key] = d.blurb; if (aBest[d.key] == null) aBest[d.key] = 0; });
markFreshHubs();
renderArcSub(); renderArcade();

