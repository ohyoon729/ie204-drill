/* 2024학년도 기말고사 (2024. 12. 18.) — 정답지 기준 */
(function () {
const S = "2024 기말", K = "기말";
Q({ id: "f24-01", ch: "5.1", kind: K, src: S + " 1번",
  q: R`$\mathcal W=\mathrm{Span}\{\mathbf v_1,\mathbf v_2\}$에 있는 벡터 중 $\mathbf y$와 가장 가까운 벡터까지의 거리는?
$$\mathbf y=\begin{bmatrix}3\\-1\\1\\13\end{bmatrix},\quad \mathbf v_1=\begin{bmatrix}1\\-2\\-1\\2\end{bmatrix},\quad \mathbf v_2=\begin{bmatrix}-4\\1\\0\\3\end{bmatrix}$$`,
  o: [R`$8$`, R`$2\sqrt{29}$`, R`$6\sqrt5$`, R`$64$`], a: 0,
  h: R`먼저 $\mathbf v_1\cdot\mathbf v_2$를 확인해 보자. 0이면 사영 공식을 그대로 쓸 수 있다. 거리는 $\|\mathbf y-\hat{\mathbf y}\|$.`,
  e: R`① $\mathbf v_1\cdot\mathbf v_2=-4-2+0+6=0$ → 직교기저라 사영 공식 사용 가능.
② $\hat{\mathbf y}=\frac{\mathbf y\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}\mathbf v_1+\frac{\mathbf y\cdot\mathbf v_2}{\mathbf v_2\cdot\mathbf v_2}\mathbf v_2=\frac{30}{10}\mathbf v_1+\frac{26}{26}\mathbf v_2=(-1,-5,-3,9)$.
③ $\mathbf y-\hat{\mathbf y}=(4,4,4,4)$ → $\|\mathbf y-\hat{\mathbf y}\|=\sqrt{64}=8$.
오답 보기: $2\sqrt{29}=\|\hat{\mathbf y}\|$(그림자 길이), $6\sqrt5=\|\mathbf y\|$, $64$는 제곱한 값.`,
  r: "5.1 노트 p.5 Theorem 5.6 (Best Approximation), p.6 Example 5" });

Q({ id: "f24-02", ch: "5.2-4", kind: K, src: S + " 2번",
  q: R`$A\mathbf x=\mathbf b$의 최소제곱해 $\hat{\mathbf x}$는?
$$A=\begin{bmatrix}4&0&1\\1&-5&1\\6&1&0\\1&-1&-5\end{bmatrix},\qquad \mathbf b=\begin{bmatrix}9\\0\\0\\0\end{bmatrix}$$`,
  o: [R`$(2/3,\ 0,\ 1/3)$`, R`$(1/3,\ 0,\ 2/3)$`, R`$(36,\ 0,\ 9)$`, R`$(3/2,\ 0,\ 3)$`], a: 0,
  h: R`정규방정식 $A^TA\mathbf x=A^T\mathbf b$. $A$의 열끼리 내적해 보면 $A^TA$가 대각행렬로 나온다.`,
  e: R`$A^TA=\begin{bmatrix}54&0&0\\0&27&0\\0&0&27\end{bmatrix}$ (열들이 서로 직교), $A^T\mathbf b=(36,0,9)$.
대각행렬이라 성분별로 나누면 $\hat{\mathbf x}=(36/54,\ 0,\ 9/27)=(2/3,\ 0,\ 1/3)$.
$(36,0,9)$는 $A^T\mathbf b$에서 멈춘 값, $(3/2,0,3)$은 분수를 거꾸로 나눈 값이다.`,
  r: "5.2–4 노트 p.1 정규방정식, p.3 Theorem 5.3" });

Q({ id: "f24-03", ch: "5.5-6", kind: K, src: S + " 3번",
  q: R`그람-슈미트로 $A=QR$을 구했다. $R$은?
$$A=\begin{bmatrix}1&2&5\\-1&1&-4\\-1&4&-3\\1&-4&7\\1&2&1\end{bmatrix},\quad Q=\begin{bmatrix}1/\sqrt5&1/2&1/2\\-1/\sqrt5&0&0\\-1/\sqrt5&1/2&1/2\\1/\sqrt5&-1/2&1/2\\1/\sqrt5&1/2&-1/2\end{bmatrix}$$`,
  o: [R`$\begin{bmatrix}\sqrt5&-\sqrt5&4\sqrt5\\0&6&-2\\0&0&4\end{bmatrix}$`,
      R`$\begin{bmatrix}\sqrt5&\sqrt5&4\sqrt5\\0&6&2\\0&0&4\end{bmatrix}$`,
      R`$\begin{bmatrix}\sqrt5&0&0\\-\sqrt5&6&0\\4\sqrt5&-2&4\end{bmatrix}$`,
      R`$\begin{bmatrix}5&-5&20\\0&36&-4\\0&0&16\end{bmatrix}$`], a: 0,
  h: R`$R=Q^TA$, 즉 $r_{ik}=\mathbf q_i\cdot\mathbf x_k$. $R$은 상삼각이고 대각은 양수.`,
  e: R`$r_{11}=\mathbf q_1\cdot\mathbf x_1=5/\sqrt5=\sqrt5$, $r_{12}=\mathbf q_1\cdot\mathbf x_2=(2-1-4-4+2)/\sqrt5=-5/\sqrt5=-\sqrt5$, $r_{13}=(5+4+3+7+1)/\sqrt5=4\sqrt5$.
$r_{22}=\mathbf q_2\cdot\mathbf x_2=(2+0+4+4+2)/2=6$, $r_{23}=(5+0-3-7+1)/2=-2$, $r_{33}=\mathbf q_3\cdot\mathbf x_3=(5+0-3+7-1)/2=4$.
하삼각 보기는 전치한 것, 제곱 보기는 $\|\mathbf v_k\|$ 대신 $\|\mathbf v_k\|^2$를 쓴 실수.`,
  r: "5.5–6 노트 p.5 Theorem 5.5 (QR), p.7 알고리즘" });

Q({ id: "f24-04", cat: "개념", ch: "6.1", kind: K, src: S + " 4번",
  q: R`$3\times3$ 행렬 $B$의 고유값이 $0,1,2$이다. 다음 중 이 정보만으로 **알 수 없는** 것은?`,
  o: [R`$B^TB$의 모든 고유값`, R`$\mathrm{rank}(B)=2$`, R`$\det(B^TB)=0$`, R`$(B^2+I)^{-1}$의 고유값은 $1,\ 1/2,\ 1/5$`], a: 0,
  h: R`$B$의 고유값으로 $B^2$, $B^{-1}$, $B+cI$의 고유값은 알 수 있다. 그런데 $B^TB$는 $B$와 $B^T$를 곱한 것이다.`,
  e: R`고유값이 서로 다른 3개라 $B$는 대각화 가능, 고유값 0이 한 개 → $\dim\mathrm{Nul}B=1$ → $\mathrm{rank}B=2$.
$\det B=0\cdot1\cdot2=0$이므로 $\det(B^TB)=(\det B)^2=0$. $\mathrm{tr}(B^T)=\mathrm{tr}B=3$.
$B^2+I$의 고유값은 $\lambda^2+1=1,2,5$ → 역행렬의 고유값은 $1,1/2,1/5$.
하지만 $B^TB$의 고유값(= 특이값의 제곱)은 $B$의 고유벡터 방향에 따라 달라지므로 고유값만으로는 정해지지 않는다 (정답지: X).`,
  r: "6.1 노트 p.4 Example 6.5, p.5 Theorem 6.1, 7.3 노트 p.3 특이값" });

Q({ id: "f24-05", ch: "6.2-3", kind: K, src: S + " 5번",
  q: R`$L_0=2,\ L_1=1$, $L_{k+2}=L_{k+1}+L_k$일 때 $L_k$는? ($\lambda_1>\lambda_2$는 $A=\begin{bmatrix}1&1\\1&0\end{bmatrix}$의 고유값, $\begin{bmatrix}L_{k+2}\\L_{k+1}\end{bmatrix}=A\begin{bmatrix}L_{k+1}\\L_k\end{bmatrix}$)`,
  o: [R`$\lambda_1^k+\lambda_2^k$`, R`$\lambda_1^{k+1}+\lambda_2^{k+1}$`, R`$\dfrac{\lambda_1^k-\lambda_2^k}{\sqrt5}$`, R`$2\lambda_1^k$`], a: 0,
  h: R`초기 벡터 $(L_1,L_0)=(1,2)$를 고유벡터 $\mathbf x_i=(\lambda_i,1)$의 합으로 쓸 수 있는지 보자.`,
  e: R`$A$의 고유값 $\lambda_{1,2}=(1\pm\sqrt5)/2$, 고유벡터 $\mathbf x_i=(\lambda_i,1)$.
$\mathbf x_1+\mathbf x_2=(\lambda_1+\lambda_2,\ 2)=(1,2)=(L_1,L_0)$.
$\begin{bmatrix}L_{k+1}\\L_k\end{bmatrix}=A^k(\mathbf x_1+\mathbf x_2)=\lambda_1^k\mathbf x_1+\lambda_2^k\mathbf x_2$ → 둘째 성분 $L_k=\lambda_1^k+\lambda_2^k$.
$(\lambda_1^k-\lambda_2^k)/\sqrt5$는 피보나치 수($F_0=0,F_1=1$)의 공식이다. 초기값이 다르면 계수가 달라진다.`,
  r: "6.2–3 노트 대각화 응용 (점화식·차분방정식)" });

Q({ id: "f24-06", ch: "7.1-2", kind: K, src: S + " 6번",
  q: R`$Q(\mathbf x)=7x_1^2+3x_2^2-2x_1x_2$의 제약조건 $\mathbf x^T\mathbf x=1$ 하에서의 최댓값은?`,
  o: [R`$5+\sqrt5$`, R`$7$`, R`$5-\sqrt5$`, R`$10$`], a: 0,
  h: R`단위벡터 위에서 이차형식의 최댓값 = 계수행렬의 가장 큰 고유값. 교차항 $-2x_1x_2$는 행렬에 반씩 나눠 들어간다.`,
  e: R`계수행렬 $A=\begin{bmatrix}7&-1\\-1&3\end{bmatrix}$ (교차항 계수 $-2$를 반으로).
특성방정식 $\lambda^2-10\lambda+20=0$ → $\lambda=5\pm\sqrt5$. 최댓값은 큰 고유값 $5+\sqrt5$ (최솟값은 $5-\sqrt5$).
$7$은 대각성분만 본 값, $10$은 고유값의 합(trace).`,
  r: "7.1–2 노트 p.12 Theorem 7.3" });

Q({ id: "f24-07", cat: "개념", ch: "7.3", kind: K, src: S + " 7번",
  q: R`다음 중 옳은 것을 **모두** 고른 것은?
① 직교행렬 $Q$의 특이값은 모두 1이다.
② 행렬 $Q$의 랭크가 $r$이면 $Q$의 특이값 중 0보다 큰 것은 $r$개이다.
③ 모든 실수 행렬은 SVD를 갖는다.
④ $Q^{-1}$이 존재하면 그것의 특이값은 $Q$의 특이값의 역수이다.`,
  o: [R`①②③④`, R`①②③`, R`②③`, R`①③④`], a: 0, 
  h: R`특이값 = $Q^TQ$ 고유값의 제곱근. 역행렬은 $Q=U\Sigma V^T$를 뒤집어 보자.`,
  e: R`① 직교행렬이면 $Q^TQ=I$의 고유값이 모두 1 → 특이값 모두 1.
② $\mathbf u_1,\dots,\mathbf u_r$이 열공간의 기저 → 양의 특이값은 정확히 $r$개.
③ SVD는 모든 실수 행렬에 존재한다 (대각화와의 큰 차이).
④ $Q^{-1}=V\Sigma^{-1}U^T$ → 특이값은 $1/\sigma_i$. 넷 다 옳다.`,
  r: "7.3 노트 p.5 Theorem 7.2" });

Q({ id: "f24-08", ch: "7.3", kind: K, src: S + " 8번",
  q: R`$A=\begin{bmatrix}-2&0\\0&-1\end{bmatrix}=U\Sigma V^T$일 때 $\Sigma$는?`,
  o: [R`$\begin{bmatrix}2&0\\0&1\end{bmatrix}$`, R`$\begin{bmatrix}-2&0\\0&-1\end{bmatrix}$`, R`$\begin{bmatrix}4&0\\0&1\end{bmatrix}$`, R`$\begin{bmatrix}1&0\\0&2\end{bmatrix}$`], a: 0,
  h: R`특이값은 음수가 될 수 없고, 큰 것부터 적는다. 부호는 $U$나 $V$가 가져간다.`,
  e: R`$A^TA=\mathrm{diag}(4,1)$ → 고유값 4, 1 → 특이값 $\sigma_1=2,\ \sigma_2=1$ (제곱근, 내림차순).
$V=I$, $U=[A\mathbf e_1/2\ \ A\mathbf e_2/1]=\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$. 음수 부호는 $U$(또는 $V$)로 넘어간다.
$\mathrm{diag}(4,1)$은 제곱근을 안 한 것, $\mathrm{diag}(1,2)$는 순서가 틀린 것.`,
  r: "7.3 노트 p.5 Theorem 7.2, p.6 Example 7.3" });

Q({ id: "f24-09", ch: "8.1-2", kind: K, src: S + " 9번",
  q: R`$(\mathbf a-\mathbf b)\times(\mathbf a+\mathbf b)$는 $\mathbf a\times\mathbf b$의 몇 배인가?`,
  o: [R`$2$`, R`$-2$`, R`$0$`, R`$1$`], a: 0,
  h: R`분배법칙으로 전개하고 $\mathbf a\times\mathbf a=\mathbf 0$, $\mathbf b\times\mathbf a=-\mathbf a\times\mathbf b$를 쓰자.`,
  e: R`$(\mathbf a-\mathbf b)\times(\mathbf a+\mathbf b)=\mathbf a\times\mathbf a+\mathbf a\times\mathbf b-\mathbf b\times\mathbf a-\mathbf b\times\mathbf b=\mathbf 0+\mathbf a\times\mathbf b+\mathbf a\times\mathbf b-\mathbf 0=2(\mathbf a\times\mathbf b)$.
순서를 바꾼 $(\mathbf a+\mathbf b)\times(\mathbf a-\mathbf b)$는 $-2$배다 (2025 기말 10번). 외적은 교환법칙이 성립하지 않는다.`,
  r: "8.1–2 노트 외적의 성질 (반교환성)" });

Q({ id: "f24-10", ch: "9.5", kind: K, src: S + " 10번",
  q: R`점 $(3,3,5)$에서 곡면 $2(x-2)^2+(y-1)^2+(z-3)^2=10$의 접평면의 방정식은?`,
  o: [R`$x+y+z=11$`, R`$x+2y+2z=19$`, R`$3x+3y+5z=43$`, R`$x+y+z=0$`], a: 0,
  h: R`곡면을 $F(x,y,z)=10$인 등위곡면으로 보면 $\nabla F$가 접평면의 법선벡터다.`,
  e: R`$F=2(x-2)^2+(y-1)^2+(z-3)^2$. $\nabla F=(4(x-2),\ 2(y-1),\ 2(z-3))$ → $(3,3,5)$에서 $(4,4,4)$.
접평면: $4(x-3)+4(y-3)+4(z-5)=0$ ⇔ $x+y+z=11$.
$x+2y+2z=19$는 $F_x$의 계수 2를 빠뜨린 경우, $3x+3y+5z=43$은 위치벡터를 법선으로 쓴 경우, $x+y+z=0$은 원점을 지나게 쓴 경우.`,
  r: "9.5 노트 등위곡면의 접평면" });

OX({ id: "f24-11", ch: "5.1", kind: K, src: S + " 11번",
  q: R`$\hat{\mathbf y}$는 $\mathbf y$를 부분공간 $\mathcal W$ 위로 정사영한 벡터이다. 이때 사용하는 $\mathcal W$의 직교기저에 따라 $\hat{\mathbf y}$이 달라지는 경우가 있다.`, a: false,
  h: R`직교분해정리의 마지막 단어: uniquely.`,
  e: R`직교분해정리에 의해 $\mathbf y=\hat{\mathbf y}+\mathbf z$ ($\hat{\mathbf y}\in\mathcal W$, $\mathbf z\in\mathcal W^\perp$)는 **유일**하다. 어떤 직교기저로 계산해도 같은 $\hat{\mathbf y}$가 나온다.`,
  r: "5.1 노트 p.3 Theorem 5.4 (Orthogonal Decomposition)" });

OX({ id: "f24-12", ch: "4.5", kind: K, src: S + " 12번",
  q: R`$C=BAB^{-1}$, $B=\begin{bmatrix}1&2\\2&-1\end{bmatrix}$, $A=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$일 때 $C$는 $\mathbb R^2$의 벡터를 반시계 방향으로 $\theta$만큼 회전시키는 선형변환이다.`, a: false,
  h: R`$\theta=\pi/2$로 두고 $C\mathbf b_1$, $C\mathbf b_2$를 계산해 보자. $\mathbf b_1\to\mathbf b_2$ 방향이 반시계일까?`,
  e: R`닮은 행렬 $C$는 "기저 $\{\mathbf b_1,\mathbf b_2\}$에서 본 $A$"다. $\theta=\pi/2$면 $C\mathbf b_1=BA\mathbf e_1=B\mathbf e_2=\mathbf b_2$, $C\mathbf b_2=BA\mathbf e_2=-B\mathbf e_1=-\mathbf b_1$.
$\mathbf e_1\to\mathbf e_2$는 반시계지만 $\mathbf b_1=(1,2)\to\mathbf b_2=(2,-1)$은 시계 방향이다 ($\det B=-5<0$이라 방향이 뒤집힘). 그래서 $C$는 시계 방향 회전을 나타낸다.`,
  r: "4.5 노트 p.4 Similarity (Change of Basis = Similarity Transformation)" });

OX({ id: "f24-13", ch: "5.2-4", kind: K, src: S + " 13번",
  q: R`어떤 $m\times n$ 행렬 $A$와 임의의 $\mathbf b\in\mathbb R^m$에 대해 $A^TA\mathbf x=A^T\mathbf b$는 $A^TA$의 열공간에 속하는 해가 항상 존재한다.`, a: true,
  h: R`해 $\hat{\mathbf x}$를 $\mathrm{Row}(A^TA)$ 성분과 $\mathrm{Nul}(A^TA)$ 성분으로 직교분해해 보자.`,
  e: R`정규방정식은 항상 해 $\hat{\mathbf x}$를 갖는다. $\hat{\mathbf x}=\mathbf p+\mathbf u$, $\mathbf p\in\mathrm{Row}(A^TA)=\mathrm{Col}(A^TA)$ ($A^TA$가 대칭), $\mathbf u\in\mathrm{Nul}(A^TA)$로 분해하면
$A^TA\mathbf p=A^TA\hat{\mathbf x}-A^TA\mathbf u=A^T\mathbf b-\mathbf 0$. 즉 $\mathbf p$도 해이고 열공간에 속한다.`,
  r: "5.2–4 노트 p.1 Theorem 5.1, 5.1 노트 직교분해" });

OX({ id: "f24-14", ch: "5.2-4", kind: K, src: S + " 14번",
  q: R`$P_i$가 $\mathbf a_i$를 지나는 직선 위로의 정사영 행렬이고 $\mathbf a_1=(2,2,1)$, $\mathbf a_2=(-1,2,-2)$일 때 $(P_1+P_2)^2=P_1+P_2$이다.`, a: true,
  h: R`$\mathbf a_1\cdot\mathbf a_2$를 계산해 보자. 직교하면 $P_1P_2=0$.`,
  e: R`$\mathbf a_1\cdot\mathbf a_2=-2+4-2=0$이라 서로 수직이다. 그러면 $P_1P_2=P_2P_1=0$이고 $(P_1+P_2)^2=P_1^2+P_2^2=P_1+P_2$.
기하적으로 $P_1+P_2$는 평면 $\mathrm{Span}\{\mathbf a_1,\mathbf a_2\}$ 위로의 사영행렬이다.`,
  r: "5.2–4 노트 p.4 Theorem 5.4 ($P^2=P$)" });

OX({ id: "f24-15", ch: "6.2-3", kind: K, src: S + " 15번",
  q: R`$7\times7$ 행렬 $A$가 서로 다른 고유값을 3개 갖는다. 고유공간 중 차원이 2인 것과 3인 것이 존재하면 $A$는 대각화가 가능할 수 있다.`, a: true,
  h: R`고유공간 차원의 합이 7이 되면 대각화 가능. 남은 하나의 고유공간 차원은?`,
  e: R`남은 고유공간의 차원이 2이면 $2+3+2=7$개의 독립인 고유벡터가 생겨 대각화 가능하다. "가능할 수 있다"이므로 참.`,
  r: "6.2–3 노트 대각화 정리 (고유공간 차원의 합 = n)" });

OX({ id: "f24-16", ch: "6.2-3", kind: K, src: S + " 16번",
  q: R`대각화 가능한(diagonalizable) 행렬은 대칭행렬이다.`, a: false,
  h: R`$\begin{bmatrix}0&1\\0&1\end{bmatrix}$의 고유값은?`,
  e: R`$A=\begin{bmatrix}0&1\\0&1\end{bmatrix}$은 고유값 0, 1이 서로 달라 대각화 가능하지만 대칭이 아니다.
역방향 주의: **직교**대각화 가능 ⇔ 대칭행렬 (스펙트럼 정리).`,
  r: "6.2–3 노트 p.2 Theorem 6.1, 6.4 노트 p.8 Theorem 6.10 (스펙트럼 정리)" });

OX({ id: "f24-17", ch: "6.1", kind: K, src: S + " 17번",
  q: R`어떤 $t$에 대해 $A=\begin{bmatrix}2&t&0\\t&2&t\\0&t&2\end{bmatrix}$의 고유값은 모두 음수이다.`, a: false,
  h: R`고유값의 합 = trace.`,
  e: R`고유값의 합 $=\mathrm{tr}A=6>0$이므로 양수인 고유값이 반드시 있다. 모두 음수일 수 없다.`,
  r: "6.1 노트 p.5 Theorem 6.1" });

OX({ id: "f24-18", ch: "6.5", kind: K, src: S + " 18번",
  q: R`$2\times2$ 행렬 $A$의 고유값이 $\lambda_1>\lambda_2>0$이고 $\mathbf v_i$가 대응하는 고유벡터이면, 임의의 $\mathbf x$에 대해 $A^k\mathbf x/\lambda_1^k$는 $k\to\infty$일 때 $\mathbf v_1$로 수렴한다.`, a: false,
  h: R`$\mathbf x=\mathbf v_2$를 넣어 보자.`,
  e: R`$\mathbf x=c_1\mathbf v_1+c_2\mathbf v_2$이면 $A^k\mathbf x/\lambda_1^k=c_1\mathbf v_1+c_2(\lambda_2/\lambda_1)^k\mathbf v_2\to c_1\mathbf v_1$.
$\mathbf x=\mathbf v_2$이면 $c_1=0$이라 0으로 수렴한다. 또 $c_1\ne1$이면 $\mathbf v_1$이 아니라 $c_1\mathbf v_1$로 간다. 거듭제곱법(power method)은 $c_1\ne0$을 가정한다.`,
  r: "6.5 노트 p.1 거듭제곱법 (power method)" });

OX({ id: "f24-19", ch: "9.5", kind: K, src: S + " 19번",
  q: R`점 $P(x,y,z)$에서의 온도 $T$가 원점까지의 거리에 반비례한다. 점 $P$에서 온도가 가장 빠르게 증가하는 방향은 원점을 향한다.`, a: true,
  h: R`$T=k/\sqrt{x^2+y^2+z^2}$의 그래디언트를 구해 보자.`,
  e: R`$\nabla T=-k(x^2+y^2+z^2)^{-3/2}\langle x,y,z\rangle$. $\langle x,y,z\rangle$은 원점→$P$ 방향이므로 $-\langle x,y,z\rangle$은 원점을 향한다. 최대 증가 방향 = 그래디언트 방향.`,
  r: "9.5 노트 p.7 Theorem 9.3" });

OX({ id: "f24-20", ch: "9.5", kind: K, src: S + " 20번",
  q: R`$x^2-y^2-z^2=1$ 위의 어떤 점에서의 접평면 중에는 $x+y-z=0$과 평행한 것이 있다.`, a: false,
  h: R`법선벡터 $\nabla F=\langle2x,-2y,-2z\rangle$가 $\langle1,1,-1\rangle$과 평행해야 한다.`,
  e: R`$\langle2x_0,-2y_0,-2z_0\rangle=c\langle1,1,-1\rangle$ → $x_0=k,\ y_0=-k,\ z_0=k$. 곡면에 대입하면 $k^2-k^2-k^2=1$ ⇔ $-k^2=1$, 불가능. 그런 접평면은 없다.`,
  r: "9.5 노트 등위곡면의 법선벡터" });
})();
