/* Ch.4–5 풀이 문제 — 강의노트 예제·Exercises (수치는 sympy로 검산) */
(function () {
const K = "노트";
Q({ id: "p41-01", ch: "4.1-2", kind: K, src: "노트 4.1–2 Example 4.10",
  q: R`$A=\begin{bmatrix}-3&6&-1&1&-7\\1&-2&2&3&-1\\2&-4&5&8&-4\end{bmatrix}$의 영공간을 생성하는 벡터가 **아닌** 것은? (RREF: $[1\ -2\ 0\ -1\ 3]$, $[0\ 0\ 1\ 2\ -2]$)`,
  o: [R`$(2,0,-2,1,0)$`, R`$(2,1,0,0,0)$`, R`$(1,0,-2,1,0)$`, R`$(-3,0,2,0,1)$`], a: 0,
  h: R`자유변수 $x_2,x_4,x_5$를 하나씩 1로 두고 나머지 자유변수는 0.`,
  e: R`$x_1=2x_2+x_4-3x_5$, $x_3=-2x_4+2x_5$. 생성 벡터: $x_2$: $(2,1,0,0,0)$, $x_4$: $(1,0,-2,1,0)$, $x_5$: $(-3,0,2,0,1)$.
$(2,0,-2,1,0)$은 $x_4=1$인데 $x_1=1$이어야 하므로 $A\mathbf x\ne\mathbf 0$이다.`,
  r: "4.1–2 노트 p.4 Example 4.10" });
Q({ id: "p41-02", ch: "4.1-2", kind: K, src: "노트 4.1–2 Example 4.13–4.14",
  q: R`$A=\begin{bmatrix}1&3&3&2&-9\\-2&-2&2&-8&2\\2&3&0&7&1\\3&4&-1&11&-8\end{bmatrix}$의 RREF에서 피벗 열이 1, 2, 5열일 때 $\mathrm{Col}A$의 기저는?`,
  o: [R`$\{\mathbf a_1,\mathbf a_2,\mathbf a_5\}$ (원래 $A$의 열)`, R`RREF의 1, 2, 5열`, R`$\{\mathbf a_1,\mathbf a_2,\mathbf a_3,\mathbf a_4,\mathbf a_5\}$`, R`$\{\mathbf a_3,\mathbf a_4\}$`], a: 0,
  h: R`행 연산은 열 사이 관계는 보존하지만 열 자체는 바꾼다.`,
  e: R`피벗 열 번호는 RREF에서, 벡터는 원래 $A$에서. RREF의 열들은 4번째 성분이 모두 0이라 다른 공간을 만든다. 비피벗 열은 $\mathbf a_3=-3\mathbf a_1+2\mathbf a_2$, $\mathbf a_4=5\mathbf a_1-\mathbf a_2$.`,
  r: "4.1–2 노트 p.8 Example 4.13–4.14" });
Q({ id: "p41-03", ch: "4.1-2", kind: K, src: "노트 4.1–2 Example 4.15",
  q: R`$\mathbf v_1=(0,2,-1)$, $\mathbf v_2=(2,2,0)$, $\mathbf v_3=(6,16,-5)$일 때 $\mathbf v_3$를 $\mathbf v_1,\mathbf v_2$로 나타내면?`,
  o: [R`$5\mathbf v_1+3\mathbf v_2$`, R`$3\mathbf v_1+5\mathbf v_2$`, R`$5\mathbf v_1-3\mathbf v_2$`, R`$-5\mathbf v_1+3\mathbf v_2$`], a: 0,
  h: R`3번째 성분은 $\mathbf v_1$만 기여: $-c_1=-5$.`,
  e: R`3번째 성분: $-c_1=-5$ → $c_1=5$. 1번째: $2c_2=6$ → $c_2=3$. 검산 2번째: $10+6=16$ ✓. 그래서 $H=\mathrm{Span}\{\mathbf v_1,\mathbf v_2,\mathbf v_3\}$의 기저는 $\{\mathbf v_1,\mathbf v_2\}$.`,
  r: "4.1–2 노트 p.9 Example 4.15" });
Q({ id: "p43-01", ch: "4.3-4", kind: K, src: "노트 4.3–4 Exercises 1-1)",
  q: R`$\mathbb R^2$의 기저 $\{\mathbf u_1,\mathbf u_2\}$, $\mathbf u_1=(2,-4)$, $\mathbf u_2=(3,8)$에 대한 $\mathbf w=(1,1)$의 좌표벡터는?`,
  o: [R`$(5/28,\ 3/14)$`, R`$(3/14,\ 5/28)$`, R`$(1,\ 1)$`, R`$(5/14,\ 3/28)$`], a: 0,
  h: R`$c_1\mathbf u_1+c_2\mathbf u_2=\mathbf w$를 풀자. $\det[\mathbf u_1\ \mathbf u_2]=28$.`,
  e: R`$\begin{bmatrix}2&3\\-4&8\end{bmatrix}^{-1}=\frac1{28}\begin{bmatrix}8&-3\\4&2\end{bmatrix}$ → $\frac1{28}(8-3,\ 4+2)=(5/28,\ 6/28)=(5/28,\ 3/14)$.
검산: $\frac5{28}(2,-4)+\frac3{14}(3,8)=(\frac{10+18}{28},\frac{-20+48}{28})=(1,1)$ ✓.`,
  r: "4.3–4 노트 p.9 Problem 1" });
Q({ id: "p43-02", ch: "4.3-4", kind: K, src: "노트 4.3–4 Example 4.2",
  q: R`$H=\{(a-3b+6c,\ 5a+4d,\ b-2c-d,\ 5d): a,b,c,d\in\mathbb R\}$의 차원은?`,
  o: [R`$3$`, R`$4$`, R`$2$`, R`$1$`], a: 0,
  h: R`$a,b,c,d$의 계수 벡터 $\mathbf v_1..\mathbf v_4$ 중 종속인 것이 있는지.`,
  e: R`$\mathbf v_1=(1,5,0,0)$, $\mathbf v_2=(-3,0,1,0)$, $\mathbf v_3=(6,0,-2,0)=-2\mathbf v_2$, $\mathbf v_4=(0,4,-1,5)$. $\mathbf v_3$를 빼면 $\{\mathbf v_1,\mathbf v_2,\mathbf v_4\}$가 독립 → $\dim H=3$. 매개변수가 4개라고 4차원이 아니다.`,
  r: "4.3–4 노트 p.3 Example 4.2" });
Q({ id: "p43-03", ch: "4.3-4", kind: K, src: "노트 4.3–4 Example 4.4",
  q: R`$A=\begin{bmatrix}-3&6&-1&1&-7\\1&-2&2&3&-1\\2&-4&5&8&-4\end{bmatrix}$의 $(\dim\mathrm{Nul}A,\ \dim\mathrm{Col}A)$는?`,
  o: [R`$(3,\ 2)$`, R`$(2,\ 3)$`, R`$(3,\ 3)$`, R`$(1,\ 2)$`], a: 0,
  h: R`사다리꼴의 피벗은 1열, 3열.`,
  e: R`피벗 2개 → $\dim\mathrm{Col}A=2$, 자유변수 $x_2,x_4,x_5$ → $\dim\mathrm{Nul}A=3$. 합 $=5=n$ ✓.`,
  r: "4.3–4 노트 p.5 Example 4.4" });
Q({ id: "p45-01", ch: "4.5", kind: K, src: "노트 4.5 Example 1",
  q: R`$\mathbf b_1=4\mathbf c_1+\mathbf c_2$, $\mathbf b_2=-6\mathbf c_1+\mathbf c_2$이고 $[\mathbf x]_{\mathcal B}=(3,1)$일 때 $[\mathbf x]_{\mathcal C}$는?`,
  o: [R`$(6,\ 4)$`, R`$(12,\ 3)$`, R`$(3,\ 1)$`, R`$(18,\ 2)$`], a: 0,
  h: R`$[\mathbf x]_{\mathcal C}=3[\mathbf b_1]_{\mathcal C}+[\mathbf b_2]_{\mathcal C}$.`,
  e: R`$P(\mathcal B;\mathcal C)=\begin{bmatrix}4&-6\\1&1\end{bmatrix}$ → $(12-6,\ 3+1)=(6,4)$. 계수를 행으로 쌓으면($\begin{bmatrix}4&1\\-6&1\end{bmatrix}$) $(13,-17)$ 같은 틀린 값이 나온다.`,
  r: "4.5 노트 p.1 Example 1" });
Q({ id: "p45-02", ch: "4.5", kind: K, src: "노트 4.5 Example 2",
  q: R`$\mathbf b_1=(-9,1)$, $\mathbf b_2=(-5,-1)$, $\mathbf c_1=(1,-4)$, $\mathbf c_2=(3,-5)$일 때 $P(\mathcal B;\mathcal C)$는?`,
  o: [R`$\begin{bmatrix}6&4\\-5&-3\end{bmatrix}$`, R`$\begin{bmatrix}-3&-4\\5&6\end{bmatrix}$`, R`$\begin{bmatrix}6&-5\\4&-3\end{bmatrix}$`, R`$\begin{bmatrix}-9&-5\\1&-1\end{bmatrix}$`], a: 0,
  h: R`$[\mathbf c_1\ \mathbf c_2\,|\,\mathbf b_1\ \mathbf b_2]\sim[I\,|\,P]$.`,
  e: R`$\left[\begin{array}{cc|cc}1&3&-9&-5\\-4&-5&1&-1\end{array}\right]\sim\left[\begin{array}{cc|cc}1&0&6&4\\0&1&-5&-3\end{array}\right]$.
검산: $6\mathbf c_1-5\mathbf c_2=(6-15,\ -24+25)=(-9,1)=\mathbf b_1$ ✓. $\begin{bmatrix}-3&-4\\5&6\end{bmatrix}$는 $P(\mathcal C;\mathcal B)=P^{-1}$, $\begin{bmatrix}6&-5\\4&-3\end{bmatrix}$은 전치.`,
  r: "4.5 노트 p.2 Example 2" });
Q({ id: "p45-03", ch: "4.5", kind: K, src: "노트 4.5 Exercises 2",
  q: R`$\mathbb P_2$의 기저 $\mathcal B=\{1-2t+t^2,\ 3-5t+4t^2,\ 2t+3t^2\}$에 대한 $-1+2t$의 좌표벡터 $[-1+2t]_{\mathcal B}$는?`,
  o: [R`$(5,\ -2,\ 1)$`, R`$(-1,\ 2,\ 0)$`, R`$(1,\ -2,\ 5)$`, R`$(-5,\ 2,\ -1)$`], a: 0,
  h: R`$P(\mathcal B;\mathcal C)=\begin{bmatrix}1&3&0\\-2&-5&2\\1&4&3\end{bmatrix}$ (표준기저 $\{1,t,t^2\}$ 좌표를 열로), 그 역행렬을 $(-1,2,0)$에 곱한다.`,
  e: R`$[\mathbf x]_{\mathcal B}=P(\mathcal B;\mathcal C)^{-1}(-1,2,0)=(5,-2,1)$.
검산: $5(1-2t+t^2)-2(3-5t+4t^2)+(2t+3t^2)=(5-6)+(-10+10+2)t+(5-8+3)t^2=-1+2t$ ✓.`,
  r: "4.5 노트 p.5 Problem 2" });
Q({ id: "p51-01", ch: "5.1", kind: K, src: "노트 5.1 Example 2",
  q: R`직교기저 $\mathbf u_1=(3,1,1)$, $\mathbf u_2=(-1,2,1)$, $\mathbf u_3=(-1,-4,7)$로 $\mathbf y=(6,1,-8)$을 나타내면?`,
  o: [R`$\mathbf u_1-2\mathbf u_2-\mathbf u_3$`, R`$11\mathbf u_1-12\mathbf u_2-66\mathbf u_3$`, R`$\mathbf u_1+2\mathbf u_2-\mathbf u_3$`, R`$2\mathbf u_1-\mathbf u_2-\mathbf u_3$`], a: 0,
  h: R`$c_j=\frac{\mathbf y\cdot\mathbf u_j}{\mathbf u_j\cdot\mathbf u_j}$.`,
  e: R`$c_1=11/11=1$, $c_2=-12/6=-2$, $c_3=-66/66=-1$. $11\mathbf u_1-12\mathbf u_2-66\mathbf u_3$은 분모로 나누지 않은 값.`,
  r: "5.1 노트 p.2 Example 2, Theorem 5.3" });
Q({ id: "p51-02", ch: "5.1", kind: K, src: "노트 5.1 Example 3",
  q: R`$\mathbf u_1=(2,5,-1)$, $\mathbf u_2=(-2,1,1)$, $\mathbf y=(1,2,3)$일 때 $\mathrm{proj}_W\mathbf y$ ($W=\mathrm{Span}\{\mathbf u_1,\mathbf u_2\}$)는?`,
  o: [R`$(-2/5,\ 2,\ 1/5)$`, R`$(7/5,\ 0,\ 14/5)$`, R`$(1,\ 2,\ 3)$`, R`$(-2,\ 1,\ 1)$`], a: 0,
  h: R`$\frac{9}{30}\mathbf u_1+\frac36\mathbf u_2$.`,
  e: R`$\hat{\mathbf y}=\frac{9}{30}(2,5,-1)+\frac12(-2,1,1)=\frac1{30}(-12,60,6)=(-2/5,2,1/5)$. $(7/5,0,14/5)$는 $\mathbf z=\mathbf y-\hat{\mathbf y}$ (수직 성분).`,
  r: "5.1 노트 p.4 Example 3" });
Q({ id: "p52-01", ch: "5.2-4", kind: K, src: "노트 5.2 Example 1",
  q: R`$A=\begin{bmatrix}4&0\\0&2\\1&1\end{bmatrix}$, $\mathbf b=(2,0,11)$의 최소제곱해는?`,
  o: [R`$(1,\ 2)$`, R`$(19,\ 11)$`, R`$(2,\ 1)$`, R`$(1/2,\ 0)$`], a: 0,
  h: R`$A^TA=\begin{bmatrix}17&1\\1&5\end{bmatrix}$, $A^T\mathbf b=(19,11)$.`,
  e: R`$\hat{\mathbf x}=\frac1{84}\begin{bmatrix}5&-1\\-1&17\end{bmatrix}\begin{bmatrix}19\\11\end{bmatrix}=\frac1{84}(84,168)=(1,2)$.`,
  r: "5.2–4 노트 p.2 Example 1" });
Q({ id: "p52-02", ch: "5.2-4", kind: K, src: "노트 5.4 Example 1",
  q: R`세 점 $(-1,1),(1,1),(2,3)$에 대한 최소제곱 직선 $y=\beta_0+\beta_1x$는?`,
  o: [R`$y=\frac97+\frac47x$`, R`$y=\frac47+\frac97x$`, R`$y=1+\frac23x$`, R`$y=\frac53+x$`], a: 0,
  h: R`$A^TA=\begin{bmatrix}3&2\\2&6\end{bmatrix}$, $A^T\mathbf y=(5,6)$.`,
  e: R`$\begin{bmatrix}\beta_0\\\beta_1\end{bmatrix}=\frac1{14}\begin{bmatrix}6&-2\\-2&3\end{bmatrix}\begin{bmatrix}5\\6\end{bmatrix}=\frac1{14}(18,8)=(9/7,\ 4/7)$.`,
  r: "5.2–4 노트 p.6 Example 1" });
Q({ id: "p52-03", ch: "5.2-4", kind: K, src: "노트 5.4 Example 2",
  q: R`네 점 $(1,7),(2,2),(3,1),(4,3)$에 대한 최소제곱 곡선 $y=\beta_0+\beta_1x+\beta_2x^2$의 $\beta_2$는?`,
  o: [R`$1.75$`, R`$-10.05$`, R`$15.25$`, R`$0.75$`], a: 0,
  h: R`설계행렬의 열: $1,\ x,\ x^2$. 정규방정식 $\begin{bmatrix}4&10&30\\10&30&100\\30&100&354\end{bmatrix}\boldsymbol\beta=(13,26,72)$.`,
  e: R`풀면 $(\beta_0,\beta_1,\beta_2)=(15.25,\ -10.05,\ 1.75)$ → $y=15.25-10.05x+1.75x^2$. 직선이 아니어도 계수에 대해 선형이면 최소제곱이 적용된다.`,
  r: "5.2–4 노트 p.7 Example 2" });
Q({ id: "p55-01", ch: "5.5-6", kind: K, src: "노트 5.5–6 Exercises 1-1)",
  q: R`$A=\begin{bmatrix}5&9\\1&7\\-3&-5\\1&5\end{bmatrix}$, $Q=\frac16\begin{bmatrix}5&-1\\1&5\\-3&1\\1&3\end{bmatrix}$ (그람-슈미트 결과)일 때 $A=QR$의 $R$은?`,
  o: [R`$\begin{bmatrix}6&12\\0&6\end{bmatrix}$`, R`$\begin{bmatrix}6&0\\12&6\end{bmatrix}$`, R`$\begin{bmatrix}1&2\\0&1\end{bmatrix}$`, R`$\begin{bmatrix}36&72\\0&36\end{bmatrix}$`], a: 0,
  h: R`$R=Q^TA$.`,
  e: R`$r_{11}=\frac16(25+1+9+1)=6$, $r_{12}=\frac16(45+7+15+5)=12$, $r_{22}=\frac16(-9+35-5+15)=6$, $r_{21}=0$. 검산: $Q^TQ=I$ ✓.`,
  r: "5.5–6 노트 p.10 Problem 1" });
Q({ id: "p55-02", ch: "5.5-6", kind: K, src: "노트 5.5–6 Exercises 1-2)",
  q: R`$A=\begin{bmatrix}-2&3\\5&7\\2&-2\\4&6\end{bmatrix}$, $Q=\frac17\begin{bmatrix}-2&5\\5&2\\2&-4\\4&2\end{bmatrix}$일 때 $R$은?`,
  o: [R`$\begin{bmatrix}7&7\\0&7\end{bmatrix}$`, R`$\begin{bmatrix}7&0\\7&7\end{bmatrix}$`, R`$\begin{bmatrix}49&49\\0&49\end{bmatrix}$`, R`$\begin{bmatrix}1&1\\0&1\end{bmatrix}$`], a: 0,
  h: R`$R=Q^TA$, $r_{ik}=\mathbf q_i\cdot\mathbf x_k$.`,
  e: R`$r_{11}=\frac17(4+25+4+16)=7$, $r_{12}=\frac17(-6+35-4+24)=7$, $r_{22}=\frac17(15+14+8+12)=7$.`,
  r: "5.5–6 노트 p.10 Problem 1" });
Q({ id: "p55-03", ch: "5.5-6", kind: K, src: "노트 5.6 Example 1",
  q: R`$A=\begin{bmatrix}1&0&0\\1&1&0\\1&1&1\\1&1&1\end{bmatrix}$에 그람-슈미트를 적용하면 $\mathbf v_2$ (스케일 전)는?`,
  o: [R`$\frac14(-3,1,1,1)$`, R`$(0,1,1,1)$`, R`$\frac34(1,1,1,1)$`, R`$\frac13(0,-2,1,1)$`], a: 0,
  h: R`$\mathbf v_2=\mathbf x_2-\frac{\mathbf x_2\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}\mathbf v_1=\mathbf x_2-\frac34\mathbf v_1$.`,
  e: R`$(0,1,1,1)-\frac34(1,1,1,1)=\frac14(-3,1,1,1)$. 노트는 이를 4배한 $\mathbf v_2'=(-3,1,1,1)$을 쓴다. $\frac13(0,-2,1,1)$은 $\mathbf v_3$.`,
  r: "5.5–6 노트 p.6 Example 1" });
Q({ id: "p55-04", ch: "5.5-6", kind: K, cat: "개념", src: "노트 5.6 Gram-Schmidt algorithm",
  q: R`$m\times n$ 행렬 (열 독립)의 QR 분해를 그람-슈미트로 계산할 때 대략적인 연산량은?`,
  o: [R`$2mn^2$ flops`, R`$2m^2n$ flops`, R`$n^3/3$ flops`, R`$mn$ flops`], a: 0,
  h: R`$k$번째 단계에서 내적 $k-1$번과 벡터 갱신. $k$에 대해 합하면 $n^2$에 비례.`,
  e: R`단계 $k$: $(4m-1)(k-1)+3m$ flops → 합 $\approx2mn^2$. QR을 구한 뒤 $R\mathbf x=Q^T\mathbf b$는 $2mn+n^2$ flops면 풀린다.`,
  r: "5.5–6 노트 p.7 Complexity, p.8" });
})();
