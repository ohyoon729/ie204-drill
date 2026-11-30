/* 2023학년도 기말고사 (2023. 12. 18.) — 정답지 기준. 9번(등위곡선 그림)은 그림이 필요해 제외 */
(function () {
const S = "2023 기말", K = "기말";
Q({ id: "f23-01", ch: "5.2-4", kind: K, src: S + " 1번",
  q: R`$A=\begin{bmatrix}2&1\\-3&-4\\3&2\end{bmatrix}$, $\mathbf b=\begin{bmatrix}5\\4\\4\end{bmatrix}$, $\mathbf u=\begin{bmatrix}4\\-5\end{bmatrix}$, $\mathbf v=\begin{bmatrix}6\\-5\end{bmatrix}$이다. $\|A\mathbf u-\mathbf b\|=\|A\mathbf v-\mathbf b\|=\sqrt{24}$일 때, $A\mathbf x=\mathbf b$의 최소제곱해가 될 수 있는 것은?`,
  o: [R`둘 다 될 수 없다`, R`$\mathbf u$만 가능`, R`$\mathbf v$만 가능`, R`둘 다 가능`], a: 0, 
  h: R`$A$의 두 열은 독립인가? 그렇다면 $\mathrm{Col}A$에서 $\mathbf b$에 가장 가까운 점은 몇 개?`,
  e: R`$A\mathbf u=(3,8,2)$, $A\mathbf v=(7,2,8)$로 서로 다른 점인데 $\mathbf b$까지 거리가 같다.
$\mathrm{Col}A$에서 $\mathbf b$에 가장 가까운 점(정사영 $\hat{\mathbf b}$)은 **유일**하므로, 거리가 같은 두 점 중 하나가 최소일 수 없다 (하나가 최소라면 다른 하나는 더 멀어야 함). 따라서 둘 다 최소제곱해가 아니다.`,
  r: "5.1 노트 p.5 Theorem 5.6, 5.2–4 노트 p.1 Def 5.1" });
Q({ id: "f23-02", ch: "5.1", kind: K, src: S + " 2번",
  q: R`$\mathbf p_i$는 $\mathbf b$를 $\mathbf a_i$를 지나는 직선에 사영한 벡터이다. $\mathbf p_1+\mathbf p_2+\mathbf p_3$은?
$$\mathbf b=\begin{bmatrix}1\\2\\3\end{bmatrix},\ \mathbf a_1=\begin{bmatrix}-1\\2\\2\end{bmatrix},\ \mathbf a_2=\begin{bmatrix}2\\2\\-1\end{bmatrix},\ \mathbf a_3=\begin{bmatrix}2\\-1\\2\end{bmatrix}$$`,
  o: [R`$(1,2,3)$`, R`$(0,0,0)$`, R`$(3,3,3)$`, R`$(1/9)(1,2,3)$`], a: 0,
  h: R`$\mathbf a_i$끼리 내적해 보자. 셋이 서로 직교하면 $\mathbb R^3$의 직교기저다.`,
  e: R`$\mathbf a_1\cdot\mathbf a_2=\mathbf a_1\cdot\mathbf a_3=\mathbf a_2\cdot\mathbf a_3=0$ → $\{\mathbf a_1,\mathbf a_2,\mathbf a_3\}$는 $\mathbb R^3$의 직교기저.
직교기저 방향 사영의 합은 $\mathbf b$ 자신이다 (Theorem 5.3: $\mathbf b=\sum\frac{\mathbf b\cdot\mathbf a_i}{\mathbf a_i\cdot\mathbf a_i}\mathbf a_i$). 계산 없이 $(1,2,3)$.`,
  r: "5.1 노트 p.2 Theorem 5.3" });
Q({ id: "f23-03", ch: "6.1", kind: K, src: S + " 3번",
  q: R`rank가 1인 행렬 $A=\mathbf u\mathbf v^T$, $\mathbf u=(2,3,1)$, $\mathbf v=(-1,5,-3)$의 고유값을 큰 것부터 쓰면?`,
  o: [R`$10,\ 0,\ 0$`, R`$2,\ 15,\ -3$`, R`$10,\ 10,\ 0$`, R`$35,\ 0,\ 0$`], a: 0,
  h: R`$A\mathbf u=\mathbf u(\mathbf v^T\mathbf u)$. 그리고 $\mathbf v$에 수직인 벡터 $\mathbf x$에 대해 $A\mathbf x=?$`,
  e: R`$A\mathbf u=\mathbf u(\mathbf v^T\mathbf u)=10\mathbf u$ ($\mathbf v^T\mathbf u=-2+15-3=10$) → 고유값 10.
$\mathbf v$에 수직이고 서로 독립인 $\mathbf x,\mathbf y$에 대해 $A\mathbf x=\mathbf u(\mathbf v^T\mathbf x)=\mathbf 0$ → 고유값 0이 2개 (rank 1이라 $\dim\mathrm{Nul}A=2$).
검산: 고유값 합 $10=\mathrm{tr}A=-2+15-3$ ✓.`,
  r: "6.1 노트 p.1 고유값 정의, p.5 Theorem 6.1" });
Q({ id: "f23-04", ch: "5.5-6", kind: K, src: S + " 4번",
  q: R`$A=\begin{bmatrix}2&3\\2&4\\1&1\end{bmatrix}=QR$, $Q=\begin{bmatrix}2/3&-1/3\\2/3&2/3\\1/3&-2/3\end{bmatrix}$, $\mathbf b=\begin{bmatrix}7\\3\\1\end{bmatrix}$일 때 최소제곱해 $\hat{\mathbf x}$는?`,
  o: [R`$(4,\ -1)$`, R`$(7,\ -1)$`, R`$(2,\ 1)$`, R`$(-1,\ 4)$`], a: 0,
  h: R`$R=Q^TA$를 먼저 구하고 $R\hat{\mathbf x}=Q^T\mathbf b$를 아래 행부터 푼다.`,
  e: R`$R=Q^TA=\begin{bmatrix}3&5\\0&1\end{bmatrix}$, $Q^T\mathbf b=\frac13(14+6+1,\ -7+6-2)=(7,-1)$.
후진대입: $x_2=-1$, $3x_1+5(-1)=7$ → $x_1=4$. $(7,-1)$은 $Q^T\mathbf b$에서 멈춘 값.`,
  r: "5.5–6 노트 p.8 Theorem 5.6" });
Q({ id: "f23-05", ch: "6.2-3", kind: K, src: S + " 5번",
  q: R`$G_{k+2}=\frac12G_{k+1}+\frac12G_k$ (앞 두 수의 평균), $G_0=0$, $G_1=1$일 때 수열 $G_k$의 극한은?`,
  o: [R`$2/3$`, R`$1/2$`, R`$1/3$`, R`발산한다`], a: 0,
  h: R`$A=\begin{bmatrix}.5&.5\\1&0\end{bmatrix}$의 고유값은 $1$과 $-1/2$. $A^k$는 $k\to\infty$에서 어디로 가지?`,
  e: R`고유값 $\lambda_1=1$ ($\mathbf x_1=(1,1)$), $\lambda_2=-1/2$ ($\mathbf x_2=(1,-2)$).
$(G_1,G_0)=(1,0)=\frac23\mathbf x_1+\frac13\mathbf x_2$. $A^k$를 곱하면 $(-1/2)^k\to0$이라 $\frac23\mathbf x_1=(2/3,2/3)$으로 수렴.
직관: 평균을 반복하면 진동하며 가운데로 모이는데, 정확히 1/2가 아니라 2/3이다.`,
  r: "6.2–3 노트 대각화 응용 ($A^k=X\Lambda^kX^{-1}$)" });
Q({ id: "f23-06", ch: "7.1-2", kind: K, src: S + " 6번",
  q: R`$Q(\mathbf x)=3x_1^2+3x_2^2+5x_3^2+6x_1x_2+2x_1x_3+2x_2x_3$은 $\mathbf x^T\mathbf x=1$에서 최댓값 7을 $\mathbf x=\mathbf v_1$일 때 갖는다. 제약 $\mathbf x^T\mathbf x=1,\ \mathbf x^T\mathbf v_1=0$에서의 최댓값은?`,
  o: [R`$4$`, R`$0$`, R`$5$`, R`$11$`], a: 0,
  h: R`답은 두 번째로 큰 고유값. 계수행렬의 1행과 2행을 비교하면 $\det A$를 바로 알 수 있다.`,
  e: R`$A=\begin{bmatrix}3&3&1\\3&3&1\\1&1&5\end{bmatrix}$. 1행 = 2행이라 $\det A=0$ → 고유값 중 0이 있다.
$7+\lambda_2+0=\mathrm{tr}A=11$ → $\lambda_2=4$. $\mathbf v_1$에 수직인 단위벡터 중 최댓값은 두 번째로 큰 고유값 4.`,
  r: "7.1–2 노트 p.12 Theorem 7.3" });
Q({ id: "f23-07", ch: "7.3", kind: K, src: S + " 7번",
  q: R`$A=\begin{bmatrix}3&2&2\\2&3&-2\end{bmatrix}$의 특이값의 합은?`,
  o: [R`$8$`, R`$34$`, R`$\sqrt{34}$`, R`$25$`], a: 0,
  h: R`$AA^T$ ($2\times2$)가 계산이 쉽다. $\sigma_1^2+\sigma_2^2=\mathrm{tr}$, $\sigma_1^2\sigma_2^2=\det$.`,
  e: R`$AA^T=\begin{bmatrix}17&8\\8&17\end{bmatrix}$ → $\sigma_1^2+\sigma_2^2=34$, $\sigma_1^2\sigma_2^2=17^2-8^2=225$ → $\sigma_1\sigma_2=15$.
$(\sigma_1+\sigma_2)^2=34+30=64$ → 합 8 (실제로 $\sigma_1=5,\ \sigma_2=3$). 34는 제곱의 합.`,
  r: "7.3 노트 p.3 특이값 = $A^TA$ (또는 $AA^T$) 고유값의 제곱근" });
Q({ id: "f23-08", ch: "9.1-4", kind: K, src: S + " 8번",
  q: R`$0\le t\le10$에서 곡선 $x=e^t\cos t,\ y=e^t\sin t$의 최대 곡률은?`,
  o: [R`$\dfrac{\sqrt2}{2}$`, R`$\sqrt2$`, R`$1$`, R`$\dfrac{1}{\sqrt2\,e^{10}}$`], a: 0,
  h: R`$\kappa=\|\mathbf r'\times\mathbf r''\|/\|\mathbf r'\|^3$을 $t$의 함수로 구하면 감소함수다.`,
  e: R`$\mathbf r'=e^t(\cos t-\sin t,\ \cos t+\sin t,0)$, $\|\mathbf r'\|=\sqrt2e^t$. $\mathbf r''=2e^t(-\sin t,\cos t,0)$.
$\mathbf r'\times\mathbf r''=2e^{2t}\mathbf k$ → $\kappa=\frac{2e^{2t}}{2\sqrt2e^{3t}}=\frac{1}{\sqrt2e^t}$. 감소하므로 $t=0$에서 최대 $1/\sqrt2=\sqrt2/2$. $\frac{1}{\sqrt2e^{10}}$는 최솟값.`,
  r: "9.1–4 노트 p.7 Definition 9.1, p.8 Theorem 9.3" });
Q({ id: "f23-09", ch: "9.5", kind: K, src: S + " 10번",
  q: R`곡면 $\sqrt x+\sqrt y+\sqrt z=5$의 접평면의 $x,y,z$ 절편의 합은?`,
  o: [R`$25$`, R`$5$`, R`$15$`, R`접점에 따라 다르다`], a: 0,
  h: R`접점 $(x_0,y_0,z_0)$에서 접평면을 쓰고 $\sqrt{x_0}+\sqrt{y_0}+\sqrt{z_0}=5$를 대입하자.`,
  e: R`$\nabla F=\left(\frac1{2\sqrt{x_0}},\frac1{2\sqrt{y_0}},\frac1{2\sqrt{z_0}}\right)$ → 접평면 $\frac{x}{\sqrt{x_0}}+\frac{y}{\sqrt{y_0}}+\frac{z}{\sqrt{z_0}}=\sqrt{x_0}+\sqrt{y_0}+\sqrt{z_0}=5$.
절편: $5\sqrt{x_0},\ 5\sqrt{y_0},\ 5\sqrt{z_0}$ → 합 $5\cdot5=25$로 접점과 무관한 상수다.`,
  r: "9.5 노트 등위곡면의 접평면" });

OX({ id: "f23-11", ch: "5.2-4", kind: K, src: S + " 11번",
  q: R`$P_i$가 $\mathbf a_i$를 지나는 직선 위로의 사영행렬이고 $\mathbf a_1=(1,0)$, $\mathbf a_2=(1,-1)$일 때 $(P_1+P_2)^2=P_1+P_2$가 성립한다.`, a: false,
  h: R`$\mathbf a_1\cdot\mathbf a_2\ne0$이면 $P_1P_2\ne0$.`,
  e: R`$P_1=\begin{bmatrix}1&0\\0&0\end{bmatrix}$, $P_2=\frac12\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$. 두 직선이 수직이 아니라 $P_1P_2\ne0$이고 $P_1+P_2$는 사영행렬이 아니다. (2024 기말 14번은 수직인 경우라 참.)`,
  r: "5.2–4 노트 p.4 Theorem 5.4" });
OX({ id: "f23-12", ch: "5.1", kind: K, src: S + " 12번",
  q: R`$A\mathbf x=\mathbf b$의 해가 무수히 많은 경우에도 $A$의 row space에 속하는 해는 유일하다.`, a: true,
  h: R`해 $\mathbf x$를 $\mathbf p\in\mathrm{Row}A$와 $\mathbf u\in\mathrm{Nul}A$로 직교분해해 보자.`,
  e: R`$\mathbf x=\mathbf p+\mathbf u$ ($\mathbf p\in\mathrm{Row}A$, $\mathbf u\in(\mathrm{Row}A)^\perp=\mathrm{Nul}A$)이면 $A\mathbf p=A\mathbf x=\mathbf b$라 $\mathbf p$도 해. 두 해 $\mathbf p,\mathbf p_1$이 모두 $\mathrm{Row}A$에 있으면 $\mathbf p-\mathbf p_1\in\mathrm{Row}A\cap\mathrm{Nul}A=\{\mathbf 0\}$ → 유일.`,
  r: "5.1 노트 p.1 Nul(A) = Row(A)⊥, p.3 Theorem 5.4" });
OX({ id: "f23-13", ch: "5.2-4", kind: K, src: S + " 13번",
  q: R`연립방정식 $x+y=2,\ x+y=4$의 최소제곱해들은 두 직선 $x+y=2$, $x+y=4$와 떨어진 거리가 항상 같다.`, a: true,
  h: R`정규방정식을 세워 보자. 해집합은 어떤 직선?`,
  e: R`정규방정식 $\begin{bmatrix}2&2\\2&2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}6\\6\end{bmatrix}$ → $x+y=3$. 두 직선의 정확히 가운데 직선이라 거리가 같다. 열이 종속이라 최소제곱해는 무수히 많다.`,
  r: "5.2–4 노트 p.3 Example 2 (최소제곱해가 무수히 많은 경우)" });
OX({ id: "f23-14", ch: "5.5-6", kind: K, src: S + " 14번",
  q: R`$m\times n$ 행렬 $A$의 QR 분해가 $A=QR$이면 $\mathrm{Col}A=\mathrm{Col}Q$이다.`, a: true,
  h: R`$A=Q(R)$, $Q=A(R^{-1})$.`,
  e: R`$\mathbf y=A\mathbf x=Q(R\mathbf x)$ → $\mathbf y\in\mathrm{Col}Q$. $R$이 가역이라 $Q=AR^{-1}$ → $\mathbf y=Q\mathbf x=A(R^{-1}\mathbf x)\in\mathrm{Col}A$. 양방향 포함.`,
  r: "5.5–6 노트 p.5 Theorem 5.5" });
OX({ id: "f23-15", ch: "6.1", kind: K, src: S + " 15번",
  q: R`$n\times n$ 행렬 $A$에 행 교체(row replacement) 연산을 적용해도 고유값은 바뀌지 않는다.`, a: false,
  h: R`행 연산은 행렬식은 보존해도 $\det(A-\lambda I)$는 보존하지 않는다.`,
  e: R`반례: $A=\begin{bmatrix}2&1\\-1&0\end{bmatrix}$의 고유값은 1(중근). 행 교체로 $\begin{bmatrix}2&1\\0&0.5\end{bmatrix}$가 되면 고유값은 2, 0.5. 고유값을 구할 때 행축약을 먼저 하면 안 된다.`,
  r: "6.1 노트 p.2 특성방정식" });
OX({ id: "f23-16", ch: "6.2-3", kind: K, src: S + " 16번",
  q: R`$4\times4$ 행렬 $A$가 서로 다른 고유값 3개를 갖고 그중 차원이 2인 고유공간이 있으면 $A$는 대각화가 불가능하다.`, a: false,
  h: R`나머지 두 고유공간의 차원은 각각 최소 몇이지?`,
  e: R`나머지 두 고유공간은 각각 1차원 이상 → $2+1+1=4$개의 독립인 고유벡터 → 대각화 **가능**.`,
  r: "6.2–3 노트 대각화 정리" });
OX({ id: "f23-17", ch: "6.5", kind: K, src: S + " 17번",
  q: R`$A=\begin{bmatrix}0.4&0.3\\-0.5&1.2\end{bmatrix}$, $\mathbf x_0=(1,1)$, $\mathbf x_{k+1}=A\mathbf x_k$이면 수열 $\mathbf x_k$는 수렴하지 않는다.`, a: false,
  h: R`고유값의 절댓값이 모두 1보다 작은지 확인.`,
  e: R`$\det(A-\lambda I)=\lambda^2-1.6\lambda+0.63=(\lambda-0.9)(\lambda-0.7)$ → 고유값 0.9, 0.7. 둘 다 절댓값 1 미만이라 $A^k\to O$, $\mathbf x_k\to\mathbf 0$으로 수렴한다.`,
  r: "6.2–3 노트 p.7 Markov Process, 6.5 노트 p.1 The Power Method" });
OX({ id: "f23-18", ch: "6.4", kind: K, src: S + " 18번",
  q: R`$n\times n$ 실수 행렬 $A,B$에 대해 $A+iB$가 Hermitian이면 $\begin{bmatrix}A&-B\\B&A\end{bmatrix}$는 대칭행렬이다.`, a: true,
  h: R`$(A+iB)^H=A^T-iB^T$. 실수부와 허수부를 비교.`,
  e: R`$A+iB=A^T-iB^T$ → $A=A^T$, $B=-B^T$. 블록행렬의 전치는 $\begin{bmatrix}A^T&B^T\\-B^T&A^T\end{bmatrix}=\begin{bmatrix}A&-B\\B&A\end{bmatrix}$ → 대칭.`,
  r: "6.4 노트 p.4 Hermitian 행렬" });
OX({ id: "f23-19", ch: "8.1-2", kind: K, src: S + " 19번",
  q: R`$\|\mathbf a\times\mathbf b\|^2=\|\mathbf a\|^2\|\mathbf b\|^2+(\mathbf a\cdot\mathbf b)^2$이 성립한다.`, a: false,
  h: R`$\|\mathbf a\times\mathbf b\|=\|\mathbf a\|\|\mathbf b\|\sin\theta$, $\mathbf a\cdot\mathbf b=\|\mathbf a\|\|\mathbf b\|\cos\theta$.`,
  e: R`좌변 $=\|\mathbf a\|^2\|\mathbf b\|^2\sin^2\theta$. 올바른 식(라그랑주 항등식)은 $\|\mathbf a\times\mathbf b\|^2=\|\mathbf a\|^2\|\mathbf b\|^2-(\mathbf a\cdot\mathbf b)^2$ (빼기).`,
  r: "8.1–2 노트 p.4 Theorem 8.2" });
OX({ id: "f23-20", ch: "7.3", kind: K, src: S + " 20번",
  q: R`$m\times m$ 직교행렬 $P$와 $m\times n$ 행렬 $A$에 대해 $PA$와 $A$의 특이값은 같다.`, a: true,
  h: R`$A=U\Sigma V^T$이면 $PA=(PU)\Sigma V^T$. $PU$는 직교행렬인가?`,
  e: R`직교행렬의 곱 $PU$도 직교행렬이므로 $PA=(PU)\Sigma V^T$가 그대로 SVD가 된다. $\Sigma$가 같으니 특이값도 같다.`,
  r: "7.3 노트 p.5 Theorem 7.2 (SVD)" });
})();
