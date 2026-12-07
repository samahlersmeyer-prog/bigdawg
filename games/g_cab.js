// ---------- Cab Dawg (City Cab Rush-style) ----------
// Chase cam behind the cab on a low-poly highway, like Poki's City Cab Rush. Hold to gas (let go and the cab slows),
// slide to change lanes. Your family waits at stops on the right curb: stop in the green box to load them, then stop in the
// box with their color to drop them off (pass it and they bail). Slower traffic shares your two lanes, oncoming cars
// use the left two. Reach the finish before the clock runs out for a time bonus, then shop (seats, engine, brakes,
// clock, meter). The run ends when a clock hits zero. Score = total dollars earned.
// World units are meters: x across (road center 0, your lanes on the right), z down the road.
(function () {
  const LW = 3.5, EDGE = 7, XMAX = 6.1, ZF = 240, ZH = 8, CAMB = 6, CAMY = 3.4, NEAR = 0.7;
  const MINE = [LW / 2, LW * 1.5], ONC = [-LW / 2, -LW * 1.5];
  const TOUCH = typeof window !== "undefined" && "ontouchstart" in window;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
  const hh = i => { let x = Math.imul(i ^ 0x9e3779b9, 2654435761); x ^= x >>> 15; x = Math.imul(x, 2246822519); x ^= x >>> 13; return (x >>> 0) / 4294967296; };
  const SEAT = ["#22c55e", "#3b82f6", "#ec4899", "#f97316", "#a855f7"];
  // riders are Sam's family (Sam is driving)
  const FAM = [["Emily", "👩"], ["Max", "👦"], ["Theo", "👦"], ["Junie", "👧"], ["Louie", "👦"], ["Josie", "👱‍♀️"], ["Grandpa Tom", "👴"], ["Liz", "👩"], ["Becky", "👩"], ["Ben", "🧔"], ["Caleb", "🧑"], ["Daniel", "🧑"]];
  const CARC = ["#3b82f6", "#ef4444", "#a855f7", "#14b8a6", "#e5e7eb", "#22c55e", "#64748b", "#ec4899", "#1f2937"];
  const UPS = [
    { k: "seats", name: "SEATS", sub: "carry more riders at once", cost: [60, 140, 260] },
    { k: "engine", name: "ENGINE", sub: "faster pickup and top speed", cost: [40, 90, 150, 220] },
    { k: "brakes", name: "BRAKES", sub: "stop shorter when you let go", cost: [40, 90, 150] },
    { k: "clock", name: "MORE TIME", sub: "+6 seconds every level", cost: [50, 110, 180] },
    { k: "meter", name: "METER", sub: "+15% on every fare", cost: [60, 130, 210] }
  ];
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => clamp(Math.round(v * k), 0, 255); return "rgb(" + f(n >> 16) + "," + f((n >> 8) & 255) + "," + f(n & 255) + ")"; };
  const lv = (s, k) => s.up[k] || 0;
  const seats = s => 2 + lv(s, "seats");
  const pop = (s, txt, col) => s.pops.push({ txt, col: col || "#fff", t: 1.6 });

  function newLevel(G) {
    const s = G.s, n = Math.min(14, 5 + s.lvl + 1); s.lvl++;
    s.mode = "ready"; s.mt = 1.6; s.cab = { x: LW / 2, z: 0, v: 0 }; s.tx = LW / 2; s.camx = s.tx;
    s.stops = []; s.riders = []; s.cars = []; s.svc = 0; s.lvCash = 0; s.lvFares = 0; s.miss = 0; s.hint = 0;
    let z = 110; for (let i = 0; i < n; i++) { s.stops.push({ z, i, wait: [] }); z += rnd(110, 175); }
    s.fin = s.stops[n - 1].z + 130;
    const deck = FAM.slice().sort(() => Math.random() - 0.5); let fi = 0;
    for (let i = 0; i < n - 1; i++) {
      const r = Math.random(), k = r < 0.22 ? 0 : r < 0.72 || s.lvl < 2 ? 1 : 2;
      for (let j = 0; j < k; j++) {
        const dest = i + 1 + Math.floor(Math.random() * Math.min(3, n - 1 - i)), vip = s.lvl > 1 && Math.random() < 0.12;
        const f = deck[fi++ % deck.length]; s.stops[i].wait.push({ dest, vip, nm: f[0], em: f[1], fare: Math.round((6 + (s.stops[dest].z - s.stops[i].z) / 35) * (vip ? 2 : 1)) });
      }
    }
    s.clock = s.len = Math.round(s.fin / 27 + n * 4 + 8 + 6 * lv(s, "clock") - s.lvl);
    for (let z = 50; z < ZF; z += rnd(25, 60)) spawn(s, z, Math.random() < 0.5);
  }
  function spawn(s, z, onc) {
    const x = pick(onc ? ONC : MINE);
    if (s.cars.some(t => t.x === x && Math.abs(t.z - z) < 22)) return;
    s.cars.push({ x, z, onc, v: onc ? rnd(17, 25) : rnd(13, 21), top: 0, col: pick(CARC) });
    const t = s.cars[s.cars.length - 1]; t.top = t.v;
  }
  function crash(G, s, t) {
    if (s.hitT > 0) return; s.hitT = 1; s.shake = 0.35; s.clock = Math.max(0, s.clock - 3); G.buzz(); G.sfx("lose");
    pop(s, "CRASH! -3s", "#f87171"); const c = s.cab;
    if (t.onc) { c.v *= 0.2; t.dead = 1; }
    else if (t.z > c.z) { c.v = Math.min(c.v, t.v * 0.5); c.z = t.z - 4.4; }
    else { t.v = 0; t.z = c.z - 4.4; }
  }
  function drive(G, dt) {
    const s = G.s, c = s.cab, k = s.keys;
    s.clock -= dt; s.hitT -= dt; s.hint += dt;
    if (s.clock <= 0) { s.clock = 0; G.sfx("lose"); return G.over(s.total, s.total >= 1500 ? "Cab legend!" : s.total >= 700 ? "Big tipper!" : "Meter's off. Go again!"); }
    // input: hold (or up) = gas, let go = slow down, down = hard brake; slide (or left/right) moves across the road
    if (k.l || k.r) s.tx = clamp(s.tx + ((k.r ? 1 : 0) - (k.l ? 1 : 0)) * 9 * dt, -XMAX, XMAX);
    c.x += (s.tx - c.x) * Math.min(1, dt * 9);
    const top = 34 + 4 * lv(s, "engine");
    if (k.u || s.hold) c.v = Math.min(top, c.v + (24 + 3 * lv(s, "engine")) * (1 - 0.3 * c.v / top) * dt);
    else c.v = Math.max(0, c.v - (k.d ? 28 : 12 + 3 * lv(s, "brakes")) * dt);
    c.z += c.v * dt;
    // stop boxes: sit still in one and riders hop out / in, one at a time
    const st = s.stops.find(p => Math.abs(c.z - p.z) < ZH && c.x > LW + 0.2);
    s.work = st && (s.riders.some(r => r.dest === st.i) || (st.wait.length && s.riders.length < seats(s)));
    if (s.work && c.v < 2.5) {
      s.svc += dt;
      if (s.svc > 0.3) {
        s.svc = 0; const r = s.riders.find(r => r.dest === st.i);
        if (r) {
          s.riders.splice(s.riders.indexOf(r), 1);
          const pay = Math.round(r.fare * (1 + 0.15 * lv(s, "meter")));
          s.cash += pay; s.total += pay; s.lvCash += pay; s.lvFares++; pop(s, r.nm.toUpperCase() + " +$" + pay, "#4ade80"); G.sfx("win");
        } else {
          const w = st.wait.shift(); w.col = SEAT.find(cl => !s.riders.some(o => o.col === cl)); s.riders.push(w);
          pop(s, (w.vip ? "VIP! " : "") + w.nm.toUpperCase() + " HOPPED IN", w.vip ? "#fde047" : "#fff"); G.sfx("pop");
        }
      }
    } else s.svc = 0;
    for (let i = s.riders.length - 1; i >= 0; i--) {
      const r = s.riders[i]; if (c.z < s.stops[r.dest].z + ZH) continue;
      s.riders.splice(i, 1); s.miss++; pop(s, "MISSED " + r.nm.toUpperCase() + "'S STOP!", "#f87171"); G.buzz();
    }
    if (c.z >= s.fin) {
      const b = Math.ceil(s.clock) * 2; s.bonus = b; s.cash += b; s.total += b; s.lvCash += b; s.mode = "shop"; G.sfx("pass"); return;
    }
    // traffic: your-way cars slow down behind whatever's ahead (you included), oncoming cars don't
    s.cars.forEach(t => {
      if (t.onc) t.z -= t.v * dt;
      else {
        let gap = 1e9, gv = 0;
        const see = (z, x, v) => { const g = z - t.z; if (g > 0 && g < gap && Math.abs(x - t.x) < 1.9) { gap = g; gv = v; } };
        see(c.z, c.x, c.v); s.cars.forEach(o => { if (o !== t && !o.onc) see(o.z, o.x, o.v); });
        const want = gap < 7 ? 0 : gap < 16 ? Math.min(t.top, gv) : t.top;
        t.v += (want - t.v) * Math.min(1, dt * 3); t.z += t.v * dt;
      }
      if (Math.abs(t.x - c.x) < 1.85 && Math.abs(t.z - c.z) < 4.3) crash(G, s, t);
    });
    s.cars = s.cars.filter(t => !t.dead && t.z > c.z - (t.onc ? 12 : 60) && t.z < c.z + ZF + 80);
    const mine = s.cars.filter(t => !t.onc).length, onc = s.cars.length - mine;
    if (mine < Math.min(10, 2 + s.lvl * 0.7) && Math.random() < dt * 3) spawn(s, c.z + ZF - rnd(0, 30), false);
    if (onc < Math.min(9, 2 + s.lvl * 0.6) && Math.random() < dt * 3) spawn(s, c.z + ZF + rnd(0, 40), true);
  }
  function buy(G, s, i) {
    const u = UPS[i], n = lv(s, u.k), cost = u.cost[n];
    if (cost === undefined || s.cash < cost) { G.buzz(); return; }
    s.cash -= cost; s.up[u.k] = n + 1; G.sfx("pop");
  }

  // ---- drawing: a plain perspective camera behind and above the cab ----
  const P = (s, x, y, z) => { const k = s.F / Math.max(0.05, z - s.cz); return [s.W / 2 + (x - s.camx) * k, s.hy + (CAMY - y) * k, k]; };
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); c.fill(); }
  function quad(c, s, x0, x1, z0, z1, col) { z0 = Math.max(z0, s.cz + NEAR); if (z1 <= z0) return; poly(c, [P(s, x0, 0, z0), P(s, x1, 0, z0), P(s, x1, 0, z1), P(s, x0, 0, z1)], col); }
  function box(c, s, x, z, w, l, y0, h, col) { // z = near end; returns the near face as [x, y, w, h]
    if (z < s.cz + NEAR) { l -= s.cz + NEAR - z; z = s.cz + NEAR; if (l <= 0) return null; }
    const x0 = x - w / 2, x1 = x + w / 2, y1 = y0 + h, z1 = z + l;
    if (x0 > s.camx) poly(c, [P(s, x0, y0, z), P(s, x0, y1, z), P(s, x0, y1, z1), P(s, x0, y0, z1)], shade(col, 0.72));
    if (x1 < s.camx) poly(c, [P(s, x1, y0, z), P(s, x1, y1, z), P(s, x1, y1, z1), P(s, x1, y0, z1)], shade(col, 0.72));
    if (y1 < CAMY) poly(c, [P(s, x0, y1, z), P(s, x1, y1, z), P(s, x1, y1, z1), P(s, x0, y1, z1)], shade(col, 1.15));
    const a = P(s, x0, y1, z), b = P(s, x1, y0, z); c.fillStyle = col; c.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    return [a[0], a[1], b[0] - a[0], b[1] - a[1]];
  }
  function car(c, s, x, z, col, taxi, front) {
    quad(c, s, x - 1.1, x + 1.1, z + 0.1, z + 4.4, "rgba(0,0,0,0.22)");
    box(c, s, x - 0.72, z + 0.35, 0.36, 0.7, 0, 0.6, "#1f2937"); box(c, s, x + 0.72, z + 0.35, 0.36, 0.7, 0, 0.6, "#1f2937");
    const b = box(c, s, x, z, 1.9, 4.3, 0.3, 0.75, col);
    const g = box(c, s, x, z + 1.15, 1.6, 2.0, 1.05, 0.62, col);
    if (g) { c.fillStyle = "#7dd3fc"; c.fillRect(g[0] + g[2] * 0.08, g[1] + g[3] * 0.15, g[2] * 0.84, g[3] * 0.7); c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(g[0] + g[2] * 0.15, g[1] + g[3] * 0.2, g[2] * 0.2, g[3] * 0.5); }
    if (b) {
      c.fillStyle = front ? "#fef9c3" : "#dc2626"; const lw = b[2] * 0.16, lh = b[3] * 0.28;
      c.fillRect(b[0] + b[2] * 0.04, b[1] + b[3] * 0.18, lw, lh); c.fillRect(b[0] + b[2] * 0.8, b[1] + b[3] * 0.18, lw, lh);
      if (taxi) { const n = 12, q = b[2] / n; for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? "#111" : "#fff"; c.fillRect(b[0] + i * q, b[1] + b[3] * 0.6 + j * q * 0.8, q, q * 0.8); } }
    }
    if (taxi) { const t = box(c, s, x, z + 1.7, 0.85, 0.5, 1.67, 0.32, "#fff7d1"); if (t && t[2] > 30) G_.text(c, "TAXI", t[0] + t[2] / 2, t[1] + t[3] / 2, Math.min(12, t[3] * 0.6), "#111"); }
  }
  let G_ = null; // the engine, for car() text
  function tree(c, s, x, z, i) {
    box(c, s, x, z + 0.6, 0.45, 0.45, 0, 1.8, "#8a5a2b");
    box(c, s, x, z, 2.6 + hh(i) * 1.2, 2.2, 1.6, 1.4 + hh(i + 7), hh(i + 3) < 0.5 ? "#c9e24f" : "#a6d64a");
  }
  function lamp(c, s, x, z) { const d = x > 0 ? -1 : 1; box(c, s, x, z, 0.25, 0.25, 0, 6, "#b8bbaa"); box(c, s, x + d * 1, z, 2, 0.22, 5.8, 0.2, "#b8bbaa"); box(c, s, x + d * 1.9, z - 0.1, 0.6, 0.45, 5.6, 0.25, "#6b7280"); }

  defGame({
    key: "cab", name: "Cab Dawg", icon: "🚕", max: 99999,
    blurb: "Pick up riders, beat the clock, upgrade the cab.",
    how: "Drive the cab down the highway. Hold the screen to hit the gas and let go to slow down. Slide your finger left and right to change lanes (keyboard: up = gas, down = brake, left and right). Your family waits at stops on the right curb: come to a stop in the green box and they hop in. Then stop in the box with their color to drop them off and get paid. Blow past their stop and they bail. Slower cars share your lanes, oncoming cars use the left two, and a crash costs 3 seconds. Reach the finish before the clock runs out for a time bonus, then buy seats, engine, brakes, more time or a better meter. Score = every dollar you earn.",
    reset(G) {
      G_ = G;
      G.s = { lvl: 0, cash: 0, total: 0, up: {}, keys: {}, hold: 0, pops: [], shake: 0, hitT: 0, btns: [] };
      newLevel(G);
    },
    down(G, x) { const s = G.s; if (s.mode === "shop") return; s.hold = 1; s.px = x; s.tx0 = s.tx; },
    move(G, x) { const s = G.s; if (s.hold) s.tx = clamp(s.tx0 + (x - s.px) / G.W * 15, -XMAX, XMAX); },
    up(G) { G.s.hold = 0; },
    tap(G, x, y) { const s = G.s; if (s.mode !== "shop") return; const b = s.btns.find(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h); if (!b) return; if (b.i < 0) newLevel(G); else buy(G, s, b.i); },
    onKey(G, k, isDown) {
      const s = G.s, m = { ArrowLeft: "l", a: "l", ArrowRight: "r", d: "r", ArrowUp: "u", w: "u", ArrowDown: "d", s: "d" }[k];
      if (m) { s.keys[m] = isDown; s.kb = true; return; }
      if (!isDown || s.mode !== "shop") return;
      if (k === " " || k === "Enter") newLevel(G); else if (k >= "1" && k <= "5") buy(G, s, +k - 1);
    },
    update(G, dt) {
      const s = G.s; G_ = G;
      s.shake = Math.max(0, s.shake - dt); s.pops.forEach(o => o.t -= dt); s.pops = s.pops.filter(o => o.t > 0);
      if (s.mode === "ready") { s.mt -= dt; if (s.mt <= 0) s.mode = "drive"; }
      else if (s.mode === "drive") drive(G, dt);
      s.camx += (s.cab.x * 0.75 - s.camx) * Math.min(1, dt * 4);
    },
    draw(G, c) {
      const s = G.s, W = G.W, H = G.H, cab = s.cab, sh = s.shake > 0 ? (Math.random() - 0.5) * 24 * s.shake : 0;
      s.W = W; s.F = W * 0.95; s.hy = H * 0.4 + sh; s.cz = cab.z - CAMB;
      // sky, clouds, skyline
      const sky = c.createLinearGradient(0, 0, 0, s.hy); sky.addColorStop(0, "#2f9be6"); sky.addColorStop(1, "#a9dcff"); c.fillStyle = sky; c.fillRect(0, 0, W, s.hy + 1);
      c.fillStyle = "rgba(255,255,255,0.9)";
      for (let i = 0; i < 6; i++) { const x = ((hh(i) * 1.6 * W - s.camx * 4 - cab.z * 0.02) % (W * 1.6) + W * 1.6) % (W * 1.6) - W * 0.3, y = s.hy * (0.2 + hh(i + 9) * 0.5), r = 18 + hh(i + 4) * 22; c.beginPath(); c.arc(x, y, r, 0, 7); c.arc(x + r, y + 6, r * 0.8, 0, 7); c.arc(x - r, y + 8, r * 0.7, 0, 7); c.fill(); }
      const vx = W / 2 - s.camx * 3;
      for (let i = 0; i < 14; i++) { const w = 10 + hh(i + 20) * 16, h = 14 + hh(i + 30) * 40, x = vx + (i - 7) * 17 + hh(i) * 8; c.fillStyle = i % 3 ? "#9fb3c8" : "#8aa0b8"; c.fillRect(x, s.hy - h, w, h); }
      c.fillStyle = "#c9b48a"; c.fillRect(vx - 3, s.hy - 80, 6, 80); c.beginPath(); c.moveTo(vx - 5, s.hy - 80); c.lineTo(vx, s.hy - 96); c.lineTo(vx + 5, s.hy - 80); c.fill();
      // ground: water past the left rail, grass on the right, the road in the middle
      c.fillStyle = "#bfe86a"; c.fillRect(0, s.hy, W, H - s.hy);
      const far = cab.z + ZF * 4, nz = s.cz + NEAR;
      poly(c, [P(s, -600, 0, far), P(s, -11, 0, far), P(s, -11, 0, nz), P(s, -600, 0, nz)], "#38b6e8");
      poly(c, [P(s, -11, 0, far), P(s, -9.5, 0, far), P(s, -9.5, 0, nz), P(s, -11, 0, nz)], "#e8e2c4");
      poly(c, [P(s, -EDGE - 1.2, 0, far), P(s, EDGE + 2.6, 0, far), P(s, EDGE + 2.6, 0, nz), P(s, -EDGE - 1.2, 0, nz)], "#ddd9c8");
      poly(c, [P(s, -EDGE, 0, far), P(s, EDGE, 0, far), P(s, EDGE, 0, nz), P(s, -EDGE, 0, nz)], "#55585a");
      quad(c, s, -0.28, -0.12, nz, far, "#f5c518"); quad(c, s, 0.12, 0.28, nz, far, "#f5c518");
      for (let z = Math.floor(s.cz / 12) * 12; z < cab.z + ZF; z += 12) [-LW, LW].forEach(x => quad(c, s, x - 0.09, x + 0.09, z, z + 4, "#f1f1f1"));
      // stop boxes and the finish line
      s.stops.forEach(p => {
        if (p.z < s.cz - ZH || p.z > cab.z + ZF) return;
        const drop = s.riders.find(r => r.dest === p.i), load = p.wait.length && s.riders.length < seats(s);
        if (!drop && !load) return;
        quad(c, s, LW + 0.2, EDGE - 0.1, p.z - ZH, p.z + ZH, drop ? drop.col : "#22c55e"); c.globalAlpha = 0.45;
        quad(c, s, LW + 0.5, EDGE - 0.4, p.z - ZH + 0.4, p.z + ZH - 0.4, "#fff"); c.globalAlpha = 1;
      });
      for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) quad(c, s, -EDGE + i * 0.875, -EDGE + (i + 1) * 0.875, s.fin + j * 0.9, s.fin + (j + 1) * 0.9, (i + j) % 2 ? "#111" : "#fff");
      // everything that stands up, far to near
      const it = [], z0 = Math.floor(s.cz / 18);
      for (let i = z0; i < z0 + ZF / 18 + 1; i++) {
        const z = i * 18 + hh(i) * 8; it.push({ z, f: () => tree(c, s, 12 + hh(i + 1) * 6, z, i) }, { z: z + 9, f: () => tree(c, s, -10.3, z + 9, i + 50) });
        if (i % 3 === 0) it.push({ z: i * 18, f: () => lamp(c, s, EDGE + 0.6, i * 18) }, { z: i * 18 + 9, f: () => lamp(c, s, -EDGE - 0.6, i * 18 + 9) });
      }
      it.push({ z: s.cz + NEAR, f: () => box(c, s, -EDGE - 0.7, s.cz + NEAR, 0.2, ZF, 0.55, 0.3, "#e0565b") });
      s.stops.forEach(p => {
        if (p.z < s.cz - 4 || p.z > cab.z + ZF) return;
        const drop = s.riders.find(r => r.dest === p.i);
        it.push({ z: p.z - 2.5, f: () => {
          box(c, s, 10.3, p.z - 2.5, 0.2, 0.2, 0, 2.6, "#94a3b8"); box(c, s, 10.3, p.z + 2.3, 0.2, 0.2, 0, 2.6, "#94a3b8");
          box(c, s, 10.8, p.z - 2.6, 1.6, 5.2, 0.1, 2.6, "#bae6fd"); box(c, s, 10, p.z - 2.7, 2.6, 5.4, 2.6, 0.22, "#2563eb");
          box(c, s, EDGE + 0.4, p.z, 0.15, 0.15, 0, 2.4, "#6b7280"); const sg = box(c, s, EDGE + 0.4, p.z - 0.05, 0.9, 0.06, 2.1, 0.8, drop ? drop.col : "#16a34a");
          if (sg && sg[2] > 14) G.text(c, "" + (p.i + 1), sg[0] + sg[2] / 2, sg[1] + sg[3] / 2, Math.min(12, sg[3] * 0.55), "#fff");
          p.wait.forEach((w, j) => { const q = P(s, 8.3 + j * 0.9, 0, p.z + j * 1.3), sz = 2.2 * q[2]; if (w.vip) { c.fillStyle = "#fde047"; c.beginPath(); c.arc(q[0], q[1] - sz * 0.5, sz * 0.55, 0, 7); c.fill(); } c.fillStyle = "#000"; G.emoji(c, w.em, q[0], q[1] - sz * 0.5 - Math.abs(Math.sin(G.t * 4 + j)) * sz * 0.12, sz); if (sz > 10) { const fs = clamp(sz * 0.5, 10, 14), ty = q[1] - sz * 1.15 - j * (fs + 3); G.text(c, w.nm.toUpperCase(), q[0] + 1, ty + 1, fs, "#000"); G.text(c, w.nm.toUpperCase(), q[0], ty, fs, w.vip ? "#fde047" : "#fff"); } });
          if (drop) { const q = P(s, 8.6, 4 + Math.sin(G.t * 4) * 0.3, p.z), r = Math.max(9, 0.6 * q[2]); c.fillStyle = drop.col; c.beginPath(); c.arc(q[0], q[1], r, 0, 7); c.moveTo(q[0] - r * 0.7, q[1] + r * 0.6); c.lineTo(q[0], q[1] + r * 1.7); c.lineTo(q[0] + r * 0.7, q[1] + r * 0.6); c.fill(); c.fillStyle = "#000"; G.emoji(c, drop.em, q[0], q[1], r * 1.2); }
        } });
      });
      it.push({ z: s.fin, f: () => { box(c, s, -EDGE - 0.5, s.fin, 0.5, 0.5, 0, 5.5, "#e5e7eb"); box(c, s, EDGE + 0.5, s.fin, 0.5, 0.5, 0, 5.5, "#e5e7eb"); const b = box(c, s, 0, s.fin, 2 * EDGE + 1.5, 0.4, 4.4, 1.2, "#111"); if (b && b[2] > 40) G.text(c, "FINISH", b[0] + b[2] / 2, b[1] + b[3] / 2, Math.min(16, b[3] * 0.6), "#fde047"); } });
      s.cars.forEach(t => it.push({ z: t.z, f: () => car(c, s, t.x, t.z, t.col, false, t.onc) }));
      it.push({ z: cab.z, f: () => car(c, s, cab.x, cab.z, "#f6b21a", true, false) });
      it.sort((a, b) => b.z - a.z).forEach(o => { if (o.z < cab.z + ZF + 10) o.f(); });
      // HUD: top bar, route strip, seats
      const cl = Math.ceil(s.clock), low = s.clock < 10 && s.mode === "drive";
      G.hud(c, "$" + s.cash, "LEVEL " + s.lvl, Math.floor(cl / 60) + ":" + String(cl % 60).padStart(2, "0"));
      if (low && Math.floor(G.t * 4) % 2) G.text(c, Math.floor(cl / 60) + ":" + String(cl % 60).padStart(2, "0"), W - 10, 17, Math.max(10, Math.min(13, W / 30)), "#f87171", "right");
      const bx = 14, bw = W - 28, by = 46, mz = z => bx + bw * clamp(z / s.fin, 0, 1);
      c.fillStyle = "rgba(10,10,20,0.45)"; c.fillRect(bx, by - 3, bw, 6);
      s.stops.forEach(p => { const d = s.riders.find(r => r.dest === p.i); if (!d && !p.wait.length) return; c.fillStyle = d ? d.col : "#22c55e"; c.beginPath(); c.arc(mz(p.z), by, 4, 0, 7); c.fill(); });
      G.emoji(c, "🏁", bx + bw, by - 2, 14); c.fillStyle = "#facc15"; c.beginPath(); c.arc(mz(cab.z), by, 6, 0, 7); c.fill(); c.strokeStyle = "#111"; c.lineWidth = 2; c.stroke();
      for (let i = 0; i < seats(s); i++) {
        const r = s.riders[i], x = 8, y = 60 + i * 28, w = 112;
        c.fillStyle = r ? "rgba(10,10,20,0.7)" : "rgba(10,10,20,0.35)"; c.fillRect(x, y, w, 24);
        if (!r) { G.text(c, "EMPTY", x + w / 2, y + 12, 8, "rgba(255,255,255,0.6)"); continue; }
        c.fillStyle = r.col; c.fillRect(x, y, 5, 24); c.fillStyle = "#000"; G.emoji(c, r.em, x + 18, y + 12, 15);
        G.text(c, r.nm.toUpperCase(), x + 32, y + 8, 7, "#fff", "left");
        G.text(c, "STOP " + (r.dest + 1) + " " + Math.max(0, Math.round(s.stops[r.dest].z - cab.z)) + "m", x + 32, y + 18, 7, r.col, "left");
      }
      s.pops.forEach((o, i) => { c.globalAlpha = Math.min(1, o.t * 2); const y = H * 0.27 - (s.pops.length - 1 - i) * 22 - (1.6 - o.t) * 10; G.text(c, o.txt, W / 2 + 1, y + 1, 11, "#000"); G.text(c, o.txt, W / 2, y, 11, o.col); }); c.globalAlpha = 1;
      if (s.mode === "drive" && s.work && cab.v >= 2.5) { const m = s.kb ? "LET OFF THE GAS" : "LET GO TO STOP"; G.text(c, m, W / 2 + 1, H * 0.9 + 1, 12, "#000"); G.text(c, m, W / 2, H * 0.9, 12, "#fde047"); }
      if (s.mode === "ready") { G.banner(c, "LEVEL " + s.lvl, "#ffd23f", H * 0.3); G.text(c, s.stops.length + " STOPS · " + cl + " SECONDS", W / 2, H * 0.3 + 34, 10, "#fff"); }
      if (s.mode === "drive" && s.lvl === 1 && s.hint < 6) G.hint(c, s.kb || !TOUCH ? "UP = GAS   LEFT / RIGHT = LANES" : "HOLD = GAS   SLIDE = LANES", 6);
      if (s.mode === "shop") this.shop(G, c);
    },
    shop(G, c) {
      const s = G.s, W = G.W, H = G.H, pw = Math.min(W - 20, 360), x = (W - pw) / 2, rh = Math.min(52, (H - 250) / 5); let y = Math.max(40, (H - (170 + rh * 5)) / 2);
      c.fillStyle = "rgba(10,10,25,0.88)"; c.fillRect(0, 34, W, H - 34);
      G.text(c, "LEVEL " + s.lvl + " DONE", W / 2, y + 12, 14, "#ffd23f");
      G.text(c, s.lvFares + " FARES   TIME BONUS $" + s.bonus, W / 2, y + 38, 9, "#fff");
      if (s.miss) G.text(c, s.miss + " MISSED", W / 2, y + 56, 8, "#f87171");
      G.text(c, "BANK $" + s.cash, W / 2, y + 78, 12, "#4ade80"); y += 100; s.btns = [];
      UPS.forEach((u, i) => {
        const n = lv(s, u.k), cost = u.cost[n], ok = cost !== undefined && s.cash >= cost, ry = y + i * rh;
        c.fillStyle = "rgba(255,255,255,0.08)"; c.fillRect(x, ry, pw, rh - 6);
        G.text(c, u.name, x + 10, ry + rh * 0.3, 9, "#fff", "left");
        c.font = "12px system-ui, sans-serif"; c.fillStyle = "rgba(255,255,255,0.65)"; c.textAlign = "left"; c.fillText(u.sub, x + 10, ry + rh * 0.62);
        for (let j = 0; j < u.cost.length; j++) { c.fillStyle = j < n ? "#facc15" : "rgba(255,255,255,0.2)"; c.fillRect(x + pw - 78 - (u.cost.length - j) * 9, ry + rh * 0.22, 6, 6); }
        const bw = 68, bx = x + pw - bw - 6, by = ry + 5, bh = rh - 16;
        c.fillStyle = cost === undefined ? "rgba(255,255,255,0.12)" : ok ? "#22c55e" : "rgba(255,255,255,0.18)"; c.fillRect(bx, by, bw, bh);
        G.text(c, cost === undefined ? "MAX" : "$" + cost, bx + bw / 2, by + bh / 2, 9, ok || cost === undefined ? "#fff" : "rgba(255,255,255,0.5)");
        s.btns.push({ x, y: ry, w: pw, h: rh - 6, i });
      });
      const by = y + 5 * rh + 8; c.fillStyle = "#facc15"; c.fillRect(x, by, pw, 46); G.text(c, "START LEVEL " + (s.lvl + 1), W / 2, by + 23, 12, "#111");
      s.btns.push({ x, y: by, w: pw, h: 46, i: -1 });
    },
    _t: { newLevel, drive, UPS, LW, ZH, seats }
  });
})();
