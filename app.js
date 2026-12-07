/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const PUZZLES = window.PUZZLES || [];
const params = new URLSearchParams(location.search);
const TEST_ID = params.get("test");
const TEST = TEST_ID !== null;
// ?replay = practice run of today's puzzle after finishing it. Nothing is saved.
const REPLAY = !TEST && params.has("replay");
const PRACTICE = TEST || REPLAY;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { if (PRACTICE && k !== "hs:seenHelp") return; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
function localDate(d = new Date()) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function fmt(v) { return v.toLocaleString(undefined, { maximumFractionDigits: 2 }); }
function decimals(v) { const s = String(v); return s.includes(".") ? s.split(".")[1].length : 0; }
const vibrate = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

/* ---------- pick today's puzzle ---------- */
const today = localDate();
// Only non-draft puzzles go live. ?test=ID plays any puzzle without saving.
const published = PUZZLES.filter(p => !p.draft);
const live = published.filter(p => p.date <= today);
const puzzle = TEST
  ? (PUZZLES.find(p => String(p.id) === TEST_ID) || PUZZLES[0])
  : (live.length ? live[live.length - 1] : published[0]);
const nextPuzzle = TEST ? null : published.find(p => p.date > today);
const RESULT_KEY = "hs:result:" + puzzle.id;

if (params.has("reset")) {
  store.del(RESULT_KEY); store.del("hs:stats"); store.del("hs:progress:" + puzzle.id);
}

/* ---------- elements & state ---------- */
const board = $("board"), consoleEl = $("console"), runBtn = $("runBtn"), nextBtn = $("nextBtn");
const SLOT = 72;
let round = 0, items = [], cards = [], order = [], phase = "sort", selected = null;
let results = PRACTICE ? [] : store.get("hs:progress:" + puzzle.id, []);
if (results.length >= puzzle.rounds.length) results = [];
round = results.length;

$("pNum").textContent = "#" + puzzle.id;
if (puzzle.theme) { $("special").hidden = false; $("special").textContent = "// special edition: " + puzzle.theme; }
if (REPLAY) {
  const official = store.get(RESULT_KEY, null);
  const tb = $("testbar");
  tb.hidden = false;
  tb.innerHTML = "<span>REPLAY · practice only" + (official ? " · your score stays " + official.ok + "/" + official.total : "") + "</span>" +
    '<a href="./">← results</a>';
}
if (TEST) {
  const tb = $("testbar");
  tb.hidden = false;
  tb.innerHTML = "<span>TEST MODE · #" + puzzle.id + (puzzle.draft ? " (draft)" : "") + " · not saved</span>" +
    '<a href="lab.html">← lab</a>';
}
$("pDate").textContent = new Date(puzzle.date + "T00:00").toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });

/* typed logo */
(async () => {
  const t = "human_sort";
  for (let i = 1; i <= t.length; i++) { $("logoText").textContent = t.slice(0, i); await sleep(55); }
})();

/* ---------- console ---------- */
function log(text, cls = "") {
  const ln = document.createElement("div");
  ln.className = "ln " + cls;
  ln.textContent = text;
  consoleEl.appendChild(ln);
  while (consoleEl.children.length > 7) consoleEl.removeChild(consoleEl.firstChild);
}

/* ---------- passes bar ---------- */
function drawPasses() {
  const el = $("passes");
  el.innerHTML = "";
  puzzle.rounds.forEach((r, i) => {
    const d = document.createElement("div");
    const res = results[i];
    if (res) { const p = res.ok / res.total; d.className = p === 1 ? "good" : p >= 0.6 ? "mid" : "low"; }
    else if (i === round) d.className = "on";
    el.appendChild(d);
  });
}

/* ---------- board ---------- */
function layout(skip) {
  order.forEach((ci, pos) => {
    const c = cards[ci];
    c.querySelector(".idx").textContent = "[" + pos + "]";
    if (c !== skip) c.style.transform = "translateY(" + pos * SLOT + "px)";
  });
}

function buildRound() {
  items = puzzle.rounds[round];
  board.classList.remove("slow", "locked");
  board.innerHTML = "";
  board.style.height = (items.length * SLOT - 8) + "px";
  cards = items.map((it, i) => {
    const c = document.createElement("div");
    c.className = "card";
    c.style.setProperty("--i", i);
    c.innerHTML = '<div class="inner"><div class="fill"></div><span class="idx"></span><span class="name"></span><span class="val"></span><span class="badge"></span></div>';
    c.querySelector(".name").textContent = '"' + it.name + '"';
    c.addEventListener("pointerdown", e => startDrag(e, c, i));
    board.appendChild(c);
    return c;
  });
  order = items.map((_, i) => i);
  layout();
  phase = "sort";
  selected = null;
  runBtn.hidden = false; runBtn.disabled = false; runBtn.textContent = "run()";
  nextBtn.hidden = true;
  $("roundScore").innerHTML = "";
  $("hint").textContent = "// pass " + (round + 1) + " of " + puzzle.rounds.length + " · " + items.length + " items · biggest on top";
  consoleEl.innerHTML = "";
  log("$ load arr --pass " + (round + 1), "dim");
  log("> " + items.length + " items unsorted. waiting for human…", "info");
  drawPasses();
}

/* drag + tap-to-swap */
function startDrag(e, card, ci) {
  if (phase !== "sort") return;
  e.preventDefault();
  card.setPointerCapture(e.pointerId);
  const startY = e.clientY;
  const startPos = order.indexOf(ci);
  let moved = false;

  const onMove = ev => {
    const dy = ev.clientY - startY;
    if (!moved && Math.abs(dy) < 6) return;
    if (!moved) { moved = true; card.classList.add("dragging"); clearSelect(); }
    const max = (order.length - 1) * SLOT;
    const y = Math.max(-SLOT * 0.4, Math.min(max + SLOT * 0.4, startPos * SLOT + dy));
    card.style.transform = "translateY(" + y + "px)";
    const target = Math.max(0, Math.min(order.length - 1, Math.round(y / SLOT)));
    const cur = order.indexOf(ci);
    if (target !== cur) {
      order.splice(cur, 1);
      order.splice(target, 0, ci);
      layout(card);
      vibrate(6);
    }
  };
  const onUp = () => {
    card.removeEventListener("pointermove", onMove);
    card.removeEventListener("pointerup", onUp);
    card.removeEventListener("pointercancel", onUp);
    if (moved) { card.classList.remove("dragging"); layout(); saveOrderHint(); return; }
    tap(card, ci);
  };
  card.addEventListener("pointermove", onMove);
  card.addEventListener("pointerup", onUp);
  card.addEventListener("pointercancel", onUp);
}
function clearSelect() { if (selected !== null) cards[selected].classList.remove("selected"); selected = null; }
function tap(card, ci) {
  if (selected === null) { selected = ci; card.classList.add("selected"); return; }
  if (selected === ci) { clearSelect(); return; }
  const a = order.indexOf(selected), b = order.indexOf(ci);
  [order[a], order[b]] = [order[b], order[a]];
  clearSelect();
  layout();
  vibrate(10);
  saveOrderHint();
}
function saveOrderHint() { log("> swap()", "dim"); }

/* ---------- run the "algorithm" ---------- */
const slog = v => Math.sign(v) * Math.log1p(Math.abs(v));
function scale(v, lo, hi) { return hi === lo ? 1 : 0.08 + 0.92 * (slog(v) - slog(lo)) / (slog(hi) - slog(lo)); }

async function countUp(el, v, ms) {
  const t0 = performance.now();
  return new Promise(res => {
    const step = now => {
      const p = Math.min(1, (now - t0) / ms);
      const e = 1 - Math.pow(1 - p, 3);
      const d = decimals(v);
      el.textContent = (v * e).toLocaleString(undefined, { minimumFractionDigits: p < 1 ? d : 0, maximumFractionDigits: d });
      p < 1 ? requestAnimationFrame(step) : res();
    };
    requestAnimationFrame(step);
  });
}

async function run() {
  if (phase !== "sort") return;
  phase = "running";
  clearSelect();
  board.classList.add("locked");
  runBtn.disabled = true;
  runBtn.textContent = "running…";
  const n = items.length;
  const hi = Math.max(...items.map(i => i.value)), lo = Math.min(0, ...items.map(i => i.value));
  const userOrder = order.slice();

  log("$ humanSort(arr) --verify", "dim");
  await sleep(350);
  log("> reading values…", "info");

  // reveal each value, top to bottom
  for (let pos = 0; pos < n; pos++) {
    const c = cards[order[pos]];
    const v = items[order[pos]].value;
    c.classList.add("reveal");
    c.querySelector(".fill").style.width = (scale(v, lo, hi) * 100) + "%";
    countUp(c.querySelector(".val"), v, 600);
    vibrate(5);
    await sleep(280);
  }
  await sleep(500);

  // comparator sweep down the array
  log("> comparing neighbors…", "info");
  const scan = document.createElement("div");
  scan.className = "scan";
  board.appendChild(scan);
  const cmps = [];
  for (let pos = 0; pos < n - 1; pos++) {
    const a = items[order[pos]].value, b = items[order[pos + 1]].value;
    const ok = a > b;
    scan.style.transform = "translateY(" + (pos * SLOT - 6) + "px)";
    scan.style.opacity = 1;
    await sleep(180);
    const cmp = document.createElement("div");
    cmp.className = "cmp " + (ok ? "good" : "bad");
    cmp.textContent = ok ? ">" : "<";
    cmp.style.top = ((pos + 1) * SLOT - 4 - 13) + "px";
    board.appendChild(cmp);
    cmps.push(cmp);
    log("  [" + pos + "] " + (ok ? ">" : "<") + " [" + (pos + 1) + "]  " + (ok ? "✓" : "✗ out of order"), ok ? "ok" : "err");
    if (!ok) {
      [cards[order[pos]], cards[order[pos + 1]]].forEach(c => { c.classList.remove("shake"); void c.offsetWidth; c.classList.add("shake"); });
      vibrate([20, 30, 20]);
    }
    await sleep(ok ? 300 : 520);
  }
  scan.style.opacity = 0;

  // score: every correctly ordered pair is a point
  const total = n * (n - 1) / 2;
  let ok = 0;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (items[userOrder[i]].value > items[userOrder[j]].value) ok++;
  const sorted = items.map((_, i) => i).sort((a, b) => items[b].value - items[a].value);
  const diffs = userOrder.map((ci, pos) => Math.min(2, Math.abs(sorted.indexOf(ci) - pos)));

  await sleep(300);
  if (ok === total) {
    log("> already sorted. O(1). flawless.", "ok");
    cards.forEach((c, i) => setTimeout(() => { c.classList.add("c0", "pulse"); }, i * 70));
    celebrate();
  } else {
    log("> " + ok + "/" + total + " pairs in order. patching…", "err");
    await sleep(600);
    cmps.forEach(c => c.style.opacity = 0);
    userOrder.forEach((ci, pos) => {
      const c = cards[ci];
      c.classList.add("c" + diffs[pos]);
      if (diffs[pos] > 0) { c.classList.add("was"); c.querySelector(".badge").textContent = "you: [" + pos + "]"; }
    });
    await sleep(350);
    board.classList.add("slow");
    order = sorted;
    layout();
    await sleep(950);
    log("> arr sorted. diff shown.", "info");
  }

  results[round] = { ok, total, diffs };
  store.set("hs:progress:" + puzzle.id, results);
  drawPasses();

  const rs = $("roundScore");
  rs.innerHTML = 'pairs sorted <b id="rsNum">0</b> / ' + total;
  countUp($("rsNum"), ok, 500);

  phase = "done";
  runBtn.hidden = true;
  nextBtn.hidden = false;
  nextBtn.textContent = round < puzzle.rounds.length - 1 ? "next() →" : "return results →";
}

function celebrate() {
  const f = $("flash");
  f.classList.remove("go"); void f.offsetWidth; f.classList.add("go");
  const r = board.getBoundingClientRect();
  const glyphs = "{}[]()<>=;/*01#$&";
  const colors = ["var(--good)", "var(--accent)", "var(--accent2)", "var(--kw)", "var(--str)", "var(--num)"];
  for (let i = 0; i < 34; i++) {
    const g = document.createElement("span");
    g.className = "glyph";
    g.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    g.style.left = (r.left + r.width / 2) + "px";
    g.style.top = (r.top + r.height / 2) + "px";
    g.style.color = colors[i % colors.length];
    g.style.fontSize = (14 + Math.random() * 18) + "px";
    const ang = Math.random() * Math.PI * 2, dist = 90 + Math.random() * 180;
    g.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    g.style.setProperty("--dy", Math.sin(ang) * dist + "px");
    g.style.setProperty("--r", (Math.random() * 720 - 360) + "deg");
    document.body.appendChild(g);
    setTimeout(() => g.remove(), 1300);
  }
  vibrate([30, 40, 60]);
}

/* ---------- finishing ---------- */
function grade(p) {
  if (p === 1) return "O(1) · perfect sort";
  if (p >= 0.9) return "QuickSort";
  if (p >= 0.75) return "MergeSort";
  if (p >= 0.6) return "InsertionSort";
  if (p >= 0.4) return "BubbleSort";
  return "BogoSort";
}
function emojiRows(res) {
  return res.map(r => r.diffs.map(d => ["🟩", "🟨", "🟥"][d]).join("")).join("\n");
}

function finish() {
  const ok = results.reduce((a, r) => a + r.ok, 0);
  const total = results.reduce((a, r) => a + r.total, 0);
  const final = { ok, total, rounds: results, date: today };
  store.set(RESULT_KEY, final);
  store.del("hs:progress:" + puzzle.id);

  const s = store.get("hs:stats", { played: 0, streak: 0, maxStreak: 0, lastId: 0, best: 0, sumPct: 0, perfect: 0 });
  if (!PRACTICE && s.lastId !== puzzle.id) {
    s.played++;
    s.streak = s.lastId === puzzle.id - 1 ? s.streak + 1 : 1;
    s.maxStreak = Math.max(s.maxStreak, s.streak);
    s.lastId = puzzle.id;
    s.sumPct += ok / total;
    s.best = Math.max(s.best, Math.round(100 * ok / total));
    if (ok === total) s.perfect++;
    store.set("hs:stats", s);
  }
  if (ok === total) celebrate();
  showDone(final);
  if (TEST) {
    $("game").insertAdjacentHTML("beforeend", '<p style="text-align:center"><a href="" style="color:var(--warn)">↻ replay this test</a> · <a href="lab.html" style="color:var(--warn)">← lab</a></p>');
  }
  openResults(final, true);
}

function statsHtml() {
  const s = store.get("hs:stats", { played: 0, streak: 0, maxStreak: 0, sumPct: 0, best: 0 });
  const avg = s.played ? Math.round(100 * s.sumPct / s.played) : 0;
  return '<div class="stats"><div><b>' + s.played + '</b><span>played</span></div><div><b>' + s.streak +
    '</b><span>streak</span></div><div><b>' + s.maxStreak + '</b><span>max streak</span></div><div><b>' + avg +
    '%</b><span>avg</span></div></div>';
}

let timer;
function nextHtml() {
  if (!nextPuzzle) return '<p class="next">// next puzzle: coming soon</p>';
  return '<p class="next">next puzzle in<br><b id="countdown">--:--:--</b></p>';
}
function startCountdown() {
  clearInterval(timer);
  if (!nextPuzzle) return;
  const target = new Date(nextPuzzle.date + "T00:00");
  const tick = () => {
    const els = [$("countdown"), $("countdown2")].filter(Boolean);
    if (!els.length) return;
    let d = Math.max(0, target - new Date());
    if (d === 0) { location.reload(); return; }
    const h = Math.floor(d / 36e5), m = Math.floor(d % 36e5 / 6e4), sec = Math.floor(d % 6e4 / 1e3);
    els.forEach(el => el.textContent = [h, m, sec].map(x => String(x).padStart(2, "0")).join(":"));
  };
  tick();
  timer = setInterval(tick, 1000);
}

function shareText(final) {
  return "Human Sort #" + puzzle.id + "  " + final.ok + "/" + final.total + "\n" + grade(final.ok / final.total) + "\n\n" + emojiRows(final.rounds);
}

function openResults(final, animate) {
  const sh = $("resultsSheet");
  sh.innerHTML =
    '<button class="close" data-close>×</button>' +
    '<h2>return results;</h2><p class="comment">// puzzle #' + puzzle.id + '</p>' +
    '<div class="big"><span id="bigNum">' + (animate ? 0 : final.ok) + '</span><span class="comment" style="font-size:22px"> / ' + final.total + '</span></div>' +
    '<div class="grade">' + grade(final.ok / final.total) + '</div>' +
    '<div class="grid">' + emojiRows(final.rounds).replace(/\n/g, "<br>") + '</div>' +
    (REPLAY ? '<p class="comment" style="text-align:center">// practice run, not shareable</p>'
            : '<button class="primary" id="shareBtn" style="width:100%">share()</button>') +
    (TEST ? '' : '<button class="secondary" id="againBtn2">↻ try again</button>') +
    statsHtml() + nextHtml();
  $("resultsModal").classList.add("open");
  if (animate) countUp($("bigNum"), final.ok, 900);
  if ($("shareBtn")) $("shareBtn").onclick = () => share(final);
  if ($("againBtn2")) $("againBtn2").onclick = tryAgain;
  startCountdown();
}

async function share(final) {
  const text = shareText(final);
  try {
    if (navigator.share) { await navigator.share({ text }); return; }
    await navigator.clipboard.writeText(text);
    toast("copied to clipboard");
  } catch (e) {
    try { await navigator.clipboard.writeText(text); toast("copied to clipboard"); } catch (e2) { toast("couldn't copy"); }
  }
}

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1800);
}

function showDone(final) {
  const label = REPLAY ? "replay complete" : "complete";
  $("game").innerHTML =
    '<div class="done-card"><p class="comment">// puzzle #' + puzzle.id + ' ' + label + '</p>' +
    '<div class="big">' + final.ok + '<span class="comment" style="font-size:22px"> / ' + final.total + '</span></div>' +
    '<div class="grade">' + grade(final.ok / final.total) + '</div>' +
    '<div class="grid">' + emojiRows(final.rounds).replace(/\n/g, "<br>") + '</div>' +
    '<button class="primary" id="viewBtn" style="width:100%">view results</button>' +
    (TEST ? '' : '<button class="secondary" id="againBtn">↻ try again</button>') +
    (REPLAY ? '<p class="comment" style="margin:10px 0 0">// practice only. your official score is unchanged.</p>' : '') +
    nextHtml().replace('id="countdown"', 'id="countdown2"') + '</div>';
  $("viewBtn").onclick = () => openResults(final, false);
  if ($("againBtn")) $("againBtn").onclick = tryAgain;
  startCountdown();
}

function tryAgain() {
  location.href = location.pathname + "?replay&v=" + Date.now();
}

/* ---------- wiring ---------- */
runBtn.onclick = run;
nextBtn.onclick = () => {
  if (round < puzzle.rounds.length - 1) { round++; buildRound(); }
  else finish();
};
$("helpBtn").onclick = () => $("helpModal").classList.add("open");
$("statsBtn").onclick = () => {
  const final = store.get(RESULT_KEY, null);
  if (final) { openResults(final, false); return; }
  $("statsSheet").innerHTML = '<button class="close" data-close>×</button><h2>stats</h2>' + statsHtml() + '<p class="comment">// finish today\'s puzzle to update.</p>';
  $("statsModal").classList.add("open");
};
$("refreshBtn").onclick = () => {
  $("refreshBtn").classList.add("spin");
  setTimeout(() => location.replace(location.pathname + "?v=" + Date.now()), 250);
};
document.addEventListener("click", e => {
  if (e.target.matches("[data-close]") || e.target.classList.contains("modal")) {
    e.target.closest(".modal").classList.remove("open");
  }
});

/* ---------- boot ---------- */
const existing = PRACTICE ? null : store.get(RESULT_KEY, null);
if (existing) {
  showDone(existing);
} else {
  buildRound();
  if (!PRACTICE && !store.get("hs:seenHelp", false)) {
    store.set("hs:seenHelp", true);
    setTimeout(() => $("helpModal").classList.add("open"), 900);
  }
}
