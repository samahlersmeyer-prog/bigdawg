function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var ARC = {
  zoomies: {
    name: "Zoomies",
    icon: ":dawgpog:",
    how: "Tap anywhere to flap. Fly through the gaps, don't touch the bones."
  },
  snake: {
    name: "Long Dawg",
    icon: "🦴",
    how: "Swipe to steer. Eat bones to grow longer. Don't hit the fence or your own tail."
  },
  fetch: {
    name: "Fetch Breakout",
    icon: "🎾",
    how: "Drag to move the dog bed. Tap to launch the ball. Smash every treat brick and don't let the ball get by you."
  }
};
function parseDare(text) {
  var m = String(text).match(/^(?:([a-z]+):)?(\d+)(.*)$/) || [];
  var game = ARC[m[1]] ? m[1] : "zoomies";
  return {
    game: game,
    target: Number(m[2]) || 0,
    rest: (m[2] || "0") + (m[3] || "")
  };
}
var aDares = (store.get("bdd:dares") || []).map(function (d) {
    return Object.assign({
      game: "zoomies"
    }, d);
  }),
  aDare = null,
  arcade = null,
  arcTab = "zoomies";
var aBest = Object.assign({
  zoomies: Number(store.get("bdd:zbest")) || 0,
  snake: 0,
  fetch: 0
}, store.get("bdd:abest") || {});
if (aBest.zoomies > 300) {
  aBest.zoomies = 0;
  store.set("bdd:zbest", 0);
  store.set("bdd:abest", aBest);
}
if (!store.get("bdd:rummy2")) {
  if (aBest.rummy) aBest.rummy = Math.min(800, aBest.rummy + 200);
  store.set("bdd:rummy2", 1);
  store.set("bdd:abest", aBest);
}
var lowG = function lowG(g) {
  return !!(typeof GAMEDEFS !== "undefined" && GAMEDEFS[g] && GAMEDEFS[g].low);
};
var fmtG = function fmtG(g, n) {
  return typeof GAMEDEFS !== "undefined" && GAMEDEFS[g] && GAMEDEFS[g].fmt && n > 0 ? GAMEDEFS[g].fmt(n) : String(n || 0);
};
var betterG = function betterG(g, a, b) {
  return lowG(g) ? a > 0 && (!(b > 0) || a < b) : a > b;
};
function setBest(g, v) {
  if (betterG(g, v, aBest[g] || 0)) {
    aBest[g] = v;
    store.set("bdd:abest", aBest);
    return true;
  }
  return false;
}
function ownLocal() {
  if (!me) return;
  if (store.get("bdd:aowner") !== me.id) {
    if (store.get("bdd:aowner")) {
      aDares = [];
      Object.keys(aBest).forEach(function (k) {
        return aBest[k] = 0;
      });
      store.set("bdd:dares", aDares);
      store.set("bdd:abest", aBest);
      store.set("bdd:zbest", 0);
    }
    store.set("bdd:aowner", me.id);
  }
  var n = aDares.length;
  aDares = aDares.filter(function (d) {
    return d.from !== me.id;
  });
  if (aDares.length !== n) store.set("bdd:dares", aDares);
  if (aDare && aDare.from === me.id) aDare = null;
}
function dropDare(d) {
  aDares = aDares.filter(function (x) {
    return x.id !== d.id;
  });
  store.set("bdd:dares", aDares);
  renderArcSub();
}
var MEDALS = {
  boom: [500, 2000, 2800],
  cab: [300, 600, 1000],
  zoomies: [10, 30, 60],
  snake: [10, 25, 45],
  fetch: [500, 1500, 3500],
  pupman: [1000, 3000, 6000],
  putt: [330, 380, 420],
  putt18: [650, 750, 830],
  hop: [1000, 5000, 12000],
  blocks: [300, 1500, 5000],
  cross: [500, 1500, 4000],
  jump: [300, 800, 2000],
  smash: [300, 700, 1200],
  duck: [20000, 50000, 85000],
  derby: [2000, 6000, 10000],
  dawgball: [50, 150, 300],
  kickret: [20, 45, 80],
  hoops: [60, 110, 160],
  pks: [500, 1000, 1600],
  golf: [45, 36, 30],
  golf18: [90, 76, 68],
  retro: [1500, 2500, 3500],
  darts: [500, 900, 1300],
  bowl: [100, 150, 200],
  punch: [500, 3000, 6000],
  volley: [1000, 2000, 3000],
  swim: [1500, 3000, 4000],
  shred: [1000, 2500, 4500],
  fg: [200, 400, 550],
  airhockey: [300, 700, 1200],
  tennis: [500, 1000, 1500],
  drive: [400, 900, 1500],
  drip: [700, 1200, 1600],
  pool: [800, 1500, 2200],
  td: [5000, 20000, 40000],
  pop: [500, 1500, 3000],
  trail: [1000, 2500, 4000],
  archery: [60, 80, 92],
  party: [400, 650, 850],
  dash: [2000, 8000, 20000],
  harvest: [3000, 10000, 20000],
  dvz: [500, 1500, 3000],
  trap: [500, 1500, 3500],
  mjrush: [2000, 6000, 15000],
  unfair: [2000, 4500, 7500],
  pede: [5000, 15000, 40000],
  cube: [5000, 15000, 35000],
  mad: [5000, 15000, 30000]
};
var MEDAL_ICON = ["", "🥉", "🥈", "🥇"],
  MEDAL_NAME = ["", "BRONZE", "SILVER", "GOLD"];
function medalOf(g, v) {
  var m = MEDALS[g];
  if (!m || !(v > 0)) return 0;
  var n = 0;
  m.forEach(function (t, i) {
    if (lowG(g) ? v <= t : v >= t) n = i + 1;
  });
  return n;
}
var gotds = function gotds() {
  return arcade ? (arcade.gotds ? Object.values(arcade.gotds) : arcade.gotd ? [arcade.gotd] : []).filter(function (g) {
    return g && ARC[g.game];
  }) : [];
};
var gotd = function gotd(game) {
  return gotds().find(function (g) {
    return g.game === game;
  }) || null;
};
var gotdFor = function gotdFor(cat) {
  return cat === "den" ? null : gotds().find(function (g) {
    return (g.cat || arcCat(g.game)) === cat;
  }) || null;
};
function denStart(game, panel, onGo) {
  panel.innerHTML = "";
  panel.hidden = false;
  panel.append(el("h2", null, ARC[game].name), el("p", null, (ARC[game].blurb || ARC_BLURB[game] || "").replace(/\.$/, "") + "."));
  if (aBest[game]) panel.append(el("p", null, "Your best: ".concat(fmtG(game, aBest[game]))));
  var how = el("button", "textbtn", "How to play");
  how.addEventListener("click", function (e) {
    e.stopPropagation();
    openModal([el("h2", null, "How to play " + ARC[game].name), el("p", "sub", ARC[game].how)]);
  });
  panel.append(how);
  var sv = typeof G !== "undefined" && G.saved ? G.saved(game) : null;
  if (sv) {
    var cb = el("button", "pill solid", "\u25B6 Continue \xB7 ".concat(sv.label));
    cb.addEventListener("click", function (e) {
      e.stopPropagation();
      onGo(sv);
    });
    panel.append(cb);
  }
  var go = el("button", sv ? "pill" : "pill solid", sv ? "New game" : "Deal me in 🐶");
  go.addEventListener("click", function (e) {
    e.stopPropagation();
    if (sv) G.dropSave(game);
    onGo();
  });
  panel.append(go);
}
function denOver(game, score, panel, onAgain, title) {
  var newBest = setBest(game, score) && score > 0;
  var posted = score > 0 && me ? postArcade(game, score, KEY) : null;
  panel.innerHTML = "";
  panel.hidden = false;
  panel.append(el("h2", null, title || (newBest ? "New best! 🐶" : "Good game")), el("div", "zbig", fmtG(game, score)), el("p", null, newBest ? "That's your best yet." : "Best: ".concat(fmtG(game, aBest[game] || 0))));
  var col = el("div", "col"),
    again = el("button", "pill solid", "Play again");
  again.addEventListener("click", function (e) {
    e.stopPropagation();
    onAgain();
  });
  var back = el("button", "pill", "Back to The Den");
  back.addEventListener("click", function (e) {
    e.stopPropagation();
    show("den");
  });
  col.append(again, back);
  panel.append(col);
  if (posted) panel.append(shadeUpRow(game, score, posted));
}
function arcStart(game, panel, onGo) {
  ownLocal();
  if (arcCat(game) === "den") return denStart(game, panel, onGo);
  panel.innerHTML = "";
  panel.hidden = false;
  var dare = aDare && aDare.game === game ? aDare : null;
  panel.append(el("h2", null, dare ? "Beat ".concat(fmtG(game, dare.target)) : ARC[game].name));
  panel.append(el("p", null, dare ? "".concat(dare.fromName, " dared you. Your next run counts.") : ARC[game].how));
  var md = medalOf(game, aBest[game]);
  panel.append(el("p", null, "Your best: ".concat(aBest[game] ? fmtG(game, aBest[game]) + (md ? " " + MEDAL_ICON[md] : "") : "none yet")));
  if (MEDALS[game]) panel.append(el("p", "medals", MEDALS[game].map(function (v, i) {
    return "".concat(MEDAL_ICON[i + 1], " ").concat(fmtG(game, v));
  }).join("   ")));
  var gd = gotd(game);
  if (gd) panel.append(el("p", "gotdline", gd.board.length ? "\uD83C\uDFAF Game of the Day! Leader: ".concat(gd.board[0].name, " ").concat(fmtG(game, gd.board[0].n)) : "🎯 Game of the Day! Nobody's played it yet today."));
  if (!dare) aDares.filter(function (d) {
    return d.game === game;
  }).slice(-3).forEach(function (d) {
    var row = el("div", "zdare");
    row.append(el("span", null, "".concat(d.fromName, " dared you: beat ").concat(fmtG(game, d.target))));
    var b = el("button", "pill", "Take it");
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      aDare = d;
      arcStart(game, panel, onGo);
    });
    row.append(b);
    panel.append(row);
  });
  var sv = typeof G !== "undefined" && G.saved ? G.saved(game) : null;
  if (sv) {
    var cb = el("button", "pill solid", "\u25B6 Continue \xB7 ".concat(sv.label));
    cb.addEventListener("click", function (e) {
      e.stopPropagation();
      onGo(sv);
    });
    panel.append(cb);
  }
  var go = el("button", sv ? "pill" : "pill solid", sv ? "New game" : dare ? "🐶 Let's go" : "🐶 Start");
  go.addEventListener("click", function (e) {
    e.stopPropagation();
    if (sv) G.dropSave(game);
    onGo();
  });
  panel.append(go);
}
function soClose(game, score, prev) {
  var lines = [],
    low = lowG(game),
    gap = function gap(a, b) {
      return Math.abs(a - b);
    };
  var all = arcade && arcade.games && arcade.games[game] ? arcade.games[game].all.filter(function (x) {
    return !me || x.id !== me.id;
  }) : [];
  if (score > 0 && prev > 0 && !betterG(game, score, prev)) lines.push(score === prev ? "Tied your best!" : "".concat(gap(score, prev), " away from your best."));
  if (score > 0 && all.length) {
    var above = all.filter(function (x) {
        return !betterG(game, score, x.n) && x.n !== score;
      }),
      beat = all.length - above.length;
    if (!above.length) lines.push("\uD83D\uDC51 That beats everyone. You're #1!");else {
      var t = above[above.length - 1];
      lines.push("".concat(gap(score, t.n)).concat(low ? " fewer strokes" : " more", " to pass ").concat(t.name, " for #").concat(above.length, "."));
    }
  }
  var gd = gotd(game);
  if (gd && score > 0) {
    var lead = gd.board.filter(function (x) {
      return !me || x.id !== me.id;
    })[0];
    lines.push(!lead || betterG(game, score, lead.n) ? "🎯 You lead today's Game of the Day!" : "\uD83C\uDFAF Today's leader: ".concat(lead.name, " ").concat(fmtG(game, lead.n)));
  }
  return lines;
}
function arcOver(game, score, panel, onAgain, title) {
  if (arcCat(game) === "den") return denOver(game, score, panel, onAgain, title);
  var prev = aBest[game] || 0,
    prevMedal = medalOf(game, prev);
  var newBest = setBest(game, score) && score > 0;
  var posted = score > 0 && me && (game === "zoomies" || !arcade || !arcade.games || arcade.games[game]) ? postArcade(game, score, KEY) : null;
  panel.innerHTML = "";
  panel.hidden = false;
  panel.append(el("h2", null, newBest ? "New best! 🐶" : title || (score === 0 ? "Bonk." : "Ruff.")));
  panel.append(el("div", "zbig", fmtG(game, score)), el("p", null, "Best: ".concat(fmtG(game, aBest[game] || 0))));
  var nm = medalOf(game, score);
  if (nm > prevMedal) panel.append(el("p", "medalwin", "".concat(MEDAL_ICON[nm], " ").concat(MEDAL_NAME[nm], " MEDAL!")));
  soClose(game, score, prev).forEach(function (s) {
    return panel.append(el("p", "soclose", s));
  });
  var msg = el("p");
  panel.append(msg);
  var dare = aDare && aDare.game === game ? aDare : null;
  if (dare) {
    aDare = null;
    dropDare(dare);
    var won = betterG(game, score, dare.target);
    msg.textContent = won ? "You beat ".concat(dare.fromName, "'s ").concat(fmtG(game, dare.target), ". They'll hear about it. \uD83D\uDE0E") : "".concat(dare.fromName, "'s ").concat(fmtG(game, dare.target), " stands. Ouch.");
    if (won) celebrate();
    if (me) API("answerDare", me.id, KEY, dare.id, score)["catch"](function (e) {
      return toast(errMsg(e), 2200);
    });
  } else if (newBest && score >= 5) celebrate();
  var col = el("div", "col");
  var again = el("button", "pill solid", "Run it back");
  again.addEventListener("click", function (e) {
    e.stopPropagation();
    onAgain();
  });
  col.append(again);
  var known = game === "zoomies" || arcade && arcade.games && arcade.games[game];
  if (score > 0 && me && arcade && !known) col.append(el("p", "sub", "This game is brand new: leaderboard scores and dares turn on once the server is updated."));
  if (score > 0 && me && (known || !arcade)) {
    var d = el("button", "pill", "\uD83C\uDFAF Dare someone to beat ".concat(fmtG(game, score)));
    d.addEventListener("click", function (e) {
      e.stopPropagation();
      openDarePicker(game, score);
    });
    col.append(d);
  }
  panel.append(col);
  if (posted) panel.append(shadeUpRow(game, score, posted));
}
function postArcade(game, score, day) {
  var pend = (store.get("bdd:apend") || []).filter(function (p) {
    return !(p.g === game && p.d === day && !betterG(game, score, p.s));
  });
  pend.push({
    g: game,
    s: score,
    d: day,
    id: me.id
  });
  store.set("bdd:apend", pend.slice(-30));
  return API("submitArcade", me.id, day, score, game).then(function (a) {
    store.set("bdd:apend", (store.get("bdd:apend") || []).filter(function (p) {
      return !(p.g === game && p.d === day && p.s === score);
    }));
    arcade = a;
    arcAt = Date.now();
    syncBests();
    renderArcade();
    renderArcSub();
  })["catch"](function (e) {
    if (/newest server/.test(errMsg(e))) store.set("bdd:apend", (store.get("bdd:apend") || []).filter(function (p) {
      return p.g !== game;
    }));
  });
}
function retryArcade() {
  if (!me) return;
  (store.get("bdd:apend") || []).filter(function (p) {
    return p.id === me.id;
  }).slice(0, 5).forEach(function (p) {
    return postArcade(p.g, p.s, p.d);
  });
}
function recoverBests(a) {
  if (!me || !a || !a.games) return;
  Object.keys(a.games).forEach(function (k) {
    var mine = aBest[k] || 0,
      f = "bdd:arecov:" + k + ":" + me.id;
    if (mine > 0 && !(a.games[k].myBest > 0) && !store.get(f) && mine <= 99999) {
      store.set(f, 1);
      postArcade(k, mine, KEY);
    }
  });
}
function syncBests() {
  if (!arcade) return;
  var g = arcade.games || {
    zoomies: {
      myBest: arcade.myBest
    }
  };
  Object.keys(g).forEach(function (k) {
    return setBest(k, g[k].myBest || 0);
  });
}
var Z = {
  state: "idle",
  raf: 0,
  last: 0,
  W: 0,
  H: 0,
  dpr: 1,
  y: 0,
  vy: 0,
  pipes: [],
  score: 0,
  t: 0,
  dist: 0,
  dead: 0
};
var ZC = {
  grav: 1500,
  flap: -440,
  r: 18,
  pw: 62,
  space: 210
};
var zImg = {};
function zFace(code) {
  if (zImg[code]) return zImg[code];
  var img = new Image();
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(dawgSvg(code, 64).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
  return zImg[code] = img;
}
[":dawgW:", ":dawgpog:", ":dawgpain:"].forEach(function (k) {
  zFace(k).onload = function () {
    if (active === "zoomies" && Z.state !== "play" && Z.state !== "dying" && Z.W) zDraw();
  };
});
function zDark() {
  var c = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
  return c && parseInt(c.replace("#", "").slice(0, 2), 16) < 80;
}
function zSize() {
  var w = $("zwrap"),
    c = $("zc"),
    r = w.getBoundingClientRect();
  Z.dpr = Math.min(window.devicePixelRatio || 1, 2);
  Z.W = r.width;
  Z.H = r.height;
  c.width = Math.round(r.width * Z.dpr);
  c.height = Math.round(r.height * Z.dpr);
}
function zGap() {
  return Math.max(150, Math.min(190, Z.H * 0.27));
}
function zSpeed() {
  return Math.min(235, 150 + Z.score * 4);
}
function zReset() {
  Z.y = Z.H * 0.42;
  Z.vy = 0;
  Z.pipes = [];
  Z.score = 0;
  Z.t = 0;
  Z.dist = 0;
  Z.dead = 0;
  for (var x = Z.W + 120; x < Z.W * 2.5; x += ZC.space) zAddPipe(x);
}
function zAddPipe(x) {
  var g = zGap(),
    ground = Z.H - 56,
    top = 70,
    gy = top + Math.random() * Math.max(10, ground - top - g);
  Z.pipes.push({
    x: x,
    gy: gy,
    g: g,
    passed: false
  });
}
function zFlap() {
  if (Z.state === "over") return;
  if (Z.state !== "play") {
    Z.state = "play";
    $("zpanel").hidden = true;
    $("zhud").hidden = false;
    $("zhud").textContent = "0";
    Z.last = performance.now();
    zLoop();
  }
  Z.vy = ZC.flap;
  chime("pop");
}
function zLoop() {
  cancelAnimationFrame(Z.raf);
  Z.raf = requestAnimationFrame(function (now) {
    var dt = Math.min(1 / 30, (now - Z.last) / 1000);
    Z.last = now;
    if (Z.state === "play" || Z.state === "dying") zStep(dt);
    zDraw();
    if (Z.state === "play" || Z.state === "dying") zLoop();
  });
}
function zStep(dt) {
  Z.t += dt;
  Z.vy += ZC.grav * dt;
  Z.y += Z.vy * dt;
  var ground = Z.H - 56,
    dx = Z.W * 0.3;
  if (Z.state === "dying") {
    if (Z.y >= ground - ZC.r) {
      Z.y = ground - ZC.r;
      zOver();
    }
    return;
  }
  var sp = zSpeed() * dt;
  Z.dist += sp;
  Z.pipes.forEach(function (p) {
    return p.x -= sp;
  });
  if (Z.pipes.length && Z.pipes[0].x < -ZC.pw - 20) Z.pipes.shift();
  var lastX = Z.pipes.length ? Z.pipes[Z.pipes.length - 1].x : Z.W;
  if (lastX < Z.W + 40) zAddPipe(lastX + ZC.space);
  if (Z.y < ZC.r) {
    Z.y = ZC.r;
    Z.vy = 0;
  }
  var hit = Z.y >= ground - ZC.r;
  Z.pipes.forEach(function (p) {
    if (!p.passed && p.x + ZC.pw < dx - ZC.r) {
      p.passed = true;
      Z.score++;
      $("zhud").textContent = Z.score;
      if (Z.score % 10 === 0) chime("win");
    }
    var r = ZC.r - 3;
    if (dx + r > p.x && dx - r < p.x + ZC.pw && (Z.y - r < p.gy || Z.y + r > p.gy + p.g)) hit = true;
  });
  if (hit) {
    Z.state = "dying";
    Z.vy = Math.max(Z.vy, 120);
    chime("lose");
    if (navigator.vibrate) try {
      navigator.vibrate(40);
    } catch (e) {}
    if (Z.y >= ground - ZC.r) zOver();
  }
}
function zBone(c, x, y, w, h, up) {
  var bone = "#f3ead7",
    edge = "#c9b99a";
  c.fillStyle = bone;
  c.strokeStyle = edge;
  c.lineWidth = 3;
  c.beginPath();
  if (c.roundRect) c.roundRect(x + 8, y, w - 16, h, 6);else c.rect(x + 8, y, w - 16, h);
  c.fill();
  c.stroke();
  var ky = up ? y + h - 4 : y + 4;
  [x + 12, x + w - 12].forEach(function (kx) {
    c.beginPath();
    c.arc(kx, ky, 15, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  });
  c.fillStyle = bone;
  c.fillRect(x + 10, up ? y + h - 22 : y + 6, w - 20, 16);
}
function zDraw() {
  var c = $("zc").getContext("2d"),
    W = Z.W,
    H = Z.H,
    dark = zDark(),
    ground = H - 56;
  c.setTransform(Z.dpr, 0, 0, Z.dpr, 0, 0);
  var sky = c.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, dark ? "#1b2340" : "#8fd3ff");
  sky.addColorStop(1, dark ? "#3a2f4f" : "#d9f1ff");
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);
  c.fillStyle = dark ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.85)";
  for (var i = 0; i < 5; i++) {
    var x = ((i * 157 - Z.dist * 0.2) % (W + 120) + W + 120) % (W + 120) - 60,
      y = 40 + i * 73 % (H * 0.45);
    if (dark) {
      c.beginPath();
      c.arc(x, y, 1.6, 0, 7);
      c.fill();
    } else {
      c.beginPath();
      c.arc(x, y, 16, 0, 7);
      c.arc(x + 18, y - 6, 20, 0, 7);
      c.arc(x + 38, y, 15, 0, 7);
      c.fill();
    }
  }
  Z.pipes.forEach(function (p) {
    zBone(c, p.x, -20, ZC.pw, p.gy + 20, true);
    zBone(c, p.x, p.gy + p.g, ZC.pw, ground - p.gy - p.g + 4, false);
  });
  c.fillStyle = dark ? "#3b5d2e" : "#7cc35b";
  c.fillRect(0, ground, W, 12);
  c.fillStyle = dark ? "#4a3626" : "#c99a63";
  c.fillRect(0, ground + 12, W, H - ground - 12);
  c.fillStyle = dark ? "rgba(0,0,0,0.18)" : "rgba(0,0,0,0.08)";
  for (var _x = -(Z.dist % 28); _x < W; _x += 28) c.fillRect(_x, ground + 20, 14, 6);
  var img = zFace(Z.state === "dying" || Z.state === "over" ? ":dawgpain:" : Z.vy < -150 ? ":dawgpog:" : ":dawgW:");
  var ang = Z.state === "idle" ? 0 : Math.max(-0.45, Math.min(1.1, Z.vy / 600));
  var by = Z.state === "idle" ? Z.y + Math.sin(performance.now() / 260) * 6 : Z.y;
  c.save();
  c.translate(W * 0.3, by);
  c.rotate(ang);
  if (img.complete) c.drawImage(img, -26, -26, 52, 52);else {
    c.fillStyle = "#c98b4f";
    c.beginPath();
    c.arc(0, 0, ZC.r, 0, 7);
    c.fill();
  }
  c.restore();
}
function zIdle() {
  cancelAnimationFrame(Z.raf);
  Z.state = "idle";
  zSize();
  zReset();
  var _idle = function idle() {
    if (Z.state !== "idle" || active !== "zoomies") return;
    zDraw();
    Z.raf = requestAnimationFrame(_idle);
  };
  _idle();
}
function zPanelStart() {
  $("zhud").hidden = true;
  arcStart("zoomies", $("zpanel"), zFlap);
}
function zOver() {
  Z.state = "over";
  cancelAnimationFrame(Z.raf);
  zDraw();
  arcOver("zoomies", Z.score, $("zpanel"), function () {
    zIdle();
    zPanelStart();
  }, Z.score >= 10 ? hype(HYPE.win, 40 + Z.score) : null);
  Z.dead = performance.now();
}
function openDarePicker(game, score) {
  var others = (shade.players || []).filter(function (x) {
    return me && x.id !== me.id;
  });
  if (!others.length) {
    toast("Nobody in your crews to dare yet. Invite some friends.", 2400);
    return;
  }
  var list = el("div", "pickgrid");
  var q = el("input");
  q.placeholder = "Search names";
  q.setAttribute("aria-label", "Search names");
  var draw = function draw() {
    list.innerHTML = "";
    var t = q.value.trim().toLowerCase();
    others.filter(function (o) {
      return !t || o.name.toLowerCase().includes(t);
    }).sort(function (a, b) {
      return a.name.localeCompare(b.name);
    }).slice(0, 30).forEach(function (o) {
      var ga = arcade && arcade.games && arcade.games[game],
        theirs = ga ? ((ga.all || []).find(function (x) {
          return x.id === o.id;
        }) || {}).n || 0 : 0;
      var beaten = theirs > 0 && !betterG(game, score, theirs);
      var b = el("button", "pill", beaten ? "".concat(o.name, " \xB7 already has ").concat(fmtG(game, theirs)) : o.name);
      if (beaten) {
        b.disabled = true;
        b.style.opacity = "0.45";
      }
      b.addEventListener("click", function () {
        b.disabled = true;
        b.textContent = "Sending…";
        API("sendDare", me.id, o.id, KEY, score, game).then(function (st) {
          shade = st;
          closeModal();
          toast("Dare sent to ".concat(o.name, " \uD83C\uDFAF"), 1800);
        })["catch"](function (e) {
          b.disabled = false;
          b.textContent = o.name;
          toast(errMsg(e), 2400);
        });
      });
      list.appendChild(b);
    });
  };
  q.addEventListener("input", draw);
  draw();
  openModal([el("h2", null, "Dare someone to beat ".concat(fmtG(game, score))), el("p", "sub", "In ".concat(ARC[game].name, ". They get it next time they open the app.")), others.length > 6 ? q : el("span"), list]);
}
function zShown() {
  requestAnimationFrame(function () {
    zIdle();
    zPanelStart();
  });
  if (!arcade) refreshArcade();
}
function zHidden() {
  if (Z.state === "play" || Z.state === "dying") {
    Z.state = "idle";
  }
  cancelAnimationFrame(Z.raf);
}
$("zwrap").addEventListener("pointerdown", function (e) {
  if (e.target.closest("button") || e.target.closest(".zpanel")) return;
  e.preventDefault();
  zFlap();
});
document.addEventListener("keydown", function (e) {
  if (active === "zoomies" && (e.code === "Space" || e.key === "ArrowUp") && Z.state !== "over") {
    e.preventDefault();
    zFlap();
  }
});
window.addEventListener("resize", function () {
  if (active === "zoomies" && Z.state === "idle") zIdle();
});
document.querySelectorAll(".arc-board").forEach(function (b) {
  return b.addEventListener("click", function () {
    arcTab = active === "game" ? G.key : ARC[active] ? active : arcTab;
    hofCat = active === "sports" || active === "den" ? active : active === "game" && ARC[arcTab] ? arcCat(arcTab) : "arcade";
    hofOpen = ARC[arcTab] && (active === "game" || ARC[active]) ? arcTab : null;
    show("scores");
    scoreTab("arcade");
    refreshArcade();
    renderArcade();
  });
});
var arcAt = 0,
  arcBusy = false,
  arcSeq = 0,
  denBoardFill = null;
function refreshArcade(auto) {
  if (!me || auto && arcBusy) return;
  arcBusy = true;
  var seq = ++arcSeq;
  ownLocal();
  retryArcade();
  API("getArcade", me.id, KEY).then(function (a) {
    arcBusy = false;
    if (seq !== arcSeq) return;
    arcAt = Date.now();
    setTimeout(renderDenStrip);
    recoverBests(a);
    arcade = a;
    syncBests();
    if (denBoardFill) denBoardFill();
    renderArcade();
    renderArcSub();
    if (active === "scores") renderScores();
    if (active === "arcade" || active === "sports" || active === "den") renderArcHub(active);
  })["catch"](function () {
    arcBusy = false;
  });
}
var hofCat = "arcade",
  hofOpen = null;
function renderArcade() {
  var box = $("hof");
  if (!box) return;
  document.querySelectorAll("#hof-seg button").forEach(function (b) {
    return b.classList.toggle("on", b.dataset.cat === hofCat);
  });
  box.innerHTML = "";
  var games = arcade && arcade.games;
  var keys = arcOrder().filter(function (k) {
    return hofCat === "mine" ? aBest[k] > 0 : arcCat(k) === hofCat;
  });
  if (hofCat === "mine" && !keys.length) {
    box.appendChild(el("p", "note", "Play any arcade or sports game and your bests show up here."));
    return;
  }
  var secs = function secs(c) {
    return c === "den" ? DEN_SECTIONS.concat([{
      icon: "🃏",
      name: "Card games & more",
      sub: "Play anytime.",
      keys: []
    }]) : ARC_GROUPS[c] || [];
  };
  var parts = (hofCat === "mine" ? ["arcade", "sports", "den"] : [hofCat]).flatMap(function (c) {
    var gs = secs(c),
      placed = new Set(gs.flatMap(function (g) {
        return g.keys;
      })),
      inCat = keys.filter(function (k) {
        return arcCat(k) === c;
      });
    if (!gs.length) return [[null, inCat]];
    return gs.map(function (g, i) {
      return [g, (c === "den" ? g.keys.filter(function (k) {
        return inCat.includes(k);
      }) : inCat.filter(function (k) {
        return g.keys.includes(k);
      })).concat(i === gs.length - 1 ? inCat.filter(function (k) {
        return !placed.has(k);
      }) : [])];
    });
  }).filter(function (x) {
    return x[1].length;
  });
  parts.forEach(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 2),
      g = _ref2[0],
      ks = _ref2[1];
    if (g) {
      var h = el("div", "arc-sec arc-grp");
      h.append(el("span", null, g.icon), el("b", null, g.name), el("small", null, g.sub));
      box.appendChild(h);
    }
    ks.forEach(hofItem);
  });
  function hofItem(k) {
    if (games && games[k] && games[k].daily) return box.appendChild(dailyHof(k, games[k]));
    var g = games && games[k],
      list = g && g.all || [],
      top = list[0];
    var row = el("button", "hof-row" + (hofOpen === k ? " open" : ""));
    var ic = el("span", "gicon");
    ic.appendChild(emo(ARC[k].icon, 24));
    var mid = el("span");
    mid.append(el("b", null, ARC[k].name));
    var myRank = me ? list.findIndex(function (x) {
      return x.id === me.id;
    }) : -1;
    mid.appendChild(el("small", null, aBest[k] ? "You: ".concat(fmtG(k, aBest[k])).concat(myRank >= 0 ? " \xB7 #".concat(myRank + 1) : "") : "You: not played"));
    var ch = el("span", "champ");
    if (top) {
      ch.append(el("b", null, "\uD83D\uDC51 ".concat(top.name)));
      ch.appendChild(el("small", null, fmtG(k, top.n)));
    } else ch.appendChild(el("small", null, arcade ? "No champ yet" : "…"));
    row.append(ic, mid, ch);
    row.addEventListener("click", function () {
      hofOpen = hofOpen === k ? null : k;
      arcTab = k;
      renderArcade();
    });
    box.appendChild(row);
    if (hofOpen === k) {
      var d = el("div", "hof-detail"),
        ol = el("ol", "rank-list");
      if (!list.length) ol.appendChild(el("li", "dim", arcade ? "No scores yet. Be the first." : "Loading…"));
      list.forEach(function (x) {
        var rk = 1 + list.filter(function (y) {
          return betterG(k, y.n, x.n);
        }).length;
        var li = el("li", (rk === 1 ? "lead" : "") + (me && x.id === me.id ? " league-me" : ""));
        li.append(el("span", "rk", rk), el("span", "nm", x.name), el("span", "ct", fmtG(k, x.n)));
        ol.appendChild(li);
      });
      var play = el("button", "pill solid", "\uD83D\uDC36 Play ".concat(ARC[k].name));
      play.dataset.play = k;
      d.append(ol, play);
      box.appendChild(d);
    }
  }
}
function dailyHof(k, g) {
  var wrap = el("div"),
    top = g.week[0],
    mw = g.myWeek;
  var row = el("button", "hof-row" + (hofOpen === k ? " open" : ""));
  var ic = el("span", "gicon");
  ic.appendChild(emo(ARC[k].icon, 24));
  var mid = el("span");
  mid.append(el("b", null, ARC[k].name));
  var wr = mw ? 1 + g.week.filter(function (x) {
    return x.n > mw.n;
  }).length : 0;
  mid.appendChild(el("small", null, mw ? "You: ".concat(mw.n, " this week \xB7 #").concat(wr) : "You: not played this week"));
  var ch = el("span", "champ");
  if (top) {
    ch.append(el("b", null, "\uD83D\uDC51 ".concat(top.name)));
    ch.appendChild(el("small", null, "".concat(top.n, " this week")));
  } else ch.appendChild(el("small", null, "No one yet this week"));
  row.append(ic, mid, ch);
  row.addEventListener("click", function () {
    hofOpen = hofOpen === k ? null : k;
    arcTab = k;
    renderArcade();
  });
  wrap.appendChild(row);
  if (hofOpen === k) {
    var d = el("div", "hof-detail");
    var sect = function sect(title, list, fmt, empty) {
      d.appendChild(el("div", "arc-sec", title));
      var ol = el("ol", "rank-list");
      if (!list.length) ol.appendChild(el("li", "dim", empty));
      list.forEach(function (x, i) {
        var rk = i + 1;
        var li = el("li", (rk === 1 ? "lead" : "") + (me && x.id === me.id ? " league-me" : ""));
        li.append(el("span", "rk", rk), el("span", "nm", x.name), el("span", "ct", fmt(x)));
        ol.appendChild(li);
      });
      d.appendChild(ol);
    };
    sect("Today", (g.today || []).slice(0, 10), function (x) {
      return "".concat(x.n);
    }, "Nobody's played today yet.");
    sect("This week · best 5 days", g.week, function (x) {
      return "".concat(x.n, " \xB7 ").concat(x.days, "d");
    }, "Nobody's played this week yet.");
    sect("All time · average day", g.all, function (x) {
      return x.days >= 5 ? "".concat(x.n, " avg \xB7 ").concat(x.days, "d") : "".concat(x.n, " avg \xB7 ").concat(x.days, "d (needs 5)");
    }, "No scores yet.");
    var play = el("button", "pill solid", "Play ".concat(ARC[k].name));
    play.dataset.play = k;
    d.appendChild(play);
    wrap.appendChild(d);
  }
  return wrap;
}
document.querySelectorAll("#hof-seg button").forEach(function (b) {
  return b.addEventListener("click", function () {
    hofCat = b.dataset.cat;
    hofOpen = null;
    renderArcade();
  });
});
var ARC_BLURB = {
  zoomies: "Tap to fly. Dodge the bones.",
  snake: "Swipe to steer. Eat bones, grow longer.",
  fetch: "Bounce the ball. Smash the treats."
};
var ARC_ORDER = ["unfair", "pede", "cube", "sgroups", "hive", "pips", "sudoku", "euchre", "crib", "crazy", "sevens", "rummy", "skipbo", "solitaire", "topdogs", "leash", "boneball", "mahjong", "party", "pupman", "pupshot", "blumji", "squad", "dig", "mjrush", "mjzen", "trap", "dash", "zoomies", "snake", "fetch", "mad", "drive", "hop", "blocks", "cross", "harvest", "td", "dvz", "pop", "trail", "putt", "putt18", "smash", "jump", "drip", "retro", "seven", "duck", "derby", "dawgball", "kickret", "fg", "hoops", "pks", "tennis", "volley", "punch", "airhockey", "golf", "golf18", "archery", "darts", "bowl", "pool", "swim", "shred"];
var FRESH = {
  bmini: ["new", "2026-12-20"],
  retro: ["new", "2026-12-06"],
  digd: ["new", "2026-12-03"],
  hook: ["upd", "2026-11-26"],
  sevens: ["upd", "2026-11-30"],
  boom: ["new", "2026-11-26"],
  cab: ["upd", "2026-12-06"],
  dash: ["upd", "2026-11-26"],
  blumji: ["upd", "2026-11-26"],
  pupshot: ["upd", "2026-11-26"],
  feud: ["new", "2026-11-26"],
  mad: ["new", "2026-11-14"],
  seven: ["upd", "2026-11-08"],
  scapes: ["new", "2026-11-08"],
  skipbo: ["new", "2026-11-07"],
  rummy: ["upd", "2026-11-07"],
  unfair: ["new", "2026-11-07"],
  pede: ["new", "2026-11-07"],
  cube: ["new", "2026-11-07"],
  fall: ["new", "2026-11-06"],
  cliff: ["new", "2026-11-06"],
  waffle: ["new", "2026-11-04"],
  guess: ["new", "2026-11-04"],
  midi: ["new", "2026-11-04"],
  links: ["new", "2026-11-04"],
  dlords: ["upd", "2026-11-07"],
  dawgball: ["upd", "2026-11-02"]
};
function freshTag(k) {
  var f = FRESH[k];
  if (!f) return null;
  var age = (Date.now() - new Date(f[1] + "T00:00:00").getTime()) / 864e5;
  return age >= 0 && age < 7 ? f[0] : null;
}
function freshEl(k, cls) {
  var t = freshTag(k);
  return t ? el("span", "fresh " + t + (cls ? " " + cls : ""), t === "new" ? "NEW" : "UPDATED") : null;
}
function markFreshHubs() {
  ["arcade", "sports", "den"].forEach(function (cat) {
    var b = document.querySelector('.hub-btn[data-go="' + cat + '"]');
    if (!b) return;
    var old = b.querySelector(".fresh");
    if (old) old.remove();
    var ks = Object.keys(ARC).filter(function (k) {
      return arcCat(k) === cat && freshTag(k) === "new" && (Date.now() - new Date(FRESH[k][1] + "T00:00:00").getTime()) / 864e5 < 3;
    });
    if (ks.length) b.appendChild(el("span", "fresh hub new", "NEW"));
  });
}
var ARC_GROUPS = {
  arcade: [{
    icon: "🕹️",
    name: "Retro Classics",
    sub: "Old-school arcade, Dawg style.",
    keys: ["unfair", "pede", "cube", "pupman", "squad", "dig", "fetch", "blocks", "cross"]
  }, {
    icon: "🏃",
    name: "Run & Jump",
    sub: "Reflexes. Don't crash.",
    keys: ["cab", "mad", "fall", "cliff", "hook", "dash", "drive", "hop", "jump", "zoomies", "snake", "blumji", "pupshot", "harvest"]
  }, {
    icon: "💥",
    name: "Blast & Battle",
    sub: "Shoot, smash, defend.",
    keys: ["boom", "dlords", "smash", "pop", "td", "dvz"]
  }, {
    icon: "🧠",
    name: "Chill & Think",
    sub: "Puzzles, putts and party games.",
    keys: ["trap", "mjrush", "mjzen", "putt", "putt18", "drip", "trail", "party"]
  }],
  sports: [{
    icon: "🏈",
    name: "Ball Games",
    sub: "Football, baseball, hoops, soccer.",
    keys: ["retro", "seven", "fg", "kickret", "dawgball", "derby", "hoops", "pks", "volley"]
  }, {
    icon: "🎯",
    name: "Aim & Accuracy",
    sub: "Steady paws.",
    keys: ["golf", "golf18", "darts", "archery", "bowl", "pool", "duck"]
  }, {
    icon: "🥊",
    name: "Head-to-Head & Racing",
    sub: "Beat the cat. Beat the clock.",
    keys: ["tennis", "airhockey", "punch", "swim", "shred"]
  }]
};
var arcOrder = function arcOrder() {
  return ARC_ORDER.filter(function (k) {
    return ARC[k];
  }).concat(Object.keys(ARC).filter(function (k) {
    return !ARC_ORDER.includes(k);
  }));
};
var arcCat = function arcCat(k) {
  return ARC[k] && ARC[k].cat || "arcade";
};
function renderArcSub() {
  ownLocal();
  ["arcade", "sports", "den"].forEach(function (cat) {
    var n = aDares.filter(function (d) {
        return ARC[d.game] && arcCat(d.game) === cat;
      }).length,
      total = arcOrder().filter(function (k) {
        return arcCat(k) === cat;
      }).length;
    var txt = n ? "\uD83C\uDFAF ".concat(n, " dare").concat(n > 1 ? "s" : "") : "".concat(total, " games");
    if (cat === "den" && !n) {
      var ks = DEN_PUZ.filter(function (k) {
          return ARC[k];
        }),
        d = ks.filter(function (k) {
          return denStatus(k)[1];
        }).length;
      txt = d ? "".concat(d, " of ").concat(ks.length, " done today") : "".concat(ks.length, " new puzzles today");
    }
    if ($("sub-" + cat)) $("sub-" + cat).textContent = txt;
  });
}
var FEUD_END = "2026-11-28",
  FEUD_ON = KEY <= FEUD_END;
var BONUS_END = "2026-12-21",
  BONUS_ON = KEY <= BONUS_END;
var DEN_SECTIONS = [{
  icon: "✏️",
  name: "Words",
  sub: "Crosswords, chains and word hunts.",
  keys: (FEUD_ON ? ["feud"] : []).concat(BONUS_ON ? ["bmini"] : [], ["links", "scapes", "digd", "waffle", "midi", "guess", "sgroups", "hive"])
}, {
  icon: "🧩",
  name: "Logic",
  sub: "Numbers, grids and paths.",
  compact: true,
  keys: ["leash", "topdogs", "mahjong", "pips", "sudoku", "boneball"]
}];
var DEN_PUZ = DEN_SECTIONS.flatMap(function (g) {
  return g.keys;
});
function denRec(k, d) {
  return me ? store.get("bdd:den:" + k + ":" + KEY + (d === undefined ? "" : ":" + d) + ":" + me.id) : null;
}
function denStatus(k) {
  if (k === "sgroups") {
    var r = denRec(k);
    return r && r.done ? ["Done", true, r.score ? "Solved \xB7 ".concat(r.score, " pts") : "Done for today"] : r && r.order ? ["Continue", false, "In progress"] : ["Play", false, null];
  }
  if (k === "midi") {
    var _r = denRec(k);
    return _r && _r.done ? ["Done", true, _r.score ? "Solved \xB7 ".concat(_r.score, " pts") : "Done for today"] : _r && _r.fill && _r.fill.some(Boolean) ? ["Continue", false, "In progress"] : ["Play", false, null];
  }
  if (k === "waffle") {
    var _r2 = denRec(k);
    return _r2 && _r2.done ? ["Done", true, _r2.score ? "".concat(_r2.won ? "Fixed" : "Out of swaps", " \xB7 ").concat(_r2.score, " pts") : "Done for today"] : _r2 && _r2.used ? ["Continue", false, "".concat(15 - _r2.used, " swaps left")] : ["Play", false, null];
  }
  if (k === "scapes") {
    var _r3 = denRec(k);
    return _r3 && _r3.done ? ["Done", true, _r3.score ? "Filled \xB7 ".concat(_r3.score, " pts") : "Done for today"] : _r3 && _r3.found && _r3.found.length ? ["Continue", false, "".concat(_r3.found.length, " of ").concat(_r3.n, " words")] : ["Play", false, null];
  }
  if (k === "digd") {
    var _r4 = denRec(k);
    return _r4 && _r4.done ? ["Done", true, _r4.score != null ? "Dug ".concat(_r4.score, " ft") : "Done for today"] : _r4 && _r4.ans && _r4.ans.length ? ["Continue", false, "".concat(_r4.ans.length, " of 7 prompts")] : ["Play", false, null];
  }
  if (k === "guess") {
    var _r5 = denRec(k);
    return _r5 && _r5.done ? ["Done", true, _r5.score ? "".concat(_r5.won ? "Got it" : "Missed", " \xB7 ").concat(_r5.score, " pts") : "Done for today"] : _r5 && _r5.guesses && _r5.guesses.length ? ["Continue", false, "".concat(_r5.guesses.length, " of 15 guesses")] : ["Play", false, null];
  }
  if (k === "links") {
    var _r6 = denRec(k);
    return _r6 && _r6.done ? ["Done", true, _r6.score ? "Linked \xB7 ".concat(_r6.score, " pts") : "Done for today"] : _r6 && _r6.rev ? ["Continue", false, "In progress"] : ["Play", false, null];
  }
  if (k === "hive") {
    var _r7 = denRec(k);
    return _r7 && _r7.found && _r7.found.length ? ["Continue", false, "".concat(_r7.score, " pts \xB7 ").concat(_r7.found.length, " words")] : ["Play", false, null];
  }
  if (k !== "pips" && k !== "sudoku") {
    var _r8 = denRec(k);
    return _r8 && _r8.done ? ["Done", true, _r8.score ? "Solved \xB7 ".concat(_r8.score, " pts") : "Done for today"] : _r8 && _r8.el ? ["Continue", false, "In progress"] : ["Play", false, null];
  }
  var n = [0, 1, 2].filter(function (d) {
    var r = denRec(k, d);
    return r && r.done;
  }).length;
  return n === 3 ? ["Done", true, "All 3 solved"] : n ? ["Continue", false, "".concat(n, " of 3 solved")] : ["Play", false, null];
}
var DEN_ICONS = {
  feud: [5, 14.5, 24].map(function (y, i) {
    return "<rect x=\"4\" y=\"".concat(y, "\" width=\"28\" height=\"7.5\" rx=\"2.5\" fill=\"").concat(i === 1 ? "#e9b949" : "#1f3a8a", "\"/>");
  }).join(""),
  midi: '<rect x="3" y="3" width="30" height="30" rx="2" fill="var(--ink)"/>' + [[0, 0], [1, 0], [2, 0], [4, 0], [0, 1], [2, 1], [3, 1], [4, 1], [0, 2], [1, 2], [3, 2], [4, 2], [0, 3], [1, 3], [2, 3], [4, 3], [1, 4], [2, 4], [3, 4], [4, 4]].map(function (_ref3) {
    var _ref4 = _slicedToArray(_ref3, 2),
      x = _ref4[0],
      y = _ref4[1];
    return "<rect x=\"".concat(4.5 + x * 5.6, "\" y=\"").concat(4.5 + y * 5.6, "\" width=\"4.6\" height=\"4.6\" fill=\"var(--bg)\"/>");
  }).join(""),
  waffle: [0, 1, 2, 3, 4].flatMap(function (y) {
    return [0, 1, 2, 3, 4].filter(function (x) {
      return !(x % 2 && y % 2);
    }).map(function (x) {
      return "<rect x=\"".concat(3 + x * 6.2, "\" y=\"").concat(3 + y * 6.2, "\" width=\"5.2\" height=\"5.2\" rx=\"1\" fill=\"").concat((x + y * 3) % 4 ? "var(--hit)" : "var(--near)", "\"/>");
    });
  }).join(""),
  links: '<path d="M18 9v18" stroke="var(--ink)" stroke-width="2.5"/>' + [3, 14, 25].map(function (y, i) {
    return "<rect x=\"6\" y=\"".concat(y, "\" width=\"24\" height=\"8\" rx=\"4\" fill=\"").concat(i === 1 ? "var(--near)" : "var(--hit)", "\"/>");
  }).join(""),
  scapes: '<circle cx="18" cy="18" r="14" fill="none" stroke="var(--ink)" stroke-width="2.5"/>' + [[18, 9], [10, 22], [26, 22]].map(function (_ref5) {
    var _ref6 = _slicedToArray(_ref5, 2),
      x = _ref6[0],
      y = _ref6[1];
    return "<circle cx=\"".concat(x, "\" cy=\"").concat(y, "\" r=\"3.6\" fill=\"var(--st-span)\"/>");
  }).join("") + '<path d="M18 9L10 22L26 22" stroke="var(--st-span)" stroke-width="2" fill="none"/>',
  hive: [[18, 18, "var(--g0)"], [18, 6.5, "var(--ink)"], [28, 12.2, "var(--ink)"], [28, 23.8, "var(--ink)"], [18, 29.5, "var(--ink)"], [8, 23.8, "var(--ink)"], [8, 12.2, "var(--ink)"]].map(function (_ref7) {
    var _ref8 = _slicedToArray(_ref7, 3),
      x = _ref8[0],
      y = _ref8[1],
      f = _ref8[2];
    return "<polygon points=\"".concat([0, 1, 2, 3, 4, 5].map(function (a) {
      return (x + 5.6 * Math.cos(a * Math.PI / 3)).toFixed(1) + "," + (y + 5.6 * Math.sin(a * Math.PI / 3)).toFixed(1);
    }).join(" "), "\" fill=\"").concat(f, "\" ").concat(f === "var(--ink)" ? 'opacity=".55"' : "", "/>");
  }).join(""),
  digd: '<rect x="3" y="3" width="30" height="30" rx="4" fill="#8a5a2e"/><rect x="3" y="3" width="30" height="8" rx="4" fill="#7cb342"/><rect x="3" y="23" width="30" height="10" rx="4" fill="#55351c"/><g transform="rotate(-25 18 22)"><rect x="11" y="20.5" width="14" height="3" fill="#f3ead8"/><circle cx="11" cy="20.5" r="2.4" fill="#f3ead8"/><circle cx="11" cy="23.5" r="2.4" fill="#f3ead8"/><circle cx="25" cy="20.5" r="2.4" fill="#f3ead8"/><circle cx="25" cy="23.5" r="2.4" fill="#f3ead8"/></g>',
  guess: '<circle cx="18" cy="18" r="15" fill="#5b8def"/><circle cx="18" cy="18" r="10.5" fill="#e9b949"/><circle cx="18" cy="18" r="6" fill="#e5603f"/><circle cx="18" cy="18" r="2" fill="var(--bg)"/>',
  sgroups: [[3, 3, "var(--g0)"], [19, 3, "var(--g1)"], [3, 19, "var(--g2)"], [19, 19, "var(--g3)"]].map(function (_ref9) {
    var _ref0 = _slicedToArray(_ref9, 3),
      x = _ref0[0],
      y = _ref0[1],
      f = _ref0[2];
    return "<circle cx=\"".concat(x + 7, "\" cy=\"").concat(y + 7, "\" r=\"7\" fill=\"").concat(f, "\"/>");
  }).join(""),
  sudoku: '<rect x="3" y="3" width="30" height="30" rx="3" fill="none" stroke="var(--ink)" stroke-width="2.2"/><path d="M13 3v30M23 3v30M3 13h30M3 23h30" stroke="var(--ink)" stroke-width="1.2" opacity=".6"/>' + [[8, 11, "5"], [28, 11, "1"], [18, 21, "9"], [8, 31, "3"], [28, 31, "7"]].map(function (_ref1) {
    var _ref10 = _slicedToArray(_ref1, 3),
      x = _ref10[0],
      y = _ref10[1],
      t = _ref10[2];
    return "<text x=\"".concat(x, "\" y=\"").concat(y, "\" font-size=\"8.5\" font-weight=\"800\" text-anchor=\"middle\" fill=\"var(--ink)\" font-family=\"sans-serif\">").concat(t, "</text>");
  }).join(""),
  pips: '<rect x="4" y="10" width="28" height="16" rx="3" fill="var(--ink)"/><path d="M18 12v12" stroke="var(--bg)" stroke-width="1.5"/>' + [[9, 15], [13, 21], [11, 18], [23, 15], [27, 15], [23, 21], [27, 21]].map(function (_ref11) {
    var _ref12 = _slicedToArray(_ref11, 2),
      x = _ref12[0],
      y = _ref12[1];
    return "<circle cx=\"".concat(x, "\" cy=\"").concat(y, "\" r=\"1.7\" fill=\"var(--bg)\"/>");
  }).join(""),
  topdogs: [[0, 0, "var(--g2)"], [1, 0, "var(--g2)"], [2, 0, "var(--g0)"], [0, 1, "var(--g3)"], [1, 1, "var(--g1)"], [2, 1, "var(--g0)"], [0, 2, "var(--g3)"], [1, 2, "var(--g1)"], [2, 2, "var(--g1)"]].map(function (_ref13) {
    var _ref14 = _slicedToArray(_ref13, 3),
      x = _ref14[0],
      y = _ref14[1],
      f = _ref14[2];
    return "<rect x=\"".concat(3 + x * 10.2, "\" y=\"").concat(3 + y * 10.2, "\" width=\"9.6\" height=\"9.6\" fill=\"").concat(f, "\"/>");
  }).join("") + [[0, 0], [2, 1], [1, 2]].map(function (_ref15) {
    var _ref16 = _slicedToArray(_ref15, 2),
      x = _ref16[0],
      y = _ref16[1];
    return "<circle cx=\"".concat(7.8 + x * 10.2, "\" cy=\"").concat(7.8 + y * 10.2, "\" r=\"2.6\" fill=\"var(--g-ink)\"/>");
  }).join(""),
  leash: '<path d="M7 7h22v7.3H7v7.4h22V29H7" stroke="var(--hit)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="7" r="4" fill="var(--ink)"/><circle cx="7" cy="29" r="4" fill="var(--ink)"/>',
  boneball: [[0, 0, 1], [1, 0, 0], [0, 1, 0], [1, 1, 1]].map(function (_ref17) {
    var _ref18 = _slicedToArray(_ref17, 3),
      x = _ref18[0],
      y = _ref18[1],
      b = _ref18[2];
    return b ? "<circle cx=\"".concat(10 + x * 16, "\" cy=\"").concat(10 + y * 16, "\" r=\"6\" fill=\"#c8dc3c\"/>") : "<g transform=\"translate(".concat(10 + x * 16, " ").concat(10 + y * 16, ") rotate(-35)\"><rect x=\"-6\" y=\"-1.8\" width=\"12\" height=\"3.6\" fill=\"var(--ink)\"/><circle cx=\"-6\" cy=\"-1.8\" r=\"2.2\" fill=\"var(--ink)\"/><circle cx=\"-6\" cy=\"1.8\" r=\"2.2\" fill=\"var(--ink)\"/><circle cx=\"6\" cy=\"-1.8\" r=\"2.2\" fill=\"var(--ink)\"/><circle cx=\"6\" cy=\"1.8\" r=\"2.2\" fill=\"var(--ink)\"/></g>");
  }).join(""),
  mahjong: [[10, 4, "var(--g2)"], [4, 12, "var(--g-tile)"], [16, 12, "var(--g-tile)"]].map(function (_ref19) {
    var _ref20 = _slicedToArray(_ref19, 3),
      x = _ref20[0],
      y = _ref20[1],
      f = _ref20[2];
    return "<rect x=\"".concat(x, "\" y=\"").concat(y, "\" width=\"15\" height=\"20\" rx=\"2.5\" fill=\"").concat(f, "\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/>");
  }).join("") + '<circle cx="11.5" cy="22" r="3" fill="none" stroke="#e5603f" stroke-width="1.6"/><path d="M23.5 18v8" stroke="var(--hit)" stroke-width="2"/>'
};
function denIcon(k, px) {
  if (!DEN_ICONS[k]) return emo(ARC[k].icon, px);
  var sp = document.createElement("span");
  sp.className = "den-svg";
  sp.style.width = sp.style.height = px + "px";
  sp.innerHTML = "<svg viewBox=\"0 0 36 36\" width=\"".concat(px, "\" height=\"").concat(px, "\" aria-hidden=\"true\">").concat(DEN_ICONS[k], "</svg>");
  return sp;
}
var denName = function denName(k) {
  return ARC[k] ? ARC[k].name.replace(/^The /, "") : k;
};
function myDenScore(k) {
  if (!me) return 0;
  if (k === "pips" || k === "sudoku") return Math.max.apply(Math, [0].concat(_toConsumableArray([0, 1, 2].map(function (d) {
    var r = denRec(k, d);
    return r && r.done && r.score || 0;
  }))));
  var r = denRec(k);
  return r && (r.done || k === "hive") && r.score || 0;
}
function denToday() {
  var pts = {},
    names = {};
  DEN_PUZ.forEach(function (k) {
    var list = (arcade && arcade.games && arcade.games[k] && arcade.games[k].today || []).map(function (x) {
      return {
        id: x.id,
        name: x.name,
        n: x.n,
        at: x.at || Infinity
      };
    });
    var mine = myDenScore(k);
    if (me && mine > 0) {
      var m = list.find(function (x) {
        return x.id === me.id;
      });
      if (!m) list.push({
        id: me.id,
        name: me.name,
        n: mine,
        at: Infinity
      });else m.n = Math.max(m.n, mine);
    }
    list.forEach(function (x) {
      names[x.id] = x.name;
      var better = list.filter(function (o) {
        return o.n > x.n;
      }).length;
      (pts[x.id] = pts[x.id] || []).push([k, Math.max(1, 5 - better), better + 1, x.at]);
    });
  });
  return Object.keys(pts).map(function (id) {
    var sum = function sum(l) {
        return l.reduce(function (a, x) {
          return a + x[1];
        }, 0);
      },
      p = pts[id].sort(function (a, b) {
        return b[1] - a[1] || (a[3] === b[3] ? 0 : a[3] < b[3] ? -1 : 1);
      }).slice(0, 4);
    return {
      id: id,
      name: me && id === me.id ? me.name : names[id],
      n: sum(p),
      all: sum(pts[id]),
      at: Math.max.apply(Math, _toConsumableArray(p.map(function (x) {
        return x[3];
      }))),
      picks: p
    };
  }).sort(function (a, b) {
    return b.n - a.n || b.all - a.all || (a.at === b.at ? a.id < b.id ? -1 : 1 : a.at < b.at ? -1 : 1);
  }).map(function (x, i) {
    return Object.assign(x, {
      pl: i + 1
    });
  });
}
var ordinal = function ordinal(n) {
  return n + (n % 100 > 10 && n % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
};
var placeOf = function placeOf(list, id) {
  var x = list.find(function (y) {
    return y.id === id;
  });
  return x ? list.filter(function (y) {
    return y.n > x.n;
  }).length + 1 : 0;
};
function renderDen4() {
  var box = $("den4");
  if (!box) return;
  box.innerHTML = "";
  var stale = !arcade || arcBusy && Date.now() - arcAt > 60000;
  box.classList.toggle("stale", stale);
  var list = denToday(),
    mine = me && list.find(function (x) {
      return x.id === me.id;
    }),
    picks = mine ? mine.picks : [];
  var head = el("div", "d4-head");
  head.append(el("b", null, "Your Den Four"), el("small", null, "Best 4 puzzles count"));
  box.appendChild(head);
  var slots = el("div", "d4-slots");
  for (var i = 0; i < 4; i++) {
    var p = picks[i],
      s = el("span", "d4-slot" + (p ? " on" : ""));
    s.append(el("small", null, p ? denName(p[0]) : "open"), el("b", null, p ? "+" + p[1] : "–"));
    slots.appendChild(s);
  }
  box.appendChild(slots);
  var foot = el("div", "d4-foot"),
    lead = list[0];
  if (mine) {
    var pl = mine.pl,
      next = list[1];
    foot.appendChild(el("span", "d4-rank" + (pl === 1 ? " top" : ""), "".concat(pl === 1 ? "👑 " : "").concat(ordinal(pl), " today \xB7 ").concat(mine.n, " pts")));
    if (pl > 1 && lead.n === mine.n) foot.appendChild(el("span", "d4-lead", (lead.all > mine.all ? "".concat(lead.name, " has the tiebreak, ").concat(lead.all, " to ").concat(mine.all, ".") : "".concat(lead.name, " got there first.")) + " Play another to pass them."));else if (pl === 1 && next && next.n === mine.n) foot.appendChild(el("span", "d4-lead", mine.all > next.all ? "Tiebreak over ".concat(next.name, ", ").concat(mine.all, " to ").concat(next.all) : "Tied with ".concat(next.name, ", you got there first")));else if (pl > 1) foot.appendChild(el("span", "d4-lead", "".concat(lead.name, " leads with ").concat(lead.n)));else if (picks.length < 4) foot.appendChild(el("span", "d4-lead", "".concat(4 - picks.length, " more puzzle").concat(picks.length === 3 ? "" : "s", " can count")));
  } else foot.appendChild(el("span", "d4-lead", lead ? "".concat(lead.name, " leads with ").concat(lead.n, ". Play any puzzle to get on the board.") : "Nobody's on the board yet. Play any puzzle to start it."));
  if (stale) {
    foot.innerHTML = "";
    foot.appendChild(el("span", "d4-lead", "Updating the board…"));
  }
  foot.appendChild(el("span", "d4-go", "›"));
  box.appendChild(foot);
}
function openDenBoard(tab) {
  tab = tab || "today";
  var seg = el("div", "seg d4-seg"),
    body = el("div", "d4-body");
  [["today", "Today"], ["week", "Week"], ["spec", "Specialists"]].forEach(function (_ref21) {
    var _ref22 = _slicedToArray(_ref21, 2),
      k = _ref22[0],
      l = _ref22[1];
    var b = el("button", k === tab ? "on" : "", l);
    b.addEventListener("click", function () {
      tab = k;
      _toConsumableArray(seg.children).forEach(function (c) {
        return c.classList.toggle("on", c === b);
      });
      fill();
    });
    seg.appendChild(b);
  });
  var row = function row(i, id, name, n, extra, lead) {
    var li = el("li", (me && id === me.id ? "me " : "") + (lead ? "lead" : "")),
      nm = el("button", "nm", name);
    nm.dataset.card = id;
    nm.style.textAlign = "left";
    li.append(el("span", "rk", i), nm);
    if (extra) li.appendChild(el("span", "d4-picks", extra));
    li.appendChild(el("span", "ct", n));
    return li;
  };
  var fill = function fill() {
    body.innerHTML = "";
    var ol = el("ol", "rank-list pboard");
    body.appendChild(ol);
    if (tab === "today") {
      var list = denToday();
      if (!list.length) ol.appendChild(el("li", "dim", "Nobody's on the board yet today."));
      list.forEach(function (x) {
        var tied = list.some(function (y) {
          return y !== x && y.n === x.n;
        });
        ol.appendChild(row(x.pl, x.id, x.name, x.n, (tied ? "Tiebreak ".concat(x.all, " \xB7 ") : "") + x.picks.map(function (p) {
          return denName(p[0]);
        }).join(" · "), x.pl === 1));
      });
      body.appendChild(el("p", "sub d4-how", "Every Den puzzle ranks the crew: 5 points for 1st, 4 for 2nd, 3, 2, and 1 just for finishing. Your best 4 count, so pick your favorites. One winner a day: if it's tied, the most points across every Den puzzle you played wins, so a 5th or 6th puzzle can break it. Still tied, first to finish their four wins."));
    } else if (tab === "week") {
      var _list = arcade && arcade.den && arcade.den.week || [];
      if (!_list.length) ol.appendChild(el("li", "dim", arcade && arcade.den ? "No Den points yet this week." : "Loading the week…"));
      _list.forEach(function (x) {
        var pl = placeOf(_list, x.id);
        ol.appendChild(row(pl, x.id, x.name, x.n, "".concat(x.days, " day").concat(x.days === 1 ? "" : "s"), pl === 1));
      });
      body.appendChild(el("p", "sub d4-how", "Your best 5 days this week, like the league. Resets Monday."));
    } else {
      DEN_PUZ.filter(function (k) {
        return ARC[k];
      }).forEach(function (k) {
        var g = arcade && arcade.games && arcade.games[k],
          top = g && g.week && g.week[0];
        var li = el("li", top && me && top.id === me.id ? "me" : ""),
          ic = el("span", "d4-ic");
        ic.appendChild(denIcon(k, 22));
        var nm = el("span", "nm", denName(k));
        li.append(ic, nm);
        if (top) {
          var who = el("button", "d4-who", "👑 " + top.name);
          who.dataset.card = top.id;
          li.appendChild(who);
        } else li.appendChild(el("span", "ct", "—"));
        ol.appendChild(li);
      });
      body.appendChild(el("p", "sub d4-how", "This week's best at each puzzle (best 5 days). Each puzzle's full board is under 📊 at the top of The Den."));
    }
  };
  fill();
  denBoardFill = fill;
  openModal([el("h2", null, "Den board"), seg, body], function () {
    denBoardFill = null;
  });
  if (Date.now() - arcAt > 20000) refreshArcade(true);
}
function den4Note(game) {
  var list = denToday(),
    mine = me && list.find(function (x) {
      return x.id === me.id;
    });
  if (!mine) return "";
  var p = mine.picks.find(function (x) {
      return x[0] === game;
    }),
    pl = mine.pl;
  return (p ? "Den Four +".concat(p[1], " \xB7 ").concat(ordinal(p[2]), " on this one") : "Not in your Den Four yet") + " \xB7 ".concat(ordinal(pl), " today (").concat(mine.n, " pts)");
}
var DEN_PAIRS = {
  five: ["waffle", "guess"],
  groups: ["sgroups", "links", "digd"],
  mini: ["midi"],
  strands: ["scapes", "hive"]
};
var DEN_PITCH = {
  waffle: "Liked Five? Try Waffle",
  guess: "Liked Five? Try Guess",
  sgroups: "Liked Groups? Try Sports Groups",
  links: "Liked Groups? Try Links",
  digd: "Liked Groups? Try Dig",
  midi: "Liked the Mini? Try The Midi",
  scapes: "Liked Strands? Try Scapes",
  hive: "Liked Strands? Try Hive"
};
var DEN_WHY = {
  waffle: "Swap letters to fix six words",
  guess: "Hot or cold, find the pick",
  sgroups: "Groups, sports edition",
  links: "Link a chain of compound words",
  digd: "Name the rare answers",
  midi: "A bigger 7×7 crossword",
  scapes: "Swipe letters to fill a crossword",
  hive: "Make words from 7 letters"
};
function denPairEl(game) {
  var k = (DEN_PAIRS[game] || []).find(function (x) {
    return ARC[x] && !denStatus(x)[1];
  });
  if (!k) return null;
  var b = el("button", "den-pair"),
    ic = el("span", "dp-ic");
  ic.appendChild(denIcon(k, 24));
  var tx = el("span", "dp-tx");
  tx.append(el("b", null, DEN_PITCH[k]), el("small", null, DEN_WHY[k]));
  b.append(ic, tx, el("span", "dp-go", "Play"));
  b.addEventListener("click", function () {
    closeModal();
    playGame(k);
  });
  return b;
}
var DEN_TEASE = ["midi", "waffle", "links"];
function denPeople() {
  var ids = {};
  DEN_PUZ.forEach(function (k) {
    return (arcade && arcade.games && arcade.games[k] && arcade.games[k].today || []).forEach(function (x) {
      if (!me || x.id !== me.id) ids[x.id] = x.name;
    });
  });
  return Object.values(ids);
}
var FEUD_SURVEY_END = "2026-11-28";
var FEUD_QS = ["Besides the turkey, name something that gets stuffed on Thanksgiving.", "Name the person most likely to fall asleep on the couch before the pie comes out.", "Name an excuse people use to get out of doing the dishes.", "Name a dish that shows up every year even though nobody asked for it.", "Name something the dog is hoping falls off the table."];
var feudSvKey = function feudSvKey() {
  return "bdd:feudsv:" + (me ? me.id : "");
};
function renderFeudSurvey() {
  var b = $("feud-survey");
  if (!b) return;
  b.hidden = !(me && KEY <= FEUD_SURVEY_END && !store.get(feudSvKey()));
  if (b.hidden) return;
  b.innerHTML = "";
  var tx = el("span", "ds-tx");
  tx.append(el("b", null, "🦃 Crew Survey"), el("span", "ds-sub", "5 quick questions. Your answers build Sunday's Feud."));
  b.append(tx, el("span", "ds-chev", "›"));
}
function openFeudSurvey() {
  var ins = FEUD_QS.map(function (q, i) {
    var lab = el("label", "fs-q"),
      inp = el("input", "fs-in");
    inp.type = "text";
    inp.maxLength = 40;
    inp.autocomplete = "off";
    inp.enterKeyHint = i < 4 ? "next" : "send";
    lab.append(el("span", null, "".concat(i + 1, ". ").concat(q)), inp);
    return {
      lab: lab,
      inp: inp
    };
  });
  var go = el("button", "pill solid", "Lock in my answers"),
    msg = el("p", "note center");
  var send = function send() {
    var a = ins.map(function (x) {
        return x.inp.value.trim();
      }),
      miss = a.findIndex(function (x) {
        return !x;
      });
    if (miss >= 0) {
      msg.textContent = "Answer all 5 first.";
      ins[miss].inp.focus();
      return;
    }
    go.disabled = true;
    msg.textContent = "Sending…";
    var done = function done() {
      store.set(feudSvKey(), 1);
      closeModal();
      renderFeudSurvey();
      toast("Locked in! See your answers on Sunday's Feud 🦃", 2400);
    };
    API("sendFeudSurvey", me.id, a).then(done)["catch"](function (e) {
      if (/already answered/.test(errMsg(e))) return done();
      go.disabled = false;
      msg.textContent = /Unknown call/.test(errMsg(e)) ? "The survey is still warming up. Try again in a few minutes." : errMsg(e);
    });
  };
  ins.forEach(function (x, i) {
    return x.inp.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      if (i < 4) ins[i + 1].inp.focus();else send();
    });
  });
  go.addEventListener("click", send);
  openModal([el("h2", null, "Crew Survey"), el("p", "sub", "One short answer each, first thing that comes to mind. Nobody sees who said what. Open through Saturday.")].concat(ins.map(function (x) {
    return x.lab;
  }), [go, msg]));
}
if ($("feud-survey")) $("feud-survey").addEventListener("click", openFeudSurvey);
function renderDenStrip() {
  renderFeudSurvey();
  var b = $("den-strip");
  if (!b) return;
  b.innerHTML = "";
  if (!arcade && me && !arcBusy) setTimeout(function () {
    if (!arcade) refreshArcade(true);
  }, 1200);
  var ks = DEN_PUZ.filter(function (k) {
      return ARC[k];
    }),
    done = ks.filter(function (k) {
      return denStatus(k)[1];
    }).length;
  var all4 = [fiveDone(), groupsDone(), S.strands.done, S.mini.done].every(Boolean);
  var ppl = denPeople(),
    lead = arcade ? denToday()[0] : null;
  var social = ppl.length ? ppl.length === 1 ? "".concat(ppl[0], " played today") : "".concat(ppl[0], " + ").concat(ppl.length - 1, " played today") : "";
  var icons = el("span", "ds-icons");
  DEN_TEASE.forEach(function (k) {
    var i = el("span", "ds-ic");
    i.appendChild(denIcon(k, all4 ? 22 : 18));
    icons.appendChild(i);
  });
  b.classList.toggle("big", all4 && done < ks.length);
  if (all4 && done < ks.length) {
    b.append(el("small", "ds-kicker", "That's all 4 ✓  Want more?"), el("b", null, "".concat(ks.length - done, " more daily puzzle").concat(ks.length - done === 1 ? "" : "s", " in The Den")));
    var line = lead && (!me || lead.id !== me.id) ? "\uD83D\uDC51 ".concat(lead.name, " leads today").concat(ppl.length > 1 ? " \xB7 ".concat(ppl.length, " friends played") : "") : social || "Same idea as the four: crosswords, word chains, logic grids.";
    b.appendChild(el("span", "ds-sub", line));
    var row = el("span", "ds-row");
    row.append(icons, el("span", "ds-go", done ? "Back to the Den" : "Open the Den"));
    b.appendChild(row);
  } else {
    var tx = el("span", "ds-tx");
    tx.append(el("b", null, "The Den"), el("span", "ds-sub", [done ? "".concat(done, " of ").concat(ks.length, " done") : "".concat(ks.length, " more daily puzzles"), social].filter(Boolean).join(" · ")));
    b.append(icons, tx, el("span", "ds-chev", "›"));
  }
}
function renderDenPuz() {
  var box = $("den-puz");
  if (!box) return;
  box.innerHTML = "";
  if (arcade && Date.now() - arcAt > 60000) refreshArcade(true);
  renderDen4();
  var ci = 0;
  DEN_SECTIONS.forEach(function (sec) {
    var keys = sec.keys.filter(function (k) {
      return ARC[k];
    });
    if (!keys.length) return;
    var h = el("div", "arc-sec arc-grp den-sec");
    h.append(el("span", null, sec.icon), el("b", null, sec.name), el("small", null, sec.sub));
    box.appendChild(h);
    var rows = keys.map(function (k, i) {
      return {
        k: k,
        i: i,
        st: denStatus(k),
        ci: ci++,
        hot: freshTag(k) === "new" ? 1 : 0
      };
    }).sort(function (x, y) {
      return y.hot - x.hot || x.i - y.i;
    });
    var big = 0;
    rows.filter(function (r) {
      return !r.st[1];
    }).concat(rows.filter(function (r) {
      return r.st[1];
    })).forEach(function (_ref23) {
      var k = _ref23.k,
        st = _ref23.st,
        ci = _ref23.ci;
      var _st = _slicedToArray(st, 3),
        label = _st[0],
        done = _st[1],
        line = _st[2],
        td = arcade && arcade.games && arcade.games[k] && arcade.games[k].today;
      var compact = !done && (sec.compact || big++ >= 4);
      var b = el("button", "gcard c-den" + ci % 7 + (done ? " gdone" : compact ? " gcompact" : ""));
      b.dataset.play = k;
      var ic = el("span", "gicon den");
      ic.appendChild(denIcon(k, done || compact ? 24 : 34));
      var tx = el("span", "gtext");
      var nm = el("b", null, ARC[k].name),
        fr = freshEl(k, "inline");
      if (fr && !done) nm.appendChild(fr);
      tx.append(nm, el("span", "gsub", line || ARC[k].blurb.replace(/^Daily: (.)/, function (m, ch) {
        return ch.toUpperCase();
      }).replace(/\.$/, "")));
      var n = (td || []).length + (me && myDenScore(k) > 0 && !(td || []).some(function (x) {
        return x.id === me.id;
      }) ? 1 : 0);
      var meta = [!done && td && td[0] && !(me && td[0].id === me.id) ? "\uD83D\uDC51 ".concat(td[0].name) : "", n ? "".concat(n, " played") : ""].filter(Boolean).join(" · ");
      if (meta && !done) tx.appendChild(el("span", "gmeta", meta));
      b.append(ic, tx, el("span", "gstat" + (done ? " done" : ""), done ? "✓" : label));
      box.appendChild(b);
    });
  });
}
function puzzleResults(game, info) {
  var nodes = [el("h2", null, info.title || ARC[game].name)];
  if (info.sub) nodes.push(el("p", "sub", info.sub));
  if (info.grid) nodes.push(el("div", "preview pshare", info.grid));
  var d4 = DEN_PUZ.includes(game) ? el("p", "d4-note", den4Note(game)) : null;
  if (d4) {
    d4.hidden = !d4.textContent;
    nodes.push(d4);
  }
  nodes.push(el("h3", null, "Today's leaderboard"));
  var ol = el("ol", "rank-list pboard");
  nodes.push(ol);
  var fill = function fill() {
    ol.innerHTML = "";
    var list = (arcade && arcade.games && arcade.games[game] && arcade.games[game].today || []).slice();
    if (me && info.score > 0) {
      var m = list.find(function (x) {
        return x.id === me.id;
      });
      if (!m) list.push({
        id: me.id,
        name: me.name,
        n: info.score
      });else if (info.score > m.n) m.n = info.score;
    }
    list.sort(function (a, b) {
      return b.n - a.n;
    });
    if (!list.length) ol.appendChild(el("li", "dim", "Nobody's on the board yet today."));
    list.slice(0, 10).forEach(function (x, i) {
      var li = el("li", me && x.id === me.id ? "me" : "");
      var nm = el("button", "nm", x.name);
      nm.dataset.card = x.id;
      nm.style.textAlign = "left";
      li.append(el("span", "rk", i + 1), nm, el("span", "ct", "".concat(x.n, " pts")));
      ol.appendChild(li);
    });
    if (d4) {
      d4.textContent = den4Note(game);
      d4.hidden = !d4.textContent;
    }
  };
  fill();
  if (info.next) {
    var nb = el("button", "pill solid", info.next.label);
    nb.addEventListener("click", function () {
      closeModal();
      info.next.go();
    });
    nodes.push(nb);
  }
  var back = el("button", info.next ? "pill" : "pill solid", "Back to The Den");
  back.addEventListener("click", function () {
    closeModal();
    show("den");
  });
  nodes.push(back);
  if (info.share) {
    var share = el("button", "pill", "Copy results"),
      ta = el("textarea", "copybox");
    ta.rows = 5;
    ta.readOnly = true;
    ta.hidden = true;
    share.addEventListener("click", function () {
      return copy(info.share + (APP_URL ? "\n" + APP_URL : ""), ta);
    });
    nodes.push(share, ta);
  }
  openModal(nodes);
  return fill;
}
$("g-help").addEventListener("click", function () {
  if (!G.def) return;
  openModal([el("h2", null, "How to play " + G.def.name), el("p", "sub", G.def.how)]);
});
var ARC_PAIRS = {
  golf: {
    name: "Dawg Golf",
    blurb: "9 or 18 holes. Mind the wind.",
    keys: ["golf", "golf18"],
    opts: ["Front nine · par 36", "Full 18 · par 74"]
  },
  putt: {
    name: "Putt Pup",
    blurb: "Backyard mini golf, 9 or 18.",
    keys: ["putt", "putt18"],
    opts: ["9 holes", "The full 18"]
  },
  mjrush: {
    name: "Endless Mahjong",
    blurb: "Tile matching, timed or chill.",
    keys: ["mjrush", "mjzen"],
    opts: ["Rush · race the clock", "Zen · no clock"]
  }
};
var ARC_PAIR_SECOND = {
  golf18: "golf",
  putt18: "putt",
  mjzen: "mjrush"
};
function openPairPicker(k) {
  var p = ARC_PAIRS[k],
    col = el("div", "pair-pick");
  p.keys.forEach(function (g, i) {
    if (!ARC[g]) return;
    var b = el("button", "pair-opt"),
      ic = el("span", "gicon");
    ic.appendChild(emo(ARC[g].icon, 26));
    var tx = el("span");
    tx.append(el("b", null, p.opts[i]), el("small", null, aBest[g] ? "Your best " + fmtG(g, aBest[g]) : "Not played yet"));
    b.append(ic, tx);
    b.addEventListener("click", function () {
      closeModal();
      playGame(g);
    });
    col.appendChild(b);
  });
  openModal([el("h2", null, p.name), col]);
}
var arcFavs = function arcFavs() {
  return me && store.get("bdd:favs:" + me.id) || [];
};
function toggleFav(k, cat) {
  if (!me) return;
  var f = arcFavs(),
    on = f.includes(k),
    nf = on ? f.filter(function (x) {
      return x !== k;
    }) : [k].concat(f);
  store.set("bdd:favs:" + me.id, nf);
  if (navigator.vibrate) navigator.vibrate(15);
  toast(on ? "Unpinned ".concat((ARC_PAIRS[k] || ARC[k]).name) : "\uD83D\uDCCC Pinned ".concat((ARC_PAIRS[k] || ARC[k]).name));
  renderArcHub(cat);
}
function longPress(node, fn) {
  var t = 0,
    sx = 0,
    sy = 0;
  var cancel = function cancel() {
    clearTimeout(t);
    t = 0;
  };
  node.addEventListener("pointerdown", function (e) {
    sx = e.clientX;
    sy = e.clientY;
    delete node.dataset.lp;
    t = setTimeout(function () {
      t = 0;
      node.dataset.lp = "1";
      fn();
    }, 500);
  });
  node.addEventListener("pointermove", function (e) {
    if (t && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) cancel();
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) {
    return node.addEventListener(ev, cancel);
  });
  node.addEventListener("contextmenu", function (e) {
    return e.preventDefault();
  });
  node.addEventListener("click", function (e) {
    if (node.dataset.lp) {
      e.stopImmediatePropagation();
      e.preventDefault();
      delete node.dataset.lp;
    }
  }, true);
}
function renderArcHub(cat) {
  ownLocal();
  cat = cat || "arcade";
  var box = $(cat === "sports" ? "sp-dares" : cat === "den" ? "den-dares" : "arc-dares");
  box.innerHTML = "";
  aDares.filter(function (d) {
    return ARC[d.game] && arcCat(d.game) === cat;
  }).slice(-5).reverse().forEach(function (d) {
    var row = el("div", "zdare");
    row.append(el("span", null, "".concat(d.fromName, " dared you: beat ").concat(d.target, " in ").concat(ARC[d.game].name)));
    var b = el("button", "pill", "Take it");
    b.addEventListener("click", function () {
      aDare = d;
      playGame(d.game);
    });
    row.append(b);
    box.appendChild(row);
  });
  var gd = gotdFor(cat);
  if (gd) {
    var card = el("button", "gotd");
    card.dataset.play = gd.game;
    var lead = gd.board[0];
    var ic = el("span", "gicon");
    ic.appendChild(emo(ARC[gd.game].icon, 24));
    var tx = el("span", "gotd-tx"),
      mine = me && gd.board.find(function (x) {
        return x.id === me.id;
      });
    tx.append(el("b", null, "Game of the day: ".concat(ARC[gd.game].name)), el("span", null, lead ? "\uD83D\uDC51 ".concat(lead.name, " ").concat(fmtG(gd.game, lead.n)).concat(mine && lead.id !== me.id ? " \xB7 you ".concat(fmtG(gd.game, mine.n)) : mine ? " · that's you" : "") : "Nobody's played it yet. Be first."));
    card.append(ic, tx, el("span", "gotd-go", "Play"));
    box.prepend(card);
  }
  if (cat !== "den" && arcade && arcade.games && me) {
    var ks = Object.keys(ARC).filter(function (k) {
        return arcCat(k) === cat && !ARC[k].puzzle;
      }),
      held = ks.filter(function (k) {
        var g = arcade.games[k];
        return g && g.all && g.all[0] && g.all[0].id === me.id;
      });
    var counts = {};
    ks.forEach(function (k) {
      var g = arcade.games[k],
        t = g && g.all && g.all[0];
      if (t) counts[t.name] = (counts[t.name] || 0) + 1;
    });
    var top = Object.keys(counts).sort(function (a, b) {
      return counts[b] - counts[a];
    })[0];
    var c = el("div", "crowns");
    c.append(el("b", null, held.length ? "\uD83D\uDC51 You hold ".concat(held.length, " crown").concat(held.length > 1 ? "s" : "") : "👑 No crowns yet"), el("small", null, top && top !== me.name ? "".concat(top, " has the most: ").concat(counts[top]) : top ? "You have the most" : "Every top score is up for grabs"));
    box.appendChild(c);
  }
  var list = $(cat === "sports" ? "sp-list" : cat === "den" ? "den-list" : "arc-list");
  list.innerHTML = "";
  var all = arcOrder().filter(function (k) {
    return arcCat(k) === cat;
  });
  if (cat === "den") {
    renderDenPuz();
    all = all.filter(function (k) {
      return !DEN_PUZ.includes(k);
    });
  }
  all = all.filter(function (k) {
    return !ARC_PAIR_SECOND[k];
  });
  var favs = arcFavs().filter(function (k) {
    return all.includes(k);
  });
  var recent = (store.get("bdd:recent") || []).map(function (k) {
    return ARC_PAIR_SECOND[k] || k;
  }).filter(function (k, i, a) {
    return all.includes(k) && a.indexOf(k) === i && !favs.includes(k);
  }).slice(0, 4);
  var champ = function champ(k) {
    var g = arcade && arcade.games && arcade.games[k],
      t = g && g.all && g.all[0];
    return t || null;
  };
  var cell = function cell(k) {
    var pair = ARC_PAIRS[k],
      r = el("button", "arc-cell" + (favs.includes(k) ? " fav" : ""));
    if (pair) r.addEventListener("click", function () {
      return openPairPicker(k);
    });else r.dataset.play = k;
    var ic = el("span", "gicon");
    ic.appendChild(emo(ARC[k].icon, 28));
    var dr = ARC[k].puzzle && denRec(k),
      name = pair ? pair.name : ARC[k].name;
    var keys = pair ? pair.keys : [k],
      bk = keys.find(function (x) {
        return aBest[x];
      });
    var line = ARC[k].puzzle ? dr && dr.done ? "\u2713 Today \xB7 ".concat(dr.score, " pts") : dr ? "In progress" : "Daily puzzle" : bk ? "Best " + fmtG(bk, aBest[bk]) + (medalOf(bk, aBest[bk]) ? " " + MEDAL_ICON[medalOf(bk, aBest[bk])] : "") : pair ? pair.blurb : ARC[k].blurb;
    r.append(ic, el("b", null, name), el("small", bk || ARC[k].puzzle ? "" : "blurb", line));
    if (gd && keys.includes(gd.game)) r.classList.add("isgotd");
    var td = arcade && arcade.games && arcade.games[k] && arcade.games[k].today;
    if (cat === "den" && td && td[0]) r.appendChild(el("small", "today", "\uD83D\uDC51 ".concat(td[0].name)));else if (cat !== "den") {
      var _c = champ(k);
      if (_c) r.appendChild(el("small", "today" + (me && _c.id === me.id ? " mine" : ""), me && _c.id === me.id ? "👑 You" : "\uD83D\uDC51 ".concat(_c.name)));
    }
    var n = aDares.filter(function (d) {
        return keys.includes(d.game);
      }).length,
      sv = me && keys.some(function (x) {
        return store.get("bdd:gsave:" + x + ":" + me.id);
      });
    if (n) r.appendChild(el("span", "badge", "\uD83C\uDFAF".concat(n)));else if (sv) r.appendChild(el("span", "badge go", "▶"));
    var fr = freshEl(k);
    if (fr) r.appendChild(fr);
    if (favs.includes(k) && !n && !sv) r.appendChild(el("span", "favpin", "📌"));
    longPress(r, function () {
      return toggleFav(k, cat);
    });
    return r;
  };
  var section = function section(head, keys) {
    if (!keys.length) return;
    list.appendChild(head);
    keys.forEach(function (k) {
      return list.appendChild(cell(k));
    });
  };
  var plain = function plain(t, sub) {
    var h = el("div", "arc-sec arc-grp");
    h.append(el("b", null, t));
    if (sub) h.appendChild(el("small", null, sub));
    return h;
  };
  if (cat !== "den") {
    section(plain("📌 Your favorites"), favs);
    if (recent.length >= 2) section(plain("Jump back in"), recent);
  }
  var groups = ARC_GROUPS[cat];
  if (groups) {
    var placed = new Set(groups.flatMap(function (g) {
      return g.keys;
    }));
    groups.forEach(function (g, i) {
      var keys = all.filter(function (k) {
        return g.keys.includes(k) || i === groups.length - 1 && !placed.has(k);
      });
      var h = el("div", "arc-sec arc-grp");
      h.append(el("span", null, g.icon), el("b", null, g.name), el("small", null, g.sub));
      section(h, keys);
    });
  } else section(plain("All games"), all);
  if (cat !== "den") list.appendChild(el("p", "arc-foot", "Just for fun: none of this counts on the daily scoreboard.".concat(favs.length ? "" : " Press and hold any game to pin it to your favorites.")));
  if (!arcade) refreshArcade();else if (cat === "den" && Date.now() - arcAt > 60000) refreshArcade(true);
}
$("den4").addEventListener("click", function () {
  return openDenBoard();
});
document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "visible" && arcade && Date.now() - arcAt > 60000) refreshArcade(true);
});
$("ab-icon").appendChild(emo(":dawgpog:", 34));
$("sb-icon").appendChild(emo("🏆", 30));
var SN = {
  state: "idle",
  W: 0,
  H: 0,
  dpr: 1,
  cols: 15,
  rows: 20,
  cell: 20,
  ox: 0,
  oy: 0,
  body: [],
  dir: [1, 0],
  q: [],
  bone: null,
  score: 0,
  acc: 0,
  last: 0,
  raf: 0
};
function sSize() {
  var w = $("swrap"),
    c = $("sc"),
    r = w.getBoundingClientRect();
  SN.dpr = Math.min(window.devicePixelRatio || 1, 2);
  SN.W = r.width;
  SN.H = r.height;
  c.width = Math.round(r.width * SN.dpr);
  c.height = Math.round(r.height * SN.dpr);
  SN.cols = 15;
  SN.cell = Math.floor((r.width - 16) / SN.cols);
  SN.rows = Math.max(12, Math.floor((r.height - 16) / SN.cell));
  SN.ox = Math.round((r.width - SN.cols * SN.cell) / 2);
  SN.oy = Math.round((r.height - SN.rows * SN.cell) / 2);
}
function sReset() {
  var y = Math.floor(SN.rows / 2);
  SN.body = [[5, y], [4, y], [3, y]];
  SN.dir = [1, 0];
  SN.q = [];
  SN.score = 0;
  SN.acc = 0;
  sBone();
}
function sBone() {
  var free = [];
  var _loop = function _loop(x) {
    var _loop2 = function _loop2(y) {
      if (!SN.body.some(function (b) {
        return b[0] === x && b[1] === y;
      })) free.push([x, y]);
    };
    for (var y = 0; y < SN.rows; y++) {
      _loop2(y);
    }
  };
  for (var x = 0; x < SN.cols; x++) {
    _loop(x);
  }
  SN.bone = free[Math.floor(Math.random() * free.length)];
}
function sTick() {
  return Math.max(95, 195 - SN.score * 3);
}
function sTurn(dx, dy) {
  if (SN.state === "idle") return;
  var last = SN.q.length ? SN.q[SN.q.length - 1] : SN.dir;
  if (dx === -last[0] && dy === -last[1] || dx === last[0] && dy === last[1]) return;
  if (SN.q.length < 2) SN.q.push([dx, dy]);
}
function sGo() {
  $("spanel").hidden = true;
  $("shud").hidden = false;
  sSize();
  sReset();
  SN.lives = 3;
  sHud();
  SN.state = "play";
  SN.last = performance.now();
  sLoop();
}
function sLoop() {
  cancelAnimationFrame(SN.raf);
  SN.raf = requestAnimationFrame(function (now) {
    if (SN.state !== "play") return;
    SN.acc += Math.min(250, now - SN.last);
    SN.last = now;
    while (SN.acc >= sTick() && SN.state === "play") {
      SN.acc -= sTick();
      sStep();
    }
    sDraw();
    if (SN.state === "play") sLoop();
  });
}
function sStep() {
  if (SN.q.length) SN.dir = SN.q.shift();
  var h = SN.body[0],
    n = [h[0] + SN.dir[0], h[1] + SN.dir[1]];
  var eat = SN.bone && n[0] === SN.bone[0] && n[1] === SN.bone[1];
  var tail = eat ? SN.body : SN.body.slice(0, -1);
  if (n[0] < 0 || n[1] < 0 || n[0] >= SN.cols || n[1] >= SN.rows || tail.some(function (b) {
    return b[0] === n[0] && b[1] === n[1];
  })) {
    sDie();
    return;
  }
  SN.body.unshift(n);
  if (!eat) SN.body.pop();
  if (eat) {
    SN.score++;
    sHud();
    chime("pop");
    if (SN.score % 10 === 0) chime("win");
    sBone();
  }
}
function sHud() {
  $("shud").textContent = "".concat(SN.score, "  ").concat("❤️".repeat(Math.max(0, SN.lives || 0)));
}
function sDie() {
  chime("lose");
  if (navigator.vibrate) try {
    navigator.vibrate(40);
  } catch (e) {}
  SN.lives = (SN.lives || 1) - 1;
  if (SN.lives > 0) {
    SN.state = "pause";
    sDraw();
    toast("Ouch! ".concat(SN.lives, " ").concat(SN.lives > 1 ? "lives" : "life", " left"), 1100);
    setTimeout(function () {
      if (SN.state !== "pause" || active !== "snake") return;
      var sc = SN.score;
      sReset();
      SN.score = sc;
      sHud();
      SN.state = "play";
      SN.last = performance.now();
      sLoop();
    }, 1100);
    return;
  }
  SN.state = "over";
  sDraw();
  arcOver("snake", SN.score, $("spanel"), function () {
    sIdle();
  }, SN.score >= 15 ? hype(HYPE.win, 60 + SN.score) : SN.score === 0 ? "Bonk." : "Ruff.");
}
function sDraw() {
  var c = $("sc").getContext("2d"),
    dark = zDark(),
    k = SN.cell;
  c.setTransform(SN.dpr, 0, 0, SN.dpr, 0, 0);
  c.fillStyle = dark ? "#1d2a1a" : "#cfe8b8";
  c.fillRect(0, 0, SN.W, SN.H);
  for (var x = 0; x < SN.cols; x++) for (var y = 0; y < SN.rows; y++) {
    c.fillStyle = (x + y) % 2 ? dark ? "#24361f" : "#b9dd9c" : dark ? "#2a3f24" : "#c6e5aa";
    c.fillRect(SN.ox + x * k, SN.oy + y * k, k, k);
  }
  c.strokeStyle = dark ? "#6b4f33" : "#8a5a2b";
  c.lineWidth = 4;
  c.strokeRect(SN.ox - 2, SN.oy - 2, SN.cols * k + 4, SN.rows * k + 4);
  if (SN.bone) {
    c.font = "".concat(Math.round(k * 1.15), "px system-ui, \"Apple Color Emoji\"");
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("🦴", SN.ox + SN.bone[0] * k + k / 2, SN.oy + SN.bone[1] * k + k / 2 + 1);
  }
  var pts = SN.body.map(function (b) {
    return [SN.ox + b[0] * k + k / 2, SN.oy + b[1] * k + k / 2];
  });
  if (pts.length > 1) {
    c.lineCap = "round";
    c.lineJoin = "round";
    c.strokeStyle = "#7a4a22";
    c.lineWidth = k * 0.86;
    c.beginPath();
    pts.forEach(function (p, i) {
      return i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]);
    });
    c.stroke();
    c.strokeStyle = "#b8763d";
    c.lineWidth = k * 0.66;
    c.stroke();
    var t = pts[pts.length - 1];
    c.fillStyle = "#7a4a22";
    c.beginPath();
    c.arc(t[0], t[1], k * 0.18, 0, 7);
    c.fill();
  }
  var h = pts[0];
  if (h) {
    var img = zFace(SN.state === "over" || SN.state === "pause" ? ":dawgpain:" : ":dawgW:");
    var s = k * 1.45;
    if (img.complete) c.drawImage(img, h[0] - s / 2, h[1] - s / 2, s, s);
  }
}
function sIdle() {
  cancelAnimationFrame(SN.raf);
  SN.state = "idle";
  sSize();
  sReset();
  sDraw();
  $("shud").hidden = true;
  arcStart("snake", $("spanel"), sGo);
}
function sShown() {
  requestAnimationFrame(sIdle);
  if (!arcade) refreshArcade();
}
function sHidden() {
  if (SN.state === "play" || SN.state === "pause") {
    SN.state = "idle";
  }
  cancelAnimationFrame(SN.raf);
}
function swipe(elm, fn) {
  var sx = 0,
    sy = 0,
    on = false;
  elm.addEventListener("pointerdown", function (e) {
    if (e.target.closest("button") || e.target.closest(".zpanel")) return;
    on = true;
    sx = e.clientX;
    sy = e.clientY;
    e.preventDefault();
  });
  elm.addEventListener("pointermove", function (e) {
    if (!on) return;
    var dx = e.clientX - sx,
      dy = e.clientY - sy;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return;
    on = false;
    Math.abs(dx) > Math.abs(dy) ? fn(dx > 0 ? 1 : -1, 0) : fn(0, dy > 0 ? 1 : -1);
  });
  elm.addEventListener("pointerup", function () {
    return on = false;
  });
  elm.addEventListener("pointercancel", function () {
    return on = false;
  });
}
swipe($("swrap"), sTurn);
var KEYDIR = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  w: [0, -1],
  s: [0, 1],
  a: [-1, 0],
  d: [1, 0]
};
document.addEventListener("keydown", function (e) {
  var d = KEYDIR[e.key];
  if (!d) return;
  if (active === "snake") {
    e.preventDefault();
    sTurn(d[0], d[1]);
  } else if (active === "fetch" && d[1] === 0) {
    e.preventDefault();
    FB.key = d[0];
  }
});
window.addEventListener("resize", function () {
  if (active === "snake" && SN.state !== "play") sIdle();
});
var FB = {
  state: "idle",
  W: 0,
  H: 0,
  dpr: 1,
  raf: 0,
  last: 0,
  px: 0,
  tx: 0,
  pw: 84,
  key: 0,
  balls: [],
  caps: [],
  shots: [],
  fx: {},
  stuck: true,
  bricks: [],
  level: 1,
  score: 0,
  lives: 3,
  hurt: 0,
  pops: []
};
var TREATS = [["🦴", "#f3ead7"], ["🥓", "#f2a6a0"], ["🧀", "#f6d36b"], ["🍪", "#d9a86c"], ["🍖", "#e98d6b"], ["🥩", "#e57a7a"]];
function fSize() {
  var w = $("fwrap"),
    c = $("fc"),
    r = w.getBoundingClientRect();
  FB.dpr = Math.min(window.devicePixelRatio || 1, 2);
  FB.W = r.width;
  FB.H = r.height;
  c.width = Math.round(r.width * FB.dpr);
  c.height = Math.round(r.height * FB.dpr);
  FB.pw = Math.max(70, Math.min(110, r.width * 0.22));
}
var FPUPS = [{
  k: "multi",
  e: "🎾",
  c: "#7cff6b",
  n: "MULTI BALL",
  w: 3
}, {
  k: "wide",
  e: "↔️",
  c: "#4dd0e1",
  n: "BIG BED",
  w: 3,
  dur: 12
}, {
  k: "fire",
  e: "🔥",
  c: "#ff7043",
  n: "FIRE BALL",
  w: 2,
  dur: 8
}, {
  k: "laser",
  e: "📣",
  c: "#ffd23f",
  n: "BARK BLASTER",
  w: 2,
  dur: 8
}, {
  k: "slow",
  e: "🐌",
  c: "#b39ddb",
  n: "SLOW-MO",
  w: 2,
  dur: 10
}, {
  k: "life",
  e: "❤️",
  c: "#ff5c8a",
  n: "EXTRA BALL",
  w: 1
}, {
  k: "tiny",
  e: "🔻",
  c: "#9e9e9e",
  n: "TINY BED",
  w: 2,
  dur: 10
}];
function fPick() {
  var tot = FPUPS.reduce(function (a, p) {
    return a + p.w;
  }, 0);
  var r = Math.random() * tot;
  var _iterator = _createForOfIteratorHelper(FPUPS),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var p = _step.value;
      r -= p.w;
      if (r <= 0) return p;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return FPUPS[0];
}
function fLevel() {
  var cols = 7,
    rows = Math.min(8, 3 + FB.level),
    gap = 5,
    bw = (FB.W - 20 - gap * (cols - 1)) / cols,
    bh = 22,
    pat = (FB.level - 1) % 4;
  FB.bricks = [];
  for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
    if (pat === 1 && Math.abs(c - 3) > r) continue;
    if (pat === 2 && (r + c) % 2) continue;
    if (pat === 3 && (c === 1 || c === 5) && r % 3 !== 0) continue;
    var hp = FB.level >= 4 && r === 0 ? 3 : FB.level >= 2 && r <= (FB.level >= 5 ? 1 : 0) ? 2 : 1;
    FB.bricks.push({
      x: 10 + c * (bw + gap),
      y: 54 + r * (bh + gap),
      w: bw,
      h: bh,
      hp: hp,
      max: hp,
      t: TREATS[(r + FB.level - 1) % TREATS.length]
    });
  }
  FB.caps = [];
  FB.shots = [];
  FB.fx = {};
  fStick();
}
function fStick() {
  var py = FB.H - 64;
  FB.stuck = true;
  FB.balls = [{
    x: FB.px,
    y: py - 9,
    vx: 0,
    vy: 0
  }];
}
function fReset() {
  FB.level = 1;
  FB.score = 0;
  FB.lives = 3;
  FB.px = FB.tx = FB.W / 2;
  FB.pops = [];
  FB.msg = null;
  FB.fx = {};
  fLevel();
}
function fSpeed() {
  return Math.min(580, 350 + FB.level * 30);
}
function fLaunch() {
  if (FB.state !== "play" || !FB.stuck) return;
  FB.stuck = false;
  var a = -Math.PI / 2 + (Math.random() - 0.5) * 0.7,
    sp = fSpeed();
  FB.balls.forEach(function (b) {
    b.vx = Math.cos(a) * sp;
    b.vy = Math.sin(a) * sp;
  });
  chime("pop");
}
function fGo() {
  $("fpanel").hidden = true;
  fSize();
  fReset();
  FB.state = "play";
  FB.last = performance.now();
  fLoop();
}
function fLoop() {
  cancelAnimationFrame(FB.raf);
  FB.raf = requestAnimationFrame(function (now) {
    var dt = Math.min(0.033, (now - FB.last) / 1000);
    FB.last = now;
    if (FB.state === "play") fStep(dt);
    fDraw();
    if (FB.state === "play") fLoop();
  });
}
function fBedW() {
  return FB.pw * (FB.fx.wide > 0 ? 1.6 : FB.fx.tiny > 0 ? 0.6 : 1);
}
function fBreak(b, by) {
  b.hp--;
  if (b.hp > 0) return;
  FB.score += 10 * FB.level;
  FB.pops.push({
    x: b.x + b.w / 2,
    y: b.y + b.h / 2,
    t: 0.4,
    e: b.t[0]
  });
  chime("pop");
  if (Math.random() < 0.17 && FB.caps.length < 3) FB.caps.push(Object.assign({
    x: b.x + b.w / 2,
    y: b.y + b.h / 2
  }, {
    p: fPick()
  }));
}
function fPower(p) {
  FB.msg = {
    t: 1.3,
    txt: p.n,
    c: p.c
  };
  chime("win");
  if (p.k === "multi") {
    var add = [];
    FB.balls.forEach(function (b) {
      var sp = Math.hypot(b.vx, b.vy) || fSpeed(),
        a = Math.atan2(b.vy || -1, b.vx);
      [-0.4, 0.4].forEach(function (d) {
        return add.push({
          x: b.x,
          y: b.y,
          vx: Math.cos(a + d) * sp,
          vy: Math.sin(a + d) * sp
        });
      });
    });
    FB.balls = FB.balls.concat(add).slice(0, 12);
    if (FB.stuck) fLaunch();
  } else if (p.k === "life") FB.lives = Math.min(5, FB.lives + 1);else {
    FB.fx[p.k] = p.dur;
    if (p.k === "wide") FB.fx.tiny = 0;
    if (p.k === "tiny") FB.fx.wide = 0;
  }
}
function fStep(dt) {
  var py = FB.H - 64,
    R = 9;
  Object.keys(FB.fx).forEach(function (k) {
    if (FB.fx[k] > 0) FB.fx[k] -= dt;
  });
  if (FB.msg) {
    FB.msg.t -= dt;
    if (FB.msg.t <= 0) FB.msg = null;
  }
  var pw = fBedW();
  if (FB.key) FB.tx += FB.key * 420 * dt;
  FB.tx = Math.max(pw / 2 + 4, Math.min(FB.W - pw / 2 - 4, FB.tx));
  FB.px += (FB.tx - FB.px) * Math.min(1, dt * 18);
  FB.caps.forEach(function (cp) {
    cp.y += 150 * dt;
    if (!cp.got && cp.y + 10 >= py && cp.y - 10 <= py + 14 && Math.abs(cp.x - FB.px) <= pw / 2 + 14) {
      cp.got = 1;
      fPower(cp.p);
    }
  });
  FB.caps = FB.caps.filter(function (cp) {
    return !cp.got && cp.y < FB.H + 20;
  });
  if (FB.fx.laser > 0 && !FB.stuck) {
    FB.shotT = (FB.shotT || 0) - dt;
    if (FB.shotT <= 0) {
      FB.shotT = 0.32;
      FB.shots.push({
        x: FB.px - pw / 2 + 8,
        y: py
      }, {
        x: FB.px + pw / 2 - 8,
        y: py
      });
    }
  }
  FB.shots.forEach(function (s) {
    s.y -= 620 * dt;
    var b = FB.bricks.find(function (b) {
      return b.hp > 0 && s.x >= b.x && s.x <= b.x + b.w && s.y >= b.y && s.y <= b.y + b.h;
    });
    if (b) {
      s.gone = 1;
      fBreak(b);
    }
  });
  FB.shots = FB.shots.filter(function (s) {
    return !s.gone && s.y > 30;
  });
  if (FB.stuck) {
    FB.balls[0].x = FB.px;
    FB.balls[0].y = py - R;
  } else {
    var slow = FB.fx.slow > 0 ? 0.65 : 1,
      fire = FB.fx.fire > 0,
      n = 4;
    var _iterator2 = _createForOfIteratorHelper(FB.balls),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var ball = _step2.value;
        for (var i = 0; i < n && !ball.lost; i++) {
          var ox = ball.x,
            oy = ball.y;
          ball.x += ball.vx * slow * dt / n;
          ball.y += ball.vy * slow * dt / n;
          if (ball.x < R) {
            ball.x = R;
            ball.vx = Math.abs(ball.vx);
          }
          if (ball.x > FB.W - R) {
            ball.x = FB.W - R;
            ball.vx = -Math.abs(ball.vx);
          }
          if (ball.y < 30 + R) {
            ball.y = 30 + R;
            ball.vy = Math.abs(ball.vy);
          }
          if (ball.vy > 0 && ball.y + R >= py && ball.y + R <= py + 14 && Math.abs(ball.x - FB.px) <= pw / 2 + R) {
            var off = (ball.x - FB.px) / (pw / 2),
              sp = Math.min(fSpeed() + 40, Math.hypot(ball.vx, ball.vy) * 1.01),
              a = -Math.PI / 2 + Math.max(-1, Math.min(1, off)) * 1.05;
            ball.vx = Math.cos(a) * sp;
            ball.vy = Math.sin(a) * sp;
            ball.y = py - R;
            chime("pop");
          }
          var _iterator3 = _createForOfIteratorHelper(FB.bricks),
            _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              var b = _step3.value;
              if (b.hp <= 0 || ball.x + R < b.x || ball.x - R > b.x + b.w || ball.y + R < b.y || ball.y - R > b.y + b.h) continue;
              if (fire) {
                b.hp = 1;
                fBreak(b);
                continue;
              }
              if (oy + R <= b.y || oy - R >= b.y + b.h) ball.vy = -ball.vy;else ball.vx = -ball.vx;
              ball.x = ox;
              ball.y = oy;
              fBreak(b);
              break;
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
          if (ball.y > FB.H + R) ball.lost = 1;
        }
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    FB.balls = FB.balls.filter(function (b) {
      return !b.lost;
    });
    if (!FB.balls.length) {
      FB.lives--;
      chime("lose");
      if (navigator.vibrate) try {
        navigator.vibrate(40);
      } catch (e) {}
      FB.fx = {};
      FB.caps = [];
      FB.shots = [];
      if (FB.lives <= 0) {
        fDie();
        return;
      }
      toast("".concat(FB.lives, " ball").concat(FB.lives > 1 ? "s" : "", " left"), 1000);
      fStick();
      return;
    }
  }
  FB.pops.forEach(function (p) {
    return p.t -= dt;
  });
  FB.pops = FB.pops.filter(function (p) {
    return p.t > 0;
  });
  if (!FB.bricks.some(function (b) {
    return b.hp > 0;
  })) {
    FB.score += 100 * FB.level;
    FB.level++;
    chime("win");
    toast("Level ".concat(FB.level, "! \uD83C\uDFBE"), 1200);
    fLevel();
  }
}
function fDie() {
  FB.state = "over";
  fDraw();
  arcOver("fetch", FB.score, $("fpanel"), fIdle, FB.level >= 3 ? hype(HYPE.win, 70 + FB.level) : "Ball's gone.");
}
function fDraw() {
  var c = $("fc").getContext("2d"),
    W = FB.W,
    H = FB.H,
    py = H - 64,
    pw = fBedW();
  c.setTransform(FB.dpr, 0, 0, FB.dpr, 0, 0);
  var g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#1f3b73");
  g.addColorStop(1, "#3c6fb0");
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.fillStyle = "rgba(255,255,255,0.06)";
  for (var y = 0; y < H; y += 4) c.fillRect(0, y, W, 2);
  c.textAlign = "center";
  c.textBaseline = "middle";
  FB.bricks.forEach(function (b) {
    if (b.hp <= 0) return;
    c.fillStyle = b.hp >= 3 ? "#8e8e9c" : b.hp > 1 ? "#c7c7d1" : b.t[1];
    c.fillRect(b.x, b.y, b.w, b.h);
    c.fillStyle = "rgba(255,255,255,0.45)";
    c.fillRect(b.x, b.y, b.w, 3);
    c.fillStyle = "rgba(0,0,0,0.22)";
    c.fillRect(b.x, b.y + b.h - 3, b.w, 3);
    c.font = '14px system-ui, "Apple Color Emoji"';
    c.fillText(b.hp > 1 ? "🔩" : b.t[0], b.x + b.w / 2, b.y + b.h / 2 + 1);
  });
  FB.pops.forEach(function (p) {
    c.globalAlpha = p.t / 0.4;
    c.font = '20px system-ui, "Apple Color Emoji"';
    c.fillText(p.e, p.x, p.y - (0.4 - p.t) * 40);
    c.globalAlpha = 1;
  });
  (FB.caps || []).forEach(function (cp) {
    c.fillStyle = cp.p.c;
    c.beginPath();
    if (c.roundRect) c.roundRect(cp.x - 17, cp.y - 11, 34, 22, 11);else c.rect(cp.x - 17, cp.y - 11, 34, 22);
    c.fill();
    c.strokeStyle = "#fff";
    c.lineWidth = 2;
    c.stroke();
    c.font = '14px system-ui, "Apple Color Emoji"';
    c.fillText(cp.p.e, cp.x, cp.y + 1);
  });
  (FB.shots || []).forEach(function (s) {
    c.font = '13px system-ui, "Apple Color Emoji"';
    c.fillText("🦴", s.x, s.y);
  });
  c.fillStyle = FB.fx.wide > 0 ? "#2a7f8a" : FB.fx.tiny > 0 ? "#6b6b6b" : "#8a4b2a";
  c.beginPath();
  if (c.roundRect) c.roundRect(FB.px - pw / 2, py, pw, 14, 7);else c.rect(FB.px - pw / 2, py, pw, 14);
  c.fill();
  c.fillStyle = "#e9c48f";
  c.fillRect(FB.px - pw / 2 + 8, py + 3, pw - 16, 5);
  if (FB.fx.laser > 0) {
    c.font = '14px system-ui, "Apple Color Emoji"';
    c.fillText("📣", FB.px - pw / 2 + 8, py - 6);
    c.fillText("📣", FB.px + pw / 2 - 8, py - 6);
  }
  var img = zFace(FB.state === "over" ? ":dawgpain:" : FB.stuck ? ":dawgpog:" : ":dawgW:");
  if (img.complete) c.drawImage(img, FB.px - 15, py + 12, 30, 30);
  (FB.balls || []).forEach(function (b) {
    if (FB.fx.fire > 0) {
      c.fillStyle = "rgba(255,112,67,0.45)";
      c.beginPath();
      c.arc(b.x, b.y, 14, 0, 7);
      c.fill();
    }
    c.font = '18px system-ui, "Apple Color Emoji"';
    c.fillText("🎾", b.x, b.y + 1);
  });
  c.font = "11px 'Press Start 2P', monospace";
  c.fillStyle = "#fff";
  c.textAlign = "left";
  c.fillText("SCORE ".concat(FB.score), 10, 16);
  c.textAlign = "right";
  c.fillText("🎾".repeat(Math.max(0, FB.lives)), W - 8, 16);
  c.textAlign = "center";
  c.fillStyle = "#ffd23f";
  c.fillText("LEVEL ".concat(FB.level), W / 2, 16);
  var act = FPUPS.filter(function (p) {
    return p.dur && FB.fx && FB.fx[p.k] > 0;
  });
  if (act.length) {
    c.font = '12px system-ui, "Apple Color Emoji"';
    c.textAlign = "left";
    act.forEach(function (p, i) {
      c.fillStyle = "#fff";
      c.fillText("".concat(p.e).concat(Math.ceil(FB.fx[p.k])), 10 + i * 44, 38);
    });
    c.textAlign = "center";
  }
  if (FB.msg) {
    c.font = "14px 'Press Start 2P', monospace";
    c.fillStyle = "rgba(0,0,0,0.5)";
    c.fillText(FB.msg.txt, W / 2 + 2, H * 0.55 + 2);
    c.fillStyle = FB.msg.c;
    c.fillText(FB.msg.txt, W / 2, H * 0.55);
  }
  if (FB.state === "play" && FB.stuck) {
    c.fillStyle = "#fff";
    c.font = "10px 'Press Start 2P', monospace";
    c.fillText("TAP TO LAUNCH", W / 2, py - 60);
  }
}
function fIdle() {
  cancelAnimationFrame(FB.raf);
  FB.state = "idle";
  fSize();
  fReset();
  fDraw();
  arcStart("fetch", $("fpanel"), fGo);
}
function fShown() {
  requestAnimationFrame(fIdle);
  if (!arcade) refreshArcade();
}
function fHidden() {
  if (FB.state === "play") FB.state = "idle";
  cancelAnimationFrame(FB.raf);
}
(function () {
  var w = $("fwrap");
  var drag = false,
    moved = 0,
    sx = 0;
  var at = function at(e) {
    var r = w.getBoundingClientRect();
    FB.tx = e.clientX - r.left;
  };
  w.addEventListener("pointerdown", function (e) {
    if (e.target.closest("button") || e.target.closest(".zpanel")) return;
    drag = true;
    moved = 0;
    sx = e.clientX;
    at(e);
    e.preventDefault();
  });
  w.addEventListener("pointermove", function (e) {
    if (!drag) return;
    moved = Math.max(moved, Math.abs(e.clientX - sx));
    at(e);
  });
  w.addEventListener("pointerup", function () {
    if (drag && moved < 12) fLaunch();
    drag = false;
  });
  w.addEventListener("pointercancel", function () {
    return drag = false;
  });
  document.addEventListener("keyup", function (e) {
    if (KEYDIR[e.key] && KEYDIR[e.key][1] === 0) FB.key = 0;
  });
  document.addEventListener("keydown", function (e) {
    if (active === "fetch" && (e.code === "Space" || e.key === "ArrowUp")) {
      e.preventDefault();
      fLaunch();
    }
  });
})();
window.addEventListener("resize", function () {
  if (active === "fetch" && FB.state !== "play") fIdle();
});
var GAMEDEFS = {};
function defGame(d) {
  var m = GAMEDEFS[d.key];
  GAMEDEFS[d.key] = d;
  if (m && m.lazy) d.loaded = true;
}
function defGameMeta(list) {
  list.forEach(function (m) {
    if (!GAMEDEFS[m.key]) GAMEDEFS[m.key] = Object.assign({
      lazy: m.file
    }, m);
  });
}
var gLoading = {};
function loadGame(key) {
  var d = GAMEDEFS[key];
  if (!d || !d.lazy || d.update) return Promise.resolve(GAMEDEFS[key]);
  if (gLoading[d.lazy]) return gLoading[d.lazy];
  return gLoading[d.lazy] = new Promise(function (res, rej) {
    var sc = document.createElement("script");
    sc.src = "legacy/games/" + d.lazy + (window.GAMES_V ? "?v=" + GAMES_V : "");
    sc.onload = function () {
      var r = GAMEDEFS[key];
      if (r && r.update) res(r);else rej(new Error("bad game file"));
    };
    sc.onerror = function () {
      delete gLoading[d.lazy];
      rej(new Error("offline"));
    };
    document.head.appendChild(sc);
  });
}
var G = {
  key: null,
  def: null,
  state: "idle",
  W: 0,
  H: 0,
  dpr: 1,
  raf: 0,
  last: 0,
  t: 0,
  s: {}
};
G.face = function (code) {
  return zFace(code);
};
G.dark = function () {
  return zDark();
};
G.sfx = function (k) {
  return chime(k);
};
G.buzz = function () {
  if (navigator.vibrate) try {
    navigator.vibrate(35);
  } catch (e) {}
};
G.emoji = function (c, ch, x, y, size) {
  c.font = "".concat(Math.round(size), "px system-ui, \"Apple Color Emoji\", \"Segoe UI Emoji\"");
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(ch, x, y);
};
G.text = function (c, str, x, y, size, color, align) {
  c.font = "".concat(Math.round(size), "px 'Press Start 2P', ui-monospace, monospace");
  c.fillStyle = color || "#fff";
  c.textAlign = align || "center";
  c.textBaseline = "middle";
  c.fillText(str, x, y);
};
G.img = function (c, code, x, y, size, rot) {
  var im = zFace(code);
  if (!im.complete) return;
  c.save();
  c.translate(x, y);
  if (rot) c.rotate(rot);
  c.drawImage(im, -size / 2, -size / 2, size, size);
  c.restore();
};
G.hud = function (c, left, center, right) {
  var o = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : {};
  var h = o.h || 34;
  c.save();
  c.fillStyle = o.bg || "rgba(10,10,20,0.62)";
  c.fillRect(0, 0, G.W, h);
  c.fillStyle = "rgba(255,255,255,0.12)";
  c.fillRect(0, h - 2, G.W, 2);
  var sz = Math.max(10, Math.min(13, G.W / 30));
  if (left) G.text(c, left, 10, h / 2, sz, "#fff", "left");
  if (center) G.text(c, center, G.W / 2, h / 2, sz, o.color || "#ffd23f");
  if (right) G.text(c, right, G.W - 10, h / 2, sz, "#fff", "right");
  c.restore();
  return h;
};
G.hint = function (c, msg) {
  var secs = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 4;
  var y = arguments.length > 3 ? arguments[3] : undefined;
  var a = Math.max(0, Math.min(1, secs - G.t));
  if (a <= 0 || !msg) return;
  c.save();
  c.globalAlpha = a;
  var sz = Math.max(10, Math.min(12, G.W / 34));
  c.font = "".concat(sz, "px 'Press Start 2P', ui-monospace, monospace");
  var w = c.measureText(msg).width + 28,
    yy = y || G.H - 34;
  c.fillStyle = "rgba(0,0,0,0.6)";
  c.beginPath();
  if (c.roundRect) c.roundRect(G.W / 2 - w / 2, yy - 15, w, 30, 15);else c.rect(G.W / 2 - w / 2, yy - 15, w, 30);
  c.fill();
  G.text(c, msg, G.W / 2, yy, sz, "#fff");
  c.restore();
};
G.SUIT = ["♠", "♥", "♦", "♣"];
G.rankTxt = function (r) {
  return r === 1 || r === 14 ? "A" : r === 11 ? "J" : r === 12 ? "Q" : r === 13 ? "K" : String(r);
};
G.card = function (c, x, y, w, card, up) {
  var o = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : {};
  var h = w * 1.4,
    r = w * 0.12;
  c.save();
  c.translate(x, y);
  if (o.rot) c.rotate(o.rot);
  if (o.dim) c.globalAlpha = 0.45;
  var rr = function rr(x0, y0, ww, hh, rad) {
    c.beginPath();
    if (c.roundRect) c.roundRect(x0, y0, ww, hh, rad);else c.rect(x0, y0, ww, hh);
  };
  c.fillStyle = "rgba(0,0,0,0.28)";
  rr(-w / 2 + 2, -h / 2 + 3, w, h, r);
  c.fill();
  if (!up) {
    c.fillStyle = "#fff";
    rr(-w / 2, -h / 2, w, h, r);
    c.fill();
    var gr = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    gr.addColorStop(0, "#c62828");
    gr.addColorStop(1, "#8e1b1b");
    c.fillStyle = gr;
    rr(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, r * 0.7);
    c.fill();
    c.save();
    rr(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, r * 0.7);
    c.clip();
    c.strokeStyle = "rgba(255,255,255,0.3)";
    c.lineWidth = 1;
    for (var k = -h; k < h; k += 7) {
      c.beginPath();
      c.moveTo(-w / 2, k);
      c.lineTo(w / 2, k + w);
      c.stroke();
    }
    c.restore();
    G.emoji(c, "🐾", 0, 0, w * 0.42);
  } else {
    c.fillStyle = "#fffdf7";
    rr(-w / 2, -h / 2, w, h, r);
    c.fill();
    c.strokeStyle = o.hl ? "#ffb300" : "rgba(0,0,0,0.25)";
    c.lineWidth = o.hl ? 3 : 1;
    rr(-w / 2, -h / 2, w, h, r);
    c.stroke();
    var red = card.s === 1 || card.s === 2,
      col = card.j ? "#6a1b9a" : red ? "#d32f2f" : "#1a1a1a",
      rk = card.as ? G.rankTxt(card.as.r) : card.j ? "JK" : G.rankTxt(card.r),
      su = card.as ? G.SUIT[card.as.s] : card.j ? "★" : G.SUIT[card.s];
    c.fillStyle = col;
    c.textAlign = "center";
    c.textBaseline = "middle";
    var fs = Math.round(w * 0.3);
    c.font = "800 ".concat(fs, "px system-ui, -apple-system, sans-serif");
    c.fillText(rk, -w / 2 + w * 0.2, -h / 2 + fs * 0.75);
    c.font = "".concat(Math.round(fs * 0.9), "px system-ui, sans-serif");
    c.fillText(su, -w / 2 + w * 0.2, -h / 2 + fs * 1.65);
    c.save();
    c.rotate(Math.PI);
    c.font = "800 ".concat(fs, "px system-ui, sans-serif");
    c.fillText(rk, -w / 2 + w * 0.2, -h / 2 + fs * 0.75);
    c.font = "".concat(Math.round(fs * 0.9), "px system-ui, sans-serif");
    c.fillText(su, -w / 2 + w * 0.2, -h / 2 + fs * 1.65);
    c.restore();
    if (card.as) {
      c.fillStyle = "rgba(106,27,154,0.12)";
      rr(-w / 2, -h / 2, w, h, r);
      c.fill();
      G.emoji(c, "🃏", w / 2 - w * 0.22, -h / 2 + fs * 0.8, fs * 1.1);
    }
    if (card.j) G.emoji(c, "🃏", 0, h * 0.04, w * 0.5);else if (card.r >= 11 && card.r <= 13) {
      c.fillStyle = red ? "rgba(211,47,47,0.1)" : "rgba(0,0,0,0.07)";
      rr(-w * 0.28, -h * 0.28, w * 0.56, h * 0.56, 6);
      c.fill();
      G.img(c, card.r === 11 ? ":dawgsus:" : card.r === 12 ? ":dawgpog:" : ":dawgW:", 0, h * 0.02, w * 0.5);
      if (card.r === 13) G.emoji(c, "👑", 0, -h * 0.2, w * 0.24);
      if (card.r === 12) G.emoji(c, "🎀", w * 0.14, -h * 0.17, w * 0.2);
    } else {
      c.fillStyle = col;
      c.font = "".concat(Math.round(w * 0.55), "px system-ui, sans-serif");
      c.fillText(su, 0, h * 0.04);
    }
  }
  c.restore();
};
G.banner = function (c, msg, color, y, size) {
  c.save();
  var sz = size || Math.max(18, Math.min(30, G.W / 13));
  G.text(c, msg, G.W / 2 + 2, (y || G.H * 0.42) + 3, sz, "rgba(0,0,0,0.55)");
  G.text(c, msg, G.W / 2, y || G.H * 0.42, sz, color || "#ffd23f");
  c.restore();
};
G.UI = 'system-ui, -apple-system, "Segoe UI", sans-serif';
G.TITLE = '"Zilla Slab", Rockwell, Georgia, serif';
G.pbar = function (c, left, center, right) {
  var dk = G.dark(),
    h = 40;
  c.save();
  c.fillStyle = dk ? "#121213" : "#fff";
  c.fillRect(0, 0, G.W, h);
  c.fillStyle = dk ? "#2c2c2e" : "#e3e3e3";
  c.fillRect(0, h - 1, G.W, 1);
  c.fillStyle = dk ? "#fff" : "#121213";
  c.textBaseline = "middle";
  c.font = "600 15px ".concat(G.UI);
  if (left) {
    c.textAlign = "left";
    c.fillText(left, 14, h / 2);
  }
  if (center) {
    c.textAlign = "center";
    c.font = "700 15px ".concat(G.UI);
    c.fillText(center, G.W / 2, h / 2);
    c.font = "600 15px ".concat(G.UI);
  }
  if (right) {
    c.textAlign = "right";
    c.fillText(right, G.W - 14, h / 2);
  }
  c.restore();
  return h;
};
G.pill = function (c, x, y, w, h, label, solid, off) {
  var dk = G.dark(),
    ink = dk ? "#fff" : "#121213",
    bg = dk ? "#121213" : "#fff";
  c.save();
  if (off) c.globalAlpha = 0.35;
  c.beginPath();
  if (c.roundRect) c.roundRect(x + 0.75, y + 0.75, w - 1.5, h - 1.5, h / 2);else c.rect(x, y, w, h);
  c.fillStyle = solid ? ink : bg;
  c.fill();
  c.strokeStyle = ink;
  c.lineWidth = 1.5;
  c.stroke();
  c.fillStyle = solid ? bg : ink;
  c.font = "600 ".concat(Math.min(15, h * 0.36), "px ").concat(G.UI);
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(label, x + w / 2, y + h / 2 + 1);
  c.restore();
  return {
    x: x,
    y: y,
    w: w,
    h: h
  };
};
G.post = function (score, info) {
  score = Math.max(0, Math.floor(score || 0));
  info = Object.assign({
    score: score
  }, info || {});
  var refresh = null;
  try {
    setBest(G.key, score);
  } catch (e) {}
  refresh = puzzleResults(G.key, info);
  if (score > 0 && me) {
    var pr = postArcade(G.key, score, KEY);
    if (pr && pr.then) pr.then(function () {
      return refresh && refresh();
    });
  }
};
G.results = function (info) {
  return puzzleResults(G.key, info || {});
};
G.postQuiet = function (score) {
  score = Math.max(0, Math.floor(score || 0));
  try {
    setBest(G.key, score);
  } catch (e) {}
  if (score > 0 && me) postArcade(G.key, score, KEY);
};
var gSaveKey = function gSaveKey(k) {
  return "bdd:gsave:" + k + ":" + (me ? me.id : "");
};
function gCheckpoint() {
  if (G.state !== "play" || !G.def || !G.def.save) return;
  try {
    var sn = G.def.save(G);
    if (sn) store.set(gSaveKey(G.key), sn);
  } catch (e) {}
}
G.saved = function (k) {
  return GAMEDEFS[k] && GAMEDEFS[k].save ? store.get(gSaveKey(k)) : null;
};
G.dropSave = function (k) {
  return store.del(gSaveKey(k));
};
G.over = function (score, title) {
  if (G.state !== "play") return;
  G.dropSave(G.key);
  G.state = "over";
  cancelAnimationFrame(G.raf);
  gPaint();
  arcOver(G.key, Math.max(0, Math.floor(score || 0)), $("gpanel"), gIdle, title);
};
function gSize() {
  var w = $("gwrap"),
    c = $("gc"),
    r = w.getBoundingClientRect();
  G.dpr = Math.min(window.devicePixelRatio || 1, 2);
  G.W = r.width;
  G.H = r.height;
  c.width = Math.round(r.width * G.dpr);
  c.height = Math.round(r.height * G.dpr);
}
function gPaint() {
  var c = $("gc").getContext("2d");
  c.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
  c.save();
  try {
    G.def.draw(G, c);
  } finally {
    c.restore();
  }
}
function gIdle() {
  cancelAnimationFrame(G.raf);
  G.state = "idle";
  gSize();
  G.s = {};
  G.t = 0;
  if (G.def.puzzle) {
    $("gpanel").hidden = true;
    return gGo();
  }
  G.def.reset(G);
  gPaint();
  arcStart(G.key, $("gpanel"), gGo);
}
function gGo(resume) {
  $("gpanel").hidden = true;
  gSize();
  G.s = {};
  G.t = 0;
  G.def.reset(G);
  if (resume && G.def.load) {
    try {
      G.def.load(G, resume);
      G.t = 99;
    } catch (e) {
      G.def.reset(G);
    }
  }
  G.ck = 0;
  G.state = "play";
  G.last = performance.now();
  gLoop();
}
function gLoop() {
  cancelAnimationFrame(G.raf);
  G.raf = requestAnimationFrame(function (now) {
    if (G.state !== "play") return;
    var dt = Math.min(0.05, Math.max(0, (now - G.last) / 1000));
    G.last = now;
    G.t += dt;
    G.def.update(G, dt);
    G.ck = (G.ck || 0) + dt;
    if (G.ck > 1) {
      G.ck = 0;
      gCheckpoint();
    }
    if (G.state === "play") {
      gPaint();
      gLoop();
    }
  });
}
function gShown() {
  requestAnimationFrame(gIdle);
  if (!arcade) refreshArcade();
}
function gHidden() {
  try {
    if (G.state === "play" && G.def && G.def.leave) G.def.leave(G);
  } catch (e) {}
  gCheckpoint();
  if (G.state === "play") G.state = "idle";
  cancelAnimationFrame(G.raf);
}
function playGame(key) {
  try {
    store.set("bdd:recent", [key].concat((store.get("bdd:recent") || []).filter(function (k) {
      return k !== key;
    })).slice(0, 6));
  } catch (e) {}
  if (key === "zoomies" || key === "snake" || key === "fetch") {
    show(key);
    return;
  }
  var d = GAMEDEFS[key];
  if (!d) return;
  if (!d.update) {
    toast("Loading " + d.name + "…", 1500);
    loadGame(key).then(function () {
      return playGame(key);
    })["catch"](function () {
      return toast("Couldn't load the game. Check your connection.", 2400);
    });
    return;
  }
  if (G.state === "play") gHidden();
  G.key = key;
  G.def = d;
  $("g-title").textContent = d.name;
  $("g-back").dataset.go = d.cat || "arcade";
  $("v-game").classList.toggle("puzzle", !!d.puzzle);
  if ($("g-help")) $("g-help").hidden = !d.puzzle;
  if (active === "game") gShown();else show("game");
}
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-play]");
  if (b) playGame(b.dataset.play);
});
(function () {
  var w = $("gwrap");
  var on = false,
    sx = 0,
    sy = 0,
    swiped = false;
  var pt = function pt(e) {
    var r = w.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  w.addEventListener("pointerdown", function (e) {
    if (e.target.closest("button") || e.target.closest(".zpanel") || G.state !== "play") return;
    e.preventDefault();
    on = true;
    swiped = false;
    sx = e.clientX;
    sy = e.clientY;
    var _pt = pt(e),
      _pt2 = _slicedToArray(_pt, 2),
      x = _pt2[0],
      y = _pt2[1];
    if (G.def.down) G.def.down(G, x, y);
  });
  w.addEventListener("pointermove", function (e) {
    if (!on || G.state !== "play") return;
    var _pt3 = pt(e),
      _pt4 = _slicedToArray(_pt3, 2),
      x = _pt4[0],
      y = _pt4[1];
    if (G.def.move) G.def.move(G, x, y);
    if (!swiped && G.def.swipe) {
      var dx = e.clientX - sx,
        dy = e.clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) >= 22) {
        swiped = true;
        Math.abs(dx) > Math.abs(dy) ? G.def.swipe(G, dx > 0 ? 1 : -1, 0) : G.def.swipe(G, 0, dy > 0 ? 1 : -1);
      }
    }
  });
  var end = function end(e) {
    if (!on) return;
    on = false;
    if (G.state !== "play") return;
    var _pt5 = pt(e),
      _pt6 = _slicedToArray(_pt5, 2),
      x = _pt6[0],
      y = _pt6[1];
    if (G.def.up) G.def.up(G, x, y);
    if (!swiped && G.def.tap && Math.hypot(e.clientX - sx, e.clientY - sy) < 12) G.def.tap(G, x, y);
  };
  w.addEventListener("pointerup", end);
  w.addEventListener("pointercancel", function () {
    return on = false;
  });
  var k = function k(e, d) {
    if (active !== "game" || G.state !== "play" || !G.def.onKey) return;
    if (/^Arrow|^ $|^[wasd]$/.test(e.key)) e.preventDefault();
    G.def.onKey(G, e.key, d);
  };
  document.addEventListener("keydown", function (e) {
    return k(e, true);
  });
  document.addEventListener("keyup", function (e) {
    return k(e, false);
  });
  window.addEventListener("resize", function () {
    if (active === "game" && G.state !== "play") gIdle();
  });
})();
defGameMeta([{
  "file": "g_boom.js",
  "key": "boom",
  "name": "Boomerang Dawgs",
  "icon": "🪃",
  "blurb": "Throw, slash, dash. One hit and you're out.",
  "how": "A boomerang brawl against Mittens, Rusty and Bao. One hit knocks anyone out. Drag the left side of the screen to move. THROW: hold for a longer throw. It bounces off walls and comes back, and if you're empty-handed, holding THROW calls it home. SLASH cuts whoever is in front of you and bats boomerangs away. DASH is a quick burst that gets you over water (walk in and you're out). Scrolls are power-ups: hold 3, kept all match. Pick how tough the CPUs are and a mode when it starts. Keyboard: arrows or WASD, Space throw, Z slash, X dash.",
  "max": 9999
}, {
  "file": "g_cab.js",
  "key": "cab",
  "name": "Cab Dawg",
  "icon": "🚕",
  "blurb": "Pick up riders, beat the clock, upgrade the cab.",
  "how": "Drive the cab down the highway. Hold the screen to hit the gas and let go to slow down. Slide your finger left and right to change lanes (keyboard: up = gas, down = brake, left and right). Your family waits at stops on the right curb: come to a stop in the green box and they hop in. Then stop in the box with their color to drop them off and get paid. Blow past their stop and they bail. Slower cars share your lanes, oncoming cars use the left two, and a crash costs 3 seconds. Reach the finish before the clock runs out for a time bonus, then buy seats, engine, brakes, more time or a better meter. Score = every dollar you earn.",
  "max": 99999
}, {
  "file": "g_unfair.js",
  "key": "unfair",
  "name": "Unfair Dawg",
  "icon": "😈",
  "blurb": "A cute little platformer. Totally fair. 9 lives.",
  "how": "Run right and touch the flag. Hold the left quarter of the screen to walk left, the next quarter to walk right, and tap the right half to jump (hold it to jump higher). Arrow keys and space work too. Bonk ? blocks for bones (+25) and stomp cats (+50). Each level is +1000, or +1500 with no deaths. Fair warning: the level is out to get you. Blocks hide where you jump, the ground falls away, spikes pop up and not every flag is real. You get 9 lives, like a cat.",
  "max": 99999
}, {
  "file": "g_pede.js",
  "key": "pede",
  "name": "Dawgipede",
  "icon": "🐛",
  "blurb": "Blast the Catterpillar before it reaches you.",
  "how": "A Catterpillar winds down through the toadstools. Drag anywhere to move the Big Dawg (or use the arrow keys). Bones fire on their own, one at a time, so aim with your feet. Every segment you hit becomes a toadstool and splits the cat in two: heads are 100, body parts are 10. Squirrels zigzag through your area and eat toadstools: 300, 600 or 900 the closer they are. Birds dive-bomb and drop toadstools, 2 hits for 200. Touch anything and you lose a life. Clear the Catterpillar for a faster wave. Extra life every 12,000.",
  "max": 999999
}, {
  "file": "g_cube.js",
  "key": "cube",
  "name": "Cube Dawg",
  "icon": "🧊",
  "blurb": "Hop the pyramid. Change every cube. Dodge the cat.",
  "how": "Tap the corner of the screen you want to hop toward: up-left, up-right, down-left or down-right of the Big Dawg (or use the arrow keys: up = up-right, right = down-right, down = down-left, left = up-left). Landing on a cube changes its color (+25). Turn every cube to the target color shown at the top to clear the round. Red yarn balls roll down the pyramid. The purple ball hatches into an alley cat at the bottom that chases you. Hop off the edge onto a spinning frisbee to fly back to the top, and if the cat is right behind you it jumps off after you (+500). Catch a tennis ball to freeze everything (+100) and catch squirrels before they undo your cubes (+300). Hop off the pyramid anywhere else and you fall. 4 lives.",
  "max": 999999
}, {
  "file": "g_fall.js",
  "key": "fall",
  "name": "Fall Dawg",
  "icon": "⬇️",
  "blurb": "Roll through the gaps. Don't hit the spikes.",
  "how": "The bars keep rising. Hold the left or right side of the screen (or use the arrow keys) to roll the Big Dawg into a gap and drop through. Every row you drop is +10, and bones in the gaps are +25. If the bars push you up into the spikes at the top, it's over. It gets faster the longer you last.",
  "max": 99999
}, {
  "file": "g_cliff.js",
  "key": "cliff",
  "name": "Cliff Dawg",
  "icon": "🏞️",
  "blurb": "Leap, steer, nail the tiny pool. 3 lives.",
  "how": "Hold anywhere to charge your jump (the meter swings up and down), then let go to leap off the cliff. Too weak and you hit the cliff, too strong and you hit the far wall. While you fall, hold the left or right side (or the arrow keys) to steer. The canyon gets narrower toward the bottom, and rocks stick out of the walls on deeper dives. Land in the pool to score, more for hitting the middle and +100 for a PERFECT. Every dive is deeper and tighter. You get 3 lives: hit a wall and you climb back up to try that same dive again. Lose all 3 and the run is over.",
  "max": 99999
}, {
  "file": "g_hook.js",
  "key": "hook",
  "name": "Hook Dawg",
  "icon": "🪝",
  "blurb": "Hold to hook, let go to fling. Swing forever.",
  "how": "Hold anywhere to grab the glowing hook and swing. Let go to fling yourself forward. Let go on the upswing to fly far. Keep holding one hook and the swing winds up until you go all the way around; every full circle spins you faster, then let go to launch. Bounce pads at the bottom save you, but miss them and you're in the pit. Grab bones for +25, and do a full flip in the air for +50 (more for doubles). Hooks get farther apart and start to drift the farther you go.",
  "max": 99999
}, {
  "file": "g_airhockey.js",
  "key": "airhockey",
  "name": "Paw Hockey",
  "icon": "🏒",
  "blurb": "Air hockey vs the cat. First to 7.",
  "how": "Drag anywhere in the bottom half and your bulldog mallet follows just above your thumb. Swing through the puck fast to hit it hard, and bank it off the walls into the cat's goal at the top. First to 7 wins. Each goal is 100, a win is +500, and every shot on goal adds a little bonus. The cat starts sleepy but wakes up as the game goes on.",
  "cat": "sports",
  "max": 9999
}, {
  "file": "g_archery.js",
  "key": "archery",
  "name": "Bow Wow",
  "icon": "🏹",
  "blurb": "Archery. 10 arrows, mind the wind.",
  "how": "Put your thumb down and drag to move the crosshair onto the target, then let go to shoot. The wind pushes your arrow (watch the flag), and if you hold too long your aim starts to wobble. 10 arrows, bullseye is 10. Perfect is 100.",
  "cat": "sports",
  "max": 100
}, {
  "file": "g_blocks.js",
  "key": "blocks",
  "name": "Block Dawg",
  "icon": "🧱",
  "blurb": "Stack the blocks. Clear the lines.",
  "how": "Shapes fall into the well. Fill a whole row to clear it. Buttons: move ◀ ▶, rotate ⟳, drop ⤓. Or swipe left/right to move, swipe down to drop, tap the well to rotate. Tap the HOLD box to stash a piece for later (once per piece). The outline shows where it will land. 4 lines at once = big points. Don't let the stack reach the top!",
  "max": 9999999
}, {
  "file": "g_boneball.js",
  "key": "boneball",
  "name": "Bone Ball",
  "icon": "🎾",
  "blurb": "Daily: balance bones and balls.",
  "how": "Fill every square with a 🦴 or a 🎾. Each row and each column needs three of each. No more than two of the same can sit next to each other in a row or column. An = between two squares means they're the same; an × means they're different. Tap a square for a bone, again for a ball, again to clear. Gray squares are given. A new board every day, one go, one answer, and you never need to guess. Score: 700 for solving plus up to 300 for going quick. No clock on screen.",
  "cat": "den",
  "max": 1000,
  "puzzle": true
}, {
  "file": "g_bowl.js",
  "key": "bowl",
  "name": "Bowl-a-Dawg",
  "icon": "🎳",
  "blurb": "10 frames. Swipe to roll. Curve it.",
  "how": "Swipe up from the bottom to roll. Where you start = where you stand, the swipe's direction = your aim, bend the swipe to hook it, flick faster for more speed. Hit the pocket (just beside the head pin) for strikes. 10 frames, real scoring, 300 is perfect.",
  "cat": "sports",
  "max": 300
}, {
  "file": "g_crazy.js",
  "key": "crazy",
  "name": "Crazy Dawgs",
  "icon": "🎴",
  "blurb": "The color-matching card game vs 3 pups.",
  "how": "You vs Rex, Biscuit and Duke. Match the top card by color or by number/symbol. Skip ⊘ skips the next player, Reverse ⇄ flips direction, +2 makes the next player draw 2 and lose their turn, Wild lets you pick the color, Wild +4 picks the color and makes the next player draw 4. Can't play? Tap the deck to draw one (play it if it fits). Down to 2 cards? Tap BARK! before you play, or get caught and draw 2. Win a hand to score the cards left in everyone's hands (numbers = face value, action cards 20, wilds 50). First to 200 wins. Score: your points, +100 for winning the match.",
  "cat": "den",
  "max": 2000
}, {
  "file": "g_sevens.js",
  "key": "sevens",
  "name": "7 Up 7 Down",
  "icon": "7️⃣",
  "blurb": "Build up and down from the 7s. First one out wins.",
  "how": "You vs Rex, Biscuit and Duke. The 7♠ starts. Build each suit up from its 7 to the K and down to the A. Spades are boss: the 8♥ needs the 7♥ and the 8♠ down. If a card fits you must play one. The 🃏 joker is wild: play it as any card that fits (you must if it's your only move), and the real card it covers is dead and worth 50 if you're stuck with it (marked DEAD 50 in your hand). Stuck? The player on your left gives you a card; when Duke is stuck, you give him one. First one out wins the hand. Cards left count against you: 2-7 = 5, 8-10 and faces = 10, A = 20, joker = 50. Three hands, low total wins. Score: 900 minus 2 per point, +100 for winning.",
  "cat": "den",
  "max": 1000
}, {
  "file": "g_crib.js",
  "key": "crib",
  "name": "Cribbage",
  "icon": "📌",
  "blurb": "Cribbage vs Old Tom the cat. First to 121.",
  "how": "Two-player cribbage against Old Tom. Tap 2 cards to send to the crib, then TO CRIB. Then peg: take turns playing cards without going over 31 (15 and 31 = 2, pairs, runs, last card = 1). If you can't play, it's a Go. Then hands and the crib are counted for you, step by step. First to 121 wins; win before Tom reaches 91 for a skunk. Score: win = 100 + what you win by (+100 for a skunk).",
  "cat": "den",
  "max": 500
}, {
  "file": "g_cross.js",
  "key": "cross",
  "name": "Dawgger",
  "icon": "🐸",
  "blurb": "Cross the street. Don't get flattened.",
  "how": "Swipe (or tap above/below/left/right of the pup) to hop one square. Dodge the traffic, ride the logs and floats across the creek (no swimming!), and hop into an empty dog house. Fill all 5 houses to level up. 30 seconds per crossing, 3 lives.",
  "max": 99999
}, {
  "file": "g_darts.js",
  "key": "darts",
  "name": "Dawg Darts",
  "icon": "🎯",
  "blurb": "10 rounds, 3 darts. Steady paws.",
  "how": "Touch and hold to aim (the crosshair floats just above your thumb). It wobbles like a shaky paw, worse the longer you hold. Let go to throw. 10 rounds of 3 darts. Triple ring x3, double ring x2, bull 50. Same number 3 times in a round = +50 hat trick.",
  "cat": "sports",
  "max": 9999
}, {
  "file": "g_dash.js",
  "key": "dash",
  "name": "Dawg Dash",
  "icon": "🛹",
  "blurb": "Endless runner. Swipe to dodge trains.",
  "how": "Swipe LEFT or RIGHT to switch tracks, UP to jump the low barriers, DOWN to slide under the high bars. Trains block a whole track: dodge them, or run up a ramp onto the roof and hop from car to car (and across to trains on other tracks). Grab bones for points. Red trains are moving and come at you fast. Swipe sideways into the side of a train and you only stumble, but the dogcatcher closes in, and a second stumble before he drops back gets you caught. 🧲 pulls bones in, ⭐ doubles points, 🛹 lets you survive one crash, 🚀 flies you over everything for a few seconds, 👟 lets you jump right onto train roofs. It gets faster the longer you go.",
  "max": 999999
}, {
  "file": "g_dawgball.js",
  "key": "dawgball",
  "name": "Dawg Ball",
  "icon": "🧢",
  "blurb": "Doodle-style batting vs the Cats.",
  "how": "You bat, the Alley Cats pitch. Tap anywhere to swing. Any fair ball is a hit - the farther it goes, the more bases. The only way out is swinging and missing: 3 whiffs and the game is over (taking a pitch or fouling one off is free). Early pulls it to left, late goes to right, right on time crushes it. Every 3 runs a nastier pitcher comes in and the timing gets tighter. Score: runs x10.",
  "cat": "sports",
  "max": 999
}, {
  "file": "g_derby.js",
  "key": "derby",
  "name": "Dawg Derby",
  "icon": "⚾",
  "blurb": "Home run derby. Time your swing.",
  "how": "The cat pitches, you tap anywhere to swing when the ball reaches the plate. Perfect timing = a moonshot. Any swing that isn't a homer is an out, and so is taking a strike. Balls wide of the plate are free: let them go. 10 outs. Score = total home-run feet.",
  "cat": "sports",
  "max": 99999
}, {
  "file": "g_dig.js",
  "key": "dig",
  "name": "Dig Dawg",
  "icon": "⛏️",
  "blurb": "Dig tunnels, bark critters until they pop.",
  "how": "Press and drag in a direction to dig that way; let go to stop. Tap anywhere to BARK in the direction you're facing. Each bark puffs a mole or badger up a little; four barks and it pops. Stop barking and it shrinks back. Critters chase you through your tunnels and can sneak through dirt as ghostly eyes. Dig out the dirt under a 🪨 rock and it falls, squashing anything below (big points, and watch your own head). Deeper critters are worth more. Clear them all to go to the next yard. 3 lives.",
  "max": 999999
}, {
  "file": "g_drip.js",
  "key": "drip",
  "name": "Dawg Drip",
  "icon": "👗",
  "blurb": "Style the pup. Win the runway.",
  "how": "Each round has a theme. You get 30 seconds: use the tabs at the bottom to pick a hat, top, eyewear, shoes, an accessory and a color. Hit WALK THE RUNWAY and 3 judges score theme match, color harmony and completeness. Perfect 10s earn bonus points. 5 rounds.",
  "max": 9999
}, {
  "file": "g_drive.js",
  "key": "drive",
  "name": "Road Dawg",
  "icon": "🚙",
  "blurb": "Floor it. Weave through traffic.",
  "how": "Drag or hold anywhere: the car steers toward your finger. Quick tap = TURBO (3 s cooldown). Dodge traffic and oil slicks, stay off the grass, grab ⛽ before the tank runs dry. 🦴 = +50. 3 bonks and you're done.",
  "max": 99999
}, {
  "file": "g_mad.js",
  "key": "mad",
  "name": "Mad Dawg",
  "icon": "🛻",
  "blurb": "Physics car levels. Don't flip!",
  "how": "Get the car to the checkered flag. Hold the RIGHT side of the screen to drive and the LEFT side to brake and back up (arrow keys work too). In the air, gas tips the nose up and brake tips it down, so use them to land on your wheels. If the Big Dawg's head (or a closed car's roof) touches anything, or you fall in a pit, the level restarts. Bridges, seesaws, crushers, wrecking balls, elevators and a new car every few levels. ↻ restarts, ☰ picks a level. Score is your career total: every level you beat counts once, 1000 + up to 500 for a fast time.",
  "max": 99999
}, {
  "file": "g_duck.js",
  "key": "duck",
  "name": "Duck Dawg",
  "icon": "🦆",
  "blurb": "Tap the ducks before they fly off.",
  "how": "Ducks flap up out of the grass. Tap them to pop them with the tennis-ball launcher. 3 shots per release, 10 ducks a round (2 at a time from round 3). Hit at least 6 of 10 to pass (it goes up later). 500+ points a duck, more each round, 10/10 = perfect bonus.",
  "cat": "sports",
  "max": 99999
}, {
  "file": "g_dvz.js",
  "key": "dvz",
  "name": "Dawgs vs Zombies",
  "icon": "🧟",
  "blurb": "Lane defense. Hold the yard.",
  "how": "Zombies shuffle in from the right. Tap a defender you've placed to UPGRADE it (★2 from wave 2, ★3 from wave 4) or DIG it up for half your bones back. Tap falling 🦴 to collect bones. Tap a card at the top, then tap a square to post it: 🥣 Bowls make bones, 🎾 Launchers shoot, 🏠 Doghouses block, ❄️ Snow Pups slow them down, 💣 Bark Bombs blow up everything nearby. Each lane has one lawn mower for emergencies. If a zombie gets past it, game over.",
  "max": 99999
}, {
  "file": "g_euchre.js",
  "key": "euchre",
  "name": "Euchre",
  "icon": "🃏",
  "blurb": "You + Biscuit vs the cats. First to 10.",
  "how": "Classic euchre with you and your partner Biscuit (top) against two cats. Round 1: order up the turned card for trump, or pass. Round 2: name a different suit (the dealer has to call: stick the dealer). Tap ALONE to play without your partner for 4 points. Follow suit if you can; the jack of trump (right bower) and the other jack of the same color (left bower) are the top trumps. 3-4 tricks = 1 point, all 5 = 2, euchred = 2 for the other team. First to 10. Score: win = 100 + 10 for every point you win by.",
  "cat": "den",
  "max": 300
}, {
  "file": "g_fg.js",
  "key": "fg",
  "name": "Kick Dawg",
  "icon": "🥅",
  "blurb": "Field goals. Read the wind. Split the uprights.",
  "how": "Two taps per kick. TAP to lock the swinging AIM arrow, then TAP to lock the POWER meter (the white line is about the least power that gets there). WIND (the box, and the flags on the posts) bends the ball, so aim into it. Kicks run 20 to 60 yards and move around the field: first the hashes, then wide angles from out by the numbers. Each make scores its yards plus an angle bonus. Hit 1,000 points and you're in PRO RANGE: nothing shorter than 40 yards and the wind really picks up. 3 misses and you're done.",
  "cat": "sports",
  "max": 9999
}, {
  "file": "g_golf.js",
  "key": "golf",
  "name": "Dawg Golf",
  "icon": "🏌️",
  "blurb": "Front nine, par 36. Three-tap swing. Mind the wind.",
  "how": "Tap to start the swing, tap again while the marker is in the GREEN ZONE around the PIN flag (it already counts wind, lie and roll) to hit it the right distance, then tap the blue spot on the way back to hit it straight. On the green, one tap in the green zone putts. The club is picked for you; tap the yellow CLUB bar to switch. Water costs a stroke, trees knock the ball down, pick up at 8. Par 36: fewest strokes wins.",
  "cat": "sports",
  "max": 72,
  "low": true,
  "fmt": function fmt(n) {
    return n > 0 ? n + " (" + (n === 36 ? "E" : (n > 36 ? "+" : "") + (n - 36)) + ")" : "—";
  }
}, {
  "file": "g_golf.js",
  "key": "golf18",
  "name": "Dawg Golf 18",
  "icon": "🏌️",
  "blurb": "The full 18, par 74. Back nine plays longer and windier.",
  "how": "Tap to start the swing, tap again while the marker is in the GREEN ZONE around the PIN flag (it already counts wind, lie and roll) to hit it the right distance, then tap the blue spot on the way back to hit it straight. On the green, one tap in the green zone putts. The club is picked for you; tap the yellow CLUB bar to switch. Water costs a stroke, trees knock the ball down, pick up at 8. Par 74 over 18 holes: fewest strokes wins.",
  "cat": "sports",
  "max": 144,
  "low": true,
  "fmt": function fmt(n) {
    return n > 0 ? n + " (" + (n === 74 ? "E" : (n > 74 ? "+" : "") + (n - 74)) + ")" : "—";
  }
}, {
  "file": "g_guess.js",
  "key": "guess",
  "name": "Guess",
  "icon": "🔍",
  "blurb": "Daily: hot or cold? Find the pick.",
  "how": "Every day there's a hidden pick from a category: TV Shows, Movies, Animals or Pro Teams (it rotates). Start typing and tap a match to guess. Each guess gets a number: how similar it is to the answer, ranked against everything in the list. #1 is the answer, #2 is the most similar thing, and something like #80 is way off. Lower is warmer. Similar means things like genre, decade and network for shows and movies, class and habitat for animals, and league and city for teams. Your latest guess shows on top, and all your guesses are listed closest first. 15 guesses, one game a day. Score: 1000 for getting it in one, 50 less for each extra guess. Miss it and you get up to 200 for how close you got.",
  "cat": "den",
  "max": 1000,
  "puzzle": true
}, {
  "file": "g_digd.js",
  "key": "digd",
  "name": "Dig",
  "icon": "🦴",
  "blurb": "Daily: rare answers dig deeper.",
  "how": "Seven prompts a day, like \"Name a pizza topping\". Tap Dig, then you have 25 seconds to type one answer and hit Dig again. Not on the list? Keep trying until the clock runs out. The rarer your answer, the deeper you dig: Topsoil 20 ft, Bone 60, Buried Bone 100, Fossil 140. Get all seven and you dig 20 more, so 1000 ft is the bottom. Everyone gets the same prompts. When you're done you'll see what the rest of the crew said, and an answer nobody else gave gets an Only Dawg badge.",
  "cat": "den",
  "max": 1000,
  "puzzle": true
}, {
  "file": "g_harvest.js",
  "key": "harvest",
  "name": "Harvest Dawg",
  "icon": "🚜",
  "blurb": "Drive a giant combine. Clear the crops.",
  "how": "Hold your thumb down and drag: the combine drives toward your finger and its giant header cuts everything it rolls over. Clear 90% of the field before the clock runs out to move on (plus bonus time). Rocks stop you dead and cost 3 seconds. Don't run over the cows. Wheat, then corn, then sunflowers: worth more each field.",
  "max": 99999
}, {
  "file": "g_hive.js",
  "key": "hive",
  "name": "Hive",
  "icon": "🐝",
  "blurb": "Daily: make words from 7 letters.",
  "how": "Make words of 4 or more letters using the 7 letters. Every word must use the center letter, and letters can be used more than once. 4-letter words are worth 1 point; longer words are worth 1 point per letter. A word that uses all 7 letters is a pangram and earns 7 extra points. Climb the ranks from Pup to Big Dawg. Come back any time today; your score posts to the leaderboard as you go.",
  "cat": "den",
  "max": 999,
  "puzzle": true
}, {
  "file": "g_hoops.js",
  "key": "hoops",
  "name": "Dawg Hoops",
  "icon": "🏀",
  "blurb": "60 seconds. Flick it in.",
  "how": "Flick up from the ball toward the hoop to shoot. Faster flick = more power, aim with the angle. 2 points a bucket, 3 in the last 15 seconds, +1 for a swish, and 3 in a row doubles your points. Past 20 points the hoop starts moving!",
  "cat": "sports",
  "max": 9999
}, {
  "file": "g_hop.js",
  "key": "hop",
  "name": "Hydrant Hop",
  "icon": "🧯",
  "blurb": "Run, jump the hydrants, grab the bones.",
  "how": "The pup runs on his own. Tap anywhere to jump, tap again in the air to double jump. Hop hydrants, puddles, mailboxes and the mailman. Stay LOW under pigeons and frisbees. Bones are +10. One bonk and it's over.",
  "max": 99999
}, {
  "file": "g_jump.js",
  "key": "jump",
  "name": "Pup Jump",
  "icon": "🐶",
  "blurb": "Bounce up forever. Don't look down.",
  "how": "The pup bounces by itself. Hold the left or right side of the screen (or drag) to steer. Fly off one edge to come out the other. Bones launch you sky high, boxes break after one bounce. Land on cats and squirrels to bop them (+50), but don't bump into them. Don't fall!",
  "max": 999999
}, {
  "file": "g_kickret.js",
  "key": "kickret",
  "name": "Dawg Return",
  "icon": "🏃",
  "blurb": "Return the kick. Juke the cats. Score.",
  "how": "Catch the kickoff and run it back. Hold and drag anywhere to steer: the dog runs toward your finger and speeds up while you hold. Your pups block cats they touch. DOUBLE-TAP to juke: a quick spin move that makes any cat who dives at you whiff (+1 point each), then it recharges for a few seconds. Touchdown = 7 points and the cats get faster. Tackled = yards/10 points. 3 returns.",
  "cat": "sports",
  "max": 9999
}, {
  "file": "g_leash.js",
  "key": "leash",
  "name": "Leash",
  "icon": "🦮",
  "blurb": "Daily: one path, every square.",
  "how": "Walk the dog! Drag from 1 and draw a single path that hits the numbers in order (1, 2, 3…) and fills every square on the board. Move up, down, left or right, never diagonally. Drag back over your path to undo, or tap any square on it to cut the path there. A new board every day, one go, and there's only one answer. Score: 700 for solving, plus a bonus of up to 300 for going quick. No clock on screen, so take your time.",
  "cat": "den",
  "max": 1000,
  "puzzle": true
}, {
  "file": "g_links.js",
  "key": "links",
  "name": "Links",
  "icon": "🔗",
  "blurb": "Daily: link the word chain.",
  "how": "Seven words in a chain. Each word plus the next one makes a compound word or phrase: SNOW → BALL (snowball) → PARK (ballpark) → WAY (parkway)… The top and bottom words are given, and every word in between shows its first letter. Tap a row, type your guess, and hit Enter. A wrong guess shows one more letter; stuck? Hint shows one too. Work from either end. Every chain can be finished, and you get one per day. Score: 900 for finishing, minus 40 for every extra letter shown, plus up to 100 for going quick. No clock on screen.",
  "cat": "den",
  "max": 1000,
  "puzzle": true
}, {
  "file": "g_mahjong.js",
  "key": "mahjong",
  "name": "Mahjong",
  "icon": "🀄",
  "blurb": "Daily: match pairs, clear the board.",
  "how": "Clear the board by matching pairs of the same tile. You can only take a tile that's free: nothing stacked on top of it, and its left or right side open. Free tiles are bright; blocked ones are shaded. Stuck? Hint shows a pair and Shuffle mixes the tiles left; each costs a few points. Same board for everyone, one go per day, always solvable. Score: 1000 for clearing the board, plus a bonus of up to 500 for going quick, minus a little for each hint or shuffle. No clock on screen, so take your time.",
  "cat": "den",
  "max": 1500,
  "puzzle": true
}, {
  "file": "g_midi.js",
  "key": "midi",
  "name": "The Midi",
  "icon": "📰",
  "blurb": "Daily: a 7×7 crossword.",
  "how": "A 7×7 crossword, a step up from the Mini. Tap a square to pick it; tap it again to switch between Across and Down. The clue shows above the keyboard; tap the arrows on either side to jump between clues. Type to fill in. Check marks any wrong squares red, but it costs 150 points, so only if you're stuck. One puzzle a day, the same for everyone. Score: 700 for solving plus up to 300 for speed (it fades over 15 minutes).",
  "cat": "den",
  "max": 1000,
  "puzzle": true
}, {
  "file": "g_mjrush.js",
  "key": "mjrush",
  "name": "Mahjong Rush",
  "icon": "🀄",
  "blurb": "Endless tile matching vs the clock.",
  "how": "Match pairs of free tiles (nothing on top, left or right side open) before the clock runs out. Every match adds 2 seconds. Match again within 3 seconds to build a combo (x2, x3, up to x5) for bigger points. Clear the board for +25 seconds and a level bonus, then a new board deals. Out of matches? Shuffle is free but costs 5 seconds. Hint costs 5 seconds too.",
  "max": 999999
}, {
  "file": "g_mjrush.js",
  "key": "mjzen",
  "name": "Mahjong Zen",
  "icon": "🍵",
  "blurb": "Relaxed endless tile matching. No clock.",
  "how": "The relaxed one: no clock, ever. Match pairs of free tiles (nothing on top, and the left or right side open). Clear a board and a new one deals. Hints and shuffles are free, and it reshuffles for you if you run out of matches. Leave any time; your board is saved. Tap Finish when you want to post your score: 10 per match and 200 per board cleared.",
  "max": 999999
}, {
  "file": "g_party.js",
  "key": "party",
  "name": "Dawg Party",
  "icon": "🎉",
  "blurb": "5 random party minigames. One total score.",
  "how": "Five quick minigames, picked at random every run: Dawg Says, Floor Is Lava, Don't Wake Big Dawg, Face Lift, Tug of Woof and Treat Rain. Each one tells you what to do at the start. Your score is the total of all five.",
  "max": 1500
}, {
  "file": "g_pips.js",
  "key": "pips",
  "name": "Pips",
  "icon": "🎲",
  "blurb": "Daily: dominoes that fit the rules.",
  "how": "Three new domino puzzles every day: Easy, Medium and Hard. Tap a domino, tap ROTATE to turn it, then tap the board to drop it. Tap a placed domino to pick it back up. Every colored region has a rule: a number means its pips add up to that, = means all the same, ≠ means all different, < and > mean the total is under or over. Use every domino. One try each per day; progress is saved. Score: solving is worth most of Easy 1000 / Medium 2000 / Hard 3000, plus a small bonus for going quick. No clock on screen, so take your time.",
  "cat": "den",
  "max": 3000,
  "puzzle": true
}, {
  "file": "g_pks.js",
  "key": "pks",
  "name": "Pup Kicks",
  "icon": "⚽",
  "blurb": "Penalty kicks. Beat the cat keeper.",
  "how": "Flick up from the ball toward the goal. Aim left or right, flick longer to shoot higher (too long sails over). Bend your flick to curl it. Top corners are worth +50. The cat keeper learns your favorite side, so mix it up. 3 misses and you're out.",
  "cat": "sports",
  "max": 9999
}, {
  "file": "g_pool.js",
  "key": "pool",
  "name": "Dawg Pool",
  "icon": "🎱",
  "blurb": "8-ball vs the pool shark cat.",
  "how": "One rack of 8-ball vs the pool shark cat. Drag anywhere to swing the cue (or tap a spot to aim at it). Pull the POWER slider down and let go to shoot. Sink your group (solids or stripes), then the 8. Scratch or miss = ball in hand: drag the cue ball. Early 8 loses the rack. Scoring: 50 per ball, +75 for each extra ball in one shot, a growing bonus for sinking shot after shot (RUN x3...), 300 for the rack, 500 for the win, and up to 600 more for winning in fewer shots.",
  "cat": "sports",
  "max": 9999
}, {
  "file": "g_pop.js",
  "key": "pop",
  "name": "Pup Pop",
  "icon": "🎈",
  "blurb": "Fling darts, pop balloons.",
  "how": "Drag back anywhere and let go to fling a dart, like a slingshot. Darts arc and pop every balloon they fly through. Pop the target number before you run out of darts. 💣 balloons blow up their neighbors, 🎁 gives a bonus dart.",
  "max": 99999
}, {
  "file": "g_punch.js",
  "key": "punch",
  "name": "Pup Punch",
  "icon": "🥊",
  "blurb": "Dodge, counter, knock 'em out.",
  "how": "Tap the left or right half to jab. Swipe left/right to dodge, swipe down to block. Watch the glowing glove: yellow = jab (dodge or block), orange = hook (dodge AWAY from that glove), red = uppercut (dodge, don't block). Hit back after they miss, or when a 🎯 shows on one side. 3 knockdowns = KO. Beat all 4 to be champ.",
  "cat": "sports",
  "max": 99999
}, {
  "file": "g_pupman.js",
  "key": "pupman",
  "name": "Pup-Man",
  "icon": ":dawgW:",
  "blurb": "Gobble kibble. Dodge the mailmen.",
  "how": "Swipe (or tap a side of the dog) to steer through the maze and gobble every kibble. Turns are saved until the next opening. Big bones in the corners scare the chasers, so chomp them for 200, 400, 800, 1600. 3 lives.",
  "max": 999999
}, {
  "file": "g_putt.js",
  "key": "putt",
  "name": "Putt Pup",
  "icon": "⛳",
  "blurb": "9 holes of backyard mini golf.",
  "how": "9 holes. Drag back from the tennis ball like a slingshot, then let go to putt. The further you pull, the harder the shot. Ace = 50, 2 strokes = 40, 3 = 30, 4 = 20, 5 = 10, 6 = 5. Water costs a stroke. Max 6 strokes per hole.",
  "max": 450
}, {
  "file": "g_putt.js",
  "key": "putt18",
  "name": "Putt Pup 18",
  "icon": "⛳",
  "blurb": "The full 18. Back nine included.",
  "how": "18 holes. Drag back from the tennis ball like a slingshot, then let go to putt. The further you pull, the harder the shot. Ace = 50, 2 strokes = 40, 3 = 30, 4 = 20, 5 = 10, 6 = 5. Water costs a stroke. Max 6 strokes per hole. The back nine adds a loop-de-loop, deck tunnels, a sprinkler, a seesaw, lawnmowers, an island green and the doghouse.",
  "max": 900
}, {
  "file": "g_pupshot.js",
  "key": "pupshot",
  "name": "Pup Shot",
  "icon": "🌀",
  "blurb": "Fling it, warp to it, dunk it. 20 courts.",
  "how": "Hold your thumb on the screen (or hold the space bar) to charge, then let go to shoot. The angle is always the same and your pup always shoots toward the hoop, so it's all about how long you hold: the power meter fills up, then drops back down if you hold too long. While the ball is flying, TAP anywhere (or press space) to warp your pup to the ball, then shoot again from right there, even in mid-air. Keep holding after the warp tap to start charging right away. Get it through the hoop. Each court is worth 500 if you make it in par shots (the stars), 100 less for each extra shot. Later courts add pink pads that bounce the ball higher, bombs that blast it away and magnets that bend its path. If the ball flies off the court it comes back to the start. Stuck? Tap ↺ to restart the court. 20 courts.",
  "max": 99999
}, {
  "file": "g_blumji.js",
  "key": "blumji",
  "name": "Blumji Bounce",
  "icon": "🚩",
  "blurb": "Bounce platform to platform. Reach the flag. 20 stages.",
  "how": "Hold your thumb on the screen (or hold the space bar) to charge, then let go to bounce. The angle is always the same and your pup faces the next platform, so it's all about how long you hold: the power meter fills up, then drops back down if you hold too long. Land on a platform to stand there, then bounce again. Reach the 🚩 flag platform to clear the stage. Miss and you drop back to the last platform you stood on (that bounce still counts). Pink pads bounce you back up, blue platforms slide side to side and carry you with them. Spikes send you back to your last platform, and grey walls bounce you back the way you came. Each stage is worth 500 if you make it in par bounces (the stars), 100 less for each extra bounce. Stuck? Tap ↺ to restart the stage. 20 stages.",
  "max": 99999
}, {
  "file": "g_rummy.js",
  "key": "rummy",
  "name": "Rummy Dawgs",
  "icon": "🧮",
  "blurb": "Number-tile rummy vs Rex and Duke. 3 rounds, classic scoring.",
  "how": "Get rid of all your tiles. Sets are RUNS (3+ in a row, same color, like 4-5-6 red) or GROUPS (3 or 4 of the same number, all different colors). The 🐶 joker can stand in for any tile. Your first play each round has to add up to 30+ using only your own tiles. After that, rework the table however you like: take tiles off sets, split them, combine them, as long as every set on the table is valid when you tap Done. Tap tiles to select them, then tap New set or the + at the end of a set to move them there. Undo puts the table back. Nothing to play? Tap Draw. Classic scoring, 3 rounds: when someone goes out, everyone else loses the face value of the tiles left in their rack (jokers 30) and the winner gains it all. If the pool runs out first, the lowest rack wins and the others lose the difference. Highest total after 3 rounds wins the match. Score: 300 + your match total, +100 for winning the match.",
  "cat": "den",
  "max": 800
}, {
  "file": "g_skipbo.js",
  "key": "skipbo",
  "name": "Skip-Bo Dawgs",
  "icon": "🔢",
  "blurb": "The stockpile card game vs Rex and Duke.",
  "how": "Be the first to empty your stockpile (left, top card face up). The 4 building piles in the middle go up from 1 to 12, any color; at 12 a pile clears. Orange 🐶 cards are wild and count as whatever the pile needs. On your turn you fill up to 5 cards, then play as many cards as you like from your hand, the top of your stockpile, or the tops of your 4 discard piles: tap a card, then tap a building pile. Use your whole hand and you draw 5 more. To end your turn, tap a hand card and then one of your discard piles. Only the top card of each discard pile can be played, so stack them high-to-low. Quick game: 20-card stockpiles; Classic: 30. Win = 25 + 5 for each card left in the pups' stockpiles. Score: win = 100 + that; lose = 5 for every stockpile card you got rid of.",
  "cat": "den",
  "max": 500
}, {
  "file": "g_waffle.js",
  "key": "waffle",
  "name": "Waffle",
  "icon": "🧇",
  "blurb": "Daily: swap letters, fix six words.",
  "how": "The waffle holds six five-letter words: three across and three down. Every letter is already on the board, just in the wrong spots. Tap a tile, then tap another to swap them. Green means right letter, right spot (it locks). Yellow means that letter belongs somewhere else in its row or column (tiles where words cross count for both). Gray means it's not in that row or column. Every board can be solved in 10 swaps and you get 15; each swap you have left when you finish is a star, up to 5. One board a day. Score: 500 for solving plus 100 per star. Run out of swaps and you get 10 per green tile.",
  "cat": "den",
  "max": 1000,
  "puzzle": true
}, {
  "file": "g_scapes.js",
  "key": "scapes",
  "name": "Scapes",
  "icon": "🍂",
  "blurb": "Daily: swipe to fill the crossword.",
  "how": "Drag your finger from letter to letter on the wheel to spell a word, then let go. Words that fit the crossword drop into place. Every word uses only the wheel's letters, each letter once. Slide back over a letter to undo it. Real words that aren't in the crossword count as bonus words (🔍). 🔀 shuffles the wheel for a fresh look. 💡 shows one letter (it costs 50 pts). One board a day. Score: 700 for filling the board, minus 50 per hint (never below 300), plus 50 per bonus word, up to 6.",
  "cat": "den",
  "max": 1000,
  "puzzle": true
}, {
  "file": "g_retro.js",
  "key": "retro",
  "name": "Retro Dawgs",
  "icon": "🏟️",
  "blurb": "Retro Bowl-style season. Win the Big Dawg Bowl.",
  "how": "A Retro Bowl-style season. You play offense; the cats' drives are simmed. The ball snaps itself. DRAG BACK anywhere and let go to lob a pass to the circle (lead your guy). TAP the RB (H) to hand off, SWIPE UP to scramble. With the ball, drag to steer, flick sideways to juke, flick up to dive. 4th down: go, punt or kick (swipe up through the posts). 12 games, top 4 make the playoffs, win the Big Dawg Bowl. Wins earn Bones 🦴 to train players and sign free agents. Score: points + 150 a win + 300 a playoff win + 1000 for the title.",
  "cat": "sports",
  "max": 9999
}, {
  "file": "g_seven.js",
  "key": "seven",
  "name": "Dawg 7s",
  "icon": "🏈",
  "blurb": "7-on-7 passing football. Pick a play, hit the open dog.",
  "how": "7-on-7: no linemen, every play is a pass. Pick one of three plays, and your receivers run their routes. TAP a receiver once to pump-fake to him (the cats near him bite and jump the fake), DOUBLE-TAP to really throw. Green ring = open, yellow = tight, red = covered (picks happen!). Throw within 4 seconds or you get sacked. After the catch, DRAG to steer him through the cats. 4 downs to reach the yellow line 10 yards ahead, like real football. Touchdown = 7 points and the cats get quicker; every first down is +1. Turn it over 3 times and the game's over.",
  "cat": "sports",
  "max": 999
}, {
  "file": "g_sgroups.js",
  "key": "sgroups",
  "name": "Sports Groups",
  "icon": "🏟️",
  "blurb": "Daily: Groups, sports edition.",
  "how": "Find four groups of four sports things that share something. Tap four tiles, then Submit. Watch for tiles that seem to fit more than one group. Gold is the easiest group, then green, blue, and purple. You get 4 mistakes and one go per day. Score: a solve is 900, minus 100 per mistake, plus a small bonus (up to 100) for going quick, so a perfect solve beats a fast sloppy one. Missing it is 50, plus 100 per group you found. No clock on screen, so take your time.",
  "cat": "den",
  "max": 1000,
  "puzzle": true
}, {
  "file": "g_shred.js",
  "key": "shred",
  "name": "Shred Dawg",
  "icon": "⛷️",
  "blurb": "Ski the endless mountain. Outrun the snow-cat.",
  "how": "Hold anywhere and the dog turns to face your finger: straight down is fastest, sideways nearly stops you. Let go to keep your heading. Tap to hop over rocks, stumps, moguls, pups and small trees. Hit a ramp for big air and tap in the air to flip (+40 style), but finish the flip before you land. Ski between two flags for +10. Crashing just costs time. Past 2000 m the giant snow-cat chases you and it keeps getting faster. Score = meters + style.",
  "cat": "sports",
  "max": 99999
}, {
  "file": "g_smash.js",
  "key": "smash",
  "name": "Squirrel Smash",
  "icon": "🐿️",
  "blurb": "Whack-a-mole. Bop squirrels, not pups.",
  "how": "Squirrels pop out of the holes. Tap them fast. Golden ones are worth extra. Don't bop the pups. 30 seconds on the clock.",
  "max": 9999
}, {
  "file": "g_solitaire.js",
  "key": "solitaire",
  "name": "Solitaire",
  "icon": "🂡",
  "blurb": "Classic solitaire. Get every card home.",
  "how": "Build four piles at the top, one per suit, from Ace up to King. Down below, stack cards in descending order, alternating red and black (a red 7 on a black 8). Only a King can go in an empty column. Tap the deck to flip a card; tap the empty deck to turn the pile back over (as many times as you like). Tap any card to send it to its best spot, or drag it where you want. Undo as much as you want. Score: 10 for every card you get home, plus 300 for clearing the board and a small bonus for finishing quick. Max 1000.",
  "cat": "den",
  "max": 1000
}, {
  "file": "g_squad.js",
  "key": "squad",
  "name": "Squirrel Squadron",
  "icon": "🚀",
  "blurb": "Blast the swooping squadron out of the sky.",
  "how": "Slide your thumb anywhere to move the bulldog left and right. He fires bones on his own. Squirrels, cats and big raccoons fly in and line up; then they peel off and dive at you, dropping acorns. Don't get hit! Raccoons take two bones. Hitting a flier while it's diving is worth double (raccoons 400). Clear the sky to start the next wave. 3 lives, plus a bonus life at 20,000.",
  "max": 999999
}, {
  "file": "g_sudoku.js",
  "key": "sudoku",
  "name": "Sudoku",
  "icon": "🔢",
  "blurb": "Daily: Easy, Medium and Hard.",
  "how": "Three new sudokus every day, the same for everyone. Fill the grid so every row, column and 3x3 box has 1-9. Tap a square, then a number. NOTES lets you pencil in options. One try at each per day; your progress is saved if you leave. Score: solving is worth most of Easy 1000 / Medium 2000 / Hard 3000, with a small bonus for going quick. A wrong number just bounces back; it doesn't cost you anything. No clock on screen, so take your time. Your best of the three counts.",
  "cat": "den",
  "max": 3000,
  "puzzle": true
}, {
  "file": "g_swim.js",
  "key": "swim",
  "name": "Doggy Paddle",
  "icon": "🏊",
  "blurb": "Race the pool. Tap left, right, left, right.",
  "how": "Tap the LEFT and RIGHT halves of the screen one after the other. Same side twice or mashing = SLIP. Tap when the shrinking ring hits your pup for a PERFECT stroke. Every 6 strokes tap the blue BREATH button or you slow down. At the far wall, SWIPE DOWN for a flip turn. 50m per heat: Heat 1, Semifinal, Final. Top 2 advance. 1000/600/300/100 per heat + time bonus. Keys: ← → strokes, space = breath, ↓ = turn.",
  "cat": "sports",
  "max": 9999
}, {
  "file": "g_td.js",
  "key": "td",
  "name": "Yard Defense",
  "icon": "🏰",
  "blurb": "Tower defense. Post pups, guard the yard.",
  "how": "Critters march down the path. Pick a dog at the bottom, then tap a round pad to post it. Tap a posted dog to see its range and UPGRADE it (up to ★3) or SELL it back for 75% of what you spent. Rack up points to unlock better dogs (Tennis Cannon, Sprinkler, Howler, then Frisbee Ace, Hydrant, Thunder Woof): tap a ★3 dog to swap it for the new model. A boss shows up every 5 waves, and every wave gets tougher. 10 lives; bosses take 4 if they get through.",
  "max": 99999
}, {
  "file": "g_lords.js",
  "key": "dlords",
  "name": "Dawg Lords",
  "icon": "👑",
  "blurb": "Hold back an endless cat horde. x99 gate. x2 tiles. Bosses.",
  "how": "An endless cat horde marches down the road and keeps getting bigger. Drag to move your cannon; each cannon fires one pup at a time. The middle of the road is one big x99 gate: every pup through it becomes 99, and every pup that hits the horde knocks out a cat and pushes them back. Each side lane is a conveyor held back by a barrier, and the barrier's number is how many pups it takes to break. Break it and the tiles behind it keep rolling down to you until the next barrier rolls in. Slide under them to catch them: blue +1 tiles on the left add a cannon each (20 behind every barrier), gold x2 tiles on the right double ALL your cannons. Missed tiles are gone. Each barrier is tougher than the last. The horde keeps multiplying, so late in a battle the x2s are what keep you alive. The catch: time spent on the sides is time not feeding the x99. Every so often a boss marches in with the horde; knock it out and catch its gold x2 drop. If the horde reaches your cannon it's over. Score is 10 points a second plus 250 per boss; coins buy permanent upgrades at camp, and the first battle each day pays double.",
  "max": 99999
}, {
  "file": "g_tennis.js",
  "key": "tennis",
  "name": "Dawg Open",
  "icon": "🎾",
  "blurb": "Tennis vs the cat. Time your swings.",
  "how": "Your dawg runs to the ball by himself. Tap to swing as the ball reaches the ring: early = cross-court, late = down the line, right on time = a deep rocket. Swipe left/right to aim, swipe up to lob. Serve: tap to toss, tap again at the top. Real tennis scoring, first to 4 games takes the set.",
  "cat": "sports",
  "max": 9999
}, {
  "file": "g_topdogs.js",
  "key": "topdogs",
  "name": "Top Dogs",
  "icon": "👑",
  "blurb": "Daily: one dog per row and column.",
  "how": "Place a 🐶 so every row, every column and every colored area has exactly one dog. Dogs can't touch each other, not even diagonally. Tap a square once to mark it ✕ (no dog here), twice for a dog, three times to clear. A new board every day, one go, and there's only one answer. Score: 700 for solving, plus a bonus of up to 300 for going quick. No clock on screen, so take your time.",
  "cat": "den",
  "max": 1000,
  "puzzle": true
}, {
  "file": "g_trail.js",
  "key": "trail",
  "name": "Dawg Trail",
  "icon": "🐂",
  "blurb": "Wagon-trail adventure. Get the pack west.",
  "how": "Lead 4 pups 1,200 miles to the Great Dog Park. Tap TRAVEL to roll on a day. Fast pace covers more ground but eats more kibble and gets pups sick. HUNT to catch squirrels for kibble (tap them before they run off). REST heals sick pups. Cross rivers, shop at forts. Score: pups who make it, kibble and treats left, plus a speed bonus.",
  "max": 9999
}, {
  "file": "g_trap.js",
  "key": "trap",
  "name": "Pup Trap",
  "icon": "🧀",
  "blurb": "Push crates. Trap the cats. Eat the cheese.",
  "how": "You're the pup. Tap or hold on the side you want to move. Walk into crates to push the whole row (if there's room at the end). Box in the cats: when EVERY cat on the board is stuck, they all turn into 🧀 cheese. Eat cheese for points. Clear 3 waves to finish a level. Gray rocks don't move. Get caught 3 times and it's over.",
  "max": 999999
}, {
  "file": "g_volley.js",
  "key": "volley",
  "name": "Beach Dawgs",
  "icon": "🏐",
  "blurb": "2-on-2 beach volleyball. Bump, set, SPIKE.",
  "how": "Hold and drag anywhere to run: your dawg follows your finger. The big shadow on the sand shows where the ball will land, so get under it. Tap when the ball reaches your head to BUMP it to your pup. The pup sets it up by the net: tap to jump and SPIKE (hit it at the top of your jump). Tap to serve. Rally scoring, first to 11. Points x100, +500 for a win, +25 per spike kill.",
  "cat": "sports",
  "max": 9999
}]);
if (BONUS_ON) defGameMeta([{
  file: "g_midi.js",
  key: "bmini",
  name: "Bonus Mini",
  icon: "🎁",
  blurb: "A one-time extra Mini. Here through Monday.",
  how: "A bonus 5×5 Mini, the same for everyone, here through Monday only. Tap a square to pick it; tap it again to switch between Across and Down. Check marks wrong squares red but costs 150 points. Score: 700 for solving plus up to 300 for speed.",
  cat: "den",
  puzzle: true,
  max: 1000
}]);
if (FEUD_ON) defGameMeta([{
  file: "g_feud.js",
  key: "feud",
  name: "Feud",
  icon: "🦃",
  blurb: "Survey says! Through Sunday.",
  how: "Five survey questions a day. Type an answer you think is on the board and hit Enter. Get it right and it flips over with its points. Miss and it's a strike, and three strikes ends the question (or tap Pass to move on). Thursday to Saturday use real polls, so you're guessing what America said, and the source is under each question. Sunday is the Crew Edition, built from the crew's own survey answers. Each question is worth up to 200: your share of the points on its board. Got a room full of people? Flip the switch at the top to Host: two teams on one screen, you flip the answers, hit Strike, and hand the pot to the team that wins the round. To put the board on a TV, open Feud on a computer, tap TV and type the code from the host's phone. Here through Sunday only.",
  cat: "den",
  puzzle: true,
  max: 1000
}]);
Object.values(GAMEDEFS).forEach(function (d) {
  ARC[d.key] = {
    name: d.name,
    icon: d.icon,
    how: d.how,
    cat: d.cat || "arcade",
    puzzle: !!d.puzzle,
    blurb: d.blurb || ""
  };
  ARC_BLURB[d.key] = d.blurb;
  if (aBest[d.key] == null) aBest[d.key] = 0;
});
markFreshHubs();
renderArcSub();
renderArcade();