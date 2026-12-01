// ---------- 7 Up 7 Down (The Den: the Sevens / Fan Tan card game) ----------
// You vs three CPU pups, 13 cards each. The 7 of spades opens. On your turn play a 7 to start a suit, or the next card
// up or down on a suit that's already out (8, 9 ... K going up, 6, 5 ... A going down). Spades control the board (Sam's family rule):
// a heart, club or diamond also needs the same rank of spades down (8♥ needs 7♥ and 8♠). If you can play you must; if not, you knock
// and the player on your left (the next to play) gives you a card of their choice. One joker (wild): play it as any card that
// would fit; you must play it if it's your only move. The real card it covers is dead, stuck in someone's hand.
// Scoring: points for cards left (2-7 = 5, 8-10 and faces = 10, A = 20, joker = 50), low total wins.
// First one out wins the hand and everyone else takes a point per card left. 3 hands, lowest total wins.
(function () {
  const NAMES = ["YOU", "REX", "BISCUIT", "DUKE"], FACES = [null, "🐕", ":dawgpog:", "🐶"];
  const HANDS = 3, COLS = [0, 1, 3, 2];              // board columns left to right: ♠ ♥ ♣ ♦ (suit numbers follow G.SUIT)
  const who = p => p === 0 ? "You" : NAMES[p];
  const HOW = "You vs Rex, Biscuit and Duke. The 7♠ starts. Build each suit up from its 7 to the K and down to the A. Spades are boss: the 8♥ needs the 7♥ and the 8♠ down. If a card fits you must play one. The 🃏 joker is wild: play it as any card that fits (you must if it's your only move), and the real card it covers is dead and worth 50 if you're stuck with it (marked DEAD 50 in your hand). Stuck? The player on your left gives you a card; when Duke is stuck, you give him one. First one out wins the hand. Cards left count against you: 2-7 = 5, 8-10 and faces = 10, A = 20, joker = 50. Three hands, low total wins. Score: 900 minus 2 per point, +100 for winning.";
  const isDead = (s, k) => !!s.jk && !k.j && s.jk.s === k.s && s.jk.r === k.r;
  const PTS = (k, s) => k.j || isDead(s, k) ? 50 : k.r === 1 ? 20 : k.r >= 8 ? 10 : 5;
  const rr = (c, x, y, w, h, r) => { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); };

  defGame({
    key: "sevens", name: "7 Up 7 Down", icon: "7️⃣", max: 1000, cat: "den",
    blurb: "Build up and down from the 7s. First one out wins.",
    how: HOW,
    save(G) {
      const s = G.s; if (s.phase !== "play") return null;
      const v = JSON.parse(JSON.stringify(Object.assign({}, s, { btns: [], fly: null, say: [null, null, null, null] })));
      return { label: `Hand ${s.hand} of ${HANDS} · you ${s.score[0]}`, v };
    },
    load(G, sv) { Object.assign(G.s, sv.v); G.s.wait = 0.6; G.s.msg = "Welcome back."; G.s.jSel = null; },
    reset(G) {
      G.s = { score: [0, 0, 0, 0], hand: 0, say: [null, null, null, null], btns: [], msg: "", fly: null, t: 0 };
      this.deal(G);
    },
    deal(G) {
      const s = G.s, d = []; s.hand++;
      for (let su = 0; su < 4; su++) for (let r = 1; r <= 13; r++) d.push({ s: su, r });
      d.push({ s: 4, r: 0, j: true });
      for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; }
      s.hands = [[], [], [], []]; d.forEach((k, i) => s.hands[i % 4].push(k));   // 53 cards: one player gets 14
      this.sortMine(s);
      s.lo = [0, 0, 0, 0]; s.hi = [0, 0, 0, 0]; s.first = true; s.lastK = null; s.jk = null; s.jSel = null; s.winner = -1; s.phase = "play"; s.wait = 0.9;
      s.turn = s.hands.findIndex(h => h.some(k => k.s === 0 && k.r === 7));
      s.msg = `${who(s.turn)} ${s.turn ? "has" : "have"} the 7♠ and ${s.turn ? "starts" : "start"}`;
    },
    sortMine(s) { s.hands[0].sort((a, b) => (a.j ? 9 : COLS.indexOf(a.s)) - (b.j ? 9 : COLS.indexOf(b.s)) || a.r - b.r); },
    // every card the joker could stand in for right now
    targets(s) { const t = []; for (let su = 0; su < 4; su++) for (let r = 1; r <= 13; r++) if (this.legal(s, { s: su, r })) t.push({ s: su, r }); return t; },
    // Spades control the board: a non-spade card also needs the same rank of spades already down (8♥ needs 7♥ and 8♠).
    legal(s, k) {
      if (s.first) return k.s === 0 && k.r === 7;
      if (k.j) return this.targets(s).length > 0;
      if (!s.lo[k.s]) return k.r === 7;                // 7♠ is always down after the first play
      const up = k.r === s.hi[k.s] + 1, dn = k.r === s.lo[k.s] - 1;
      if (k.s === 0) return up || dn;
      return (up && k.r <= s.hi[0]) || (dn && k.r >= s.lo[0]);
    },
    // how far a card is from being playable (0 = playable now)
    dist(s, k) {
      if (this.legal(s, k)) return 0;
      if (k.j) return 0;
      const lo = s.lo[k.s] || 8, hi = s.hi[k.s] || 6;
      if (k.r >= lo && k.r <= hi) return 99;           // dead: the joker took its spot
      let d = k.r > 7 ? k.r - hi : lo - k.r;
      if (k.s) d = Math.max(d, k.r > 7 ? k.r - s.hi[0] : s.lo[0] - k.r);
      return d;
    },
    say(s, p, txt) { s.say[p] = { txt, t: 1.4 }; },
    seat(G, p) { return p === 0 ? [G.W / 2, G.H - 90] : [G.W * (2 * p - 1) / 6, 60]; },
    play(G, p, i, t) {
      const s = G.s, j = s.hands[p][i].j, k = j ? t : s.hands[p][i], from = p === 0 ? this.handPos(G, Math.min(i, s.hands[0].length - 1)) : this.seat(G, p);
      s.hands[p].splice(i, 1); s.jSel = null;
      if (j) s.jk = { s: k.s, r: k.r };
      if (k.r === 7) s.lo[k.s] = s.hi[k.s] = 7; else if (k.r < 7) s.lo[k.s] = k.r; else s.hi[k.s] = k.r;
      s.first = false; s.lastK = k; s.fly = { k, x: from[0], y: from[1], t: 0 }; G.sfx("pop");
      s.msg = j ? `${who(p)}: 🃏 as ${G.rankTxt(k.r)}${G.SUIT[k.s]} · real ${G.rankTxt(k.r)}${G.SUIT[k.s]} is DEAD (50)` : `${who(p)} played ${G.rankTxt(k.r)}${G.SUIT[k.s]}`;
      if (!s.hands[p].length) { s.winner = p; s.phase = "handEnd"; s.wait = 1.3; return; }
      if (s.hands[p].length === 1 && p) this.say(s, p, "1 left!");
      s.turn = (s.turn + 1) % 4; s.wait = p === 0 ? 0.7 : 0.9;
    },
    // Stuck: knock, and the player on your left (next to play) hands you a card of their choice.
    knock(G, p) {
      const s = G.s, g = (p + 1) % 4; this.say(s, p, "Knock ✊");
      if (g === 0) { s.phase = "give"; s.giveTo = p; const dd = s.hands[0].find(k => isDead(s, k));
        s.msg = dd ? `Duke can't play. Here's your chance: give him the dead ${G.rankTxt(dd.r)}${G.SUIT[dd.s]}!` : `Duke can't play. Tap a card to give him.`; return; }
      // CPU gives its most stuck card (one it can't play soon), never one it could play now
      const h = s.hands[g], best = h.reduce((b, k, i) => this.dist(s, k) > this.dist(s, h[b]) ? i : b, 0);
      this.give(G, g, p, best);
    },
    give(G, g, p, i) {
      const s = G.s, k = s.hands[g].splice(i, 1)[0], ct = `${G.rankTxt(k.r)}${G.SUIT[k.s]}`;
      s.hands[p].push(k); if (p === 0) this.sortMine(s);
      const nm = q => NAMES[q][0] + NAMES[q].slice(1).toLowerCase();
      s.msg = p === 0 ? `You can't play. ${nm(g)} gives you the ${ct}` : g === 0 ? `You gave ${nm(p)} the ${ct}` : `${nm(p)} can't play and takes a card from ${nm(g)}`;
      if (!s.hands[g].length) { s.winner = g; s.phase = "handEnd"; s.wait = 1.3; return; }
      s.phase = "play"; s.giveTo = null; s.turn = (p + 1) % 4; s.wait = p === 0 ? 1.4 : 0.9;
    },
    // CPU: play the card that opens the most road for its own cards; when a card only helps the others, give away as little as possible.
    worth(h, k) {
      const mine = h.filter(x => x !== k && x.s === k.s && (k.r === 7 || (k.r > 7 ? x.r > k.r : x.r < k.r)));
      if (mine.length) return mine.length * 3 + Math.max(...mine.map(x => Math.abs(x.r - k.r)));
      return k.r === 7 ? -6 : k.r === 1 || k.r === 13 ? 2 : -(k.r > 7 ? 13 - k.r : k.r - 1);
    },
    cpu(G, p) {
      const s = G.s, h = s.hands[p], opts = h.filter(k => this.legal(s, k));
      if (!opts.length) return this.knock(G, p);
      // Joker: never as a card in its own hand (that would kill it); aim it where it opens the most of its own cards.
      // Play it when that opens road, when the hand is getting short (don't get caught with 50), or when it's the only move.
      const jt = this.targets(s).filter(t => !h.some(k => k.s === t.s && k.r === t.r)).sort((a, b) => this.worth(h, b) - this.worth(h, a))[0];
      const val = k => !k.j ? this.worth(h, k) : !jt ? -99 : h.length <= 4 ? 30 : this.worth(h, jt) > 3 ? this.worth(h, jt) - 2 : -60;
      opts.sort((a, b) => val(b) - val(a) + (Math.random() - 0.5) * 0.5);
      if (opts[0].j && !jt) opts.push(opts.shift());   // (can't happen when it's the only move: then no target is in its hand)
      this.play(G, p, h.indexOf(opts[0]), opts[0].j ? jt : null);
    },
    endHand(G) {
      const s = G.s, w = s.winner, left = s.hands.map(h => h.reduce((a, k) => a + PTS(k, s), 0));
      left.forEach((n, p) => s.score[p] += n);
      s.last = { w, left, dead: s.jk ? s.hands.findIndex(h => h.some(k => isDead(s, k))) : -1 };
      G.sfx(w === 0 ? "win" : "lose");
      if (s.hand >= HANDS) {
        s.phase = "over"; const low = Math.min(...s.score), won = s.score[0] === low;
        setTimeout(() => G.over(Math.max(0, 900 - 2 * s.score[0]) + (won ? 100 : 0), won ? "Top dog! 🐶" : `${NAMES[s.score.indexOf(low)]} wins the match.`), 1600);
        return;
      }
      s.phase = "between";
    },
    update(G, dt) {
      const s = G.s; s.t += dt;
      s.say.forEach((b, i) => { if (b) { b.t -= dt; if (b.t <= 0) s.say[i] = null; } });
      if (s.fly) { s.fly.t += dt * 4; if (s.fly.t >= 1) s.fly = null; }
      if (s.wait > 0) { s.wait -= dt; if (s.wait > 0) return; }
      if (s.phase === "handEnd") { s.phase = "scoring"; return this.endHand(G); }
      if (s.phase !== "play") return;
      if (s.turn !== 0) this.cpu(G, s.turn);
      else if (!s.hands[0].some(k => this.legal(s, k))) this.knock(G, 0);
    },
    // Board: one column per suit, king at the top down to the ace, each card showing its top strip (like the table at home).
    L(G) {
      const W = G.W, H = G.H, top = 122, bh = H - 250 - top;
      const cw = Math.max(30, Math.min(56, (W - 32) / 4 - 10, bh / 5)), ch = cw * 1.4, step = Math.min(ch * 0.32, (bh - ch) / 12);
      const y0 = top + (bh - ch - step * 12) / 2 + ch / 2, gap = Math.min(cw + 26, (W - 16) / 4);
      const hw = Math.min(66, Math.max(48, (W - 20) / 6));
      return { W, H, cw, ch, step, y0, gap, hw };
    },
    slot(G, k) { const L = this.L(G); return [L.W / 2 + (COLS.indexOf(k.s) - 1.5) * L.gap, L.y0 + (13 - k.r) * L.step]; },
    // Your hand: two rows once you hold more than 7 cards, so each card is wide enough to tap on a small phone.
    handPos(G, i) {
      const L = this.L(G), n = Math.max(1, G.s.hands[0].length), per = n > 7 ? Math.ceil(n / 2) : n;
      const row = Math.floor(i / per), m = row ? n - per : per, j = i - row * per;
      const st = m > 1 ? Math.min(L.hw * 0.85, (L.W - 20 - L.hw) / (m - 1)) : 0;
      const y = n > 7 ? (row ? L.H - 82 : L.H - 150) : L.H - 100;
      return [L.W / 2 + (j - (m - 1) / 2) * st, y, L.hw, st, j === m - 1];
    },
    draw(G, c) {
      const s = G.s, L = this.L(G), W = L.W, H = L.H; s.btns = [];
      const g = c.createRadialGradient(W / 2, H * 0.45, 30, W / 2, H * 0.45, H * 0.8); g.addColorStop(0, "#1f7a4d"); g.addColorStop(1, "#0c3a26"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      G.hud(c, `YOU ${s.score[0]}`, `HAND ${s.hand} OF ${HANDS}`, s.jk ? `🃏=${G.rankTxt(s.jk.r)}${G.SUIT[s.jk.s]}` : "LOW WINS");
      [1, 2, 3].forEach(p => {
        const [x, y] = this.seat(G, p), n = s.hands[p].length;
        if (s.turn === p && s.phase === "play") { c.fillStyle = "rgba(255,210,63,0.4)"; c.beginPath(); c.arc(x, y, 24, 0, 7); c.fill(); }
        if (FACES[p][0] === ":") G.img(c, FACES[p], x, y, 38); else G.emoji(c, FACES[p], x, y, 32);
        G.text(c, `${NAMES[p]} ${s.score[p]}`, x, y + 28, 8, "#fff");
        c.fillStyle = n === 1 ? "#ff8a80" : "rgba(255,255,255,0.85)"; c.font = "800 12px system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
        c.fillText(n === 1 ? "1 card!" : `${n} cards`, x, y + 44);
        const b = s.say[p]; if (b) { const bw = b.txt.length * 7.5 + 20; c.fillStyle = "#fff"; rr(c, x - bw / 2, y - 13, bw, 26, 13); c.fill(); c.fillStyle = "#222"; c.font = "800 13px system-ui, sans-serif"; c.fillText(b.txt, x, y + 1); }
      });
      // the four suit columns
      COLS.forEach(su => {
        if (!s.lo[su]) {
          const [x, y] = this.slot(G, { s: su, r: 7 });
          c.strokeStyle = "rgba(255,255,255,0.3)"; c.lineWidth = 2; c.setLineDash([5, 4]); rr(c, x - L.cw / 2, y - L.ch / 2, L.cw, L.ch, L.cw * 0.12); c.stroke(); c.setLineDash([]);
          c.fillStyle = "rgba(255,255,255,0.4)"; c.font = `800 ${Math.round(L.cw * 0.34)}px system-ui, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("7" + G.SUIT[su], x, y);
          return;
        }
        for (let r = s.hi[su]; r >= s.lo[su]; r--) {
          const k = { s: su, r }, last = s.lastK && s.lastK.s === su && s.lastK.r === r;
          if (last && s.fly) continue;
          const [x, y] = this.slot(G, k), jk = s.jk && s.jk.s === su && s.jk.r === r;
          G.card(c, x, y, L.cw, jk ? { j: true, as: s.jk } : k, true, { hl: last || jk });
        }
      });
      if (s.fly) { const [tx, ty] = this.slot(G, s.fly.k), e = 1 - Math.pow(1 - Math.min(1, s.fly.t), 3); G.card(c, s.fly.x + (tx - s.fly.x) * e, s.fly.y + (ty - s.fly.y) * e, L.cw, s.jk && s.jk.s === s.fly.k.s && s.jk.r === s.fly.k.r ? { j: true, as: s.jk } : s.fly.k, true, { hl: true }); }
      // picking where the joker goes: glowing outlines on every spot it could fill
      if (s.jSel != null) this.targets(s).forEach(t => {
        const [x, y] = this.slot(G, t); c.strokeStyle = "#ffd23f"; c.lineWidth = 3; rr(c, x - L.cw / 2, y - L.ch / 2, L.cw, L.ch, L.cw * 0.12); c.stroke();
        c.fillStyle = "rgba(255,210,63,0.25)"; c.fill(); G.text(c, G.rankTxt(t.r) + G.SUIT[t.s], x, y, 9, "#fff");
        s.btns.push({ x: x - L.cw / 2, y: y - L.ch / 2, w: L.cw, h: L.ch, t });
      });
      if (s.msg) { c.fillStyle = "rgba(255,255,255,0.92)"; c.font = "700 13px system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(s.msg, W / 2, H - 234, W - 20); }
      // your hand
      const myTurn = s.turn === 0 && s.phase === "play", giving = s.phase === "give", n = s.hands[0].length;
      s.hands[0].forEach((k, i) => {
        const [x, y, w, st, end] = this.handPos(G, i), ok = giving || (myTurn && this.legal(s, k));
        G.card(c, x, y - (ok ? 14 : 0), w, k, true, { dim: myTurn && !ok, hl: ok });
        if (isDead(s, k)) {                            // the card the joker covered: can never be played, counts 50
          c.fillStyle = "#d32f2f"; rr(c, x - w / 2 + 2, y - (ok ? 14 : 0) - w * 0.7 - 20, Math.min(w, Math.max(st, 30)) - 4, 18, 9); c.fill();
          c.fillStyle = "#fff"; c.font = "900 10px system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
          c.fillText(end || st >= 40 ? "DEAD 50" : "50", x - w / 2 + Math.min(w, Math.max(st, 30)) / 2, y - (ok ? 14 : 0) - w * 0.7 - 11);
        }
        s.btns.push({ x: x - w / 2, y: y - w * 0.7 - 14, w: end ? w : Math.max(st, 18), h: w * 1.4 + 14, i });
      });
      if (s.say[0]) G.text(c, s.say[0].txt, W / 2, H - 216, 11, "#ffd23f");
      if (myTurn) G.text(c, s.jSel != null ? "TAP A SPOT FOR THE JOKER (OR ANOTHER CARD)" : "YOUR TURN · TAP A GLOWING CARD", W / 2, H - 22, 8, "#ffd23f");
      if (giving) G.text(c, `TAP A CARD TO GIVE ${NAMES[s.giveTo]}`, W / 2, H - 22, 8, "#ffd23f");
      if (s.phase === "between" || s.phase === "scoring" || s.phase === "over") {
        c.fillStyle = "rgba(0,0,0,0.7)"; c.fillRect(0, 0, W, H);
        const w = s.last ? s.last.w : s.winner;
        G.banner(c, w === 0 ? "YOU WENT OUT!" : `${NAMES[w]} WENT OUT`, w === 0 ? "#ffd23f" : "#fff", H * 0.28, 15);
        if (s.last) [0, 1, 2, 3].forEach((p, i) => G.text(c, `${NAMES[p]}  +${s.last.left[p]}  =  ${s.score[p]}`, W / 2, H * 0.4 + i * 28, 11, p === 0 ? "#ffd23f" : "#fff"));
        if (s.last && s.last.dead >= 0) G.text(c, `${who(s.last.dead)} got stuck with the dead ${G.rankTxt(s.jk.r)}${G.SUIT[s.jk.s]} (+50)`, W / 2, H * 0.4 + 4 * 28 + 4, 8, "#ff8a80");
        if (s.phase === "between") { c.fillStyle = "#ffd23f"; rr(c, W / 2 - 90, H * 0.66, 180, 48, 24); c.fill(); G.text(c, "NEXT HAND", W / 2, H * 0.66 + 24, 12, "#222"); s.btns = [{ x: W / 2 - 90, y: H * 0.66, w: 180, h: 48, k: "nexthand" }]; }
      }
    },
    tap(G, x, y) {
      const s = G.s, hits = s.btns.filter(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
      let b = hits[hits.length - 1];                  // cards overlap left to right, so the last hit is the one on top
      // on your turn a tap near a playable card counts for it (small phones): snap to the closest glowing card within 40px
      if (s.phase === "play" && s.turn === 0 && (!b || (b.i != null && !this.legal(s, s.hands[0][b.i])))) {
        let best = null, bd = 40;
        s.btns.forEach(q => {
          if (q.i == null || !this.legal(s, s.hands[0][q.i])) return;
          const d = Math.hypot(Math.max(q.x - x, 0, x - q.x - q.w), Math.max(q.y - y, 0, y - q.y - q.h));
          if (d < bd) { bd = d; best = q; }
        });
        if (best) b = best;
      }
      if (!b) return;
      if (b.k === "nexthand") return this.deal(G);
      if (s.phase === "give" && b.i != null) return this.give(G, 0, s.giveTo, b.i);
      if (s.turn !== 0 || s.phase !== "play" || s.wait > 0) return;
      if (b.t) return this.play(G, 0, s.jSel, b.t);
      const k = s.hands[0][b.i];
      if (!this.legal(s, k)) {
        const fits = s.lo[k.s] && (k.r === s.hi[k.s] + 1 || k.r === s.lo[k.s] - 1);
        s.msg = s.first ? "The 7♠ has to go first" : fits && k.s ? `Needs the ${G.rankTxt(k.r)}♠ down first` : `${G.rankTxt(k.r)}${G.SUIT[k.s]} doesn't fit yet`; G.buzz(); return;
      }
      if (k.j) { const t = this.targets(s); if (t.length === 1) return this.play(G, 0, b.i, t[0]); s.jSel = b.i; s.msg = "Tap where the joker goes"; return; }
      this.play(G, 0, b.i);
    }
  });
})();
