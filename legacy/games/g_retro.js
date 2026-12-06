function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
(function () {
  var FW = 53.3,
    ME = "#2f6fe0",
    ME2 = "#ffd23f";
  var clamp = function clamp(v, a, b) {
      return v < a ? a : v > b ? b : v;
    },
    dist = function dist(a, b) {
      return Math.hypot(a.x - b.x, a.y - b.y);
    };
  var rnd = function rnd(a, b) {
      return a + Math.random() * (b - a);
    },
    pick = function pick(a) {
      return a[Math.floor(Math.random() * a.length)];
    };
  var gauss = function gauss() {
    return (Math.random() + Math.random() + Math.random() - 1.5) / 0.5;
  };
  var shuffle = function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var _ref = [a[j], a[i]];
      a[i] = _ref[0];
      a[j] = _ref[1];
    }
    return a;
  };
  var SLOTS = ["QB", "RB", "WR1", "WR2", "TE", "K", "OL", "DEF"];
  var LABEL = {
    QB: "QB",
    RB: "RB",
    WR1: "WR",
    WR2: "WR",
    TE: "TE",
    K: "K",
    OL: "O-LINE",
    DEF: "DEFENSE"
  };
  var NUMS = {
    QB: [1, 19],
    RB: [20, 49],
    WR1: [80, 89],
    WR2: [10, 19],
    TE: [80, 89],
    K: [2, 9]
  };
  var LAST = ["Woofman", "Fetcher", "Pawlson", "Growlski", "Waggoner", "Houndley", "Kibbles", "Snoutley", "Furguson", "Scruffton", "Howlett", "Chewski", "Muttson", "Pupperson", "Ruffin", "Biskit", "Droolan", "Barkowski", "Sniffen", "Bonesworth", "Lickman", "Fluffington", "Pawter", "Treatley", "Zoomer", "Wagstaff"];
  var CATS = [["Alley Cats", "ALLY", "#8d6e63"], ["Bobcats", "BOBS", "#e65100"], ["Tomcats", "TOMS", "#455a64"], ["Lynx", "LYNX", "#6a1b9a"], ["Pumas", "PUMA", "#c62828"], ["Ocelots", "OCEL", "#2e7d32"], ["Calicos", "CALI", "#ef6c00"], ["Tabbies", "TABS", "#795548"], ["Hairballs", "HAIR", "#00838f"], ["Whiskers", "WHSK", "#ad1457"], ["Scratchers", "SCRT", "#37474f"], ["Sphynx", "SPHX", "#9e9d24"]];
  var R = {
    go: [[0, 45]],
    post: [[0, 10], ["in", 10, 30]],
    corner: [[0, 10], ["out", 10, 22]],
    slant: [[0, 3], ["in", 14, 16]],
    out: [[0, 8], ["out", 16, 0]],
    curl: [[0, 11], ["in", 1, -2]],
    hitch: [[0, 6]],
    drag: [[0, 2], ["in", 34, 3]],
    seam: [[0, 40]],
    flat: [["out", 12, 2]],
    wheel: [["out", 6, 1], [0, 32]],
    check: [[0, 4]]
  };
  var STOP = {
    curl: 1,
    hitch: 1,
    check: 1
  };
  var ROUTES = {
    wr: ["go", "post", "corner", "slant", "out", "curl", "hitch"],
    te: ["seam", "drag", "curl", "out", "post"],
    rb: ["flat", "wheel", "check", "drag"]
  };
  var fkey = function fkey() {
    return "bdd:retro:" + (typeof me !== "undefined" && me ? me.id : "");
  };
  var newName = function newName() {
    return String.fromCharCode(65 + Math.floor(Math.random() * 26)) + ". " + pick(LAST);
  };
  var pl = function pl(slot, st) {
    var n = NUMS[slot];
    return {
      n: slot === "OL" ? "O-Line" : slot === "DEF" ? "Defense" : newName(),
      st: st,
      num: n ? Math.floor(rnd(n[0], n[1] + 1)) : 0
    };
  };
  function loadF() {
    var f = null;
    try {
      f = store.get(fkey());
    } catch (e) {}
    if (!f || f.v !== 1) f = newFranchise();
    return f;
  }
  function saveF(f) {
    try {
      store.set(fkey(), f);
    } catch (e) {}
  }
  function newFranchise() {
    var f = {
      v: 1,
      season: 0,
      fans: 50,
      cc: 4,
      hist: [],
      news: [],
      ro: {
        QB: pl("QB", 2),
        RB: pl("RB", 2),
        WR1: pl("WR1", 3),
        WR2: pl("WR2", 2),
        TE: pl("TE", 2),
        K: pl("K", 2),
        OL: pl("OL", 2),
        DEF: pl("DEF", 2)
      }
    };
    newSeason(f);
    f.news = ["Welcome, Coach. Win games to earn Bones 🦴."];
    return f;
  }
  function newSeason(f) {
    f.season++;
    f.week = 0;
    f.w = f.l = f.t = 0;
    f.pf = f.pa = 0;
    f.score = 0;
    f.done = false;
    f.endTxt = "";
    f.cur = null;
    f.po = null;
    f.news = [];
    var off = shuffle([1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 5, 5]),
      def = shuffle([1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5, 5]),
      up = Math.min(0.8, 0.25 * (f.season - 1));
    f.teams = CATS.map(function (c, i) {
      return {
        n: c[0],
        ab: c[1],
        col: c[2],
        off: clamp(off[i] + (Math.random() < up ? 1 : 0), 1, 5),
        def: clamp(def[i] + (Math.random() < up ? 1 : 0), 1, 5),
        w: 0,
        l: 0
      };
    });
    f.sched = shuffle(f.teams.map(function (_, i) {
      return i;
    }));
    f.fa = freeAgents(f);
  }
  function freeAgents(f) {
    return [0, 1].map(function () {
      var sl = pick(["QB", "RB", "WR1", "TE", "K", "WR1"]),
        st = clamp(2 + (Math.random() < 0.5 ? 1 : 0) + (Math.random() < 0.15 + 0.05 * f.season ? 1 : 0), 1, 5);
      return Object.assign(pl(sl, st), {
        slot: sl === "WR1" ? "WR" : sl,
        cost: st + 1
      });
    });
  }
  var tcost = function tcost(slot, st) {
    return slot === "OL" || slot === "DEF" ? st + 2 : st + 1;
  };
  var stars = function stars(o, k) {
    return o && o.st || k || 1;
  };
  function standings(f) {
    var rows = f.teams.map(function (t, i) {
      return {
        n: t.n,
        w: t.w,
        l: t.l,
        i: i,
        r: t.off + t.def
      };
    });
    rows.push({
      n: "Big Dawgs",
      w: f.w,
      l: f.l,
      i: -1,
      r: 99,
      us: true
    });
    return rows.sort(function (a, b) {
      return b.w - a.w || a.l - b.l || b.r - a.r;
    });
  }
  var winP = function winP(a, b) {
    return clamp(0.5 + 0.08 * (a.off + a.def - (b.off + b.def)), 0.15, 0.85);
  };
  function simWeek(f, skip) {
    var ids = shuffle(f.teams.map(function (_, i) {
      return i;
    }).filter(function (i) {
      return i !== skip;
    }));
    for (var k = 0; k + 1 < ids.length; k += 2) {
      var a = f.teams[ids[k]],
        b = f.teams[ids[k + 1]];
      if (Math.random() < winP(a, b)) {
        a.w++;
        b.l++;
      } else {
        b.w++;
        a.l++;
      }
    }
  }
  function owner(g, n) {
    if (n < 12) {
      var ft = n < 6 ? g.first : 1 - g.first;
      return n % 2 === 0 ? ft : 1 - ft;
    }
    return n % 2 === 0 ? g.first : 1 - g.first;
  }
  function gameDone(g) {
    if (g.n < 12 || g.n % 2) return false;
    if (g.me !== g.op) return true;
    return !g.po && g.n >= 16;
  }
  var qtr = function qtr(g) {
    return g.n >= 12 ? "OT" : "Q" + Math.min(4, Math.floor(g.n / 3) + 1);
  };
  var spotTxt = function spotTxt(y) {
    return y <= 50 ? "OWN " + Math.round(y) : "OPP " + Math.round(100 - y);
  };
  var ord = function ord(d) {
    return ["1ST", "2ND", "3RD", "4TH"][d - 1];
  };
  defGame({
    key: "retro",
    _t: {
      owner: owner,
      gameDone: gameDone,
      newFranchise: newFranchise,
      newSeason: newSeason,
      standings: standings,
      simWeek: simWeek,
      loadF: loadF,
      saveF: saveF
    },
    reset: function reset(G) {
      var f = loadF();
      G.s = {
        f: f,
        mode: "hub",
        btns: [],
        cam: 30,
        pops: [],
        phase: "",
        t: 0
      };
    },
    leave: function leave(G) {
      saveF(G.s.f);
    },
    oppIdx: function oppIdx(f) {
      return f.po ? f.po.opp : f.sched[f.week];
    },
    startGame: function startGame(G) {
      var s = G.s,
        f = s.f;
      if (!f.cur) f.cur = {
        o: this.oppIdx(f),
        me: 0,
        op: 0,
        n: 0,
        first: Math.random() < 0.5 ? 0 : 1,
        po: f.po ? f.po.r : 0,
        start: "kick",
        los: 25,
        down: 1,
        togo: 10,
        mid: 0
      };
      s.g = f.cur;
      s.mode = "game";
      s.cam = 30;
      saveF(f);
      if (s.g.pat) {
        s.phase = "pat";
        return;
      }
      if (s.g.mid) {
        this.setupPlay(G);
        return;
      }
      this.nextPoss(G);
    },
    nextPoss: function nextPoss(G) {
      var s = G.s,
        g = s.g;
      if (gameDone(g)) return this.finish(G);
      if (g.po && g.n >= 30) {
        if (g.me === g.op) g.me += 3;
        return this.finish(G);
      }
      if (owner(g, g.n) === 1) this.simDrive(G);else this.startDrive(G);
    },
    endPoss: function endPoss(G, start) {
      var s = G.s,
        g = s.g;
      g.n++;
      g.start = start;
      g.mid = 0;
      g.pat = 0;
      g.two = 0;
      saveF(s.f);
      this.nextPoss(G);
    },
    simDrive: function simDrive(G) {
      var s = G.s,
        g = s.g,
        t = s.f.teams[g.o],
        d = stars(s.f.ro.DEF);
      var pTD = 0.3 + 0.06 * (t.off - d) + (g.start === "short" ? 0.18 : 0),
        pFG = 0.17,
        pTO = clamp(0.1 + 0.03 * (d - t.off), 0.04, 0.25);
      var r = Math.random(),
        plays = Math.floor(rnd(4, 11));
      var txt,
        sub,
        pts = 0,
        nx = "kick";
      if (r < pTD) {
        pts = Math.random() < 0.92 ? 7 : 6;
        txt = "TOUCHDOWN";
        sub = "".concat(plays, " plays, ").concat(Math.floor(rnd(g.start === "short" ? 15 : 55, 80)), " yds").concat(pts === 6 ? " · XP MISSED" : "");
      } else if (r < pTD + pFG) {
        pts = 3;
        txt = "FIELD GOAL";
        sub = "".concat(Math.floor(rnd(28, 52)), " yd kick");
      } else if (r < pTD + pFG + pTO) {
        txt = Math.random() < 0.6 ? "INTERCEPTED!" : "FUMBLE!";
        sub = "Your defense takes it away";
        nx = "take";
      } else {
        txt = "PUNT";
        sub = "".concat(plays > 6 ? "Stalled" : "Three and out", " \xB7 your ball");
        nx = "punt";
      }
      g.op += pts;
      s.phase = "sim";
      s.simT = 2.6;
      s.sim = {
        txt: txt,
        sub: sub,
        pts: pts,
        nx: nx
      };
      G.sfx(pts ? "lose" : "win");
    },
    startDrive: function startDrive(G) {
      var s = G.s,
        g = s.g;
      g.los = g.start === "punt" ? Math.round(rnd(12, 32)) : g.start === "take" ? Math.round(rnd(30, 52)) : 25;
      g.down = 1;
      g.togo = 10;
      g.mid = 1;
      s.cam = g.los + 7;
      this.setupPlay(G);
    },
    setupPlay: function setupPlay(G) {
      var s = G.s,
        g = s.g;
      s.btns = [];
      if (g.down === 4) {
        s.phase = "fourth";
        return;
      }
      this.lineup(G);
      s.phase = "pre";
      s.pt = 0.9;
    },
    lineup: function lineup(G) {
      var s = G.s,
        g = s.g,
        ro = s.f.ro,
        ot = s.f.teams[g.o],
        L = g.los;
      var dS = 6.2 + ot.def * 0.28;
      var rec = function rec(slot, x, y, list) {
        var st = stars(ro[slot]),
          key = pick(list),
          side = x < FW / 2 ? 1 : -1,
          pts = [[x, y]];
        var px = x,
          py = y;
        R[key].forEach(function (l) {
          var dx, dy;
          if (typeof l[0] === "string") {
            dx = (l[0] === "in" ? side : -side) * l[1];
            dy = l[2];
          } else {
            dx = l[0];
            dy = l[1];
          }
          px = clamp(px + dx, 1, FW - 1);
          py += dy;
          pts.push([px, py]);
        });
        if (!STOP[key]) {
          var a = pts[pts.length - 2],
            b = pts[pts.length - 1],
            n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
          pts.push([clamp(b[0] + (b[0] - a[0]) / n * 40, 1, FW - 1), b[1] + (b[1] - a[1]) / n * 40]);
        }
        return {
          slot: slot,
          x: x,
          y: y,
          pts: pts,
          wi: 1,
          spd: (slot === "TE" ? 6.0 : 6.3) + st * 0.33,
          cp: (slot === "RB" ? 0.68 : 0.72) + st * 0.05,
          num: ro[slot].num,
          st: st
        };
      };
      s.recs = [rec("WR1", 5, L, ROUTES.wr), rec("WR2", FW - 5, L, ROUTES.wr), rec("TE", 33.5, L - 0.5, ROUTES.te), rec("RB", 23, L - 6, ROUTES.rb)];
      s.qb = {
        x: FW / 2,
        y: L - 1,
        spd: 5.2 + stars(ro.QB) * 0.25,
        num: ro.QB.num
      };
      s.ol = [18.6, 22.6, 26.6, 30.6, 34.6].map(function (x) {
        return {
          x: x,
          y: L - 0.6
        };
      });
      var D = [];
      [18.6, 23.6, 29.6, 34.6].forEach(function (x) {
        return D.push({
          k: "rush",
          x: x,
          y: L + 1,
          hx: x
        });
      });
      s.recs.forEach(function (r, i) {
        return D.push({
          k: "cov",
          t: i,
          x: r.x + (i === 3 ? 0 : 0.5),
          y: L + (i < 2 ? 6 : i === 3 ? 5 : 4),
          cush: i < 2 ? 4 : 2.5,
          q: rnd(0.86, 1.02),
          rx: rnd(0.15, 0.45),
          turn: rnd(0.3, 0.6) - ot.def * 0.04
        });
      });
      D.push({
        k: "saf",
        x: 14,
        y: L + 15,
        side: 0
      }, {
        k: "saf",
        x: FW - 14,
        y: L + 15,
        side: 1
      }, {
        k: "spy",
        x: FW / 2,
        y: L + 6
      });
      D.forEach(function (d) {
        d.spd = dS * (d.q || rnd(0.9, 1));
        d.stun = 0;
      });
      s.def = D;
      s.ball = null;
      s.car = null;
      s.aim = null;
      s.pt = 0.9;
      s.lt = 0;
      s.pocket = 2.2 + stars(ro.OL) * 0.35 + rnd(0, 0.5);
      s.rS = 5.2 + ot.def * 0.3 - stars(ro.OL) * 0.12;
      s.hold = 0;
      s.jk = 0;
      s.imm = 0;
      s.steer = null;
      s.res = null;
    },
    snapUp: function snapUp(G) {
      G.s.phase = "live";
      G.s.lt = 0;
      G.sfx("pop");
    },
    down: function down(G, x, y) {
      var s = G.s;
      if (s.mode !== "game") return;
      if (s.phase === "live" && !s.ball) s.aim = {
        ax: x,
        ay: y,
        x: x,
        y: y,
        on: false
      };
      if (s.phase === "run") s.steer = x;
      if (s.phase === "kick" && !s.kick.fly) s.kick.d = {
        x: x,
        y: y
      };
    },
    move: function move(G, x, y) {
      var s = G.s;
      if (s.aim) {
        s.aim.x = x;
        s.aim.y = y;
        if (Math.hypot(x - s.aim.ax, y - s.aim.ay) > 14 && y >= s.aim.ay - 8) s.aim.on = true;
      }
      if (s.phase === "run") s.steer = x;
    },
    up: function up(G, x, y) {
      var s = G.s;
      if (s.phase === "run") s.steer = null;
      if (s.aim) {
        var a = s.aim;
        s.aim = null;
        if (a.on && s.phase === "live" && !s.car) {
          var tg = this.target(G, a);
          if (tg) this.throwTo(G, tg);
        }
      }
      if (s.phase === "kick" && s.kick.d && !s.kick.fly) {
        var d = s.kick.d;
        s.kick.d = null;
        this.kickGo(G, x - d.x, y - d.y);
      }
    },
    swipe: function swipe(G, dx, dy) {
      var s = G.s;
      if (s.mode !== "game") return;
      if (s.phase === "live" && !s.ball && dy < 0) {
        s.aim = null;
        this.giveBall(G, s.qb, "SCRAMBLE!");
        return;
      }
      if (s.phase === "run" && s.car) {
        if (dy < 0) {
          s.car.y += 2;
          G.sfx("pop");
          return this.tackled(G, "DIVE!");
        }
        if (dx && s.jk <= 0) {
          s.jk = 1.1;
          var st = s.car.st || 2;
          if (Math.random() < 0.62 + 0.07 * st) {
            s.car.jx = dx * 2.4;
            s.imm = 0.45;
            s.def.forEach(function (d) {
              if (dist(d, s.car) < 2.8) d.stun = 0.7;
            });
            s.pops.push({
              txt: "JUKE!",
              x: s.car.x,
              y: s.car.y,
              t: 0.7
            });
            G.sfx("pop");
          } else s.pops.push({
            txt: "SLIPPED",
            x: s.car.x,
            y: s.car.y,
            t: 0.7
          });
        }
      }
    },
    tap: function tap(G, x, y) {
      var s = G.s;
      var _iterator = _createForOfIteratorHelper(s.btns),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var b = _step.value;
          if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
            if (!b.off) {
              G.sfx("pop");
              b.fn();
            }
            return;
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      if (s.mode !== "game") return;
      if (s.phase === "sim") {
        s.simT = 0;
        return;
      }
      if (s.phase === "live" && !s.ball && s.lt < 1.4) {
        var rb = s.recs[3],
          v = this.view(G);
        if (Math.hypot(v.X(rb.x) - x, v.Y(rb.y) - y) < Math.max(34, v.ppy * 3)) {
          s.hold = 0.7;
          this.giveBall(G, rb, "HANDOFF");
        }
      }
    },
    target: function target(G, a) {
      var s = G.s,
        v = this.view(G),
        vx = a.ax - a.x,
        vy = a.ay - a.y,
        len = Math.hypot(vx, vy);
      if (len < 20) return null;
      var maxD = 28 + stars(s.f.ro.QB) * 6,
        d = Math.min(len / v.ppy * 1.6, maxD);
      return {
        x: clamp(s.qb.x + vx / len * d, 0.5, FW - 0.5),
        y: s.qb.y - vy / len * d,
        d: d
      };
    },
    throwTo: function throwTo(G, tg) {
      var s = G.s,
        qs = stars(s.f.ro.QB),
        press = s.def.some(function (d) {
          return d.free && dist(d, s.qb) < 3;
        }) ? 1.6 : 0;
      var j = (6 - qs) * 0.32 + press;
      var t = {
        x: clamp(tg.x + gauss() * j, 0.3, FW - 0.3),
        y: tg.y + gauss() * j
      };
      s.ball = {
        sx: s.qb.x,
        sy: s.qb.y,
        t: t,
        T: 0.35 + tg.d / 30,
        e: 0,
        h: tg.d * 0.3
      };
      s.phase = "air";
      G.sfx("pop");
    },
    giveBall: function giveBall(G, p, txt) {
      var s = G.s;
      s.car = p;
      s.phase = "run";
      s.pops.push({
        txt: txt,
        x: p.x,
        y: p.y,
        t: 0.8
      });
      G.sfx("pop");
      s.def.forEach(function (d) {
        if (d.k !== "rush") d.rx = s.lt + rnd(0.1, 0.35);
        d.chase = true;
      });
    },
    update: function update(G, dt) {
      var _this = this;
      var s = G.s;
      s.t += dt;
      s.pops = s.pops.filter(function (p) {
        return (p.t -= dt) > 0;
      });
      if (s.mode !== "game") return;
      var g = s.g;
      if (s.phase === "sim") {
        s.simT -= dt;
        if (s.simT <= 0) this.endPoss(G, s.sim.nx);
        return;
      }
      if (s.phase === "dead") {
        s.deadT -= dt;
        if (s.deadT <= 0) {
          var f = s.after;
          s.after = null;
          f();
        }
        return;
      }
      if (s.phase === "kick") {
        this.kickUpd(G, dt);
        return;
      }
      if (s.phase === "pre") {
        s.pt -= dt;
        s.cam += (g.los + 7 - s.cam) * Math.min(1, dt * 4);
        if (s.pt <= 0) this.snapUp(G);
        return;
      }
      if (s.phase !== "live" && s.phase !== "air" && s.phase !== "run") return;
      var fx = s.car ? s.car.x : s.ball ? s.ball.t.x : FW / 2;
      s.camX = clamp((s.camX || FW / 2) + (fx - (s.camX || FW / 2)) * Math.min(1, dt * 3), 22, FW - 22);
      s.lt += dt;
      s.jk -= dt;
      s.imm -= dt;
      s.hold -= dt;
      if (s.car !== s.qb && s.qb.y > g.los - 6) s.qb.y = Math.max(g.los - 6, s.qb.y - 9 * dt);
      s.recs.forEach(function (r) {
        if (r === s.car) return;
        if (s.phase === "air") {
          var b = s.ball,
            left = b.T - b.e;
          if (left < 1.1 && dist(r, b.t) < 6) {
            _this.step(r, b.t.x, b.t.y, r.spd * 1.05, dt);
            return;
          }
        }
        if (s.phase === "run" && s.car !== s.qb) {
          r.y += 1.5 * dt;
          return;
        }
        var wp = r.pts[r.wi];
        if (!wp) return;
        if (_this.step(r, wp[0], wp[1], r.spd, dt)) {
          r.wi++;
          r.cut = s.lt;
        }
      });
      var qb = s.qb;
      s.def.forEach(function (d) {
        if (d.stun > 0) {
          d.stun -= dt;
          return;
        }
        var spd = d.spd * (s.lt < (d.rx || 0) ? 0.4 : 1);
        if (s.car && (d.chase || d.k === "rush")) {
          if (d.k === "rush" && s.hold > 0) return _this.jiggle(d, dt);
          var _c = s.car,
            lead = clamp(dist(d, _c) / 8, 0, 0.6);
          return _this.step(d, _c.x + (_c.vx || 0) * lead, _c.y + (_c.vy || 0) * lead, d.k === "rush" ? s.rS + 0.6 : spd, dt);
        }
        if (d.k === "rush") {
          if (!d.free && s.lt > s.pocket + (d.hx === 23.6 ? 0 : d.hx === 29.6 ? 0.9 : 99)) {
            d.free = true;
          }
          if (d.free) return _this.step(d, qb.x, qb.y, s.rS, dt);
          return _this.jiggle(d, dt);
        }
        if (s.phase === "air" && s.ball.T - s.ball.e < 0.9 && dist(d, s.ball.t) < (d.k === "saf" ? 8 : 5)) return _this.step(d, s.ball.t.x, s.ball.t.y, spd * 0.9, dt);
        if (d.k === "cov") {
          var r = s.recs[d.t],
            turn = r.cut != null && s.lt - r.cut < d.turn;
          d.cush = Math.max(1, d.cush - dt * 1.2);
          return _this.step(d, r.x, r.y + d.cush, spd * (turn ? 0.45 : 1), dt);
        }
        if (d.k === "saf") {
          var mine = s.recs.filter(function (r) {
            return r.x < FW / 2 === (d.side === 0);
          });
          var deep = mine.reduce(function (a, r) {
            return !a || r.y > a.y ? r : a;
          }, null);
          return _this.step(d, deep ? deep.x : d.x, Math.max(g.los + 12, (deep ? deep.y : 0) + 5), spd * 0.95, dt);
        }
        if (d.k === "spy") return _this.step(d, qb.x, g.los + 5, spd * 0.8, dt);
      });
      if (!s.car && s.phase === "live") {
        var _iterator2 = _createForOfIteratorHelper(s.def),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var d = _step2.value;
            if (d.free && dist(d, qb) < 0.9) {
              G.buzz();
              G.sfx("lose");
              return this.endPlay(G, "SACKED!", "#ff6b6b", qb.y, {});
            }
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
      }
      if (s.phase === "air") {
        var b = s.ball;
        b.e += dt;
        s.cam += (b.sy + (b.t.y - b.sy) * Math.min(1, b.e / b.T) + 4 - s.cam) * Math.min(1, dt * 3);
        if (b.e >= b.T) this.landed(G);
        return;
      }
      if (s.phase === "live") {
        s.cam += (g.los + 7 - s.cam) * Math.min(1, dt * 3);
        return;
      }
      var c = s.car,
        v = this.view(G);
      var tx = s.steer == null ? c.x : clamp(v.ix(s.steer), 0, FW);
      var vx = clamp((tx - c.x) * 3, -c.spd * 0.8, c.spd * 0.8);
      if (c.jx) {
        vx += c.jx * 6;
        c.jx *= Math.pow(0.02, dt);
        if (Math.abs(c.jx) < 0.05) c.jx = 0;
      }
      c.vx = vx;
      c.vy = c.spd * (c.jx ? 0.75 : 1);
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      s.cam += (c.y + 6 - s.cam) * Math.min(1, dt * 4);
      if (c.y >= 100) {
        G.sfx("win");
        return this.endPlay(G, "TOUCHDOWN!", "#5be35b", 100, {
          td: true
        });
      }
      if (c.x < 0 || c.x > FW) {
        G.sfx("pop");
        return this.endPlay(G, "OUT OF BOUNDS", "#fff", c.y, {});
      }
      if (s.imm <= 0) {
        var _iterator3 = _createForOfIteratorHelper(s.def),
          _step3;
        try {
          for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
            var _d = _step3.value;
            if (_d.stun <= 0 && dist(_d, c) < 0.85) return this.tackled(G);
          }
        } catch (err) {
          _iterator3.e(err);
        } finally {
          _iterator3.f();
        }
      }
    },
    step: function step(p, x, y, spd, dt) {
      var dx = x - p.x,
        dy = y - p.y,
        L = Math.hypot(dx, dy);
      if (L < 0.05) {
        p.vx = p.vy = 0;
        return true;
      }
      var m = Math.min(L, spd * dt);
      p.vx = dx / L * spd;
      p.vy = dy / L * spd;
      p.x += dx / L * m;
      p.y += dy / L * m;
      return L <= spd * dt;
    },
    jiggle: function jiggle(d, dt) {
      d.t2 = (d.t2 || Math.random() * 6) + dt * 9;
      d.x = d.hx + Math.sin(d.t2) * 0.25;
    },
    tackled: function tackled(G, txt) {
      G.sfx("lose");
      G.buzz();
      this.endPlay(G, txt || "TACKLED", "#fff", G.s.car.y, {});
    },
    landed: function landed(G) {
      var s = G.s,
        P = s.ball.t;
      var br = null,
        bd = 1e9,
        bf = null,
        dd = 1e9;
      s.recs.forEach(function (r) {
        var d = dist(r, P);
        if (d < bd) {
          bd = d;
          br = r;
        }
      });
      s.def.forEach(function (d) {
        var e = dist(d, P);
        if (e < dd) {
          dd = e;
          bf = d;
        }
      });
      var od = s.f.teams[s.g.o].def;
      s.ball = null;
      if (br && bd < 2 && bd < dd + 0.6) {
        var cp = br.cp * (bd < 0.8 ? 1 : 0.85);
        if (dd < 0.9) cp *= 0.65;else if (dd < 1.8) cp *= 0.85;
        if (Math.random() < cp) {
          br.x = P.x;
          br.y = P.y;
          return this.giveBall(G, br, "CAUGHT!");
        }
        if (dd < 1 && Math.random() < 0.18) return this.pick(G);
        G.sfx("lose");
        return this.endPlay(G, "INCOMPLETE", "#ffd23f", s.g.los, {
          sub: dd < 1.8 ? "BROKEN UP" : "DROPPED"
        });
      }
      if (dd < 1 && Math.random() < 0.22 + od * 0.03) return this.pick(G);
      G.sfx("lose");
      this.endPlay(G, "INCOMPLETE", "#ffd23f", s.g.los, {
        sub: br && bd < 3 ? "JUST OFF HIS HANDS" : "NOBODY THERE"
      });
    },
    pick: function pick(G) {
      G.buzz();
      G.sfx("lose");
      this.endPlay(G, "PICKED OFF!", "#ff6b6b", G.s.g.los, {
        turnover: true,
        sub: "INTERCEPTION"
      });
    },
    endPlay: function endPlay(G, txt, col, spot, o) {
      var _this2 = this;
      var s = G.s,
        g = s.g;
      s.phase = "dead";
      s.deadT = o.td ? 1.6 : 1.3;
      s.steer = null;
      s.aim = null;
      var fin = function fin(t2, c2, fn) {
        s.res = {
          txt: txt,
          col: col,
          sub: t2 || o.sub,
          c2: c2
        };
        s.after = fn;
      };
      if (g.two) return fin(o.td ? "+2" : "NO GOOD", null, function () {
        if (o.td) g.me += 2;
        _this2.endPoss(G, "kick");
      });
      if (o.td) return fin("+6", null, function () {
        g.me += 6;
        g.pat = 1;
        saveF(s.f);
        s.phase = "pat";
      });
      if (o.turnover) return fin(null, null, function () {
        return _this2.endPoss(G, g.los < 35 ? "short" : "kick2");
      });
      if (spot <= 0) return fin("SAFETY · CATS +2", null, function () {
        g.op += 2;
        _this2.endPoss(G, "kick2");
      });
      var n = clamp(Math.round(spot), 1, 99),
        gain = n - g.los,
        fd = n >= g.los + g.togo;
      var sub = o.sub || (gain > 0 ? "".concat(gain, " YD GAIN") : gain < 0 ? "LOSS OF ".concat(-gain) : "NO GAIN");
      if (fd) sub += " · 1ST DOWN";else if (g.down === 4) sub = "TURNOVER ON DOWNS";
      fin(sub, null, function () {
        if (fd) {
          g.los = n;
          g.down = 1;
          g.togo = Math.min(10, 100 - n);
        } else if (g.down === 4) {
          g.los = n;
          return _this2.endPoss(G, n < 40 ? "short" : "kick2");
        } else {
          g.down++;
          g.togo -= gain;
          g.los = n;
        }
        saveF(s.f);
        _this2.setupPlay(G);
      });
    },
    kickRange: function kickRange(G) {
      return 42 + stars(G.s.f.ro.K) * 5;
    },
    startKick: function startKick(G, kind) {
      var s = G.s,
        g = s.g,
        d = kind === "xp" ? 33 : 100 - g.los + 17;
      g.pat = 0;
      s.phase = "kick";
      s.kick = {
        kind: kind,
        dist: d,
        wind: Math.round(rnd(-12, 12)),
        fly: null,
        d: null
      };
    },
    kickGo: function kickGo(G, dx, dy) {
      var s = G.s,
        k = s.kick;
      if (dy > -40) return;
      var len = Math.hypot(dx, dy),
        ks = stars(s.f.ro.K),
        pow = Math.min(len / (G.H * 0.42), 1.15) * this.kickRange(G);
      var ang = Math.atan2(dx, -dy) * 0.55 + k.wind * 0.0045 + gauss() * (6 - ks) * 0.012;
      var tol = Math.atan(3.1 / k.dist) * 2.2 + ks * 0.01,
        good = pow >= k.dist && Math.abs(ang) < tol;
      k.fly = {
        e: 0,
        ang: ang,
        pow: pow,
        good: good,
        tol: tol
      };
      G.sfx("pop");
    },
    kickUpd: function kickUpd(G, dt) {
      var _this3 = this;
      var s = G.s,
        g = s.g,
        k = s.kick;
      if (!k.fly) return;
      k.fly.e += dt;
      if (k.fly.e < 1.3 || k.done) return;
      k.done = true;
      var good = k.fly.good;
      G.sfx(good ? "win" : "lose");
      if (k.kind === "xp") {
        s.phase = "dead";
        s.deadT = 1.1;
        s.res = {
          txt: good ? "IT'S GOOD!" : "NO GOOD",
          col: good ? "#5be35b" : "#ff6b6b",
          sub: good ? "+1" : "XP MISSED"
        };
        s.after = function () {
          if (good) g.me += 1;
          _this3.endPoss(G, "kick");
        };
        return;
      }
      s.phase = "dead";
      s.deadT = 1.3;
      s.res = {
        txt: good ? "IT'S GOOD!" : "NO GOOD",
        col: good ? "#5be35b" : "#ff6b6b",
        sub: good ? "".concat(k.dist, " YD FG \xB7 +3") : "".concat(k.dist, " YD FG MISSED")
      };
      s.after = function () {
        if (good) g.me += 3;
        _this3.endPoss(G, good ? "kick" : g.los < 40 ? "short" : "kick2");
      };
    },
    punt: function punt(G) {
      var _this4 = this;
      var s = G.s,
        g = s.g,
        d = Math.round(rnd(36, 50));
      s.phase = "dead";
      s.deadT = 1.2;
      s.res = {
        txt: "PUNT",
        col: "#fff",
        sub: "".concat(Math.min(d, 100 - g.los), " YDS")
      };
      s.after = function () {
        return _this4.endPoss(G, "kick2");
      };
    },
    finish: function finish(G) {
      var s = G.s;
      s.phase = "final";
      s.f.cur = s.g;
      saveF(s.f);
      G.sfx(s.g.me > s.g.op ? "win" : "lose");
    },
    applyResult: function applyResult(G) {
      var s = G.s,
        f = s.f,
        g = s.g,
        t = f.teams[g.o],
        W = g.me > g.op,
        T = g.me === g.op,
        mg = g.me - g.op;
      f.pf += g.me;
      f.pa += g.op;
      f.score += g.me + (W ? 150 : T ? 50 : 0) + (g.po && W ? 300 : 0);
      f.cc += W ? 3 : 1;
      f.fans = clamp(f.fans + (W ? 6 : T ? 0 : -6) + (mg >= 21 ? 3 : mg <= -21 ? -3 : 0), 0, 100);
      if (f.fans >= 70) f.cc += 1;
      f.news = ["".concat(W ? "Beat" : T ? "Tied" : "Lost to", " the ").concat(t.n, " ").concat(g.me, "-").concat(g.op, ".")];
      if (!g.po) {
        if (W) {
          f.w++;
          t.l++;
        } else if (T) {
          f.t++;
        } else {
          f.l++;
          t.w++;
        }
        simWeek(f, g.o);
        f.week++;
        f.fa = freeAgents(f);
        if (f.week >= 12) {
          var st = standings(f),
            seed = st.findIndex(function (r) {
              return r.us;
            });
          if (seed < 4) {
            var top = st.slice(0, 4),
              opp = top[3 - seed].i,
              other = top.filter(function (r, i) {
                return i !== seed && i !== 3 - seed;
              }).map(function (r) {
                return r.i;
              });
            f.po = {
              r: 1,
              opp: opp,
              other: other
            };
            f.news.push("PLAYOFFS! #".concat(seed + 1, " seed. Semifinal vs the ").concat(f.teams[opp].n, "."));
          } else {
            f.done = true;
            f.endTxt = "Missed the playoffs (".concat(this.rec(f), ").");
          }
        }
      } else if (!W) {
        f.done = true;
        f.endTxt = g.po === 2 ? "Lost the Big Dawg Bowl. So close." : "Out in the semifinal.";
      } else if (g.po === 1) {
        var a = f.teams[f.po.other[0]],
          b = f.teams[f.po.other[1]],
          win = Math.random() < winP(a, b) ? f.po.other[0] : f.po.other[1];
        f.po = {
          r: 2,
          opp: win
        };
        f.cc += 2;
        f.fans = clamp(f.fans + 10, 0, 100);
        f.news.push("On to the BIG DAWG BOWL vs the ".concat(f.teams[win].n, "!"));
      } else {
        f.done = true;
        f.score += 1000;
        f.cc += 5;
        f.fans = clamp(f.fans + 20, 0, 100);
        f.endTxt = "BIG DAWG BOWL CHAMPS! 🏆";
        f.champ = (f.champ || 0) + 1;
      }
      f.cur = null;
      saveF(f);
      G.postQuiet(f.score);
      s.mode = "hub";
      s.g = null;
      s.phase = "";
    },
    rec: function rec(f) {
      return "".concat(f.w, "-").concat(f.l).concat(f.t ? "-" + f.t : "");
    },
    endSeason: function endSeason(G) {
      var s = G.s,
        f = s.f,
        sc = f.score,
        title = "Season ".concat(f.season, ": ").concat(this.rec(f), ". ").concat(f.endTxt);
      f.hist.unshift({
        s: f.season,
        rec: this.rec(f),
        sc: sc,
        txt: f.endTxt
      });
      f.hist = f.hist.slice(0, 10);
      newSeason(f);
      ["QB", "RB", "WR1", "WR2", "TE", "K"].forEach(function (k) {
        var p = f.ro[k];
        if (p.st > 1 && Math.random() < 0.3) {
          p.st--;
          f.news.push("".concat(p.n, " (").concat(LABEL[k], ") lost a step this offseason."));
        }
      });
      saveF(f);
      G.over(sc, title);
    },
    train: function train(G, slot) {
      var f = G.s.f,
        p = f.ro[slot],
        c = tcost(slot, p.st);
      if (p.st >= 5 || f.cc < c) return;
      f.cc -= c;
      p.st++;
      saveF(f);
      G.s.pops.push({
        txt: "+1 ★",
        x: 0,
        y: 0,
        t: 0.8,
        ui: 1
      });
    },
    sign: function sign(G, i) {
      var f = G.s.f,
        a = f.fa[i];
      if (!a || f.cc < a.cost) return;
      var slot = a.slot === "WR" ? f.ro.WR1.st <= f.ro.WR2.st ? "WR1" : "WR2" : a.slot;
      f.cc -= a.cost;
      f.ro[slot] = {
        n: a.n,
        st: a.st,
        num: a.num
      };
      f.fa.splice(i, 1);
      f.news = ["Signed ".concat(a.n, " (").concat(LABEL[slot], ").")];
      saveF(f);
    },
    view: function view(G) {
      var s = G.s,
        ppy = G.W / 44,
        cx = s.camX || FW / 2;
      return {
        ppy: ppy,
        X: function X(x) {
          return G.W / 2 + (x - cx) * ppy;
        },
        Y: function Y(y) {
          return G.H * 0.64 - (y - s.cam) * ppy;
        },
        ix: function ix(px) {
          return cx + (px - G.W / 2) / ppy;
        }
      };
    },
    btn: function btn(G, c, x, y, w, h, label, col, fn, off, sub) {
      c.save();
      c.globalAlpha = off ? 0.4 : 1;
      c.fillStyle = "rgba(0,0,0,0.35)";
      c.fillRect(x + 3, y + 4, w, h);
      c.fillStyle = col || "#2f6fe0";
      c.fillRect(x, y, w, h);
      c.fillStyle = "rgba(255,255,255,0.18)";
      c.fillRect(x, y, w, 3);
      G.text(c, label, x + w / 2, y + h / 2 - (sub ? 6 : 0), Math.min(12, w / Math.max(6, label.length + 2)), "#fff");
      if (sub) G.text(c, sub, x + w / 2, y + h / 2 + 10, 8, "rgba(255,255,255,0.85)");
      c.restore();
      G.s.btns.push({
        x: x,
        y: y,
        w: w,
        h: h,
        fn: fn,
        off: off
      });
    },
    starRow: function starRow(c, x, y, n, sz, max) {
      max = max || 5;
      for (var i = 0; i < max; i++) {
        var cx = x + i * sz * 1.15;
        c.fillStyle = i < n ? "#ffd23f" : "rgba(255,255,255,0.22)";
        c.beginPath();
        for (var k = 0; k < 10; k++) {
          var r = k % 2 ? sz * 0.22 : sz * 0.5,
            a = -Math.PI / 2 + k * Math.PI / 5;
          c.lineTo(cx + Math.cos(a) * r, y + Math.sin(a) * r);
        }
        c.closePath();
        c.fill();
      }
    },
    bg: function bg(G, c) {
      var W = G.W,
        H = G.H;
      c.fillStyle = "#13203b";
      c.fillRect(0, 0, W, H);
      c.fillStyle = "rgba(255,255,255,0.03)";
      for (var y = 0; y < H; y += 6) c.fillRect(0, y, W, 2);
    },
    draw: function draw(G, c) {
      var s = G.s;
      s.btns = [];
      if (s.mode === "game") this.drawGame(G, c);else if (s.mode === "roster") this.drawRoster(G, c);else if (s.mode === "fa") this.drawFA(G, c);else if (s.mode === "table") this.drawTable(G, c);else this.drawHub(G, c);
    },
    drawHub: function drawHub(G, c) {
      var _this5 = this;
      var s = G.s,
        f = s.f,
        W = G.W,
        H = G.H,
        m = 16;
      this.bg(G, c);
      G.text(c, "BIG DAWGS", W / 2, 34, Math.min(24, W / 14), ME2);
      G.emoji(c, "🐶", W / 2, 66, 30);
      G.text(c, "SEASON ".concat(f.season).concat(f.done ? " · FINAL" : f.po ? " · PLAYOFFS" : " · WEEK " + (f.week + 1)), W / 2, 96, 10, "#9fb3d9");
      G.text(c, this.rec(f), W / 2, 124, 22, "#fff");
      var bw = W - m * 2;
      G.text(c, "FANS", m, 152, 9, "#9fb3d9", "left");
      c.fillStyle = "rgba(255,255,255,0.12)";
      c.fillRect(m + 46, 146, bw - 150, 12);
      c.fillStyle = f.fans >= 70 ? "#5be35b" : f.fans >= 40 ? "#ffd23f" : "#ff6b6b";
      c.fillRect(m + 46, 146, (bw - 150) * f.fans / 100, 12);
      G.emoji(c, "🦴", W - m - 84, 152, 16);
      G.text(c, "".concat(f.cc, " BONES"), W - m, 152, 9, "#fff", "right");
      var y = 176;
      if (f.done) {
        c.fillStyle = "rgba(255,255,255,0.07)";
        c.fillRect(m, y, bw, 120);
        G.text(c, "SEASON OVER", W / 2, y + 24, 14, ME2);
        this.wrap(G, c, f.endTxt, W / 2, y + 52, bw - 20, 10, "#fff");
        G.text(c, "SEASON SCORE ".concat(f.score), W / 2, y + 96, 10, "#5be35b");
        y += 136;
        this.btn(G, c, m, y, bw, 56, "FINISH SEASON", "#2e7d32", function () {
          return _this5.endSeason(G);
        }, false, "Post score · start season " + (f.season + 1));
        y += 74;
      } else {
        var t = f.teams[this.oppIdx(f)],
          lbl = f.po ? f.po.r === 2 ? "BIG DAWG BOWL" : "SEMIFINAL" : "WEEK ".concat(f.week + 1, " OF 12");
        c.fillStyle = "rgba(255,255,255,0.07)";
        c.fillRect(m, y, bw, 96);
        c.fillStyle = t.col;
        c.fillRect(m, y, 6, 96);
        G.text(c, lbl, m + 18, y + 18, 9, "#9fb3d9", "left");
        G.emoji(c, "🐈", m + 30, y + 52, 28);
        G.text(c, "vs " + t.n.toUpperCase(), m + 54, y + 46, Math.min(13, (bw - 70) / (t.n.length + 4)), "#fff", "left");
        G.text(c, "".concat(t.w, "-").concat(t.l), W - m - 10, y + 18, 9, "#9fb3d9", "right");
        G.text(c, "OFF", m + 54, y + 72, 8, "#9fb3d9", "left");
        this.starRow(c, m + 88, y + 72, t.off, 10);
        G.text(c, "DEF", m + 160, y + 72, 8, "#9fb3d9", "left");
        this.starRow(c, m + 194, y + 72, t.def, 10);
        y += 110;
        var cur = f.cur;
        this.btn(G, c, m, y, bw, 56, cur ? "RESUME ".concat(cur.me, "-").concat(cur.op) : "PLAY GAME", "#c62828", function () {
          return _this5.startGame(G);
        }, false, cur ? qtr(cur) + " · pick up where you left off" : "Kickoff!");
        y += 72;
      }
      var tw = (bw - 16) / 3;
      this.btn(G, c, m, y, tw, 50, "ROSTER", "#2f6fe0", function () {
        s.mode = "roster";
      });
      this.btn(G, c, m + tw + 8, y, tw, 50, "SIGN", "#6a1b9a", function () {
        s.mode = "fa";
      }, f.done || !f.fa.length, f.fa.length && !f.done ? f.fa.length + " free" : "");
      this.btn(G, c, m + (tw + 8) * 2, y, tw, 50, "TABLE", "#455a64", function () {
        s.mode = "table";
      });
      y += 70;
      G.text(c, "SEASON SCORE ".concat(f.score), W / 2, y, 10, "#5be35b");
      y += 24;
      (f.news || []).slice(0, 3).forEach(function (n) {
        y = _this5.wrap(G, c, n, W / 2, y, bw, 8, "#cfd8ea") + 6;
      });
      if (f.champ) G.text(c, "🏆".repeat(Math.min(f.champ, 8)), W / 2, Math.min(H - 20, y + 14), 14);
    },
    wrap: function wrap(G, c, str, x, y, w, sz, col) {
      c.font = "".concat(sz, "px 'Press Start 2P', ui-monospace, monospace");
      var words = String(str).split(" ");
      var line = "";
      words.forEach(function (wd) {
        var t = line ? line + " " + wd : wd;
        if (c.measureText(t).width > w && line) {
          G.text(c, line, x, y, sz, col);
          y += sz + 7;
          line = wd;
        } else line = t;
      });
      if (line) {
        G.text(c, line, x, y, sz, col);
        y += sz + 7;
      }
      return y;
    },
    back: function back(G, c) {
      this.btn(G, c, 12, 12, 76, 34, "BACK", "#455a64", function () {
        G.s.mode = "hub";
      });
    },
    drawRoster: function drawRoster(G, c) {
      var _this6 = this;
      var s = G.s,
        f = s.f,
        W = G.W,
        m = 12;
      this.bg(G, c);
      this.back(G, c);
      G.text(c, "ROSTER", W / 2 + 30, 29, 13, ME2);
      G.emoji(c, "🦴", W - 70, 29, 14);
      G.text(c, String(f.cc), W - m, 29, 11, "#fff", "right");
      var rh = Math.min(62, (G.H - 110) / 8);
      var y = 60;
      SLOTS.forEach(function (k) {
        var p = f.ro[k],
          cost = tcost(k, p.st),
          can = p.st < 5 && f.cc >= cost;
        c.fillStyle = "rgba(255,255,255,0.06)";
        c.fillRect(m, y, W - m * 2, rh - 6);
        G.text(c, LABEL[k], m + 8, y + 14, 8, "#9fb3d9", "left");
        G.text(c, (p.num ? "#" + p.num + " " : "") + p.n, m + 8, y + 32, Math.min(10, (W - 170) / 12), "#fff", "left");
        _this6.starRow(c, m + 10 + (W - 2 * m - 120) * 0.55, y + 14, p.st, 9);
        _this6.btn(G, c, W - m - 92, y + 6, 84, rh - 18, p.st >= 5 ? "MAX" : "TRAIN", "#2e7d32", function () {
          return _this6.train(G, k);
        }, !can, p.st >= 5 ? "" : "\uD83E\uDDB4".concat(cost));
        y += rh;
      });
      G.text(c, "QB arm/aim · WR/TE/RB speed + hands · O-LINE pocket · DEFENSE stops cats · K range", W / 2, Math.min(G.H - 16, y + 12), 6, "#9fb3d9");
    },
    drawFA: function drawFA(G, c) {
      var _this7 = this;
      var s = G.s,
        f = s.f,
        W = G.W,
        m = 14;
      this.bg(G, c);
      this.back(G, c);
      G.text(c, "FREE AGENTS", W / 2 + 30, 29, 12, ME2);
      G.emoji(c, "🦴", W - 70, 29, 14);
      G.text(c, String(f.cc), W - m, 29, 11, "#fff", "right");
      var y = 70;
      if (!f.fa.length) G.text(c, "NO ONE LEFT THIS WEEK", W / 2, y + 30, 10, "#9fb3d9");
      f.fa.forEach(function (a, i) {
        var slot = a.slot === "WR" ? f.ro.WR1.st <= f.ro.WR2.st ? "WR1" : "WR2" : a.slot,
          old = f.ro[slot];
        c.fillStyle = "rgba(255,255,255,0.07)";
        c.fillRect(m, y, W - m * 2, 140);
        G.text(c, a.slot, m + 12, y + 18, 10, "#9fb3d9", "left");
        G.text(c, a.n, m + 12, y + 42, 12, "#fff", "left");
        _this7.starRow(c, m + 18, y + 66, a.st, 14);
        G.text(c, "Replaces ".concat(old.n), m + 12, y + 92, 8, "#9fb3d9", "left");
        _this7.starRow(c, m + 16, y + 110, old.st, 9);
        _this7.btn(G, c, W - m - 110, y + 82, 100, 46, "SIGN", "#6a1b9a", function () {
          return _this7.sign(G, i);
        }, f.cc < a.cost, "\uD83E\uDDB4".concat(a.cost));
        y += 156;
      });
      G.text(c, "New faces every week.", W / 2, y + 10, 8, "#9fb3d9");
    },
    drawTable: function drawTable(G, c) {
      var s = G.s,
        f = s.f,
        W = G.W,
        m = 14;
      this.bg(G, c);
      this.back(G, c);
      G.text(c, "STANDINGS", W / 2 + 30, 29, 12, ME2);
      var rh = Math.min(30, (G.H - 120) / 13);
      var y = 68;
      standings(f).forEach(function (r, i) {
        if (r.us) {
          c.fillStyle = "rgba(47,111,224,0.35)";
          c.fillRect(m, y - rh / 2, W - m * 2, rh - 2);
        }
        if (i === 4) {
          c.fillStyle = "#ffd23f";
          c.fillRect(m, y - rh / 2 - 2, W - m * 2, 1);
        }
        G.text(c, String(i + 1), m + 14, y, 9, "#9fb3d9");
        G.text(c, r.n, m + 34, y, 9, "#fff", "left");
        G.text(c, "".concat(r.w, "-").concat(r.l).concat(r.us && f.t ? "-" + f.t : ""), W - m - 8, y, 9, "#fff", "right");
        y += rh;
      });
      G.text(c, "TOP 4 MAKE THE PLAYOFFS", W / 2, y + 8, 8, "#ffd23f");
      if (f.hist.length) {
        y += 34;
        G.text(c, "PAST SEASONS", W / 2, y, 9, "#9fb3d9");
        f.hist.slice(0, 4).forEach(function (h) {
          y += 20;
          G.text(c, "S".concat(h.s, " ").concat(h.rec, " \xB7 ").concat(h.sc), W / 2, y, 8, "#cfd8ea");
        });
      }
    },
    drawGame: function drawGame(G, c) {
      var _this8 = this;
      var s = G.s,
        g = s.g,
        f = s.f,
        W = G.W,
        H = G.H,
        v = this.view(G),
        X = v.X,
        Y = v.Y,
        ppy = v.ppy,
        t = f.teams[g.o];
      if (s.phase === "kick") return this.drawKick(G, c);
      c.fillStyle = "#1f6b2a";
      c.fillRect(0, 0, W, H);
      for (var yd = -10; yd < 110; yd += 5) {
        var y1 = Y(yd + 5),
          y0 = Y(yd);
        if (y0 < 0 || y1 > H) continue;
        c.fillStyle = Math.floor(yd / 5) % 2 ? "#2b8a36" : "#278031";
        c.fillRect(X(0), y1, FW * ppy, y0 - y1);
      }
      c.fillStyle = ME;
      c.fillRect(X(0), Y(0), FW * ppy, Y(-10) - Y(0));
      c.fillStyle = t.col;
      c.fillRect(X(0), Y(110), FW * ppy, Y(100) - Y(110));
      G.text(c, "DAWGS", W / 2, (Y(0) + Y(-10)) / 2, Math.min(22, W / 14), "rgba(255,255,255,0.8)");
      G.text(c, t.n.toUpperCase(), W / 2, (Y(100) + Y(110)) / 2, Math.min(20, W / (t.n.length + 4)), "rgba(255,255,255,0.8)");
      c.fillStyle = "rgba(255,255,255,0.75)";
      for (var _yd = 0; _yd <= 100; _yd += 5) {
        var y = Y(_yd);
        if (y < -10 || y > H + 10) continue;
        c.fillRect(X(0), y - 1, FW * ppy, _yd % 10 ? 1 : 2);
        for (var _i = 0, _arr = [18, FW - 18]; _i < _arr.length; _i++) {
          var hx = _arr[_i];
          c.fillRect(X(hx) - 3, y - 0.5, 6, 1);
        }
        if (_yd % 10 === 0 && _yd > 0 && _yd < 100) {
          var lab = String(_yd <= 50 ? _yd : 100 - _yd);
          G.text(c, lab, X(10), y, 10, "rgba(255,255,255,0.85)");
          G.text(c, lab, X(FW - 10), y, 10, "rgba(255,255,255,0.85)");
        }
      }
      c.fillStyle = "#fff";
      c.fillRect(X(0) - 2, 0, 2, H);
      c.fillRect(X(FW), 0, 2, H);
      if (s.recs && (s.phase === "pre" || s.phase === "live" || s.phase === "air" || s.phase === "run")) {
        c.fillStyle = "#4aa3ff";
        c.fillRect(X(0), Y(g.los) - 1, FW * ppy, 3);
        if (g.los + g.togo < 100) {
          c.fillStyle = "#ffd23f";
          c.fillRect(X(0), Y(g.los + g.togo) - 1, FW * ppy, 3);
        }
        var rr = clamp(ppy * 0.85, 7, 13);
        if (s.phase === "pre" || s.phase === "live" && s.lt < 0.6) {
          c.save();
          c.strokeStyle = "rgba(255,255,255,0.35)";
          c.setLineDash([4, 4]);
          c.lineWidth = 2;
          s.recs.forEach(function (r) {
            c.beginPath();
            r.pts.slice(0, Math.min(r.pts.length, 3)).forEach(function (p, i) {
              return i ? c.lineTo(X(p[0]), Y(p[1])) : c.moveTo(X(p[0]), Y(p[1]));
            });
            c.stroke();
          });
          c.restore();
        }
        s.ol.forEach(function (o) {
          return _this8.fig(G, c, X(o.x), Y(o.y), rr, ME, "🐕");
        });
        s.def.forEach(function (d) {
          _this8.fig(G, c, X(d.x), Y(d.y), rr, t.col, "🐈");
          if (d.stun > 0) G.text(c, "?", X(d.x), Y(d.y) - rr * 1.6, 9, "#ffd23f");
        });
        s.recs.forEach(function (r) {
          _this8.fig(G, c, X(r.x), Y(r.y), rr, ME, "🐶", r.num);
          if (r.slot === "RB" && s.phase === "live" && !s.ball && s.lt < 1.4) G.text(c, "H", X(r.x) + rr * 1.3, Y(r.y) - rr, 9, "#ffd23f");
        });
        if (s.car !== s.qb) {
          this.fig(G, c, X(s.qb.x), Y(s.qb.y), rr + 1, ME, null, s.qb.num);
          G.img(c, s.res && /SACK/.test(s.res.txt) ? ":dawgpain:" : ":dawgW:", X(s.qb.x), Y(s.qb.y) - 2, rr * 2.3);
        } else {
          this.fig(G, c, X(s.qb.x), Y(s.qb.y), rr + 1, ME, null, s.qb.num);
          G.img(c, ":dawgW:", X(s.qb.x), Y(s.qb.y) - 2, rr * 2.3);
        }
        if (s.car) G.emoji(c, "🏈", X(s.car.x) + rr * 0.9, Y(s.car.y) + rr * 0.3, rr * 1.1);
        if (s.ball) {
          var b = s.ball,
            k = Math.min(1, b.e / b.T),
            bx = b.sx + (b.t.x - b.sx) * k,
            by = b.sy + (b.t.y - b.sy) * k,
            h = Math.sin(k * Math.PI) * b.h;
          c.fillStyle = "rgba(0,0,0,0.3)";
          c.beginPath();
          c.ellipse(X(bx), Y(by), 5, 3, 0, 0, 7);
          c.fill();
          c.strokeStyle = "rgba(255,255,255,0.6)";
          c.lineWidth = 2;
          c.beginPath();
          c.arc(X(b.t.x), Y(b.t.y), ppy * 1.2, 0, 7);
          c.stroke();
          G.emoji(c, "🏈", X(bx), Y(by) - h * ppy * 0.45, 14 + h * 0.4);
        }
        if (s.aim && s.aim.on) {
          var tg = this.target(G, s.aim);
          if (tg) {
            c.save();
            c.strokeStyle = "#fff";
            c.setLineDash([3, 5]);
            c.lineWidth = 2;
            c.beginPath();
            var x0 = X(s.qb.x),
              _y = Y(s.qb.y),
              x1 = X(tg.x),
              _y2 = Y(tg.y),
              hh = tg.d * 0.3 * ppy * 0.45;
            for (var i = 0; i <= 16; i++) {
              var _k = i / 16;
              var px = x0 + (x1 - x0) * _k,
                py = _y + (_y2 - _y) * _k - Math.sin(_k * Math.PI) * hh;
              i ? c.lineTo(px, py) : c.moveTo(px, py);
            }
            c.stroke();
            c.setLineDash([]);
            c.strokeStyle = "#ffd23f";
            c.lineWidth = 3;
            c.beginPath();
            c.arc(x1, _y2, ppy * 1.2, 0, 7);
            c.stroke();
            c.restore();
          }
        }
        s.pops.forEach(function (p) {
          if (!p.ui) G.text(c, p.txt, X(p.x), Y(p.y) - 26 - (0.8 - p.t) * 30, 10, "#ffd23f");
        });
      }
      var tt = g.togo >= 100 - g.los ? "GOAL" : g.togo;
      G.hud(c, "DAWGS ".concat(g.me), s.recs && /pre|live|air|run|dead|fourth/.test(s.phase) && g.mid ? "".concat(ord(g.down), " & ").concat(tt) : qtr(g), "".concat(g.op, " ").concat(t.ab));
      if (g.mid && s.phase !== "sim" && s.phase !== "final") G.text(c, "".concat(qtr(g), " \xB7 BALL ON ").concat(spotTxt(g.los)), W / 2, 46, 8, "#fff");
      if (s.phase === "pre") G.banner(c, g.down === 1 && g.togo === 10 && g.los < 40 ? "READY" : "".concat(ord(g.down), " & ").concat(tt), "#fff", H * 0.28, Math.min(22, W / 16));
      if (s.phase === "live" && s.lt < 3 && g.n < 2 && g.down === 1) G.hint(c, "DRAG BACK + LET GO TO THROW", 99, H - 70), G.hint(c, "TAP H = HANDOFF · SWIPE UP = RUN", 99, H - 34);
      if (s.phase === "run" && g.n < 3) G.hint(c, "DRAG = STEER · FLICK = JUKE/DIVE", 99, H - 34);
      if (s.phase === "dead" && s.res) this.card(G, c, s.res.txt, s.res.col, s.res.sub);
      if (s.phase === "sim") this.drawSim(G, c);
      if (s.phase === "fourth") this.drawFourth(G, c);
      if (s.phase === "pat") this.drawPat(G, c);
      if (s.phase === "final") this.drawFinal(G, c);
    },
    fig: function fig(G, c, x, y, r, col, head, num) {
      c.fillStyle = "rgba(0,0,0,0.28)";
      c.fillRect(x - r * 0.8, y + r * 0.6, r * 1.6, r * 0.4);
      c.fillStyle = col;
      c.fillRect(x - r * 0.7, y - r * 0.5, r * 1.4, r * 1.2);
      c.fillStyle = "rgba(255,255,255,0.25)";
      c.fillRect(x - r * 0.7, y - r * 0.5, r * 1.4, r * 0.25);
      if (head) G.emoji(c, head, x, y - r * 0.9, r * 1.7);
      if (num != null && r > 7) G.text(c, String(num), x, y + r * 0.25, Math.max(5, r * 0.55), "#fff");
    },
    card: function card(G, c, txt, col, sub) {
      var W = G.W,
        by = G.H * 0.34;
      c.fillStyle = "rgba(0,0,0,0.55)";
      c.fillRect(0, by - 36, W, sub ? 84 : 66);
      G.banner(c, txt, col, by, txt.length > 11 ? Math.min(20, W / 16) : undefined);
      if (sub) G.text(c, sub, W / 2, by + 32, 9, "#fff");
    },
    panel: function panel(G, c, h) {
      var W = G.W,
        y = G.H / 2 - h / 2;
      c.fillStyle = "rgba(0,0,0,0.55)";
      c.fillRect(0, 0, W, G.H);
      c.fillStyle = "#13203b";
      c.fillRect(12, y, W - 24, h);
      c.fillStyle = ME2;
      c.fillRect(12, y, W - 24, 4);
      return y;
    },
    drawSim: function drawSim(G, c) {
      var s = G.s,
        t = s.f.teams[s.g.o],
        W = G.W,
        y = this.panel(G, c, 200);
      G.emoji(c, "🐈", W / 2, y + 36, 30);
      G.text(c, "".concat(t.n.toUpperCase(), " BALL"), W / 2, y + 70, 10, "#9fb3d9");
      G.banner(c, s.sim.txt, s.sim.pts ? "#ff6b6b" : "#5be35b", y + 110, s.sim.txt.length > 10 ? Math.min(18, W / 16) : 22);
      G.text(c, s.sim.sub, W / 2, y + 146, 8, "#fff");
      G.text(c, "DAWGS ".concat(s.g.me, " - ").concat(s.g.op, " ").concat(t.ab), W / 2, y + 176, 10, ME2);
    },
    drawFourth: function drawFourth(G, c) {
      var _this9 = this;
      var s = G.s,
        g = s.g,
        W = G.W,
        y = this.panel(G, c, 270),
        fg = 100 - g.los + 17,
        rng = this.kickRange(G),
        bw = W - 64;
      G.text(c, "4TH & ".concat(g.togo >= 100 - g.los ? "GOAL" : g.togo), W / 2, y + 30, 16, ME2);
      G.text(c, "BALL ON ".concat(spotTxt(g.los)), W / 2, y + 56, 9, "#9fb3d9");
      this.btn(G, c, 32, y + 76, bw, 50, "GO FOR IT", "#c62828", function () {
        _this9.lineup(G);
        s.phase = "pre";
        s.pt = 0.9;
      });
      this.btn(G, c, 32, y + 136, bw, 50, "FIELD GOAL ".concat(fg, " YD"), "#2e7d32", function () {
        return _this9.startKick(G, "fg");
      }, fg > rng + 8, fg > rng ? "Long for your kicker" : "");
      this.btn(G, c, 32, y + 196, bw, 50, "PUNT", "#455a64", function () {
        return _this9.punt(G);
      }, g.los > 70);
    },
    drawPat: function drawPat(G, c) {
      var _this0 = this;
      var s = G.s,
        W = G.W,
        y = this.panel(G, c, 200),
        bw = W - 64;
      G.text(c, "EXTRA POINT", W / 2, y + 32, 14, ME2);
      this.btn(G, c, 32, y + 60, bw, 54, "KICK IT", "#2e7d32", function () {
        return _this0.startKick(G, "xp");
      }, false, "+1");
      this.btn(G, c, 32, y + 126, bw, 54, "GO FOR 2", "#c62828", function () {
        var g = s.g;
        g.los = 97;
        g.down = 1;
        g.togo = 3;
        g.pat = 0;
        g.two = 1;
        _this0.lineup(G);
        s.phase = "pre";
        s.pt = 0.9;
      }, false, "One play from the 3");
    },
    drawFinal: function drawFinal(G, c) {
      var _this1 = this;
      var s = G.s,
        g = s.g,
        t = s.f.teams[g.o],
        W = G.W,
        y = this.panel(G, c, 260),
        W1 = g.me > g.op,
        T = g.me === g.op;
      G.text(c, "FINAL" + (g.n > 12 ? " / OT" : ""), W / 2, y + 30, 11, "#9fb3d9");
      G.banner(c, W1 ? "DAWGS WIN!" : T ? "TIE GAME" : "CATS WIN", W1 ? "#5be35b" : T ? "#ffd23f" : "#ff6b6b", y + 74, Math.min(24, W / 13));
      G.text(c, "DAWGS ".concat(g.me, "  -  ").concat(g.op, " ").concat(t.n.toUpperCase()), W / 2, y + 116, Math.min(11, W / 32), "#fff");
      G.text(c, "+".concat(g.me + (W1 ? 150 : T ? 50 : 0) + (g.po && W1 ? 300 : 0), " SEASON SCORE"), W / 2, y + 146, 9, "#5be35b");
      this.btn(G, c, 32, y + 180, W - 64, 56, "CONTINUE", "#2f6fe0", function () {
        return _this1.applyResult(G);
      });
    },
    drawKick: function drawKick(G, c) {
      var s = G.s,
        k = s.kick,
        W = G.W,
        H = G.H,
        hz = H * 0.3;
      c.fillStyle = "#7ec8f5";
      c.fillRect(0, 0, W, hz);
      c.fillStyle = "#2b8a36";
      c.fillRect(0, hz, W, H - hz);
      for (var i = 1; i < 8; i++) {
        c.fillStyle = "rgba(255,255,255,0.35)";
        var y = hz + (H - hz) * Math.pow(i / 8, 1.8);
        c.fillRect(0, y, W, 2);
      }
      var pw = Math.max(28, W * 0.9 * 3.1 / k.dist),
        px = W / 2,
        py = hz + 6,
        ph = H * 0.16;
      c.fillStyle = "#ffd23f";
      c.fillRect(px - 2, py, 4, 30);
      c.fillRect(px - pw, py, pw * 2, 4);
      c.fillRect(px - pw - 2, py - ph, 4, ph + 4);
      c.fillRect(px + pw - 2, py - ph, 4, ph + 4);
      G.hud(c, k.kind === "xp" ? "EXTRA POINT" : "".concat(k.dist, " YD FG"), "", "WIND ".concat(k.wind < 0 ? "<" : k.wind > 0 ? ">" : "").concat(Math.abs(k.wind)));
      var bx = W / 2,
        by = H * 0.82;
      if (k.fly) {
        var e = Math.min(1, k.fly.e / 1.1),
          reach = Math.min(1, k.fly.pow / k.dist),
          kx = bx + k.fly.ang / k.fly.tol * pw * e,
          ky = by - (by - (py - ph * 0.6)) * e * reach - Math.sin(e * Math.PI) * 40 * reach;
        G.emoji(c, "🏈", kx, ky, 34 - e * 20);
      } else {
        G.emoji(c, "🏈", bx, by, 34);
        this.fig(G, c, bx - 30, by + 18, 12, ME, "🐶", s.f.ro.K.num);
        G.hint(c, "SWIPE UP THROUGH THE POSTS", 99, H - 30);
        if (s.kick.d) {
          c.strokeStyle = "rgba(255,255,255,0.5)";
          c.lineWidth = 3;
          c.beginPath();
          c.moveTo(s.kick.d.x, s.kick.d.y);
          c.lineTo(s.kick.d.x, s.kick.d.y - 40);
          c.stroke();
        }
      }
    }
  });
})();