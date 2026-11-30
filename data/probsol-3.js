/* probsol (3) — Ch.1–3: Strang 1.1·2.2, Stewart 12.5, Lay 1.2·1.9·2.1·2.2·2.4·3.2·3.3 페이지에서 고른 문제. 답은 직접 풀고 sympy로 검산 */
(function () {
const K = "probsol";
const ox = (id, ch, src, a, q, h, e, r) => OX({ id, ch, kind: K, src, q, a, h, e, r });

/* ---------- 1.1–2 (Strang 1.1) ---------- */
Q({ id: "ps11-01", ch: "1.1-2", kind: K, src: "probsol 1.1–2 (Strang 1.1 #13)",
  q: R`시계 중심에서 1시~12시를 가리키는 12개의 단위벡터 중 2시 벡터만 뺀 11개의 합은?`,
  o: [R`8시 방향 단위벡터`, R`2시 방향 단위벡터`, R`$\mathbf 0$`, R`8시 방향, 길이 11`], a: 0,
  h: R`12개를 모두 더하면 대칭이라 $\mathbf 0$.`,
  e: R`전체 합 $\mathbf 0$에서 2시 벡터 $\mathbf v$를 빼면 $-\mathbf v$ = 2시의 반대 = 8시 방향 단위벡터. 2시 벡터의 성분은 $(\cos30°,\sin30°)=(\sqrt3/2,\ 1/2)$. 2024 중간 1번이 이 문제의 변형.`,
  r: "1.1–2 노트 벡터의 덧셈" });
Q({ id: "ps11-02", ch: "1.1-2", kind: K, src: "probsol 1.1–2 (Strang 1.1 #14)",
  q: R`12개의 시계 벡터가 중심이 아니라 6시 위치 $(0,-1)$에서 출발해 각 시각의 점으로 간다 (12시 벡터는 $(0,2)$). 12개 벡터의 합은?`,
  o: [R`$(0,\ 12)$`, R`$(0,\ 0)$`, R`$(0,\ 2)$`, R`$(0,\ -12)$`], a: 0,
  h: R`각 벡터 = (시각의 점) − $(0,-1)$ = (원래 시계 벡터) + $(0,1)$.`,
  e: R`$\sum(\mathbf p_i+(0,1))=\sum\mathbf p_i+12(0,1)=\mathbf 0+(0,12)$.`,
  r: "1.1–2 노트 벡터의 덧셈" });
Q({ id: "ps11-03", ch: "1.1-2", kind: K, cat: "개념", src: "probsol 1.1–2 (Strang 1.1 #17–19)",
  q: R`평면에서 독립인 $\mathbf v,\mathbf w$에 대해, $0\le c\le1$, $0\le d\le1$인 모든 $c\mathbf v+d\mathbf w$가 만드는 도형은?`,
  o: [R`평행사변형`, R`직선`, R`원점에서 시작하는 뿔(cone)`, R`평면 전체`], a: 0,
  h: R`꼭짓점은 $\mathbf 0,\ \mathbf v,\ \mathbf w,\ \mathbf v+\mathbf w$.`,
  e: R`#18: 네 꼭짓점 $\mathbf 0,\mathbf v,\mathbf w,\mathbf v+\mathbf w$의 평행사변형. #17: $c\mathbf v+c\mathbf w$ (같은 $c$)는 직선, #19: $c,d\ge0$이면 뿔, 제한이 없으면 평면 전체.`,
  r: "1.1–2 노트 선형결합" });

/* ---------- 1.3 (Stewart 12.5) ---------- */
Q({ id: "ps13-01", ch: "1.3", kind: K, src: "probsol 1.3 (Stewart 12.5 #45)",
  q: R`직선 $x=2-2t,\ y=3t,\ z=1+t$와 평면 $x+2y-z=7$의 교점은?`,
  o: [R`$(-2,\ 6,\ 3)$`, R`$(0,\ 3,\ 2)$`, R`$(2,\ 0,\ 1)$`, R`$(-4,\ 9,\ 4)$`], a: 0,
  h: R`대입: $(2-2t)+6t-(1+t)=7$.`,
  e: R`$3t+1=7$ → $t=2$ → $(-2,6,3)$. 2025 중간 3번이 같은 직선·평면이다.`,
  r: "1.3 노트 직선과 평면의 교점" });
Q({ id: "ps13-02", ch: "1.3", kind: K, src: "probsol 1.3 (Stewart 12.5 #50)",
  q: R`두 평면 $x+y+z=0$과 $x+2y+3z=1$ 사이 각의 코사인은?`,
  o: [R`$\dfrac{6}{\sqrt{42}}$`, R`$\dfrac{6}{42}$`, R`$\dfrac{1}{\sqrt{42}}$`, R`$0$`], a: 0,
  h: R`법선벡터 사이의 각.`,
  e: R`$\cos\theta=\frac{(1,1,1)\cdot(1,2,3)}{\sqrt3\sqrt{14}}=\frac{6}{\sqrt{42}}$. 상수항(0, 1)은 각과 무관하다.`,
  r: "1.3 노트 평면 사이의 각" });
Q({ id: "ps13-03", ch: "1.3", kind: K, cat: "개념", src: "probsol 1.3 (Stewart 12.5 #51–53)",
  q: R`다음 두 평면이 **평행**한 것은?`,
  o: [R`$9x-3y+6z=2$, $2y=6x+4z$`, R`$x+4y-3z=1$, $-3x+6y+7z=0$`, R`$x+y+z=1$, $x-y+z=1$`, R`$x+y+z=0$, $x+2y+3z=1$`], a: 0,
  h: R`법선벡터가 상수배인지 확인. 둘째 평면은 $6x-2y+4z=0$으로 정리.`,
  e: R`$(9,-3,6)=\frac32(6,-2,4)$ → 평행 (#52). $(1,4,-3)\cdot(-3,6,7)=0$ → 수직 (#51). $(1,1,1)$, $(1,-1,1)$은 어느 쪽도 아니고 $\cos\theta=1/3$ (#53).`,
  r: "1.3 노트 평면의 평행·수직" });
Q({ id: "ps13-04", ch: "1.3", kind: K, src: "probsol 1.3 (Stewart 12.5 #67)",
  q: R`네 평면 $P_1: 3x+6y-3z=6$, $P_2: 4x-12y+8z=5$, $P_3: 9y=1+3x+6z$, $P_4: z=x+2y-2$ 중 **같은 평면**인 쌍은?`,
  o: [R`$P_1$과 $P_4$`, R`$P_2$와 $P_3$`, R`$P_1$과 $P_2$`, R`$P_3$와 $P_4$`], a: 0,
  h: R`각 식을 정리해 법선과 상수를 비교. $P_4$: $x+2y-z=2$.`,
  e: R`$P_1$을 3으로 나누면 $x+2y-z=2$ = $P_4$ → 동일. $P_2$ ($x-3y+2z=5/4$)와 $P_3$ ($x-3y+2z=-1/3$)은 법선이 같고 상수가 달라 평행하지만 다른 평면.`,
  r: "1.3 노트 평면의 방정식" });
Q({ id: "ps13-05", ch: "1.3", kind: K, src: "probsol 1.3 (Stewart 12.5 #69)",
  q: R`점 $(4,1,-2)$와 직선 $x=1+t,\ y=3-2t,\ z=4-3t$ 사이의 거리는? ($d=\|\mathbf a\times\mathbf b\|/\|\mathbf a\|$)`,
  o: [R`$\sqrt{61/14}$`, R`$\sqrt{61}$`, R`$\sqrt{49/14}$`, R`$61/14$`], a: 0,
  h: R`$\mathbf a=(1,-2,-3)$ (방향), $\mathbf b=\overrightarrow{QP}=(3,-2,-6)$ ($Q=(1,3,4)$).`,
  e: R`$\mathbf a\times\mathbf b=(6,-3,4)$, $\|\cdot\|=\sqrt{61}$, $\|\mathbf a\|=\sqrt{14}$ → $d=\sqrt{61/14}\approx2.09$.`,
  r: "1.3 노트 점과 직선의 거리, 8.1–2 노트 p.4 Theorem 8.2" });

/* ---------- 2.1–2 (Lay 2.1) ---------- */
const T21 = [
  ["15a", false, R`$A,B$가 $2\times2$이고 열이 $\mathbf a_i,\mathbf b_i$이면 $AB=[\mathbf a_1\mathbf b_1\ \ \mathbf a_2\mathbf b_2]$이다.`, R`$AB=[A\mathbf b_1\ \ A\mathbf b_2]$. 열끼리 곱하는 연산은 없다.`],
  ["15b", false, R`$AB$의 각 열은 $B$의 열들의 선형결합이고 가중치는 $A$의 해당 열에서 온다.`, R`반대다: $AB$의 각 열은 $A$의 열들의 선형결합, 가중치는 $B$의 해당 열.`],
  ["15c", true, R`$AB+AC=A(B+C)$이다.`, R`분배법칙 (왼쪽에서).`],
  ["15d", true, R`$A^T+B^T=(A+B)^T$이다.`, R`전치는 덧셈에 대해 선형.`],
  ["15e", false, R`행렬곱의 전치는 각 행렬의 전치를 같은 순서로 곱한 것과 같다.`, R`$(AB)^T=B^TA^T$, 순서가 뒤집힌다.`],
  ["16b", true, R`$AB$의 두 번째 행은 $A$의 두 번째 행에 오른쪽에서 $B$를 곱한 것이다.`, R`$\mathrm{row}_i(AB)=\mathrm{row}_i(A)\,B$.`],
  ["16c", false, R`$(AB)C=(AC)B$이다.`, R`결합법칙은 $(AB)C=A(BC)$. 교환은 안 된다.`],
  ["16d", false, R`$(AB)^T=A^TB^T$이다.`, R`$B^TA^T$가 맞다.`]
];
T21.forEach(([n, a, q, e], i) => ox("ps21-t" + (i + 1), "2.1-2", "probsol 2.1–2 (Lay 2.1 #" + n + ")", a, q, R`$AB$의 열 = $A\times$($B$의 열), $AB$의 행 = ($A$의 행)$\times B$.`, e, "2.1–2 노트 행렬곱"));
Q({ id: "ps21-01", ch: "2.1-2", kind: K, src: "probsol 2.1–2 (Lay 2.1 #17)",
  q: R`$A=\begin{bmatrix}1&-2\\-2&5\end{bmatrix}$, $AB=\begin{bmatrix}-1&2&-1\\6&-9&3\end{bmatrix}$일 때 $B$의 첫 번째 열은?`,
  o: [R`$(7,\ 4)$`, R`$(-1,\ 6)$`, R`$(-8,\ -5)$`, R`$(4,\ 7)$`], a: 0,
  h: R`$A\mathbf b_1=(-1,6)$. $A^{-1}=\begin{bmatrix}5&2\\2&1\end{bmatrix}$ ($\det A=1$).`,
  e: R`$\mathbf b_1=A^{-1}(-1,6)=(-5+12,\ -2+6)=(7,4)$. $\mathbf b_2=A^{-1}(2,-9)=(-8,-5)$. 2023 중간 3번이 이 문제의 확장.`,
  r: "2.1–2 노트 행렬곱의 열 관점" });
Q({ id: "ps21-02", ch: "2.1-2", kind: K, cat: "개념", src: "probsol 2.1–2 (Lay 2.1 #21, #23)",
  q: R`$CA=I_n$ ($A$는 $m\times n$)이면 $A$에 대해 옳은 것은?`,
  o: [R`$A\mathbf x=\mathbf 0$의 해는 $\mathbf 0$뿐이고 $n\le m$이다.`, R`$A$는 정사각이다.`, R`$A$는 행이 열보다 많을 수 없다.`, R`$AC=I_m$이다.`], a: 0,
  h: R`$A\mathbf x=\mathbf 0$에 $C$를 곱해 보자.`,
  e: R`$A\mathbf x=\mathbf 0$ → $\mathbf x=CA\mathbf x=\mathbf 0$. 자명해뿐이라 모든 열이 피벗열 → 열 수 $n$ ≤ 행 수 $m$. 직사각일 수 있고, 그때 $AC\ne I_m$ (왼쪽 역행렬만 존재).`,
  r: "2.6 노트, 5.5–6 노트 p.1 (left-inverse)" });

/* ---------- 2.3 (Lay 1.9) ---------- */
const T19 = [
  ["24d", false, R`$T:\mathbb R^n\to\mathbb R^m$의 각 벡터가 $\mathbb R^m$의 유일한 벡터로 가면 $T$는 일대일이다.`, R`그건 함수의 정의일 뿐이다. 일대일은 '$\mathbb R^m$의 각 벡터가 많아야 하나의 원상을 가짐'.`],
  ["24e", true, R`$A$가 $3\times2$이면 $\mathbf x\mapsto A\mathbf x$는 $\mathbb R^2$를 $\mathbb R^3$ 위로(onto) 보낼 수 없다.`, R`열이 2개라 $\mathrm{Col}A$는 최대 2차원 → $\mathbb R^3$를 덮을 수 없다.`],
  ["31", true, R`$T:\mathbb R^n\to\mathbb R^m$ (표준행렬 $A$)이 일대일 ⇔ $A$가 $n$개의 피벗 열을 갖는다.`, R`모든 열이 피벗열 ⇔ 자유변수 없음.`],
  ["32", true, R`$T:\mathbb R^n\to\mathbb R^m$이 위로(onto) ⇔ $A$가 $m$개의 피벗 열을 갖는다 (모든 행에 피벗).`, R`모든 행에 피벗 ⇔ 열이 $\mathbb R^m$ 생성.`],
  ["35", true, R`$T:\mathbb R^n\to\mathbb R^m$이 위로(onto)이면 $m\le n$이다.`, R`피벗이 $m$개 필요한데 열이 $n$개뿐. 일대일이면 반대로 $n\le m$.`]
];
T19.forEach(([n, a, q, e], i) => ox("ps23-t" + (i + 1), "2.3", "probsol 2.3 (Lay 1.9 #" + n + ")", a, q, R`일대일은 열 쪽 조건(모든 열 피벗), 위로는 행 쪽 조건(모든 행 피벗).`, e, "2.3 노트 일대일·위로"));

/* ---------- 2.4 (Strang 2.2) ---------- */
Q({ id: "ps24-01", ch: "2.4", kind: K, src: "probsol 2.4 (Strang 2.2 #6)",
  q: R`$2x+by=16,\ 4x+8y=g$가 특이(singular)가 되는 $b$와, 그때 해가 존재하게 하는 $g$는?`,
  o: [R`$b=4,\ g=32$`, R`$b=4,\ g=16$`, R`$b=8,\ g=32$`, R`$b=2,\ g=8$`], a: 0,
  h: R`두 행이 비례해야 특이. $(2,b)$와 $(4,8)$.`,
  e: R`$b=4$이면 둘째 식의 왼쪽이 첫째의 2배 → 해가 있으려면 $g=2\cdot16=32$ (그때 해는 무수히 많음, 예: $(8,0)$, $(0,4)$).`,
  r: "2.4 노트 해의 존재" });
Q({ id: "ps24-02", ch: "2.4", kind: K, src: "probsol 2.4 (Strang 2.2 #8)",
  q: R`$kx+3y=6,\ 3x+ky=-6$에서 소거가 **영구적으로** 실패해 해가 없는 $k$는?`,
  o: [R`$k=3$`, R`$k=-3$`, R`$k=0$`, R`$k=\pm3$ 둘 다`], a: 0,
  h: R`$k=\pm3$이면 계수 행이 비례. 우변도 같은 비율인지 확인.`,
  e: R`$k=3$: $3x+3y=6$, $3x+3y=-6$ → 모순, 해 0개. $k=-3$: $-3x+3y=6$, $3x-3y=-6$ → 같은 식, 해 무수히 많음. $k=0$: 첫 피벗이 0이지만 행 교환으로 해결되는 일시적 실패.`,
  r: "2.4 노트 소거의 실패" });
ox("ps24-t1", "2.4", "probsol 2.4 (Strang 2.2 #11)", false, R`선형연립방정식이 정확히 두 개의 해를 가질 수 있다.`, R`$\mathbf x$, $\mathbf X$가 해면 중점 $\frac12(\mathbf x+\mathbf X)$는?`,
  R`$A\mathbf x=A\mathbf X=\mathbf b$이면 $A(t\mathbf x+(1-t)\mathbf X)=\mathbf b$ → 두 해를 잇는 직선 전체가 해. 해는 0개, 1개, 무수히 많음 중 하나.`, "2.4 노트 해의 개수");

/* ---------- 2.5 (Lay 1.2) ---------- */
Q({ id: "ps25-01", ch: "2.5", kind: K, src: "probsol 2.5 (Lay 1.2 #19)",
  q: R`$x_1+hx_2=2,\ 4x_1+8x_2=k$가 **해가 없도록** 하는 조건은?`,
  o: [R`$h=2,\ k\ne8$`, R`$h\ne2$`, R`$h=2,\ k=8$`, R`$h=8,\ k\ne2$`], a: 0,
  h: R`R2 − 4R1 → $(8-4h)x_2=k-8$.`,
  e: R`$h\ne2$: 해 유일. $h=2$, $k=8$: $0=0$ → 무수히 많음. $h=2$, $k\ne8$: $0=k-8\ne0$ → 해 없음.`,
  r: "2.5 노트 해의 존재와 유일성" });
Q({ id: "ps25-02", ch: "2.5", kind: K, src: "probsol 2.5 (Lay 1.2 #20)",
  q: R`$x_1+3x_2=2,\ 3x_1+hx_2=k$가 **해가 무수히 많도록** 하는 조건은?`,
  o: [R`$h=9,\ k=6$`, R`$h=9,\ k\ne6$`, R`$h\ne9$`, R`$h=3,\ k=2$`], a: 0,
  h: R`R2 − 3R1 → $(h-9)x_2=k-6$.`,
  e: R`$h=9$, $k=6$이면 둘째 식이 $0=0$ → 자유변수 1개 → 무수히 많음. $h=9$, $k\ne6$: 해 없음, $h\ne9$: 유일.`,
  r: "2.5 노트 해의 존재와 유일성" });
const T12 = [
  ["21a", false, R`어떤 행렬은 서로 다른 행연산 순서에 따라 서로 다른 기약사다리꼴로 줄어들 수 있다.`, R`기약사다리꼴은 유일하다.`],
  ["21b", false, R`행축약 알고리즘은 연립방정식의 첨가행렬에만 쓸 수 있다.`, R`어떤 행렬에도 쓸 수 있다 (rank, 역행렬, 기저 계산 등).`],
  ["21c", true, R`기본변수(basic variable)는 계수행렬의 피벗 열에 대응하는 변수이다.`, R`정의. 나머지가 자유변수.`],
  ["22a", false, R`행렬의 사다리꼴(echelon form)은 유일하다.`, R`사다리꼴은 여러 개, **기약**사다리꼴만 유일.`],
  ["22b", false, R`행렬의 피벗 위치는 행축약 과정에서 행 교환을 했는지에 따라 달라진다.`, R`피벗 위치는 기약사다리꼴의 선행 1 위치로 결정되어 유일하다.`],
  ["22c", true, R`행렬을 사다리꼴로 만드는 단계를 행축약의 forward phase라 한다.`, R`그다음 기약화하는 단계가 backward phase.`],
  ["22d", false, R`연립방정식에 자유변수가 있으면 해집합은 해를 많이 포함한다.`, R`inconsistent면 해가 0개일 수 있다.`],
  ["23", true, R`$3\times5$ **계수**행렬이 피벗 열 3개를 가지면 그 시스템은 consistent이다.`, R`모든 행(3개)에 피벗 → $[0\cdots0\,|\,b]$ 행이 생길 수 없다.`],
  ["24", false, R`$3\times5$ **첨가**행렬의 다섯 번째 열이 피벗 열이면 그 시스템은 consistent이다.`, R`마지막(우변) 열에 피벗 → $0=b\ne0$ 행 → inconsistent.`]
];
T12.forEach(([n, a, q, e], i) => ox("ps25-t" + (i + 1), "2.5", "probsol 2.5 (Lay 1.2 #" + n + ")", a, q, R`기약사다리꼴은 유일, 우변 열에 피벗이 있으면 해 없음.`, e, "2.5 노트 행축약"));

/* ---------- 2.6 (Lay 2.2) ---------- */
Q({ id: "ps26-01", ch: "2.6", kind: K, src: "probsol 2.6 (Lay 2.2 #30)",
  q: R`$\begin{bmatrix}5&10\\4&7\end{bmatrix}^{-1}$은?`,
  o: [R`$\begin{bmatrix}-7/5&2\\4/5&-1\end{bmatrix}$`, R`$\begin{bmatrix}7/5&-2\\-4/5&1\end{bmatrix}$`, R`$\begin{bmatrix}7&-10\\-4&5\end{bmatrix}$`, R`$\begin{bmatrix}1/5&1/10\\1/4&1/7\end{bmatrix}$`], a: 0,
  h: R`$\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$, $ad-bc=-5$.`,
  e: R`$-\frac15\begin{bmatrix}7&-10\\-4&5\end{bmatrix}=\begin{bmatrix}-7/5&2\\4/5&-1\end{bmatrix}$. 부호가 반대인 보기는 $\det$의 부호를 놓친 것, 성분 역수는 흔한 착각.`,
  r: "2.6 노트 2×2 역행렬 공식" });
Q({ id: "ps26-02", ch: "2.6", kind: K, src: "probsol 2.6 (Lay 2.2 #35)",
  q: R`$A=\begin{bmatrix}-2&-7&-9\\2&5&6\\1&3&4\end{bmatrix}$의 역행렬의 **세 번째 열**은? (다른 열은 구하지 말 것)`,
  o: [R`$(3,\ -6,\ 4)$`, R`$(1,\ 3,\ 4)$`, R`$(-9,\ 6,\ 4)$`, R`$(4,\ -6,\ 3)$`], a: 0,
  h: R`$A^{-1}$의 3열은 $A\mathbf x=\mathbf e_3$의 해.`,
  e: R`$A\mathbf x=(0,0,1)$을 풀면 $\mathbf x=(3,-6,4)$. 검산: $-6+42-36=0$, $6-30+24=0$, $3-18+16=1$ ✓.`,
  r: "2.6 노트 역행렬 알고리즘" });
Q({ id: "ps26-03", ch: "2.6", kind: K, src: "probsol 2.6 (Lay 2.2 #19)",
  q: R`$A,B,C$가 가역일 때 $C^{-1}(A+X)B^{-1}=I$를 만족하는 $X$는?`,
  o: [R`$X=CB-A$`, R`$X=BC-A$`, R`$X=C^{-1}B^{-1}-A$`, R`$X=CB+A$`], a: 0,
  h: R`왼쪽에 $C$, 오른쪽에 $B$를 곱한다.`,
  e: R`$C\cdot C^{-1}(A+X)B^{-1}\cdot B=CIB$ → $A+X=CB$ → $X=CB-A$. 곱하는 방향(왼쪽/오른쪽)을 지켜야 해서 $BC$는 틀린다.`,
  r: "2.6 노트 역행렬의 성질" });
ox("ps26-t1", "2.6", "probsol 2.6 (Lay 2.2 #13)", false, R`$AB=AC$이면 항상 $B=C$이다.`, R`$A=O$이면?`,
  R`$A$가 가역일 때만 양변에 $A^{-1}$을 곱해 $B=C$. 일반적으로 소거법칙은 성립하지 않는다.`, "2.6 노트 역행렬");
ox("ps26-t2", "2.6", "probsol 2.6 (Lay 2.2 #32)", false, R`$\begin{bmatrix}1&-2&1\\4&-7&3\\-2&6&-4\end{bmatrix}$은 역행렬을 갖는다.`, R`행축약하면 영행이 생기는지.`,
  R`$\det=0$ (R3 + 2R1 = $(0,2,-2)$, R2 − 4R1 = $(0,1,-1)$로 비례) → 비가역. 같은 묶음의 #31 $\begin{bmatrix}1&0&-2\\-3&1&4\\2&-3&4\end{bmatrix}$은 가역.`, "2.6 노트 역행렬 알고리즘");

/* ---------- 2.7–8 (Lay 2.4) ---------- */
Q({ id: "ps278-01", ch: "2.7-8", kind: K, src: "probsol 2.7–8 (Lay 2.4 #21)",
  q: R`$A=\begin{bmatrix}1&0\\3&-1\end{bmatrix}$이고 $M=\begin{bmatrix}A&0\\I&-A\end{bmatrix}$ ($4\times4$)일 때 $M^2$은?`,
  o: [R`$I_4$`, R`$\begin{bmatrix}I&0\\2A&I\end{bmatrix}$`, R`$\begin{bmatrix}I&0\\A&-I\end{bmatrix}$`, R`$O$`], a: 0,
  h: R`먼저 $A^2=I$를 확인하고 블록 곱.`,
  e: R`$A^2=\begin{bmatrix}1&0\\3-3&1\end{bmatrix}=I$. $M^2=\begin{bmatrix}A^2&0\\A-A&A^2\end{bmatrix}=\begin{bmatrix}I&0\\0&I\end{bmatrix}$ (왼쪽 아래: $I\cdot A+(-A)\cdot I=0$).`,
  r: "2.7–8 노트 블록행렬의 곱" });
Q({ id: "ps278-02", ch: "2.7-8", kind: K, src: "probsol 2.7–8 (Lay 2.4 #19)",
  q: R`$\begin{bmatrix}A-sI_n&B\\C&I_m\end{bmatrix}\begin{bmatrix}\mathbf x\\\mathbf u\end{bmatrix}=\begin{bmatrix}\mathbf 0\\\mathbf y\end{bmatrix}$에서 $\mathbf y=W(s)\mathbf u$로 쓸 때 전달함수 $W(s)$는?`,
  o: [R`$I_m-C(A-sI_n)^{-1}B$`, R`$I_m+C(A-sI_n)^{-1}B$`, R`$C(A-sI_n)^{-1}B$`, R`$I_m-B(A-sI_n)^{-1}C$`], a: 0,
  h: R`윗식에서 $\mathbf x=-(A-sI_n)^{-1}B\mathbf u$, 아랫식 $C\mathbf x+\mathbf u=\mathbf y$.`,
  e: R`$\mathbf y=C\mathbf x+\mathbf u=-C(A-sI_n)^{-1}B\mathbf u+\mathbf u=(I_m-C(A-sI_n)^{-1}B)\mathbf u$. 이것이 슈어 보수(Schur complement) 꼴이다. 블록 곱은 순서($C\cdots B$)를 지켜야 한다.`,
  r: "2.7–8 노트 블록행렬" });

/* ---------- 3.1–2 (Lay 3.2) ---------- */
const T32 = [
  ["27a", true, R`행 교체(row replacement) 연산은 행렬식을 바꾸지 않는다.`, R`한 행에 다른 행의 배수를 더해도 그대로.`],
  ["27b", true, R`$\det A$는 사다리꼴 $U$의 피벗들의 곱에 $(-1)^r$을 곱한 것이다 ($r$: 행 교환 횟수, 행 교체와 교환만 사용).`, R`삼각행렬의 행렬식 = 대각 곱, 교환마다 부호 변경.`],
  ["27c", true, R`$A$의 열이 선형종속이면 $\det A=0$이다.`, R`비가역 ⇔ 행렬식 0.`],
  ["27d", false, R`$\det(A+B)=\det A+\det B$이다.`, R`$A=B=I_2$: $\det2I=4\ne2$. 곱셈 성질만 성립한다.`],
  ["28a", false, R`행 교환을 연속 세 번 하면 새 행렬식은 원래 행렬식과 같다.`, R`$(-1)^3=-1$ → 부호가 바뀐다.`],
  ["28c", false, R`$\det A=0$이면 두 행 또는 두 열이 같거나, 영행·영열이 있다.`, R`$\begin{bmatrix}1&2\\2&4\end{bmatrix}$은 그런 행이 없지만 $\det=0$.`],
  ["28d", false, R`$\det A^{-1}=(-1)\det A$이다.`, R`$\det A^{-1}=1/\det A$.`]
];
T32.forEach(([n, a, q, e], i) => ox("ps31-t" + (i + 1), "3.1-2", "probsol 3.1–2 (Lay 3.2 #" + n + ")", a, q, R`행 교환은 부호, 상수배는 상수배, 교체는 그대로.`, e, "3.1–2 노트 행렬식의 성질"));
Q({ id: "ps31-01", ch: "3.1-2", kind: K, src: "probsol 3.1–2 (Lay 3.2 #39)",
  q: R`$3\times3$ 행렬 $A,B$에 대해 $\det A=-3$, $\det B=4$일 때 $\det(5A)$는?`,
  o: [R`$-375$`, R`$-15$`, R`$-45$`, R`$375$`], a: 0,
  h: R`$\det(cA)=c^n\det A$, $n=3$.`,
  e: R`$5^3\cdot(-3)=-375$. 같은 문제의 다른 값: $\det AB=-12$, $\det B^T=4$, $\det A^{-1}=-1/3$, $\det A^3=-27$.`,
  r: "3.1–2 노트 행렬식의 성질" });
Q({ id: "ps31-02", ch: "3.1-2", kind: K, src: "probsol 3.1–2 (Lay 3.2 #40)",
  q: R`$4\times4$ 행렬 $A,B$에 대해 $\det A=-3$, $\det B=-1$일 때 $\det(A^TBA)$는?`,
  o: [R`$-9$`, R`$9$`, R`$3$`, R`$-3$`], a: 0,
  h: R`$\det A^T=\det A$.`,
  e: R`$(-3)(-1)(-3)=-9$. 같은 문제: $\det AB=3$, $\det B^5=-1$, $\det2A=-48$, $\det B^{-1}AB=-3$. 2023 중간 9번이 이 문제에서 나왔다.`,
  r: "3.1–2 노트 행렬식의 성질" });

/* ---------- 3.3 (Lay 3.3) ---------- */
Q({ id: "ps33-01", ch: "3.3", kind: K, src: "probsol 3.3 (Lay 3.3 #22)",
  q: R`꼭짓점이 $(0,-2),\ (5,-2),\ (-3,1),\ (2,1)$인 평행사변형의 넓이는?`,
  o: [R`$15$`, R`$7.5$`, R`$13$`, R`$21$`], a: 0,
  h: R`$(0,-2)$에서 나가는 두 변 $(5,0)$, $(-3,3)$.`,
  e: R`$\left|\det\begin{bmatrix}5&-3\\0&3\end{bmatrix}\right|=15$. 한 꼭짓점을 원점으로 옮긴 뒤 행렬식. 반으로 나누면 삼각형 넓이 7.5.`,
  r: "3.3 노트 p.1 Theorem 3.1" });
Q({ id: "ps33-02", ch: "3.3", kind: K, src: "probsol 3.3 (Lay 3.3 #23)",
  q: R`한 꼭짓점이 원점이고 인접한 꼭짓점이 $(1,0,-3)$, $(1,2,4)$, $(5,1,0)$인 평행육면체의 부피는?`,
  o: [R`$23$`, R`$-23$`, R`$46$`, R`$23/6$`], a: 0,
  h: R`세 벡터를 열로 하는 행렬식의 절댓값.`,
  e: R`$\det\begin{bmatrix}1&1&5\\0&2&1\\-3&4&0\end{bmatrix}=1(0-4)-1(0+3)+5(0+6)=23$. $23/6$은 사면체 부피.`,
  r: "3.3 노트 p.1 Theorem 3.1" });
Q({ id: "ps33-03", ch: "3.3", kind: K, src: "probsol 3.3 (Lay 3.3 #27)",
  q: R`$\mathbf b_1=(-2,3)$, $\mathbf b_2=(-2,5)$가 만드는 평행사변형 $S$를 $A=\begin{bmatrix}6&-3\\-3&2\end{bmatrix}$로 변환한 상의 넓이는?`,
  o: [R`$12$`, R`$4$`, R`$3$`, R`$7$`], a: 0,
  h: R`(상의 넓이) $=|\det A|\cdot$($S$의 넓이).`,
  e: R`$S$의 넓이 $=|-10+6|=4$, $\det A=12-9=3$ → $3\cdot4=12$.`,
  r: "3.3 노트 선형변환과 넓이" });
Q({ id: "ps33-04", ch: "3.3", kind: K, src: "probsol 3.3 (Lay 3.3 #31)",
  q: R`$A=\mathrm{diag}(a,b,c)$ ($a,b,c>0$)로 단위구를 변환한 타원체 $\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}\le1$의 부피는?`,
  o: [R`$\frac43\pi abc$`, R`$\frac43\pi$`, R`$abc$`, R`$\frac43\pi(a+b+c)$`], a: 0,
  h: R`부피는 $|\det A|$배.`,
  e: R`단위구 부피 $\frac43\pi$에 $|\det A|=abc$를 곱해 $\frac43\pi abc$.`,
  r: "3.3 노트 선형변환과 부피" });
})();
