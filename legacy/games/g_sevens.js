function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
(function () {
  var NAMES = ["YOU", "REX", "BISCUIT", "DUKE"],
    FACES = [null, "🐕", ":dawgpog:", "🐶"];
  var HANDS = 3,
    COLS = [0, 1, 3, 2];
  var who = function who(p) {
    return p === 0 ? "You" : NAMES[p];
  };
  var HOW = "You vs Rex, Biscuit and Duke. The 7♠ starts. Build each suit up from its 7 to the K and down to the A. Spades are boss: the 8♥ needs the 7♥ and the 8♠ down. If a card fits you must play one. The 🃏 joker is wild: play it as any card that fits (you must if it's your only move), and the real card it covers is dead and worth 50 if you're stuck with it (marked DEAD 50 in your hand). Stuck? The player on your left gives you a card; when Duke is stuck, you give him one. First one out wins the hand. Cards left count against you: 2-7 = 5, 8-10 and faces = 10, A = 20, joker = 50. Three hands, low total wins. Score: 900 minus 2 per point, +100 for winning.";
  var isDead = function isDead(s, k) {
    return !!s.jk && !k.j && s.jk.s === k.s && s.jk.r === k.r;
  };
  var PTS = function PTS(k, s) {
    return k.j || isDead(s, k) ? 50 : k.r === 1 ? 20 : k.r >= 8 ? 10 : 5;
  };
  var rr = function rr(c, x, y, w, h, r) {
    c.beginPath();
    if (c.roundRect) c.roundRect(x, y, w, h, r);else c.rect(x, y, w, h);
  };
  defGame({
    key: "sevens",
    name: "7 Up 7 Down",
    icon: "7️⃣",
    max: 1000,
    cat: "den",
    blurb: "Build up and down from the 7s. First one out wins.",
    how: HOW,
    save: function save(G) {
      var s = G.s;
      if (s.phase !== "play") return null;
      var v = JSON.parse(JSON.stringify(Object.assign({}, s, {
        btns: [],
        fly: null,
        say: [null, null, null, null]
      })));
      return {
        label: "Hand ".concat(s.hand, " of ").concat(HANDS, " \xB7 you ").concat(s.score[0]),
        v: v
      };
    },
    load: function load(G, sv) {
      Object.assign(G.s, sv.v);
      G.s.wait = 0.6;
      G.s.msg = "Welcome back.";
      G.s.jSel = null;
    },
    reset: function reset(G) {
      G.s = {
        score: [0, 0, 0, 0],
        hand: 0,
        say: [null, null, null, null],
        btns: [],
        msg: "",
        fly: null,
        t: 0
      };
      this.deal(G);
    },
    deal: function deal(G) {
      var s = G.s,
        d = [];
      s.hand++;
      for (var su = 0; su < 4; su++) for (var r = 1; r <= 13; r++) d.push({
        s: su,
        r: r
      });
      d.push({
        s: 4,
        r: 0,
        j: true
      });
      for (var i = d.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var _ref = [d[j], d[i]];
        d[i] = _ref[0];
        d[j] = _ref[1];
      }
      s.hands = [[], [], [], []];
      d.forEach(function (k, i) {
        return s.hands[i % 4].push(k);
      });
      this.sortMine(s);
      s.lo = [0, 0, 0, 0];
      s.hi = [0, 0, 0, 0];
      s.first = true;
      s.lastK = null;
      s.jk = null;
      s.jSel = null;
      s.winner = -1;
      s.phase = "play";
      s.wait = 0.9;
      s.turn = s.hands.findIndex(function (h) {
        return h.some(function (k) {
          return k.s === 0 && k.r === 7;
        });
      });
      s.msg = "".concat(who(s.turn), " ").concat(s.turn ? "has" : "have", " the 7\u2660 and ").concat(s.turn ? "starts" : "start");
    },
    sortMine: function sortMine(s) {
      s.hands[0].sort(function (a, b) {
        return (a.j ? 9 : COLS.indexOf(a.s)) - (b.j ? 9 : COLS.indexOf(b.s)) || a.r - b.r;
      });
    },
    targets: function targets(s) {
      var t = [];
      for (var su = 0; su < 4; su++) for (var r = 1; r <= 13; r++) if (this.legal(s, {
        s: su,
        r: r
      })) t.push({
        s: su,
        r: r
      });
      return t;
    },
    legal: function legal(s, k) {
      if (s.first) return k.s === 0 && k.r === 7;
      if (k.j) return this.targets(s).length > 0;
      if (!s.lo[k.s]) return k.r === 7;
      var up = k.r === s.hi[k.s] + 1,
        dn = k.r === s.lo[k.s] - 1;
      if (k.s === 0) return up || dn;
      return up && k.r <= s.hi[0] || dn && k.r >= s.lo[0];
    },
    dist: function dist(s, k) {
      if (this.legal(s, k)) return 0;
      if (k.j) return 0;
      var lo = s.lo[k.s] || 8,
        hi = s.hi[k.s] || 6;
      if (k.r >= lo && k.r <= hi) return 99;
      var d = k.r > 7 ? k.r - hi : lo - k.r;
      if (k.s) d = Math.max(d, k.r > 7 ? k.r - s.hi[0] : s.lo[0] - k.r);
      return d;
    },
    say: function say(s, p, txt) {
      s.say[p] = {
        txt: txt,
        t: 1.4
      };
    },
    seat: function seat(G, p) {
      return p === 0 ? [G.W / 2, G.H - 90] : [G.W * (2 * p - 1) / 6, 60];
    },
    play: function play(G, p, i, t) {
      var s = G.s,
        j = s.hands[p][i].j,
        k = j ? t : s.hands[p][i],
        from = p === 0 ? this.handPos(G, Math.min(i, s.hands[0].length - 1)) : this.seat(G, p);
      s.hands[p].splice(i, 1);
      s.jSel = null;
      if (j) s.jk = {
        s: k.s,
        r: k.r
      };
      if (k.r === 7) s.lo[k.s] = s.hi[k.s] = 7;else if (k.r < 7) s.lo[k.s] = k.r;else s.hi[k.s] = k.r;
      s.first = false;
      s.lastK = k;
      s.fly = {
        k: k,
        x: from[0],
        y: from[1],
        t: 0
      };
      G.sfx("pop");
      s.msg = j ? "".concat(who(p), ": \uD83C\uDCCF as ").concat(G.rankTxt(k.r)).concat(G.SUIT[k.s], " \xB7 real ").concat(G.rankTxt(k.r)).concat(G.SUIT[k.s], " is DEAD (50)") : "".concat(who(p), " played ").concat(G.rankTxt(k.r)).concat(G.SUIT[k.s]);
      if (!s.hands[p].length) {
        s.winner = p;
        s.phase = "handEnd";
        s.wait = 1.3;
        return;
      }
      if (s.hands[p].length === 1 && p) this.say(s, p, "1 left!");
      s.turn = (s.turn + 1) % 4;
      s.wait = p === 0 ? 0.7 : 0.9;
    },
    knock: function knock(G, p) {
      var _this = this;
      var s = G.s,
        g = (p + 1) % 4;
      this.say(s, p, "Knock ✊");
      if (g === 0) {
        s.phase = "give";
        s.giveTo = p;
        var dd = s.hands[0].find(function (k) {
          return isDead(s, k);
        });
        s.msg = dd ? "Duke can't play. Here's your chance: give him the dead ".concat(G.rankTxt(dd.r)).concat(G.SUIT[dd.s], "!") : "Duke can't play. Tap a card to give him.";
        return;
      }
      var h = s.hands[g],
        best = h.reduce(function (b, k, i) {
          return _this.dist(s, k) > _this.dist(s, h[b]) ? i : b;
        }, 0);
      this.give(G, g, p, best);
    },
    give: function give(G, g, p, i) {
      var s = G.s,
        k = s.hands[g].splice(i, 1)[0],
        ct = "".concat(G.rankTxt(k.r)).concat(G.SUIT[k.s]);
      s.hands[p].push(k);
      if (p === 0) this.sortMine(s);
      var nm = function nm(q) {
        return NAMES[q][0] + NAMES[q].slice(1).toLowerCase();
      };
      s.msg = p === 0 ? "You can't play. ".concat(nm(g), " gives you the ").concat(ct) : g === 0 ? "You gave ".concat(nm(p), " the ").concat(ct) : "".concat(nm(p), " can't play and takes a card from ").concat(nm(g));
      if (!s.hands[g].length) {
        s.winner = g;
        s.phase = "handEnd";
        s.wait = 1.3;
        return;
      }
      s.phase = "play";
      s.giveTo = null;
      s.turn = (p + 1) % 4;
      s.wait = p === 0 ? 1.4 : 0.9;
    },
    worth: function worth(h, k) {
      var mine = h.filter(function (x) {
        return x !== k && x.s === k.s && (k.r === 7 || (k.r > 7 ? x.r > k.r : x.r < k.r));
      });
      if (mine.length) return mine.length * 3 + Math.max.apply(Math, _toConsumableArray(mine.map(function (x) {
        return Math.abs(x.r - k.r);
      })));
      return k.r === 7 ? -6 : k.r === 1 || k.r === 13 ? 2 : -(k.r > 7 ? 13 - k.r : k.r - 1);
    },
    cpu: function cpu(G, p) {
      var _this2 = this;
      var s = G.s,
        h = s.hands[p],
        opts = h.filter(function (k) {
          return _this2.legal(s, k);
        });
      if (!opts.length) return this.knock(G, p);
      var jt = this.targets(s).filter(function (t) {
        return !h.some(function (k) {
          return k.s === t.s && k.r === t.r;
        });
      }).sort(function (a, b) {
        return _this2.worth(h, b) - _this2.worth(h, a);
      })[0];
      var val = function val(k) {
        return !k.j ? _this2.worth(h, k) : !jt ? -99 : h.length <= 4 ? 30 : _this2.worth(h, jt) > 3 ? _this2.worth(h, jt) - 2 : -60;
      };
      opts.sort(function (a, b) {
        return val(b) - val(a) + (Math.random() - 0.5) * 0.5;
      });
      if (opts[0].j && !jt) opts.push(opts.shift());
      this.play(G, p, h.indexOf(opts[0]), opts[0].j ? jt : null);
    },
    endHand: function endHand(G) {
      var s = G.s,
        w = s.winner,
        left = s.hands.map(function (h) {
          return h.reduce(function (a, k) {
            return a + PTS(k, s);
          }, 0);
        });
      left.forEach(function (n, p) {
        return s.score[p] += n;
      });
      s.last = {
        w: w,
        left: left,
        dead: s.jk ? s.hands.findIndex(function (h) {
          return h.some(function (k) {
            return isDead(s, k);
          });
        }) : -1
      };
      G.sfx(w === 0 ? "win" : "lose");
      if (s.hand >= HANDS) {
        s.phase = "over";
        var low = Math.min.apply(Math, _toConsumableArray(s.score)),
          won = s.score[0] === low;
        setTimeout(function () {
          return G.over(Math.max(0, 900 - 2 * s.score[0]) + (won ? 100 : 0), won ? "Top dog! 🐶" : "".concat(NAMES[s.score.indexOf(low)], " wins the match."));
        }, 1600);
        return;
      }
      s.phase = "between";
    },
    update: function update(G, dt) {
      var _this3 = this;
      var s = G.s;
      s.t += dt;
      s.say.forEach(function (b, i) {
        if (b) {
          b.t -= dt;
          if (b.t <= 0) s.say[i] = null;
        }
      });
      if (s.fly) {
        s.fly.t += dt * 4;
        if (s.fly.t >= 1) s.fly = null;
      }
      if (s.wait > 0) {
        s.wait -= dt;
        if (s.wait > 0) return;
      }
      if (s.phase === "handEnd") {
        s.phase = "scoring";
        return this.endHand(G);
      }
      if (s.phase !== "play") return;
      if (s.turn !== 0) this.cpu(G, s.turn);else if (!s.hands[0].some(function (k) {
        return _this3.legal(s, k);
      })) this.knock(G, 0);
    },
    L: function L(G) {
      var W = G.W,
        H = G.H,
        top = 122,
        bh = H - 250 - top;
      var cw = Math.max(30, Math.min(56, (W - 32) / 4 - 10, bh / 5)),
        ch = cw * 1.4,
        step = Math.min(ch * 0.32, (bh - ch) / 12);
      var y0 = top + (bh - ch - step * 12) / 2 + ch / 2,
        gap = Math.min(cw + 26, (W - 16) / 4);
      var hw = Math.min(66, Math.max(48, (W - 20) / 6));
      return {
        W: W,
        H: H,
        cw: cw,
        ch: ch,
        step: step,
        y0: y0,
        gap: gap,
        hw: hw
      };
    },
    slot: function slot(G, k) {
      var L = this.L(G);
      return [L.W / 2 + (COLS.indexOf(k.s) - 1.5) * L.gap, L.y0 + (13 - k.r) * L.step];
    },
    handPos: function handPos(G, i) {
      var L = this.L(G),
        n = Math.max(1, G.s.hands[0].length),
        per = n > 7 ? Math.ceil(n / 2) : n;
      var row = Math.floor(i / per),
        m = row ? n - per : per,
        j = i - row * per;
      var st = m > 1 ? Math.min(L.hw * 0.85, (L.W - 20 - L.hw) / (m - 1)) : 0;
      var y = n > 7 ? row ? L.H - 82 : L.H - 150 : L.H - 100;
      return [L.W / 2 + (j - (m - 1) / 2) * st, y, L.hw, st, j === m - 1];
    },
    draw: function draw(G, c) {
      var _this4 = this;
      var s = G.s,
        L = this.L(G),
        W = L.W,
        H = L.H;
      s.btns = [];
      var g = c.createRadialGradient(W / 2, H * 0.45, 30, W / 2, H * 0.45, H * 0.8);
      g.addColorStop(0, "#1f7a4d");
      g.addColorStop(1, "#0c3a26");
      c.fillStyle = g;
      c.fillRect(0, 0, W, H);
      G.hud(c, "YOU ".concat(s.score[0]), "HAND ".concat(s.hand, " OF ").concat(HANDS), s.jk ? "\uD83C\uDCCF=".concat(G.rankTxt(s.jk.r)).concat(G.SUIT[s.jk.s]) : "LOW WINS");
      [1, 2, 3].forEach(function (p) {
        var _this4$seat = _this4.seat(G, p),
          _this4$seat2 = _slicedToArray(_this4$seat, 2),
          x = _this4$seat2[0],
          y = _this4$seat2[1],
          n = s.hands[p].length;
        if (s.turn === p && s.phase === "play") {
          c.fillStyle = "rgba(255,210,63,0.4)";
          c.beginPath();
          c.arc(x, y, 24, 0, 7);
          c.fill();
        }
        if (FACES[p][0] === ":") G.img(c, FACES[p], x, y, 38);else G.emoji(c, FACES[p], x, y, 32);
        G.text(c, "".concat(NAMES[p], " ").concat(s.score[p]), x, y + 28, 8, "#fff");
        c.fillStyle = n === 1 ? "#ff8a80" : "rgba(255,255,255,0.85)";
        c.font = "800 12px system-ui, sans-serif";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(n === 1 ? "1 card!" : "".concat(n, " cards"), x, y + 44);
        var b = s.say[p];
        if (b) {
          var bw = b.txt.length * 7.5 + 20;
          c.fillStyle = "#fff";
          rr(c, x - bw / 2, y - 13, bw, 26, 13);
          c.fill();
          c.fillStyle = "#222";
          c.font = "800 13px system-ui, sans-serif";
          c.fillText(b.txt, x, y + 1);
        }
      });
      COLS.forEach(function (su) {
        if (!s.lo[su]) {
          var _this4$slot = _this4.slot(G, {
              s: su,
              r: 7
            }),
            _this4$slot2 = _slicedToArray(_this4$slot, 2),
            x = _this4$slot2[0],
            y = _this4$slot2[1];
          c.strokeStyle = "rgba(255,255,255,0.3)";
          c.lineWidth = 2;
          c.setLineDash([5, 4]);
          rr(c, x - L.cw / 2, y - L.ch / 2, L.cw, L.ch, L.cw * 0.12);
          c.stroke();
          c.setLineDash([]);
          c.fillStyle = "rgba(255,255,255,0.4)";
          c.font = "800 ".concat(Math.round(L.cw * 0.34), "px system-ui, sans-serif");
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.fillText("7" + G.SUIT[su], x, y);
          return;
        }
        for (var r = s.hi[su]; r >= s.lo[su]; r--) {
          var k = {
              s: su,
              r: r
            },
            last = s.lastK && s.lastK.s === su && s.lastK.r === r;
          if (last && s.fly) continue;
          var _this4$slot3 = _this4.slot(G, k),
            _this4$slot4 = _slicedToArray(_this4$slot3, 2),
            _x = _this4$slot4[0],
            _y = _this4$slot4[1],
            jk = s.jk && s.jk.s === su && s.jk.r === r;
          G.card(c, _x, _y, L.cw, jk ? {
            j: true,
            as: s.jk
          } : k, true, {
            hl: last || jk
          });
        }
      });
      if (s.fly) {
        var _this$slot = this.slot(G, s.fly.k),
          _this$slot2 = _slicedToArray(_this$slot, 2),
          tx = _this$slot2[0],
          ty = _this$slot2[1],
          e = 1 - Math.pow(1 - Math.min(1, s.fly.t), 3);
        G.card(c, s.fly.x + (tx - s.fly.x) * e, s.fly.y + (ty - s.fly.y) * e, L.cw, s.jk && s.jk.s === s.fly.k.s && s.jk.r === s.fly.k.r ? {
          j: true,
          as: s.jk
        } : s.fly.k, true, {
          hl: true
        });
      }
      if (s.jSel != null) this.targets(s).forEach(function (t) {
        var _this4$slot5 = _this4.slot(G, t),
          _this4$slot6 = _slicedToArray(_this4$slot5, 2),
          x = _this4$slot6[0],
          y = _this4$slot6[1];
        c.strokeStyle = "#ffd23f";
        c.lineWidth = 3;
        rr(c, x - L.cw / 2, y - L.ch / 2, L.cw, L.ch, L.cw * 0.12);
        c.stroke();
        c.fillStyle = "rgba(255,210,63,0.25)";
        c.fill();
        G.text(c, G.rankTxt(t.r) + G.SUIT[t.s], x, y, 9, "#fff");
        s.btns.push({
          x: x - L.cw / 2,
          y: y - L.ch / 2,
          w: L.cw,
          h: L.ch,
          t: t
        });
      });
      if (s.msg) {
        c.fillStyle = "rgba(255,255,255,0.92)";
        c.font = "700 13px system-ui, sans-serif";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(s.msg, W / 2, H - 234, W - 20);
      }
      var myTurn = s.turn === 0 && s.phase === "play",
        giving = s.phase === "give",
        n = s.hands[0].length;
      s.hands[0].forEach(function (k, i) {
        var _this4$handPos = _this4.handPos(G, i),
          _this4$handPos2 = _slicedToArray(_this4$handPos, 5),
          x = _this4$handPos2[0],
          y = _this4$handPos2[1],
          w = _this4$handPos2[2],
          st = _this4$handPos2[3],
          end = _this4$handPos2[4],
          ok = giving || myTurn && _this4.legal(s, k);
        G.card(c, x, y - (ok ? 14 : 0), w, k, true, {
          dim: myTurn && !ok,
          hl: ok
        });
        if (isDead(s, k)) {
          c.fillStyle = "#d32f2f";
          rr(c, x - w / 2 + 2, y - (ok ? 14 : 0) - w * 0.7 - 20, Math.min(w, Math.max(st, 30)) - 4, 18, 9);
          c.fill();
          c.fillStyle = "#fff";
          c.font = "900 10px system-ui, sans-serif";
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.fillText(end || st >= 40 ? "DEAD 50" : "50", x - w / 2 + Math.min(w, Math.max(st, 30)) / 2, y - (ok ? 14 : 0) - w * 0.7 - 11);
        }
        s.btns.push({
          x: x - w / 2,
          y: y - w * 0.7 - 14,
          w: end ? w : Math.max(st, 18),
          h: w * 1.4 + 14,
          i: i
        });
      });
      if (s.say[0]) G.text(c, s.say[0].txt, W / 2, H - 216, 11, "#ffd23f");
      if (myTurn) G.text(c, s.jSel != null ? "TAP A SPOT FOR THE JOKER (OR ANOTHER CARD)" : "YOUR TURN · TAP A GLOWING CARD", W / 2, H - 22, 8, "#ffd23f");
      if (giving) G.text(c, "TAP A CARD TO GIVE ".concat(NAMES[s.giveTo]), W / 2, H - 22, 8, "#ffd23f");
      if (s.phase === "between" || s.phase === "scoring" || s.phase === "over") {
        c.fillStyle = "rgba(0,0,0,0.7)";
        c.fillRect(0, 0, W, H);
        var w = s.last ? s.last.w : s.winner;
        G.banner(c, w === 0 ? "YOU WENT OUT!" : "".concat(NAMES[w], " WENT OUT"), w === 0 ? "#ffd23f" : "#fff", H * 0.28, 15);
        if (s.last) [0, 1, 2, 3].forEach(function (p, i) {
          return G.text(c, "".concat(NAMES[p], "  +").concat(s.last.left[p], "  =  ").concat(s.score[p]), W / 2, H * 0.4 + i * 28, 11, p === 0 ? "#ffd23f" : "#fff");
        });
        if (s.last && s.last.dead >= 0) G.text(c, "".concat(who(s.last.dead), " got stuck with the dead ").concat(G.rankTxt(s.jk.r)).concat(G.SUIT[s.jk.s], " (+50)"), W / 2, H * 0.4 + 4 * 28 + 4, 8, "#ff8a80");
        if (s.phase === "between") {
          c.fillStyle = "#ffd23f";
          rr(c, W / 2 - 90, H * 0.66, 180, 48, 24);
          c.fill();
          G.text(c, "NEXT HAND", W / 2, H * 0.66 + 24, 12, "#222");
          s.btns = [{
            x: W / 2 - 90,
            y: H * 0.66,
            w: 180,
            h: 48,
            k: "nexthand"
          }];
        }
      }
    },
    tap: function tap(G, x, y) {
      var _this5 = this;
      var s = G.s,
        hits = s.btns.filter(function (b) {
          return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
        });
      var b = hits[hits.length - 1];
      if (s.phase === "play" && s.turn === 0 && (!b || b.i != null && !this.legal(s, s.hands[0][b.i]))) {
        var best = null,
          bd = 40;
        s.btns.forEach(function (q) {
          if (q.i == null || !_this5.legal(s, s.hands[0][q.i])) return;
          var d = Math.hypot(Math.max(q.x - x, 0, x - q.x - q.w), Math.max(q.y - y, 0, y - q.y - q.h));
          if (d < bd) {
            bd = d;
            best = q;
          }
        });
        if (best) b = best;
      }
      if (!b) return;
      if (b.k === "nexthand") return this.deal(G);
      if (s.phase === "give" && b.i != null) return this.give(G, 0, s.giveTo, b.i);
      if (s.turn !== 0 || s.phase !== "play" || s.wait > 0) return;
      if (b.t) return this.play(G, 0, s.jSel, b.t);
      var k = s.hands[0][b.i];
      if (!this.legal(s, k)) {
        var fits = s.lo[k.s] && (k.r === s.hi[k.s] + 1 || k.r === s.lo[k.s] - 1);
        s.msg = s.first ? "The 7♠ has to go first" : fits && k.s ? "Needs the ".concat(G.rankTxt(k.r), "\u2660 down first") : "".concat(G.rankTxt(k.r)).concat(G.SUIT[k.s], " doesn't fit yet");
        G.buzz();
        return;
      }
      if (k.j) {
        var t = this.targets(s);
        if (t.length === 1) return this.play(G, 0, b.i, t[0]);
        s.jSel = b.i;
        s.msg = "Tap where the joker goes";
        return;
      }
      this.play(G, 0, b.i);
    }
  });
})();