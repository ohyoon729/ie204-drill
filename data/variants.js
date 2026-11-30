/* 유사 변형문제 생성기 — 기출·probsol 핵심 유형을 숫자만 바꿔 매번 새로 출제.
   각 생성기는 정답이 깔끔하게 나오도록 '답부터 정하고 문제를 거꾸로 만드는' 방식이다.
   반환값: { q, o (o[0]이 정답), h, e, chk } — chk는 자동 검증(test-variants.js)용 원자료. */
(function () {
"use strict";
const K = "변형";

/* ---------- 수 도우미 ---------- */
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nz = (a, b) => { let x; do { x = ri(a, b); } while (x === 0); return x; };
const pick = (arr) => arr[ri(0, arr.length - 1)];
const shuffleArr = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
function F(n, d = 1) { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; }
const fadd = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d);
const fsub = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d);
const fmul = (a, b) => F(a.n * b.n, a.d * b.d);
const fdiv = (a, b) => F(a.n * b.d, a.d * b.n);
const fv = (a) => a.n / a.d;
function ft(a) { /* 분수 TeX */
  if (typeof a === "number") a = F(a);
  if (a.d === 1) return String(a.n);
  return (a.n < 0 ? "-" : "") + R`\frac{${Math.abs(a.n)}}{${a.d}}`;
}
function surd(n) { /* sqrt(n) = k*sqrt(m) */
  let k = 1, m = n;
  for (let f = 2; f * f <= m; f++) while (m % (f * f) === 0) { m /= f * f; k *= f; }
  return { k, m };
}
function sqt(n, coef = F(1)) { /* coef * sqrt(n) 를 TeX로 */
  if (n === 0) return "0";
  const { k, m } = surd(n);
  const c = fmul(coef, F(k));
  if (m === 1) return ft(c);
  const cs = c.d === 1 ? (c.n === 1 ? "" : c.n === -1 ? "-" : String(c.n)) : null;
  if (cs !== null) return cs + R`\sqrt{${m}}`;
  return (c.n < 0 ? "-" : "") + R`\frac{${Math.abs(c.n) === 1 ? "" : Math.abs(c.n)}\sqrt{${m}}}{${c.d}}`;
}
const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const vt = (v) => "(" + v.map(ft).join(",\\ ") + ")";
const col = (v) => R`\begin{bmatrix}` + v.map(ft).join(R`\\`) + R`\end{bmatrix}`;
const mat = (M) => R`\begin{bmatrix}` + M.map((r) => r.map(ft).join("&")).join(R`\\`) + R`\end{bmatrix}`;
const T = (M) => M[0].map((_, j) => M.map((r) => r[j]));
const mm = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
const mv = (A, v) => A.map((r) => dot(r, v));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const poly = (terms) => { /* [[계수, "x_1^2"], ...] → "3x_1^2-2x_1x_2" */
  let s = "";
  terms.filter((t) => t[0] !== 0).forEach(([c, m], i) => {
    const sign = c < 0 ? "-" : i === 0 ? "" : "+";
    const a = Math.abs(c);
    s += sign + (a === 1 && m ? "" : a) + m;
  });
  return s || "0";
};
/* 직교 행렬 재료: 4차 하다마드 행, 좌표 순서 섞기 + 부호 뒤집기로 다양화 */
function hadamardRows() {
  const H = [[1, 1, 1, 1], [1, -1, 1, -1], [1, 1, -1, -1], [1, -1, -1, 1]];
  const perm = shuffleArr([0, 1, 2, 3]), sg = [0, 1, 2, 3].map(() => pick([1, -1]));
  return shuffleArr(H.map((r) => perm.map((p, i) => r[p] * sg[i])));
}
function distinct(o) { return new Set(o).size === o.length; }

/* ---------- 등록 ---------- */
function V(id, ch, base, r, gen, cat) {
  window.BANK.push({
    id, ch, kind: K, type: "mc", cat: cat || "풀이", src: "변형 · " + base + " 유형", r,
    q: "", o: ["", "", "", ""], a: 0, e: "", h: "",
    gen: () => {
      for (let t = 0; t < 80; t++) {
        const g = gen();
        if (!g) continue;
        g.o = g.o.map((x) => (/\$/.test(x) || /^[a-z ]+$/i.test(x) ? x : "$" + x + "$"));
        if (distinct(g.o)) return Object.assign({ a: 0 }, g);
      }
      throw new Error(id + " 생성 실패");
    }
  });
}

/* 1. 부분공간까지의 거리 (2024 기말 1번, 2022 기말 2번) */
V("v-proj-dist", "5.1", "2024 기말 1번", "5.1 노트 p.5 Theorem 5.6, p.6 Example 5", () => {
  const H = hadamardRows(), s1 = pick([1, 2]), s2 = pick([1, 2]);
  const v1 = H[0].map((x) => x * s1), v2 = H[1].map((x) => x * s2);
  const a = nz(-3, 3), b = nz(-3, 3), c = nz(-3, 3), d = ri(-3, 3);
  const yh = v1.map((x, i) => a * x + b * v2[i]);
  const z = H[2].map((x, i) => c * x + d * H[3][i]);
  const y = yh.map((x, i) => x + z[i]);
  const zz = dot(z, z), yy = dot(yh, yh), ny = dot(y, y);
  return {
    q: R`$W=\mathrm{Span}\{\mathbf v_1,\mathbf v_2\}$에서 $\mathbf y$에 가장 가까운 벡터까지의 거리는?
$$\mathbf y=${col(y)},\quad \mathbf v_1=${col(v1)},\quad \mathbf v_2=${col(v2)}$$`,
    o: [sqt(zz), sqt(yy), sqt(ny), String(zz)],
    h: R`$\mathbf v_1\cdot\mathbf v_2=0$이면 $\hat{\mathbf y}=\frac{\mathbf y\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}\mathbf v_1+\frac{\mathbf y\cdot\mathbf v_2}{\mathbf v_2\cdot\mathbf v_2}\mathbf v_2$, 거리는 $\|\mathbf y-\hat{\mathbf y}\|$.`,
    e: R`[무엇을 묻나]
부분공간 $W$까지의 거리, 즉 $\|\mathbf y-\hat{\mathbf y}\|$ ($\hat{\mathbf y}=\mathrm{proj}_W\mathbf y$).
[쓰는 개념]
직교기저가 있으면 $\hat{\mathbf y}$는 각 기저벡터 위로의 사영을 더한 것이다 (5.1 노트 Theorem 5.6). 오차 $\mathbf y-\hat{\mathbf y}$는 $W$에 수직이다.
[풀이]
1) $\mathbf v_1\cdot\mathbf v_2=0$ → 직교기저
2) $\frac{\mathbf y\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}=\frac{${dot(y, v1)}}{${dot(v1, v1)}}=${a}$, $\frac{\mathbf y\cdot\mathbf v_2}{\mathbf v_2\cdot\mathbf v_2}=\frac{${dot(y, v2)}}{${dot(v2, v2)}}=${b}$ → $\hat{\mathbf y}=${vt(yh)}$
3) $\mathbf y-\hat{\mathbf y}=${vt(z)}$ → 거리 $=\sqrt{${zz}}=${sqt(zz)}$
4) 검산: $\mathbf y-\hat{\mathbf y}$는 $\mathbf v_1$, $\mathbf v_2$와 내적이 모두 0 ✓
[오답이 왜 틀렸나]
· $${sqt(yy)}$: $\|\hat{\mathbf y}\|$(그림자의 길이)
· $${sqt(ny)}$: $\|\mathbf y\|$
· $${zz}$: 제곱근을 빼먹은 값`,
    chk: { y, v1, v2, ans: Math.sqrt(zz) }
  };
});

/* 2. 최소제곱해 (2024 기말 2번, Lay 6.5) — b = A x̂ + k(열들에 수직인 벡터) */
V("v-lsq", "5.2-4", "2024 기말 2번", "5.2–4 노트 p.1 정규방정식, p.3 Theorem 5.3", () => {
  const A = [[nz(-3, 4), ri(-2, 3)], [ri(-3, 3), nz(-3, 4)], [nz(-2, 3), nz(-2, 3)]];
  const c1 = T(A)[0], c2 = T(A)[1], n = cross(c1, c2);
  if (dot(n, n) === 0) return null;
  const x = [nz(-3, 3), nz(-3, 3)], k = nz(-2, 2);
  const b = mv(A, x).map((v, i) => v + k * n[i]);
  const AtA = mm(T(A), A), Atb = mv(T(A), b);
  if (Math.abs(b.reduce((s, v) => s + Math.abs(v), 0)) > 60) return null;
  return {
    q: R`$A\mathbf x=\mathbf b$의 최소제곱해 $\hat{\mathbf x}$는?
$$A=${mat(A)},\qquad \mathbf b=${col(b)}$$`,
    o: [vt(x), vt(Atb), vt([x[1], x[0]]), vt([x[0] + k, x[1] - k])],
    h: R`정규방정식 $A^TA\mathbf x=A^T\mathbf b$를 풀자.`,
    e: R`[무엇을 묻나]
정확한 해가 없는 $A\mathbf x=\mathbf b$의 최소제곱해 $\hat{\mathbf x}$.
[쓰는 개념]
정규방정식 $A^TA\hat{\mathbf x}=A^T\mathbf b$ (5.2–4 노트 p.1, Theorem 5.3). 이때 오차 $\mathbf b-A\hat{\mathbf x}$는 $\mathrm{Col}A$에 수직이다.
[풀이]
1) $A^TA=${mat(AtA)}$, $A^T\mathbf b=${vt(Atb)}$
2) $${mat(AtA)}\hat{\mathbf x}=${col(Atb)}$를 풀면 $\hat{\mathbf x}=${vt(x)}$
3) 검산: $\mathbf b-A\hat{\mathbf x}=${vt(n.map((v) => k * v))}$는 $A$의 두 열과 모두 내적이 0 → $\mathrm{Col}A$에 수직 ✓
[오답이 왜 틀렸나]
· $${vt(Atb)}$: $A^T\mathbf b$에서 멈춘 값
· 성분 순서를 바꾼 보기, 조금 어긋난 보기: 정규방정식에 대입하면 성립하지 않는다`,
    chk: { A, b, ans: x }
  };
});

/* 3. 최소제곱 직선 (2025 기말 6번, 노트 5.4 Example 1) */
V("v-line", "5.2-4", "2025 기말 6번", "5.2–4 노트 p.5–6 Least-Squares Fitting", () => {
  const xs = shuffleArr([-2, -1, 0, 1, 2, 3, 4]).slice(0, 4).sort((a, b) => a - b);
  const b0 = ri(-3, 4), b1 = nz(-3, 3);
  /* 1과 x에 모두 수직인 정수 잔차: r = (x2-x3, x3-x1, x1-x2, 0)과 유사한 방식으로 두 개 만들어 결합 */
  const [p, q, s, t] = xs;
  const rA = [q - s, s - p, p - q, 0], rB = [0, s - t, t - q, q - s];
  const m = ri(-1, 1), w = ri(-1, 1);
  const r = rA.map((v, i) => m * v + w * rB[i]);
  const ys = xs.map((x, i) => b0 + b1 * x + r[i]);
  const exact = r.every((v) => v === 0);
  const sx = xs.reduce((a, b) => a + b, 0), sxx = xs.reduce((a, b) => a + b * b, 0);
  const sy = ys.reduce((a, b) => a + b, 0), sxy = xs.reduce((a, x, i) => a + x * ys[i], 0);
  const pts = xs.map((x, i) => `(${x},${ys[i]})`).join(",\\ ");
  const line = (c0, c1) => "$y=" + poly([[c1, "x"], [c0, ""]]) + "$";
  return {
    q: R`네 점 $${pts}$를 가장 잘 표현하는 최소제곱 직선 $y=\beta_0+\beta_1x$는?`,
    o: [line(b0, b1), line(b1, b0), line(b0 + 1, b1), line(b0, b1 + pick([1, -1]))],
    h: R`$A=\begin{bmatrix}1&x_1\\\vdots&\vdots\\1&x_4\end{bmatrix}$, 정규방정식 $\begin{bmatrix}4&\sum x\\\sum x&\sum x^2\end{bmatrix}\boldsymbol\beta=\begin{bmatrix}\sum y\\\sum xy\end{bmatrix}$.`,
    e: R`[무엇을 묻나]
네 점을 가장 잘 맞추는 최소제곱 직선 $y=\beta_0+\beta_1x$.
[쓰는 개념]
$A=[\mathbf 1\ \ \mathbf x]$로 두고 정규방정식 $A^TA\boldsymbol\beta=A^T\mathbf y$를 푼다 (5.2–4 노트 p.5–6 Least-Squares Fitting).
[풀이]
1) $\sum x=${sx}$, $\sum x^2=${sxx}$, $\sum y=${sy}$, $\sum xy=${sxy}$
2) $${mat([[4, sx], [sx, sxx]])}\begin{bmatrix}\beta_0\\\beta_1\end{bmatrix}=${col([sy, sxy])}$ → $\beta_0=${b0}$, $\beta_1=${b1}$
3) ${exact ? "네 점이 이미 한 직선 위에 있어 오차가 0이다." : R`잔차 $${vt(r)}$는 합이 0이고 $x$와의 내적도 0 → 정규방정식 성립 ✓`}
[오답이 왜 틀렸나]
기울기와 절편을 바꿔 쓴 보기가 가장 흔한 실수다. 절편이나 기울기를 1만큼 바꾼 보기는 정규방정식을 만족하지 않는다.`,
    chk: { xs, ys, ans: [b0, b1] }
  };
});

/* 4. QR 분해의 R (2024 기말 3번, 2025 기말 5번) */
V("v-qr", "5.5-6", "2024 기말 3번", "5.5–6 노트 p.5 Theorem 5.5", () => {
  const H = hadamardRows();
  const Q = T([H[0], H[1], H[2]]).map((r) => r.map((x) => F(x, 2)));
  const ev = () => 2 * nz(-3, 3);
  const Rm = [[2 * ri(1, 3), ev(), ev()], [0, 2 * ri(1, 3), ev()], [0, 0, 2 * ri(1, 3)]];
  const A = Q.map((row) => [0, 1, 2].map((j) => row.reduce((s, qv, k) => s + fv(qv) * Rm[k][j], 0)));
  const RT = T(Rm), Rsq = Rm.map((r) => r.map((x, j) => (j >= 0 ? x * Math.abs(x) : x)));
  const Rflip = Rm.map((r, i) => r.map((x, j) => (i < j ? -x : x)));
  return {
    q: R`그람-슈미트로 $A=QR$을 구했다. $R$은?
$$A=${mat(A)},\qquad Q=${mat(Q)}$$`,
    o: [mat(Rm), mat(RT), mat(Rflip), mat(Rsq)],
    h: R`$R=Q^TA$, 즉 $r_{ik}=\mathbf q_i\cdot\mathbf x_k$ ($i\le k$). $R$은 대각성분이 양수인 상삼각.`,
    e: R`[무엇을 묻나]
$A=QR$에서 상삼각행렬 $R$.
[쓰는 개념]
$Q$의 열이 정규직교라 $Q^TQ=I$ → $R=Q^TA$, 즉 $r_{ik}=\mathbf q_i\cdot\mathbf x_k$ (5.5–6 노트 Theorem 5.5).
[풀이]
1) $r_{11}=\mathbf q_1\cdot\mathbf x_1=${Rm[0][0]}$, $r_{12}=\mathbf q_1\cdot\mathbf x_2=${Rm[0][1]}$, $r_{13}=${Rm[0][2]}$
2) $r_{22}=\mathbf q_2\cdot\mathbf x_2=${Rm[1][1]}$, $r_{23}=${Rm[1][2]}$, $r_{33}=${Rm[2][2]}$
3) $i>k$인 성분은 0이라 상삼각이고, 대각성분은 양수다
4) 검산: $QR$을 곱하면 $A$ ✓
[오답이 왜 틀렸나]
하삼각 보기는 $R$을 전치한 것, 대각 위 부호가 바뀐 보기는 내적 부호를 틀린 것, 성분이 제곱된 보기는 $\|\mathbf v_k\|$ 대신 $\|\mathbf v_k\|^2$을 쓴 실수다.`,
    chk: { A, Q: Q.map((r) => r.map(fv)), ans: Rm }
  };
});

/* 5. QR로 최소제곱 (2022 기말 4번, 2023 기말 4번) */
V("v-qr-ls", "5.5-6", "2022 기말 4번", "5.5–6 노트 p.8 Theorem 5.6", () => {
  const H = hadamardRows();
  const Q = T([H[0], H[1]]).map((r) => r.map((x) => F(x, 2)));
  const Rm = [[2 * ri(1, 3), 2 * nz(-2, 2)], [0, 2 * ri(1, 3)]];
  const x = [nz(-3, 3), nz(-3, 3)], t = nz(-2, 2);
  const c = mv(Rm, x); /* Q^T b */
  const b = Q.map((row, i) => fv(row[0]) * c[0] + fv(row[1]) * c[1] + t * H[2][i]);
  if (b.some((v) => !Number.isInteger(v))) return null;
  const A = Q.map((row) => [0, 1].map((j) => row.reduce((s, qv, k) => s + fv(qv) * Rm[k][j], 0)));
  const wrong = [F(c[0] - 0, Rm[0][0]), F(c[1], Rm[1][1])];
  return {
    q: R`$A=QR$, $Q=${mat(Q)}$, $R=${mat(Rm)}$, $\mathbf b=${col(b)}$일 때 $A\mathbf x=\mathbf b$의 최소제곱해는?`,
    o: [vt(x), vt(c), vt([x[1], x[0]]), "(" + ft(wrong[0]) + ",\\ " + ft(wrong[1]) + ")"],
    h: R`$R\hat{\mathbf x}=Q^T\mathbf b$를 아래 행부터 후진대입.`,
    e: R`[무엇을 묻나]
QR 분해를 이용한 최소제곱해.
[쓰는 개념]
$A=QR$이면 정규방정식이 $R\hat{\mathbf x}=Q^T\mathbf b$로 간단해진다 (5.5–6 노트 Theorem 5.6). $R$이 상삼각이라 후진대입으로 푼다.
[풀이]
1) $Q^T\mathbf b=${vt(c)}$
2) 아래 행부터: $${Rm[1][1]}x_2=${c[1]}$ → $x_2=${x[1]}$
3) $${Rm[0][0]}x_1+(${Rm[0][1]})(${x[1]})=${c[0]}$ → $x_1=${x[0]}$
[오답이 왜 틀렸나]
· $${vt(c)}$: $Q^T\mathbf b$에서 멈춘 값
· $${"(" + ft(wrong[0]) + ",\\ " + ft(wrong[1]) + ")"}$: $r_{12}x_2$ 항을 빼먹고 대각으로만 나눈 값
· 성분 순서를 바꾼 보기: 후진대입 순서를 혼동한 것`,
    chk: { A, b, ans: x }
  };
});

/* 6. 기저 변환 (2025 기말 4번, Lay 4.7 #7) */
V("v-cob", "4.5", "2025 기말 4번", "4.5 노트 p.2 Theorem 4.1, Example 2", () => {
  const unimod = () => { for (;;) { const a = ri(-3, 3), b = ri(-3, 3), c = ri(-3, 3), d = ri(-3, 3); if (Math.abs(a * d - b * c) === 1) return [[a, b], [c, d]]; } };
  const C = unimod(), Pm = unimod();
  const B = mm(C, Pm); /* B = C P → P = C^{-1}B */
  const xb = [nz(-3, 3), nz(-3, 3)];
  const xc = mv(Pm, xb), xs = mv(B, xb), wrongT = mv(T(Pm), xb);
  const b1 = T(B)[0], b2 = T(B)[1], c1 = T(C)[0], c2 = T(C)[1];
  return {
    q: R`$\mathbb R^2$의 기저 $\mathcal B=\{\mathbf b_1,\mathbf b_2\}$, $\mathcal C=\{\mathbf c_1,\mathbf c_2\}$에 대해 $[\mathbf x]_{\mathcal B}=${vt(xb)}$일 때 $[\mathbf x]_{\mathcal C}$는?
$$\mathbf b_1=${col(b1)},\ \mathbf b_2=${col(b2)},\ \mathbf c_1=${col(c1)},\ \mathbf c_2=${col(c2)}$$`,
    o: [vt(xc), vt(xs), vt(wrongT), vt(xb)],
    h: R`$[\mathbf c_1\ \mathbf c_2\,|\,\mathbf b_1\ \mathbf b_2]\sim[I\,|\,P(\mathcal B;\mathcal C)]$, 그다음 $[\mathbf x]_{\mathcal C}=P(\mathcal B;\mathcal C)[\mathbf x]_{\mathcal B}$.`,
    e: R`[무엇을 묻나]
$\mathcal B$-좌표를 $\mathcal C$-좌표로 바꾸기.
[쓰는 개념]
좌표변환행렬: $[\mathbf c_1\ \mathbf c_2\,|\,\mathbf b_1\ \mathbf b_2]\sim[I\,|\,P(\mathcal B;\mathcal C)]$, 그리고 $[\mathbf x]_{\mathcal C}=P(\mathcal B;\mathcal C)[\mathbf x]_{\mathcal B}$ (4.5 노트 Theorem 4.1, Example 2).
[풀이]
1) 행축약하면 $P(\mathcal B;\mathcal C)=${mat(Pm)}$ (검산: $C\,P=B$)
2) $[\mathbf x]_{\mathcal C}=${mat(Pm)}${col(xb)}=${col(xc)}$
3) 검산: $${xc[0]}\mathbf c_1+(${xc[1]})\mathbf c_2=${vt(xs)}=\mathbf x$ ✓
[오답이 왜 틀렸나]
· $${vt(xs)}$: 표준좌표(벡터 $\mathbf x$ 자체)
· $${vt(wrongT)}$: $P$를 전치해서 곱한 실수
· $${vt(xb)}$: $\mathcal B$-좌표를 그대로 쓴 것`,
    chk: { B, C, xb, ans: xc }
  };
});

/* 7. 이차형식 최댓값 (2024 기말 6번, Lay 7.3 #5–10) */
V("v-qf-max", "7.1-2", "2024 기말 6번 · Lay 7.3", "7.1–2 노트 p.12 Theorem 7.3, Example 3", () => {
  const a = ri(-4, 8), c = ri(-4, 8), k = 2 * nz(-4, 4);
  const h = k / 2, mid = F(a + c, 2), disc4 = (a - c) * (a - c) + 4 * h * h; /* (λ-mid)^2 = disc4/4 */
  const ms = (D, sign) => { /* mid ± sqrt(D)/2 */
    const { k: kk, m } = surd(D);
    if (m === 1) return ft(fadd(mid, F(sign * kk, 2)));
    const s = sqt(D, F(sign, 2));
    return mid.n === 0 ? s : ft(mid) + (sign > 0 ? "+" : "") + s;
  };
  const ans = (sign) => ms(disc4, sign);
  const d4w = (a - c) * (a - c) + 4 * k * k, wrong = ms(d4w, 1);
  const dmax = String(Math.max(a, c));
  return {
    q: R`$Q(\mathbf x)=${poly([[a, "x_1^2"], [c, "x_2^2"], [k, "x_1x_2"]])}$의 제약조건 $\mathbf x^T\mathbf x=1$에서의 최댓값은?`,
    o: [ans(1), ans(-1), wrong, dmax],
    h: R`계수행렬 $A=\begin{bmatrix}${a}&${h}\\${h}&${c}\end{bmatrix}$ (교차항 계수를 반으로). 최댓값 = 가장 큰 고유값.`,
    e: R`[무엇을 묻나]
$\mathbf x^T\mathbf x=1$에서 이차형식의 최댓값.
[쓰는 개념]
Theorem 7.3: 최댓값 = 계수행렬의 가장 큰 고유값 (7.1–2 노트). 계수행렬의 비대각에는 교차항 계수의 절반이 들어간다.
[풀이]
1) 계수행렬 $A=\begin{bmatrix}${a}&${h}\\${h}&${c}\end{bmatrix}$
2) 특성방정식 $${poly([[1, R`\lambda^2`], [-(a + c), R`\lambda`], [a * c - h * h, ""]])}=0$ → $\lambda=${ans(1)},\ ${ans(-1)}$
3) 최댓값은 큰 고유값 $${ans(1)}$ (그 단위 고유벡터에서 달성)
[오답이 왜 틀렸나]
· $${ans(-1)}$: 최솟값(작은 고유값)
· $${wrong}$: 교차항 $${k}x_1x_2$의 계수를 반으로 나누지 않은 값
· $${dmax}$: 대각성분만 본 값`,
    chk: { A: [[a, h], [h, c]], ans: (a + c) / 2 + Math.sqrt(disc4) / 2 }
  };
});

/* 8. 3×3 대칭행렬: 두 번째 고유값 / 이차형식 분류 (2022·2023 기말 6번, 2025 기말 8번) */
function sym3() {
  /* 정규직교 고유벡터 (1,1,1)/√3, (1,-1,0)/√2, (1,1,-2)/√6 을 좌표 섞기·부호로 변형 */
  const l3 = ri(-4, 4), l1 = l3 + 3 * ri(-3, 3), l2 = l3 + 2 * ri(-3, 3);
  const P1 = [[1, 1, 1], [1, 1, 1], [1, 1, 1]].map((r) => r.map((x) => x / 3));
  const P2 = [[1, -1, 0], [-1, 1, 0], [0, 0, 0]].map((r) => r.map((x) => x / 2));
  const P3 = [[1, 1, -2], [1, 1, -2], [-2, -2, 4]].map((r) => r.map((x) => x / 6));
  const M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => Math.round(l1 * P1[i][j] + l2 * P2[i][j] + l3 * P3[i][j])));
  const perm = shuffleArr([0, 1, 2]), sg = [0, 1, 2].map(() => pick([1, -1]));
  const A = perm.map((pi, i) => perm.map((pj, j) => M[pi][pj] * sg[i] * sg[j]));
  return { A, eig: [l1, l2, l3].sort((x, y) => y - x) };
}
const qf3 = (A) => poly([[A[0][0], "x_1^2"], [A[1][1], "x_2^2"], [A[2][2], "x_3^2"], [2 * A[0][1], "x_1x_2"], [2 * A[0][2], "x_1x_3"], [2 * A[1][2], "x_2x_3"]]);
V("v-qf-second", "7.1-2", "2022 기말 6번 · 2023 기말 6번", "7.1–2 노트 Theorem 7.4", () => {
  const { A, eig } = sym3();
  if (new Set(eig).size < 3 || eig[0] === 0) return null;
  const det = eig[0] * eig[1] * eig[2];
  const [a1, a2, a3] = eig, tr = a1 + a2 + a3;
  return {
    q: R`$A=${mat(A)}$의 가장 큰 고유값은 $${a1}$이고 $\mathbf v_1$은 그 단위 고유벡터이다. $\mathbf x^T\mathbf x=1$, $\mathbf x^T\mathbf v_1=0$에서 $\mathbf x^TA\mathbf x$의 최댓값은?`,
    o: [String(a2), String(a3), String(a1), String(tr - a1)],
    h: R`답은 두 번째로 큰 고유값. 나머지 두 고유값은 $\mathrm{tr}A$와 $\det A$로 구할 수 있다.`,
    e: R`[무엇을 묻나]
가장 큰 고유값의 고유벡터에 수직이라는 제약이 붙은 최댓값.
[쓰는 개념]
Theorem 7.4: $\mathbf x\perp\mathbf v_1$이면 최댓값은 두 번째로 큰 고유값 (7.1–2 노트). 나머지 고유값은 합 $=\mathrm{tr}A$, 곱 $=\det A$로 구한다 (6.1 노트 Theorem 6.1).
[풀이]
1) $\lambda_2+\lambda_3=\mathrm{tr}A-${a1}=${tr - a1}$
2) $\lambda_2\lambda_3=\det A/\lambda_1=${det}/${a1 < 0 ? "(" + a1 + ")" : a1}=${a2 * a3}$
3) 두 수는 $\lambda_2=${a2}$, $\lambda_3=${a3}$ (고유값 $${a1},${a2},${a3}$)
4) $\mathbf v_1$에 수직인 단위벡터에서의 최댓값 $=\lambda_2=${a2}$
[오답이 왜 틀렸나]
· $${a3}$: 최솟값
· $${a1}$: 제약이 없을 때의 최댓값
· $${tr - a1}$: 나머지 두 고유값의 합`,
    chk: { A, ans: a2 }
  };
});
V("v-qf-class", "7.1-2", "2025 기말 8번", "7.1–2 노트 Definition 7.1, Theorem 7.1", () => {
  const { A, eig } = sym3();
  if (eig.every((x) => x === 0)) return null;
  const pos = eig.filter((x) => x > 0).length, neg = eig.filter((x) => x < 0).length, zero = 3 - pos - neg;
  const cls = pos === 3 ? "positive definite" : neg === 3 ? "negative definite" : pos && neg ? "indefinite" : pos ? "positive semidefinite" : "negative semidefinite";
  const all = ["positive definite", "negative definite", "indefinite", "positive semidefinite", "negative semidefinite"];
  const others = shuffleArr(all.filter((c) => c !== cls)).slice(0, 3);
  return {
    q: R`이차형식 $Q(\mathbf x)=${qf3(A)}$의 성질은? (계수행렬의 고유값은 정수)`,
    o: [cls, ...others],
    h: R`계수행렬 $${mat(A)}$ (교차항 계수의 절반이 비대각에)의 고유값 부호를 보자.`,
    e: R`[무엇을 묻나]
이차형식의 정부호 판정.
[쓰는 개념]
Theorem 7.1: 계수행렬 고유값의 부호로 판정한다 (7.1–2 노트 Definition 7.1). 비대각에는 교차항 계수의 절반.
[풀이]
1) 계수행렬 $${mat(A)}$
2) 고유값 $${eig.join(",\\ ")}$ (양수 ${pos}개, 음수 ${neg}개${zero ? `, 0이 ${zero}개` : ""})
3) 따라서 ${cls}
[오답이 왜 틀렸나]
판정 기준: 모두 양수 → positive definite, 모두 음수 → negative definite, 양·음이 섞임 → indefinite, 0이 있고 나머지가 한 부호 → semidefinite. 식의 계수 부호만 보고 고르면 틀리기 쉽다.`,
    chk: { A, eig }
  };
});

/* 9. 특이값 (2023 기말 7번, 2021 기말 5번): A=[[p,q,r],[q,p,-r]] */
V("v-svd", "7.3", "2023 기말 7번 · 2021 기말 5번", "7.3 노트 p.3 특이값 = 고유값의 제곱근", () => {
  const [dd, rr] = pick([[1, 2], [2, 4], [3, 6], [7, 6], [1, -2], [3, -6]]);
  const q = ri(-2, 5), p = q + dd * pick([1, -1]), r = rr;
  const s1 = Math.abs(p + q), s2 = Math.sqrt((p - q) ** 2 + 2 * r * r);
  if (s1 === 0 || s1 === s2) return null;
  const big = Math.max(s1, s2), small = Math.min(s1, s2);
  const n = p * p + q * q + r * r, m = 2 * p * q - r * r;
  const kind = pick(["sum", "diff", "max"]);
  const ask = { sum: "두 특이값의 합", diff: "가장 큰 특이값과 가장 작은 양의 특이값의 차", max: "가장 큰 특이값" }[kind];
  const ptc = { sum: "은", diff: "는", max: "은" }[kind];
  const val = { sum: big + small, diff: big - small, max: big }[kind];
  const sq = { sum: big * big + small * small, diff: big * big - small * small, max: big * big }[kind];
  const alt = kind === "max" ? small : kind === "sum" ? big * small : big + small;
  return {
    q: R`$A=${mat([[p, q, r], [q, p, -r]])}$의 ${ask}${ptc}?`,
    o: [String(val), String(sq), String(alt), sqt(n)],
    h: R`$AA^T$ ($2\times2$)가 계산이 쉽다. 특이값 = $AA^T$ 고유값의 제곱근.`,
    e: R`[무엇을 묻나]
$2\times3$ 행렬의 특이값.
[쓰는 개념]
특이값 = $A^TA$ 고유값의 제곱근 (7.3 노트). $AA^T$($2\times2$)의 0이 아닌 고유값은 $A^TA$와 같아서 더 쉽게 계산할 수 있다.
[풀이]
1) $AA^T=${mat([[n, m], [m, n]])}$
2) 고유값 $${n}\pm${Math.abs(m)}$ → $${n + Math.abs(m)},\ ${n - Math.abs(m)}$
3) 특이값(제곱근): $${big},\ ${small}$
4) ${ask}${ptc} $${val}$
[오답이 왜 틀렸나]
· $${sq}$: 제곱근을 빼먹은 값
· $${alt}$: ${kind === "max" ? "작은 특이값" : kind === "sum" ? "두 특이값의 곱" : "두 특이값의 합"}
· $${sqt(n)}$: $AA^T$의 대각성분 $${n}$에 제곱근을 씌운 값`,
    chk: { A: [[p, q, r], [q, p, -r]], ans: val, kind }
  };
});

/* 10. 방향도함수 (2025 기말 12번, 2022 기말 9번, Stewart 14.6) */
V("v-dirderiv", "9.5", "2025 기말 12번 · 2022 기말 9번", "9.5 노트 Definition 9.4, Theorem 9.2", () => {
  const [ux, uy, uz, un] = pick([[3, 4, 0, 5], [1, 2, 2, 3], [2, -1, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 0, 3, 5], [0, 3, 4, 5], [2, 6, 9, 11]]);
  const sg = [pick([1, -1]), pick([1, -1]), pick([1, -1])], v = [ux * sg[0], uy * sg[1], uz * sg[2]];
  const a = nz(-3, 3), b = nz(-3, 3), c = nz(-3, 3);
  const P = [nz(-2, 2), nz(-2, 2), ri(-2, 2)];
  /* f = a x^2 y + b y z^2 + c x z */
  const [x, y, z] = P;
  const g = [2 * a * x * y + c * z, a * x * x + b * z * z, 2 * b * y * z + c * x];
  const gv = dot(g, v), gg = dot(g, g);
  if (gv === 0) return null;
  const fstr = poly([[a, "x^2y"], [b, "yz^2"], [c, "xz"]]);
  return {
    q: R`$f(x,y,z)=${fstr}$의 점 $P${vt(P)}$에서 $\mathbf v=${vt(v)}$ 방향의 방향도함수는?`,
    o: [ft(F(gv, un)), String(gv), sqt(gg), ft(F(-gv, un))],
    h: R`$D_{\mathbf u}f=\nabla f(P)\cdot\mathbf u$. $\mathbf v$를 단위벡터로 바꾸는 것부터 ($\|\mathbf v\|=${un}$).`,
    e: R`[무엇을 묻나]
주어진 방향의 방향도함수.
[쓰는 개념]
$D_{\mathbf u}f=\nabla f(P)\cdot\mathbf u$, 이때 $\mathbf u$는 **단위**벡터 (9.5 노트 Definition 9.4, Theorem 9.2).
[풀이]
1) $\nabla f=(${poly([[2 * a, "xy"], [c, "z"]])},\ ${poly([[a, "x^2"], [b, "z^2"]])},\ ${poly([[2 * b, "yz"], [c, "x"]])})$ → $P$에서 $${vt(g)}$
2) $\|\mathbf v\|=${un}$ → $\mathbf u=\frac{1}{${un}}${vt(v)}$
3) $D_{\mathbf u}f=\nabla f(P)\cdot\mathbf u=\frac{${gv}}{${un}}${F(gv, un).d !== un ? "=" + ft(F(gv, un)) : ""}$
[오답이 왜 틀렸나]
· $${gv}$: 정규화를 안 한 값
· $${sqt(gg)}$: $\|\nabla f(P)\|$(방향도함수의 최댓값)
· $${ft(F(-gv, un))}$: 부호를 반대로 한 값`,
    chk: { a, b, c, P, v, ans: gv / un }
  };
});

/* 11. 등위곡면의 접평면 (2024 기말 10번, 노트 9.5 Example 9.6) */
V("v-tangent", "9.5", "2024 기말 10번", "9.5 노트 등위곡면의 접평면", () => {
  const A = ri(1, 3), B = ri(1, 3), C = ri(1, 3), h = ri(-2, 2), k = ri(-2, 2), l = ri(-2, 2);
  const P = [h + nz(-2, 2), k + nz(-2, 2), l + nz(-2, 2)];
  const d = [P[0] - h, P[1] - k, P[2] - l];
  const n0 = [2 * A * d[0], 2 * B * d[1], 2 * C * d[2]], gg = gcd(gcd(n0[0], n0[1]), n0[2]);
  const n = n0.map((x) => x / gg), rhs = dot(n, P);
  const K = A * d[0] ** 2 + B * d[1] ** 2 + C * d[2] ** 2;
  const plane = (nn, rr) => "$" + poly([[nn[0], "x"], [nn[1], "y"], [nn[2], "z"]]) + "=" + rr + "$";
  if (P.every((x) => x === 0)) return null;
  const dg = gcd(gcd(d[0], d[1]), d[2]), dn = d.map((x) => x / dg);
  const fourth = A === B && B === C ? plane(n, -rhs) : plane(dn, dot(dn, P));
  const sq = (c, v, s) => (s === 0 ? `${c === 1 ? "" : c}${v}^2` : `${c === 1 ? "" : c}(${v}${s > 0 ? "-" : "+"}${Math.abs(s)})^2`);
  const sh = (v, s) => (s === 0 ? v : `(${v}${s > 0 ? "-" : "+"}${Math.abs(s)})`);
  return {
    q: R`점 $${vt(P)}$에서 곡면 $${sq(A, "x", h)}+${sq(B, "y", k)}+${sq(C, "z", l)}=${K}$의 접평면은?`,
    o: [plane(n, rhs), plane(n, 0), plane(P, dot(P, P)), fourth],
    h: R`$F(x,y,z)=$ 좌변으로 두면 $\nabla F(P)$가 법선벡터. 접평면: $\nabla F(P)\cdot(\mathbf x-P)=0$.`,
    e: R`[무엇을 묻나]
등위곡면 위 한 점에서의 접평면.
[쓰는 개념]
$\nabla F(P)$가 접평면의 법선이고, 접평면은 $\nabla F(P)\cdot(\mathbf x-P)=0$ (9.5 노트 등위곡면의 접평면).
[풀이]
1) $\nabla F=(${2 * A}${sh("x", h)},\ ${2 * B}${sh("y", k)},\ ${2 * C}${sh("z", l)})$ → $P$에서 $${vt(n0)}\parallel${vt(n)}$
2) $${vt(n)}\cdot(\mathbf x-P)=0$
3) $${poly([[n[0], "x"], [n[1], "y"], [n[2], "z"]])}=${rhs}$ (우변은 $\mathbf n\cdot P$)
4) 검산: $P$를 대입하면 좌변이 $${rhs}$ ✓
[오답이 왜 틀렸나]
우변이 0인 보기는 점을 대입하지 않은 것, 위치벡터 $P$를 법선으로 쓴 보기는 중심과 계수를 무시한 것, 나머지는 미분할 때 계수 $${A},${B},${C}$를 빠뜨리거나 우변 부호를 반대로 쓴 경우다.`,
    chk: { coef: [A, B, C], ctr: [h, k, l], P, n, rhs }
  };
});

/* 12. 외적 전개 (2024 기말 9번, 2025 기말 10번, Stewart 12.4 #49) */
V("v-cross", "8.1-2", "2024 기말 9번 · 2025 기말 10번", "8.1–2 노트 외적의 성질 (반교환성·분배법칙)", () => {
  const p = nz(-3, 3), q = nz(-3, 3), r = nz(-3, 3), s = nz(-3, 3);
  const ans = p * s - q * r;
  if (ans === 0) return null;
  const lin = (x, y) => "(" + poly([[x, R`\mathbf a`], [y, R`\mathbf b`]]) + ")";
  return {
    q: R`$${lin(p, q)}\times${lin(r, s)}$는 $\mathbf a\times\mathbf b$의 몇 배인가?`,
    o: [String(ans), String(p * s + q * r), String(-ans), String(p * r + q * s)],
    h: R`분배법칙으로 전개. $\mathbf a\times\mathbf a=\mathbf b\times\mathbf b=\mathbf 0$, $\mathbf b\times\mathbf a=-\mathbf a\times\mathbf b$.`,
    e: R`[무엇을 묻나]
외적 식을 $\mathbf a\times\mathbf b$의 배수로 정리하기.
[쓰는 개념]
분배법칙, $\mathbf a\times\mathbf a=\mathbf 0$, 반교환 $\mathbf b\times\mathbf a=-\mathbf a\times\mathbf b$ (8.1–2 노트 Theorem 8.3).
[풀이]
1) 전개: $(${p})(${r})\,\mathbf a\times\mathbf a+(${p})(${s})\,\mathbf a\times\mathbf b+(${q})(${r})\,\mathbf b\times\mathbf a+(${q})(${s})\,\mathbf b\times\mathbf b$
2) 자기 자신과의 외적은 $\mathbf 0$, $\mathbf b\times\mathbf a=-\mathbf a\times\mathbf b$
3) $=(${p * s}-(${q * r}))\,\mathbf a\times\mathbf b=${ans}\,\mathbf a\times\mathbf b$
[오답이 왜 틀렸나]
· $${p * s + q * r}$: $\mathbf b\times\mathbf a=+\mathbf a\times\mathbf b$로 착각한 값
· $${-ans}$: 부호를 거꾸로 계산한 값
· $${p * r + q * s}$: 내적처럼 같은 벡터의 계수끼리 곱한 값`,
    chk: { p, q, r, s, ans }
  };
});

/* 13. 행렬식의 성질 (2023 중간 9번, 2025 중간 9번, Lay 3.2 #39–40) */
V("v-det", "3.1-2", "2023 중간 9번 · Lay 3.2 #40", "3.1–2 노트 행렬식의 성질 (det AB = det A det B)", () => {
  const n = pick([2, 3, 4]), dA = nz(-4, 4), dB = nz(-3, 3), k = pick([2, 3, -2, -1]);
  const kk = k < 0 ? `(${k})` : String(k);
  const items = [
    ["kA", R`\det(${k}A)`, F(k ** n * dA), [F(k * dA), F(k ** (n - 1) * dA)], R`${kk}^{${n}}\det A=${k ** n}\cdot(${dA})`],
    ["ATBA", R`\det(A^TBA)`, F(dA * dA * dB), [F(dB), F(dA * dB)], R`\det A^T\det B\det A=(${dA})(${dB})(${dA})`],
    ["BinvAB", R`\det(B^{-1}AB)`, F(dA), [F(dA * dB * dB), F(1, dA)], R`\frac{1}{\det B}\det A\det B=\det A`],
    ["AinvB2", R`\det(A^{-1}B^2)`, F(dB * dB, dA), [F(dB * dB * dA), F(2 * dB, dA)], R`\frac{(\det B)^2}{\det A}=\frac{${dB * dB}}{${dA}}`],
    ["kAinv", R`\det(${k}A^{-1})`, F(k ** n, dA), [F(k, dA), F(k ** n * dA)], R`${kk}^{${n}}\cdot\frac{1}{\det A}=\frac{${k ** n}}{${dA}}`]
  ];
  const [key, expr, ans, wr, how] = pick(items);
  const extra = F(-ans.n, ans.d);
  return {
    q: R`$${n}\times${n}$ 행렬 $A,B$에 대해 $\det A=${dA}$, $\det B=${dB}$일 때 $${expr}$의 값은?`,
    o: [ft(ans), ft(wr[0]), ft(wr[1]), ft(extra)],
    h: R`$\det(cA)=c^n\det A$, $\det(AB)=\det A\det B$, $\det A^T=\det A$, $\det A^{-1}=1/\det A$.`,
    e: R`[무엇을 묻나]
행렬식의 성질로 값 계산하기.
[쓰는 개념]
$\det(cA)=c^n\det A$, $\det(AB)=\det A\det B$, $\det A^T=\det A$, $\det A^{-1}=1/\det A$ (3.1–2 노트).
[풀이]
1) $${expr}=${how}$
2) $=${ft(ans)}$
[오답이 왜 틀렸나]
상수배는 행마다 한 번씩 곱해지므로 $n=${n}$제곱이 된다($k$배나 $k^{n-1}$배가 아님). 역행렬은 역수, 전치는 그대로다. 곱의 행렬식은 수끼리의 곱이라 순서와 상관없다(행렬 곱 자체는 교환이 안 되지만 행렬식은 수라서 교환된다).
· $${ft(extra)}$: 부호만 바꾼 값(근거 없음)`,
    chk: { n, dA, dB, k, key, ans: fv(ans) }
  };
});

/* 14. 마르코프 장기 상태 (노트 6.2–3 Application 2) */
V("v-markov", "6.2-3", "노트 6.2–3 Markov Process", "6.2–3 노트 Application 2: Markov Process", () => {
  const a = F(ri(1, 8), 10), b = F(ri(1, 8), 10);
  const s = fadd(a, b), x1 = fdiv(b, s), x2 = fdiv(a, s);
  const one = F(1);
  const Tm = [[fsub(one, a), b], [a, fsub(one, b)]];
  return {
    q: R`두 상태의 전이행렬이 $T=${mat(Tm)}$ (열의 합 1)일 때, 장기적으로 첫 번째 상태에 있을 확률은?`,
    o: [ft(x1), ft(x2), ft(fsub(one, a)), ft(F(1, 2))],
    h: R`$T\mathbf x=\mathbf x$ (고유값 1의 고유벡터)를 풀고 성분 합이 1이 되게.`,
    e: R`[무엇을 묻나]
마르코프 체인의 장기 확률.
[쓰는 개념]
장기 상태 = 고유값 1의 고유벡터를 성분 합이 1이 되게 정규화한 것 (6.2–3 노트 Application 2).
[풀이]
1) $(T-I)\mathbf x=\mathbf 0$의 첫 식: $-${ft(a)}x_1+${ft(b)}x_2=0$ → $\mathbf x\propto(${ft(b)},\ ${ft(a)})$
2) 합이 1이 되게 나누면 $(${ft(x1)},\ ${ft(x2)})$ → 첫 상태 $${ft(x1)}$
3) 다른 고유값은 $\mathrm{tr}T-1=1-${ft(s)}=${ft(fsub(one, s))}$라 그 성분은 $k\to\infty$에서 사라진다
[오답이 왜 틀렸나]
· $${ft(x2)}$: 두 번째 상태의 확률
· $${ft(fsub(one, a))}$: 한 단계 동안 머무를 확률
· $\frac12$: 근거 없는 균등 분배`,
    chk: { T: Tm.map((r) => r.map(fv)), ans: fv(x1) }
  };
});

/* 15. 점화식의 극한 (2023 기말 5번) */
V("v-recur", "6.2-3", "2023 기말 5번", "6.2–3 노트 대각화 응용", () => {
  const p = pick([F(1, 2), F(1, 3), F(2, 3), F(1, 4), F(3, 4)]), q = fsub(F(1), p);
  const g0 = ri(-2, 3), g1 = ri(-2, 4);
  if (g0 === g1) return null;
  const C = fadd(F(g1), fmul(q, F(g0))), L = fdiv(C, fadd(F(1), q));
  return {
    q: R`$G_{k+2}=${ft(p)}G_{k+1}+${ft(q)}G_k$, $G_0=${g0}$, $G_1=${g1}$일 때 $\lim_{k\to\infty}G_k$는?`,
    o: [ft(L), ft(F(g0 + g1, 2)), ft(C), ft(fdiv(F(g1), fadd(F(1), q)))],
    h: R`$A=\begin{bmatrix}${ft(p)}&${ft(q)}\\1&0\end{bmatrix}$의 고유값은 $1$과 $${ft(fsub(p, F(1)))}$. $G_{k+1}+${ft(q)}G_k$가 일정하게 유지된다.`,
    e: R`[무엇을 묻나]
2계 점화식의 극한.
[쓰는 개념]
$\mathbf u_k=(G_{k+1},G_k)$로 두면 $\mathbf u_{k+1}=A\mathbf u_k$, $A=\begin{bmatrix}${ft(p)}&${ft(q)}\\1&0\end{bmatrix}$. 고유값은 $1$과 $${ft(fsub(p, F(1)))}$이고, 절댓값이 1보다 작은 성분은 사라진다 (6.2–3 노트 대각화 응용).
[풀이]
1) 계수의 합이 1이라 $G_{k+2}+${ft(q)}G_{k+1}=G_{k+1}+${ft(q)}G_k$
2) 그래서 이 값은 항상 $G_1+${ft(q)}G_0=${ft(C)}$
3) 극한 $L$: $L+${ft(q)}L=${ft(C)}$ → $L=${ft(L)}$
[오답이 왜 틀렸나]
· $${ft(F(g0 + g1, 2))}$: 단순 평균
· $${ft(C)}$: 보존되는 값 자체(극한이 아님)
· 나머지 보기: $G_0$ 항을 빼먹은 값`,
    chk: { p: fv(p), g0, g1, ans: fv(L) }
  };
});

/* 16. 삼각행렬과 대수적 중복도 (2025 기말 7-1) */
V("v-tri", "6.1", "2025 기말 7-1", "6.1 노트 p.4 삼각행렬의 고유값", () => {
  const a = ri(-3, 6), c = ri(-3, 6);
  if (a === c) return null;
  const dg = shuffleArr([a, a, c]);
  const M = [[dg[0], nz(-3, 3), ri(-3, 3), ri(-3, 3)], [0, dg[1], ri(-3, 3), ri(-3, 3)], [0, 0, dg[2], ri(-3, 3)], [0, 0, 0, "b"]];
  const tr = 3 * a + c;
  const mt = R`\begin{bmatrix}` + M.map((r) => r.map((x) => (typeof x === "string" ? x : ft(x))).join("&")).join(R`\\`) + R`\end{bmatrix}`;
  return {
    q: R`$A=${mt}$의 고유값 중 대수적 중복도가 3인 것이 존재할 때 $\mathrm{trace}(A)$는?`,
    o: [String(tr), String(2 * a + 2 * c), String(2 * a + c), String(a + 3 * c)],
    h: R`상삼각행렬의 고유값 = 대각성분 $${dg.join(",")},b$.`,
    e: R`[무엇을 묻나]
고유값의 중복도 조건을 만족할 때의 대각합.
[쓰는 개념]
상삼각행렬의 고유값 = 대각성분 (6.1 노트 p.4). 대수적 중복도 = 대각에 몇 번 나오는지, $\mathrm{tr}A$ = 대각성분의 합.
[풀이]
1) 대각성분 $${dg.join(",")},b$ 가운데 이미 두 번 나오는 값: $${a}$
2) 중복도 3이 되려면 $b=${a}$ ($b=${c}$이면 $${c}$의 중복도는 2뿐)
3) $\mathrm{tr}A=${[...dg, a].map((x, i) => (i && x < 0 ? "(" + x + ")" : x)).join("+")}=${tr}$
[오답이 왜 틀렸나]
· $${2 * a + 2 * c}$: $b=${c}$로 둔 경우
· $${2 * a + c}$: $b$를 빼먹은 것
· $${a + 3 * c}$: 중복되는 값을 반대로 고른 것`,
    chk: { a, c, ans: tr }
  };
});

/* 17. 점과 평면 사이의 거리 (2021 중간 1번) */
V("v-plane-dist", "1.3", "2021 중간 1번", "1.3 노트 Example 1.8 (점과 평면 사이의 거리)", () => {
  const [nv, nn] = pick([[[1, 2, 2], 3], [[2, 3, 6], 7], [[1, 4, 8], 9], [[2, 6, 9], 11], [[4, 4, 7], 9], [[5, 2, 4, 2], 7], [[1, 2, 2, 4], 5], [[2, 4, 5, 2], 7]]);
  const n = nv.map((x) => x * pick([1, -1])), dim = n.length;
  const Pt = n.map(() => ri(-3, 3)), dist = ri(1, 4), sgn = pick([1, -1]);
  const d = dot(n, Pt) - sgn * dist * nn;
  const vars = dim === 3 ? ["x", "y", "z"] : ["w", "x", "y", "z"];
  const eq = poly(n.map((c, i) => [c, vars[i]])) + "=" + d;
  return {
    q: R`점 $${vt(Pt)}$와 평면 $${eq}$ ($\mathbb R^${dim}$) 사이의 거리는?`,
    o: [String(dist), ft(F(Math.abs(dot(n, Pt) + d), nn)), String(dist * nn), ft(F(dist, nn))],
    h: R`$D=\dfrac{|\mathbf n\cdot\mathbf p-d|}{\|\mathbf n\|}$. 차원이 달라도 공식은 같다.`,
    e: R`[무엇을 묻나]
점과 평면(초평면) 사이의 거리.
[쓰는 개념]
$D=\dfrac{|\mathbf n\cdot\mathbf p-d|}{\|\mathbf n\|}$, 차원과 상관없이 같은 공식 (1.3 노트 Example 1.8).
[풀이]
1) $\mathbf n\cdot\mathbf p=${dot(n, Pt)}$, $\|\mathbf n\|=\sqrt{${dot(n, n)}}=${nn}$
2) $D=\frac{|${dot(n, Pt)}-(${d})|}{${nn}}=\frac{${dist * nn}}{${nn}}=${dist}$
[오답이 왜 틀렸나]
· $${dist * nn}$: 분모 $\|\mathbf n\|$을 빠뜨린 값
· $${ft(F(Math.abs(dot(n, Pt) + d), nn))}$: $-d$를 $+d$로 쓴 부호 실수
· $${ft(F(dist, nn))}$: $\|\mathbf n\|$로 한 번 더 나눈 값`,
    chk: { n, Pt, d, ans: dist }
  };
});

/* 18. LU로 연립방정식 풀기 (2022 중간 8번, 2024 중간 8번) */
V("v-lu", "2.7-8", "2022 중간 8번", "2.7–8 노트 LU 분해", () => {
  const L = [[1, 0, 0], [nz(-3, 3), 1, 0], [ri(-3, 3), nz(-3, 3), 1]];
  const U = [[pick([1, -1, 2]), nz(-3, 3), ri(-3, 3)], [0, pick([1, -1, 2, -2]), nz(-3, 3)], [0, 0, pick([1, -1, 2])]];
  const x = [nz(-3, 3), nz(-3, 3), nz(-3, 3)], y = mv(U, x), b = mv(L, y);
  if (b.some((v) => Math.abs(v) > 40)) return null;
  return {
    q: R`$A=LU$, $L=${mat(L)}$, $U=${mat(U)}$, $\mathbf b=${col(b)}$일 때 $A\mathbf x=\mathbf b$의 해는?`,
    o: [vt(x), vt(y), vt(x.map((v, i) => (i === 0 ? -v : v))), vt(b)],
    h: R`$L\mathbf y=\mathbf b$ (전진대입) → $U\mathbf x=\mathbf y$ (후진대입).`,
    e: R`[무엇을 묻나]
LU 분해로 연립방정식 풀기.
[쓰는 개념]
$A\mathbf x=LU\mathbf x=\mathbf b$를 두 단계로 푼다: $L\mathbf y=\mathbf b$ (전진대입) → $U\mathbf x=\mathbf y$ (후진대입) (2.7–8 노트 LU 분해).
[풀이]
1) $L\mathbf y=\mathbf b$를 위 행부터: $\mathbf y=${vt(y)}$
2) $U\mathbf x=\mathbf y$를 아래 행부터: $\mathbf x=${vt(x)}$
3) 검산: $A\mathbf x=L(U\mathbf x)=L\mathbf y=\mathbf b$ ✓
[오답이 왜 틀렸나]
· $${vt(y)}$: 중간 단계 $\mathbf y$에서 멈춘 값
· $${vt(b)}$: $\mathbf b$를 그대로 쓴 것
· 첫 성분 부호만 다른 보기: 마지막 후진대입에서 부호를 틀린 것`,
    chk: { L, U, b, ans: x }
  };
});

/* 19. 나선의 곡률·길이 (노트 9.1–4 Example 9.7, 9.10) */
V("v-helix", "9.1-4", "노트 9.1–4 Example 9.10 · 2025 기말 11번", "9.1–4 노트 Theorem 9.3, Example 9.10", () => {
  const [a, c, s] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [1, 1, 0], [2, 2, 0], [1, 2, 0], [2, 1, 0], [1, 3, 0], [3, 1, 0], [2, 3, 0], [3, 2, 0]]);
  const ask = pick(["curv", "len"]), co = (x) => (x === 1 ? "" : x);
  if (ask === "curv") {
    const k = F(a, a * a + c * c);
    return {
      q: R`나선 $\mathbf r(t)=(${co(a)}\cos t,\ ${co(a)}\sin t,\ ${co(c)}t)$의 곡률은?`,
      o: [ft(k), ft(F(1, a)), ft(F(c, a * a + c * c)), s ? ft(F(1, s)) : sqt(a * a + c * c, F(1, a * a + c * c))],
      h: R`$\kappa=\dfrac{\|\mathbf r'\times\mathbf r''\|}{\|\mathbf r'\|^3}$ (9.1–4 노트 Theorem 9.3). $\|\mathbf r'\|$은 상수다.`,
      e: R`[무엇을 묻나]
나선의 곡률.
[쓰는 개념]
$\kappa=\dfrac{\|\mathbf r'\times\mathbf r''\|}{\|\mathbf r'\|^3}$ (9.1–4 노트 Theorem 9.3, Example 9.10).
[풀이]
1) $\mathbf r'=(-${co(a)}\sin t,\ ${co(a)}\cos t,\ ${c})$, $\mathbf r''=(-${co(a)}\cos t,\ -${co(a)}\sin t,\ 0)$
2) $\mathbf r'\times\mathbf r''=(${co(a * c)}\sin t,\ -${co(a * c)}\cos t,\ ${a * a})$ → 크기 $\sqrt{${a * a * c * c}+${a ** 4}}=${sqt(a * a * (a * a + c * c))}$, $\|\mathbf r'\|=${sqt(a * a + c * c)}$
3) $\kappa=\dfrac{${sqt(a * a * (a * a + c * c))}}{(${sqt(a * a + c * c)})^3}=\dfrac{${a}}{${a * a + c * c}}${k.d !== a * a + c * c ? "=" + ft(k) : ""}$ ($t$와 무관한 상수)
[오답이 왜 틀렸나]
· $${ft(F(1, a))}$: 반지름 $${a}$인 원의 곡률($z$ 방향 성분 $${co(c)}t$를 빼먹은 값)
· $${ft(F(c, a * a + c * c))}$: 분자에 $a$ 대신 $c$를 쓴 값
· 나머지 보기: 분모의 지수를 틀린 값`,
      chk: { a, c, kind: "curv", ans: fv(k) }
    };
  }
  const L = sqt(a * a + c * c, F(2)), wrong = String(2 * a);
  return {
    q: R`나선 $\mathbf r(t)=(${co(a)}\cos t,\ ${co(a)}\sin t,\ ${co(c)}t)$의 $0\le t\le2\pi$ 구간 길이는?`,
    o: [L + R`\pi`, wrong + R`\pi`, sqt(a * a + c * c) + R`\pi`, String(2 * (a + c)) + R`\pi`],
    h: R`$L=\int_0^{2\pi}\|\mathbf r'(t)\|\,dt$, $\|\mathbf r'(t)\|^2=${a * a}\sin^2t+${a * a}\cos^2t+${c * c}$.`,
    e: R`[무엇을 묻나]
나선 한 바퀴($0\le t\le2\pi$)의 길이.
[쓰는 개념]
$L=\int_a^b\|\mathbf r'(t)\|\,dt$ (9.1–4 노트 Example 9.7).
[풀이]
1) $\|\mathbf r'(t)\|^2=${a * a}\sin^2t+${a * a}\cos^2t+${c * c}=${a * a + c * c}$ (상수)
2) $L=\int_0^{2\pi}\sqrt{${a * a + c * c}}\,dt=2\pi\sqrt{${a * a + c * c}}=${L}\pi$
[오답이 왜 틀렸나]
· $${wrong}\pi$: 높이 성분을 빼먹은 원 둘레
· $${sqt(a * a + c * c)}\pi$: 반 바퀴만 잰 값
· $${2 * (a + c)}\pi$: 제곱근을 성분별로 나눠 계산한 실수`,
    chk: { a, c, kind: "len", ans: 2 * Math.PI * Math.sqrt(a * a + c * c) }
  };
});

/* 20. rank–nullity (2025 기말 2·3번, Lay, 노트 4.3–4 Example 4.5) */
V("v-rank", "4.3-4", "probsol 4.3–4 Rank Theorem", "4.3–4 노트 Theorem 4.7 (The Rank Theorem)", () => {
  const m = ri(3, 8), n = ri(3, 9), r = ri(1, Math.min(m, n));
  const ask = pick(["nul", "lnul", "rank"]);
  const q = { nul: R`$${m}\times${n}$ 행렬 $A$의 rank가 $${r}$일 때 $\dim\mathrm{Nul}A$는?`, lnul: R`$${m}\times${n}$ 행렬 $A$의 rank가 $${r}$일 때 $\dim\mathrm{Nul}A^T$는?`, rank: R`$${m}\times${n}$ 행렬 $A$의 영공간이 $${n - r}$차원일 때 $\mathrm{rank}A$는?` }[ask];
  const ans = { nul: n - r, lnul: m - r, rank: r }[ask];
  const wr = { nul: [m - r, r, n], lnul: [n - r, r, m], rank: [m - (n - r), n, n - r + 1] }[ask];
  const opts = [ans, ...wr].map(String);
  if (new Set(opts).size < 4 || wr.some((x) => x < 0)) return null;
  return {
    q, o: opts,
    h: R`$\mathrm{rank}A+\dim\mathrm{Nul}A=n$ (열 수), $\mathrm{rank}A^T+\dim\mathrm{Nul}A^T=m$ (행 수).`,
    e: R`[무엇을 묻나]
rank와 영공간 차원의 관계.
[쓰는 개념]
Rank Theorem: $\mathrm{rank}A+\dim\mathrm{Nul}A=n$ (열 수), $\mathrm{rank}A+\dim\mathrm{Nul}A^T=m$ (행 수) (4.3–4 노트 Theorem 4.7).
[풀이]
1) $${m}\times${n}$ 행렬 → $m=${m}$ (행), $n=${n}$ (열)
2) ${ask === "rank" ? R`$\mathrm{rank}A=n-\dim\mathrm{Nul}A=${n}-${n - r}=${r}$` : ask === "nul" ? R`$\dim\mathrm{Nul}A=n-\mathrm{rank}A=${n}-${r}=${n - r}$` : R`$\dim\mathrm{Nul}A^T=m-\mathrm{rank}A=${m}-${r}=${m - r}$`}
[오답이 왜 틀렸나]
행 수와 열 수를 바꿔 쓰는 실수가 가장 흔하다. $\mathrm{Nul}A$는 $\mathbb R^n$(열 수)의, $\mathrm{Nul}A^T$는 $\mathbb R^m$(행 수)의 부분공간이다.`,
    chk: { m, n, r, ask, ans }
  };
});

/* 기출 유형 연결: 이 기출을 틀리면 해당 변형이 유사문제로 먼저 나온다 (similar.js) */
const REL = {
  "v-proj-dist": ["2024 기말 1", "2022 기말 2"], "v-lsq": ["2024 기말 2"], "v-line": ["2025 기말 6"],
  "v-qr": ["2024 기말 3", "2025 기말 5"], "v-qr-ls": ["2022 기말 4", "2023 기말 4"], "v-cob": ["2025 기말 4"],
  "v-qf-max": ["2024 기말 6"], "v-qf-second": ["2022 기말 6", "2023 기말 6"], "v-qf-class": ["2025 기말 8"],
  "v-svd": ["2023 기말 7", "2021 기말 5"], "v-dirderiv": ["2025 기말 12", "2022 기말 9"], "v-tangent": ["2024 기말 10"],
  "v-cross": ["2024 기말 9", "2025 기말 10"], "v-det": ["2023 중간 9", "2025 중간 9"], "v-recur": ["2023 기말 5"],
  "v-tri": ["2025 기말 7-1", "2025 기말 7-2"], "v-plane-dist": ["2021 중간 1"], "v-lu": ["2022 중간 8", "2024 중간 8"],
  "v-helix": ["2025 기말 11"], "v-rank": ["2025 기말 2", "2025 기말 3"]
};
window.BANK.forEach((q) => { if (REL[q.id]) q.rel = REL[q.id]; });
})();
