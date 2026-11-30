/* 4·5장 노트 예제 풀이 — 단계별 해설 */
(function () {
EXP("p41-01", R`[무엇을 묻나]
영공간 $\mathrm{Nul}A$를 생성하는 벡터가 **아닌** 것.
[쓰는 개념]
영공간의 생성집합은 $A\mathbf x=\mathbf 0$의 일반해를 자유변수별로 나눠 얻는다 (4.1–2 노트 Example 4.10).
[풀이]
1) RREF에서 $x_1=2x_2+x_4-3x_5$, $x_3=-2x_4+2x_5$ (자유변수 $x_2,x_4,x_5$)
2) $x_2=1$: $(2,1,0,0,0)$ / $x_4=1$: $(1,0,-2,1,0)$ / $x_5=1$: $(-3,0,2,0,1)$
3) $(2,0,-2,1,0)$은 $x_2=x_5=0$, $x_4=1$인데 $x_1=1$이어야 하는 자리가 2라서 해가 아니다
4) 확인: $A$의 1행과 내적 $-6+0+2+1+0=-3\ne0$
[오답이 왜 틀렸나]
나머지 세 벡터는 노트의 $\mathbf u,\mathbf v,\mathbf w$ 그대로라 모두 영공간을 생성한다.`);

EXP("p41-02", R`[무엇을 묻나]
열공간 $\mathrm{Col}A$의 기저.
[쓰는 개념]
Theorem 4.6 (4.1–2 노트): 피벗 열 **번호**는 RREF에서 찾고, 기저 벡터는 **원래** $A$에서 가져온다. 행 연산은 열 사이의 관계는 보존하지만 열공간은 바꾼다 (Example 4.13–4.14).
[풀이]
1) 피벗 열이 1, 2, 5열 → 기저는 $\{\mathbf a_1,\mathbf a_2,\mathbf a_5\}$
2) 나머지 열은 피벗 열의 결합: $\mathbf a_3=-3\mathbf a_1+2\mathbf a_2$, $\mathbf a_4=5\mathbf a_1-\mathbf a_2$
[오답이 왜 틀렸나]
RREF의 1, 2, 5열은 넷째 성분이 모두 0이라 $A$의 열공간과 다른 공간을 만든다(노트가 따로 경고한 함정). 다섯 열 전부는 종속이라 기저가 아니고, $\{\mathbf a_3,\mathbf a_4\}$는 비피벗 열이다.`);

EXP("p41-03", R`[무엇을 묻나]
$\mathbf v_3$를 $\mathbf v_1,\mathbf v_2$의 선형결합으로 나타내기.
[쓰는 개념]
생성집합 정리(4.1–2 노트 Theorem 4.5, Example 4.15): 나머지의 결합인 벡터는 빼도 Span이 같다.
[풀이]
1) $c_1(0,2,-1)+c_2(2,2,0)=(6,16,-5)$
2) 셋째 성분: $-c_1=-5$ → $c_1=5$
3) 첫째 성분: $2c_2=6$ → $c_2=3$
4) 둘째 성분으로 검산: $10+6=16$ ✓
[오답이 왜 틀렸나]
$3\mathbf v_1+5\mathbf v_2$는 계수를 바꾼 것, 음수가 들어간 보기는 부호 실수다. 성분 하나씩 비교하면 바로 정해진다.`);

EXP("p43-01", R`[무엇을 묻나]
기저 $\{\mathbf u_1,\mathbf u_2\}$에 대한 $\mathbf w$의 좌표.
[쓰는 개념]
$[\mathbf w]_{\mathcal B}=P_{\mathcal B}^{-1}\mathbf w$, $P_{\mathcal B}=[\mathbf u_1\ \mathbf u_2]$ (4.3–4 노트 좌표계).
[풀이]
1) $P=\begin{bmatrix}2&3\\-4&8\end{bmatrix}$, $\det=16+12=28$
2) $P^{-1}=\frac1{28}\begin{bmatrix}8&-3\\4&2\end{bmatrix}$
3) $P^{-1}(1,1)=\frac1{28}(5,\ 6)=(5/28,\ 3/14)$
4) 검산: $\frac5{28}(2,-4)+\frac{6}{28}(3,8)=\left(\frac{28}{28},\frac{28}{28}\right)=(1,1)$ ✓
[오답이 왜 틀렸나]
$(3/14,5/28)$은 순서를 바꾼 것, $(1,1)$은 표준좌표 그대로, $(5/14,3/28)$은 분모를 섞은 것이다.`);

EXP("p43-02", R`[무엇을 묻나]
네 개의 매개변수로 쓴 부분공간의 차원.
[쓰는 개념]
차원 = 기저 벡터의 개수 (4.3–4 노트 Definition 4.1). 생성집합에서 종속인 벡터를 빼면 기저가 남는다 (Example 4.2).
[풀이]
1) 매개변수별로 쪼개기: $a(1,5,0,0)+b(-3,0,1,0)+c(6,0,-2,0)+d(0,4,-1,5)$
2) $\mathbf v_3=(6,0,-2,0)=-2\mathbf v_2$ → 뺀다
3) $\mathbf v_1,\mathbf v_2,\mathbf v_4$는 독립 ($\mathbf v_4$만 넷째 성분이 0이 아니고, $\mathbf v_1,\mathbf v_2$는 상수배가 아님)
4) $\dim H=3$
[오답이 왜 틀렸나]
$4$는 매개변수 개수를 그대로 센 것이다. 매개변수가 4개여도 생성 벡터가 종속이면 차원이 줄어든다.`);

EXP("p43-03", R`[무엇을 묻나]
영공간과 열공간의 차원.
[쓰는 개념]
$\dim\mathrm{Col}A=$ 피벗 열 개수 $r$, $\dim\mathrm{Nul}A=n-r$ (4.3–4 노트 Theorem 4.6, Example 4.4).
[풀이]
1) 사다리꼴의 피벗: 1열, 3열 → $r=2$ → $\dim\mathrm{Col}A=2$
2) 자유변수 $x_2,x_4,x_5$ → $\dim\mathrm{Nul}A=5-2=3$
3) 검산: $2+3=5=n$ (랭크 정리) ✓
[오답이 왜 틀렸나]
$(2,3)$은 두 값을 바꾼 것, $(3,3)$과 $(1,2)$는 피벗이나 자유변수를 잘못 센 것이다.`);

EXP("p45-01", R`[무엇을 묻나]
$\mathcal B$-좌표 $(3,1)$의 $\mathcal C$-좌표.
[쓰는 개념]
$[\mathbf x]_{\mathcal C}=P(\mathcal B;\mathcal C)[\mathbf x]_{\mathcal B}$, 열 = $[\mathbf b_i]_{\mathcal C}$ (4.5 노트 Example 1).
[풀이]
1) $[\mathbf b_1]_{\mathcal C}=(4,1)$, $[\mathbf b_2]_{\mathcal C}=(-6,1)$ → **열로** 세움: $P=\begin{bmatrix}4&-6\\1&1\end{bmatrix}$
2) $P(3,1)=(12-6,\ 3+1)=(6,4)$
3) 직접 확인: $3(4\mathbf c_1+\mathbf c_2)+(-6\mathbf c_1+\mathbf c_2)=6\mathbf c_1+4\mathbf c_2$ ✓
[오답이 왜 틀렸나]
$(12,3)$은 $\mathbf b_1$ 부분만 3배 하고 $\mathbf b_2$를 빠뜨린 것, $(3,1)$은 $\mathcal B$-좌표 그대로, $(18,2)$는 $\mathbf b_2$의 계수 부호를 모두 뒤집은 것이다.`);

EXP("p45-02", R`[무엇을 묻나]
$\mathcal B$에서 $\mathcal C$로의 좌표 변환 행렬.
[쓰는 개념]
$[\mathbf c_1\ \mathbf c_2\,|\,\mathbf b_1\ \mathbf b_2]\sim[I\,|\,P(\mathcal B;\mathcal C)]$ (4.5 노트 Example 2).
[풀이]
1) $\left[\begin{array}{rr|rr}1&3&-9&-5\\-4&-5&1&-1\end{array}\right]$
2) $R_2+4R_1$: $(0,7\,|\,-35,-21)$ → $\div7$: $(0,1\,|\,-5,-3)$
3) $R_1-3R_2$: $(1,0\,|\,6,4)$
4) $P(\mathcal B;\mathcal C)=\begin{bmatrix}6&4\\-5&-3\end{bmatrix}$
5) 검산: $6\mathbf c_1-5\mathbf c_2=(6-15,\ -24+25)=(-9,1)=\mathbf b_1$ ✓
[오답이 왜 틀렸나]
$\begin{bmatrix}-3&-4\\5&6\end{bmatrix}$은 역방향 $P(\mathcal C;\mathcal B)$, $\begin{bmatrix}6&-5\\4&-3\end{bmatrix}$은 전치, 마지막 보기는 $\mathbf b$를 그대로 세운 것이다.`);

EXP("p45-03", R`[무엇을 묻나]
$\mathbb P_2$의 기저에 대한 $-1+2t$의 좌표.
[쓰는 개념]
$[\mathbf x]_{\mathcal B}=P(\mathcal B;\mathcal C)^{-1}[\mathbf x]_{\mathcal C}$, $\mathcal C=\{1,t,t^2\}$ (4.5 노트 연습문제 2).
[풀이]
1) $P(\mathcal B;\mathcal C)=\begin{bmatrix}1&3&0\\-2&-5&2\\1&4&3\end{bmatrix}$ (각 다항식의 계수를 열로)
2) $[-1+2t]_{\mathcal C}=(-1,2,0)$
3) $P\mathbf c=(-1,2,0)$을 풀면 $\mathbf c=(5,-2,1)$
4) 검산: $5(1-2t+t^2)-2(3-5t+4t^2)+(2t+3t^2)=-1+2t+0t^2$ ✓
[오답이 왜 틀렸나]
$(-1,2,0)$은 표준기저 좌표, $(1,-2,5)$는 순서를 뒤집은 것, $(-5,2,-1)$은 부호를 뒤집은 것이다.`);

EXP("p51-01", R`[무엇을 묻나]
직교기저로 벡터를 나타내는 계수.
[쓰는 개념]
Theorem 5.3 (5.1 노트): 직교기저면 $c_j=\dfrac{\mathbf y\cdot\mathbf u_j}{\mathbf u_j\cdot\mathbf u_j}$ (연립방정식을 풀 필요 없음).
[풀이]
1) $c_1=\frac{18+1-8}{9+1+1}=\frac{11}{11}=1$
2) $c_2=\frac{-6+2-8}{1+4+1}=\frac{-12}{6}=-2$
3) $c_3=\frac{-6-4-56}{1+16+49}=\frac{-66}{66}=-1$
4) $\mathbf y=\mathbf u_1-2\mathbf u_2-\mathbf u_3$
[오답이 왜 틀렸나]
$11\mathbf u_1-12\mathbf u_2-66\mathbf u_3$은 분모 $\mathbf u_j\cdot\mathbf u_j$로 나누지 않은 것, 나머지는 부호나 순서 실수다.`);

EXP("p51-02", R`[무엇을 묻나]
$W$ 위로의 정사영 $\hat{\mathbf y}$.
[쓰는 개념]
직교분해 정리(5.1 노트 Theorem 5.4, Example 3): 직교기저면 $\hat{\mathbf y}=\sum\frac{\mathbf y\cdot\mathbf u_i}{\mathbf u_i\cdot\mathbf u_i}\mathbf u_i$.
[풀이]
1) 직교 확인: $\mathbf u_1\cdot\mathbf u_2=-4+5-1=0$ ✓
2) $\frac{\mathbf y\cdot\mathbf u_1}{\mathbf u_1\cdot\mathbf u_1}=\frac{9}{30}$, $\frac{\mathbf y\cdot\mathbf u_2}{\mathbf u_2\cdot\mathbf u_2}=\frac36=\frac12$
3) $\hat{\mathbf y}=\frac{9}{30}(2,5,-1)+\frac{15}{30}(-2,1,1)=\frac1{30}(-12,60,6)=\left(-\frac25,\ 2,\ \frac15\right)$
[오답이 왜 틀렸나]
$(7/5,0,14/5)$는 수직 성분 $\mathbf z=\mathbf y-\hat{\mathbf y}$, $(1,2,3)$은 $\mathbf y$ 그대로, $(-2,1,1)$은 $\mathbf u_2$다.`);

EXP("p52-01", R`[무엇을 묻나]
해가 없는 $A\mathbf x=\mathbf b$의 최소제곱해.
[쓰는 개념]
정규방정식 $A^TA\mathbf x=A^T\mathbf b$ (5.2–4 노트 Example 1).
[풀이]
1) $A^TA=\begin{bmatrix}17&1\\1&5\end{bmatrix}$, $A^T\mathbf b=(19,\ 11)$
2) $\det=84$, $(A^TA)^{-1}=\frac1{84}\begin{bmatrix}5&-1\\-1&17\end{bmatrix}$
3) $\hat{\mathbf x}=\frac1{84}(95-11,\ -19+187)=\frac1{84}(84,168)=(1,2)$
[오답이 왜 틀렸나]
$(19,11)$은 $A^T\mathbf b$에서 멈춘 것, $(2,1)$은 순서를 바꾼 것, $(1/2,0)$은 엉뚱한 계산이다.`);

EXP("p52-02", R`[무엇을 묻나]
세 점에 맞는 최소제곱 직선.
[쓰는 개념]
$A=\begin{bmatrix}1&x_i\end{bmatrix}$, 정규방정식 $A^TA\boldsymbol\beta=A^T\mathbf y$ (5.2–4 노트 5.4절 Example 1).
[풀이]
1) $A^TA=\begin{bmatrix}3&2\\2&6\end{bmatrix}$, $A^T\mathbf y=(5,6)$
2) $\boldsymbol\beta=\frac1{14}\begin{bmatrix}6&-2\\-2&3\end{bmatrix}\begin{bmatrix}5\\6\end{bmatrix}=\frac1{14}(18,8)=\left(\frac97,\frac47\right)$
3) $y=\frac97+\frac47x$
[오답이 왜 틀렸나]
$\frac47+\frac97x$는 절편과 기울기를 바꾼 것, 나머지는 두 점만 지나게 그은 직선이다. 최소제곱 직선은 세 점 어느 것도 정확히 지나지 않을 수 있다.`);

EXP("p52-03", R`[무엇을 묻나]
이차 최소제곱 곡선의 $x^2$ 계수.
[쓰는 개념]
계수에 대해 선형인 모형이면 곡선이어도 최소제곱을 쓴다 (5.2–4 노트 5.4절 Example 2). $A$의 열은 $1,x,x^2$.
[풀이]
1) $A^TA=\begin{bmatrix}4&10&30\\10&30&100\\30&100&354\end{bmatrix}$, $A^T\mathbf b=(13,26,72)$
2) 풀면 $(\beta_0,\beta_1,\beta_2)=(15.25,\ -10.05,\ 1.75)$
3) $\beta_2=1.75$
[오답이 왜 틀렸나]
$-10.05$는 $\beta_1$, $15.25$는 $\beta_0$이다. 무엇을 묻는지($x^2$의 계수) 끝까지 확인하자.`);

EXP("p55-01", R`[무엇을 묻나]
$Q$가 주어졌을 때 $A=QR$의 $R$.
[쓰는 개념]
$R=Q^TA$, $r_{ik}=\mathbf q_i\cdot\mathbf a_k$ (5.5–6 노트 연습문제 1, Theorem 5.5).
[풀이]
1) $r_{11}=\frac16(25+1+9+1)=6$
2) $r_{12}=\frac16(45+7+15+5)=12$
3) $r_{22}=\frac16(-9+35-5+15)=6$
4) $r_{21}=0$ (상삼각) → $R=\begin{bmatrix}6&12\\0&6\end{bmatrix}$
[오답이 왜 틀렸나]
하삼각 보기는 전치, $\begin{bmatrix}1&2\\0&1\end{bmatrix}$은 6으로 한 번 더 나눈 것, 36이 있는 보기는 $\frac16$을 곱하지 않고 6을 곱한 것이다.`);

EXP("p55-02", R`[무엇을 묻나]
$Q$가 주어졌을 때 $R$.
[쓰는 개념]
$R=Q^TA$ (5.5–6 노트 연습문제 1).
[풀이]
1) $r_{11}=\frac17(4+25+4+16)=7$
2) $r_{12}=\frac17(-6+35-4+24)=7$
3) $r_{22}=\frac17(15+14+8+12)=7$
4) $R=\begin{bmatrix}7&7\\0&7\end{bmatrix}$
[오답이 왜 틀렸나]
하삼각은 전치, 49는 $\frac17$ 대신 7을 곱한 것, 1은 한 번 더 나눈 것이다.`);

EXP("p55-03", R`[무엇을 묻나]
그람-슈미트의 두 번째 벡터 $\mathbf v_2$.
[쓰는 개념]
$\mathbf v_2=\mathbf x_2-\frac{\mathbf x_2\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}\mathbf v_1$ (5.5–6 노트 Theorem 5.4, 5.6절 Example 1).
[풀이]
1) $\mathbf v_1=\mathbf x_1=(1,1,1,1)$, $\mathbf x_2=(0,1,1,1)$
2) $\frac{\mathbf x_2\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}=\frac34$
3) $\mathbf v_2=(0,1,1,1)-\frac34(1,1,1,1)=\frac14(-3,1,1,1)$
[오답이 왜 틀렸나]
$(0,1,1,1)$은 $\mathbf x_2$ 그대로, $\frac34(1,1,1,1)$은 빼는 사영 성분 자체, $\frac13(0,-2,1,1)$은 셋째 벡터 $\mathbf v_3$다.`);

EXP("p55-04", R`[무엇을 묻나]
그람-슈미트로 QR 분해할 때의 연산량.
[쓰는 개념]
그람-슈미트 알고리즘의 계산량 (5.5–6 노트 5.6절).
[풀이]
1) $k$번째 단계: 내적 $(k-1)(2m-1)$ + $\mathbf v_k$ 계산 $2(k-1)m$ + 정규화 $3m$ = $(4m-1)(k-1)+3m$
2) $k=1..n$ 합: $(4m-1)\frac{n(n-1)}{2}+3mn\approx2mn^2$
[오답이 왜 틀렸나]
$2m^2n$은 $m$과 $n$을 바꾼 것, $n^3/3$은 정사각행렬 LU 분해 쪽 크기, $mn$은 한 번 훑는 비용이다. QR을 구한 뒤 $R\mathbf x=Q^T\mathbf b$는 $2mn+n^2$이면 풀린다.`);
})();
