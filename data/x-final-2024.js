/* 2024 기말 — 단계별 해설 (무엇을 묻나 → 쓰는 개념 → 풀이 → 오답 이유) */
(function () {
EXP("f24-01", R`[무엇을 묻나]
부분공간 $\mathcal W$ 안에서 $\mathbf y$와 가장 가까운 점 $\hat{\mathbf y}$(= $\mathbf y$를 $\mathcal W$에 정사영한 점)까지의 거리 $\|\mathbf y-\hat{\mathbf y}\|$.
[쓰는 개념]
최적 근사 정리(Best Approximation Theorem, 5.1 노트 Theorem 5.6): $\mathcal W$에서 $\mathbf y$에 가장 가까운 점은 정사영 $\hat{\mathbf y}$이다. 기저가 **직교**일 때만 $\hat{\mathbf y}=\sum\frac{\mathbf y\cdot\mathbf v_i}{\mathbf v_i\cdot\mathbf v_i}\mathbf v_i$ 공식을 바로 쓸 수 있다.
[풀이]
1) 직교인지 먼저 확인: $\mathbf v_1\cdot\mathbf v_2=-4-2+0+6=0$ ✓
2) 계수: $\frac{\mathbf y\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}=\frac{30}{10}=3$, $\frac{\mathbf y\cdot\mathbf v_2}{\mathbf v_2\cdot\mathbf v_2}=\frac{26}{26}=1$
3) $\hat{\mathbf y}=3\mathbf v_1+\mathbf v_2=(-1,-5,-3,9)$
4) $\mathbf y-\hat{\mathbf y}=(4,4,4,4)$ → 길이 $\sqrt{16\cdot4}=8$
[오답이 왜 틀렸나]
$2\sqrt{29}$는 $\|\hat{\mathbf y}\|$(그림자의 길이), $6\sqrt5$는 $\|\mathbf y\|$, $64$는 제곱근을 빼먹은 값이다.`);

EXP("f24-02", R`[무엇을 묻나]
$A\mathbf x=\mathbf b$가 해가 없을 때 $\|\mathbf b-A\mathbf x\|$를 가장 작게 만드는 $\hat{\mathbf x}$.
[쓰는 개념]
최소제곱해 = 정규방정식 $A^TA\mathbf x=A^T\mathbf b$의 해 (5.2–4 노트 Theorem 5.1). $A$의 열끼리 서로 직교하면 $A^TA$가 대각행렬이 되어 성분별로 나누기만 하면 된다.
[풀이]
1) 열끼리 내적: $\mathbf a_1\cdot\mathbf a_2=0-5+6-1=0$, $\mathbf a_1\cdot\mathbf a_3=4+1+0-5=0$, $\mathbf a_2\cdot\mathbf a_3=0-5+0+5=0$ → 열이 서로 직교
2) 그래서 $A^TA$는 대각행렬이고, 대각성분은 열의 길이 제곱: $\mathrm{diag}(54,\ 27,\ 27)$
3) $A^T\mathbf b=(\mathbf a_1\cdot\mathbf b,\ \mathbf a_2\cdot\mathbf b,\ \mathbf a_3\cdot\mathbf b)=(36,\ 0,\ 9)$
4) 성분별로 나누기: $\hat{\mathbf x}=(36/54,\ 0/27,\ 9/27)=(2/3,\ 0,\ 1/3)$
[오답이 왜 틀렸나]
$(1/3,0,2/3)$은 성분 순서를 바꾼 값, $(36,0,9)$는 $A^T\mathbf b$에서 멈춘 값, $(3/2,0,3)$은 $54/36$, $27/9$처럼 분수를 거꾸로 나눈 값이다.`);

EXP("f24-03", R`[무엇을 묻나]
$A=QR$에서 상삼각행렬 $R$.
[쓰는 개념]
QR 분해(5.5–6 노트 Theorem 5.5): $Q$의 열이 정규직교라 $Q^TQ=I$이고, 양변에 $Q^T$를 곱하면 $R=Q^TA$. 즉 $r_{ik}=\mathbf q_i\cdot\mathbf x_k$ ($i\le k$), 대각 아래는 0이다.
[풀이]
1) 1행: $r_{11}=\mathbf q_1\cdot\mathbf x_1=\frac{1+1+1+1+1}{\sqrt5}=\sqrt5$, $r_{12}=\mathbf q_1\cdot\mathbf x_2=\frac{2-1-4-4+2}{\sqrt5}=-\sqrt5$, $r_{13}=\frac{5+4+3+7+1}{\sqrt5}=4\sqrt5$
2) 2행: $r_{22}=\mathbf q_2\cdot\mathbf x_2=\frac{2+0+4+4+2}{2}=6$, $r_{23}=\mathbf q_2\cdot\mathbf x_3=\frac{5+0-3-7+1}{2}=-2$
3) 3행: $r_{33}=\mathbf q_3\cdot\mathbf x_3=\frac{5+0-3+7-1}{2}=4$
4) 대각성분이 모두 양수인지 확인 ✓ ($\sqrt5,\ 6,\ 4$)
[오답이 왜 틀렸나]
부호가 바뀐 보기($\sqrt5$, $2$)는 내적에서 음수 성분을 놓친 것, 하삼각 보기는 $R$을 전치한 것, $5,36,16$이 있는 보기는 $r_{kk}$ 자리에 $\|\mathbf v_k\|^2$(제곱)을 쓴 것이다.`);

EXP("f24-04", R`[무엇을 묻나]
고유값 $0,1,2$만 알 때 확정되지 **않는** 정보 고르기.
[쓰는 개념]
고유값으로 정해지는 것: $\det$(곱), trace(합), $f(B)$의 고유값 $f(\lambda)$, 그리고 서로 다른 고유값이면 대각화 가능 → 랭크 (6.1 노트). 정해지지 않는 것: $B^TB$의 고유값(= 특이값의 제곱, 7.3 노트)은 고유벡터의 방향에 따라 달라진다.
[보기별 판단]
· $\mathrm{rank}B=2$: 고유값 0이 하나 → $\dim\mathrm{Nul}B=1$ → 랭크 정리로 $3-1=2$ ✓ 알 수 있다
· $\det(B^TB)=(\det B)^2=(0\cdot1\cdot2)^2=0$ ✓ 알 수 있다
· $(B^2+I)^{-1}$의 고유값: $\frac{1}{\lambda^2+1}=1,\ \frac12,\ \frac15$ ✓ 알 수 있다
· $B^TB$의 고유값: 예를 들어 $B=\mathrm{diag}(0,1,2)$면 $0,1,4$지만, 고유값이 같은 $B=\begin{bmatrix}0&0&0\\0&1&1\\0&0&2\end{bmatrix}$면 $B^TB=\begin{bmatrix}0&0&0\\0&1&1\\0&1&5\end{bmatrix}$의 고유값은 $0,\ 3\pm\sqrt5$ → 알 수 없다
[헷갈리기 쉬운 점]
$B^TB$의 고유값은 "고유값의 제곱"이 아니다. 둘이 같은 건 $B$가 대칭일 때뿐이다.`);

EXP("f24-05", R`[무엇을 묻나]
점화식 $L_{k+2}=L_{k+1}+L_k$, $L_0=2$, $L_1=1$ (루카스 수)의 일반항.
[쓰는 개념]
$\mathbf u_k=(L_{k+1},L_k)$로 두면 $\mathbf u_{k+1}=A\mathbf u_k$, $\mathbf u_k=A^k\mathbf u_0$. 초기벡터를 고유벡터로 분해하면 $A^k\mathbf u_0=c_1\lambda_1^k\mathbf x_1+c_2\lambda_2^k\mathbf x_2$ (6.2–3 노트 대각화 응용).
[풀이]
1) 고유값: $\lambda^2-\lambda-1=0$ → $\lambda_{1,2}=\frac{1\pm\sqrt5}{2}$ ($\lambda_1+\lambda_2=1$, $\lambda_1\lambda_2=-1$)
2) 고유벡터: $\mathbf x_i=(\lambda_i,\ 1)$ (확인: $A(\lambda,1)=(\lambda+1,\lambda)=\lambda(\lambda,1)$, $\lambda^2=\lambda+1$이므로)
3) 초기벡터 분해: $\mathbf u_0=(L_1,L_0)=(1,2)=\mathbf x_1+\mathbf x_2$ → $c_1=c_2=1$
4) $\mathbf u_k=\lambda_1^k\mathbf x_1+\lambda_2^k\mathbf x_2$의 둘째 성분 → $L_k=\lambda_1^k+\lambda_2^k$
5) 검산: $L_2=\lambda_1^2+\lambda_2^2=(\lambda_1+\lambda_2)^2-2\lambda_1\lambda_2=1+2=3=L_1+L_0$ ✓
[오답이 왜 틀렸나]
$\lambda_1^{k+1}+\lambda_2^{k+1}$은 첫째 성분 $L_{k+1}$, $\frac{\lambda_1^k-\lambda_2^k}{\sqrt5}$는 초기값이 $0,1$인 피보나치 수의 공식, $2\lambda_1^k$는 $\lambda_2^k$ 항을 버린 근삿값이다.`);

EXP("f24-06", R`[무엇을 묻나]
단위벡터 $\mathbf x$($\mathbf x^T\mathbf x=1$)에 대해 $Q(\mathbf x)$가 가질 수 있는 가장 큰 값.
[쓰는 개념]
$\mathbf x^T\mathbf x=1$에서 $\mathbf x^TA\mathbf x$의 최댓값 = $A$의 가장 큰 고유값 (7.1–2 노트 Theorem 7.3). 대칭행렬 $A$의 비대각 성분은 교차항 계수의 **절반**이다.
[풀이]
1) 계수행렬: $A=\begin{bmatrix}7&-1\\-1&3\end{bmatrix}$ ($-2x_1x_2$를 $-1,-1$로 나눔)
2) 특성방정식: $(7-\lambda)(3-\lambda)-1=\lambda^2-10\lambda+20=0$
3) $\lambda=5\pm\sqrt5$
4) 최댓값은 큰 고유값 $5+\sqrt5$ (그 고유벡터 방향의 단위벡터에서 나온다)
[오답이 왜 틀렸나]
$7$은 $\mathbf x=(1,0)$을 넣은 값으로 교차항의 효과를 무시한 것, $5-\sqrt5$는 최솟값, $10$은 두 고유값의 합(trace)이다.`);

EXP("f24-07", R`[무엇을 묻나]
특이값 분해(SVD)에 관한 네 문장 중 옳은 것 모두.
[쓰는 개념]
특이값 = $A^TA$ 고유값의 제곱근, 양의 특이값 개수 = 랭크, SVD는 모든 실수 행렬에 존재 (7.3 노트).
[보기별 판단]
① 직교행렬이면 $Q^TQ=I$ → 고유값이 모두 1 → 특이값 모두 1 ✓
② $\mathrm{rank}=r$이면 $\Sigma$의 0이 아닌 대각성분이 정확히 $r$개 ✓
③ SVD는 정사각이 아니어도, 대각화가 안 돼도 항상 존재 ✓
④ $Q=U\Sigma V^T$이면 $Q^{-1}=V\Sigma^{-1}U^T$ → 특이값은 $1/\sigma_i$ ✓
넷 다 옳으므로 ①②③④.
[헷갈리기 쉬운 점]
대각화($PDP^{-1}$)는 안 되는 행렬이 있지만 SVD는 언제나 된다. 이게 두 분해의 가장 큰 차이다.`);

EXP("f24-08", R`[무엇을 묻나]
$A=U\Sigma V^T$에서 가운데 대각행렬 $\Sigma$.
[쓰는 개념]
$\Sigma$의 대각성분은 특이값 $\sigma_i=\sqrt{A^TA\text{의 고유값}}$이고, 항상 0 이상이며 큰 것부터 쓴다 (7.3 노트).
[풀이]
1) $A^TA=\begin{bmatrix}4&0\\0&1\end{bmatrix}$
2) 고유값 $4,\ 1$ → 특이값 $\sigma_1=2,\ \sigma_2=1$
3) $\Sigma=\begin{bmatrix}2&0\\0&1\end{bmatrix}$
4) 음수 부호는 $U$가 가져간다: $V=I$, $U=\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$ → $U\Sigma V^T=A$ ✓
[오답이 왜 틀렸나]
$\mathrm{diag}(-2,-1)$은 특이값이 음수일 수 없다는 점을 놓친 것, $\mathrm{diag}(4,1)$은 제곱근을 빼먹은 것, $\mathrm{diag}(1,2)$는 큰 것부터 쓰는 순서를 어긴 것이다.`);

EXP("f24-09", R`[무엇을 묻나]
$(\mathbf a-\mathbf b)\times(\mathbf a+\mathbf b)$를 전개해서 $\mathbf a\times\mathbf b$의 몇 배인지.
[쓰는 개념]
외적의 분배법칙, $\mathbf a\times\mathbf a=\mathbf 0$, 반교환성 $\mathbf b\times\mathbf a=-\mathbf a\times\mathbf b$ (8.1–2 노트).
[풀이]
1) 전개: $\mathbf a\times\mathbf a+\mathbf a\times\mathbf b-\mathbf b\times\mathbf a-\mathbf b\times\mathbf b$
2) 자기 자신과의 외적은 0: $\mathbf a\times\mathbf b-\mathbf b\times\mathbf a$
3) $-\mathbf b\times\mathbf a=+\mathbf a\times\mathbf b$ → $2\,\mathbf a\times\mathbf b$
[오답이 왜 틀렸나]
$-2$는 곱하는 순서가 반대인 $(\mathbf a+\mathbf b)\times(\mathbf a-\mathbf b)$의 값(2025 기말 10번), $0$은 $\mathbf b\times\mathbf a=\mathbf a\times\mathbf b$로 착각해 서로 지운 값, $1$은 전개 중 항을 하나 빠뜨린 값이다.`);

EXP("f24-10", R`[무엇을 묻나]
등위곡면 $F(x,y,z)=10$ 위의 점 $(3,3,5)$에서의 접평면.
[쓰는 개념]
$\nabla F(P)$는 등위곡면에 수직(법선벡터)이다. 접평면은 $\nabla F(P)\cdot(\mathbf x-P)=0$ (9.5 노트).
[풀이]
1) $\nabla F=\big(4(x-2),\ 2(y-1),\ 2(z-3)\big)$
2) $P=(3,3,5)$ 대입: $(4,\ 4,\ 4)$ → 간단히 법선 $(1,1,1)$
3) $1(x-3)+1(y-3)+1(z-5)=0$ → $x+y+z=11$
4) 검산: $3+3+5=11$ ✓ (점이 평면 위)
[오답이 왜 틀렸나]
$x+2y+2z=19$는 $2(x-2)^2$을 미분할 때 계수 2를 빠뜨린 경우, $3x+3y+5z=43$은 위치벡터 $(3,3,5)$를 법선으로 쓴 경우, $x+y+z=0$은 우변을 $\mathbf n\cdot P$ 대신 0으로 둔 경우다.`);

EXP("f24-11", R`[판단]
거짓. 정사영 $\hat{\mathbf y}$는 어떤 직교기저로 계산해도 똑같다.
[쓰는 개념]
직교분해 정리(5.1 노트 Theorem 5.4): $\mathbf y=\hat{\mathbf y}+\mathbf z$ ($\hat{\mathbf y}\in\mathcal W$, $\mathbf z\in\mathcal W^\perp$)로 쓰는 방법은 **유일**하다.
[왜 그런가]
공식 $\hat{\mathbf y}=\sum\frac{\mathbf y\cdot\mathbf u_j}{\mathbf u_j\cdot\mathbf u_j}\mathbf u_j$는 계산 도구일 뿐, 결과는 "$\mathcal W$에서 $\mathbf y$와 가장 가까운 점" 하나로 정해진다. 예: $\mathcal W$가 $xy$평면이면 기저 $\{\mathbf e_1,\mathbf e_2\}$로 하든 $\{(1,1,0),(1,-1,0)\}$으로 하든 $\mathbf y=(1,2,3)$의 정사영은 $(1,2,0)$이다.
[헷갈리기 쉬운 점]
기저마다 달라지는 건 계수(좌표)이지 벡터 $\hat{\mathbf y}$ 자체가 아니다.`);

EXP("f24-12", R`[판단]
거짓. $C$는 시계 방향 회전이다.
[쓰는 개념]
닮음 = 기저 변환(4.5 노트 "Change of Basis = Similarity Transformation"): $C=BAB^{-1}$은 기저 $\{\mathbf b_1,\mathbf b_2\}$(= $B$의 열) 위에서 $A$가 하는 일을 표준좌표로 나타낸 것이다.
[왜 그런가]
$\theta=\pi/2$로 확인하자. $C\mathbf b_1=BA\mathbf e_1=B\mathbf e_2=\mathbf b_2$, $C\mathbf b_2=BA\mathbf e_2=-B\mathbf e_1=-\mathbf b_1$. 그런데 $\mathbf b_1=(1,2)$에서 $\mathbf b_2=(2,-1)$로 가는 건 시계 방향 90°다. 직접 계산해도 $C=\begin{bmatrix}0&1\\-1&0\end{bmatrix}$로 시계 방향 90° 회전이다.
[헷갈리기 쉬운 점]
닮은 행렬은 고유값·det·trace가 같지만 "같은 방향의 변환"이라는 보장은 없다. $\det B=-5<0$처럼 기저가 방향을 뒤집으면 회전 방향도 뒤집힌다.`);

EXP("f24-13", R`[판단]
참.
[쓰는 개념]
정규방정식 $A^TA\mathbf x=A^T\mathbf b$는 항상 해를 가진다 (5.2–4 노트 Theorem 5.1). 또 임의의 행렬 $M$에 대해 $\mathbb R^n$은 $\mathrm{Row}(M)$과 $\mathrm{Nul}(M)$로 직교분해된다 ($\mathrm{Nul}M=\mathrm{Row}(M)^\perp$, 5.1 노트).
[왜 그런가]
1) 해 $\hat{\mathbf x}$ 하나를 잡고 $\hat{\mathbf x}=\mathbf p+\mathbf u$로 나눈다 ($\mathbf p\in\mathrm{Row}(A^TA)$, $\mathbf u\in\mathrm{Nul}(A^TA)$).
2) $A^TA$는 대칭이라 $\mathrm{Row}(A^TA)=\mathrm{Col}(A^TA)$.
3) $A^TA\mathbf p=A^TA\hat{\mathbf x}-A^TA\mathbf u=A^T\mathbf b-\mathbf 0$ → $\mathbf p$도 해이고 열공간에 속한다.
[헷갈리기 쉬운 점]
해가 무수히 많을 때도(열이 종속) 열공간 안에 있는 해는 하나뿐이다. 그게 길이가 가장 짧은 최소제곱해다 (일반적인 지식 기준).`);

EXP("f24-14", R`[판단]
참.
[쓰는 개념]
사영행렬은 $P^2=P$ (5.2–4 노트 Theorem 5.4). 직선 위로의 정사영은 $P_i=\frac{\mathbf a_i\mathbf a_i^T}{\mathbf a_i^T\mathbf a_i}$.
[왜 그런가]
1) $\mathbf a_1\cdot\mathbf a_2=-2+4-2=0$ → 두 직선이 수직
2) 그러면 $P_1P_2=\frac{\mathbf a_1(\mathbf a_1^T\mathbf a_2)\mathbf a_2^T}{(\cdots)}=0$, $P_2P_1=0$
3) $(P_1+P_2)^2=P_1^2+P_1P_2+P_2P_1+P_2^2=P_1+P_2$
기하적으로 $P_1+P_2$는 평면 $\mathrm{Span}\{\mathbf a_1,\mathbf a_2\}$ 위로의 정사영이다.
[헷갈리기 쉬운 점]
두 직선이 수직이 아니면 $P_1P_2\ne0$이라 이 식이 성립하지 않는다. 핵심 조건은 직교성이다.`);

EXP("f24-15", R`[판단]
참 ("가능할 수 있다"이므로 가능한 경우가 하나만 있어도 된다).
[쓰는 개념]
$n\times n$ 행렬이 대각화 가능 ⇔ 고유공간 차원의 합 $=n$ ⇔ 선형독립인 고유벡터가 $n$개 (6.2–3 노트 대각화 정리).
[왜 그런가]
고유공간 차원이 $2$, $3$, 그리고 세 번째가 $d$라면 $2+3+d=7$이 되려면 $d=2$. 세 번째 고유값의 고유공간이 2차원인 행렬이 실제로 있으므로(예: 대각성분이 $a,a,b,b,b,c,c$인 대각행렬) 대각화 가능할 수 있다.
[헷갈리기 쉬운 점]
고유공간 차원 ≤ 대수적 중복도. 서로 다른 고유값의 개수만으로는 대각화 가능성이 정해지지 않는다.`);

EXP("f24-16", R`[판단]
거짓.
[쓰는 개념]
대각화 가능 = 선형독립인 고유벡터가 $n$개 (6.2–3 노트). 스펙트럼 정리: **직교**대각화 가능 ⇔ 대칭행렬 (7.1–2 노트).
[왜 그런가]
반례 $A=\begin{bmatrix}0&1\\0&1\end{bmatrix}$: 고유값 $0,1$이 서로 달라 대각화 가능하지만 $A^T\ne A$라 대칭이 아니다.
[헷갈리기 쉬운 점]
"대칭이면 대각화 가능"은 참이지만 그 역은 거짓이다. 대칭과 짝을 이루는 건 그냥 대각화가 아니라 **직교**대각화다.`);

EXP("f24-17", R`[판단]
거짓.
[쓰는 개념]
고유값의 합 = trace (6.1 노트).
[왜 그런가]
$\mathrm{tr}A=2+2+2=6>0$이다. 고유값이 모두 음수라면 합도 음수여야 하므로 모순이다. 사실 $A(1,0,-1)^T=(2,0,-2)^T$라서 $t$와 상관없이 $2$가 항상 고유값이다 (나머지는 $2\pm\sqrt2\,t$).
[헷갈리기 쉬운 점]
$t$를 아무리 바꿔도 대각성분의 합은 그대로다. "어떤 $t$에 대해"라는 말에 끌려 계산부터 하지 말고 trace로 먼저 거르자.`);

EXP("f24-18", R`[판단]
거짓.
[쓰는 개념]
거듭제곱법(power method, 6.5 노트): $\mathbf x=c_1\mathbf v_1+c_2\mathbf v_2$이면 $\frac{A^k\mathbf x}{\lambda_1^k}=c_1\mathbf v_1+c_2\left(\frac{\lambda_2}{\lambda_1}\right)^k\mathbf v_2\to c_1\mathbf v_1$.
[왜 그런가]
수렴하는 곳은 $\mathbf v_1$이 아니라 $c_1\mathbf v_1$이다. $\mathbf x=\mathbf v_2$처럼 $c_1=0$이면 $\mathbf 0$으로 가고, $c_1=3$이면 $3\mathbf v_1$으로 간다. "임의의 $\mathbf x$"에 대해 $\mathbf v_1$로 간다는 말은 틀렸다.
[헷갈리기 쉬운 점]
방향은 $\mathbf v_1$ 쪽으로 맞춰지지만(단, $c_1\ne0$) 벡터 자체가 $\mathbf v_1$이 되는 건 아니다. 그래서 실제 거듭제곱법은 매 단계 크기를 정규화한다.`);

EXP("f24-19", R`[판단]
참.
[쓰는 개념]
$\nabla T$의 방향이 $T$가 가장 빠르게 증가하는 방향이다 (9.5 노트).
[왜 그런가]
1) $T=\dfrac{k}{\sqrt{x^2+y^2+z^2}}$ ($k>0$)
2) $\nabla T=-k(x^2+y^2+z^2)^{-3/2}(x,\ y,\ z)$
3) $(x,y,z)$는 원점에서 $P$로 가는 방향이므로 $-(x,y,z)$는 $P$에서 원점을 향한다.
직관적으로도 원점에 가까울수록 뜨거우니 원점 쪽으로 가야 가장 빨리 따뜻해진다.
[헷갈리기 쉬운 점]
반비례 상수 $k$가 양수라는 가정이 있다. 그래디언트 앞의 음수 부호를 놓치면 "원점에서 멀어지는 방향"으로 잘못 답하게 된다.`);

EXP("f24-20", R`[판단]
거짓. 그런 점은 없다.
[쓰는 개념]
등위곡면 $F=c$의 점 $P$에서 접평면의 법선은 $\nabla F(P)$. 두 평면이 평행 ⇔ 법선벡터가 서로 상수배 (9.5 노트).
[왜 그런가]
1) $\nabla F=(2x,\ -2y,\ -2z)$
2) 평행 조건: $(2x_0,-2y_0,-2z_0)=c(1,1,-1)$ → $x_0=k,\ y_0=-k,\ z_0=k$
3) 곡면에 대입: $k^2-k^2-k^2=1$ → $-k^2=1$, 실수해 없음
[헷갈리기 쉬운 점]
법선 조건만 맞추고 끝내면 안 된다. 그 점이 실제로 곡면 위에 있는지 대입해서 확인해야 한다.`);
})();
