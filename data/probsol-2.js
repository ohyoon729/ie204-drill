/* probsol (2) — Lay 4.1·4.4·4.7·5.8·6.3·6.4, Strang 9장(복소행렬), Stewart 12.4 페이지에서 고른 문제. 답은 직접 풀고 sympy로 검산 */
(function () {
const K = "probsol";
const ox = (id, ch, src, a, q, h, e, r) => OX({ id, ch, kind: K, src, q, a, h, e, r });

/* ---------- 4.1–2 (Lay 4.1) ---------- */
Q({ id: "ps41-01", ch: "4.1-2", kind: K, cat: "개념", src: "probsol 4.1–2 (Lay 4.1 #5–8)",
  q: R`다음 중 $\mathbb P_n$ (차수 $n$ 이하 다항식 공간)의 부분공간인 것은?`,
  o: [R`$\mathbf p(0)=0$인 다항식 전체`, R`$\mathbf p(t)=a+t^2$ 꼴의 다항식 전체`, R`계수가 정수인 차수 3 이하 다항식 전체`, R`$\mathbf p(0)=1$인 다항식 전체`], a: 0,
  h: R`영다항식이 들어 있는지, 실수배(예: 1/2배)에 닫혀 있는지.`,
  e: R`$\mathbf p(0)=0$: 영다항식 포함, $(\mathbf p+\mathbf q)(0)=0$, $(c\mathbf p)(0)=0$ → 부분공간.
$a+t^2$: $t^2$ 계수가 항상 1이라 영다항식이 없다. 정수 계수: $\frac12\mathbf p$가 정수 계수가 아니라 스칼라배에 닫혀 있지 않다. $\mathbf p(0)=1$: 영다항식 없음.`,
  r: "4.1–2 노트 p.2 Def 4.2" });
Q({ id: "ps41-02", ch: "4.1-2", kind: K, src: "probsol 4.1–2 (Lay 4.1 #13–14)",
  q: R`$\mathbf v_1=(1,0,-1)$, $\mathbf v_2=(2,1,3)$, $\mathbf v_3=(4,2,6)$일 때 $\mathrm{Span}\{\mathbf v_1,\mathbf v_2,\mathbf v_3\}$에 속하는 벡터는?`,
  o: [R`$(3,1,2)$`, R`$(8,4,7)$`, R`$(1,1,1)$`, R`$(0,0,1)$`], a: 0,
  h: R`$\mathbf v_3=2\mathbf v_2$라 사실상 $\mathrm{Span}\{\mathbf v_1,\mathbf v_2\}$. $c_1\mathbf v_1+c_2\mathbf v_2$의 둘째 성분은 $c_2$.`,
  e: R`$(3,1,2)$: $c_2=1$, $c_1+2=3$ → $c_1=1$, 셋째 $-1+3=2$ ✓ (#13c, 속함).
$(8,4,7)$: $c_2=4$, $c_1=0$, 셋째 $0+12=12\ne7$ ✗ (#14, 속하지 않음). 나머지도 같은 방식으로 모순.
참고 #13a, b: $\{\mathbf v_1,\mathbf v_2,\mathbf v_3\}$ 자체에는 벡터가 3개뿐이지만 Span에는 무수히 많다.`,
  r: "4.1–2 노트 p.3 Span" });
Q({ id: "ps41-03", ch: "4.1-2", kind: K, cat: "개념", src: "probsol 4.1–2 (Lay 4.1 #15–18)",
  q: R`$a,b,c$가 임의의 실수일 때, 다음 중 **벡터공간이 아닌** 것은?`,
  o: [R`$\{(3a+b,\ 4,\ a-5b)\}$`, R`$\{(a-b,\ b-c,\ c-a,\ b)\}$`, R`$\{(4a+3b,\ 0,\ a+b+c,\ c-2a)\}$`, R`$\{(2t,\ 0,\ -t)\}$`], a: 0,
  h: R`상수가 섞인 성분이 있으면 영벡터를 만들 수 없다.`,
  e: R`둘째 성분이 항상 4라 영벡터가 없다 → 벡터공간 아님 (#15).
나머지는 모두 계수 벡터들의 Span으로 쓸 수 있다: 예 $(a-b,b-c,c-a,b)=a(1,0,-1,0)+b(-1,1,0,1)+c(0,-1,1,0)$.`,
  r: "4.1–2 노트 p.3 Theorem 4.1" });

/* ---------- 4.3–4 (Lay 4.4 좌표계) ---------- */
Q({ id: "ps43-01", ch: "4.3-4", kind: K, src: "probsol 4.3–4 (Lay 4.4 #11)",
  q: R`$\mathcal B=\{(3,-5),\ (-4,6)\}$, $\mathbf x=(2,-6)$일 때 $[\mathbf x]_{\mathcal B}$는?`,
  o: [R`$(6,\ 4)$`, R`$(4,\ 6)$`, R`$(2,\ -6)$`, R`$(-6,\ -4)$`], a: 0,
  h: R`$P_{\mathcal B}=\begin{bmatrix}3&-4\\-5&6\end{bmatrix}$, $[\mathbf x]_{\mathcal B}=P_{\mathcal B}^{-1}\mathbf x$. $\det P_{\mathcal B}=-2$.`,
  e: R`$P_{\mathcal B}^{-1}=-\frac12\begin{bmatrix}6&4\\5&3\end{bmatrix}$ → $-\frac12(12-24,\ 10-18)=(6,4)$.
검산: $6(3,-5)+4(-4,6)=(2,-6)$ ✓.`,
  r: "4.3–4 노트 p.1 좌표벡터" });
Q({ id: "ps43-02", ch: "4.3-4", kind: K, src: "probsol 4.3–4 (Lay 4.4 #12)",
  q: R`$\mathcal B=\{(4,5),\ (6,7)\}$, $\mathbf x=(2,0)$일 때 $[\mathbf x]_{\mathcal B}$는?`,
  o: [R`$(-7,\ 5)$`, R`$(7,\ -5)$`, R`$(5,\ -7)$`, R`$(-3.5,\ 2.5)$`], a: 0,
  h: R`$\det\begin{bmatrix}4&6\\5&7\end{bmatrix}=-2$.`,
  e: R`$P^{-1}=-\frac12\begin{bmatrix}7&-6\\-5&4\end{bmatrix}$ → $-\frac12(14,\ -10)=(-7,5)$. 검산: $-7(4,5)+5(6,7)=(2,0)$ ✓. $(-3.5,2.5)$는 마지막에 2를 곱하지 않은 값.`,
  r: "4.3–4 노트 p.1 좌표벡터" });
Q({ id: "ps43-03", ch: "4.3-4", kind: K, src: "probsol 4.3–4 (Lay 4.4 #13)",
  q: R`$\mathbb P_2$의 기저 $\mathcal B=\{1+t^2,\ t+t^2,\ 1+2t+t^2\}$에 대한 $\mathbf p(t)=1+4t+7t^2$의 좌표벡터는?`,
  o: [R`$(2,\ 6,\ -1)$`, R`$(1,\ 4,\ 7)$`, R`$(-1,\ 6,\ 2)$`, R`$(2,\ 4,\ 1)$`], a: 0,
  h: R`상수항: $c_1+c_3=1$, $t$: $c_2+2c_3=4$, $t^2$: $c_1+c_2+c_3=7$.`,
  e: R`첫 식과 셋째 식을 빼면 $c_2=6$ → $c_3=-1$ → $c_1=2$. 검산: $2(1+t^2)+6(t+t^2)-(1+2t+t^2)=1+4t+7t^2$ ✓. $(1,4,7)$은 표준기저 좌표.`,
  r: "4.3–4 노트 p.1 좌표벡터" });
const T44 = [
  ["15a", true, R`$\mathbf x\in V$이고 $\mathcal B$가 $n$개의 벡터로 이루어져 있으면 $[\mathbf x]_{\mathcal B}$는 $\mathbb R^n$의 벡터이다.`, R`좌표는 기저 벡터마다 하나씩, $n$개.`],
  ["15b", false, R`$P_{\mathcal B}$가 좌표변환 행렬이면 모든 $\mathbf x$에 대해 $[\mathbf x]_{\mathcal B}=P_{\mathcal B}\mathbf x$이다.`, R`관계는 $\mathbf x=P_{\mathcal B}[\mathbf x]_{\mathcal B}$이고 $[\mathbf x]_{\mathcal B}=P_{\mathcal B}^{-1}\mathbf x$.`],
  ["15c", false, R`$\mathbb P_3$와 $\mathbb R^3$는 동형(isomorphic)이다.`, R`$\mathbb P_3$의 기저 $\{1,t,t^2,t^3\}$은 4개 → $\mathbb R^4$와 동형.`],
  ["16a", true, R`$\mathcal B$가 $\mathbb R^n$의 표준기저이면 $\mathbf x$의 $\mathcal B$-좌표벡터는 $\mathbf x$ 자신이다.`, R`$\mathbf x=x_1\mathbf e_1+\dots+x_n\mathbf e_n$.`],
  ["16b", false, R`대응 $[\mathbf x]_{\mathcal B}\mapsto\mathbf x$를 좌표사상(coordinate mapping)이라 한다.`, R`좌표사상은 반대 방향 $\mathbf x\mapsto[\mathbf x]_{\mathcal B}$이다.`],
  ["16c", true, R`어떤 경우에는 $\mathbb R^3$ 안의 평면이 $\mathbb R^2$와 동형일 수 있다.`, R`원점을 지나는 평면은 2차원 부분공간이라 기저 2개로 좌표를 붙이면 $\mathbb R^2$와 동형.`]
];
T44.forEach(([n, a, q, e], i) => ox("ps43-t" + (i + 1), "4.3-4", "probsol 4.3–4 (Lay 4.4 #" + n + ")", a, q, R`$\mathbf x=P_{\mathcal B}[\mathbf x]_{\mathcal B}$의 방향을 기억하자.`, e, "4.3–4 노트 p.1 좌표계"));

/* ---------- 4.5 (Lay 4.7) ---------- */
Q({ id: "ps45-01", ch: "4.5", kind: K, src: "probsol 4.5 (Lay 4.7 #5)",
  q: R`$\mathbf a_1=4\mathbf b_1-\mathbf b_2$, $\mathbf a_2=-\mathbf b_1+\mathbf b_2+\mathbf b_3$, $\mathbf a_3=\mathbf b_2-2\mathbf b_3$이고 $\mathbf x=3\mathbf a_1+4\mathbf a_2+\mathbf a_3$일 때 $[\mathbf x]_{\mathcal B}$는?`,
  o: [R`$(8,\ 2,\ 2)$`, R`$(8,\ 2,\ 1)$`, R`$(3,\ 4,\ 1)$`, R`$(12,\ -4,\ -2)$`], a: 0,
  h: R`$P(\mathcal A;\mathcal B)$의 열 = 각 식의 계수.`,
  e: R`$P=\begin{bmatrix}4&-1&0\\-1&1&1\\0&1&-2\end{bmatrix}$, $P(3,4,1)=(12-4,\ -3+4+1,\ 4-2)=(8,2,2)$.
2022 기말 1번은 $\mathbf a_3=\mathbf b_2-3\mathbf b_3$라 $(8,2,1)$이었다. 숫자 하나만 바뀐 변형이니 주의.`,
  r: "4.5 노트 p.2 Theorem 4.1" });
Q({ id: "ps45-02", ch: "4.5", kind: K, src: "probsol 4.5 (Lay 4.7 #6)",
  q: R`$\mathbf f_1=2\mathbf d_1-\mathbf d_2+\mathbf d_3$, $\mathbf f_2=3\mathbf d_2+\mathbf d_3$, $\mathbf f_3=-3\mathbf d_1+2\mathbf d_3$이고 $\mathbf x=\mathbf f_1-2\mathbf f_2+2\mathbf f_3$일 때 $[\mathbf x]_{\mathcal D}$는?`,
  o: [R`$(-4,\ -7,\ 3)$`, R`$(1,\ -2,\ 2)$`, R`$(-4,\ 7,\ 3)$`, R`$(2,\ -7,\ -1)$`], a: 0,
  h: R`$P(\mathcal F;\mathcal D)=\begin{bmatrix}2&0&-3\\-1&3&0\\1&1&2\end{bmatrix}$.`,
  e: R`$P(1,-2,2)=(2+0-6,\ -1-6+0,\ 1-2+4)=(-4,-7,3)$.`,
  r: "4.5 노트 p.2 Theorem 4.1" });
Q({ id: "ps45-03", ch: "4.5", kind: K, src: "probsol 4.5 (Lay 4.7 #7)",
  q: R`$\mathbf b_1=(7,5)$, $\mathbf b_2=(-3,-1)$, $\mathbf c_1=(1,-5)$, $\mathbf c_2=(-2,2)$일 때 $P(\mathcal B;\mathcal C)$는?`,
  o: [R`$\begin{bmatrix}-3&1\\-5&2\end{bmatrix}$`, R`$\begin{bmatrix}-2&1\\-5&3\end{bmatrix}$`, R`$\begin{bmatrix}-3&-5\\1&2\end{bmatrix}$`, R`$\begin{bmatrix}7&-3\\5&-1\end{bmatrix}$`], a: 0,
  h: R`$[\mathbf c_1\ \mathbf c_2\,|\,\mathbf b_1\ \mathbf b_2]\sim[I\,|\,P]$.`,
  e: R`행축약 결과 $P(\mathcal B;\mathcal C)=\begin{bmatrix}-3&1\\-5&2\end{bmatrix}$. 검산: $-3\mathbf c_1-5\mathbf c_2=(-3+10,\ 15-10)=(7,5)=\mathbf b_1$ ✓.
$\begin{bmatrix}-2&1\\-5&3\end{bmatrix}$은 역행렬 $P(\mathcal C;\mathcal B)$.`,
  r: "4.5 노트 p.2 Example 2" });
Q({ id: "ps45-04", ch: "4.5", kind: K, cat: "개념", src: "probsol 4.5 (Lay 4.7 #3)",
  q: R`$\mathcal U=\{\mathbf u_1,\mathbf u_2\}$, $\mathcal W=\{\mathbf w_1,\mathbf w_2\}$가 기저이고 $P$의 열이 $[\mathbf u_1]_{\mathcal W}$, $[\mathbf u_2]_{\mathcal W}$일 때 $P$가 만족하는 식은?`,
  o: [R`$[\mathbf x]_{\mathcal W}=P[\mathbf x]_{\mathcal U}$`, R`$[\mathbf x]_{\mathcal U}=P[\mathbf x]_{\mathcal W}$`, R`$\mathbf x=P[\mathbf x]_{\mathcal W}$`, R`$[\mathbf x]_{\mathcal U}=P^T[\mathbf x]_{\mathcal W}$`], a: 0,
  h: R`열이 $\mathcal W$-좌표 → 출력이 $\mathcal W$-좌표.`,
  e: R`$P=P(\mathcal U;\mathcal W)$는 $\mathcal U$-좌표를 넣으면 $\mathcal W$-좌표가 나온다. $\mathbf x=\mathbf u_1$, 즉 $[\mathbf x]_{\mathcal U}=\mathbf e_1$을 넣으면 $P\mathbf e_1=[\mathbf u_1]_{\mathcal W}$ ✓.`,
  r: "4.5 노트 p.2 Theorem 4.1" });

/* ---------- 5.1 (Lay 6.3) ---------- */
Q({ id: "ps51-01", ch: "5.1", kind: K, src: "probsol 5.1 (Lay 6.3 #17)",
  q: R`$\mathbf y=(4,8,1)$, $\mathbf u_1=\frac13(2,1,2)$, $\mathbf u_2=\frac13(-2,2,1)$, $W=\mathrm{Span}\{\mathbf u_1,\mathbf u_2\}$일 때 $\mathrm{proj}_W\mathbf y$는?`,
  o: [R`$(2,\ 4,\ 5)$`, R`$(2,\ 4,\ -4)$`, R`$(6,\ 3,\ 0)$`, R`$(4,\ 8,\ 1)$`], a: 0,
  h: R`정규직교기저이므로 $\mathrm{proj}_W\mathbf y=(\mathbf y\cdot\mathbf u_1)\mathbf u_1+(\mathbf y\cdot\mathbf u_2)\mathbf u_2=UU^T\mathbf y$.`,
  e: R`$\mathbf y\cdot\mathbf u_1=\frac13(8+8+2)=6$, $\mathbf y\cdot\mathbf u_2=\frac13(-8+16+1)=3$ → $6\mathbf u_1+3\mathbf u_2=(4,2,4)+(-2,2,1)=(2,4,5)$. $(2,4,-4)$는 $\mathbf y-\hat{\mathbf y}$, $(6,3,0)$은 계수에서 멈춘 값.`,
  r: "5.1 노트 p.6 Theorem 5.7" });
Q({ id: "ps51-02", ch: "5.1", kind: K, src: "probsol 5.1 (Lay 6.3 #18)",
  q: R`$\mathbf y=(7,9)$, $\mathbf u_1=\frac{1}{\sqrt{10}}(1,-3)$, $W=\mathrm{Span}\{\mathbf u_1\}$일 때 $\mathrm{proj}_W\mathbf y$는?`,
  o: [R`$(-2,\ 6)$`, R`$(2,\ -6)$`, R`$(-20,\ 60)$`, R`$(9,\ 3)$`], a: 0,
  h: R`$(\mathbf y\cdot\mathbf u_1)\mathbf u_1$.`,
  e: R`$\mathbf y\cdot\mathbf u_1=\frac{7-27}{\sqrt{10}}=\frac{-20}{\sqrt{10}}$ → $\frac{-20}{10}(1,-3)=(-2,6)$. 검산: $\mathbf y-\hat{\mathbf y}=(9,3)\perp(1,-3)$ ✓.`,
  r: "5.1 노트 p.6 Theorem 5.7" });
Q({ id: "ps51-03", ch: "5.1", kind: K, src: "probsol 5.1 (Lay 6.3 #19)",
  q: R`$\mathbf u_1=(1,1,-2)$, $\mathbf u_2=(5,-1,2)$ (서로 직교), $\mathbf u_3=(0,0,1)$일 때, $\mathbf u_1$, $\mathbf u_2$ 모두에 직교하는 0이 아닌 벡터 $\mathbf u_3-\mathrm{proj}_W\mathbf u_3$는?`,
  o: [R`$(0,\ 2/5,\ 1/5)$`, R`$(0,\ 0,\ 1)$`, R`$(0,\ -2/5,\ 4/5)$`, R`$(1/3,\ 1/3,\ -2/3)$`], a: 0,
  h: R`$\frac{\mathbf u_3\cdot\mathbf u_1}{6}=-\frac13$, $\frac{\mathbf u_3\cdot\mathbf u_2}{30}=\frac1{15}$.`,
  e: R`$\mathrm{proj}_W\mathbf u_3=-\frac13(1,1,-2)+\frac1{15}(5,-1,2)=(0,-\frac25,\frac45)$. $\mathbf u_3-$ 그것 $=(0,\frac25,\frac15)$.
검산: $\mathbf u_1\cdot=\frac25-\frac25=0$, $\mathbf u_2\cdot=-\frac25+\frac25=0$ ✓. 이 방법이 그람-슈미트의 한 단계다.`,
  r: "5.1 노트 p.3 Theorem 5.4" });
const T63 = [
  ["21a", true, R`$\mathbf z$가 $\mathbf u_1$, $\mathbf u_2$에 직교하고 $W=\mathrm{Span}\{\mathbf u_1,\mathbf u_2\}$이면 $\mathbf z\in W^\perp$이다.`, R`생성하는 벡터들과 직교하면 Span 전체와 직교.`],
  ["21b", true, R`모든 $\mathbf y$와 부분공간 $W$에 대해 $\mathbf y-\mathrm{proj}_W\mathbf y$는 $W$에 직교한다.`, R`직교분해정리의 $\mathbf z$.`],
  ["21c", false, R`$\mathbf y$의 $W$로의 정사영 $\hat{\mathbf y}$는 계산에 쓴 직교기저에 따라 달라질 수 있다.`, R`분해는 유일하다 (2024 기말 11번).`],
  ["21d", true, R`$\mathbf y$가 부분공간 $W$에 있으면 $\mathbf y$의 $W$로의 정사영은 $\mathbf y$ 자신이다.`, R`$\mathbf y=\mathbf y+\mathbf 0$이 직교분해.`],
  ["21e", true, R`$n\times p$ 행렬 $U$의 열이 정규직교이면 $UU^T\mathbf y$는 $\mathbf y$를 $U$의 열공간에 정사영한 것이다.`, R`5.1 노트 Theorem 5.7.`],
  ["22a", true, R`$W$가 $\mathbb R^n$의 부분공간이고 $\mathbf v$가 $W$와 $W^\perp$ 모두에 있으면 $\mathbf v=\mathbf 0$이다.`, R`$\mathbf v\cdot\mathbf v=0$ (2022 기말 11번).`],
  ["22d", false, R`부분공간 $W$에서 $\mathbf y$의 최선 근사는 $\mathbf y-\mathrm{proj}_W\mathbf y$이다.`, R`최선 근사는 $\mathrm{proj}_W\mathbf y$ 자체. $\mathbf y-\hat{\mathbf y}$는 오차(수직 성분).`],
  ["22e", false, R`$n\times p$ 행렬 $U$의 열이 정규직교이면 모든 $\mathbf x\in\mathbb R^n$에 대해 $UU^T\mathbf x=\mathbf x$이다.`, R`$UU^T$는 $\mathrm{Col}U$로의 사영이라 $\mathbf x\in\mathrm{Col}U$일 때만 그대로다. $p=n$이면 참.`]
];
T63.forEach(([n, a, q, e], i) => ox("ps51-t" + (i + 1), "5.1", "probsol 5.1 (Lay 6.3 #" + n + ")", a, q, R`직교분해 $\mathbf y=\hat{\mathbf y}+\mathbf z$는 유일하고, $\hat{\mathbf y}$가 $W$에서 가장 가까운 점.`, e, "5.1 노트 p.3–6 Theorem 5.4–5.7"));

/* ---------- 5.5–6 (Lay 6.4) ---------- */
const T64 = [
  ["17a", false, R`$\{\mathbf v_1,\mathbf v_2,\mathbf v_3\}$가 $W$의 직교기저이면 $\mathbf v_3$에 스칼라 $c$를 곱해도 새 직교기저가 된다.`, R`$c=0$이면 영벡터가 들어가 기저가 아니다.`],
  ["17b", true, R`그람-슈미트는 독립인 $\{\mathbf x_1,\dots,\mathbf x_p\}$로부터 각 $k$마다 $\mathbf v_1..\mathbf v_k$가 $\mathbf x_1..\mathbf x_k$와 같은 부분공간을 생성하는 직교집합을 만든다.`, R`5.5–6 노트 Theorem 5.4.`],
  ["17c", true, R`$A=QR$ ($Q$는 정규직교 열)이면 $R=Q^TA$이다.`, R`양변에 $Q^T$를 곱하고 $Q^TQ=I$.`],
  ["18a", false, R`$W=\mathrm{Span}\{\mathbf x_1,\mathbf x_2,\mathbf x_3\}$ ($\mathbf x_i$ 독립)이고 $\{\mathbf v_1,\mathbf v_2,\mathbf v_3\}$가 $W$ 안의 직교집합이면 $W$의 기저이다.`, R`직교집합에 영벡터가 있을 수 있다. '0이 아닌' 조건이 필요.`],
  ["18b", true, R`$\mathbf x$가 부분공간 $W$에 없으면 $\mathbf x-\mathrm{proj}_W\mathbf x$는 0이 아니다.`, R`0이면 $\mathbf x=\mathrm{proj}_W\mathbf x\in W$.`],
  ["18c", true, R`QR 분해 $A=QR$ ($A$의 열 독립)에서 $Q$의 열은 $A$의 열공간의 정규직교기저이다.`, R`5.5–6 노트 Theorem 5.5.`],
  ["19", true, R`$A=QR$이고 $A$의 열이 독립이면 $R$은 가역이다.`, R`$R\mathbf x=\mathbf 0$이면 $A\mathbf x=QR\mathbf x=\mathbf 0$ → $\mathbf x=\mathbf 0$.`],
  ["22", true, R`$T(\mathbf x)=\mathrm{proj}_W\mathbf x$는 선형변환이다.`, R`정사영은 행렬 $UU^T$ 곱.`]
];
T64.forEach(([n, a, q, e], i) => ox("ps55-t" + (i + 1), "5.5-6", "probsol 5.5–6 (Lay 6.4 #" + n + ")", a, q, R`그람-슈미트 = 그림자를 빼서 수직 성분 남기기, QR = 그 결과를 행렬로 쓴 것.`, e, "5.5–6 노트 p.4–5 Theorem 5.4–5.5"));

/* ---------- 6.4 (Strang 9장) ---------- */
const TS9 = [
  ["12", true, R`모든 Hermitian 행렬의 행렬식은 실수이다.`, R`고유값이 모두 실수이고 행렬식 = 고유값의 곱.`],
  ["13", true, R`$A$의 열이 독립이면 $A^HA$는 Hermitian이면서 positive definite이다.`, R`$\mathbf z^HA^HA\mathbf z=\|A\mathbf z\|^2>0$ ($\mathbf z\ne\mathbf 0$).`],
  ["15", true, R`skew-Hermitian 행렬 ($K^H=-K$)의 고유값은 모두 순허수(또는 0)이다.`, R`$iK$가 Hermitian이라 $i\lambda$가 실수.`],
  ["23", true, R`$A^H$의 고유값은 $A$의 고유값의 켤레복소수이다.`, R`$\det(A^H-\bar\lambda I)=\overline{\det(A-\lambda I)}$.`],
  ["24", true, R`$\mathbf u^H\mathbf u=1$이면 $I-2\mathbf u\mathbf u^H$는 Hermitian이면서 유니터리이다.`, R`Householder 반사. $(I-2\mathbf u\mathbf u^H)^2=I-4\mathbf u\mathbf u^H+4\mathbf u\mathbf u^H=I$.`],
  ["27", true, R`Hermitian 행렬의 역행렬도 Hermitian이다.`, R`$(S^{-1})^H=(S^H)^{-1}=S^{-1}$.`]
];
TS9.forEach(([n, a, q, e], i) => ox("ps64-t" + (i + 1), "6.4", "probsol 6.4 (Strang 9장 #" + n + ")", a, q, R`Hermitian = 복소수판 대칭행렬, 유니터리 = 복소수판 직교행렬.`, e, "6.4 노트 p.4–8"));
Q({ id: "ps64-01", ch: "6.4", kind: K, src: "probsol 6.4 (Strang 9장 #14)",
  q: R`Hermitian 행렬 $S=\begin{bmatrix}0&1-i\\1+i&1\end{bmatrix}$의 고유값은?`,
  o: [R`$2,\ -1$`, R`$1\pm i$`, R`$1,\ 0$`, R`$\pm\sqrt2$`], a: 0,
  h: R`$\det(S-\lambda I)=\lambda^2-\lambda-|1-i|^2$.`,
  e: R`$|1-i|^2=2$ → $\lambda^2-\lambda-2=(\lambda-2)(\lambda+1)$ → $2,-1$. Hermitian이라 고유값이 실수인 것이 맞다. 같은 문제의 $\begin{bmatrix}2&1+i\\1-i&3\end{bmatrix}$은 $\lambda^2-5\lambda+4$ → $4,1$.`,
  r: "6.4 노트 p.4 Theorem 6.2" });

/* ---------- 6.5 (Lay 5.8) ---------- */
Q({ id: "ps65-01", ch: "6.5", kind: K, src: "probsol 6.5 (Lay 5.8 #11)",
  q: R`$A=\begin{bmatrix}5&2\\2&2\end{bmatrix}$, $\mathbf x_0=(1,0)$로 거듭제곱법을 하면 (최대 성분으로 스케일링) 처음 두 고유값 추정 $\mu_0,\mu_1$은?`,
  o: [R`$5,\ 5.8$`, R`$5,\ 6$`, R`$1,\ 5$`, R`$5,\ 2$`], a: 0,
  h: R`$A\mathbf x_0=(5,2)$ → $\mu_0=5$, $\mathbf x_1=(1,0.4)$. 그다음 $A\mathbf x_1$.`,
  e: R`$A\mathbf x_1=(5+0.8,\ 2+0.8)=(5.8,2.8)$ → $\mu_1=5.8$. 다음은 $\mu_2=173/29\approx5.97$로 실제 최대 고유값 6에 다가간다 (나머지 고유값 1, 비율 1/6로 빠르게 수렴).`,
  r: "6.5 노트 p.1 The Power Method" });
const T58 = [
  ["13", false, R`$3\times3$ 행렬의 고유값이 대략 $4,\ -4,\ 3$으로 추정되고 4와 $-4$ 근처 고유값의 절댓값이 다르다는 것만 안다. 이 경우 거듭제곱법은 빠르게 수렴할 가능성이 높다.`, R`$|\lambda_2/\lambda_1|\approx1$이라 수렴이 매우 느리다. 이동 역거듭제곱법($\alpha\approx4$)이 낫다 (#14).`],
  ["15", true, R`$A\mathbf x=\lambda\mathbf x$이고 $\alpha\ne\lambda$이면 $\mathbf x$는 $(A-\alpha I)^{-1}$의 고유값 $1/(\lambda-\alpha)$에 대응하는 고유벡터이다.`, R`$(A-\alpha I)\mathbf x=(\lambda-\alpha)\mathbf x$의 양변에 역행렬.`],
  ["16", true, R`$(A-\alpha I)^{-1}\mathbf x=\mu\mathbf x$이면 $\lambda=\alpha+1/\mu$는 $A$의 고유값이다.`, R`#15를 거꾸로 푼 것. 이동 역거듭제곱법의 추정식.`]
];
T58.forEach(([n, a, q, e], i) => ox("ps65-t" + (i + 1), "6.5", "probsol 6.5 (Lay 5.8 #" + n + ")", a, q, R`거듭제곱법 수렴 속도는 $|\lambda_2/\lambda_1|$.`, e, "6.5 노트 p.1, p.8"));

/* ---------- 8.1–2 (Stewart 12.4) ---------- */
Q({ id: "ps81-01", ch: "8.1-2", kind: K, src: "probsol 8.1–2 (Stewart 12.4 #33)",
  q: R`$\mathbf a=(1,2,3)$, $\mathbf b=(-1,1,2)$, $\mathbf c=(2,1,4)$가 만드는 평행육면체의 부피는?`,
  o: [R`$9$`, R`$-9$`, R`$27$`, R`$\sqrt{77}$`], a: 0,
  h: R`$|\mathbf a\cdot(\mathbf b\times\mathbf c)|$.`,
  e: R`$\mathbf b\times\mathbf c=(2,8,-3)$, $\mathbf a\cdot(2,8,-3)=2+16-9=9$. 부피는 절댓값이라 음수가 될 수 없다. $\sqrt{77}=\|\mathbf b\times\mathbf c\|$는 밑면 넓이.`,
  r: "8.1–2 노트 스칼라 삼중곱" });
Q({ id: "ps81-02", ch: "8.1-2", kind: K, src: "probsol 8.1–2 (Stewart 12.4 #43)",
  q: R`$\mathbf a\cdot\mathbf b=\sqrt3$, $\mathbf a\times\mathbf b=(1,2,2)$일 때 두 벡터 사이의 각은?`,
  o: [R`$\pi/3$`, R`$\pi/6$`, R`$\pi/4$`, R`$2\pi/3$`], a: 0,
  h: R`$\tan\theta=\dfrac{\|\mathbf a\times\mathbf b\|}{\mathbf a\cdot\mathbf b}$.`,
  e: R`$\|\mathbf a\times\mathbf b\|=3$ → $\tan\theta=3/\sqrt3=\sqrt3$ → $\theta=\pi/3$. ($\|\mathbf a\|\|\mathbf b\|\sin\theta$ ÷ $\|\mathbf a\|\|\mathbf b\|\cos\theta$.)`,
  r: "8.1–2 노트 p.4 Theorem 8.2" });
Q({ id: "ps81-03", ch: "8.1-2", kind: K, src: "probsol 8.1–2 (Stewart 12.4 #46b)",
  q: R`점 $P(2,1,4)$에서 세 점 $Q(1,0,0)$, $R(0,2,0)$, $S(0,0,3)$을 지나는 평면까지의 거리는? ($d=\frac{|\mathbf a\cdot(\mathbf b\times\mathbf c)|}{\|\mathbf a\times\mathbf b\|}$, $\mathbf a=\overrightarrow{QR}$, $\mathbf b=\overrightarrow{QS}$, $\mathbf c=\overrightarrow{QP}$)`,
  o: [R`$17/7$`, R`$17$`, R`$7/17$`, R`$17/\sqrt{14}$`], a: 0,
  h: R`$\mathbf a=(-1,2,0)$, $\mathbf b=(-1,0,3)$, $\mathbf c=(1,1,4)$.`,
  e: R`$\mathbf b\times\mathbf c=(-3,7,-1)$, $\mathbf a\cdot(\mathbf b\times\mathbf c)=3+14=17$ (부피). $\mathbf a\times\mathbf b=(6,3,2)$, 크기 7 (밑면). $d=17/7$.
검산: 평면 $6x+3y+2z=6$, $|12+3+8-6|/7=17/7$ ✓.`,
  r: "8.1–2 노트 스칼라 삼중곱, 2022 기말 19번" });
Q({ id: "ps81-04", ch: "8.1-2", kind: K, src: "probsol 8.1–2 (Stewart 12.4 #41)",
  q: R`$y$축 방향으로 놓인 30 cm 렌치 끝에 $(0,3,-4)$ 방향의 힘을 가해 원점의 볼트에 100 N·m의 토크를 주려면 힘의 크기는?`,
  o: [R`약 $417$ N`, R`약 $333$ N`, R`약 $556$ N`, R`$500$ N`], a: 0,
  h: R`$\|\boldsymbol\tau\|=\|\mathbf r\|\|\mathbf F\|\sin\theta$, $\cos\theta=\frac{(0,1,0)\cdot(0,3,-4)}{5}=\frac35$.`,
  e: R`$\sin\theta=4/5$ → $100=0.3\cdot\|\mathbf F\|\cdot0.8$ → $\|\mathbf F\|=100/0.24\approx417$ N. $\sin$ 대신 $\cos=3/5$를 쓰면 약 556 N.`,
  r: "8.1–2 노트 p.8 Torque" });
ox("ps81-t1", "8.1-2", "probsol 8.1–2 (Stewart 12.4 #37)", true, R`$\mathbf u=(1,5,-2)$, $\mathbf v=(3,-1,0)$, $\mathbf w=(5,9,-4)$는 한 평면 위에 있다.`, R`스칼라 삼중곱이 0이면 동일평면.`,
  R`$\det\begin{bmatrix}1&5&-2\\3&-1&0\\5&9&-4\end{bmatrix}=1(4)-5(-12)-2(32)=4+60-64=0$ → 부피 0 → 한 평면 위.`, "8.1–2 노트 스칼라 삼중곱");
ox("ps81-t2", "8.1-2", "probsol 8.1–2 (Stewart 12.4 #48)", true, R`$\mathbf a+\mathbf b+\mathbf c=\mathbf 0$이면 $\mathbf a\times\mathbf b=\mathbf b\times\mathbf c=\mathbf c\times\mathbf a$이다.`, R`$\mathbf c=-\mathbf a-\mathbf b$를 대입.`,
  R`$\mathbf b\times\mathbf c=\mathbf b\times(-\mathbf a-\mathbf b)=-\mathbf b\times\mathbf a=\mathbf a\times\mathbf b$. 같은 방법으로 $\mathbf c\times\mathbf a=\mathbf a\times\mathbf b$.`, "8.1–2 노트 p.6 Theorem 8.3");
ox("ps81-t3", "8.1-2", "probsol 8.1–2 (Stewart 12.4 #42)", true, R`$\mathbf v=5\mathbf j$이고 $\mathbf u$가 $xy$평면에서 회전하는 길이 3인 벡터이면 $\|\mathbf u\times\mathbf v\|$의 최댓값은 15이다.`, R`$\|\mathbf u\|\|\mathbf v\|\sin\theta$.`,
  R`$\mathbf u\perp\mathbf v$일 때 $3\cdot5\cdot1=15$로 최대, 평행일 때 0으로 최소. 방향은 $\pm\mathbf k$.`, "8.1–2 노트 p.4 Theorem 8.2");
})();
