/* Ch.6 고유값 — 강의노트 6.1, 6.2–3, 6.4, 6.5의 정의·정리·예제·Exercises 기준.
   노트 원문에 없는 수치 예제는 src에 '연습'으로 표시하고 답은 sympy로 검산함 */
(function () {
const K = "노트";
const ox = (id, ch, src, a, q, h, e, r) => OX({ id, ch, kind: K, src, q, a, h, e, r });

/* ---------- 6.1 개념 ---------- */
ox("c61-01", "6.1", "노트 개념 OX", false, R`고유벡터는 영벡터일 수도 있다.`, R`정의에서 $\mathbf x$에 붙는 조건은?`,
  R`고유벡터는 $A\mathbf x=\lambda\mathbf x$를 만족하는 **0이 아닌** $\mathbf x$다. $\mathbf x=\mathbf 0$은 모든 $\lambda$에 대해 성립해서 의미가 없다. (고유값 $\lambda=0$은 허용된다.)`, "6.1 노트 p.1 고유값·고유벡터의 정의");
ox("c61-02", "6.1", "노트 개념 OX", true, R`$\lambda$가 $A$의 고유값 ⇔ $\det(A-\lambda I)=0$.`, R`$(A-\lambda I)\mathbf x=\mathbf 0$이 비자명해를 가질 조건.`,
  R`$A\mathbf x=\lambda\mathbf x$ ⇔ $(A-\lambda I)\mathbf x=\mathbf 0$. 0이 아닌 해가 있으려면 $A-\lambda I$가 비가역, 즉 특성행렬식 $D(\lambda)=\det(A-\lambda I)=0$.`, "6.1 노트 p.2 특성방정식");
ox("c61-03", "6.1", "노트 개념 OX", true, R`$n\times n$ 행렬은 (복소수까지 포함하면) 최소 1개, 최대 $n$개의 서로 다른 고유값을 갖는다.`, R`특성다항식은 $n$차 다항식.`,
  R`$\det(A-\lambda I)$는 $\lambda$의 $n$차 다항식이라 근이 적어도 1개, 서로 다른 근은 많아야 $n$개.`, "6.1 노트 p.2");
ox("c61-04", "6.1", "노트 개념 OX", true, R`삼각행렬의 고유값은 주대각성분이다.`, R`$A-\lambda I$도 삼각행렬이다.`,
  R`$\det(A-\lambda I)=(a_{11}-\lambda)\cdots(a_{nn}-\lambda)$. 단, 행축약을 한 뒤의 대각성분이 아니라 **처음부터** 삼각인 행렬이어야 한다.`, "6.1 노트 p.4 Eigenvalues of Special Matrices");
ox("c61-05", "6.1", "노트 개념 OX", true, R`$\lambda$가 $A$의 고유값이면 $\lambda^k$는 $A^k$의 고유값이고, 고유벡터는 같다.`, R`$A^2\mathbf x=A(\lambda\mathbf x)$.`,
  R`$A^k\mathbf x=\lambda^k\mathbf x$. 같은 방식으로 $A^{-1}$의 고유값은 $1/\lambda$, $A-pI$의 고유값은 $\lambda-p$이고 고유벡터는 모두 그대로다.`, "6.1 노트 p.4 Example 6.5");
ox("c61-06", "6.1", "노트 개념 OX", false, R`$\lambda$가 $A$의 고유값이면 $A-pI$의 고유값은 $\lambda+p$이다.`, R`$(A-pI)\mathbf x=A\mathbf x-p\mathbf x$.`,
  R`$(A-pI)\mathbf x=(\lambda-p)\mathbf x$ → 고유값 $\lambda-p$. 이 성질이 shifted inverse power method의 바탕이다.`, "6.1 노트 p.4 Example 6.5");
ox("c61-07", "6.1", "노트 개념 OX", true, R`고유값의 곱은 $\det A$, 고유값의 합은 $\mathrm{trace}\,A$이다.`, R`$\det(A-\lambda I)=(\lambda_1-\lambda)\cdots(\lambda_n-\lambda)$에 $\lambda=0$.`,
  R`$\lambda=0$을 대입하면 $\det A=\lambda_1\cdots\lambda_n$. $\lambda^{n-1}$의 계수를 비교하면 $\mathrm{tr}A=\lambda_1+\dots+\lambda_n$. 기출에서 계산 지름길로 자주 쓰인다.`, "6.1 노트 p.5 Theorem 6.1");
ox("c61-08", "6.1", "노트 개념 OX", true, R`$\mathbf w$, $\mathbf x$가 같은 고유값 $\lambda$의 고유벡터이면 $\mathbf w+\mathbf x$ ($\mathbf x\ne-\mathbf w$)와 $c\mathbf x$ ($c\ne0$)도 고유벡터이다.`, R`$A(\mathbf w+\mathbf x)=?$`,
  R`$A(\mathbf w+\mathbf x)=\lambda(\mathbf w+\mathbf x)$. 그래서 $\{\mathbf 0\}\cup$(고유벡터들) $=\mathrm{Nul}(A-\lambda I)$는 부분공간이고, 이것을 고유공간(eigenspace)이라 한다.`, "6.1 노트 p.5 Theorem 6.2");
ox("c61-09", "6.1", "노트 개념 OX", false, R`닮은 행렬 $\tilde A=P^{-1}AP$는 $A$와 고유값도 같고 고유벡터도 같다.`, R`$A\mathbf x=\lambda\mathbf x$이면 $\tilde A(P^{-1}\mathbf x)=?$`,
  R`고유값은 같지만($\det(\tilde A-\lambda I)=\det(A-\lambda I)$) 고유벡터는 $\mathbf y=P^{-1}\mathbf x$로 바뀐다.`, "6.1 노트 p.6 Similar Matrices");
ox("c61-10", "6.1", "노트 개념 OX", true, R`기하적 중복도는 대수적 중복도보다 클 수 없다.`, R`$\begin{bmatrix}1&1\\0&1\end{bmatrix}$에서 1의 두 중복도는?`,
  R`기하적 중복도(독립인 고유벡터 수) ≤ 대수적 중복도(특성방정식 근의 중복). $\begin{bmatrix}1&1\\0&1\end{bmatrix}$은 대수 2, 기하 1.`, "6.1 노트 p.6 Multiple Eigenvalues, p.7 Example 6.6");
ox("c61-11", "6.1", "노트 Exercises", false, R`$A$와 $A^T$는 고유값이 같고 고유공간도 같다.`, R`$\begin{bmatrix}2&1\\-1&0\end{bmatrix}$과 그 전치의 고유벡터를 비교.`,
  R`$\det(A^T-\lambda I)=\det(A-\lambda I)^T$라 고유값은 같다. 하지만 고유공간은 다를 수 있다: $A=\begin{bmatrix}2&1\\-1&0\end{bmatrix}$ ($\lambda=1$)의 고유벡터는 $(1,-1)$, $A^T$의 고유벡터는 $(1,1)$.`, "6.1 노트 p.10 Problem 4");
ox("c61-12", "6.1", "노트 개념 OX", true, R`벡터 $\mathbf a$ 위로의 사영행렬 $\dfrac{\mathbf a\mathbf a^T}{\mathbf a^T\mathbf a}$의 고유값은 1과 0뿐이다.`, R`$\mathbf a$를 사영하면? $\mathbf a$에 수직인 벡터를 사영하면?`,
  R`$P\mathbf a=\mathbf a$ (고유값 1), $\mathbf a\perp\mathbf x$이면 $P\mathbf x=\mathbf 0$ (고유값 0). 일반적으로 $P^2=P$이면 $\lambda^2=\lambda$라 고유값은 0 또는 1.`, "6.1 노트 p.4 Projection matrix");
ox("c61-13", "6.1", "노트 개념 OX", true, R`0이 $A$의 고유값 ⇔ $A$는 가역이 아니다.`, R`$A\mathbf x=0\mathbf x$.`,
  R`고유값 0 ⇔ $A\mathbf x=\mathbf 0$에 비자명해 ⇔ 비가역. 그래서 IMT에 '0은 고유값이 아니다'를 추가할 수 있다.`, "6.1 노트 p.2, 4.3–4 노트 p.8 Theorem 4.8 (IMT)");
ox("c61-14", "6.1", "노트 개념 OX", true, R`$\theta\ne0,\pi$인 2차원 회전행렬은 실수 고유값을 갖지 않는다.`, R`회전한 뒤에도 같은 직선 위에 남는 벡터가 있을까?`,
  R`$\det(A-\lambda I)=\lambda^2-2\cos\theta\,\lambda+1$의 판별식 $4\cos^2\theta-4<0$. 고유값은 $\cos\theta\pm i\sin\theta$ (복소수).`, "6.1 노트 p.3 Example 6.4");
ox("c61-15", "6.1", "노트 Exercises", true, R`$A$의 고유값이 $\lambda_i$, $B$의 고유값이 $\mu_i$이면 $AB$의 고유값을 모두 곱한 값은 $\prod\lambda_i\prod\mu_i$이다.`, R`고유값의 곱 = 행렬식.`,
  R`$\prod\alpha_i=\det(AB)=\det A\det B=\prod\lambda_i\prod\mu_i$. 하지만 각각의 고유값 $\lambda\mu$가 $AB$의 고유값이라는 보장은 없다 (2025 기말 1-7).`, "6.1 노트 p.10 Problem 5");

/* ---------- 6.1 풀이 ---------- */
Q({ id: "p61-01", ch: "6.1", kind: K, src: "노트 6.1 Exercises 1-1)",
  q: R`$A=\begin{bmatrix}3&0\\8&-1\end{bmatrix}$의 고유값 3에 대응하는 고유벡터는?`,
  o: [R`$(1,\ 2)$`, R`$(2,\ 1)$`, R`$(0,\ 1)$`, R`$(1,\ 4)$`], a: 0,
  h: R`$(A-3I)\mathbf x=\mathbf 0$을 풀자. $A-3I=\begin{bmatrix}0&0\\8&-4\end{bmatrix}$.`,
  e: R`$8x_1-4x_2=0$ → $x_2=2x_1$ → $(1,2)$. 다른 고유값 $-1$의 고유벡터는 $(0,1)$ (노트 답: $3,-1,(1,2),(0,1)$).
검산: $A(1,2)=(3,8-2)=(3,6)=3(1,2)$ ✓.`,
  r: "6.1 노트 p.10 Problem 1" });
Q({ id: "p61-02", ch: "6.1", kind: K, src: "노트 6.1 Exercises 2",
  q: R`$A=\begin{bmatrix}1&3&7&11\\0&1/2&3&8\\0&0&0&1\\0&0&0&2\end{bmatrix}$일 때 $A^9$의 고유값은?`,
  o: [R`$1,\ 1/512,\ 0,\ 512$`, R`$1,\ 9/2,\ 0,\ 18$`, R`$1,\ 1/2,\ 0,\ 2$`, R`$9,\ 1/512,\ 0,\ 512$`], a: 0,
  h: R`삼각행렬의 고유값 = 대각성분. $A^k$의 고유값은 $\lambda^k$.`,
  e: R`$A$의 고유값 $1,\ 1/2,\ 0,\ 2$ → $A^9$의 고유값 $1,\ (1/2)^9=1/512,\ 0,\ 2^9=512$. $A^9$을 직접 계산할 필요가 없다.`,
  r: "6.1 노트 p.10 Problem 2, p.4 Example 6.5" });
Q({ id: "p61-03", ch: "6.1", kind: K, src: "노트 6.1 Example 6.6",
  q: R`$A=\begin{bmatrix}1&1\\0&1\end{bmatrix}$의 고유값 1의 (대수적 중복도, 기하적 중복도)는?`,
  o: [R`$(2,\ 1)$`, R`$(2,\ 2)$`, R`$(1,\ 1)$`, R`$(1,\ 2)$`], a: 0,
  h: R`$(\lambda-1)^2=0$. $A-I=\begin{bmatrix}0&1\\0&0\end{bmatrix}$의 영공간 차원은?`,
  e: R`특성방정식 $(\lambda-1)^2=0$ → 대수적 중복도 2. $A-I$의 rank 1 → 고유공간 차원 $2-1=1$ → 기하적 중복도 1. 그래서 대각화 불가능.`,
  r: "6.1 노트 p.7 Example 6.6" });
Q({ id: "p61-04", ch: "6.1", kind: K, src: "노트 6.1 Exercises 3 (연습)",
  q: R`$A=\begin{bmatrix}4&1\\2&3\end{bmatrix}$의 고유값은? (행의 합이 같다는 점에 주목)`,
  o: [R`$5,\ 2$`, R`$4,\ 3$`, R`$6,\ 1$`, R`$5,\ -2$`], a: 0,
  h: R`$a+b=c+d$이면 $(1,1)$이 고유벡터이고 고유값은 $a+b$. 나머지는 trace로.`,
  e: R`$A(1,1)=(5,5)$ → $\lambda_1=a+b=5$. $\lambda_2=\mathrm{tr}A-5=7-5=2$ ($=a-c=4-2$). 검산: $\det A=10=5\cdot2$ ✓. 대각성분 $4,3$은 삼각행렬이 아니라 고유값이 아니다.`,
  r: "6.1 노트 p.10 Problem 3, p.5 Theorem 6.1" });
Q({ id: "p61-05", ch: "6.1", kind: K, src: "노트 6.1 Example 6.3 (연습)",
  q: R`$A=\begin{bmatrix}3&1\\1&3\end{bmatrix}$의 큰 고유값과 그 고유벡터는?`,
  o: [R`$4,\ (1,1)$`, R`$4,\ (1,-1)$`, R`$2,\ (1,1)$`, R`$3,\ (1,0)$`], a: 0,
  h: R`$\det(A-\lambda I)=(3-\lambda)^2-1$.`,
  e: R`$(3-\lambda)^2=1$ → $\lambda=4,2$. $\lambda=4$: $A-4I=\begin{bmatrix}-1&1\\1&-1\end{bmatrix}$ → $(1,1)$. $\lambda=2$의 고유벡터는 $(1,-1)$. 대칭행렬이라 두 고유벡터가 직교한다.`,
  r: "6.1 노트 p.3 Example 6.3" });

/* ---------- 6.2–3 개념 ---------- */
ox("c62-01", "6.2-3", "노트 개념 OX", true, R`$n\times n$ 행렬 $A$가 대각화 가능 ⇔ $A$가 $n$개의 선형독립인 고유벡터를 갖는다.`, R`$X^{-1}AX=D$에서 $X$의 열은?`,
  R`$AX=XD$를 열별로 보면 $A\mathbf x_i=\lambda_i\mathbf x_i$. $X$가 가역이려면 고유벡터 $n$개가 독립이어야 한다.`, "6.2–3 노트 p.2 Theorem 6.1");
ox("c62-02", "6.2-3", "노트 개념 OX", true, R`서로 다른 고유값에 대응하는 고유벡터들은 선형독립이다.`, R`종속이라고 가정하고 모순을 찾는 증명.`,
  R`노트 Theorem 6.2. 그래서 서로 다른 고유값이 $n$개면 대각화 가능하다 (Theorem 6.3). 주의: 독립이지 직교는 아니다.`, "6.2–3 노트 p.2 Theorem 6.2");
ox("c62-03", "6.2-3", "노트 개념 OX", false, R`대각화 가능하려면 반드시 서로 다른 고유값이 $n$개 있어야 한다.`, R`단위행렬 $I$는?`,
  R`서로 다른 고유값 $n$개는 **충분조건**일 뿐이다. $I$는 고유값이 1 하나뿐이지만 이미 대각행렬이다. 기준은 고유공간 차원의 합이 $n$인지.`, "6.2–3 노트 p.2 Theorem 6.3");
ox("c62-04", "6.2-3", "노트 개념 OX", true, R`$A=X\Lambda X^{-1}$이면 $A^k=X\Lambda^kX^{-1}$이다.`, R`$A^2=X\Lambda X^{-1}X\Lambda X^{-1}$.`,
  R`가운데 $X^{-1}X=I$가 사라져 $A^k=X\Lambda^kX^{-1}$. 대각행렬의 거듭제곱은 대각성분만 거듭제곱하면 되므로 계산이 쉽다.`, "6.2–3 노트 p.1 Example 6.1");
ox("c62-05", "6.2-3", "노트 개념 OX", true, R`대각화 가능한 $A$, $B$가 같은 고유벡터 행렬을 공유할 필요충분조건은 $AB=BA$이다.`, R`$A=S\Lambda_1S^{-1}$, $B=S\Lambda_2S^{-1}$이면 $AB$와 $BA$는?`,
  R`같은 $S$면 $AB=S\Lambda_1\Lambda_2S^{-1}=S\Lambda_2\Lambda_1S^{-1}=BA$ (대각행렬끼리는 교환 가능). 역방향도 성립한다.`, "6.2–3 노트 p.5 Theorem 6.4");
ox("c62-06", "6.2-3", "노트 개념 OX", true, R`순열행렬의 실수 고유값은 1 또는 $-1$뿐이다.`, R`순열행렬을 곱해도 성분의 절댓값의 합은 그대로.`,
  R`$P\mathbf x=\lambda\mathbf x$에서 성분 절댓값의 합이 보존되므로 $|\lambda|=1$. 실수면 $\pm1$. (2025 기말 1-8의 근거)`, "6.2–3 노트 p.5 Theorem 6.5");
ox("c62-07", "6.2-3", "노트 개념 OX", true, R`마르코프 과정의 장기 상태 $\mathbf x(\infty)$는 전이행렬의 고유값 1에 대응하는 고유벡터 방향이다.`, R`나머지 고유값의 절댓값이 1보다 작으면 $\lambda^k\to0$.`,
  R`$\mathbf x(k)=T^k\mathbf x(0)=c_1\mathbf x_1+c_2\lambda_2^k\mathbf x_2+\cdots$. $|\lambda_i|<1$인 항이 사라져 고유값 1의 고유벡터만 남는다.`, "6.2–3 노트 p.7 Markov Process");
ox("c62-08", "6.2-3", "노트 개념 OX", true, R`미분방정식 $\dfrac{d\mathbf u}{dt}=A\mathbf u$의 해는 $\mathbf u(t)=e^{\lambda t}\mathbf x$ ($A\mathbf x=\lambda\mathbf x$)들의 선형결합이다.`, R`$\mathbf u=e^{\lambda t}\mathbf x$를 대입하면?`,
  R`$\frac{d}{dt}(e^{\lambda t}\mathbf x)=\lambda e^{\lambda t}\mathbf x=Ae^{\lambda t}\mathbf x$. 고유값 0인 성분은 상수로 남고 음수인 성분은 시간이 지나며 사라진다 (두 탱크 혼합 문제).`, "6.2–3 노트 p.8–9 Mixing Problem");

/* ---------- 6.2–3 풀이 ---------- */
Q({ id: "p62-01", ch: "6.2-3", kind: K, src: "노트 6.2–3 Application 1",
  q: R`최대 2살까지 사는 딱정벌레의 개체군 행렬이 $A=\begin{bmatrix}0&0&6\\1/2&0&0\\0&1/3&0\end{bmatrix}$일 때 안정 연령 분포는?`,
  o: [R`$(6,\ 3,\ 1)$`, R`$(1,\ 3,\ 6)$`, R`$(6,\ 1/2,\ 1/3)$`, R`$(1,\ 1,\ 1)$`], a: 0,
  h: R`안정 분포는 $\lambda=1$의 고유벡터. $A\mathbf x=\mathbf x$를 풀자.`,
  e: R`$A\mathbf x=\mathbf x$: $6x_3=x_1$, $\frac12x_1=x_2$, $\frac13x_2=x_3$. $x_3=1$이면 $x_1=6$, $x_2=3$ → $(6,3,1)$. 검산: $A(6,3,1)=(6,3,1)$ ✓.`,
  r: "6.2–3 노트 p.6 Stable Age Distribution" });
Q({ id: "p62-02", ch: "6.2-3", kind: K, src: "노트 6.2–3 Application 2",
  q: R`맑은 날(D)/비 오는 날(R)의 전이행렬이 $T=\begin{bmatrix}2/3&1/2\\1/3&1/2\end{bmatrix}$일 때, 장기적으로 맑은 날의 비율은?`,
  o: [R`$3/5$`, R`$2/3$`, R`$1/2$`, R`$2/5$`], a: 0,
  h: R`$T\mathbf x=\mathbf x$를 풀고 성분 합이 1이 되게 정규화.`,
  e: R`$(T-I)\mathbf x=\mathbf 0$: $-\frac13x_1+\frac12x_2=0$ → $\mathbf x\propto(3,2)$ → $(3/5,\ 2/5)$. 고유값은 $1$과 $1/6$이라 $(1/6)^k\to0$. $2/3$은 하루 뒤 확률이지 장기 비율이 아니다.`,
  r: "6.2–3 노트 p.7 Markov Process" });
Q({ id: "p62-03", ch: "6.2-3", kind: K, src: "노트 6.2–3 Mixing Problem",
  q: R`두 탱크 혼합 문제의 해가 $v(t)=75-75e^{-0.04t}$, $w(t)=75+75e^{-0.04t}$일 때 $t\to\infty$에서 각 탱크의 소금 양은?`,
  o: [R`둘 다 $75$`, R`$0,\ 150$`, R`$150,\ 0$`, R`둘 다 $150$`], a: 0,
  h: R`고유값 $-0.04$인 성분은 사라지고 고유값 0인 성분만 남는다.`,
  e: R`$e^{-0.04t}\to0$이라 둘 다 75로 수렴 (총 150g이 고르게 섞임). 고유값 $\lambda_1=0$의 고유벡터 $(1,1)$ 방향이 장기 상태다.`,
  r: "6.2–3 노트 p.8–9 Mixing Problem" });
Q({ id: "p62-04", ch: "6.2-3", kind: K, src: "연습 (노트 6.2–3 Example 6.2 유형)",
  q: R`$A=\begin{bmatrix}4&1\\2&3\end{bmatrix}=X\Lambda X^{-1}$일 때 $\mathrm{tr}(A^3)$은?`,
  o: [R`$133$`, R`$343$`, R`$125$`, R`$70$`], a: 0,
  h: R`$A^3$의 고유값은 $\lambda^3$. trace = 고유값의 합.`,
  e: R`$A$의 고유값 5, 2 → $A^3$의 고유값 125, 8 → $\mathrm{tr}(A^3)=133$. $343=7^3$은 $(\mathrm{tr}A)^3$으로 착각한 값.`,
  r: "6.2–3 노트 p.1 $A^k=X\Lambda^kX^{-1}$, 6.1 노트 Theorem 6.1" });
Q({ id: "p62-05", ch: "6.2-3", kind: K, cat: "개념", src: "연습 (노트 6.2–3 Example 6.3–6.4 유형)",
  q: R`다음 중 대각화 **불가능한** 행렬은?`,
  o: [R`$\begin{bmatrix}2&1\\0&2\end{bmatrix}$`, R`$\begin{bmatrix}2&0\\0&2\end{bmatrix}$`, R`$\begin{bmatrix}2&1\\0&3\end{bmatrix}$`, R`$\begin{bmatrix}0&1\\1&0\end{bmatrix}$`], a: 0,
  h: R`중복 고유값이 있으면 고유공간 차원을 확인.`,
  e: R`$\begin{bmatrix}2&1\\0&2\end{bmatrix}$: 고유값 2 (중복 2), $A-2I$ rank 1 → 고유벡터 1개뿐 → 불가능.
$2I$는 이미 대각, $\begin{bmatrix}2&1\\0&3\end{bmatrix}$은 서로 다른 고유값 2개, $\begin{bmatrix}0&1\\1&0\end{bmatrix}$은 대칭(고유값 $\pm1$) → 모두 가능.`,
  r: "6.2–3 노트 p.2 Theorem 6.1, 6.3, p.4 Example 6.3–6.4" });

/* ---------- 6.4 ---------- */
ox("c64-01", "6.4", "노트 개념 OX", true, R`복소벡터의 내적은 $\mathbf x^H\mathbf y$이고 $\|\mathbf x\|^2=\mathbf x^H\mathbf x=|x_1|^2+\dots+|x_n|^2$이다.`, R`$\mathbf x^T\mathbf x$를 쓰면 $(1,i)$의 길이 제곱은?`,
  R`켤레전치 $\mathbf x^H=\bar{\mathbf x}^T$를 써야 길이가 양수가 된다. $\mathbf x=(1,i)$이면 $\mathbf x^T\mathbf x=1-1=0$이지만 $\mathbf x^H\mathbf x=2$.`, "6.4 노트 p.3 Theorem 6.1");
ox("c64-02", "6.4", "노트 개념 OX", true, R`$A=A^H$ (Hermitian)이면 모든 고유값은 실수이다.`, R`$\mathbf x^HA\mathbf x$는 실수.`,
  R`$A\mathbf x=\lambda\mathbf x$에 $\mathbf x^H$를 곱하면 $\lambda=\mathbf x^HA\mathbf x/\mathbf x^H\mathbf x$. 분자는 Property 1에 의해 실수, 분모는 양수 → $\lambda$는 실수. 실대칭행렬도 특수한 Hermitian이다.`, "6.4 노트 p.4 Theorem 6.2–6.3");
ox("c64-03", "6.4", "노트 개념 OX", true, R`실대칭행렬(또는 Hermitian 행렬)의 서로 다른 고유값에 대응하는 고유벡터는 서로 직교한다.`, R`일반 행렬이면 '독립'까지만 보장된다.`,
  R`노트 Property 3. 그래서 대칭행렬은 정규직교 고유벡터로 $A=Q\Lambda Q^T$ 분해된다 (스펙트럼 정리).`, "6.4 노트 p.5 Theorem 6.4–6.5");
ox("c64-04", "6.4", "노트 개념 OX", true, R`유니터리 행렬 $U$ ($U^HU=I$)의 모든 고유값은 절댓값이 1이다.`, R`$\|U\mathbf x\|=\|\mathbf x\|$, $\|\lambda\mathbf x\|=|\lambda|\|\mathbf x\|$.`,
  R`길이를 보존하므로 $|\lambda|\|\mathbf x\|=\|\mathbf x\|$ → $|\lambda|=1$. 직교행렬(실수 유니터리)도 마찬가지 (회전행렬의 고유값 $e^{\pm i\theta}$).`, "6.4 노트 p.6 Theorem 6.7");
ox("c64-05", "6.4", "노트 개념 OX", true, R`모든 $n\times n$ 복소행렬은 유니터리 행렬 $U$로 상삼각행렬 $T=U^{-1}AU$와 닮게 만들 수 있다 (Schur).`, R`대각화는 안 돼도 삼각화는 항상 된다.`,
  R`Schur's lemma: $U^{-1}AU=T$ (상삼각), $T$의 대각에 $A$의 고유값이 온다. 대각화 불가능한 행렬도 삼각화는 가능하다.`, "6.4 노트 p.7 Theorem 6.9");
ox("c64-06", "6.4", "노트 개념 OX", true, R`$NN^H=N^HN$인 정규(normal) 행렬은 정확히 정규직교 고유벡터를 완전히 갖는 행렬이다.`, R`Schur 분해의 $T$가 대각이 되는 조건.`,
  R`노트 Theorem 6.11: 정규행렬일 때, 그리고 그때만 $T=U^{-1}NU$가 대각행렬 $\Lambda$. Hermitian, 유니터리, 반대칭 행렬이 모두 정규행렬이다.`, "6.4 노트 p.8 Theorem 6.11");
Q({ id: "p64-01", ch: "6.4", kind: K, src: "연습 (노트 6.4 Example 6.1–6.2 유형)",
  q: R`$\mathbf x=(1+i,\ 1-i)$의 길이 $\|\mathbf x\|$는?`,
  o: [R`$2$`, R`$0$`, R`$\sqrt2$`, R`$4$`], a: 0,
  h: R`$\|\mathbf x\|^2=|1+i|^2+|1-i|^2$.`,
  e: R`$|1+i|^2=(1+i)(1-i)=2$, $|1-i|^2=2$ → $\|\mathbf x\|^2=4$ → $2$. 켤레 없이 $\mathbf x^T\mathbf x=(1+i)^2+(1-i)^2=2i-2i=0$으로 계산하면 0이 나오는 함정.`,
  r: "6.4 노트 p.2–3 Lengths in the Complex Case" });
Q({ id: "p64-02", ch: "6.4", kind: K, src: "연습 (노트 6.4 유형)",
  q: R`$A=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$ (90° 회전)의 고유값은?`,
  o: [R`$\pm i$`, R`$\pm1$`, R`$0$ (중근)`, R`$1\pm i$`], a: 0,
  h: R`$\lambda^2+1=0$.`,
  e: R`$\det(A-\lambda I)=\lambda^2+1$ → $\lambda=\pm i$. 절댓값 1 (직교행렬), 실수 고유값 없음 (회전).`,
  r: "6.1 노트 p.3 Example 6.4, 6.4 노트 p.6 Theorem 6.7" });

/* ---------- 6.5 ---------- */
ox("c65-01", "6.5", "노트 개념 OX", true, R`거듭제곱법(power method)은 $\mathbf x=c_1\mathbf v_1+\dots$에서 $c_1\ne0$이고 절댓값이 가장 큰 고유값이 strictly dominant일 때, 그 고유값과 고유벡터 방향을 추정한다.`, R`$A^k\mathbf x/\lambda_1^k=c_1\mathbf v_1+c_2(\lambda_2/\lambda_1)^k\mathbf v_2+\cdots$.`,
  R`$|\lambda_1|>|\lambda_2|$이면 나머지 항이 $(\lambda_j/\lambda_1)^k\to0$으로 사라진다. 수렴 속도는 $|\lambda_2/\lambda_1|$이 작을수록 빠르다.`, "6.5 노트 p.1 The Power Method");
ox("c65-02", "6.5", "노트 개념 OX", true, R`역거듭제곱법(inverse power method)은 $A^{-1}$에 거듭제곱법을 적용해 절댓값이 가장 작은 고유값을 구한다.`, R`$A^{-1}$의 고유값은 $1/\lambda$.`,
  R`$|\lambda_n|$이 가장 작으면 $|1/\lambda_n|$이 가장 크다. 실제로는 $A^{-1}$을 구하지 않고 $A\mathbf y=\mathbf x$를 푼다.`, "6.5 노트 p.6 The Inverse Power Method");
ox("c65-03", "6.5", "노트 개념 OX", true, R`이동 역거듭제곱법(shifted inverse power)은 $(A-\alpha I)^{-1}$을 써서 $\alpha$에 가장 가까운 고유값을 구한다.`, R`$(A-\alpha I)^{-1}$의 고유값은 $1/(\lambda-\alpha)$.`,
  R`$\lambda$가 $\alpha$에 가까울수록 $1/(\lambda-\alpha)$가 커져 지배적이 된다. 그래서 초기 근사치가 있으면 어떤 고유값이든 구할 수 있다.`, "6.5 노트 p.8 shifted inverse power method");
ox("c65-04", "6.5", "노트 개념 OX", false, R`Rayleigh quotient iteration은 이동값(shift)을 처음 값으로 고정한 채 반복한다.`, R`'Rayleigh quotient'가 매 단계 무엇을 갱신하지?`,
  R`RQI는 매 반복마다 이동값을 현재 고유벡터 추정의 Rayleigh 몫 $\mathbf x^TA\mathbf x/\mathbf x^T\mathbf x$로 **다시 계산**한다. 그래서 수렴이 매우 빠르다.`, "6.5 노트 p.9 Rayleigh Quotient Iteration");
ox("c65-05", "6.5", "노트 Exercises", false, R`$A$가 strictly dominant 고유값을 가지면, $k$가 충분히 크면 $A^k\mathbf x$ 자체가 고유벡터에 가까워진다 (크기까지 포함해서).`, R`$A=\mathrm{diag}(8,2)$이면 $A^k\mathbf x$의 크기는?`,
  R`노트 Exercises 1이 다루는 '흔한 오해'. $A^k\mathbf x$는 0으로 가거나 발산할 수 있다. 수렴하는 것은 **방향**(스케일링한 벡터)이다.`, "6.5 노트 p.10 Problem 1");
Q({ id: "p65-01", ch: "6.5", kind: K, src: "연습 (노트 6.5 Rayleigh quotient)",
  q: R`$A=\begin{bmatrix}5&2\\2&2\end{bmatrix}$, $\mathbf x=(1,1)$의 Rayleigh 몫 $\dfrac{\mathbf x^TA\mathbf x}{\mathbf x^T\mathbf x}$는? (실제 고유값은 6, 1)`,
  o: [R`$5.5$`, R`$11$`, R`$6$`, R`$4.5$`], a: 0,
  h: R`$A\mathbf x=(7,4)$.`,
  e: R`$\mathbf x^TA\mathbf x=7+4=11$, $\mathbf x^T\mathbf x=2$ → $5.5$. 큰 고유값 6에 가까운 추정. 분모로 나누지 않으면 11.`,
  r: "6.5 노트 p.9 Rayleigh Quotient" });
Q({ id: "p65-02", ch: "6.5", kind: K, src: "노트 6.5 Example 6.3 (연습)",
  q: R`이동 역거듭제곱법에서 $\alpha=1.9$, $\mathbf y_k=(A-1.9I)^{-1}\mathbf x_k$의 최대 성분 $\mu_k$가 10으로 수렴했다. 추정 고유값은?`,
  o: [R`$2.0$`, R`$11.9$`, R`$0.1$`, R`$1.8$`], a: 0,
  h: R`$\mu=1/(\lambda-\alpha)$ → $\lambda=\alpha+1/\mu$.`,
  e: R`$\nu_k=\alpha+1/\mu_k=1.9+0.1=2.0$. 노트 예제에서도 가장 작은 고유값은 정확히 2였다. $1.9+10$으로 더하면 틀린다.`,
  r: "6.5 노트 p.8 shifted inverse power method" });
Q({ id: "p65-03", ch: "6.5", kind: K, src: "연습 (노트 6.5 power method)",
  q: R`고유값이 $4,\ 2,\ 1$인 대각화 가능 행렬에 거듭제곱법을 쓰면, 한 번 반복할 때마다 오차는 대략 몇 배로 줄어드는가?`,
  o: [R`$1/2$`, R`$1/4$`, R`$1/8$`, R`$2$`], a: 0,
  h: R`수렴 비율 $|\lambda_2/\lambda_1|$.`,
  e: R`$A^k\mathbf x/\lambda_1^k$의 오차는 $(\lambda_2/\lambda_1)^k=(2/4)^k$로 줄어든다 → 반복마다 약 1/2. 두 번째 고유값이 첫 번째에 가까울수록 느리다.`,
  r: "6.5 노트 p.1 The Power Method" });
})();
