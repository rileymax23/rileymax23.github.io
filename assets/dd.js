/* =====================================================================
   TULIP SWEEPER: minesweeper-style game on the retro secret page.
   Unlocked by clicking the three hidden marks on the home page.
   No-guess mode (on by default) only deals boards that can be cleared
   with logic alone, starting from the first click.
   ===================================================================== */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} }
  };

  /* ---------- locked / unlocked ---------- */
  const locked = $("#locked"), game = $("#game");
  if (store.get("dd-unlocked") !== "1" && !location.hash.includes("unlock")) {
    locked.hidden = false; game.hidden = true; return;
  }
  store.set("dd-unlocked", "1");
  locked.hidden = true; game.hidden = false;

  /* ---------- settings ---------- */
  const LEVELS = {
    beginner:     { r: 9,  c: 9,  m: 10, label: "Beginner" },
    intermediate: { r: 16, c: 16, m: 40, label: "Intermediate" },
    expert:       { r: 16, c: 30, m: 99, label: "Expert" }
  };
  let level = store.get("dd-level") || "beginner";
  if (!LEVELS[level]) level = "beginner";
  let noGuess = store.get("dd-noguess") !== "0";   // default ON
  let flagMode = false;

  /* ---------- board state ---------- */
  let R, C, N, M, nb, mine, adj, st, revealed, flags, started, over, t0, tick, exploded;
  // st: 0 hidden, 1 revealed, 2 flagged

  const boardEl = $("#board"), leftEl = $("#left"), timeEl = $("#time"),
        statusEl = $("#status"), noteEl = $("#note"), bestEl = $("#best");

  function neighbors() {
    nb = Array.from({ length: N }, (_, i) => {
      const r = Math.floor(i / C), c = i % C, out = [];
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const rr = r + dr, cc = c + dc;
        if (rr >= 0 && rr < R && cc >= 0 && cc < C) out.push(rr * C + cc);
      }
      return out;
    });
  }

  function newGame() {
    const L = LEVELS[level];
    const tall = L.c > L.r && boardEl.parentElement.clientWidth < 640;   // turn expert sideways on phones
    R = tall ? L.c : L.r; C = tall ? L.r : L.c; M = L.m; N = R * C;
    neighbors();
    mine = new Uint8Array(N); adj = new Uint8Array(N); st = new Uint8Array(N);
    revealed = 0; flags = 0; started = false; over = false; exploded = -1;
    clearInterval(tick); timeEl.textContent = "000";
    setStatus("Ready!", "");
    noteEl.textContent = noGuess ? "No-guess mode: this board can be cleared with logic alone." : "Classic mode: you may have to guess.";
    sizeBoard(); build(); counters(); showBest();
  }

  /* ---------- mine placement ---------- */
  function place(first) {
    mine.fill(0);
    const banned = new Set([first, ...nb[first]]);
    const pool = [];
    for (let i = 0; i < N; i++) if (!banned.has(i)) pool.push(i);
    for (let k = 0; k < M; k++) {
      const j = k + Math.floor(Math.random() * (pool.length - k));
      [pool[k], pool[j]] = [pool[j], pool[k]];
      mine[pool[k]] = 1;
    }
    for (let i = 0; i < N; i++) { let n = 0; for (const x of nb[i]) n += mine[x]; adj[i] = n; }
  }

  /* ---------- logic solver used by no-guess mode ---------- */
  function solvable(first) {
    const s = new Uint8Array(N);            // 0 unknown, 1 open, 2 known mine
    const total = N - M; let open = 0, known = 0;
    const openCell = start => {
      const stack = [start];
      while (stack.length) {
        const i = stack.pop();
        if (s[i]) continue;
        s[i] = 1; open++;
        if (adj[i] === 0) for (const n of nb[i]) if (!s[n]) stack.push(n);
      }
    };
    const markMine = i => { if (!s[i]) { s[i] = 2; known++; } };
    openCell(first);

    while (open < total) {
      let progress = false;
      const cons = [];
      for (let i = 0; i < N; i++) {
        if (s[i] !== 1 || adj[i] === 0) continue;
        const U = []; let f = 0;
        for (const n of nb[i]) { if (s[n] === 0) U.push(n); else if (s[n] === 2) f++; }
        if (!U.length) continue;
        const need = adj[i] - f;
        if (need === 0) { U.forEach(openCell); progress = true; }
        else if (need === U.length) { U.forEach(markMine); progress = true; }
        else cons.push({ U, need, set: new Set(U) });
      }
      if (progress) continue;

      // subset rule: if A's unknowns sit inside B's, the difference is decided
      outer:
      for (const a of cons) for (const b of cons) {
        if (a === b || a.U.length >= b.U.length) continue;
        if (!a.U.every(x => b.set.has(x))) continue;
        const diff = b.U.filter(x => !a.set.has(x)), d = b.need - a.need;
        if (d === 0) { diff.forEach(openCell); progress = true; break outer; }
        if (d === diff.length) { diff.forEach(markMine); progress = true; break outer; }
      }
      if (progress) continue;

      // mine-count rule for the endgame
      const unknown = []; for (let i = 0; i < N; i++) if (s[i] === 0) unknown.push(i);
      const left = M - known;
      if (left === 0) { unknown.forEach(openCell); continue; }
      if (left === unknown.length) { unknown.forEach(markMine); continue; }
      return false;                          // stuck: a guess would be needed
    }
    return true;
  }

  function deal(first) {
    if (!noGuess) { place(first); return; }
    const deadline = performance.now() + 3000;
    do { place(first); if (solvable(first)) return; } while (performance.now() < deadline);
    noteEl.textContent = "Couldn't find a fully logical board in time. This one may need a guess.";
  }

  /* ---------- play ---------- */
  function reveal(i) {
    if (st[i] !== 0) return;
    if (mine[i]) return lose(i);
    const stack = [i];
    while (stack.length) {
      const k = stack.pop();
      if (st[k] !== 0) continue;
      st[k] = 1; revealed++; paint(k);
      if (adj[k] === 0) for (const n of nb[k]) if (st[n] === 0 && !mine[n]) stack.push(n);
    }
    if (revealed === N - M) win();
  }

  function chord(i) {
    let f = 0; for (const n of nb[i]) if (st[n] === 2) f++;
    if (f !== adj[i]) return;
    for (const n of nb[i]) if (st[n] === 0) { reveal(n); if (over) return; }
  }

  function toggleFlag(i) {
    if (over || st[i] === 1) return;
    st[i] = st[i] === 2 ? 0 : 2;
    flags += st[i] === 2 ? 1 : -1;
    paint(i); counters();
  }

  function act(i, flag) {
    if (over) return;
    if (flag || flagMode) {
      if (st[i] === 1) chord(i); else toggleFlag(i);
      return;
    }
    if (!started) {
      started = true;
      deal(i);
      t0 = Date.now();
      tick = setInterval(() => timeEl.textContent = String(Math.min(999, Math.floor((Date.now() - t0) / 1000))).padStart(3, "0"), 250);
      setStatus("Playing...", "");
    }
    if (st[i] === 1) chord(i); else if (st[i] === 0) reveal(i);
  }

  function lose(i) {
    over = true; exploded = i; clearInterval(tick);
    for (let k = 0; k < N; k++) if (mine[k] || st[k] === 2) paint(k);
    setStatus("BOOM!!", "bad");
  }

  function win() {
    over = true; clearInterval(tick);
    for (let k = 0; k < N; k++) if (mine[k] && st[k] !== 2) { st[k] = 2; flags++; paint(k); }
    counters();
    const secs = (Date.now() - t0) / 1000;
    setStatus("U WIN!!", "good");
    const key = `dd-best-${level}-${noGuess ? "ng" : "classic"}`, prev = parseFloat(store.get(key));
    if (!prev || secs < prev) { store.set(key, secs.toFixed(1)); noteEl.textContent = `New best: ${secs.toFixed(1)}s`; }
    else noteEl.textContent = `Cleared in ${secs.toFixed(1)}s`;
    showBest();
  }

  /* ---------- drawing ---------- */
  function sizeBoard() {
    const avail = boardEl.parentElement.clientWidth - 20;
    const cell = Math.max(17, Math.min(30, Math.floor((avail - (C - 1) * 2) / C)));
    boardEl.style.setProperty("--cell", cell + "px");
    boardEl.style.setProperty("--cols", C);
  }

  function build() {
    let html = "";
    for (let i = 0; i < N; i++) html += `<div class="cell" data-i="${i}" role="gridcell"></div>`;
    boardEl.innerHTML = html;
    boardEl.setAttribute("aria-label", `${R} by ${C} board with ${M} mines`);
  }

  function paint(i) {
    const el = boardEl.children[i];
    el.className = "cell"; el.textContent = "";
    if (st[i] === 1) {
      el.classList.add("open");
      if (adj[i]) { el.textContent = adj[i]; el.classList.add("n" + adj[i]); }
    } else if (over && mine[i] && st[i] !== 2) {
      el.classList.add("open", "mine");
      if (i === exploded) el.classList.add("boom");
    } else if (st[i] === 2) {
      el.classList.add("flag");
      if (over && !mine[i]) el.classList.add("wrong");
    }
  }

  function counters() {
    const left = M - flags;
    leftEl.textContent = (left < 0 ? "-" : "") + String(Math.abs(left)).padStart(3, "0");
  }

  function setStatus(text, cls) { statusEl.textContent = text; statusEl.className = "dd-status " + cls; }

  function showBest() {
    const b = store.get(`dd-best-${level}-${noGuess ? "ng" : "classic"}`);
    bestEl.textContent = b ? `Best (${LEVELS[level].label}, ${noGuess ? "no-guess" : "classic"}): ${b}s` : "";
  }

  /* ---------- input ---------- */
  let pressTimer = null, longPressed = false, lastTouch = 0;
  const cellOf = e => e.target.closest(".cell");

  boardEl.addEventListener("click", e => {
    const el = cellOf(e); if (!el) return;
    if (longPressed) { longPressed = false; return; }
    act(+el.dataset.i, false);
  });
  boardEl.addEventListener("contextmenu", e => {
    e.preventDefault();
    if (Date.now() - lastTouch < 800) return;   // long-press already handled it
    const el = cellOf(e); if (el) act(+el.dataset.i, true);
  });
  boardEl.addEventListener("touchstart", e => {
    const el = cellOf(e); if (!el) return;
    lastTouch = Date.now(); longPressed = false;
    pressTimer = setTimeout(() => {
      longPressed = true; lastTouch = Date.now();
      act(+el.dataset.i, true);
      if (navigator.vibrate) navigator.vibrate(15);
    }, 380);
  }, { passive: true });
  ["touchend", "touchmove", "touchcancel"].forEach(t => boardEl.addEventListener(t, () => clearTimeout(pressTimer), { passive: true }));

  /* ---------- controls ---------- */
  document.querySelectorAll("[data-level]").forEach(b => {
    b.setAttribute("aria-pressed", b.dataset.level === level);
    b.onclick = () => {
      level = b.dataset.level; store.set("dd-level", level);
      document.querySelectorAll("[data-level]").forEach(x => x.setAttribute("aria-pressed", x === b));
      newGame();
    };
  });
  const ng = $("#noguess");
  ng.setAttribute("aria-pressed", noGuess);
  ng.onclick = () => { noGuess = !noGuess; store.set("dd-noguess", noGuess ? "1" : "0"); ng.setAttribute("aria-pressed", noGuess); newGame(); };
  const fm = $("#flagmode");
  fm.onclick = () => { flagMode = !flagMode; fm.setAttribute("aria-pressed", flagMode); };
  statusEl.onclick = newGame;
  $("#newgame").onclick = newGame;
  document.addEventListener("keydown", e => {
    if (e.key.toLowerCase() === "n" && !e.metaKey && !e.ctrlKey) newGame();
    if (e.key.toLowerCase() === "f" && !e.metaKey && !e.ctrlKey) fm.click();
  });
  let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if (!started) newGame(); else sizeBoard(); }, 200); });

  newGame();
})();
