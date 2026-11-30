/* 2025학년도 기말고사 (2025. 12. 18.) — 정답지 기준 */
(function () {
const S = "2025 기말", K = "기말";
OX({ id: "f25-01", ch: "4.3-4", kind: K, src: S + " 1-1",
  q: R`$m\times n$ 행렬 $A$에 대해 $A\mathbf x=\mathbf b$의 해가 존재한다. 이때 $m<n$이면 $\mathrm{rank}\,A$에 관계없이 해는 항상 무수히 많다.`, a: true,
  h: R`$\mathrm{rank}\,A\le m<n$이면 자유변수는 몇 개?`,
  e: R`$\mathrm{rank}\,A\le\min(m,n)=m<n$이라 자유변수가 $n-r\ge1$개 생긴다. 해가 존재한다는 조건이 있으므로 해는 무수히 많다.`,
  r: "4.3–4 노트 p.8 Theorem 4.9" });
OX({ id: "f25-02", ch: "4.3-4", kind: K, src: S + " 1-2",
  q: R`$m\times n$ 행렬 $A$에 대해 $A\mathbf x=\mathbf b$의 해가 존재한다. 이때 $m>n$이고 $\mathrm{rank}\,A<m$이면 해는 항상 무수히 많다.`, a: false,
  h: R`$m>n$이면 $\mathrm{rank}\,A\le n<m$은 자동이다. $\mathrm{rank}\,A=n$인 경우는?`,
  e: R`$\mathrm{rank}\,A=n$이면 자유변수가 없어 해가 유일하다. 예: $A=\begin{bmatrix}1\\0\end{bmatrix}$, $\mathbf b=\begin{bmatrix}1\\0\end{bmatrix}$이면 해는 $x=1$ 하나. 무수히 많으려면 $\mathrm{rank}\,A<n$이어야 한다.`,
  r: "4.3–4 노트 p.8 Theorem 4.9" });
OX({ id: "f25-03", ch: "5.2-4", kind: K, src: S + " 1-3",
  q: R`행렬 $A$의 열들이 선형독립이면 $A\mathbf x=\mathbf b$의 최소제곱해는 유일하다.`, a: true,
  h: R`열 독립 ⇔ $A^TA$ 가역.`,
  e: R`열이 독립이면 $A^TA$가 가역이라 $\hat{\mathbf x}=(A^TA)^{-1}A^T\mathbf b$ 하나뿐이다.`,
  r: "5.2–4 노트 p.3 Theorem 5.3" });
OX({ id: "f25-04", ch: "5.2-4", kind: K, src: S + " 1-4",
  q: R`벡터 $\mathbf b$가 $\mathrm{Col}(A)$에 속하면 $A\mathbf x=\mathbf b$의 모든 해는 최소제곱해이다.`, a: true,
  h: R`정확한 해의 오차는 0이다.`,
  e: R`$\mathbf b\in\mathrm{Col}(A)$이면 $\hat{\mathbf b}=\mathbf b$. 정확한 해는 $\|\mathbf b-A\mathbf x\|=0$으로 최솟값을 이루므로 최소제곱해다.`,
  r: "5.2–4 노트 p.8 Exercises 1-5)" });
OX({ id: "f25-05", ch: "5.5-6", kind: K, src: S + " 1-5",
  q: R`정규직교 벡터를 열로 갖는 $m\times n$ 행렬 $Q$에 대해 $Q^TQ$는 항상 단위행렬이 된다.`, a: true,
  h: R`$Q^TQ$의 $(i,j)$ 성분은 $\mathbf q_i\cdot\mathbf q_j$.`,
  e: R`$(i,j)$ 성분이 $\mathbf q_i\cdot\mathbf q_j$라 $i=j$면 1, 아니면 0. 직사각이어도 $Q^TQ=I_n$. (단 $QQ^T$는 $m>n$이면 $I$가 아니다.)`,
  r: "5.5–6 노트 p.1 Theorem 5.1" });
OX({ id: "f25-06", ch: "7.1-2", kind: K, src: S + " 1-6",
  q: R`$n\times n$ 대각행렬은 항상 이차형식의 행렬로 쓸 수 있다.`, a: true,
  h: R`이차형식의 행렬은 대칭행렬이어야 한다. 대각행렬은 대칭인가?`,
  e: R`대각행렬 $D$는 대칭이므로 $Q(\mathbf x)=\mathbf x^TD\mathbf x=\sum d_ix_i^2$ (교차항 없는 이차형식)의 행렬이 된다.`,
  r: "7.1–2 노트 p.1 이차형식의 정의" });
OX({ id: "f25-07", ch: "6.1", kind: K, src: S + " 1-7",
  q: R`$n\times n$ 행렬 $A,B$에 대해 $\lambda$가 $A$의 고유값이고 $\mu$가 $B$의 고유값이면 $AB$는 $\lambda\mu$를 고유값으로 갖는다.`, a: false,
  h: R`$A$와 $B$의 고유벡터가 서로 다르면 어떻게 될까? $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$, $B=\begin{bmatrix}0&0\\0&1\end{bmatrix}$.`,
  e: R`반례: $A=\mathrm{diag}(1,0)$, $B=\mathrm{diag}(0,1)$. $\lambda=1$, $\mu=1$인데 $AB=O$의 고유값은 0뿐이라 $\lambda\mu=1$이 아니다. 같은 고유벡터를 공유할 때만 성립한다.`,
  r: "6.1 노트 p.9 Theorem 6.4" });
OX({ id: "f25-08", ch: "6.1", kind: K, src: S + " 1-8",
  q: R`정사각행렬 중 순열행렬(permutation matrix)의 실수인 고유값은 항상 1 또는 0이다.`, a: false,
  h: R`$P=\begin{bmatrix}0&1\\1&0\end{bmatrix}$의 고유값을 구해 보자.`,
  e: R`$P=\begin{bmatrix}0&1\\1&0\end{bmatrix}$의 특성방정식 $\lambda^2-1=0$ → $\lambda=\pm1$. $-1$도 실수 고유값이다. 순열행렬은 직교행렬이라 고유값의 절댓값은 1이고, 가역이라 0은 고유값이 될 수 없다.`,
  r: "6.2–3 노트 p.5 Theorem 6.5, 5.5–6 노트 p.1 (순열행렬은 직교행렬)" });
OX({ id: "f25-09", ch: "6.5", kind: K, src: S + " 1-9",
  q: R`$n\times n$ 행렬 $A$에서 절댓값이 가장 큰 고유값의 크기가 1보다 작으면 임의의 $\mathbf x$에 대해 $A^k\mathbf x$는 $k$가 커질수록 0벡터로 수렴한다.`, a: true,
  h: R`대각화 가능하다면 $A^k\mathbf x=\sum c_i\lambda_i^k\mathbf v_i$. $|\lambda_i|<1$이면 $\lambda_i^k\to$?`,
  e: R`모든 고유값의 절댓값이 1보다 작으면 $\lambda_i^k\to0$이라 $A^k\mathbf x\to\mathbf 0$ (정답지: O). 마르코프 체인·동적계의 안정성 판정과 같은 원리.`,
  r: "6.2–3 노트 p.7 Markov Process, 6.5 노트 p.1 The Power Method" });
OX({ id: "f25-10", ch: "9.5", kind: K, src: S + " 1-10",
  q: R`미분가능한 함수 $f$에 대해 한 점 $P$에서 방향도함수의 최댓값은 그 점에서의 그래디언트 벡터의 크기와 같다.`, a: true,
  h: R`$D_{\mathbf u}f=\nabla f\cdot\mathbf u=\|\nabla f\|\cos\theta$.`,
  e: R`$D_{\mathbf u}f=\|\nabla f\|\|\mathbf u\|\cos\theta=\|\nabla f\|\cos\theta$. $\theta=0$ (그래디언트 방향)일 때 최댓값 $\|\nabla f\|$.`,
  r: "9.5 노트 p.7 Theorem 9.3" });

Q({ id: "f25-11", cat: "개념", ch: "4.3-4", kind: K, src: S + " 2번",
  q: R`$n\times n$ 행렬 $A$에 대해 "$A$는 역행렬이 존재한다"와 **동치가 아닌** 문장을 모두 고른 것은?
a. $A\mathbf x=\mathbf 0$의 해는 $\mathbf x=\mathbf 0$뿐이다.
b. 선형변환 $\mathbf x\mapsto A\mathbf x$는 일대일이다.
c. $A$의 행들은 $\mathbb R^n$의 기저를 구성한다.
d. $A$는 대각화가 가능하다.
e. $\dim\mathbf N(A)=0$
f. $\dim\mathbf N(A^T)=n$`,
  o: [R`d, f`, R`d`, R`c, d, f`, R`d, e`], a: 0, 
  h: R`가역행렬 정리(IMT) 목록에 있는가? 대각화는 고유벡터 이야기라 IMT 목록에 없다. $\dim\mathbf N(A^T)$는 가역이면 몇이어야 할까?`,
  e: R`a, b, c, e는 IMT의 조건들이다 (c: 행이 기저 ⇔ $\mathrm{rank}=n$).
d. 대각화 가능성은 가역성과 무관하다: $\begin{bmatrix}1&1\\0&1\end{bmatrix}$은 가역이지만 고유공간이 1차원이라 대각화 불가, $\mathrm{diag}(0,1)$은 대각화 가능하지만 가역 아님.
f. 가역이면 $\dim\mathbf N(A^T)=n-r=0$이어야 한다. $n$은 $A=O$일 때다.`,
  r: "4.3–4 노트 p.8 Theorem 4.8 (IMT), 6.2–3 노트 대각화" });

Q({ id: "f25-12", ch: "4.3-4", kind: K, src: S + " 3번",
  q: R`첨가행렬이 아래와 같은 $A\mathbf x=\mathbf b$에 대해 **틀린** 설명을 모두 고른 것은?
$$[A\,|\,\mathbf b]\sim\left[\begin{array}{ccccc|c}1&1&3&0&7&2\\0&1&1&0&2&-1\\0&0&0&1&4&6\\0&0&0&0&0&1\end{array}\right]$$
a. $A$의 행공간은 3차원이다. b. $A$의 영공간은 1차원이다. c. $A$의 좌영공간은 1차원이다.
d. $A\mathbf x=\mathbf b$의 해는 무수히 많다. e. $A\mathbf x=\mathbf 0$의 해는 $\mathbf x=\mathbf 0$뿐이다.`,
  o: [R`b, d, e`, R`b, d`, R`a, b, d, e`, R`c, d, e`], a: 0, 
  h: R`$A$는 $4\times5$, 피벗은 몇 개? 마지막 행 $[0\ 0\ 0\ 0\ 0\,|\,1]$은 무슨 뜻?`,
  e: R`$A$ 부분의 피벗은 3개 → $r=3$, $m=4$, $n=5$.
a. 행공간 차원 $r=3$ (참). b. 영공간 차원 $n-r=2$ (틀림). c. 좌영공간 차원 $m-r=1$ (참).
d. 마지막 행이 $0=1$이라 해가 **없다** (틀림). e. 자유변수가 2개라 $A\mathbf x=\mathbf 0$의 해는 무수히 많다 (틀림).`,
  r: "4.3–4 노트 p.5 Theorem 4.6, p.8 Theorem 4.9" });

Q({ id: "f25-13", ch: "4.5", kind: K, src: S + " 4번",
  q: R`$\mathbb R^2$의 기저 $\mathcal B=\{\mathbf b_1,\mathbf b_2\}$, $\mathcal C=\{\mathbf c_1,\mathbf c_2\}$에 대해 $\mathbf x=-\mathbf b_1+\mathbf b_2$일 때 $[\mathbf x]_{\mathcal C}$는?
$$\mathbf b_1=\begin{bmatrix}1\\2\end{bmatrix},\ \mathbf b_2=\begin{bmatrix}3\\1\end{bmatrix},\ \mathbf c_1=\begin{bmatrix}1\\-1\end{bmatrix},\ \mathbf c_2=\begin{bmatrix}0\\1\end{bmatrix}$$`,
  o: [R`$(2,\ 1)$`, R`$(2,\ -1)$`, R`$(-1,\ 1)$`, R`$(5,\ -3)$`], a: 0,
  h: R`$[\mathbf c_1\ \mathbf c_2\,|\,\mathbf b_1\ \mathbf b_2]\sim[I\,|\,P(\mathcal B;\mathcal C)]$, 그다음 $[\mathbf x]_{\mathcal C}=P(\mathcal B;\mathcal C)[\mathbf x]_{\mathcal B}$.`,
  e: R`$\left[\begin{array}{cc|cc}1&0&1&3\\-1&1&2&1\end{array}\right]\sim\left[\begin{array}{cc|cc}1&0&1&3\\0&1&3&4\end{array}\right]$ → $P(\mathcal B;\mathcal C)=\begin{bmatrix}1&3\\3&4\end{bmatrix}$.
$[\mathbf x]_{\mathcal B}=(-1,1)$ → $[\mathbf x]_{\mathcal C}=(-1+3,\ -3+4)=(2,1)$.
검산: $2\mathbf c_1+\mathbf c_2=(2,-1)$이고 $-\mathbf b_1+\mathbf b_2=(2,-1)$ ✓. $(2,-1)$은 표준좌표, $(-1,1)$은 $[\mathbf x]_{\mathcal B}$ 그대로다.`,
  r: "4.5 노트 p.2 Theorem 4.1, Example 2" });

Q({ id: "f25-14", ch: "5.5-6", kind: K, src: S + " 5번",
  q: R`$A=\begin{bmatrix}1&2&1\\1&0&1\\0&0&1\end{bmatrix}=QR$ (그람-슈미트)일 때 $R$은?`,
  o: [R`$\begin{bmatrix}\sqrt2&\sqrt2&\sqrt2\\0&\sqrt2&0\\0&0&1\end{bmatrix}$`, R`$\begin{bmatrix}\sqrt2&\sqrt2&\sqrt2\\0&\sqrt2&\sqrt2\\0&0&1\end{bmatrix}$`, R`$\begin{bmatrix}2&2&2\\0&2&0\\0&0&1\end{bmatrix}$`, R`$\begin{bmatrix}1&1&1\\0&1&0\\0&0&1\end{bmatrix}$`], a: 0,
  h: R`$\mathbf v_1=(1,1,0)$, $\mathbf v_2=\mathbf x_2-\frac{\mathbf x_2\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}\mathbf v_1$. 그다음 $r_{ik}=\mathbf q_i\cdot\mathbf x_k$.`,
  e: R`$\mathbf v_1=(1,1,0)$, $\mathbf q_1=(1,1,0)/\sqrt2$.
$\mathbf v_2=(2,0,0)-\frac22(1,1,0)=(1,-1,0)$, $\mathbf q_2=(1,-1,0)/\sqrt2$.
$\mathbf v_3=(1,1,1)-\frac22(1,1,0)-\frac02\mathbf v_2=(0,0,1)=\mathbf q_3$.
$R$: $r_{11}=\sqrt2$, $r_{12}=2/\sqrt2=\sqrt2$, $r_{13}=2/\sqrt2=\sqrt2$, $r_{22}=2/\sqrt2=\sqrt2$, $r_{23}=\mathbf x_3\cdot\mathbf q_2=0$, $r_{33}=1$.`,
  r: "5.5–6 노트 p.4 Theorem 5.4, p.5 Theorem 5.5" });

Q({ id: "f25-15", ch: "5.2-4", kind: K, src: S + " 6번",
  q: R`세 점 $(0,1),(1,3),(2,5)$를 가장 잘 표현하는 최소제곱 직선 $y=ax+b$의 $a,b$는?`,
  o: [R`$a=2,\ b=1$`, R`$a=1,\ b=2$`, R`$a=3,\ b=0$`, R`$a=2,\ b=3$`], a: 0,
  h: R`세 점이 이미 한 직선 위에 있는지부터 보자. 그렇다면 오차 0인 직선이 최소제곱 직선이다.`,
  e: R`$A=\begin{bmatrix}0&1\\1&1\\2&1\end{bmatrix}$, $A^TA=\begin{bmatrix}5&3\\3&3\end{bmatrix}$, $A^T\mathbf b=(13,9)$.
$\hat{\mathbf x}=\frac16\begin{bmatrix}3&-3\\-3&5\end{bmatrix}\begin{bmatrix}13\\9\end{bmatrix}=\frac16(12,6)=(2,1)$.
실제로 세 점은 $y=2x+1$ 위에 있어서 오차가 0이다 ($\mathbf b\in\mathrm{Col}A$). 미지수 순서가 $(a,b)$ = (기울기, 절편)임에 주의.`,
  r: "5.2–4 노트 p.5–6 Least-Squares Fitting" });

Q({ id: "f25-16", ch: "6.1", kind: K, src: S + " 7-1",
  q: R`$A=\begin{bmatrix}5&-2&6&-1\\0&3&1&0\\0&0&5&-4\\0&0&0&b\end{bmatrix}$의 고유값 중 대수적 중복도가 3인 것이 존재할 때 $\mathrm{trace}(A)$는?`,
  o: [R`$18$`, R`$16$`, R`$13$`, R`$14$`], a: 0,
  h: R`상삼각행렬의 고유값 = 대각성분 $5,3,5,b$. 중복도 3이 되려면 $b$는?`,
  e: R`대각성분 $5,3,5,b$에서 중복도 3인 고유값은 5뿐이고 그러려면 $b=5$. $\mathrm{tr}A=5+3+5+5=18$.
$b=3$이면 3의 중복도는 2라서 안 된다.`,
  r: "6.1 노트 p.4 삼각행렬의 고유값, p.6 Multiple Eigenvalues" });

Q({ id: "f25-17", ch: "6.1", kind: K, src: S + " 7-2",
  q: R`$A=\begin{bmatrix}5&-2&6&-1\\0&3&1&0\\0&0&5&-4\\0&0&1&b\end{bmatrix}$의 고유값 중 대수적 중복도가 3인 것이 존재할 때 $b$는?`,
  o: [R`$b=1$`, R`$b=5$`, R`$b=3$`, R`$b=-1$`], a: 0,
  h: R`블록 상삼각: $D(\lambda)=(5-\lambda)(3-\lambda)\{(5-\lambda)(b-\lambda)+4\}$. $\lambda=5$와 $\lambda=3$ 중 누가 중복도 3이 될 수 있지?`,
  e: R`$D(\lambda)=(5-\lambda)(3-\lambda)\{(5-\lambda)(b-\lambda)+4\}$.
$\lambda=5$: 중괄호에 넣으면 $0+4\ne0$ → 5의 중복도는 항상 1.
$\lambda=3$: 중괄호가 $(\lambda-3)^2$이어야 한다. $\lambda=3$ 대입: $2(b-3)+4=0$ → $b=1$. 이때 $(5-\lambda)(1-\lambda)+4=\lambda^2-6\lambda+9=(\lambda-3)^2$ ✓.`,
  r: "6.1 노트 p.2 특성방정식" });

Q({ id: "f25-18", ch: "7.1-2", kind: K, src: S + " 8번",
  q: R`이차형식 $Q(\mathbf x)=x_1^2+x_2^2-2x_3^2+4x_2x_3$의 성질은?`,
  o: [R`indefinite`, R`positive semidefinite`, R`negative definite`, R`positive definite`], a: 0,
  h: R`계수행렬 $A=\begin{bmatrix}1&0&0\\0&1&2\\0&2&-2\end{bmatrix}$의 고유값 부호를 보자.`,
  e: R`$D(\lambda)=(1-\lambda)\{(1-\lambda)(-2-\lambda)-4\}=(1-\lambda)(\lambda-2)(\lambda+3)$ → $\lambda=1,2,-3$.
양수와 음수 고유값이 섞여 있으므로 indefinite. (교차항 $4x_2x_3$는 행렬에 2씩 들어간다.)`,
  r: "7.1–2 노트 이차형식의 분류" });

Q({ id: "f25-19", ch: "7.3", kind: K, src: S + " 9번",
  q: R`$A=\begin{bmatrix}-3&0\\0&1\\0&0\end{bmatrix}=U\Sigma V^T$일 때 $\Sigma$는?`,
  o: [R`$\begin{bmatrix}3&0\\0&1\\0&0\end{bmatrix}$`, R`$\begin{bmatrix}-3&0\\0&1\\0&0\end{bmatrix}$`, R`$\begin{bmatrix}3&0\\0&1\end{bmatrix}$`, R`$\begin{bmatrix}9&0\\0&1\\0&0\end{bmatrix}$`], a: 0,
  h: R`$\Sigma$는 $A$와 같은 $3\times2$ 크기. 특이값 = $A^TA$ 고유값의 제곱근.`,
  e: R`$A^TA=\mathrm{diag}(9,1)$ → $\sigma_1=3,\ \sigma_2=1$, $V=I$.
$\mathbf u_1=A\mathbf v_1/3=(-1,0,0)$, $\mathbf u_2=A\mathbf v_2/1=(0,1,0)$, $\mathbf u_3=(0,0,1)$ (직교가 되도록 추가).
$\Sigma$는 $A$와 같은 $3\times2$ 크기여야 한다. 부호 $-1$은 $U$가 가져간다.`,
  r: "7.3 노트 p.5 Theorem 7.2, p.6 Example 7.3" });

Q({ id: "f25-20", ch: "8.1-2", kind: K, src: S + " 10번",
  q: R`$(\mathbf a+\mathbf b)\times(\mathbf a-\mathbf b)$는 $\mathbf a\times\mathbf b$의 몇 배인가?`,
  o: [R`$-2$`, R`$2$`, R`$0$`, R`$-1$`], a: 0,
  h: R`전개 후 $\mathbf b\times\mathbf a=-\mathbf a\times\mathbf b$.`,
  e: R`$\mathbf a\times\mathbf a-\mathbf a\times\mathbf b+\mathbf b\times\mathbf a-\mathbf b\times\mathbf b=-\mathbf a\times\mathbf b-\mathbf a\times\mathbf b=-2(\mathbf a\times\mathbf b)$.
2024 기말 9번 $(\mathbf a-\mathbf b)\times(\mathbf a+\mathbf b)=2(\mathbf a\times\mathbf b)$와 순서만 바뀌어 부호가 반대다.`,
  r: "8.1–2 노트 외적의 성질" });

Q({ id: "f25-21", ch: "9.1-4", kind: K, src: S + " 11번",
  q: R`$\mathbf r(t)=a\cos2t\,\mathbf i+a\sin2t\,\mathbf j$ ($a>0$)의 $t=0$에서의 곡률 $\kappa=\dfrac{\|\mathbf T'(t)\|}{\|\mathbf r'(t)\|}$는?`,
  o: [R`$1/a$`, R`$2/a$`, R`$a$`, R`$1/(2a)$`], a: 0,
  h: R`반지름 $a$인 원이다. 원의 곡률은 반지름의 역수. 매개변수 속도(2배)는 곡률에 영향을 줄까?`,
  e: R`$\mathbf r'=(-2a\sin2t,\ 2a\cos2t)$, $\|\mathbf r'\|=2a$. $\mathbf T=(-\sin2t,\cos2t)$, $\mathbf T'=(-2\cos2t,-2\sin2t)$, $\|\mathbf T'\|=2$.
$\kappa=2/(2a)=1/a$. 곡률은 곡선의 모양에만 의존하고 돌아가는 속도와 무관하다.`,
  r: "9.1–4 노트 곡률" });

Q({ id: "f25-22", ch: "9.5", kind: K, src: S + " 12번",
  q: R`$f(x,y,z)=x^2+\sin y+3z$의 점 $P(1,0,0)$에서 $\mathbf v=3\mathbf i+4\mathbf j$ 방향으로의 방향도함수는?`,
  o: [R`$2$`, R`$10$`, R`$\sqrt{14}$`, R`$6/5$`], a: 0,
  h: R`방향벡터는 반드시 단위벡터로 바꾼 뒤 $\nabla f\cdot\mathbf u$.`,
  e: R`$\nabla f=(2x,\ \cos y,\ 3)$ → $P$에서 $(2,1,3)$. $\mathbf u=\mathbf v/\|\mathbf v\|=(3/5,4/5,0)$.
$D_{\mathbf u}f=6/5+4/5+0=2$. 정규화를 빼먹으면 $6+4=10$, $\sqrt{14}=\|\nabla f\|$는 최댓값.`,
  r: "9.5 노트 방향도함수" });
})();
