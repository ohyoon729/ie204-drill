/* 유사문제 찾기 — 틀린 문제와 단원·근거(노트 정리 번호·쪽)·핵심어·기출 유형이 겹치는 문제를 고른다.
   window.Similar(BANK) → { find(q, n, opt) : 비슷한 문제 n개(BANK 원소) } */
(function () {
  "use strict";
  /* 한국어 낱말 끝의 조사·어미를 한 번 떼어 낸다 (고유값의 → 고유값) */
  const JOSA = ["이라고", "으로써", "으로는", "에서는", "이므로", "에서", "에게", "이라", "이다", "이면", "이고", "이며",
    "하면", "하는", "한다", "하고", "해서", "된다", "되는", "되면", "까지", "부터", "보다", "처럼", "마다", "라고", "에는",
    "으로", "은", "는", "이", "가", "을", "를", "의", "에", "와", "과", "로", "도", "만", "면", "란"];
  const STOP = new Set(["다음", "것은", "중에", "모두", "항상", "어떤", "대해", "대한", "이때", "경우", "주어진", "다음과", "같이",
    "아닌", "하나", "구하면", "고르면", "무엇", "얼마", "그러면", "따라서", "때의", "있다", "없다", "같다", "아니다"]);
  const TEX_SKIP = new Set(("mathbf begin end bmatrix pmatrix vmatrix matrix array frac dfrac tfrac left right quad qquad text " +
    "mathrm operatorname cdots ldots dots vdots ddots displaystyle big Big bigl bigr Bigl Bigr boldsymbol mathbb hspace vspace " +
    "ne le ge leq geq to in quad mid").split(" "));

  function toks(s, w, out) {
    if (!s) return;
    const add = (t) => { if (t && !STOP.has(t)) out.set(t, (out.get(t) || 0) + w); };
    for (const m of s.matchAll(/\\(?:mathrm|operatorname)\{([a-zA-Z]+)\}/g)) add("\\" + m[1]);
    for (const m of s.matchAll(/\\([a-zA-Z]{2,})/g)) if (!TEX_SKIP.has(m[1])) add("\\" + m[1]);
    if (/\^\{?-1\}?/.test(s)) add("^-1");
    if (/\^\{?T\}?(?![a-z])/.test(s)) add("^T");
    if (/\^\{?H\}?(?![a-z])/.test(s)) add("^H");
    for (const m of s.replace(/\\[a-zA-Z]+/g, " ").matchAll(/[A-Za-z]{3,}/g)) add(m[0].toLowerCase());
    for (const m of s.matchAll(/[가-힣]{2,}/g)) {
      let t = m[0];
      for (const j of JOSA) if (t.length - j.length >= 2 && t.endsWith(j)) { t = t.slice(0, -j.length); break; }
      add(t);
    }
  }
  /* 근거 문자열 "5.1 노트 p.5 Theorem 5.6" → 정리 번호와 쪽 열쇠 */
  function refKeys(r) {
    const s = (r || "").replace(/[–—]/g, "-"), items = new Set(), pages = new Set();
    const marks = [...s.matchAll(/(\d\.\d(?:-\d)?)\s*노트/g)];
    marks.forEach((m, i) => {
      const note = m[1], seg = s.slice(m.index + m[0].length, i + 1 < marks.length ? marks[i + 1].index : s.length);
      for (const im of seg.matchAll(/(Theorem|Thm|Definition|Def|Example|Lemma|Problem|Remark|Application)\s*(\d+(?:\.\d+)?)/g))
        items.add(note + "|" + im[1].replace(/^Thm$/, "Theorem").replace(/^Def$/, "Definition") + "|" + im[2]);
      for (const pm of seg.matchAll(/p\.(\d+)(?:-(\d+))?/g))
        for (let p = +pm[1]; p <= +(pm[2] || pm[1]) && p - pm[1] < 4; p++) pages.add(note + "|" + p);
    });
    return { items, pages };
  }
  /* 기출 번호 열쇠: "2024 기말 1번" → "2024 기말 1" */
  function examKeys(s) {
    const out = new Set();
    for (const m of (s || "").matchAll(/(\d{4})\s*(기말|중간)\s*(\d+(?:-\d+)?)/g)) out.add(m[1] + " " + m[2] + " " + m[3]);
    return out;
  }
  const anyShared = (a, b) => { for (const x of a) if (b.has(x)) return true; return false; };

  window.Similar = function (BANK) {
    const feat = new Map(), df = new Map();
    BANK.forEach((q0) => {
      let q = q0;
      if (q0.gen) { try { q = Object.assign({}, q0, q0.gen()); } catch (e) {} }
      const tf = new Map();
      toks(q.q, 1, tf); toks(q.h, 0.5, tf); toks((q.r || "").replace(/\d\.\d(-\d)?\s*노트/g, ""), 0.7, tf);
      if (q.type === "mc") (q.o || []).forEach((o) => toks(o, 0.3, tf));
      tf.forEach((_, t) => df.set(t, (df.get(t) || 0) + 1));
      const rk = refKeys(q.r);
      feat.set(q0.id, { tf, items: rk.items, pages: rk.pages, exam: examKeys(q0.src), rel: new Set(q0.rel || []) });
    });
    const N = BANK.length;
    feat.forEach((f) => {
      const v = new Map(); let n2 = 0;
      f.tf.forEach((w, t) => { const x = w * Math.log(N / df.get(t)); if (x > 0) { v.set(t, x); n2 += x * x; } });
      f.vec = v; f.norm = Math.sqrt(n2) || 1;
    });
    const cosine = (a, b) => {
      let s = 0; const [p, q] = a.vec.size < b.vec.size ? [a, b] : [b, a];
      p.vec.forEach((x, t) => { const y = q.vec.get(t); if (y) s += x * y; });
      return s / (a.norm * b.norm);
    };
    const byId = new Map(BANK.map((q) => [q.id, q]));

    /* 점수: 핵심어 유사도 + 같은 정리·쪽 + 같은 단원 + 기출 유형 연결(변형 생성기) */
    function rank(q) {
      const fq = feat.get(q.id); if (!fq) return [];
      const major = q.ch.split(".")[0], out = [];
      BANK.forEach((c) => {
        if (c.id === q.id || c.ch.split(".")[0] !== major) return;
        const fc = feat.get(c.id), sameCh = c.ch === q.ch;
        const cos = cosine(fq, fc), items = anyShared(fq.items, fc.items), pages = anyShared(fq.pages, fc.pages);
        const link = anyShared(fc.rel, fq.exam) || anyShared(fq.rel, fc.exam);
        if (!link && !items && cos < 0.04) return;
        let s = 3 * cos + (items ? 1.2 : 0) + (pages ? 0.4 : 0) + (sameCh ? 1 : -0.8) +
          (c.type === q.type ? 0.3 : 0) + (c.cat === q.cat ? 0.4 : 0) + (link ? 2.5 : 0);
        out.push({ c, s, link });
      });
      return out.sort((a, b) => b.s - a.s);
    }

    /* opt.weight(c) → 0~1 가중치(최근에 봤거나 이미 잘 맞힌 문제는 덜 뽑힘) */
    function find(q, n, opt) {
      opt = opt || {};
      const base = byId.get(q.id) || q, list = rank(base), out = [];
      const wt = (c) => (opt.weight ? opt.weight(c) : 1);
      /* 변형 문제를 틀렸으면 같은 유형을 숫자만 바꿔 한 번 더 */
      if (base.gen) out.push(base);
      /* 기출을 틀렸는데 그 유형의 변형 생성기가 있으면 먼저 넣는다 */
      const lk = list.find((x) => x.link && x.c.gen);
      if (!base.gen && lk) out.push(lk.c);
      const rest = list.filter((x) => !out.includes(x.c)).slice(0, Math.max(7, n * 2 + 1));
      while (out.length < n && rest.length) {
        const w = rest.map((x) => Math.max(0.05, x.s) ** 2 * wt(x.c));
        let r = Math.random() * w.reduce((a, b) => a + b, 0), i = 0;
        for (; i < rest.length - 1; i++) { r -= w[i]; if (r <= 0) break; }
        out.push(rest.splice(i, 1)[0].c);
      }
      return out.slice(0, n);
    }
    return { find, rank };
  };
})();
