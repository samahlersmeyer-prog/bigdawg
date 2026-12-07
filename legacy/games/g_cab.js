(function () {
  var LW = 3.5,
    EDGE = 7,
    XMAX = 6.1,
    ZF = 240,
    ZH = 8,
    CAMB = 6,
    CAMY = 3.4,
    NEAR = 0.7;
  var MINE = [LW / 2, LW * 1.5],
    ONC = [-LW / 2, -LW * 1.5];
  var TOUCH = typeof window !== "undefined" && "ontouchstart" in window;
  var clamp = function clamp(v, a, b) {
      return v < a ? a : v > b ? b : v;
    },
    rnd = function rnd(a, b) {
      return a + Math.random() * (b - a);
    },
    pick = function pick(a) {
      return a[Math.floor(Math.random() * a.length)];
    };
  var hh = function hh(i) {
    var x = Math.imul(i ^ 0x9e3779b9, 2654435761);
    x ^= x >>> 15;
    x = Math.imul(x, 2246822519);
    x ^= x >>> 13;
    return (x >>> 0) / 4294967296;
  };
  var SEAT = ["#22c55e", "#3b82f6", "#ec4899", "#f97316", "#a855f7"];
  var FAM = [["Emily", "👩"], ["Max", "👦"], ["Theo", "👦"], ["Junie", "👧"], ["Louie", "👦"], ["Josie", "👱‍♀️"], ["Grandpa Tom", "👴"], ["Liz", "👩"], ["Becky", "👩"], ["Ben", "🧔"], ["Caleb", "🧑"], ["Daniel", "🧑"]];
  var CARC = ["#3b82f6", "#ef4444", "#a855f7", "#14b8a6", "#e5e7eb", "#22c55e", "#64748b", "#ec4899", "#1f2937"];
  var UPS = [{
    k: "seats",
    name: "SEATS",
    sub: "carry more riders at once",
    cost: [60, 140, 260]
  }, {
    k: "engine",
    name: "ENGINE",
    sub: "faster pickup and top speed",
    cost: [40, 90, 150, 220]
  }, {
    k: "brakes",
    name: "BRAKES",
    sub: "stop shorter when you let go",
    cost: [40, 90, 150]
  }, {
    k: "clock",
    name: "MORE TIME",
    sub: "+6 seconds every level",
    cost: [50, 110, 180]
  }, {
    k: "meter",
    name: "METER",
    sub: "+15% on every fare",
    cost: [60, 130, 210]
  }];
  var shade = function shade(hex, k) {
    var n = parseInt(hex.slice(1), 16),
      f = function f(v) {
        return clamp(Math.round(v * k), 0, 255);
      };
    return "rgb(" + f(n >> 16) + "," + f(n >> 8 & 255) + "," + f(n & 255) + ")";
  };
  var lv = function lv(s, k) {
    return s.up[k] || 0;
  };
  var seats = function seats(s) {
    return 2 + lv(s, "seats");
  };
  var pop = function pop(s, txt, col) {
    return s.pops.push({
      txt: txt,
      col: col || "#fff",
      t: 1.6
    });
  };
  function newLevel(G) {
    var s = G.s,
      n = Math.min(14, 5 + s.lvl + 1);
    s.lvl++;
    s.mode = "ready";
    s.mt = 1.6;
    s.cab = {
      x: LW / 2,
      z: 0,
      v: 0
    };
    s.tx = LW / 2;
    s.camx = s.tx;
    s.stops = [];
    s.riders = [];
    s.cars = [];
    s.svc = 0;
    s.lvCash = 0;
    s.lvFares = 0;
    s.miss = 0;
    s.hint = 0;
    var z = 110;
    for (var i = 0; i < n; i++) {
      s.stops.push({
        z: z,
        i: i,
        wait: []
      });
      z += rnd(110, 175);
    }
    s.fin = s.stops[n - 1].z + 130;
    var deck = FAM.slice().sort(function () {
      return Math.random() - 0.5;
    });
    var fi = 0;
    for (var _i = 0; _i < n - 1; _i++) {
      var r = Math.random(),
        k = r < 0.22 ? 0 : r < 0.72 || s.lvl < 2 ? 1 : 2;
      for (var j = 0; j < k; j++) {
        var dest = _i + 1 + Math.floor(Math.random() * Math.min(3, n - 1 - _i)),
          vip = s.lvl > 1 && Math.random() < 0.12;
        var f = deck[fi++ % deck.length];
        s.stops[_i].wait.push({
          dest: dest,
          vip: vip,
          nm: f[0],
          em: f[1],
          fare: Math.round((6 + (s.stops[dest].z - s.stops[_i].z) / 35) * (vip ? 2 : 1))
        });
      }
    }
    s.clock = s.len = Math.round(s.fin / 27 + n * 4 + 8 + 6 * lv(s, "clock") - s.lvl);
    for (var _z = 50; _z < ZF; _z += rnd(25, 60)) spawn(s, _z, Math.random() < 0.5);
  }
  function spawn(s, z, onc) {
    var x = pick(onc ? ONC : MINE);
    if (s.cars.some(function (t) {
      return t.x === x && Math.abs(t.z - z) < 22;
    })) return;
    s.cars.push({
      x: x,
      z: z,
      onc: onc,
      v: onc ? rnd(17, 25) : rnd(13, 21),
      top: 0,
      col: pick(CARC)
    });
    var t = s.cars[s.cars.length - 1];
    t.top = t.v;
  }
  function crash(G, s, t) {
    if (s.hitT > 0) return;
    s.hitT = 1;
    s.shake = 0.35;
    s.clock = Math.max(0, s.clock - 3);
    G.buzz();
    G.sfx("lose");
    pop(s, "CRASH! -3s", "#f87171");
    var c = s.cab;
    if (t.onc) {
      c.v *= 0.2;
      t.dead = 1;
    } else if (t.z > c.z) {
      c.v = Math.min(c.v, t.v * 0.5);
      c.z = t.z - 4.4;
    } else {
      t.v = 0;
      t.z = c.z - 4.4;
    }
  }
  function drive(G, dt) {
    var s = G.s,
      c = s.cab,
      k = s.keys;
    s.clock -= dt;
    s.hitT -= dt;
    s.hint += dt;
    if (s.clock <= 0) {
      s.clock = 0;
      G.sfx("lose");
      return G.over(s.total, s.total >= 1500 ? "Cab legend!" : s.total >= 700 ? "Big tipper!" : "Meter's off. Go again!");
    }
    if (k.l || k.r) s.tx = clamp(s.tx + ((k.r ? 1 : 0) - (k.l ? 1 : 0)) * 9 * dt, -XMAX, XMAX);
    c.x += (s.tx - c.x) * Math.min(1, dt * 9);
    var top = 34 + 4 * lv(s, "engine");
    if (k.u || s.hold) c.v = Math.min(top, c.v + (24 + 3 * lv(s, "engine")) * (1 - 0.3 * c.v / top) * dt);else c.v = Math.max(0, c.v - (k.d ? 28 : 12 + 3 * lv(s, "brakes")) * dt);
    c.z += c.v * dt;
    var st = s.stops.find(function (p) {
      return Math.abs(c.z - p.z) < ZH && c.x > LW + 0.2;
    });
    s.work = st && (s.riders.some(function (r) {
      return r.dest === st.i;
    }) || st.wait.length && s.riders.length < seats(s));
    if (s.work && c.v < 2.5) {
      s.svc += dt;
      if (s.svc > 0.3) {
        s.svc = 0;
        var r = s.riders.find(function (r) {
          return r.dest === st.i;
        });
        if (r) {
          s.riders.splice(s.riders.indexOf(r), 1);
          var pay = Math.round(r.fare * (1 + 0.15 * lv(s, "meter")));
          s.cash += pay;
          s.total += pay;
          s.lvCash += pay;
          s.lvFares++;
          pop(s, r.nm.toUpperCase() + " +$" + pay, "#4ade80");
          G.sfx("win");
        } else {
          var w = st.wait.shift();
          w.col = SEAT.find(function (cl) {
            return !s.riders.some(function (o) {
              return o.col === cl;
            });
          });
          s.riders.push(w);
          pop(s, (w.vip ? "VIP! " : "") + w.nm.toUpperCase() + " HOPPED IN", w.vip ? "#fde047" : "#fff");
          G.sfx("pop");
        }
      }
    } else s.svc = 0;
    for (var i = s.riders.length - 1; i >= 0; i--) {
      var _r = s.riders[i];
      if (c.z < s.stops[_r.dest].z + ZH) continue;
      s.riders.splice(i, 1);
      s.miss++;
      pop(s, "MISSED " + _r.nm.toUpperCase() + "'S STOP!", "#f87171");
      G.buzz();
    }
    if (c.z >= s.fin) {
      var b = Math.ceil(s.clock) * 2;
      s.bonus = b;
      s.cash += b;
      s.total += b;
      s.lvCash += b;
      s.mode = "shop";
      G.sfx("pass");
      return;
    }
    s.cars.forEach(function (t) {
      if (t.onc) t.z -= t.v * dt;else {
        var gap = 1e9,
          gv = 0;
        var see = function see(z, x, v) {
          var g = z - t.z;
          if (g > 0 && g < gap && Math.abs(x - t.x) < 1.9) {
            gap = g;
            gv = v;
          }
        };
        see(c.z, c.x, c.v);
        s.cars.forEach(function (o) {
          if (o !== t && !o.onc) see(o.z, o.x, o.v);
        });
        var want = gap < 7 ? 0 : gap < 16 ? Math.min(t.top, gv) : t.top;
        t.v += (want - t.v) * Math.min(1, dt * 3);
        t.z += t.v * dt;
      }
      if (Math.abs(t.x - c.x) < 1.85 && Math.abs(t.z - c.z) < 4.3) crash(G, s, t);
    });
    s.cars = s.cars.filter(function (t) {
      return !t.dead && t.z > c.z - (t.onc ? 12 : 60) && t.z < c.z + ZF + 80;
    });
    var mine = s.cars.filter(function (t) {
        return !t.onc;
      }).length,
      onc = s.cars.length - mine;
    if (mine < Math.min(10, 2 + s.lvl * 0.7) && Math.random() < dt * 3) spawn(s, c.z + ZF - rnd(0, 30), false);
    if (onc < Math.min(9, 2 + s.lvl * 0.6) && Math.random() < dt * 3) spawn(s, c.z + ZF + rnd(0, 40), true);
  }
  function buy(G, s, i) {
    var u = UPS[i],
      n = lv(s, u.k),
      cost = u.cost[n];
    if (cost === undefined || s.cash < cost) {
      G.buzz();
      return;
    }
    s.cash -= cost;
    s.up[u.k] = n + 1;
    G.sfx("pop");
  }
  var P = function P(s, x, y, z) {
    var k = s.F / Math.max(0.05, z - s.cz);
    return [s.W / 2 + (x - s.camx) * k, s.hy + (CAMY - y) * k, k];
  };
  function poly(c, pts, col) {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    c.fill();
  }
  function quad(c, s, x0, x1, z0, z1, col) {
    z0 = Math.max(z0, s.cz + NEAR);
    if (z1 <= z0) return;
    poly(c, [P(s, x0, 0, z0), P(s, x1, 0, z0), P(s, x1, 0, z1), P(s, x0, 0, z1)], col);
  }
  function box(c, s, x, z, w, l, y0, h, col) {
    if (z < s.cz + NEAR) {
      l -= s.cz + NEAR - z;
      z = s.cz + NEAR;
      if (l <= 0) return null;
    }
    var x0 = x - w / 2,
      x1 = x + w / 2,
      y1 = y0 + h,
      z1 = z + l;
    if (x0 > s.camx) poly(c, [P(s, x0, y0, z), P(s, x0, y1, z), P(s, x0, y1, z1), P(s, x0, y0, z1)], shade(col, 0.72));
    if (x1 < s.camx) poly(c, [P(s, x1, y0, z), P(s, x1, y1, z), P(s, x1, y1, z1), P(s, x1, y0, z1)], shade(col, 0.72));
    if (y1 < CAMY) poly(c, [P(s, x0, y1, z), P(s, x1, y1, z), P(s, x1, y1, z1), P(s, x0, y1, z1)], shade(col, 1.15));
    var a = P(s, x0, y1, z),
      b = P(s, x1, y0, z);
    c.fillStyle = col;
    c.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    return [a[0], a[1], b[0] - a[0], b[1] - a[1]];
  }
  function car(c, s, x, z, col, taxi, front) {
    quad(c, s, x - 1.1, x + 1.1, z + 0.1, z + 4.4, "rgba(0,0,0,0.22)");
    box(c, s, x - 0.72, z + 0.35, 0.36, 0.7, 0, 0.6, "#1f2937");
    box(c, s, x + 0.72, z + 0.35, 0.36, 0.7, 0, 0.6, "#1f2937");
    var b = box(c, s, x, z, 1.9, 4.3, 0.3, 0.75, col);
    var g = box(c, s, x, z + 1.15, 1.6, 2.0, 1.05, 0.62, col);
    if (g) {
      c.fillStyle = "#7dd3fc";
      c.fillRect(g[0] + g[2] * 0.08, g[1] + g[3] * 0.15, g[2] * 0.84, g[3] * 0.7);
      c.fillStyle = "rgba(255,255,255,0.35)";
      c.fillRect(g[0] + g[2] * 0.15, g[1] + g[3] * 0.2, g[2] * 0.2, g[3] * 0.5);
    }
    if (b) {
      c.fillStyle = front ? "#fef9c3" : "#dc2626";
      var lw = b[2] * 0.16,
        lh = b[3] * 0.28;
      c.fillRect(b[0] + b[2] * 0.04, b[1] + b[3] * 0.18, lw, lh);
      c.fillRect(b[0] + b[2] * 0.8, b[1] + b[3] * 0.18, lw, lh);
      if (taxi) {
        var n = 12,
          q = b[2] / n;
        for (var i = 0; i < n; i++) for (var j = 0; j < 2; j++) {
          c.fillStyle = (i + j) % 2 ? "#111" : "#fff";
          c.fillRect(b[0] + i * q, b[1] + b[3] * 0.6 + j * q * 0.8, q, q * 0.8);
        }
      }
    }
    if (taxi) {
      var t = box(c, s, x, z + 1.7, 0.85, 0.5, 1.67, 0.32, "#fff7d1");
      if (t && t[2] > 30) G_.text(c, "TAXI", t[0] + t[2] / 2, t[1] + t[3] / 2, Math.min(12, t[3] * 0.6), "#111");
    }
  }
  var G_ = null;
  function tree(c, s, x, z, i) {
    box(c, s, x, z + 0.6, 0.45, 0.45, 0, 1.8, "#8a5a2b");
    box(c, s, x, z, 2.6 + hh(i) * 1.2, 2.2, 1.6, 1.4 + hh(i + 7), hh(i + 3) < 0.5 ? "#c9e24f" : "#a6d64a");
  }
  function lamp(c, s, x, z) {
    var d = x > 0 ? -1 : 1;
    box(c, s, x, z, 0.25, 0.25, 0, 6, "#b8bbaa");
    box(c, s, x + d * 1, z, 2, 0.22, 5.8, 0.2, "#b8bbaa");
    box(c, s, x + d * 1.9, z - 0.1, 0.6, 0.45, 5.6, 0.25, "#6b7280");
  }
  defGame({
    key: "cab",
    name: "Cab Dawg",
    icon: "🚕",
    max: 99999,
    blurb: "Pick up riders, beat the clock, upgrade the cab.",
    how: "Drive the cab down the highway. Hold the screen to hit the gas and let go to slow down. Slide your finger left and right to change lanes (keyboard: up = gas, down = brake, left and right). Your family waits at stops on the right curb: come to a stop in the green box and they hop in. Then stop in the box with their color to drop them off and get paid. Blow past their stop and they bail. Slower cars share your lanes, oncoming cars use the left two, and a crash costs 3 seconds. Reach the finish before the clock runs out for a time bonus, then buy seats, engine, brakes, more time or a better meter. Score = every dollar you earn.",
    reset: function reset(G) {
      G_ = G;
      G.s = {
        lvl: 0,
        cash: 0,
        total: 0,
        up: {},
        keys: {},
        hold: 0,
        pops: [],
        shake: 0,
        hitT: 0,
        btns: []
      };
      newLevel(G);
    },
    down: function down(G, x) {
      var s = G.s;
      if (s.mode === "shop") return;
      s.hold = 1;
      s.px = x;
      s.tx0 = s.tx;
    },
    move: function move(G, x) {
      var s = G.s;
      if (s.hold) s.tx = clamp(s.tx0 + (x - s.px) / G.W * 15, -XMAX, XMAX);
    },
    up: function up(G) {
      G.s.hold = 0;
    },
    tap: function tap(G, x, y) {
      var s = G.s;
      if (s.mode !== "shop") return;
      var b = s.btns.find(function (b) {
        return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
      });
      if (!b) return;
      if (b.i < 0) newLevel(G);else buy(G, s, b.i);
    },
    onKey: function onKey(G, k, isDown) {
      var s = G.s,
        m = {
          ArrowLeft: "l",
          a: "l",
          ArrowRight: "r",
          d: "r",
          ArrowUp: "u",
          w: "u",
          ArrowDown: "d",
          s: "d"
        }[k];
      if (m) {
        s.keys[m] = isDown;
        s.kb = true;
        return;
      }
      if (!isDown || s.mode !== "shop") return;
      if (k === " " || k === "Enter") newLevel(G);else if (k >= "1" && k <= "5") buy(G, s, +k - 1);
    },
    update: function update(G, dt) {
      var s = G.s;
      G_ = G;
      s.shake = Math.max(0, s.shake - dt);
      s.pops.forEach(function (o) {
        return o.t -= dt;
      });
      s.pops = s.pops.filter(function (o) {
        return o.t > 0;
      });
      if (s.mode === "ready") {
        s.mt -= dt;
        if (s.mt <= 0) s.mode = "drive";
      } else if (s.mode === "drive") drive(G, dt);
      s.camx += (s.cab.x * 0.75 - s.camx) * Math.min(1, dt * 4);
    },
    draw: function draw(G, c) {
      var s = G.s,
        W = G.W,
        H = G.H,
        cab = s.cab,
        sh = s.shake > 0 ? (Math.random() - 0.5) * 24 * s.shake : 0;
      s.W = W;
      s.F = W * 0.95;
      s.hy = H * 0.4 + sh;
      s.cz = cab.z - CAMB;
      var sky = c.createLinearGradient(0, 0, 0, s.hy);
      sky.addColorStop(0, "#2f9be6");
      sky.addColorStop(1, "#a9dcff");
      c.fillStyle = sky;
      c.fillRect(0, 0, W, s.hy + 1);
      c.fillStyle = "rgba(255,255,255,0.9)";
      for (var i = 0; i < 6; i++) {
        var x = ((hh(i) * 1.6 * W - s.camx * 4 - cab.z * 0.02) % (W * 1.6) + W * 1.6) % (W * 1.6) - W * 0.3,
          y = s.hy * (0.2 + hh(i + 9) * 0.5),
          r = 18 + hh(i + 4) * 22;
        c.beginPath();
        c.arc(x, y, r, 0, 7);
        c.arc(x + r, y + 6, r * 0.8, 0, 7);
        c.arc(x - r, y + 8, r * 0.7, 0, 7);
        c.fill();
      }
      var vx = W / 2 - s.camx * 3;
      for (var _i2 = 0; _i2 < 14; _i2++) {
        var w = 10 + hh(_i2 + 20) * 16,
          h = 14 + hh(_i2 + 30) * 40,
          _x = vx + (_i2 - 7) * 17 + hh(_i2) * 8;
        c.fillStyle = _i2 % 3 ? "#9fb3c8" : "#8aa0b8";
        c.fillRect(_x, s.hy - h, w, h);
      }
      c.fillStyle = "#c9b48a";
      c.fillRect(vx - 3, s.hy - 80, 6, 80);
      c.beginPath();
      c.moveTo(vx - 5, s.hy - 80);
      c.lineTo(vx, s.hy - 96);
      c.lineTo(vx + 5, s.hy - 80);
      c.fill();
      c.fillStyle = "#bfe86a";
      c.fillRect(0, s.hy, W, H - s.hy);
      var far = cab.z + ZF * 4,
        nz = s.cz + NEAR;
      poly(c, [P(s, -600, 0, far), P(s, -11, 0, far), P(s, -11, 0, nz), P(s, -600, 0, nz)], "#38b6e8");
      poly(c, [P(s, -11, 0, far), P(s, -9.5, 0, far), P(s, -9.5, 0, nz), P(s, -11, 0, nz)], "#e8e2c4");
      poly(c, [P(s, -EDGE - 1.2, 0, far), P(s, EDGE + 2.6, 0, far), P(s, EDGE + 2.6, 0, nz), P(s, -EDGE - 1.2, 0, nz)], "#ddd9c8");
      poly(c, [P(s, -EDGE, 0, far), P(s, EDGE, 0, far), P(s, EDGE, 0, nz), P(s, -EDGE, 0, nz)], "#55585a");
      quad(c, s, -0.28, -0.12, nz, far, "#f5c518");
      quad(c, s, 0.12, 0.28, nz, far, "#f5c518");
      var _loop = function _loop(z) {
        [-LW, LW].forEach(function (x) {
          return quad(c, s, x - 0.09, x + 0.09, z, z + 4, "#f1f1f1");
        });
      };
      for (var z = Math.floor(s.cz / 12) * 12; z < cab.z + ZF; z += 12) {
        _loop(z);
      }
      s.stops.forEach(function (p) {
        if (p.z < s.cz - ZH || p.z > cab.z + ZF) return;
        var drop = s.riders.find(function (r) {
            return r.dest === p.i;
          }),
          load = p.wait.length && s.riders.length < seats(s);
        if (!drop && !load) return;
        quad(c, s, LW + 0.2, EDGE - 0.1, p.z - ZH, p.z + ZH, drop ? drop.col : "#22c55e");
        c.globalAlpha = 0.45;
        quad(c, s, LW + 0.5, EDGE - 0.4, p.z - ZH + 0.4, p.z + ZH - 0.4, "#fff");
        c.globalAlpha = 1;
      });
      for (var _i3 = 0; _i3 < 16; _i3++) for (var j = 0; j < 2; j++) quad(c, s, -EDGE + _i3 * 0.875, -EDGE + (_i3 + 1) * 0.875, s.fin + j * 0.9, s.fin + (j + 1) * 0.9, (_i3 + j) % 2 ? "#111" : "#fff");
      var it = [],
        z0 = Math.floor(s.cz / 18);
      var _loop2 = function _loop2(_i4) {
        var z = _i4 * 18 + hh(_i4) * 8;
        it.push({
          z: z,
          f: function f() {
            return tree(c, s, 12 + hh(_i4 + 1) * 6, z, _i4);
          }
        }, {
          z: z + 9,
          f: function f() {
            return tree(c, s, -10.3, z + 9, _i4 + 50);
          }
        });
        if (_i4 % 3 === 0) it.push({
          z: _i4 * 18,
          f: function f() {
            return lamp(c, s, EDGE + 0.6, _i4 * 18);
          }
        }, {
          z: _i4 * 18 + 9,
          f: function f() {
            return lamp(c, s, -EDGE - 0.6, _i4 * 18 + 9);
          }
        });
      };
      for (var _i4 = z0; _i4 < z0 + ZF / 18 + 1; _i4++) {
        _loop2(_i4);
      }
      it.push({
        z: s.cz + NEAR,
        f: function f() {
          return box(c, s, -EDGE - 0.7, s.cz + NEAR, 0.2, ZF, 0.55, 0.3, "#e0565b");
        }
      });
      s.stops.forEach(function (p) {
        if (p.z < s.cz - 4 || p.z > cab.z + ZF) return;
        var drop = s.riders.find(function (r) {
          return r.dest === p.i;
        });
        it.push({
          z: p.z - 2.5,
          f: function f() {
            box(c, s, 10.3, p.z - 2.5, 0.2, 0.2, 0, 2.6, "#94a3b8");
            box(c, s, 10.3, p.z + 2.3, 0.2, 0.2, 0, 2.6, "#94a3b8");
            box(c, s, 10.8, p.z - 2.6, 1.6, 5.2, 0.1, 2.6, "#bae6fd");
            box(c, s, 10, p.z - 2.7, 2.6, 5.4, 2.6, 0.22, "#2563eb");
            box(c, s, EDGE + 0.4, p.z, 0.15, 0.15, 0, 2.4, "#6b7280");
            var sg = box(c, s, EDGE + 0.4, p.z - 0.05, 0.9, 0.06, 2.1, 0.8, drop ? drop.col : "#16a34a");
            if (sg && sg[2] > 14) G.text(c, "" + (p.i + 1), sg[0] + sg[2] / 2, sg[1] + sg[3] / 2, Math.min(12, sg[3] * 0.55), "#fff");
            p.wait.forEach(function (w, j) {
              var q = P(s, 8.3 + j * 0.9, 0, p.z + j * 1.3),
                sz = 2.2 * q[2];
              if (w.vip) {
                c.fillStyle = "#fde047";
                c.beginPath();
                c.arc(q[0], q[1] - sz * 0.5, sz * 0.55, 0, 7);
                c.fill();
              }
              c.fillStyle = "#000";
              G.emoji(c, w.em, q[0], q[1] - sz * 0.5 - Math.abs(Math.sin(G.t * 4 + j)) * sz * 0.12, sz);
              if (sz > 10) {
                var fs = clamp(sz * 0.5, 10, 14),
                  ty = q[1] - sz * 1.15 - j * (fs + 3);
                G.text(c, w.nm.toUpperCase(), q[0] + 1, ty + 1, fs, "#000");
                G.text(c, w.nm.toUpperCase(), q[0], ty, fs, w.vip ? "#fde047" : "#fff");
              }
            });
            if (drop) {
              var q = P(s, 8.6, 4 + Math.sin(G.t * 4) * 0.3, p.z),
                _r2 = Math.max(9, 0.6 * q[2]);
              c.fillStyle = drop.col;
              c.beginPath();
              c.arc(q[0], q[1], _r2, 0, 7);
              c.moveTo(q[0] - _r2 * 0.7, q[1] + _r2 * 0.6);
              c.lineTo(q[0], q[1] + _r2 * 1.7);
              c.lineTo(q[0] + _r2 * 0.7, q[1] + _r2 * 0.6);
              c.fill();
              c.fillStyle = "#000";
              G.emoji(c, drop.em, q[0], q[1], _r2 * 1.2);
            }
          }
        });
      });
      it.push({
        z: s.fin,
        f: function f() {
          box(c, s, -EDGE - 0.5, s.fin, 0.5, 0.5, 0, 5.5, "#e5e7eb");
          box(c, s, EDGE + 0.5, s.fin, 0.5, 0.5, 0, 5.5, "#e5e7eb");
          var b = box(c, s, 0, s.fin, 2 * EDGE + 1.5, 0.4, 4.4, 1.2, "#111");
          if (b && b[2] > 40) G.text(c, "FINISH", b[0] + b[2] / 2, b[1] + b[3] / 2, Math.min(16, b[3] * 0.6), "#fde047");
        }
      });
      s.cars.forEach(function (t) {
        return it.push({
          z: t.z,
          f: function f() {
            return car(c, s, t.x, t.z, t.col, false, t.onc);
          }
        });
      });
      it.push({
        z: cab.z,
        f: function f() {
          return car(c, s, cab.x, cab.z, "#f6b21a", true, false);
        }
      });
      it.sort(function (a, b) {
        return b.z - a.z;
      }).forEach(function (o) {
        if (o.z < cab.z + ZF + 10) o.f();
      });
      var cl = Math.ceil(s.clock),
        low = s.clock < 10 && s.mode === "drive";
      G.hud(c, "$" + s.cash, "LEVEL " + s.lvl, Math.floor(cl / 60) + ":" + String(cl % 60).padStart(2, "0"));
      if (low && Math.floor(G.t * 4) % 2) G.text(c, Math.floor(cl / 60) + ":" + String(cl % 60).padStart(2, "0"), W - 10, 17, Math.max(10, Math.min(13, W / 30)), "#f87171", "right");
      var bx = 14,
        bw = W - 28,
        by = 46,
        mz = function mz(z) {
          return bx + bw * clamp(z / s.fin, 0, 1);
        };
      c.fillStyle = "rgba(10,10,20,0.45)";
      c.fillRect(bx, by - 3, bw, 6);
      s.stops.forEach(function (p) {
        var d = s.riders.find(function (r) {
          return r.dest === p.i;
        });
        if (!d && !p.wait.length) return;
        c.fillStyle = d ? d.col : "#22c55e";
        c.beginPath();
        c.arc(mz(p.z), by, 4, 0, 7);
        c.fill();
      });
      G.emoji(c, "🏁", bx + bw, by - 2, 14);
      c.fillStyle = "#facc15";
      c.beginPath();
      c.arc(mz(cab.z), by, 6, 0, 7);
      c.fill();
      c.strokeStyle = "#111";
      c.lineWidth = 2;
      c.stroke();
      for (var _i5 = 0; _i5 < seats(s); _i5++) {
        var _r3 = s.riders[_i5],
          _x2 = 8,
          _y = 60 + _i5 * 28,
          _w = 112;
        c.fillStyle = _r3 ? "rgba(10,10,20,0.7)" : "rgba(10,10,20,0.35)";
        c.fillRect(_x2, _y, _w, 24);
        if (!_r3) {
          G.text(c, "EMPTY", _x2 + _w / 2, _y + 12, 8, "rgba(255,255,255,0.6)");
          continue;
        }
        c.fillStyle = _r3.col;
        c.fillRect(_x2, _y, 5, 24);
        c.fillStyle = "#000";
        G.emoji(c, _r3.em, _x2 + 18, _y + 12, 15);
        G.text(c, _r3.nm.toUpperCase(), _x2 + 32, _y + 8, 7, "#fff", "left");
        G.text(c, "STOP " + (_r3.dest + 1) + " " + Math.max(0, Math.round(s.stops[_r3.dest].z - cab.z)) + "m", _x2 + 32, _y + 18, 7, _r3.col, "left");
      }
      s.pops.forEach(function (o, i) {
        c.globalAlpha = Math.min(1, o.t * 2);
        var y = H * 0.27 - (s.pops.length - 1 - i) * 22 - (1.6 - o.t) * 10;
        G.text(c, o.txt, W / 2 + 1, y + 1, 11, "#000");
        G.text(c, o.txt, W / 2, y, 11, o.col);
      });
      c.globalAlpha = 1;
      if (s.mode === "drive" && s.work && cab.v >= 2.5) {
        var m = s.kb ? "LET OFF THE GAS" : "LET GO TO STOP";
        G.text(c, m, W / 2 + 1, H * 0.9 + 1, 12, "#000");
        G.text(c, m, W / 2, H * 0.9, 12, "#fde047");
      }
      if (s.mode === "ready") {
        G.banner(c, "LEVEL " + s.lvl, "#ffd23f", H * 0.3);
        G.text(c, s.stops.length + " STOPS · " + cl + " SECONDS", W / 2, H * 0.3 + 34, 10, "#fff");
      }
      if (s.mode === "drive" && s.lvl === 1 && s.hint < 6) G.hint(c, s.kb || !TOUCH ? "UP = GAS   LEFT / RIGHT = LANES" : "HOLD = GAS   SLIDE = LANES", 6);
      if (s.mode === "shop") this.shop(G, c);
    },
    shop: function shop(G, c) {
      var s = G.s,
        W = G.W,
        H = G.H,
        pw = Math.min(W - 20, 360),
        x = (W - pw) / 2,
        rh = Math.min(52, (H - 250) / 5);
      var y = Math.max(40, (H - (170 + rh * 5)) / 2);
      c.fillStyle = "rgba(10,10,25,0.88)";
      c.fillRect(0, 34, W, H - 34);
      G.text(c, "LEVEL " + s.lvl + " DONE", W / 2, y + 12, 14, "#ffd23f");
      G.text(c, s.lvFares + " FARES   TIME BONUS $" + s.bonus, W / 2, y + 38, 9, "#fff");
      if (s.miss) G.text(c, s.miss + " MISSED", W / 2, y + 56, 8, "#f87171");
      G.text(c, "BANK $" + s.cash, W / 2, y + 78, 12, "#4ade80");
      y += 100;
      s.btns = [];
      UPS.forEach(function (u, i) {
        var n = lv(s, u.k),
          cost = u.cost[n],
          ok = cost !== undefined && s.cash >= cost,
          ry = y + i * rh;
        c.fillStyle = "rgba(255,255,255,0.08)";
        c.fillRect(x, ry, pw, rh - 6);
        G.text(c, u.name, x + 10, ry + rh * 0.3, 9, "#fff", "left");
        c.font = "12px system-ui, sans-serif";
        c.fillStyle = "rgba(255,255,255,0.65)";
        c.textAlign = "left";
        c.fillText(u.sub, x + 10, ry + rh * 0.62);
        for (var j = 0; j < u.cost.length; j++) {
          c.fillStyle = j < n ? "#facc15" : "rgba(255,255,255,0.2)";
          c.fillRect(x + pw - 78 - (u.cost.length - j) * 9, ry + rh * 0.22, 6, 6);
        }
        var bw = 68,
          bx = x + pw - bw - 6,
          by = ry + 5,
          bh = rh - 16;
        c.fillStyle = cost === undefined ? "rgba(255,255,255,0.12)" : ok ? "#22c55e" : "rgba(255,255,255,0.18)";
        c.fillRect(bx, by, bw, bh);
        G.text(c, cost === undefined ? "MAX" : "$" + cost, bx + bw / 2, by + bh / 2, 9, ok || cost === undefined ? "#fff" : "rgba(255,255,255,0.5)");
        s.btns.push({
          x: x,
          y: ry,
          w: pw,
          h: rh - 6,
          i: i
        });
      });
      var by = y + 5 * rh + 8;
      c.fillStyle = "#facc15";
      c.fillRect(x, by, pw, 46);
      G.text(c, "START LEVEL " + (s.lvl + 1), W / 2, by + 23, 12, "#111");
      s.btns.push({
        x: x,
        y: by,
        w: pw,
        h: 46,
        i: -1
      });
    },
    _t: {
      newLevel: newLevel,
      drive: drive,
      UPS: UPS,
      LW: LW,
      ZH: ZH,
      seats: seats
    }
  });
})();