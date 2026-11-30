/* Ch.1–3 벡터·행렬·행렬식 — 강의노트 1.1–3.3의 정의·정리·Exercises 기준 (답은 노트 정답 또는 sympy 검산) */
(function () {
const K = "노트";
const ox = (id, ch, src, a, q, h, e, r) => OX({ id, ch, kind: K, src, q, a, h, e, r });

/* ---------- 1.1–2 ---------- */
ox("c11-01", "1.1-2", "노트 개념 OX", true, R`0이 아닌 두 벡터의 내적이 0 ⇔ 두 벡터는 수직이다.`, R`$\mathbf a\cdot\mathbf b=\|\mathbf a\|\|\mathbf b\|\cos\gamma$.`,
  R`길이가 0이 아니면 $\cos\gamma=0$ ⇔ $\gamma=90°$. 노트 Theorem 1.2 (Orthogonality Criterion).`, "1.1–2 노트 p.7 Theorem 1.2");
ox("c11-02", "1.1-2", "노트 개념 OX", true, R`$|\mathbf a\cdot\mathbf b|\le\|\mathbf a\|\|\mathbf b\|$ (코시-슈바르츠 부등식)이다.`, R`$|\cos\gamma|\le1$.`,
  R`$|\mathbf a\cdot\mathbf b|=\|\mathbf a\|\|\mathbf b\||\cos\gamma|\le\|\mathbf a\|\|\mathbf b\|$. 등호는 두 벡터가 평행일 때. 2023 중간 1번에서 내적의 최솟값을 구할 때 쓴다.`, "1.1–2 노트 내적의 성질");
ox("c11-03", "1.1-2", "노트 개념 OX", false, R`$\mathbf b$ 위로의 $\mathbf a$의 사영은 $\dfrac{\mathbf a\cdot\mathbf b}{\|\mathbf b\|}\mathbf b$이다.`, R`단위벡터 $\mathbf b/\|\mathbf b\|$ 방향으로 길이 $\frac{\mathbf a\cdot\mathbf b}{\|\mathbf b\|}$.`,
  R`올바른 식은 $\mathrm{proj}_{\mathbf b}\mathbf a=\frac{\mathbf a\cdot\mathbf b}{\mathbf b\cdot\mathbf b}\mathbf b=\frac{\mathbf a\cdot\mathbf b}{\|\mathbf b\|^2}\mathbf b$. 분모가 길이의 **제곱**이다. $\frac{\mathbf a\cdot\mathbf b}{\|\mathbf b\|}$는 스칼라 사영(성분).`, "1.1–2 노트 사영");
ox("c11-04", "1.1-2", "노트 개념 OX", true, R`$\mathbf a\cdot\mathbf a=\|\mathbf a\|^2$이다.`, R`$\gamma=0$.`, R`내적 정의에서 $\mathbf b=\mathbf a$이면 $\cos0=1$ → $\|\mathbf a\|^2$.`, "1.1–2 노트 p.7 Length and Angle");
Q({ id: "p11-01", ch: "1.1-2", kind: K, src: "노트 1.1–2 Exercises 1",
  q: R`$\mathbf a=(4,0,3)$, $\mathbf b=(-2,1,5)$일 때 $\|\mathbf a\|$와 $2\mathbf a+5\mathbf b$는?`,
  o: [R`$5,\ (-2,5,31)$`, R`$7,\ (-2,5,31)$`, R`$5,\ (18,5,31)$`, R`$\sqrt{7},\ (2,5,31)$`], a: 0,
  h: R`성분별 계산.`,
  e: R`$\|\mathbf a\|=\sqrt{16+0+9}=5$. $2\mathbf a+5\mathbf b=(8-10,\ 0+5,\ 6+25)=(-2,5,31)$. 7은 성분을 그냥 더한 값.`,
  r: "1.1–2 노트 p.6 Problem 1" });
Q({ id: "p11-02", ch: "1.1-2", kind: K, src: "노트 1.1–2 Exercises 3-3)",
  q: R`$8\mathbf i-\mathbf j+4\mathbf k$와 같은 방향의 단위벡터는?`,
  o: [R`$\frac19(8,-1,4)$`, R`$\frac1{81}(8,-1,4)$`, R`$\frac1{11}(8,-1,4)$`, R`$(8,-1,4)$`], a: 0,
  h: R`$\mathbf v/\|\mathbf v\|$.`,
  e: R`$\|\mathbf v\|=\sqrt{64+1+16}=9$ → $\frac19(8,-1,4)$. 81은 제곱근을 안 한 것, 11은 성분의 합.`,
  r: "1.1–2 노트 p.6 Problem 3" });
Q({ id: "p11-03", ch: "1.1-2", kind: K, src: "노트 1.1–2 Exercises 4",
  q: R`1사분면에 있고 양의 $x$축과 $\pi/3$을 이루며 $\|\mathbf v\|=4$인 $\mathbf v$는?`,
  o: [R`$(2,\ 2\sqrt3)$`, R`$(2\sqrt3,\ 2)$`, R`$(1/2,\ \sqrt3/2)$`, R`$(4,\ 4\sqrt3)$`], a: 0,
  h: R`$\mathbf v=4(\cos\frac\pi3,\sin\frac\pi3)$.`,
  e: R`$4(1/2,\ \sqrt3/2)=(2,2\sqrt3)$. $(2\sqrt3,2)$는 $\pi/6$일 때.`,
  r: "1.1–2 노트 p.6 Problem 4" });

/* ---------- 1.3 ---------- */
ox("c13-01", "1.3", "노트 개념 OX", true, R`점 $(x_0,y_0,z_0)$에서 평면 $ax+by+cz=d$까지의 거리는 $\dfrac{|ax_0+by_0+cz_0-d|}{\sqrt{a^2+b^2+c^2}}$이다.`, R`법선 방향으로의 사영 길이.`,
  R`평면 위 한 점에서 그 점까지의 벡터를 법선 $\mathbf n$ 방향으로 사영한 길이. $\mathbb R^4$에서도 같은 공식 (2021 중간 1번).`, "1.3 노트 점과 평면 사이의 거리");
ox("c13-02", "1.3", "노트 Exercises", true, R`평행한 두 평면 $ax+by+cz=d_1$, $ax+by+cz=d_2$ 사이의 거리는 $\dfrac{|d_1-d_2|}{\sqrt{a^2+b^2+c^2}}$이다.`, R`한 평면 위 점에서 다른 평면까지 거리.`,
  R`첫 평면 위 점 $\mathbf p$에 대해 $\mathbf n\cdot\mathbf p=d_1$이므로 거리 $=|d_1-d_2|/\|\mathbf n\|$.`, "1.3 노트 p.8 Problem 4");
ox("c13-03", "1.3", "노트 개념 OX", true, R`두 평면이 평행 ⇔ 법선벡터가 서로 평행.`, R`평면의 방향은 법선이 정한다.`,
  R`법선이 상수배면 평행(또는 일치). 두 평면이 이루는 각도 법선벡터 사이의 각으로 구한다.`, "1.3 노트 평면");
Q({ id: "p13-01", ch: "1.3", kind: K, src: "노트 1.3 Exercises 1-2)",
  q: R`점 $(2,0,1)$을 지나고 직선 $x=3t,\ y=2-t,\ z=3+4t$에 수직인 평면은?`,
  o: [R`$3x-y+4z=10$`, R`$3x-y+4z=0$`, R`$2x+z=5$`, R`$3x+2y+3z=9$`], a: 0,
  h: R`직선의 방향벡터가 평면의 법선벡터.`,
  e: R`$\mathbf n=(3,-1,4)$ → $3(x-2)-(y-0)+4(z-1)=0$ → $3x-y+4z=10$. 검산: $6-0+4=10$ ✓.`,
  r: "1.3 노트 p.8 Problem 1" });
Q({ id: "p13-02", ch: "1.3", kind: K, src: "노트 1.3 Exercises 2",
  q: R`$(-3,1,0)$과 $(-1,5,6)$을 지나는 직선이 평면 $2x+y-z=-2$와 만나는 점은?`,
  o: [R`$(0,7,9)$`, R`$(-1,5,6)$`, R`$(1,9,12)$`, R`$(-2,3,3)$`], a: 0,
  h: R`직선 $(-3+2t,\ 1+4t,\ 6t)$를 대입.`,
  e: R`$2(-3+2t)+(1+4t)-6t=-2$ → $2t-5=-2$ → $t=3/2$ → $(0,7,9)$. 검산 $0+7-9=-2$ ✓.`,
  r: "1.3 노트 p.8 Problem 2" });
Q({ id: "p13-03", ch: "1.3", kind: K, src: "노트 1.3 Exercises 3",
  q: R`두 평면 $x+y+z=1$, $x+z=0$의 교선의 방향벡터는?`,
  o: [R`$(1,0,-1)$`, R`$(1,1,1)$`, R`$(1,0,1)$`, R`$(0,1,0)$`], a: 0,
  h: R`$\mathbf n_1\times\mathbf n_2$.`,
  e: R`$(1,1,1)\times(1,0,1)=(1\cdot1-1\cdot0,\ 1\cdot1-1\cdot1,\ 1\cdot0-1\cdot1)=(1,0,-1)$. 검산: 두 법선과 내적 0 ✓. 나머지는 법선벡터.`,
  r: "1.3 노트 p.8 Problem 3" });

/* ---------- 2.1–2 ---------- */
const T212 = [
  [true, R`$A^2$이 정의되면 $A$는 정사각행렬이다.`, R`$A$의 열 수 = 행 수.`],
  [false, R`$AB$와 $BA$가 정의되면 $A$와 $B$는 정사각행렬이다.`, R`$2\times3$과 $3\times2$이면 둘 다 정의되지만 정사각이 아니다.`],
  [true, R`$AB$와 $BA$가 정의되면 $AB$와 $BA$는 정사각행렬이다.`, R`$A$: $m\times n$, $B$: $n\times m$ → $AB$는 $m\times m$, $BA$는 $n\times n$.`],
  [false, R`$AB=B$이면 $A=I$이다.`, R`반례: $B=O$이면 아무 $A$나 된다. 소거법칙이 성립하지 않는다.`],
  [true, R`$B$의 1열과 3열이 같으면 $AB$의 1열과 3열도 같다.`, R`$AB$의 $j$열 $=A\mathbf b_j$.`],
  [false, R`$B$의 1행과 3행이 같으면 $AB$의 1행과 3행도 같다.`, R`$AB$의 행은 $A$의 행으로 결정된다. 같은 행을 원하면 $A$의 행이 같아야 한다.`],
  [true, R`$A$의 1행과 3행이 같으면 $AB$의 1행과 3행도 같다.`, R`$AB$의 $i$행 $=(A$의 $i$행$)B$.`]
];
T212.forEach(([a, q, e], i) => ox("c212-" + (i + 1), "2.1-2", "노트 2.1–2 Exercises 3-" + (i + 1) + ")", a, q, R`행렬곱 $AB$의 열은 $A\times$($B$의 열), 행은 ($A$의 행)$\times B$.`, e, "2.1–2 노트 p.12 Problem 3"));
ox("c212-8", "2.1-2", "노트 개념 OX", false, R`일반적으로 $AB=BA$이다.`, R`$\begin{bmatrix}0&1\\0&0\end{bmatrix}$과 $\begin{bmatrix}0&0\\1&0\end{bmatrix}$.`,
  R`행렬곱은 교환법칙이 성립하지 않는다. 위 예에서 $AB=\mathrm{diag}(1,0)$, $BA=\mathrm{diag}(0,1)$. 그래서 $(A+B)^2\ne A^2+2AB+B^2$.`, "2.1–2 노트 행렬곱의 성질");
ox("c212-9", "2.1-2", "노트 개념 OX", true, R`$(AB)^T=B^TA^T$이다.`, R`순서가 뒤집힌다.`, R`전치하면 곱의 순서가 바뀐다. 역행렬도 $(AB)^{-1}=B^{-1}A^{-1}$.`, "2.1–2 노트 전치의 성질");

/* ---------- 2.3 ---------- */
const T23 = [
  [true, R`선형변환은 특별한 종류의 함수이다.`, R`정의역의 각 벡터에 공역의 벡터 하나를 대응시키는 함수 중 덧셈과 스칼라배를 보존하는 것.`],
  [false, R`$A$가 $3\times5$ 행렬이고 $T(\mathbf x)=A\mathbf x$이면 $T$의 정의역은 $\mathbb R^3$이다.`, R`$\mathbf x$는 성분 5개 → 정의역 $\mathbb R^5$, 공역 $\mathbb R^3$.`],
  [false, R`$A$가 $m\times n$ 행렬이면 $\mathbf x\mapsto A\mathbf x$의 치역은 $\mathbb R^m$이다.`, R`치역은 $\mathrm{Col}A$이고 $\mathbb R^m$ 전체일 필요는 없다 (공역과 치역의 차이).`],
  [true, R`모든 ($\mathbb R^n\to\mathbb R^m$) 선형변환은 행렬변환이다.`, R`표준행렬 $[T(\mathbf e_1)\cdots T(\mathbf e_n)]$이 존재한다.`],
  [true, R`선형변환은 벡터의 덧셈과 스칼라배 연산을 보존한다.`, R`$T(\mathbf u+\mathbf v)=T(\mathbf u)+T(\mathbf v)$, $T(c\mathbf u)=cT(\mathbf u)$가 정의.`]
];
T23.forEach(([a, q, e], i) => ox("c23-" + (i + 1), "2.3", "노트 2.3 Exercises 3-" + (i + 1) + ")", a, q, R`정의역 = 입력 공간, 공역 = 출력이 사는 공간, 치역 = 실제로 나오는 출력 전체.`, e, "2.3 노트 p.8 Problem 3"));
ox("c23-6", "2.3", "노트 개념 OX", true, R`$T(\mathbf x)=A\mathbf x$가 일대일 ⇔ $A$의 열들이 선형독립 ⇔ $A\mathbf x=\mathbf 0$의 해가 $\mathbf 0$뿐.`, R`$T(\mathbf u)=T(\mathbf v)$ ⇔ $A(\mathbf u-\mathbf v)=\mathbf 0$.`,
  R`일대일은 '열 쪽' 조건(모든 열이 피벗열), 위로(onto)는 '행 쪽' 조건(모든 행에 피벗, 열이 $\mathbb R^m$ 생성).`, "2.3 노트 일대일·위로");
ox("c23-7", "2.3", "노트 개념 OX", true, R`선형변환은 항상 $T(\mathbf 0)=\mathbf 0$을 만족한다.`, R`$T(0\mathbf u)=0T(\mathbf u)$.`,
  R`그래서 $T(\mathbf x)=A\mathbf x+\mathbf b$ ($\mathbf b\ne\mathbf 0$, 평행이동)은 선형변환이 아니다.`, "2.3 노트 선형변환의 성질");
Q({ id: "p23-01", ch: "2.3", kind: K, src: "노트 2.3 Exercises 1-1)",
  q: R`$T(x_1,x_2,x_3,x_4)=(0,\ x_1+x_2,\ x_2+x_3,\ x_3+x_4)$의 표준행렬의 2행은?`,
  o: [R`$(1,1,0,0)$`, R`$(0,1,1,0)$`, R`$(0,0,0,0)$`, R`$(1,0,0,0)$`], a: 0,
  h: R`$i$행 = 출력의 $i$번째 성분식의 계수.`,
  e: R`표준행렬 $\begin{bmatrix}0&0&0&0\\1&1&0&0\\0&1&1&0\\0&0&1&1\end{bmatrix}$. 2행은 $x_1+x_2$의 계수 $(1,1,0,0)$.`,
  r: "2.3 노트 p.8 Problem 1" });

/* ---------- 2.4–2.5 ---------- */
const T24 = [
  ["2.4", "노트 2.4 Exercises 2-1)", true, R`첨가행렬에 기본행연산을 해도 연립방정식의 해집합은 바뀌지 않는다.`, R`기본행연산은 모두 되돌릴 수 있는(가역) 연산.`, "2.4 노트 p.12 Problem 2"],
  ["2.4", "노트 2.4 Exercises 2-2)", false, R`행의 개수가 같은 두 행렬은 행동치(row equivalent)이다.`, R`행동치 = 기본행연산으로 서로 바꿀 수 있음. 크기만 같아서는 안 된다 (예: $I$와 $O$).`, "2.4 노트 p.12 Problem 2"],
  ["2.4", "노트 2.4 Exercises 2-3)", false, R`해가 없는(inconsistent) 시스템은 해가 둘 이상이다.`, R`inconsistent = 해가 0개.`, "2.4 노트 p.12 Problem 2"],
  ["2.4", "노트 2.4 Exercises 2-4)", true, R`미지수 3개, 식 3개인 시스템의 계수행렬이 모든 열에 피벗을 가지면 모든 $A\mathbf x=\mathbf b$는 유일한 해를 갖는다.`, R`정사각에서 모든 열 피벗 → 모든 행에도 피벗 → 가역.`, "2.4 노트 p.12 Problem 2"],
  ["2.5", "노트 2.5 Exercises 3-1)", false, R`첨가행렬의 사다리꼴에 $[0\ 0\ 0\ 5\,|\,0]$ 행이 있으면 그 시스템은 inconsistent이다.`, R`이 행은 $5x_4=0$이라 모순이 아니다. 모순은 $[0\cdots0\,|\,b]$ ($b\ne0$).`, "2.5 노트 p.11 Problem 3"],
  ["2.5", "노트 2.5 Exercises 3-2)", false, R`자유변수가 있으면 해집합은 해를 많이 포함한다.`, R`해가 아예 없을 수도 있다 (inconsistent이면 0개).`, "2.5 노트 p.11 Problem 3"],
  ["2.5", "노트 2.5 Exercises 3-3)", true, R`계수행렬 $A$의 모든 행에 피벗이 있으면 모든 $A\mathbf x=\mathbf b$는 해를 갖는다.`, R`모든 행에 피벗이면 $[0\cdots0\,|\,b]$ 행이 생길 수 없다.`, "2.5 노트 p.11 Problem 3"],
  ["2.5", "노트 개념 OX", true, R`어떤 행렬이든 기약사다리꼴(RREF)은 유일하다.`, R`사다리꼴은 여러 개지만 기약사다리꼴은 하나.`, "2.5 노트 기약사다리꼴의 유일성"]
];
T24.forEach(([ch, src, a, q, e, r], i) => ox("c245-" + (i + 1), ch, src, a, q, R`해의 존재는 마지막 열(우변)에 피벗이 있는지, 유일성은 자유변수가 있는지로 판단.`, e, r));
Q({ id: "p25-01", ch: "2.5", kind: K, src: "노트 2.5 Exercises 1-1)",
  q: R`$\left[\begin{array}{cc|c}2&3&h\\4&6&7\end{array}\right]$가 consistent한 시스템의 첨가행렬이 되는 $h$는?`,
  o: [R`$h=3.5$`, R`$h\ne3.5$`, R`$h=7$`, R`모든 $h$`], a: 0,
  h: R`R2 − 2R1 후 마지막 행이 $[0\ 0\,|\,7-2h]$.`,
  e: R`$[0\ 0\,|\,7-2h]$에서 $7-2h=0$이어야 모순이 없다 → $h=3.5$. 그 외에는 $0=$ (0이 아닌 수)라 해가 없다.`,
  r: "2.5 노트 p.11 Problem 1" });
Q({ id: "p25-02", ch: "2.5", kind: K, src: "노트 2.5 Exercises 1-2) (연습)",
  q: R`$\left[\begin{array}{cc|c}1&-3&-2\\5&h&-7\end{array}\right]$가 consistent한 시스템이 되는 $h$의 조건은?`,
  o: [R`$h\ne-15$일 때만`, R`모든 $h$에서 consistent`, R`$h=-15$일 때만`, R`$h=3$일 때만`], a: 0,
  h: R`R2 − 5R1 → $[0\ \ h+15\,|\,3]$. $h=-15$이면?`,
  e: R`R2 − 5R1 → $[0\ \ h+15\,|\,3]$. $h\ne-15$면 피벗이 생겨 해가 유일하게 존재. $h=-15$면 $[0\ 0\,|\,3]$ → $0=3$ 모순 → inconsistent.`,
  r: "2.5 노트 p.11 Problem 1" });

/* ---------- 2.6 ---------- */
ox("c26-01", "2.6", "노트 개념 OX", true, R`가역행렬의 역행렬은 유일하다.`, R`$B=BI=B(AC)=(BA)C=C$.`, R`역행렬이 둘 $B,C$라면 위 계산으로 $B=C$.`, "2.6 노트 p.1 Theorem 2.1");
ox("c26-02", "2.6", "노트 개념 OX", true, R`$A$가 가역이면 모든 $\mathbf b$에 대해 $A\mathbf x=\mathbf b$의 해는 $\mathbf x=A^{-1}\mathbf b$ 하나뿐이다.`, R`존재: 대입. 유일: 양변에 $A^{-1}$.`, R`$A(A^{-1}\mathbf b)=\mathbf b$ (존재), $A\mathbf u=\mathbf b$면 $\mathbf u=A^{-1}\mathbf b$ (유일).`, "2.6 노트 p.2 Theorem 2.2");
ox("c26-03", "2.6", "노트 개념 OX", false, R`$A,B$가 가역이면 $(AB)^{-1}=A^{-1}B^{-1}$이다.`, R`$(AB)(B^{-1}A^{-1})=?$`, R`올바른 식은 $(AB)^{-1}=B^{-1}A^{-1}$ (순서가 바뀜). 양말 신고 신발 신기 → 벗을 땐 신발 먼저.`, "2.6 노트 p.2 Theorem 2.3");
ox("c26-04", "2.6", "노트 개념 OX", true, R`$k\ne0$이면 $(kA)^{-1}=\frac1kA^{-1}$이다.`, R`$(kA)(\frac1kA^{-1})=I$.`, R`노트 Theorem 2.3-1).`, "2.6 노트 p.2 Theorem 2.3");
ox("c26-05", "2.6", "노트 개념 OX", true, R`$n\times n$ 행렬 $A$가 가역 ⇔ $A$가 $I_n$과 행동치이고, 이때 $A$를 $I_n$으로 만드는 행연산을 $I_n$에 하면 $A^{-1}$이 된다.`, R`$[A\,|\,I]\sim[I\,|\,A^{-1}]$.`, R`역행렬 알고리즘의 근거. $A$가 $I$로 안 줄어들면(영행 생김) 가역이 아니다.`, "2.6 노트 p.4 Theorem 2.4");
ox("c26-06", "2.6", "노트 개념 OX", true, R`정사각행렬 $A,B$에 대해 $AB=I$이면 $A$와 $B$ 모두 가역이고 $B=A^{-1}$이다.`, R`정사각이면 한쪽 역행렬로 충분.`, R`IMT의 결과. 직사각행렬에서는 성립하지 않는다 (예: $Q^TQ=I$이지만 $QQ^T\ne I$).`, "2.6 노트 p.6 Theorem 2.5 아래");
ox("c26-07", "2.6", "노트 Exercises", true, R`삼각행렬이 가역 ⇔ 모든 대각성분이 0이 아니다.`, R`삼각행렬의 행렬식 = 대각성분의 곱.`, R`대각성분 중 0이 있으면 $\det=0$, 없으면 $\ne0$. 또한 가역 하삼각행렬의 역행렬은 하삼각이다 (Problem 5).`, "2.6 노트 p.8 Problem 3, 5");
Q({ id: "p26-01", ch: "2.6", kind: K, src: "노트 2.6 Exercises 2-2)",
  q: R`$A=\begin{bmatrix}1&0&0&0\\-1/2&1&0&0\\0&-2/3&1&0\\0&0&-3/4&1\end{bmatrix}$의 역행렬의 $(4,1)$ 성분은?`,
  o: [R`$1/4$`, R`$-1/4$`, R`$0$`, R`$1/24$`], a: 0,
  h: R`하삼각 역행렬도 하삼각. 대각 아래를 차례로 소거해 보자.`,
  e: R`$A^{-1}=\begin{bmatrix}1&0&0&0\\1/2&1&0&0\\1/3&2/3&1&0\\1/4&1/2&3/4&1\end{bmatrix}$. $(4,1)$ 성분 $=\frac12\cdot\frac23\cdot\frac34=\frac14$. 부호만 바꾸면 되는 건 $(i+1,i)$ 성분뿐이다.`,
  r: "2.6 노트 p.8 Problem 2" });
Q({ id: "p26-02", ch: "2.6", kind: K, src: "노트 2.6 Exercises 2-1)",
  q: R`$A=\begin{bmatrix}0&0&0&1\\2&0&2&0\\0&3&0&0\\4&0&0&0\end{bmatrix}$의 역행렬의 첫 행은?`,
  o: [R`$(0,\ 0,\ 0,\ 1/4)$`, R`$(0,\ 0,\ 0,\ 1)$`, R`$(1/4,\ 0,\ 0,\ 0)$`, R`$(0,\ 1/2,\ 0,\ 0)$`], a: 0,
  h: R`$A^{-1}A=I$의 첫 행: $(r_1,r_2,r_3,r_4)A=(1,0,0,0)$.`,
  e: R`$A^{-1}=\begin{bmatrix}0&0&0&1/4\\0&0&1/3&0\\0&1/2&0&-1/4\\1&0&0&0\end{bmatrix}$ (sympy 검산). 첫 행 $(0,0,0,1/4)$: $A$의 4행 $(4,0,0,0)$의 1/4이 $\mathbf e_1^T$를 만든다. 2024 중간 13번에서도 쓰인 행렬.`,
  r: "2.6 노트 p.8 Problem 2" });

/* ---------- 2.7–8 ---------- */
ox("c278-01", "2.7-8", "노트 개념 OX", true, R`행 교환 없이 소거가 되면 $A=LU$이고, $L$은 대각성분이 1인 하삼각행렬이며 대각 아래에 소거 배수 $\ell_{ij}$가 들어간다.`, R`R$i$ ← R$i$ − $\ell_{ij}$R$j$.`,
  R`노트 Theorem 2.1. $L$의 성분은 **뺀 배수 그대로** (부호를 바꾸지 않음). 기본행렬 $E$의 성분은 $-\ell_{ij}$.`, "2.7–8 노트 p.6 Theorem 2.1");
ox("c278-02", "2.7-8", "노트 개념 OX", true, R`$A=L_1D_1U_1=L_2D_2U_2$ ($L$: 단위 하삼각, $U$: 단위 상삼각, $D$: 0 없는 대각)이면 $L_1=L_2$, $D_1=D_2$, $U_1=U_2$이다.`, R`$LDU$ 분해의 유일성.`,
  R`노트 Theorem 2.2. 대각 1 조건이 있어야 유일하다.`, "2.7–8 노트 p.9 Theorem 2.2");
ox("c278-03", "2.7-8", "노트 개념 OX", true, R`가역행렬이면 행을 재배열하는 순열행렬 $P$가 있어 $PA=LU$로 분해할 수 있다.`, R`피벗 자리에 0이 오면 행 교환.`,
  R`노트 Theorem 2.3. $A\mathbf x=\mathbf b$는 $LU\mathbf x=P\mathbf b$로 풀면 된다 (2024 중간 8번).`, "2.7–8 노트 p.9 Theorem 2.3");
ox("c278-04", "2.7-8", "노트 개념 OX", true, R`블록 대각행렬 $\begin{bmatrix}A_{11}&0\\0&A_{22}\end{bmatrix}$의 역행렬은 $\begin{bmatrix}A_{11}^{-1}&0\\0&A_{22}^{-1}\end{bmatrix}$이다.`, R`블록별로 곱해 보자.`, R`각 블록이 가역이면 블록별 역행렬. 2023 중간 7번.`, "2.7–8 노트 블록행렬의 역행렬");

/* ---------- 3.1–3.3 ---------- */
ox("c31-01", "3.1-2", "노트 개념 OX", true, R`정사각행렬 $A$가 가역 ⇔ $\det A\ne0$.`, R`IMT 9).`, R`노트 Theorem 3.1.`, "3.1–2 노트 p.7 Theorem 3.1");
ox("c31-02", "3.1-2", "노트 개념 OX", false, R`두 행을 교환하면 행렬식은 변하지 않는다.`, R`$\det\begin{bmatrix}0&1\\1&0\end{bmatrix}$.`,
  R`행 교환 → 부호가 바뀐다. 행 교체(한 행에 다른 행의 배수 더하기) → 변하지 않음. 한 행에 $k$배 → $k$배.`, "3.1–2 노트 행연산과 행렬식");
ox("c31-03", "3.1-2", "노트 개념 OX", false, R`$n\times n$ 행렬에서 $\det(kA)=k\det A$이다.`, R`모든 행이 $k$배.`, R`$n$개의 행이 모두 $k$배 → $\det(kA)=k^n\det A$. 기출 단골 (2023 중간 9번, 2025 중간 9번).`, "3.1–2 노트 행렬식의 성질");
ox("c31-04", "3.1-2", "노트 개념 OX", true, R`$\det(AB)=\det A\det B$, $\det A^T=\det A$, $\det A^{-1}=1/\det A$이다.`, R`곱셈 성질.`, R`세 성질 모두 성립. 주의: $\det(A+B)\ne\det A+\det B$.`, "3.1–2 노트 행렬식의 성질");
ox("c31-05", "3.1-2", "노트 개념 OX", true, R`행렬식 보조정리: $A$가 가역이면 $\det(A+UV^T)=\det A\cdot\det(I_k+V^TA^{-1}U)$.`, R`$k=1$이면 $\det(A+\mathbf u\mathbf v^T)=\det A(1+\mathbf v^TA^{-1}\mathbf u)$.`,
  R`노트 Theorem 3.2 (Matrix Determinant Lemma). 2024 중간 13번이 이 정리를 쓴다.`, "3.1–2 노트 p.8 Theorem 3.2");
ox("c33-01", "3.3", "노트 개념 OX", true, R`$2\times2$ 행렬의 두 열(또는 행)이 만드는 평행사변형의 넓이는 $|\det A|$이다.`, R`$3\times3$이면 평행육면체의 부피.`, R`노트 Theorem 3.1. 삼각형이면 그 절반.`, "3.3 노트 p.1 Theorem 3.1");
ox("c33-02", "3.3", "노트 개념 OX", true, R`크래머 공식: $\det A\ne0$이면 $x_i=\dfrac{\det A_i(\mathbf b)}{\det A}$ ($A_i(\mathbf b)$: $A$의 $i$열을 $\mathbf b$로 바꾼 행렬).`, R`열 하나만 바꾼다.`, R`노트 Theorem 3.2. 행이 아니라 **열**을 $\mathbf b$로 바꾼다.`, "3.3 노트 p.3 Theorem 3.2");
ox("c33-03", "3.3", "노트 개념 OX", true, R`$A^{-1}=\dfrac{1}{\det A}\mathrm{adj}\,A$이고 $\mathrm{adj}\,A$는 여인자 행렬의 **전치**이다.`, R`$(i,j)$ 성분에 $C_{ji}$.`, R`노트 Theorem 3.3. 전치를 빼먹는 실수가 많다.`, "3.3 노트 p.4 Theorem 3.3");
ox("c33-04", "3.3", "노트 Exercises", false, R`$\det\begin{bmatrix}A&B\\C&D\end{bmatrix}=\det A\det D-\det B\det C$가 항상 성립한다.`, R`$2\times2$ 공식을 블록에 그대로 쓸 수 있을까?`,
  R`노트 Exercises 2-2)가 반례를 찾으라고 한 식. $C=0$일 때만 $\det A\det D$로 간단해진다.`, "3.3 노트 p.5 Problem 2");
Q({ id: "p31-01", ch: "3.1-2", kind: K, src: "노트 3.1–2 Exercises 1-1)",
  q: R`$\det\begin{bmatrix}3&0&4\\2&3&2\\0&5&-1\end{bmatrix}$은?`,
  o: [R`$1$`, R`$-1$`, R`$-79$`, R`$41$`], a: 0,
  h: R`1행 전개: $3\begin{vmatrix}3&2\\5&-1\end{vmatrix}+4\begin{vmatrix}2&3\\0&5\end{vmatrix}$.`,
  e: R`$3(-3-10)-0+4(10-0)=-39+40=1$. 2열로 전개해도 같은 값 (노트 문제의 요구).`,
  r: "3.1–2 노트 p.9 Problem 1" });
Q({ id: "p31-02", ch: "3.1-2", kind: K, src: "노트 3.1–2 Exercises 2-1)",
  q: R`$\det\begin{bmatrix}4&0&0&5\\1&7&2&-5\\3&0&0&0\\8&3&1&7\end{bmatrix}$은?`,
  o: [R`$15$`, R`$-15$`, R`$45$`, R`$0$`], a: 0,
  h: R`0이 가장 많은 3행으로 전개.`,
  e: R`3행: $3\cdot(-1)^{3+1}\begin{vmatrix}0&0&5\\7&2&-5\\3&1&7\end{vmatrix}=3\cdot5\begin{vmatrix}7&2\\3&1\end{vmatrix}=3\cdot5\cdot1=15$.`,
  r: "3.1–2 노트 p.9 Problem 2" });
Q({ id: "p33-01", ch: "3.3", kind: K, src: "노트 3.3 Exercises 1-1)",
  q: R`꼭짓점이 $(0,0),(5,2),(6,4),(11,6)$인 평행사변형의 넓이는?`,
  o: [R`$8$`, R`$4$`, R`$16$`, R`$32$`], a: 0,
  h: R`원점에서 나가는 두 변 $(5,2)$, $(6,4)$의 행렬식.`,
  e: R`$\left|\det\begin{bmatrix}5&6\\2&4\end{bmatrix}\right|=|20-12|=8$. 삼각형이라고 생각해 반으로 나누면 4.`,
  r: "3.3 노트 p.5 Problem 1, p.1 Theorem 3.1" });
Q({ id: "p33-02", ch: "3.3", kind: K, src: "연습 (노트 3.3 크래머 공식)",
  q: R`크래머 공식으로 $3x_1-2x_2=6,\ -5x_1+4x_2=8$의 $x_1$을 구하면?`,
  o: [R`$20$`, R`$27$`, R`$-20$`, R`$40$`], a: 0,
  h: R`$x_1=\det\begin{bmatrix}6&-2\\8&4\end{bmatrix}/\det A$.`,
  e: R`$\det A=12-10=2$. $\det A_1(\mathbf b)=24+16=40$ → $x_1=20$. ($x_2=\det\begin{bmatrix}3&6\\-5&8\end{bmatrix}/2=54/2=27$.) 검산: $60-54=6$ ✓.`,
  r: "3.3 노트 p.3 Theorem 3.2" });
})();
