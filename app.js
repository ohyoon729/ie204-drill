/* IE204 객관식 드릴 — 문제 출제, 채점, 기록 */
(function () {
  "use strict";
  const BANK = window.BANK || [];
  const CH = window.CHAPTERS || [];
  const CH_LABEL = Object.fromEntries(CH);
  const KINDS = [["기말", "기말 기출"], ["중간", "중간 기출"], ["probsol", "probsol"], ["노트", "노트 예제·개념"], ["변형", "유사 변형"]];
  const CATS = [["개념", "개념 OX·정의·성질"], ["풀이", "풀이 문제"]];
  const SCOPES = { all: null, final: (c) => +c[0] >= 4, mid: (c) => +c[0] <= 3 };
  const KEY = "ie204-mc-drill-v1";
  const $ = (id) => document.getElementById(id);

  /* ---------- 저장 ---------- */
  let store = { st: {}, streak: 0, kinds: null, chs: null, cats: null, mode: "mix" };
  try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && s.st) store = Object.assign(store, s); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };
  const stat = (id) => store.st[id] || { r: 0, w: 0 };
  const weak = (id) => { const s = stat(id); return s.w > 0 && s.w >= s.r; };

  const presentCh = CH.map((c) => c[0]).filter((c) => BANK.some((q) => q.ch === c));
  const presentKinds = KINDS.filter((k) => BANK.some((q) => q.kind === k[0]));
  let kinds = new Set(store.kinds || presentKinds.map((k) => k[0]));
  /* 새로 생긴 출처(예: 유사 변형)는 예전 설정을 가진 사람에게도 기본으로 켠다 */
  const knownKinds = new Set(store.knownKinds || ["기말", "중간", "probsol", "노트"]);
  presentKinds.forEach(([k]) => { if (!knownKinds.has(k)) kinds.add(k); });
  store.knownKinds = presentKinds.map((k) => k[0]);
  let chs = new Set(store.chs || presentCh);
  let cats = new Set(store.cats || CATS.map((c) => c[0]));
  let mode = store.mode || "mix";
  /* 푼 문제: all = 다시 내기, noRight = 맞힌 문제 빼기, fresh = 처음 보는 문제만. skipped = 이번에 넘긴 문제 */
  let seenMode = store.seen || "all";
  const skipped = new Set();
  let cur = null, order = [], answered = false, hintOpen = false, recent = [], sess = { n: 0, ok: 0 };
  /* 틀리면 유사문제: follow = { from, list, pos(다음에 낼 순번), ok }, curFollow = 지금 문제가 몇 번째 유사문제인지(아니면 0) */
  const SIM = window.Similar ? window.Similar(BANK) : null;
  const FOLLOW_N = 3;
  let followOn = store.follow !== false, follow = null, curFollow = 0;

  /* ---------- 서식: HTML 이스케이프 + 줄바꿈(수식 블록 밖에서만) ---------- */
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  function fmt(s) {
    if (!s) return "";
    return esc(s).split("$$").map((part, i) => (i % 2 ? "$$" + part + "$$"
      : part.replace(/\*\*([^*\n]+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>"))).join("");
  }
  function typeset(el) {
    if (window.MathJax && MathJax.typesetPromise) {
      try { MathJax.typesetClear && MathJax.typesetClear([el]); } catch (e) {}
      MathJax.typesetPromise([el]).catch(() => {});
    }
  }

  /* ---------- 출제 ---------- */
  function seenOK(q) {
    const s = stat(q.id);
    if (seenMode === "fresh") return s.r + s.w === 0;
    if (seenMode === "noRight") return s.r === 0;
    return true;
  }
  function pool() {
    return BANK.filter((q) => cats.has(q.cat) && kinds.has(q.kind) && chs.has(q.ch) && (mode !== "wrong" || weak(q.id)) && seenOK(q));
  }
  function pick() {
    const p0 = pool(), p1 = p0.filter((q) => !skipped.has(q.id)), p = p1.length ? p1 : p0;
    if (!p.length) return null;
    const avoid = new Set(recent.slice(-Math.min(8, p.length - 1)));
    const c = p.filter((q) => !avoid.has(q.id));
    const w = c.map((q) => {
      const s = stat(q.id), fresh = s.r + s.w === 0;
      if (mode === "mix") return fresh ? 1.5 : 1 + (1.5 * s.w) / (1 + s.r);
      return 1 + (3 * s.w) / (1 + s.r) + (fresh ? 0.5 : 0);
    });
    let x = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < c.length; i++) { x -= w[i]; if (x <= 0) return c[i]; }
    return c[c.length - 1];
  }
  function shuffle(n) {
    const a = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  /* ---------- 화면 ---------- */
  const LETTERS = ["①", "②", "③", "④", "⑤"];
  function show(q) {
    if (q && q.gen) q = Object.assign({}, q, q.gen()); /* 유사 변형: 뽑을 때마다 숫자를 새로 */
    cur = q; answered = false; hintOpen = false;
    const card = $("card");
    card.classList.remove("done");
    $("res").hidden = true; $("res").innerHTML = "";
    $("nextRow").hidden = true; $("hint").hidden = true;
    if (!q) {
      $("tag").textContent = ""; $("srcTag").textContent = ""; $("catTag").textContent = ""; $("num").textContent = "";
      $("stmt").innerHTML = '<span class="empty">' + (mode === "wrong"
        ? "오답 노트가 비어 있어요. 출제 방식을 '섞어서'로 바꿔 풀어 보세요."
        : seenMode !== "all"
        ? "이 범위에서 아직 안 푼 문제를 다 풀었어요. 범위의 '푼 문제'를 '다시 내기'로 바꾸면 처음부터 다시 나와요."
        : "조건에 맞는 문제가 없어요. 출처나 단원을 하나 이상 켜 주세요.") + "</span>";
      $("opts").innerHTML = ""; $("hintBtn").hidden = true; $("skipBtn").hidden = true;
      return;
    }
    const s = stat(q.id);
    $("tag").textContent = CH_LABEL[q.ch] || q.ch;
    $("catTag").textContent = q.cat === "개념" ? "개념" : "풀이";
    $("catTag").dataset.cat = q.cat;
    $("srcTag").textContent = q.src;
    $("srcTag").dataset.kind = q.kind;
    $("num").textContent = s.r + s.w ? `맞힘 ${s.r} · 틀림 ${s.w}` : "처음 보는 문제";
    $("stmt").innerHTML = fmt(q.q);
    order = q.type === "ox" ? [...q.o.keys()] : shuffle(q.o.length);
    $("opts").className = "opts" + (q.type === "ox" ? " ox" : "");
    $("opts").innerHTML = order.map((oi, k) =>
      `<button type="button" class="opt" data-k="${k}"><span class="key">${q.type === "ox" ? (k ? "X" : "O") : LETTERS[k]}</span><span class="txt">${q.type === "ox" ? (k ? "거짓" : "참") : fmt(q.o[oi])}</span></button>`).join("");
    $("hintBtn").hidden = !q.h;
    $("skipBtn").hidden = !(s.r + s.w);
    $("hintBtn").firstChild.textContent = "힌트 보기";
    $("hintTxt").innerHTML = fmt(q.h || "");
    $("fBadge").hidden = !curFollow;
    if (curFollow) $("fBadge").textContent = `유사문제 ${curFollow}/${follow.list.length} · ${follow.from.src}에서`;
    recent.push(q.id); if (recent.length > 30) recent.shift();
    typeset(card);
  }
  function toggleHint() {
    if (!cur || !cur.h) return;
    hintOpen = !hintOpen; $("hint").hidden = !hintOpen;
    $("hintBtn").firstChild.textContent = hintOpen ? "힌트 닫기" : "힌트 보기";
  }
  function answer(k) {
    if (!cur || answered || k >= order.length) return;
    answered = true;
    const q = cur, chosen = order[k], ok = chosen === q.a, s = stat(q.id);
    ok ? s.r++ : s.w++; store.st[q.id] = s; store.streak = ok ? store.streak + 1 : 0; save();
    sess.n++; if (ok) sess.ok++;
    $("card").classList.add("done");
    document.querySelectorAll("#opts .opt").forEach((b) => {
      const oi = order[+b.dataset.k];
      if (oi === q.a) b.classList.add("is-right");
      else if (+b.dataset.k === k) b.classList.add("is-wrong");
    });
    const right = q.type === "ox" ? (q.a === 0 ? "O (참)" : "X (거짓)") : LETTERS[order.indexOf(q.a)];
    const refs = noteRefs(q);
    const chipT = (t) => refs.length
      ? `<button type="button" class="srcbtn" data-nk aria-expanded="false">${esc(t)}<i>교재 보기</i></button>`
      : `<code>${esc(t)}</code>`;
    const src = `<div class="src"><span>출처</span>${chipT(q.src)}</div>` +
      (q.r ? `<div class="src"><span>근거</span>${chipT(q.r)}</div>` : "") +
      (refs.length ? `<div class="notebox" id="noteBox" hidden><p class="nhead">강의노트 한국어판 · 이 문제와 관련된 부분</p>${noteHTML(refs)}</div>` : "");
    const exp = `<div class="exp">${fmtExp(q.e)}</div>`;
    /* 유사문제: 이어서 풀던 중이면 결과를 세고, 아니면 틀렸을 때 새로 3개를 고른다 */
    let fbox = "";
    if (curFollow && follow) {
      if (ok) follow.ok++;
      if (curFollow === follow.list.length) {
        const n = follow.list.length, all = follow.ok === n;
        fbox = `<p class="fsum">유사문제 ${n}개 중 ${follow.ok}개 맞혔어요. ${all ? "이 유형은 잡았어요." : "틀린 문제는 오답 노트에 남아서 나중에 또 나와요."}</p>`;
      }
    } else if (!ok && followOn && SIM) {
      const list = SIM.find(q, FOLLOW_N, { weight: simWeight });
      if (list.length) {
        follow = { from: q, list, pos: 0, ok: 0 };
        fbox = `<div class="follow"><p class="fhead">비슷한 문제 ${list.length}개가 이어서 나와요</p><ol>` +
          list.map((c) => `<li>${esc(c.src)}<small>${esc(CH_LABEL[c.ch] || c.ch)} · ${c.type === "ox" ? "OX" : c.gen ? "숫자 새로" : "객관식"}</small></li>`).join("") +
          `</ol></div>`;
      }
    }
    $("res").innerHTML = (ok
      ? `<p class="verdict ok">맞았어요 · 정답 ${right}</p>${src}<details class="more"><summary>풀이 보기</summary>${exp}</details>`
      : `<p class="verdict no">틀렸어요 · 정답은 ${right}</p>${exp}${src}`) + fbox;
    $("res").hidden = false; $("nextRow").hidden = false; updateNext();
    $("res").querySelectorAll("[data-nk]").forEach((btn) => btn.addEventListener("click", () => {
      const box = $("noteBox"), open = box.hidden;
      box.hidden = !open;
      $("res").querySelectorAll("[data-nk]").forEach((x) => x.setAttribute("aria-expanded", String(open)));
      if (open) { typeset(box); box.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
    }));
    typeset($("res"));
    renderStats(); renderWrong();
    $("next").focus({ preventScroll: true });
  }
  function simWeight(c) {
    let w = 1;
    if (recent.slice(-12).includes(c.id)) w *= 0.25;
    const s = stat(c.id); if (s.r >= 2 && s.w === 0) w *= 0.5;
    if (!cats.has(c.cat)) w *= 0.35;
    return w;
  }
  const followLeft = () => !!(follow && follow.pos < follow.list.length);
  function updateNext() {
    const left = followLeft();
    $("nextLbl").textContent = left ? `유사문제 ${follow.pos + 1}/${follow.list.length}` : "다음 문제";
    $("skipFollow").hidden = !left;
  }
  function stopFollow() { follow = null; curFollow = 0; }
  function next() {
    if (followLeft()) { curFollow = ++follow.pos; show(follow.list[curFollow - 1]); return; }
    stopFollow(); show(pick());
  }
  /* 이미 푼 문제를 기록 없이 넘긴다. 이번에 넘긴 문제는 다른 문제가 남아 있는 동안 다시 안 나온다 */
  function skip() {
    if (!cur || answered || $("skipBtn").hidden) return;
    skipped.add(cur.id);
    next();
  }

  /* ---------- 근거 → 4~9장 한국어 교재 ---------- */
  const NK = window.NOTES_KR || {};
  const KNAME = { Definition: "정의", Theorem: "정리", Example: "예제", Lemma: "보조정리", Problem: "문제", Remark: "참고", Corollary: "따름정리", Section: "" };
  const ITEM = /(Theorem|Thm|Definition|Def|Example|Lemma|Problem|Remark|Corollary|Exercises(?:\s*Problem)?)\s*(\d+(?:\.\d+)?)(?:\s*-\s*(\d+(?:\.\d+)?)(?![)\d]))?/g;
  function expand(a, b) {
    if (!b) return [a];
    const pa = a.split("."), pb = b.split("."), out = [];
    if (pa.length !== pb.length || pa.slice(0, -1).join() !== pb.slice(0, -1).join()) return [a, b];
    for (let i = +pa[pa.length - 1]; i <= +pb[pb.length - 1] && out.length < 6; i++) out.push([...pa.slice(0, -1), i].join("."));
    return out;
  }
  const STOPW = new Set(["of", "the", "and", "in", "a", "an", "for", "to", "노트", "정리", "계산", "공식"]);
  const stripJosa = (w) => { const m = w.match(/^(.{2,}?)(으로|에서|의|은|는|이|가|을|를|과|와|로|에)$/); return m ? m[1] : w; };
  function noteRefs(q) {
    const s = (q.r || "").replace(/[–—]/g, "-");
    const marks = [...s.matchAll(/(\d\.\d(?:-\d)?)\s*노트/g)];
    const found = [], seen = new Set();
    const add = (b) => { if (b && !seen.has(b) && (b.kind !== "Section" || b.html.length > 40)) { seen.add(b); found.push(b); } };
    marks.forEach((m, mi) => {
      const note = m[1], blocks = NK[note];
      if (!blocks) return;
      const seg = s.slice(m.index + m[0].length, mi + 1 < marks.length ? marks[mi + 1].index : s.length);
      let pages = null, lastKind = null;
      seg.split(/[,·;]/).forEach((part) => {
        const pm = part.match(/p\.(\d+)(?:-(\d+))?/);
        if (pm) pages = [+pm[1], +(pm[2] || pm[1])];
        let hit = false;
        for (const im of part.matchAll(ITEM)) {
          let kind = im[1].replace(/^Thm$/, "Theorem").replace(/^Def$/, "Definition");
          if (/^Exercises/.test(kind)) kind = "Problem";
          lastKind = kind; hit = true;
          expand(im[2], im[3]).forEach((num) => {
            const c = blocks.filter((b) => b.kind === kind && b.num === num);
            add(c.find((b) => pages && b.page >= pages[0] && b.page <= pages[1]) || c[0]);
          });
        }
        const bare = !hit && part.match(/^\s*(\d+\.\d+)\s*$/);
        if (bare && lastKind) { add(blocks.find((b) => b.kind === lastKind && b.num === bare[1])); hit = true; }
        if (!hit) {
          /* 핵심어로 찾기: 제목에 있으면 2점, 본문에만 있으면 0.5점, 적힌 쪽이면 1.5점 더 */
          const words = part.replace(/p\.\d+(-\d+)?/g, "").replace(/[()$=·,/]/g, " ").split(/\s+/).map(stripJosa)
            .filter((w) => w.length >= 2 && !/^\d/.test(w) && !STOPW.has(w.toLowerCase()));
          const scored = !words.length ? [] : blocks.filter((b) => b.kind !== "Section" || b.html.length > 40).map((b) => {
            const title = b.title.toLowerCase(), body = b.html.replace(/<[^>]+>/g, " ");
            let sc = 0;
            words.forEach((w) => { if (title.includes(w.toLowerCase())) sc += 2; else if (body.includes(w)) sc += 0.5; });
            if (sc && pages && b.page >= pages[0] && b.page <= pages[1]) sc += 1.5;
            return { b, sc };
          }).filter((x) => x.sc >= 2).sort((x, y) => y.sc - x.sc);
          if (scored.length) scored.slice(0, scored.length > 1 && scored[1].sc >= scored[0].sc * 0.75 ? 2 : 1).forEach((x) => add(x.b));
          else if (pm) blocks.filter((b) => b.page >= pages[0] && b.page <= pages[1]).slice(0, 3).forEach(add);
        }
      });
    });
    return found.slice(0, 5);
  }
  function noteHTML(list) {
    return list.map((b) => `<article class="nblk n-${b.kind}"><header><b>${esc(b.title)}</b><small>${esc(b.note.replace("-", "–"))} 노트 · 원본 p.${b.page}</small></header>${b.html}</article>`).join("");
  }
  window.__noteRefs = noteRefs; /* 검증 스크립트용 */
  /* 해설: [무엇을 묻나] [쓰는 개념] [풀이] [오답이 왜 틀렸나] 같은 꼬리표로 나눠 보여 준다 */
  function fmtExp(e) {
    const parts = (e || "").split(/^\[([^\]\n]{1,14})\]\s*/m);
    if (parts.length < 3) return fmt(e);
    let out = parts[0].trim() ? `<div class="exs">${fmt(parts[0].trim())}</div>` : "";
    for (let i = 1; i < parts.length; i += 2)
      out += `<div class="exs"><h6>${esc(parts[i])}</h6><div>${fmt(parts[i + 1].trim())}</div></div>`;
    return out;
  }

  function renderStats() {
    $("stSolved").textContent = sess.n;
    $("stRate").textContent = sess.n ? Math.round((sess.ok / sess.n) * 100) + "%" : "–";
    $("stStreak").textContent = store.streak;
    const n = BANK.filter((q) => weak(q.id)).length;
    $("stWrong").textContent = n; $("wrongN").textContent = n;
    $("poolCount").textContent = `전체 ${BANK.length}문항 중 ${pool().length}문항에서 출제`;
  }
  function renderWrong() {
    const L = BANK.filter((q) => weak(q.id)).sort((a, b) => stat(b.id).w - stat(a.id).w);
    $("wrongList").innerHTML = L.length
      ? L.map((q) => `<li><p><b>${esc(q.src)}</b> · ${esc(CH_LABEL[q.ch] || q.ch)}<small>틀림 ${stat(q.id).w} · 맞힘 ${stat(q.id).r}</small></p><button type="button" data-id="${q.id}">다시 풀기</button></li>`).join("")
      : '<li><p class="empty">틀린 문제가 여기에 쌓여요. 맞힌 횟수가 틀린 횟수 이상이 되면 빠져요.</p></li>';
  }

  /* ---------- 필터 ---------- */
  function chip(label, pressed, onclick, extra) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip" + (extra ? " " + extra : ""); b.textContent = label;
    b.setAttribute("aria-pressed", pressed); b.onclick = onclick; return b;
  }
  function persist() { store.kinds = [...kinds]; store.chs = [...chs]; store.cats = [...cats]; store.mode = mode; store.seen = seenMode; save(); }
  function refilter() { persist(); renderFilters(); renderStats(); if (!answered || !cur) { stopFollow(); next(); } }
  function renderFilters() {
    const tr = $("catRow"); tr.querySelectorAll(".chip").forEach((c) => c.remove());
    CATS.forEach(([k, label]) => {
      const n = BANK.filter((q) => q.cat === k).length;
      tr.appendChild(chip(`${label} ${n}`, cats.has(k), () => { cats.has(k) ? cats.delete(k) : cats.add(k); refilter(); }));
    });
    const kr = $("kindRow"); kr.querySelectorAll(".chip").forEach((c) => c.remove());
    presentKinds.forEach(([k, label]) => {
      const n = BANK.filter((q) => q.kind === k).length;
      kr.appendChild(chip(`${label} ${n}`, kinds.has(k), () => { kinds.has(k) ? kinds.delete(k) : kinds.add(k); refilter(); }));
    });
    const sr = $("scopeRow"); sr.querySelectorAll(".chip").forEach((c) => c.remove());
    [["final", "기말 범위 Ch.4–9"], ["mid", "중간 범위 Ch.1–3"], ["all", "전체"]].forEach(([k, label]) => {
      const set = presentCh.filter((c) => !SCOPES[k] || SCOPES[k](c));
      const on = set.length && set.length === chs.size && set.every((c) => chs.has(c));
      sr.appendChild(chip(label, on, () => { chs = new Set(set); refilter(); }));
    });
    const cr = $("chRow"); cr.innerHTML = "";
    presentCh.forEach((c) => {
      const n = BANK.filter((q) => q.ch === c).length;
      cr.appendChild(chip(`${CH_LABEL[c]} ${n}`, chs.has(c), () => { chs.has(c) ? chs.delete(c) : chs.add(c); refilter(); }, "small"));
    });
    const mr = $("modeRow"); mr.querySelectorAll(".chip").forEach((c) => c.remove());
    [["mix", "섞어서"], ["focus", "오답 위주"], ["wrong", "오답만"]].forEach(([k, label]) =>
      mr.appendChild(chip(label, mode === k, () => { mode = k; refilter(); })));
    const vr = $("seenRow"); vr.querySelectorAll(".chip").forEach((c) => c.remove());
    [["all", "다시 내기"], ["noRight", "맞힌 문제 빼기"], ["fresh", "처음 보는 문제만"]].forEach(([k, label]) =>
      vr.appendChild(chip(label, seenMode === k, () => { seenMode = k; refilter(); })));
    const fr = $("followRow"); fr.querySelectorAll(".chip").forEach((c) => c.remove());
    [[true, `유사문제 ${FOLLOW_N}개 이어서`], [false, "바로 다음 문제"]].forEach(([on, label]) =>
      fr.appendChild(chip(label, followOn === on, () => {
        followOn = on; store.follow = on; save();
        if (!on) stopFollow();
        renderFilters(); if (answered) updateNext();
      })));
  }

  /* ---------- 이벤트 ---------- */
  $("opts").addEventListener("click", (e) => { const b = e.target.closest(".opt"); if (b) answer(+b.dataset.k); });
  $("hintBtn").onclick = toggleHint;
  $("next").onclick = next;
  $("skipBtn").onclick = skip;
  $("skipFollow").onclick = () => { stopFollow(); next(); };
  $("wrongList").onclick = (e) => {
    const b = e.target.closest("button[data-id]"); if (!b) return;
    stopFollow(); show(BANK.find((q) => q.id === b.dataset.id));
    $("card").scrollIntoView({ behavior: "smooth", block: "start" });
  };
  let armed = false;
  $("reset").onclick = () => {
    if (!armed) { armed = true; $("reset").textContent = "한 번 더 누르면 모든 기록이 지워져요"; setTimeout(() => { armed = false; $("reset").textContent = "기록 초기화"; }, 3500); return; }
    store.st = {}; store.streak = 0; save(); sess = { n: 0, ok: 0 }; armed = false; $("reset").textContent = "기록 초기화";
    stopFollow(); renderStats(); renderWrong(); next();
  };
  $("chToggle").onclick = () => { const r = $("chRow"); r.hidden = !r.hidden; $("chToggle").textContent = r.hidden ? "단원 하나씩 고르기" : "단원 목록 접기"; };
  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (!answered && cur) {
      if (cur.type === "ox" && (k === "o" || k === "x")) { e.preventDefault(); answer(k === "o" ? 0 : 1); return; }
      if (/^[1-5]$/.test(k)) { e.preventDefault(); answer(+k - 1); return; }
      if ((k === "s" || k === "ㄴ") && !$("skipBtn").hidden) { e.preventDefault(); skip(); return; }
    }
    if (k === "h") toggleHint();
    else if (answered && k === "enter") { e.preventDefault(); next(); }
  });

  renderFilters(); renderStats(); renderWrong(); next();
})();
