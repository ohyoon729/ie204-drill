/* probsol (Lay 4.1·4.4·4.7·5.8·6.3·6.4, Strang 9장, Stewart 12.4) — 단계별 해설 */
(function () {
EXP("ps41-01", R`[무엇을 묻나]
네 집합 중 다항식 공간 $\mathbb P_n$의 부분공간인 것.
[쓰는 개념]
부분공간의 세 조건: 영벡터(영다항식) 포함, 덧셈에 닫힘, 스칼라배에 닫힘 (4.1–2 노트 Definition 4.2).
[보기별 판단]
· $\mathbf p(0)=0$: 영다항식 ✓, $(\mathbf p+\mathbf q)(0)=0+0=0$ ✓, $(c\mathbf p)(0)=0$ ✓ → **부분공간**
· $a+t^2$ 꼴: $t^2$의 계수가 항상 1이라 영다항식이 없다 ✗
· 정수 계수: $\frac12\mathbf p$는 정수 계수가 아니라 스칼라배에 닫혀 있지 않다 ✗
· $\mathbf p(0)=1$: 영다항식이 없다 ✗
[헷갈리기 쉬운 점]
"$=0$" 꼴 조건은 부분공간, "$=1$" 꼴은 아니다. 스칼라는 실수 전체라 정수 계수 같은 제한은 깨진다.`);

EXP("ps41-02", R`[무엇을 묻나]
세 벡터가 생성하는 공간에 속하는 벡터 고르기.
[쓰는 개념]
$\mathbf w\in\mathrm{Span}\{\dots\}$ ⇔ 선형결합으로 쓸 수 있음 (4.1–2 노트). $\mathbf v_3=2\mathbf v_2$라 $\mathrm{Span}\{\mathbf v_1,\mathbf v_2\}$만 보면 된다.
[풀이]
1) $c_1\mathbf v_1+c_2\mathbf v_2=(c_1+2c_2,\ c_2,\ -c_1+3c_2)$
2) $(3,1,2)$: $c_2=1$, $c_1=1$, 셋째 $-1+3=2$ ✓ → 속함
3) $(8,4,7)$: $c_2=4$, $c_1=0$, 셋째 $12\ne7$ ✗
4) $(1,1,1)$: $c_2=1$, $c_1=-1$, 셋째 $4\ne1$ ✗
5) $(0,0,1)$: $c_1=c_2=0$, 셋째 $0\ne1$ ✗
[헷갈리기 쉬운 점]
집합 $\{\mathbf v_1,\mathbf v_2,\mathbf v_3\}$에는 벡터가 3개뿐이지만 그 Span에는 무수히 많다.`);

EXP("ps41-03", R`[무엇을 묻나]
벡터공간이 **아닌** 집합.
[쓰는 개념]
Theorem 4.1 (4.1–2 노트): 벡터들의 Span은 항상 부분공간(벡터공간). 영벡터가 없으면 부분공간이 아니다.
[보기별 판단]
· $\{(3a+b,\ 4,\ a-5b)\}$: 둘째 성분이 항상 4 → 영벡터 없음 → **벡터공간 아님**
· $\{(a-b,\ b-c,\ c-a,\ b)\}=\mathrm{Span}\{(1,0,-1,0),(-1,1,0,1),(0,-1,1,0)\}$ → 벡터공간
· $\{(4a+3b,\ 0,\ a+b+c,\ c-2a)\}$: 상수항이 없는 선형식이라 Span으로 쓸 수 있다 → 벡터공간
· $\{(2t,0,-t)\}=\mathrm{Span}\{(2,0,-1)\}$ → 벡터공간
[헷갈리기 쉬운 점]
성분이 매개변수의 **동차** 일차식이면 Span, 상수가 섞이면 아니다.`);

EXP("ps43-01", R`[무엇을 묻나]
$\mathbf x$의 $\mathcal B$-좌표.
[쓰는 개념]
$\mathbf x=P_{\mathcal B}[\mathbf x]_{\mathcal B}$, $P_{\mathcal B}=[\mathbf b_1\ \mathbf b_2]$ (4.3–4 노트 좌표계).
[풀이]
1) $P_{\mathcal B}=\begin{bmatrix}3&-4\\-5&6\end{bmatrix}$, $\det=18-20=-2$
2) $P_{\mathcal B}^{-1}=-\frac12\begin{bmatrix}6&4\\5&3\end{bmatrix}$
3) $[\mathbf x]_{\mathcal B}=-\frac12(12-24,\ 10-18)=(6,\ 4)$
4) 검산: $6(3,-5)+4(-4,6)=(2,-6)$ ✓
[오답이 왜 틀렸나]
$(4,6)$은 순서를 바꾼 것, $(2,-6)$은 표준좌표 그대로, $(-6,-4)$는 $-\frac12$의 부호를 놓친 것이다.`);

EXP("ps43-02", R`[무엇을 묻나]
$\mathbf x=(2,0)$의 $\mathcal B$-좌표.
[쓰는 개념]
$[\mathbf x]_{\mathcal B}=P_{\mathcal B}^{-1}\mathbf x$ (4.3–4 노트).
[풀이]
1) $P_{\mathcal B}=\begin{bmatrix}4&6\\5&7\end{bmatrix}$, $\det=28-30=-2$
2) $P_{\mathcal B}^{-1}=-\frac12\begin{bmatrix}7&-6\\-5&4\end{bmatrix}$
3) $[\mathbf x]_{\mathcal B}=-\frac12(14,\ -10)=(-7,\ 5)$
4) 검산: $-7(4,5)+5(6,7)=(-28+30,\ -35+35)=(2,0)$ ✓
[오답이 왜 틀렸나]
$(7,-5)$는 $-\frac12$의 부호를 놓친 것, $(5,-7)$은 순서까지 바꾼 것, $(-3.5,2.5)$는 $\frac12$을 한 번 더 곱한 것이다.`);

EXP("ps43-03", R`[무엇을 묻나]
다항식 공간 $\mathbb P_2$에서 주어진 기저에 대한 좌표.
[쓰는 개념]
좌표 = 기저의 선형결합 계수 (4.3–4 노트 정리 4.1, 좌표계).
[풀이]
1) $c_1(1+t^2)+c_2(t+t^2)+c_3(1+2t+t^2)=1+4t+7t^2$
2) 계수 비교: 상수 $c_1+c_3=1$, $t$: $c_2+2c_3=4$, $t^2$: $c_1+c_2+c_3=7$
3) 셋째 − 첫째: $c_2=6$ → $c_3=-1$ → $c_1=2$
4) 검산: $2(1+t^2)+6(t+t^2)-(1+2t+t^2)=1+4t+7t^2$ ✓
[오답이 왜 틀렸나]
$(1,4,7)$은 표준기저 $\{1,t,t^2\}$의 좌표, $(-1,6,2)$는 $c_1,c_3$를 바꾼 것, $(2,4,1)$은 연립 계산 실수다.`);

EXP("ps43-t1", R`[판단]
참.
[쓰는 개념]
$\mathcal B$-좌표는 기저 벡터 하나마다 계수 하나 (4.3–4 노트 좌표계).
[왜 그런가]
기저가 $n$개면 계수도 $n$개라 $[\mathbf x]_{\mathcal B}\in\mathbb R^n$. $V$가 다항식 공간이어도 좌표벡터는 $\mathbb R^n$의 벡터다.
[헷갈리기 쉬운 점]
$\mathbf x$ 자체가 어떤 공간에 있든, 좌표벡터의 크기는 기저의 개수로 정해진다.`);

EXP("ps43-t2", R`[판단]
거짓.
[쓰는 개념]
$\mathbf x=P_{\mathcal B}[\mathbf x]_{\mathcal B}$ (4.3–4 노트, 4.5 노트).
[왜 그런가]
$P_{\mathcal B}=[\mathbf b_1\ \cdots\ \mathbf b_n]$에 좌표를 곱하면 원래 벡터가 나온다. 반대 방향은 $[\mathbf x]_{\mathcal B}=P_{\mathcal B}^{-1}\mathbf x$다.
[헷갈리기 쉬운 점]
"기저를 열로 세운 행렬은 좌표를 표준좌표로 바꾼다"로 기억하자 ($P(\mathcal B;\mathcal E)$).`);

EXP("ps43-t3", R`[판단]
거짓.
[쓰는 개념]
동형(isomorphic) = 차원이 같다 (4.3–4 노트 좌표계, 일반적인 지식 기준).
[왜 그런가]
$\mathbb P_3$의 기저 $\{1,t,t^2,t^3\}$은 4개라 $\dim\mathbb P_3=4$. 따라서 $\mathbb R^4$와 동형이다.
[헷갈리기 쉬운 점]
$\mathbb P_n$의 차원은 $n$이 아니라 $n+1$이다 (상수항 포함).`);

EXP("ps43-t4", R`[판단]
참.
[쓰는 개념]
좌표벡터의 정의 (4.3–4 노트).
[왜 그런가]
$\mathbf x=x_1\mathbf e_1+\cdots+x_n\mathbf e_n$이므로 표준기저에 대한 계수가 곧 $\mathbf x$의 성분이다.
[헷갈리기 쉬운 점]
그래서 "좌표"라는 말을 평소에는 기저 언급 없이 쓴다. 다른 기저를 쓰면 같은 벡터의 좌표가 달라진다.`);

EXP("ps43-t5", R`[판단]
거짓.
[쓰는 개념]
좌표사상(coordinate mapping)은 $\mathbf x\mapsto[\mathbf x]_{\mathcal B}$ (4.5 노트 도입부).
[왜 그런가]
좌표사상은 벡터를 받아 좌표를 내놓는 방향이다. 문장은 그 역방향을 말한다.
[헷갈리기 쉬운 점]
좌표사상은 선형변환이라 $[3\mathbf b_1+\mathbf b_2]_{\mathcal C}=3[\mathbf b_1]_{\mathcal C}+[\mathbf b_2]_{\mathcal C}$처럼 쓸 수 있다 (4.5 노트 Example 1).`);

EXP("ps43-t6", R`[판단]
참.
[쓰는 개념]
원점을 지나는 평면 = 2차원 부분공간 (4.3–4 노트 Example 4.3), 차원이 같으면 동형.
[왜 그런가]
그 평면의 기저 2개로 좌표를 붙이면 평면 위의 점이 $\mathbb R^2$의 점과 일대일로 대응한다.
[헷갈리기 쉬운 점]
원점을 지나지 않는 평면은 부분공간이 아니라서 이 말이 성립하지 않는다. 그래서 "어떤 경우에는"이다.`);

EXP("ps45-01", R`[무엇을 묻나]
$\mathcal A$-좌표 $(3,4,1)$의 $\mathcal B$-좌표.
[쓰는 개념]
$[\mathbf x]_{\mathcal B}=P(\mathcal A;\mathcal B)[\mathbf x]_{\mathcal A}$, 열 = $[\mathbf a_i]_{\mathcal B}$ (4.5 노트 Theorem 4.1).
[풀이]
1) $P=\begin{bmatrix}4&-1&0\\-1&1&1\\0&1&-2\end{bmatrix}$ (계수를 **열**로)
2) $P(3,4,1)=(12-4+0,\ -3+4+1,\ 0+4-2)=(8,\ 2,\ 2)$
[오답이 왜 틀렸나]
$(8,2,1)$은 2022 기말 1번($\mathbf a_3=\mathbf b_2-3\mathbf b_3$)의 답으로, 이 문제는 $-2\mathbf b_3$라 셋째 성분이 다르다. $(3,4,1)$은 $\mathcal A$-좌표 그대로, $(12,-4,-2)$는 행렬 곱 대신 일부만 곱한 것이다.`);

EXP("ps45-02", R`[무엇을 묻나]
$\mathcal F$-좌표 $(1,-2,2)$의 $\mathcal D$-좌표.
[쓰는 개념]
$[\mathbf x]_{\mathcal D}=P(\mathcal F;\mathcal D)[\mathbf x]_{\mathcal F}$ (4.5 노트 Theorem 4.1).
[풀이]
1) 열: $[\mathbf f_1]_{\mathcal D}=(2,-1,1)$, $[\mathbf f_2]_{\mathcal D}=(0,3,1)$, $[\mathbf f_3]_{\mathcal D}=(-3,0,2)$
2) $1\cdot(2,-1,1)-2\cdot(0,3,1)+2\cdot(-3,0,2)=(2-6,\ -1-6,\ 1-2+4)=(-4,\ -7,\ 3)$
[오답이 왜 틀렸나]
$(1,-2,2)$는 $\mathcal F$-좌표 그대로, $(-4,7,3)$은 $-2\cdot3$의 부호를 놓친 것, $(2,-7,-1)$은 열 대신 행으로 계수를 세운 것이다.`);

EXP("ps45-03", R`[무엇을 묻나]
$\mathcal B$에서 $\mathcal C$로의 좌표 변환 행렬.
[쓰는 개념]
$[\mathbf c_1\ \mathbf c_2\,|\,\mathbf b_1\ \mathbf b_2]\sim[I\,|\,P(\mathcal B;\mathcal C)]$ (4.5 노트 Example 2).
[풀이]
1) $\left[\begin{array}{rr|rr}1&-2&7&-3\\-5&2&5&-1\end{array}\right]$
2) $R_2+5R_1$: $(0,-8\,|\,40,-16)$ → $\div(-8)$: $(0,1\,|\,-5,2)$
3) $R_1+2R_2$: $(1,0\,|\,-3,1)$
4) $P(\mathcal B;\mathcal C)=\begin{bmatrix}-3&1\\-5&2\end{bmatrix}$
5) 검산: $-3\mathbf c_1-5\mathbf c_2=(-3+10,\ 15-10)=(7,5)=\mathbf b_1$ ✓
[오답이 왜 틀렸나]
$\begin{bmatrix}-2&1\\-5&3\end{bmatrix}$은 역방향 $P(\mathcal C;\mathcal B)$, $\begin{bmatrix}-3&-5\\1&2\end{bmatrix}$은 전치, $\begin{bmatrix}7&-3\\5&-1\end{bmatrix}$은 $\mathbf b$를 그대로 세운 $P(\mathcal B;\mathcal E)$다.`);

EXP("ps45-04", R`[무엇을 묻나]
열이 $[\mathbf u_i]_{\mathcal W}$인 행렬 $P$가 만족하는 식.
[쓰는 개념]
$P(\mathcal U;\mathcal W)=\big[[\mathbf u_1]_{\mathcal W}\ [\mathbf u_2]_{\mathcal W}\big]$이면 $[\mathbf x]_{\mathcal W}=P[\mathbf x]_{\mathcal U}$ (4.5 노트 Theorem 4.1).
[풀이]
간단한 확인: $\mathbf x=\mathbf u_1$이면 $[\mathbf x]_{\mathcal U}=\mathbf e_1$이고 $P\mathbf e_1=$ 첫 열 $=[\mathbf u_1]_{\mathcal W}=[\mathbf x]_{\mathcal W}$ ✓. 따라서 $P$는 $\mathcal U$-좌표를 넣으면 $\mathcal W$-좌표를 내놓는다.
[오답이 왜 틀렸나]
$[\mathbf x]_{\mathcal U}=P[\mathbf x]_{\mathcal W}$는 방향이 반대($P^{-1}$이 필요), $\mathbf x=P[\mathbf x]_{\mathcal W}$는 표준좌표와 혼동한 것, $P^T$는 근거가 없다.`);

EXP("ps51-01", R`[무엇을 묻나]
정규직교기저가 주어졌을 때 정사영.
[쓰는 개념]
Theorem 5.7 (5.1 노트): 정규직교기저면 $\mathrm{proj}_W\mathbf y=(\mathbf y\cdot\mathbf u_1)\mathbf u_1+(\mathbf y\cdot\mathbf u_2)\mathbf u_2$ (분모가 1).
[풀이]
1) $\mathbf y\cdot\mathbf u_1=\frac13(8+8+2)=6$, $\mathbf y\cdot\mathbf u_2=\frac13(-8+16+1)=3$
2) $6\mathbf u_1+3\mathbf u_2=(4,2,4)+(-2,2,1)=(2,\ 4,\ 5)$
[오답이 왜 틀렸나]
$(2,4,-4)$는 $\mathbf y-\hat{\mathbf y}$ (수직 성분), $(6,3,0)$은 계수에서 멈춘 것, $(4,8,1)$은 $\mathbf y$ 그대로다.`);

EXP("ps51-02", R`[무엇을 묻나]
단위벡터가 생성하는 직선 위로의 정사영.
[쓰는 개념]
Theorem 5.7 (5.1 노트): $\mathrm{proj}_W\mathbf y=(\mathbf y\cdot\mathbf u_1)\mathbf u_1$.
[풀이]
1) $\mathbf y\cdot\mathbf u_1=\frac{7-27}{\sqrt{10}}=\frac{-20}{\sqrt{10}}$
2) $(\mathbf y\cdot\mathbf u_1)\mathbf u_1=\frac{-20}{10}(1,-3)=(-2,\ 6)$
3) 검산: $\mathbf y-\hat{\mathbf y}=(9,3)$이고 $(9,3)\cdot(1,-3)=0$ ✓
[오답이 왜 틀렸나]
$(2,-6)$은 부호를 놓친 것, $(-20,60)$은 $\sqrt{10}$으로 두 번 나누지 않은 것, $(9,3)$은 수직 성분이다.`);

EXP("ps51-03", R`[무엇을 묻나]
$\mathbf u_3$에서 $W=\mathrm{Span}\{\mathbf u_1,\mathbf u_2\}$ 성분을 뺀 벡터.
[쓰는 개념]
직교분해 정리(5.1 노트 Theorem 5.4): $\mathbf u_3-\mathrm{proj}_W\mathbf u_3\in W^\perp$. 그람-슈미트의 한 단계와 같다.
[풀이]
1) 계수: $\frac{\mathbf u_3\cdot\mathbf u_1}{\mathbf u_1\cdot\mathbf u_1}=\frac{-2}{6}=-\frac13$, $\frac{\mathbf u_3\cdot\mathbf u_2}{\mathbf u_2\cdot\mathbf u_2}=\frac{2}{30}=\frac1{15}$
2) $\mathrm{proj}_W\mathbf u_3=-\frac13(1,1,-2)+\frac1{15}(5,-1,2)=\left(0,\ -\frac25,\ \frac45\right)$
3) $\mathbf u_3-\mathrm{proj}_W\mathbf u_3=\left(0,\ \frac25,\ \frac15\right)$
4) 검산: $\mathbf u_1$과 내적 $\frac25-\frac25=0$, $\mathbf u_2$와 내적 $-\frac25+\frac25=0$ ✓
[오답이 왜 틀렸나]
$(0,0,1)$은 $\mathbf u_3$ 그대로, $(0,-2/5,4/5)$는 사영 자체, $(1/3,1/3,-2/3)$은 $\mathbf u_1$ 쪽 성분이다.`);

EXP("ps51-t1", R`[판단]
참.
[쓰는 개념]
직교여공간 (5.1 노트): 생성하는 벡터들과 모두 직교하면 Span 전체와 직교.
[왜 그런가]
$W$의 임의의 벡터는 $c_1\mathbf u_1+c_2\mathbf u_2$이고 $\mathbf z\cdot(c_1\mathbf u_1+c_2\mathbf u_2)=c_1\cdot0+c_2\cdot0=0$.
[헷갈리기 쉬운 점]
$W^\perp$에 속하는지 확인할 때 $W$의 모든 벡터를 볼 필요 없이 생성하는 벡터(기저)만 확인하면 된다.`);

EXP("ps51-t2", R`[판단]
참.
[쓰는 개념]
직교분해 정리 (5.1 노트 Theorem 5.4): $\mathbf y=\hat{\mathbf y}+\mathbf z$, $\mathbf z\in W^\perp$.
[왜 그런가]
$\mathbf y-\mathrm{proj}_W\mathbf y$가 바로 그 $\mathbf z$다.
[헷갈리기 쉬운 점]
최소제곱에서는 이 수직 성분이 오차(잔차) $\mathbf b-A\hat{\mathbf x}$다.`);

EXP("ps51-t3", R`[판단]
거짓.
[쓰는 개념]
직교분해의 유일성 (5.1 노트 Theorem 5.4).
[왜 그런가]
$\mathbf y=\hat{\mathbf y}+\mathbf z$ 분해는 하나뿐이라 어떤 직교기저로 계산해도 같은 $\hat{\mathbf y}$가 나온다 (2024 기말 11번).
[헷갈리기 쉬운 점]
기저에 따라 바뀌는 건 계수이지 벡터 $\hat{\mathbf y}$가 아니다.`);

EXP("ps51-t4", R`[판단]
참.
[쓰는 개념]
직교분해 정리 (5.1 노트 Theorem 5.4).
[왜 그런가]
$\mathbf y\in W$이면 $\mathbf y=\mathbf y+\mathbf 0$ ($\mathbf y\in W$, $\mathbf 0\in W^\perp$)이 직교분해이고, 유일하므로 $\hat{\mathbf y}=\mathbf y$.
[헷갈리기 쉬운 점]
이미 평면 위에 있는 점을 평면에 사영해도 그대로다. 그래서 사영행렬은 $P^2=P$다.`);

EXP("ps51-t5", R`[판단]
참.
[쓰는 개념]
Theorem 5.7 (5.1 노트): 정규직교 열을 가진 $U$에 대해 $\mathrm{proj}_W\mathbf y=UU^T\mathbf y$.
[왜 그런가]
$U^T\mathbf y$는 계수 $(\mathbf y\cdot\mathbf u_i)$를 모으고, $U$를 곱하면 $\sum(\mathbf y\cdot\mathbf u_i)\mathbf u_i$가 된다.
[헷갈리기 쉬운 점]
$U^TU=I$와 $UU^T$(사영행렬)를 구분하자.`);

EXP("ps51-t6", R`[판단]
참.
[쓰는 개념]
$W\cap W^\perp=\{\mathbf 0\}$ (5.1 노트).
[왜 그런가]
$\mathbf v$가 양쪽에 다 있으면 자기 자신과 직교: $\mathbf v\cdot\mathbf v=\|\mathbf v\|^2=0$ → $\mathbf v=\mathbf 0$ (2022 기말 11번).
[헷갈리기 쉬운 점]
이 사실이 직교분해의 유일성 증명에 쓰인다.`);

EXP("ps51-t7", R`[판단]
거짓.
[쓰는 개념]
최적 근사 정리 (5.1 노트 Theorem 5.6).
[왜 그런가]
$W$ 안에서 $\mathbf y$에 가장 가까운 점은 $\mathrm{proj}_W\mathbf y$ 자체다. $\mathbf y-\mathrm{proj}_W\mathbf y$는 $W$에 수직인 오차 성분이라 보통 $W$ 안에 있지도 않다.
[헷갈리기 쉬운 점]
"근사값"과 "오차"를 뒤바꾼 문장이다.`);

EXP("ps51-t8", R`[판단]
거짓.
[쓰는 개념]
$UU^T$는 $\mathrm{Col}U$ 위로의 사영행렬 (5.1 노트 Theorem 5.7).
[왜 그런가]
사영하면 $\mathrm{Col}U$ 밖의 벡터는 바뀐다. 예: $U=\mathbf e_1$ ($n=2,p=1$)이면 $UU^T\mathbf e_2=\mathbf 0\ne\mathbf e_2$. $p=n$(정사각 직교행렬)일 때만 $UU^T=I$.
[헷갈리기 쉬운 점]
$U^TU=I$는 항상 참, $UU^T=I$는 정사각일 때만 참.`);

EXP("ps55-t1", R`[판단]
거짓.
[쓰는 개념]
기저에는 영벡터가 들어갈 수 없다 (4.1–2 노트 Definition 4.4).
[왜 그런가]
$c\ne0$이면 여전히 직교기저다. 그런데 $c=0$이면 $\mathbf v_3$ 자리에 영벡터가 들어가 독립성이 깨진다. "스칼라 $c$"에 0이 포함되므로 거짓.
[헷갈리기 쉬운 점]
그람-슈미트의 "2′단계"처럼 크기를 바꾸는 건 0이 아닌 배수일 때만 안전하다.`);

EXP("ps55-t2", R`[판단]
참.
[쓰는 개념]
Theorem 5.4 (5.5–6 노트): $\mathrm{Span}\{\mathbf x_1..\mathbf x_k\}=\mathrm{Span}\{\mathbf v_1..\mathbf v_k\}$ ($1\le k\le p$).
[왜 그런가]
각 단계에서 $\mathbf v_k$는 $\mathbf x_k$에서 앞 벡터들 방향 성분만 뺀 것이라, 생성하는 공간은 그대로이고 직교성만 생긴다.
[헷갈리기 쉬운 점]
이 성질 때문에 QR 분해의 $R$이 상삼각이 된다.`);

EXP("ps55-t3", R`[판단]
참.
[쓰는 개념]
$Q^TQ=I$ (5.5–6 노트 Theorem 5.1).
[왜 그런가]
$A=QR$의 양변 왼쪽에 $Q^T$를 곱하면 $Q^TA=Q^TQR=R$.
[헷갈리기 쉬운 점]
$R$의 성분을 하나씩 구할 때 $r_{ik}=\mathbf q_i\cdot\mathbf x_k$로 계산하는 이유다.`);

EXP("ps55-t4", R`[판단]
거짓.
[쓰는 개념]
Theorem 5.2 (5.1 노트): **0이 아닌** 벡터들의 직교집합이어야 선형독립.
[왜 그런가]
$\{\mathbf v_1,\mathbf v_2,\mathbf 0\}$도 직교집합이다(영벡터는 모든 벡터와 직교). 하지만 영벡터가 있으니 독립이 아니고 기저도 아니다.
[헷갈리기 쉬운 점]
"직교 ⇒ 독립"에는 "0이 아닌"이라는 조건이 항상 붙는다.`);

EXP("ps55-t5", R`[판단]
참.
[쓰는 개념]
직교분해 정리 (5.1 노트 Theorem 5.4).
[왜 그런가]
$\mathbf x-\mathrm{proj}_W\mathbf x=\mathbf 0$이면 $\mathbf x=\mathrm{proj}_W\mathbf x\in W$가 되어 가정에 모순이다.
[헷갈리기 쉬운 점]
그람-슈미트에서 $\mathbf v_{k+1}\ne\mathbf 0$을 보장하는 근거가 바로 이것이다 ($\mathbf x_{k+1}\notin W_k$).`);

EXP("ps55-t6", R`[판단]
참.
[쓰는 개념]
Theorem 5.5 (5.5–6 노트): $Q$의 열은 $\mathrm{Col}A$의 정규직교기저.
[왜 그런가]
$Q$의 열은 $A$의 열에 그람-슈미트를 적용해 만든 것이라 같은 공간을 생성하고 정규직교다 (2023 기말 14번: $\mathrm{Col}A=\mathrm{Col}Q$).
[헷갈리기 쉬운 점]
$A$의 열이 독립이라는 조건이 있어야 그람-슈미트 중간에 영벡터가 나오지 않는다.`);

EXP("ps55-t7", R`[판단]
참.
[쓰는 개념]
Theorem 5.5 (5.5–6 노트): $R$은 가역 상삼각행렬.
[왜 그런가]
$R\mathbf x=\mathbf 0$이면 $A\mathbf x=Q(R\mathbf x)=\mathbf 0$이고, $A$의 열이 독립이라 $\mathbf x=\mathbf 0$. 영공간이 자명하니 $R$은 가역이다.
[헷갈리기 쉬운 점]
상삼각행렬이 가역 ⇔ 대각성분이 모두 0이 아님. QR에서는 대각성분이 양수로 정해진다.`);

EXP("ps55-t8", R`[판단]
참.
[쓰는 개념]
정사영은 행렬 곱 $UU^T\mathbf x$ (5.1 노트 Theorem 5.7). 행렬변환은 선형.
[왜 그런가]
$W$의 정규직교기저로 $U$를 만들면 $T(\mathbf x)=UU^T\mathbf x$. 행렬을 곱하는 변환이라 $T(\mathbf x+\mathbf y)=T(\mathbf x)+T(\mathbf y)$, $T(c\mathbf x)=cT(\mathbf x)$가 성립한다.
[헷갈리기 쉬운 점]
사영행렬은 대칭이고 $P^2=P$다 (5.2–4 노트 Theorem 5.4).`);

EXP("ps64-t1", R`[판단]
참.
[쓰는 개념]
Hermitian 행렬의 고유값은 실수 (6.4 노트 Theorem 6.2). 행렬식 = 고유값의 곱.
[왜 그런가]
실수들의 곱은 실수이므로 행렬식도 실수다.
[헷갈리기 쉬운 점]
성분에 $i$가 있어도 Hermitian이면 고유값·행렬식·trace는 모두 실수다.`);

EXP("ps64-t2", R`[판단]
참.
[쓰는 개념]
$(A^HA)^H=A^HA$ (Hermitian), positive definite ⇔ $\mathbf z^HS\mathbf z>0$ ($\mathbf z\ne\mathbf 0$) (6.4 노트).
[왜 그런가]
$\mathbf z^HA^HA\mathbf z=(A\mathbf z)^H(A\mathbf z)=\|A\mathbf z\|^2$. 열이 독립이라 $\mathbf z\ne\mathbf 0$이면 $A\mathbf z\ne\mathbf 0$ → 양수.
[헷갈리기 쉬운 점]
실수판이 $A^TA$의 양정치성이다. 그래서 열이 독립이면 정규방정식의 $A^TA$가 가역이다.`);

EXP("ps64-t3", R`[판단]
참.
[쓰는 개념]
Hermitian의 고유값은 실수 (6.4 노트).
[왜 그런가]
$K^H=-K$이면 $(iK)^H=-iK^H=iK$라 $iK$는 Hermitian이다. $K\mathbf x=\lambda\mathbf x$이면 $iK\mathbf x=i\lambda\mathbf x$이고 $i\lambda$는 실수 → $\lambda$는 순허수(또는 0).
[헷갈리기 쉬운 점]
실수판: 반대칭 행렬($A^T=-A$)의 고유값도 순허수다. 예: 회전 $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$의 고유값 $\pm i$.`);

EXP("ps64-t4", R`[판단]
참.
[쓰는 개념]
$\det(M^H)=\overline{\det M}$ (6.4 노트).
[왜 그런가]
$\det(A^H-\bar\lambda I)=\det\big((A-\lambda I)^H\big)=\overline{\det(A-\lambda I)}$. $\lambda$가 $A$의 고유값이면 오른쪽이 0이므로 $\bar\lambda$가 $A^H$의 고유값이다.
[헷갈리기 쉬운 점]
실수 행렬의 전치 $A^T$는 고유값이 $A$와 **같다**. 켤레가 붙는 건 복소 켤레전치 때문이다.`);

EXP("ps64-t5", R`[판단]
참.
[쓰는 개념]
Hermitian: $H^H=H$, 유니터리: $H^HH=I$ (6.4 노트).
[왜 그런가]
1) $(I-2\mathbf u\mathbf u^H)^H=I-2\mathbf u\mathbf u^H$ → Hermitian
2) $(I-2\mathbf u\mathbf u^H)^2=I-4\mathbf u\mathbf u^H+4\mathbf u(\mathbf u^H\mathbf u)\mathbf u^H=I$ ($\mathbf u^H\mathbf u=1$)
3) Hermitian이면서 제곱이 $I$ → $H^HH=I$ → 유니터리
[헷갈리기 쉬운 점]
이것이 Householder 반사로, $\mathbf u$에 수직인 초평면에 대한 거울 반사다 (일반적인 지식 기준).`);

EXP("ps64-t6", R`[판단]
참.
[쓰는 개념]
$(S^{-1})^H=(S^H)^{-1}$ (6.4 노트).
[왜 그런가]
$S^H=S$이므로 $(S^{-1})^H=(S^H)^{-1}=S^{-1}$.
[헷갈리기 쉬운 점]
실수판: 대칭행렬의 역행렬도 대칭이다.`);

EXP("ps64-01", R`[무엇을 묻나]
$2\times2$ Hermitian 행렬의 고유값.
[쓰는 개념]
특성방정식 $\lambda^2-(\mathrm{tr})\lambda+\det=0$. Hermitian이라 답은 실수여야 한다 (6.4 노트 Theorem 6.2).
[풀이]
1) $\mathrm{tr}S=0+1=1$
2) $\det S=0\cdot1-(1-i)(1+i)=-|1-i|^2=-2$
3) $\lambda^2-\lambda-2=(\lambda-2)(\lambda+1)=0$ → $2,\ -1$
[오답이 왜 틀렸나]
$1\pm i$는 비대각 성분을 고유값으로 착각한 것(Hermitian 고유값은 실수!), $1,0$은 대각성분, $\pm\sqrt2$는 trace를 빠뜨린 것이다.`);

EXP("ps65-01", R`[무엇을 묻나]
거듭제곱법의 처음 두 추정값.
[쓰는 개념]
거듭제곱법(6.5 노트): $A\mathbf x_k$를 계산하고, 그 최대 성분을 $\mu_k$(고유값 추정)로, $A\mathbf x_k/\mu_k$를 다음 $\mathbf x_{k+1}$로.
[풀이]
1) $A\mathbf x_0=(5,2)$ → $\mu_0=5$, $\mathbf x_1=(1,\ 0.4)$
2) $A\mathbf x_1=(5+0.8,\ 2+0.8)=(5.8,\ 2.8)$ → $\mu_1=5.8$
3) 실제 고유값은 $6,\ 1$이라 $\mu_k\to6$ (다음 추정은 약 5.97)
[오답이 왜 틀렸나]
$5,6$은 정답 고유값을 미리 쓴 것, $1,5$는 $\mathbf x_0$의 최대 성분을 $\mu_0$로 쓴 것, $5,2$는 스케일링 없이 성분을 읽은 것이다.`);

EXP("ps65-t1", R`[판단]
거짓.
[쓰는 개념]
거듭제곱법의 수렴 속도는 $|\lambda_2/\lambda_1|$로 정해진다 (6.5 노트).
[왜 그런가]
가장 큰 두 고유값이 대략 $4$와 $-4$로 절댓값이 거의 같아 비율이 1에 가깝다. 그러면 $(\lambda_2/\lambda_1)^k$가 아주 천천히 줄어 수렴이 매우 느리다.
[헷갈리기 쉬운 점]
이럴 땐 이동 역거듭제곱법($\alpha\approx4$)을 쓰면 4 근처 고유값만 크게 부각되어 빨리 수렴한다.`);

EXP("ps65-t2", R`[판단]
참.
[쓰는 개념]
이동 역거듭제곱법의 원리 (6.5 노트).
[왜 그런가]
$A\mathbf x=\lambda\mathbf x$ → $(A-\alpha I)\mathbf x=(\lambda-\alpha)\mathbf x$. $\alpha\ne\lambda$라 $\lambda-\alpha\ne0$이고, 양변에 $(A-\alpha I)^{-1}$을 곱하고 $\lambda-\alpha$로 나누면 $(A-\alpha I)^{-1}\mathbf x=\frac{1}{\lambda-\alpha}\mathbf x$.
[헷갈리기 쉬운 점]
$\alpha$가 $\lambda$에 가까울수록 $\frac1{\lambda-\alpha}$가 매우 커져, 거듭제곱법이 그 고유벡터로 빠르게 수렴한다.`);

EXP("ps65-t3", R`[판단]
참.
[쓰는 개념]
ps65-t2의 역 (6.5 노트 이동 역거듭제곱법).
[왜 그런가]
$\mu=\frac{1}{\lambda-\alpha}$를 $\lambda$에 대해 풀면 $\lambda=\alpha+\frac1\mu$.
[헷갈리기 쉬운 점]
역거듭제곱법에서 구한 $\mu$를 그대로 답으로 쓰면 안 되고, 반드시 $\alpha+1/\mu$로 되돌려야 한다.`);

EXP("ps81-01", R`[무엇을 묻나]
세 벡터가 만드는 평행육면체의 부피.
[쓰는 개념]
부피 $=|\mathbf a\cdot(\mathbf b\times\mathbf c)|$ (8.1–2 노트 스칼라 삼중곱).
[풀이]
1) $\mathbf b\times\mathbf c=(1\cdot4-2\cdot1,\ 2\cdot2-(-1)\cdot4,\ -1\cdot1-1\cdot2)=(2,\ 8,\ -3)$
2) $\mathbf a\cdot(2,8,-3)=2+16-9=9$
3) 부피 $=|9|=9$
[오답이 왜 틀렸나]
$-9$는 부피에 음수를 쓴 것, $27$은 계산 실수, $\sqrt{77}=\|\mathbf b\times\mathbf c\|$는 밑면 넓이다.`);

EXP("ps81-02", R`[무엇을 묻나]
내적과 외적이 주어졌을 때 두 벡터 사이의 각.
[쓰는 개념]
$\mathbf a\cdot\mathbf b=\|\mathbf a\|\|\mathbf b\|\cos\theta$, $\|\mathbf a\times\mathbf b\|=\|\mathbf a\|\|\mathbf b\|\sin\theta$ (8.1–2 노트 Theorem 8.2).
[풀이]
1) $\|\mathbf a\times\mathbf b\|=\sqrt{1+4+4}=3$
2) 나누면 $\tan\theta=\frac{3}{\sqrt3}=\sqrt3$
3) $0\le\theta\le\pi$이고 $\cos\theta>0$ → $\theta=\pi/3$
[오답이 왜 틀렸나]
$\pi/6$은 $\tan$를 거꾸로 나눈 것, $\pi/4$는 계산 없이 고른 값, $2\pi/3$은 내적이 양수라는 점(예각)을 놓친 것이다.`);

EXP("ps81-03", R`[무엇을 묻나]
세 점을 지나는 평면과 점 $P$ 사이의 거리.
[쓰는 개념]
거리 = 평행육면체 부피 ÷ 밑면 넓이 (8.1–2 노트, 2022 기말 19번).
[풀이]
1) $\mathbf a=\overrightarrow{QR}=(-1,2,0)$, $\mathbf b=\overrightarrow{QS}=(-1,0,3)$, $\mathbf c=\overrightarrow{QP}=(1,1,4)$
2) $\mathbf b\times\mathbf c=(-3,\ 7,\ -1)$, $\mathbf a\cdot(\mathbf b\times\mathbf c)=3+14+0=17$ (부피)
3) $\mathbf a\times\mathbf b=(6,\ 3,\ 2)$, $\|\mathbf a\times\mathbf b\|=7$ (밑면 넓이)
4) $d=17/7$
5) 검산: 평면 $6x+3y+2z=6$에서 $\frac{|12+3+8-6|}{7}=\frac{17}{7}$ ✓
[오답이 왜 틀렸나]
$17$은 밑면 넓이로 나누지 않은 것, $7/17$은 거꾸로 나눈 것, $17/\sqrt{14}$는 밑면으로 다른 면을 쓴 것이다.`);

EXP("ps81-04", R`[무엇을 묻나]
원하는 토크를 내는 데 필요한 힘의 크기.
[쓰는 개념]
토크 $\boldsymbol\tau=\mathbf r\times\mathbf F$, $\|\boldsymbol\tau\|=\|\mathbf r\|\|\mathbf F\|\sin\theta$ (8.1–2 노트 Torque).
[풀이]
1) $\mathbf r=0.3\,\mathbf j$ (m), 힘 방향 $(0,3,-4)$
2) $\mathbf j$와 $(0,3,-4)$ 사이: $\cos\theta=\frac35$ → $\sin\theta=\frac45$
3) $100=0.3\cdot\|\mathbf F\|\cdot0.8=0.24\|\mathbf F\|$ → $\|\mathbf F\|\approx417$ N
[오답이 왜 틀렸나]
약 556 N은 $\sin$ 대신 $\cos=3/5$를 쓴 것, 약 333 N은 $\sin\theta=1$로 본 것, 500 N은 단위(30 cm)를 섞은 계산 실수다.`);

EXP("ps81-t1", R`[판단]
참.
[쓰는 개념]
세 벡터가 한 평면 위 ⇔ 스칼라 삼중곱(부피)이 0 (8.1–2 노트).
[왜 그런가]
$\det\begin{bmatrix}1&5&-2\\3&-1&0\\5&9&-4\end{bmatrix}=1(4-0)-5(-12-0)-2(27+5)=4+60-64=0$. 부피가 0이라 한 평면 위에 있다.
[헷갈리기 쉬운 점]
행렬식이 0 ⇔ 세 벡터가 선형종속 ⇔ 한 평면(원점을 지나는) 위.`);

EXP("ps81-t2", R`[판단]
참.
[쓰는 개념]
외적의 분배법칙과 반교환성, $\mathbf b\times\mathbf b=\mathbf 0$ (8.1–2 노트).
[왜 그런가]
$\mathbf c=-\mathbf a-\mathbf b$를 넣으면 $\mathbf b\times\mathbf c=\mathbf b\times(-\mathbf a-\mathbf b)=-\mathbf b\times\mathbf a-\mathbf 0=\mathbf a\times\mathbf b$. 같은 방법으로 $\mathbf c\times\mathbf a=(-\mathbf a-\mathbf b)\times\mathbf a=-\mathbf b\times\mathbf a=\mathbf a\times\mathbf b$.
[헷갈리기 쉬운 점]
기하적으로 세 벡터가 삼각형을 이루면 어느 두 변으로 외적을 해도 같은 넓이·방향(2배 넓이)이 나온다.`);

EXP("ps81-t3", R`[판단]
참.
[쓰는 개념]
$\|\mathbf u\times\mathbf v\|=\|\mathbf u\|\|\mathbf v\|\sin\theta$ (8.1–2 노트 Theorem 8.2).
[왜 그런가]
$\|\mathbf u\|=3$, $\|\mathbf v\|=5$이고 $\mathbf u$는 $xy$평면에서 돌기 때문에 $\mathbf v=5\mathbf j$와 수직이 될 수 있다. 그때 $\sin\theta=1$로 최댓값 $15$.
[헷갈리기 쉬운 점]
평행할 때 0으로 최소다. 외적 크기는 "두 벡터가 만드는 평행사변형의 넓이"라 수직일 때 가장 넓다.`);
})();
