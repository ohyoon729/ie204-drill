/* 8~9장 노트(외적·벡터함수·방향도함수) — 단계별 해설 */
(function () {
EXP("c81-01", R`[판단]
참.
[쓰는 개념]
Theorem 8.1 외적의 직교성 (8.1–2 노트 p.3).
[왜 그런가]
$(\mathbf a\times\mathbf b)\cdot\mathbf a$는 행이 $\mathbf a,\mathbf a,\mathbf b$인 행렬식과 같다. 같은 행이 두 번 있으니 0이다. $\mathbf b$도 마찬가지.
[헷갈리기 쉬운 점]
수직인 방향은 두 개($\pm$)인데, 그중 오른손 법칙으로 정한 쪽이 $\mathbf a\times\mathbf b$다.`);

EXP("c81-02", R`[판단]
참.
[쓰는 개념]
Theorem 8.2 외적의 크기 (8.1–2 노트 p.4).
[왜 그런가]
평행사변형의 넓이 = 밑변 $\|\mathbf a\|$ × 높이 $\|\mathbf b\|\sin\theta$. 외적의 크기가 바로 이 값이다.
[헷갈리기 쉬운 점]
삼각형은 그 절반. $\sin0=0$이라 $\mathbf a\times\mathbf b=\mathbf 0$ ⇔ 두 벡터가 평행. 내적은 $\cos$, 외적은 $\sin$.`);

EXP("c81-03", R`[판단]
거짓. 반교환(anti-commutative)이다.
[쓰는 개념]
Theorem 8.3 (8.1–2 노트 p.5 Example 8.5, p.6).
[왜 그런가]
순서를 바꾸면 행렬식의 두 행이 바뀌어 부호가 반대: $\mathbf b\times\mathbf a=-(\mathbf a\times\mathbf b)$. 예: $\mathbf i\times\mathbf j=\mathbf k$, $\mathbf j\times\mathbf i=-\mathbf k$.
[헷갈리기 쉬운 점]
크기는 같고 방향만 반대다. 오른손을 $\mathbf b$에서 $\mathbf a$로 감으면 엄지가 아래를 향한다.`);

EXP("c81-04", R`[판단]
거짓.
[쓰는 개념]
외적은 결합법칙이 없다 (8.1–2 노트 p.6 (8.9)).
[왜 그런가]
반례: $\mathbf i\times(\mathbf i\times\mathbf j)=\mathbf i\times\mathbf k=-\mathbf j$인데 $(\mathbf i\times\mathbf i)\times\mathbf j=\mathbf 0\times\mathbf j=\mathbf 0$.
[헷갈리기 쉬운 점]
그래서 $\mathbf a\times\mathbf b\times\mathbf c$처럼 괄호 없이 쓰면 안 된다. 반면 스칼라 삼중곱 $\mathbf a\cdot(\mathbf b\times\mathbf c)$는 순환시켜도 값이 같다.`);

EXP("c81-05", R`[판단]
참.
[쓰는 개념]
Theorem 8.3 (a), (b) (8.1–2 노트 p.6).
[왜 그런가]
외적의 각 성분은 $\mathbf a$와 $\mathbf b$ 성분의 $2\times2$ 행렬식이라, 각 벡터에 대해 선형이다. 그래서 상수배는 밖으로 나오고 덧셈은 분배된다.
[헷갈리기 쉬운 점]
$(\mathbf a+\mathbf b)\times(\mathbf a-\mathbf b)$를 전개할 때 순서를 지켜야 한다: $\mathbf a\times\mathbf a-\mathbf a\times\mathbf b+\mathbf b\times\mathbf a-\mathbf b\times\mathbf b=-2(\mathbf a\times\mathbf b)$ (2024·2025 기말).`);

EXP("c81-06", R`[판단]
참.
[쓰는 개념]
교선의 방향 (8.1–2 노트 p.7 Example 8.7).
[왜 그런가]
교선은 두 평면 모두에 놓이므로 방향벡터가 $\mathbf n_1$에도 $\mathbf n_2$에도 수직이다. 두 벡터에 동시에 수직인 방향이 외적 $\mathbf n_1\times\mathbf n_2$다.
[헷갈리기 쉬운 점]
법선이 평행하면 외적이 $\mathbf 0$이라 교선이 없다(평행 평면이거나 같은 평면).`);

EXP("p81-01", R`[무엇을 묻나]
세 점이 만드는 삼각형의 넓이.
[쓰는 개념]
넓이 $=\frac12\|\overrightarrow{PQ}\times\overrightarrow{PR}\|$ (8.1–2 노트 p.5 Example 8.3–8.4, Theorem 8.2).
[풀이]
1) $\overrightarrow{PQ}=(-3,1,-7)$, $\overrightarrow{PR}=(0,-5,-5)$
2) 외적: $\big(1(-5)-(-7)(-5),\ (-7)(0)-(-3)(-5),\ (-3)(-5)-1\cdot0\big)=(-40,-15,15)$
3) 크기: $\sqrt{1600+225+225}=\sqrt{2050}=5\sqrt{82}$ (평행사변형)
4) 삼각형: $\frac{5\sqrt{82}}{2}$
[오답이 왜 틀렸나]
$5\sqrt{82}$는 평행사변형 넓이(절반을 안 함), $\frac{\sqrt{82}}{2}$는 5를 빼먹은 것, $25$는 근거 없는 값이다.`);

EXP("p81-02", R`[무엇을 묻나]
두 평면의 교선 방향.
[쓰는 개념]
방향 $=\mathbf n_1\times\mathbf n_2$ (8.1–2 노트 p.7 Example 8.7).
[풀이]
1) $\mathbf n_1=(3,-1,1)$, $\mathbf n_2=(1,1,-1)$
2) $\mathbf n_1\times\mathbf n_2=\big((-1)(-1)-1\cdot1,\ 1\cdot1-3(-1),\ 3\cdot1-(-1)\cdot1\big)=(0,4,4)$
3) $(0,4,4)\parallel(0,1,1)$
4) 검산: $(0,1,1)\cdot\mathbf n_1=-1+1=0$, $\cdot\mathbf n_2=1-1=0$ ✓
[오답이 왜 틀렸나]
$(3,-1,1)$은 법선 자체라 교선에 수직이다. $(1,1,0)$은 $\mathbf n_1$과 내적이 2, $(4,0,0)$은 $\mathbf n_1$과 내적이 12라 평면에 놓이지 않는다.`);

EXP("p81-03", R`[무엇을 묻나]
외적의 직접 계산.
[쓰는 개념]
$\mathbf a\times\mathbf b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)$ (8.1–2 노트 p.2 Example 8.1).
[풀이]
1) 1성분: $0\cdot0-0\cdot1=0$
2) 2성분: $0\cdot1-3\cdot0=0$
3) 3성분: $3\cdot1-0\cdot1=3$ → $(0,0,3)$
4) 기하: 두 벡터가 $xy$평면에 있으니 외적은 $z$축 방향, 오른손 법칙으로 $+z$
[오답이 왜 틀렸나]
$(0,0,-3)$은 $\mathbf b\times\mathbf a$. $(3,3,0)$과 $(0,3,0)$은 $xy$평면 위에 있어 $\mathbf a,\mathbf b$에 수직이 아니다.`);

EXP("p81-04", R`[무엇을 묻나]
토크(torque)의 크기.
[쓰는 개념]
$\boldsymbol\tau=\mathbf r\times\mathbf F$, $\|\boldsymbol\tau\|=\|\mathbf r\|\|\mathbf F\|\sin\theta$ (8.1–2 노트 p.8 Example 8.8).
[풀이]
1) $\|\mathbf r\|=0.25$ m, $\|\mathbf F\|=40$ N, $\theta=75°$
2) $0.25\times40\times\sin75°=10\sin75°$
3) $\sin75°\approx0.966$ → $\approx9.66$ N·m
[오답이 왜 틀렸나]
$\cos$를 쓰면 내적(일)과 혼동한 것, $10$은 각도를 무시한 것(수직일 때만 맞음), $160\sin75°$는 0.25를 곱하지 않고 나눈 것이다.`);

EXP("c91-01", R`[판단]
참.
[쓰는 개념]
벡터함수의 극한·미분 (9.1–4 노트 p.1 Example 9.2, p.3 Theorem 9.1).
[왜 그런가]
벡터의 길이가 0으로 가는 것은 각 성분이 0으로 가는 것과 같아서, 극한과 미분은 성분마다 따로 할 수 있다.
[헷갈리기 쉬운 점]
예: $\lim_{t\to0}\big(1+t^3,\ te^{-t},\ \frac{\sin t}t\big)=(1,0,1)$. 곱의 미분은 내적·외적 모두 곱의 법칙이 성립하지만, 외적은 순서를 지켜야 한다.`);

EXP("c91-02", R`[판단]
참.
[쓰는 개념]
길이가 일정한 벡터함수 (9.1–4 노트 p.5 Example 9.6).
[왜 그런가]
$\mathbf r\cdot\mathbf r=\|\mathbf r\|^2=$ 상수. 양변을 미분하면 $2\mathbf r'\cdot\mathbf r=0$ → $\mathbf r'\perp\mathbf r$.
[헷갈리기 쉬운 점]
원·구 위를 움직이면 속도는 반지름에 수직이다. $\|\mathbf T\|=1$이라 $\mathbf T\perp\mathbf T'$도 같은 이유로 나온다 (곡률 공식의 바탕).`);

EXP("c91-03", R`[판단]
거짓.
[쓰는 개념]
Definition 9.1 곡률 (9.1–4 노트 p.7).
[왜 그런가]
같은 곡선을 두 배 빠르게 달리면 $d\mathbf T/dt$도 두 배가 된다. 곡률은 곡선 모양만의 성질이어야 하므로 호의 길이 $s$로 미분한다: $\kappa=\left\|\dfrac{d\mathbf T}{ds}\right\|=\dfrac{\|\mathbf T'(t)\|}{\|\mathbf r'(t)\|}$.
[헷갈리기 쉬운 점]
분모 $\|\mathbf r'(t)\|=ds/dt$를 빼먹는 실수가 많다 (2025 기말 11번).`);

EXP("c91-04", R`[판단]
참.
[쓰는 개념]
Theorem 9.3 (9.1–4 노트 p.8).
[왜 그런가]
$\mathbf r'=s'\mathbf T$, $\mathbf r''=s''\mathbf T+s'\mathbf T'$. 외적하면 $\mathbf T\times\mathbf T=\mathbf 0$이라 $\mathbf r'\times\mathbf r''=(s')^2\,\mathbf T\times\mathbf T'$. $\mathbf T\perp\mathbf T'$이고 $\|\mathbf T\|=1$이라 크기는 $(s')^2\|\mathbf T'\|$. 따라서 $\frac{\|\mathbf r'\times\mathbf r''\|}{(s')^3}=\frac{\|\mathbf T'\|}{s'}=\kappa$.
[헷갈리기 쉬운 점]
분모는 **세제곱**이다. $\mathbf T$를 구하지 않아도 되니 계산이 훨씬 간단하다.`);

EXP("c91-05", R`[판단]
참.
[쓰는 개념]
원의 곡률 (9.1–4 노트 p.8 Example 9.8).
[왜 그런가]
$\mathbf r=(a\cos t,a\sin t)$: $\mathbf r'=(-a\sin t,a\cos t)$, $\|\mathbf r'\|=a$, $\mathbf T=(-\sin t,\cos t)$, $\|\mathbf T'\|=1$ → $\kappa=1/a$.
[헷갈리기 쉬운 점]
큰 원일수록 덜 휜다. 곡률의 역수를 곡률 반지름이라 한다.`);

EXP("p91-01", R`[무엇을 묻나]
나선의 호의 길이.
[쓰는 개념]
$L=\int_a^b\|\mathbf r'(t)\|\,dt$ (9.1–4 노트 p.6 Example 9.7).
[풀이]
1) $(1,0,0)$은 $t=0$, $(1,0,2\pi)$는 $t=2\pi$
2) $\mathbf r'=(-\sin t,\cos t,1)$, $\|\mathbf r'\|=\sqrt{\sin^2t+\cos^2t+1}=\sqrt2$
3) $L=\int_0^{2\pi}\sqrt2\,dt=2\sqrt2\,\pi$
[오답이 왜 틀렸나]
$2\pi$는 높이 성분 1을 빼먹은 원 둘레, $\sqrt2\pi$는 반 바퀴, $4\pi$는 $\sqrt2$ 대신 2를 쓴 것이다.`);

EXP("p91-02", R`[무엇을 묻나]
단위 접선벡터.
[쓰는 개념]
$\mathbf T(t)=\mathbf r'(t)/\|\mathbf r'(t)\|$ (9.1–4 노트 p.4 Example 9.4).
[풀이]
1) $\mathbf r'(t)=(3t^2,\ e^{-t}-te^{-t},\ 2\cos2t)$
2) $\mathbf r'(0)=(0,1,2)$, $\|\mathbf r'(0)\|=\sqrt5$
3) $\mathbf T(0)=\frac1{\sqrt5}(0,1,2)$
[오답이 왜 틀렸나]
$(0,1,2)$는 정규화를 안 한 것, $\frac1{\sqrt5}(1,0,2)$는 성분 순서가 바뀐 것, $(1,0,0)$은 위치 $\mathbf r(0)$이다.`);

EXP("p91-03", R`[무엇을 묻나]
꼬인 3차 곡선의 곡률.
[쓰는 개념]
$\kappa=\dfrac{\|\mathbf r'\times\mathbf r''\|}{\|\mathbf r'\|^3}$ (9.1–4 노트 Theorem 9.3, Example 9.9).
[풀이]
1) $\mathbf r'=(1,2t,3t^2)$ → $\mathbf r'(0)=(1,0,0)$
2) $\mathbf r''=(0,2,6t)$ → $\mathbf r''(0)=(0,2,0)$
3) $\mathbf r'\times\mathbf r''=(0,0,2)$, 크기 2. $\|\mathbf r'(0)\|^3=1$
4) $\kappa(0)=2$
[오답이 왜 틀렸나]
$1$은 분모 $\|\mathbf r'(0)\|^3$만 계산한 것, $6$은 $\mathbf r'''$의 성분, $0$은 원점에서 곡선이 직선처럼 보인다고 착각한 것이다.`);

EXP("p91-04", R`[무엇을 묻나]
일반 나선의 곡률.
[쓰는 개념]
Theorem 9.3 (9.1–4 노트 p.9 Example 9.10).
[풀이]
1) $\mathbf r'=(-a\sin t,\ a\cos t,\ c)$, $\|\mathbf r'\|=\sqrt{a^2+c^2}$
2) $\mathbf r''=(-a\cos t,\ -a\sin t,\ 0)$
3) $\mathbf r'\times\mathbf r''=(ac\sin t,\ -ac\cos t,\ a^2)$, 크기 $a\sqrt{a^2+c^2}$
4) $\kappa=\dfrac{a\sqrt{a^2+c^2}}{(a^2+c^2)^{3/2}}=\dfrac{a}{a^2+c^2}$ (상수)
[오답이 왜 틀렸나]
$1/a$는 $c=0$(원)일 때만 맞다. $\frac1{\sqrt{a^2+c^2}}$은 분모의 지수를 틀린 것, $\frac c{a^2+c^2}$은 $a$와 $c$를 바꾼 것이다(일반적인 지식 기준으로 이것은 나선의 비틀림률(torsion)이다).`);

EXP("c95-01", R`[판단]
참.
[쓰는 개념]
Theorem 9.2 방향도함수(directional derivative) (9.5 노트 p.4, p.6 (9.8)).
[왜 그런가]
$\mathbf u=(a,b)$ 방향으로 $h$만큼 가면 $f$의 변화는 $\approx f_x\,ha+f_y\,hb$. $h$로 나누면 $D_{\mathbf u}f=f_xa+f_yb=\nabla f\cdot\mathbf u$.
[헷갈리기 쉬운 점]
편도함수 $f_x$, $f_y$는 $\mathbf u=\mathbf i,\mathbf j$인 특수한 경우다. $\mathbf u$가 **단위**벡터여야 한다 (c95-04).`);

EXP("c95-02", R`[판단]
참.
[쓰는 개념]
Theorem 9.3 (9.5 노트 p.7).
[왜 그런가]
$D_{\mathbf u}f=\nabla f\cdot\mathbf u=\|\nabla f\|\cos\theta$ ($\|\mathbf u\|=1$). $\cos\theta$는 $\theta=0$에서 최대 1.
[헷갈리기 쉬운 점]
$\theta=\pi$(기울기 반대)에서 최소 $-\|\nabla f\|$, $\theta=\pi/2$(등위곡선 방향)에서 0. 경사하강법이 $-\nabla f$ 방향으로 가는 이유다.`);

EXP("c95-03", R`[판단]
참.
[쓰는 개념]
등위곡면의 접평면 (9.5 노트 p.8).
[왜 그런가]
곡면 위 곡선 $\mathbf r(t)$에서는 $F(\mathbf r(t))=k$가 일정하다. 미분하면 $\nabla F\cdot\mathbf r'(t)=0$ → $\nabla F$는 곡면 위 모든 접선에 수직이다.
[헷갈리기 쉬운 점]
접평면: $F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0$. 1.3절 "법선과 한 점으로 평면 만들기"와 같은 꼴이다.`);

EXP("c95-04", R`[판단]
거짓.
[쓰는 개념]
Definition 9.4: 방향도함수는 단위벡터로 정의 (9.5 노트 p.4).
[왜 그런가]
$\|(3,4)\|=5$라 그대로 쓰면 값이 5배가 된다. $\mathbf u=(3/5,4/5)$로 바꿔 $\nabla f\cdot\mathbf u$를 계산해야 한다.
[헷갈리기 쉬운 점]
방향이 "벡터 $\mathbf v$"로 주어지면 항상 먼저 $\mathbf v/\|\mathbf v\|$로 정규화한다.`);

EXP("p95-01", R`[무엇을 묻나]
편도함수 값.
[쓰는 개념]
다른 변수는 상수로 보고 미분 (9.5 노트 p.2 Example 9.1).
[풀이]
1) $f_x=3x^2+2xy^3$ → $f_x(2,1)=12+4=16$
2) $f_y=3x^2y^2-4y$ → $f_y(2,1)=12-4=8$
3) 답 $(16,8)$
[오답이 왜 틀렸나]
$(16,12)$는 $-4y$ 항을 빼먹은 것, $(12,8)$은 $f_x$에서 $2xy^3$ 항을 빼먹은 것, $(8,16)$은 순서를 바꾼 것이다.`);

EXP("p95-02", R`[무엇을 묻나]
3변수 함수의 방향도함수.
[쓰는 개념]
$D_{\mathbf u}f=\nabla f\cdot\mathbf u$, $\mathbf u=\mathbf v/\|\mathbf v\|$ (9.5 노트 p.6 Example 9.4).
[풀이]
1) $\nabla f=(\sin yz,\ xz\cos yz,\ xy\cos yz)$
2) $(1,3,0)$에서: $(0,\ 0,\ 3)$
3) $\mathbf u=\frac1{\sqrt6}(1,2,-1)$
4) $D_{\mathbf u}f=\frac{3\cdot(-1)}{\sqrt6}=-\frac3{\sqrt6}=-\frac{\sqrt6}2$
[오답이 왜 틀렸나]
$-3$은 정규화를 안 한 값, $3/\sqrt6$은 $\mathbf v$의 $-1$ 부호를 놓친 것, $0$은 $\nabla f$의 $z$성분을 놓친 것이다.`);

EXP("p95-03", R`[무엇을 묻나]
최대 변화율과 그 방향.
[쓰는 개념]
Theorem 9.3: 최대 변화율 $=\|\nabla f\|$, 방향 $=\nabla f$ (9.5 노트 p.7 Example 9.5).
[풀이]
1) $\nabla f=(e^y,\ xe^y)$ → $(2,0)$에서 $(1,2)$
2) 최대 변화율 $\|(1,2)\|=\sqrt5$, 방향 $(1,2)$
[오답이 왜 틀렸나]
"1, 방향 $(-3/5,4/5)$"는 노트 예제의 다른 질문($Q(1/2,2)$ 방향의 변화율 $(1,2)\cdot(-3/5,4/5)=1$)이다. $5$는 제곱근을 빼먹은 것, $(2,1)$은 성분 순서를 바꾼 것이다.`);

EXP("p95-04", R`[무엇을 묻나]
등위곡면(타원면)의 접평면.
[쓰는 개념]
$\nabla F$가 법선 (9.5 노트 p.9 Example 9.6).
[풀이]
1) $F=\frac{x^2}4+y^2+\frac{z^2}9$, $\nabla F=\left(\frac x2,\ 2y,\ \frac{2z}9\right)$
2) $(-2,1,-3)$에서: $\left(-1,\ 2,\ -\tfrac23\right)$
3) $-(x+2)+2(y-1)-\tfrac23(z+3)=0$ → $-x+2y-\tfrac23z-6=0$
4) 양변에 $-3$: $3x-6y+2z+18=0$
5) 검산: $-6-6-6+18=0$ ✓
[오답이 왜 틀렸나]
$-x+2y-\frac23z=3$은 상수항을 틀린 것(6이어야 함), $x-2y+3z+13=0$은 법선이 다른 식, $3x-6y+2z=0$은 점을 대입하지 않아 원점을 지난다.`);

EXP("p95-05", R`[무엇을 묻나]
그래프 곡면 $z=f(x,y)$의 접평면.
[쓰는 개념]
$z-z_0=f_x(x-x_0)+f_y(y-y_0)$ (9.5 노트 p.9 Example 9.7).
[풀이]
1) $f_x=4x$ → 4, $f_y=2y$ → 2
2) $z-3=4(x-1)+2(y-1)$
3) $z=4x+2y-3$
4) 검산: $(1,1)$에서 $4+2-3=3$ ✓
[오답이 왜 틀렸나]
$z=4x+2y+3$은 상수 부호를 틀려 $(1,1,3)$을 지나지 않는다. $z=2x+y$는 도함수를 절반으로 계산한 것, $4x+2y+z=9$는 $z$의 부호를 틀린 것이다.`);
})();
