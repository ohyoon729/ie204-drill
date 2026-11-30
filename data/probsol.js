/* probsol (교재 연습문제 묶음) — Lay 5.3·6.5·7.3·7.4, Stewart 13.3·14.6 페이지에서 고른 문제. 답은 직접 풀고 sympy로 검산 */
(function () {
const K = "probsol";
const ox = (id, ch, src, a, q, h, e, r) => OX({ id, ch, kind: K, src, q, a, h, e, r });

/* ---------- 6.2–3 (Lay 5.3) ---------- */
Q({ id: "ps62-01", ch: "6.2-3", kind: K, cat: "풀이", src: "probsol 6.2–3 (Lay 5.3 #7–10)",
  q: R`다음 중 대각화가 **불가능한** 행렬은?`,
  o: [R`$\begin{bmatrix}3&-1\\1&5\end{bmatrix}$`, R`$\begin{bmatrix}1&0\\6&-1\end{bmatrix}$`, R`$\begin{bmatrix}2&3\\4&1\end{bmatrix}$`, R`$\begin{bmatrix}2&0\\0&2\end{bmatrix}$`], a: 0,
  h: R`각 행렬의 특성방정식을 보고, 중근이면 고유공간 차원 확인.`,
  e: R`$\begin{bmatrix}3&-1\\1&5\end{bmatrix}$: $\lambda^2-8\lambda+16=(\lambda-4)^2$, $A-4I=\begin{bmatrix}-1&-1\\1&1\end{bmatrix}$ rank 1 → 고유벡터 1개 → 불가능.
$\begin{bmatrix}1&0\\6&-1\end{bmatrix}$ (고유값 $1,-1$), $\begin{bmatrix}2&3\\4&1\end{bmatrix}$ (고유값 $5,-2$)는 서로 다른 고유값 → 가능. $2I$는 이미 대각.`,
  r: "6.2–3 노트 p.2 Theorem 6.1, 6.3" });
const T53 = [
  ["21a", true, R`$A=PDP^{-1}$ ($D$ 대각, $P$ 가역)이면 $A$는 대각화 가능하다.`, R`대각화의 정의 그대로.`],
  ["21b", true, R`$\mathbb R^n$이 $A$의 고유벡터로 이루어진 기저를 가지면 $A$는 대각화 가능하다.`, R`$n$개의 독립인 고유벡터 → Theorem 6.1.`],
  ["21c", false, R`$A$가 대각화 가능 ⇔ $A$가 (중복도 포함) $n$개의 고유값을 갖는다.`, R`$\begin{bmatrix}1&1\\0&1\end{bmatrix}$은 중복도 포함 고유값 2개지만 대각화 불가. 기준은 고유값 개수가 아니라 독립인 고유벡터 개수.`],
  ["21d", false, R`$A$가 대각화 가능하면 $A$는 가역이다.`, R`$\mathrm{diag}(0,1)$은 대각행렬(대각화 가능)이지만 비가역.`],
  ["22a", false, R`$A$가 $n$개의 고유벡터를 가지면 대각화 가능하다.`, R`'선형독립인' $n$개여야 한다. 같은 방향 벡터 $n$개는 의미가 없다.`],
  ["22b", false, R`$A$가 대각화 가능하면 $A$는 서로 다른 고유값을 $n$개 갖는다.`, R`$I$는 대각화 가능하지만 고유값은 1 하나. 서로 다른 고유값 $n$개는 충분조건일 뿐.`],
  ["22c", true, R`$AP=PD$ ($D$ 대각)이면 $P$의 0이 아닌 열은 $A$의 고유벡터이다.`, R`$AP$의 $j$열 $=A\mathbf p_j$, $PD$의 $j$열 $=d_j\mathbf p_j$.`],
  ["22d", false, R`$A$가 가역이면 대각화 가능하다.`, R`$\begin{bmatrix}1&1\\0&1\end{bmatrix}$은 가역이지만 대각화 불가 (2022 기말 14번).`],
  ["23", true, R`$5\times5$ 행렬이 고유값 2개를 갖고 고유공간 차원이 각각 3과 2이면 대각화 가능하다.`, R`$3+2=5=n$.`],
  ["24", false, R`$3\times3$ 행렬이 고유값 2개를 갖고 각 고유공간이 1차원이면 대각화 가능하다.`, R`$1+1=2<3$ → 독립인 고유벡터가 부족.`],
  ["27", true, R`$A$가 대각화 가능하고 가역이면 $A^{-1}$도 대각화 가능하다.`, R`$A^{-1}=PD^{-1}P^{-1}$ (고유값 0이 없어 $D^{-1}$ 존재).`]
];
T53.forEach(([n, a, q, e], i) => ox("ps62-t" + (i + 1), "6.2-3", "probsol 6.2–3 (Lay 5.3 #" + n + ")", a, q, R`대각화 가능 ⇔ 독립인 고유벡터 $n$개 ⇔ 고유공간 차원의 합 $=n$.`, e, "6.2–3 노트 p.2 Theorem 6.1–6.3"));

/* ---------- 6.1 (Lay 5.2) ---------- */
const T52 = [
  ["21a", false, R`$A$의 행렬식은 $A$의 대각성분의 곱이다.`, R`삼각행렬일 때만 성립한다. 예: $\det\begin{bmatrix}0&1\\1&0\end{bmatrix}=-1$인데 대각성분의 곱은 0.`],
  ["21b", false, R`기본행연산은 행렬식을 바꾸지 않는다.`, R`행 교체만 그대로이고, 행 교환은 부호를 바꾸고 상수배는 행렬식도 상수배한다.`],
  ["21c", true, R`$(\det A)(\det B)=\det AB$이다.`, R`행렬식의 곱셈 성질.`],
  ["21d", false, R`특성다항식이 $\lambda+5$를 인수로 가지면 5는 $A$의 고유값이다.`, R`$\lambda+5=0$ → 고유값은 $-5$.`],
  ["22a", false, R`$A$가 $3\times3$이고 열이 $\mathbf a_1,\mathbf a_2,\mathbf a_3$이면 $\det A$는 이 세 벡터가 만드는 평행육면체의 부피와 같다.`, R`부피는 $|\det A|$ (절댓값). $\det A$는 음수일 수 있다.`],
  ["22b", false, R`$\det A^T=(-1)\det A$이다.`, R`$\det A^T=\det A$.`],
  ["22c", true, R`특성방정식의 근 $r$의 중복도를 고유값 $r$의 대수적 중복도라 한다.`, R`정의 그대로 (6.1 노트 p.6).`],
  ["22d", false, R`행 교체 연산은 고유값을 바꾸지 않는다.`, R`행렬식은 보존되지만 $\det(A-\lambda I)$는 보존되지 않는다 (2023 기말 15번).`]
];
T52.forEach(([n, a, q, e], i) => ox("ps61-t" + (i + 1), n[0] === "2" && +n.slice(0, 2) === 21 && i < 3 ? "3.1-2" : "6.1", "probsol 6.1 (Lay 5.2 #" + n + ")", a, q, R`행렬식의 성질과 특성방정식의 정의를 구분하자.`, e, "6.1 노트 p.2 특성방정식, 3.1–2 노트"));

/* ---------- 5.2–4 (Lay 6.5) ---------- */
const T65 = [
  ["17b", true, R`최소제곱해는 $A\hat{\mathbf x}=\hat{\mathbf b}$ ($\hat{\mathbf b}$: $\mathrm{Col}A$로의 정사영)를 만족하는 $\hat{\mathbf x}$이다.`, R`정의 그대로.`],
  ["17c", false, R`최소제곱해는 모든 $\mathbf x$에 대해 $\|\mathbf b-A\mathbf x\|\le\|\mathbf b-A\hat{\mathbf x}\|$인 $\hat{\mathbf x}$이다.`, R`부등호가 반대. $\hat{\mathbf x}$의 오차가 가장 작아야 한다.`],
  ["17d", true, R`$A^TA\mathbf x=A^T\mathbf b$의 모든 해는 최소제곱해이다.`, R`정규방정식의 해집합 = 최소제곱해 집합.`],
  ["17e", true, R`$A$의 열이 선형독립이면 $A\mathbf x=\mathbf b$의 최소제곱해는 정확히 하나다.`, R`$A^TA$가 가역.`],
  ["18a", true, R`$\mathbf b$가 $\mathrm{Col}A$에 있으면 $A\mathbf x=\mathbf b$의 모든 해는 최소제곱해이다.`, R`오차 0이 최소.`],
  ["18b", false, R`$A\mathbf x=\mathbf b$의 최소제곱해는 $\mathrm{Col}A$에서 $\mathbf b$에 가장 가까운 점이다.`, R`가장 가까운 점은 $\hat{\mathbf b}=A\hat{\mathbf x}$ ($\mathbb R^m$의 벡터)이고, 최소제곱해는 그 점을 만드는 계수 $\hat{\mathbf x}$ ($\mathbb R^n$의 벡터)다.`],
  ["18c", true, R`최소제곱해는 $A$의 열에 곱했을 때 $\mathbf b$의 $\mathrm{Col}A$로의 정사영을 만드는 가중치 목록이다.`, R`$A\hat{\mathbf x}=\hat x_1\mathbf a_1+\dots=\hat{\mathbf b}$.`],
  ["18d", false, R`$\hat{\mathbf x}$가 최소제곱해이면 $\hat{\mathbf x}=(A^TA)^{-1}A^T\mathbf b$이다.`, R`$A^TA$가 가역일 때만 이 공식이 의미가 있다.`],
  ["18e", false, R`정규방정식은 최소제곱해를 계산하는 항상 믿을 만한 방법이다.`, R`$A^TA$를 만들면 작은 오차가 크게 증폭될 수 있어 수치적으로 불안정할 수 있다. 그래서 QR을 쓴다.`],
  ["18f", false, R`$A=QR$이면 최소제곱해를 구하는 가장 좋은 방법은 $\hat{\mathbf x}=R^{-1}Q^T\mathbf b$를 계산하는 것이다.`, R`$R^{-1}$을 구하지 말고 $R\mathbf x=Q^T\mathbf b$를 후진대입으로 푸는 게 빠르다.`]
];
T65.forEach(([n, a, q, e], i) => ox("ps52-t" + (i + 1), "5.2-4", "probsol 5.2–4 (Lay 6.5 #" + n + ")", a, q, R`$\hat{\mathbf x}$는 계수($\mathbb R^n$), $\hat{\mathbf b}=A\hat{\mathbf x}$는 사영된 점($\mathbb R^m$).`, e, "5.2–4 노트 p.1–3, 5.5–6 노트 p.8"));
Q({ id: "ps52-01", ch: "5.2-4", kind: K, cat: "개념", src: "probsol 5.2–4 (Lay 6.5 #21–22)",
  q: R`$m\times n$ 행렬 $A$의 열이 선형독립일 때 옳지 **않은** 것은?`,
  o: [R`$m<n$일 수 있다.`, R`$A^TA$는 가역이다.`, R`$\mathrm{rank}A=n$이다.`, R`$\mathrm{rank}(A^TA)=\mathrm{rank}A$이다.`], a: 0,
  h: R`$\mathbb R^m$ 안에 독립인 벡터가 $n$개 있으려면?`,
  e: R`독립인 $n$개 벡터가 $\mathbb R^m$에 있으려면 $n\le m$이어야 한다 (#21b). $\mathrm{Nul}A=\mathrm{Nul}A^TA=\{\mathbf 0\}$ → $A^TA$ 가역, $\mathrm{rank}A=n$, 그리고 일반적으로 $\mathrm{rank}A^TA=\mathrm{rank}A$ (#22).`,
  r: "5.2–4 노트 p.3 Theorem 5.2–5.3" });
Q({ id: "ps52-02", ch: "5.2-4", kind: K, src: "probsol 5.2–4 (Lay 6.5 #23–24)",
  q: R`$A$의 열이 **정규직교**일 때 $A\mathbf x=\mathbf b$의 최소제곱해는?`,
  o: [R`$A^T\mathbf b$`, R`$A\mathbf b$`, R`$(AA^T)^{-1}\mathbf b$`, R`$A^{-1}\mathbf b$`], a: 0,
  h: R`$A^TA=I$.`,
  e: R`정규방정식 $A^TA\hat{\mathbf x}=A^T\mathbf b$에서 $A^TA=I$ → $\hat{\mathbf x}=A^T\mathbf b$. 일반적으로 사영은 $\hat{\mathbf b}=A(A^TA)^{-1}A^T\mathbf b$ (#23). 직사각이면 $A^{-1}$은 정의되지 않는다.`,
  r: "5.5–6 노트 p.2 Theorem 5.3" });

/* ---------- 7.1–2 (Lay 7.3) ---------- */
Q({ id: "ps71-01", ch: "7.1-2", kind: K, src: "probsol 7.1–2 (Lay 7.3 #5)",
  q: R`$Q(\mathbf x)=x_1^2+x_2^2-10x_1x_2$의 $\mathbf x^T\mathbf x=1$에서의 최댓값은?`,
  o: [R`$6$`, R`$11$`, R`$1$`, R`$-4$`], a: 0,
  h: R`$A=\begin{bmatrix}1&-5\\-5&1\end{bmatrix}$의 고유값 $1\pm5$.`,
  e: R`고유값 $6,\ -4$ → 최댓값 6 ($\frac1{\sqrt2}(1,-1)$에서), 최솟값 $-4$. 교차항 $-10$을 반으로 나누지 않으면 $1\pm10$이 나와 틀린다.`,
  r: "7.1–2 노트 p.12 Theorem 7.3" });
Q({ id: "ps71-02", ch: "7.1-2", kind: K, src: "probsol 7.1–2 (Lay 7.3 #6)",
  q: R`$Q(\mathbf x)=3x_1^2+9x_2^2+8x_1x_2$의 $\mathbf x^T\mathbf x=1$에서의 최댓값은?`,
  o: [R`$11$`, R`$9$`, R`$13$`, R`$6$`], a: 0,
  h: R`$A=\begin{bmatrix}3&4\\4&9\end{bmatrix}$: trace 12, det 11.`,
  e: R`$\lambda^2-12\lambda+11=0$ → $\lambda=11,1$. 최댓값 11. 대각성분 최대(9)는 답이 아니다.`,
  r: "7.1–2 노트 p.12 Theorem 7.3" });
Q({ id: "ps71-03", ch: "7.1-2", kind: K, src: "probsol 7.1–2 (Lay 7.3 #10)",
  q: R`$Q(\mathbf x)=-3x_1^2+5x_2^2-2x_1x_2$의 $x_1^2+x_2^2=1$에서의 최댓값은?`,
  o: [R`$1+\sqrt{17}$`, R`$5$`, R`$1-\sqrt{17}$`, R`$2$`], a: 0,
  h: R`$A=\begin{bmatrix}-3&-1\\-1&5\end{bmatrix}$: trace 2, det $-16$.`,
  e: R`$\lambda^2-2\lambda-16=0$ → $\lambda=1\pm\sqrt{17}$. 최댓값 $1+\sqrt{17}\approx5.12$. (같은 묶음의 #9가 2024 기말 6번: $5+\sqrt5$.)`,
  r: "7.1–2 노트 p.12 Theorem 7.3" });
Q({ id: "ps71-04", ch: "7.1-2", kind: K, src: "probsol 7.1–2 (Lay 7.3 #11)",
  q: R`$\mathbf x$가 대칭행렬 $A$의 고유값 3에 대응하는 **단위** 고유벡터일 때 $\mathbf x^TA\mathbf x$는?`,
  o: [R`$3$`, R`$9$`, R`$1$`, R`$\sqrt3$`], a: 0,
  h: R`$A\mathbf x=3\mathbf x$를 대입.`,
  e: R`$\mathbf x^TA\mathbf x=\mathbf x^T(3\mathbf x)=3\|\mathbf x\|^2=3$. 단위벡터라는 조건이 중요하다.`,
  r: "7.1–2 노트 p.12 Theorem 7.3-2)" });
Q({ id: "ps71-05", ch: "7.1-2", kind: K, src: "probsol 7.1–2 (Lay 7.3 #7)",
  q: R`$Q(\mathbf x)=-2x_1^2-x_2^2+4x_1x_2+4x_2x_3$의 계수행렬의 고유값이 $2,\ -1,\ -4$일 때, $\mathbf x^T\mathbf x=1$에서 $Q$의 최댓값과 $Q$의 분류는?`,
  o: [R`$2$, indefinite`, R`$2$, positive definite`, R`$-4$, negative definite`, R`$7$, indefinite`], a: 0,
  h: R`최댓값 = 최대 고유값, 분류 = 고유값 부호.`,
  e: R`최댓값 2 (그 고유값의 단위 고유벡터에서). 양수와 음수 고유값이 섞여 indefinite. 7은 고유값 절댓값의 합.`,
  r: "7.1–2 노트 p.8 Theorem 7.1, p.12 Theorem 7.3" });

/* ---------- 7.3 (Lay 7.4) ---------- */
const T74 = [
  ["20", true, R`$P$가 $m\times m$ 직교행렬이면 $PA$는 $A$와 특이값이 같다.`, R`$PA=(PU)\Sigma V^T$이고 $PU$도 직교행렬 (2023 기말 20번).`],
  ["22", true, R`$A$가 $n\times n$ positive definite 행렬이면 직교대각화 $A=PDP^T$가 그대로 $A$의 SVD이다.`, R`고유값이 모두 양수라 $D$가 $\Sigma$ 역할을 하고 $U=V=P$.`],
  ["23", true, R`SVD에서 $A=\sigma_1\mathbf u_1\mathbf v_1^T+\dots+\sigma_r\mathbf u_r\mathbf v_r^T$로 쓸 수 있다.`, R`$U\Sigma V^T$를 열×행의 합으로 전개 (rank 1 행렬들의 합).`],
  ["24", true, R`$1\le j\le r$에 대해 $A^T\mathbf u_j=\sigma_j\mathbf v_j$이다.`, R`$A^T=V\Sigma^TU^T$ → $A^T\mathbf u_j=\sigma_j\mathbf v_j$. $A\mathbf v_j=\sigma_j\mathbf u_j$와 짝.`],
  ["PP1", true, R`$A=U\Sigma V^T$이면 $A^T=V\Sigma^TU^T$는 $A^T$의 SVD이고 $A$와 $A^T$의 0이 아닌 특이값은 같다.`, R`$\Sigma^T$도 대각 모양 ($n\times m$).`]
];
T74.forEach(([n, a, q, e], i) => ox("ps73-t" + (i + 1), "7.3", "probsol 7.3 (Lay 7.4 #" + n + ")", a, q, R`$A=U\Sigma V^T$를 그대로 전치·곱해 보자.`, e, "7.3 노트 p.5 Theorem 7.2"));

/* ---------- 9.1–4 (Stewart 13.3) ---------- */
Q({ id: "ps91-01", ch: "9.1-4", kind: K, src: "probsol 9.1–4 (Stewart 13.3 #43)",
  q: R`평면곡선 $x=t^2,\ y=t^3$의 $t=1$에서의 곡률은? ($\kappa=\dfrac{|\dot x\ddot y-\dot y\ddot x|}{(\dot x^2+\dot y^2)^{3/2}}$)`,
  o: [R`$\dfrac{6}{13\sqrt{13}}$`, R`$\dfrac{6}{13}$`, R`$\dfrac{12}{13\sqrt{13}}$`, R`$\dfrac{1}{\sqrt{13}}$`], a: 0,
  h: R`$\dot x=2t,\ \ddot x=2,\ \dot y=3t^2,\ \ddot y=6t$.`,
  e: R`$t=1$: $\dot x\ddot y-\dot y\ddot x=2\cdot6-3\cdot2=6$, $\dot x^2+\dot y^2=4+9=13$ → $\kappa=6/13^{3/2}=\frac{6}{13\sqrt{13}}$. 분모의 $3/2$제곱을 빼먹으면 $6/13$.`,
  r: "9.1–4 노트 p.8 Theorem 9.3 (평면곡선 공식)" });
Q({ id: "ps91-02", ch: "9.1-4", kind: K, src: "probsol 9.1–4 (Stewart 13.3 #46)",
  q: R`$f(x)=e^{cx}$ 꼴의 곡선 중 $x=0$에서의 곡률 $\kappa(0)$이 가장 큰 것은 $c=?$`,
  o: [R`$c=\pm\sqrt2$`, R`$c=\pm1$`, R`$c=0$`, R`$c=\pm2$`], a: 0,
  h: R`$y=f(x)$의 곡률 $\kappa=\frac{|f''|}{(1+f'^2)^{3/2}}$ → $\kappa(0)=\frac{c^2}{(1+c^2)^{3/2}}$.`,
  e: R`$g(u)=\frac{u}{(1+u)^{3/2}}$ ($u=c^2$), $g'=0$ ⇔ $(1+u)-\frac32u=0$ ⇔ $u=2$ → $c=\pm\sqrt2$. $c=0$이면 직선이라 곡률 0.`,
  r: "9.1–4 노트 곡률" });
Q({ id: "ps91-03", ch: "9.1-4", kind: K, src: "probsol 9.1–4 (Stewart 13.3 #45)",
  q: R`$x=e^t\cos t,\ y=e^t\sin t$의 곡률 $\kappa(t)$는?`,
  o: [R`$\dfrac{1}{\sqrt2\,e^t}$`, R`$\dfrac{\sqrt2}{e^t}$`, R`$\sqrt2\,e^t$`, R`$1$`], a: 0,
  h: R`$\|\mathbf r'\|=\sqrt2e^t$, $\|\mathbf r'\times\mathbf r''\|=2e^{2t}$.`,
  e: R`$\kappa=\frac{2e^{2t}}{(\sqrt2e^t)^3}=\frac{1}{\sqrt2e^t}$. 시간이 갈수록 나선이 커져 덜 휜다. 2023 기말 8번이 같은 곡선의 최대 곡률을 묻는다.`,
  r: "9.1–4 노트 p.8 Theorem 9.3" });

/* ---------- 9.5 (Stewart 14.6) ---------- */
Q({ id: "ps95-01", ch: "9.5", kind: K, src: "probsol 9.5 (Stewart 14.6 #7)",
  q: R`$f(x,y)=x/y$의 점 $P(2,1)$에서 $\mathbf u=\frac35\mathbf i+\frac45\mathbf j$ 방향의 변화율은?`,
  o: [R`$-1$`, R`$1$`, R`$11/5$`, R`$-5$`], a: 0,
  h: R`$\nabla f=(1/y,\ -x/y^2)$.`,
  e: R`$\nabla f(2,1)=(1,-2)$ → $D_{\mathbf u}f=\frac35-\frac85=-1$. $f_y$의 부호를 놓치면 $11/5$.`,
  r: "9.5 노트 p.6 (9.8)" });
Q({ id: "ps95-02", ch: "9.5", kind: K, src: "probsol 9.5 (Stewart 14.6 #11)",
  q: R`$f(x,y)=e^x\sin y$의 점 $(0,\pi/3)$에서 $\mathbf v=(-6,8)$ 방향의 방향도함수는?`,
  o: [R`$\dfrac{4-3\sqrt3}{10}$`, R`$4-3\sqrt3$`, R`$\dfrac{4+3\sqrt3}{10}$`, R`$\dfrac{3\sqrt3-4}{10}$`], a: 0,
  h: R`$\nabla f=(e^x\sin y,\ e^x\cos y)$, $\mathbf u=(-3/5,\ 4/5)$.`,
  e: R`$\nabla f(0,\pi/3)=(\sqrt3/2,\ 1/2)$. $D_{\mathbf u}f=-\frac{3\sqrt3}{10}+\frac{4}{10}=\frac{4-3\sqrt3}{10}$. 정규화($\|\mathbf v\|=10$)를 안 하면 $4-3\sqrt3$.`,
  r: "9.5 노트 p.6 (9.8)" });
Q({ id: "ps95-03", ch: "9.5", kind: K, src: "probsol 9.5 (Stewart 14.6 #21)",
  q: R`$f(x,y)=4y\sqrt x$의 점 $(4,1)$에서의 최대 변화율과 그 방향은?`,
  o: [R`$\sqrt{65}$, $(1,8)$ 방향`, R`$65$, $(1,8)$ 방향`, R`$\sqrt{65}$, $(8,1)$ 방향`, R`$9$, $(1,8)$ 방향`], a: 0,
  h: R`$\nabla f=(2y/\sqrt x,\ 4\sqrt x)$.`,
  e: R`$\nabla f(4,1)=(1,8)$ → 최대 변화율 $\|\nabla f\|=\sqrt{65}$, 방향 $(1,8)$.`,
  r: "9.5 노트 p.7 Theorem 9.3" });
Q({ id: "ps95-04", ch: "9.5", kind: K, src: "probsol 9.5 (Stewart 14.6 #27)",
  q: R`$f(x,y)=x^4y-x^2y^3$이 점 $(2,-3)$에서 가장 빠르게 **감소**하는 방향은?`,
  o: [R`$(-3,\ 23)$ 방향`, R`$(3,\ -23)$ 방향`, R`$(12,\ -92)$ 방향`, R`$(23,\ 3)$ 방향`], a: 0,
  h: R`가장 빠른 감소 방향 $=-\nabla f$.`,
  e: R`$\nabla f=(4x^3y-2xy^3,\ x^4-3x^2y^2)$ → $(2,-3)$에서 $(-96+108,\ 16-108)=(12,-92)$. 감소 방향 $-\nabla f=(-12,92)\parallel(-3,23)$. $(12,-92)$, $(3,-23)$은 증가 방향.`,
  r: "9.5 노트 p.7 Theorem 9.3" });
Q({ id: "ps95-05", ch: "9.5", kind: K, src: "probsol 9.5 (Stewart 14.6 #33)",
  q: R`전위 $V=5x^2-3xy+xyz$의 점 $P(3,4,5)$에서 최대 변화율은?`,
  o: [R`$2\sqrt{406}$`, R`$32/\sqrt3$`, R`$56$`, R`$1624$`], a: 0,
  h: R`$\nabla V=(10x-3y+yz,\ -3x+xz,\ xy)$.`,
  e: R`$\nabla V(3,4,5)=(38,6,12)$, $\|\nabla V\|=\sqrt{1624}=2\sqrt{406}$. ($32/\sqrt3$은 $\mathbf v=\mathbf i+\mathbf j-\mathbf k$ 방향의 변화율, 1624는 제곱.)`,
  r: "9.5 노트 p.7 Theorem 9.3" });
ox("ps95-t1", "9.5", "probsol 9.5 (Stewart 14.6 #27a)", true, R`미분가능한 $f$는 $-\nabla f(\mathbf x)$ 방향으로 가장 빠르게 감소한다.`, R`$D_{\mathbf u}f=\|\nabla f\|\cos\theta$의 최솟값.`,
  R`$\theta=\pi$일 때 $D_{\mathbf u}f=-\|\nabla f\|$로 최소. 경사하강법(gradient descent)의 원리.`, "9.5 노트 p.7 Theorem 9.3");
ox("ps95-t2", "9.5", "probsol 9.5 (Stewart 14.6 #31)", true, R`온도가 원점까지 거리에 반비례하면, 어떤 점에서든 온도가 가장 빠르게 증가하는 방향은 원점을 향한다.`, R`$T=k/\|\mathbf x\|$의 그래디언트.`,
  R`$\nabla T=-k\mathbf x/\|\mathbf x\|^3$ → $-\mathbf x$ 방향 = 원점 쪽. 2024 기말 19번이 이 문제에서 나왔다.`, "9.5 노트 그래디언트");
})();
