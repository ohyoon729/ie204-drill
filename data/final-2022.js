/* 2022학년도 기말고사 (2022. 12. 15.) — 정답지 기준 */
(function () {
const S = "2022 기말", K = "기말";
Q({ id: "f22-01", ch: "4.5", kind: K, src: S + " 1번",
  q: R`$\mathcal A=\{\mathbf a_1,\mathbf a_2,\mathbf a_3\}$, $\mathcal B=\{\mathbf b_1,\mathbf b_2,\mathbf b_3\}$는 $V$의 기저이고 $\mathbf a_1=4\mathbf b_1-\mathbf b_2$, $\mathbf a_2=-\mathbf b_1+\mathbf b_2+\mathbf b_3$, $\mathbf a_3=\mathbf b_2-3\mathbf b_3$이다. $\mathbf x=3\mathbf a_1+4\mathbf a_2+\mathbf a_3$일 때 $[\mathbf x]_{\mathcal B}$는?`,
  o: [R`$(8,\ 2,\ 1)$`, R`$(3,\ 4,\ 1)$`, R`$(12,\ -4,\ -3)$`, R`$(8,\ 1,\ 2)$`], a: 0,
  h: R`$P(\mathcal A;\mathcal B)=[[\mathbf a_1]_{\mathcal B}\ [\mathbf a_2]_{\mathcal B}\ [\mathbf a_3]_{\mathcal B}]$의 열은 주어진 식의 계수다.`,
  e: R`$P(\mathcal A;\mathcal B)=\begin{bmatrix}4&-1&0\\-1&1&1\\0&1&-3\end{bmatrix}$, $[\mathbf x]_{\mathcal A}=(3,4,1)$.
$[\mathbf x]_{\mathcal B}=(12-4+0,\ -3+4+1,\ 0+4-3)=(8,2,1)$.
$(3,4,1)$은 $[\mathbf x]_{\mathcal A}$ 그대로, $(12,-4,-3)$은 계수를 행으로 쌓아(전치) 곱한 실수.`,
  r: "4.5 노트 p.1 Example 1, p.2 Theorem 4.1" });
Q({ id: "f22-02", ch: "5.1", kind: K, src: S + " 2번",
  q: R`$\mathbf y=(3,1,5,1)$과 $W=\mathrm{Span}\{\mathbf v_1,\mathbf v_2\}$, $\mathbf v_1=(3,1,-1,1)$, $\mathbf v_2=(1,-1,1,-1)$ 사이의 거리는?`,
  o: [R`$2\sqrt6$`, R`$\sqrt{12}$`, R`$6$`, R`$\sqrt{24}/2$`], a: 0,
  h: R`$\mathbf v_1\cdot\mathbf v_2=0$이면 사영 공식을 바로 쓸 수 있다.`,
  e: R`$\mathbf v_1\cdot\mathbf v_2=3-1-1-1=0$. $\hat{\mathbf y}=\frac{6}{12}\mathbf v_1+\frac{6}{4}\mathbf v_2=(3,-1,1,-1)$.
$\mathbf y-\hat{\mathbf y}=(0,2,4,2)$ → 거리 $\sqrt{4+16+4}=\sqrt{24}=2\sqrt6$. ($\sqrt{12}=\|\hat{\mathbf y}\|$)`,
  r: "5.1 노트 p.6 Example 5" });
Q({ id: "f22-03", ch: "5.2-4", kind: K, src: S + " 3번",
  q: R`$A=\begin{bmatrix}1&1&0\\1&0&-1\\0&1&1\\-1&1&-1\end{bmatrix}$, $\mathbf b=\begin{bmatrix}2\\5\\6\\6\end{bmatrix}$일 때 최소제곱해 $\hat{\mathbf x}$는?`,
  o: [R`$(1/3,\ 14/3,\ -5/3)$`, R`$(1,\ 14,\ -5)$`, R`$(1/3,\ 14/3,\ 5/3)$`, R`$(3,\ 3/14,\ -3/5)$`], a: 0,
  h: R`$A^TA$를 계산하면 $3I$가 된다.`,
  e: R`$A^TA=3I$ (열들이 서로 직교하고 길이의 제곱이 3), $A^T\mathbf b=(1,14,-5)$.
$\hat{\mathbf x}=\frac13(1,14,-5)$. $(1,14,-5)$는 $A^T\mathbf b$에서 멈춘 값.`,
  r: "5.2–4 노트 p.1 정규방정식" });
Q({ id: "f22-04", ch: "5.5-6", kind: K, src: S + " 4번",
  q: R`$A=\begin{bmatrix}1&-1\\1&4\\1&-1\\1&4\end{bmatrix}=\begin{bmatrix}1/2&-1/2\\1/2&1/2\\1/2&-1/2\\1/2&1/2\end{bmatrix}\begin{bmatrix}2&3\\0&5\end{bmatrix}$, $\mathbf b=(-1,6,5,8)$일 때 최소제곱해는?`,
  o: [R`$(3,\ 1)$`, R`$(9,\ 5)$`, R`$(1,\ 3)$`, R`$(4.5,\ 1)$`], a: 0,
  h: R`$R\hat{\mathbf x}=Q^T\mathbf b$를 후진대입.`,
  e: R`$Q^T\mathbf b=\frac12(-1+6+5+8,\ 1+6-5+8)=(9,5)$.
$5x_2=5$ → $x_2=1$, $2x_1+3=9$ → $x_1=3$. $(9,5)$는 $Q^T\mathbf b$, $(4.5,1)$은 $3x_2$ 항을 빼먹은 값.`,
  r: "5.5–6 노트 p.8 Theorem 5.6" });
Q({ id: "f22-05", ch: "6.2-3", kind: K, src: S + " 5번",
  q: R`$A=\begin{bmatrix}5&-2&6&-1\\0&3&h&0\\0&0&5&4\\0&0&0&1\end{bmatrix}$의 고유값 중 기하적 중복도가 2인 것이 존재하도록 하는 $h$는?`,
  o: [R`$h=6$`, R`$h=0$`, R`$h=-6$`, R`어떤 $h$로도 불가능`], a: 0,
  h: R`고유값 5, 3, 1의 대수적 중복도는 2, 1, 1. 기하적 중복도 ≤ 대수적 중복도이므로 후보는 5뿐. $(A-5I)\mathbf x=\mathbf 0$에 자유변수 2개가 필요.`,
  e: R`$A-5I=\begin{bmatrix}0&-2&6&-1\\0&-2&h&0\\0&0&0&4\\0&0&0&-4\end{bmatrix}\sim\begin{bmatrix}0&-2&6&-1\\0&0&h-6&1\\0&0&0&4\\0&0&0&0\end{bmatrix}$.
$h=6$이면 피벗이 2개($x_2$, $x_4$)가 되어 자유변수 2개 → 고유공간 2차원. $h\ne6$이면 피벗 3개 → 1차원.`,
  r: "6.1 노트 p.2 고유공간, p.6 Multiple Eigenvalues, p.8 Theorem 6.3" });
Q({ id: "f22-06", ch: "7.1-2", kind: K, src: S + " 6번",
  q: R`$A=\begin{bmatrix}5&2&0\\2&6&-2\\0&-2&7\end{bmatrix}$의 최대 고유값은 9이고 $\mathbf v$는 그 고유벡터이다. $\mathbf x^T\mathbf x=1$, $\mathbf x^T\mathbf v=0$에서 $\mathbf x^TA\mathbf x$의 최댓값은?`,
  o: [R`$6$`, R`$3$`, R`$9$`, R`$7$`], a: 0,
  h: R`나머지 두 고유값을 trace와 det으로 구하자.`,
  e: R`$9+\lambda_2+\lambda_3=\mathrm{tr}A=18$, $9\lambda_2\lambda_3=\det A=162$ → $\lambda_2+\lambda_3=9$, $\lambda_2\lambda_3=18$ → $\lambda=6,3$.
$\mathbf v$에 수직인 단위벡터 중 최댓값은 두 번째로 큰 고유값 6. ($7$은 대각성분 중 최대일 뿐.)`,
  r: "7.1–2 노트 p.12 Theorem 7.3" });
Q({ id: "f22-07", ch: "7.3", kind: K, src: S + " 7번",
  q: R`$A=\begin{bmatrix}1&2\\3&6\end{bmatrix}$의 특이값은?`,
  o: [R`$\sqrt{50},\ 0$`, R`$50,\ 0$`, R`$7,\ 0$`, R`$\sqrt{10},\ \sqrt{40}$`], a: 0,
  h: R`$\mathrm{rank}A=1$이라 $A^TA$의 고유값 하나는 0. 나머지는 trace.`,
  e: R`$A^TA=\begin{bmatrix}10&20\\20&40\end{bmatrix}$, rank 1 → 고유값 $0$과 $\mathrm{tr}=50$ → $\sigma_1=\sqrt{50}=5\sqrt2$, $\sigma_2=0$.
$\mathbf v_1=\frac1{\sqrt5}(1,2)$ (행공간), $\mathbf u_1=\frac1{\sqrt{10}}(1,3)$ (열공간). $7$은 $A$의 고유값(trace)으로 착각한 값.`,
  r: "7.3 노트 p.5 Theorem 7.2, p.6 Example 7.3" });
Q({ id: "f22-08", ch: "9.1-4", kind: K, src: S + " 8번",
  q: R`곡선 $\mathbf r(t)=(e^t\cos t,\ e^t\sin t,\ e^t)$의 단위 접선벡터 $\mathbf T(t)$와 $z$축 사이의 각을 $\theta(t)$라 할 때 $\sin\theta(t)$의 최댓값은?`,
  o: [R`$\sqrt{2/3}$`, R`$1/\sqrt3$`, R`$1$`, R`$\sqrt2/2$`], a: 0,
  h: R`$\mathbf T$와 $\mathbf k$가 모두 단위벡터면 $\sin\theta=\|\mathbf T\times\mathbf k\|$.`,
  e: R`$\mathbf r'=e^t(\cos t-\sin t,\ \cos t+\sin t,\ 1)$, $\|\mathbf r'\|=\sqrt3e^t$, $\mathbf T=\frac1{\sqrt3}(\cos t-\sin t,\cos t+\sin t,1)$.
$\mathbf T\times\mathbf k=\frac1{\sqrt3}(\cos t+\sin t,\ -\cos t+\sin t,\ 0)$, 크기 $\sqrt{2/3}$로 $t$와 무관한 상수 → 최댓값도 $\sqrt{2/3}$. ($1/\sqrt3=\cos\theta$)`,
  r: "9.1–4 노트 p.3 단위접선벡터, 8.1–2 노트 p.4 Theorem 8.2" });
Q({ id: "f22-09", ch: "9.5", kind: K, src: S + " 9번",
  q: R`$f(x,y,z)=x^2y+y^2z$의 점 $P(1,2,3)$에서 $\mathbf v=2\mathbf i-\mathbf j+2\mathbf k$ 방향의 방향도함수는?`,
  o: [R`$1$`, R`$3$`, R`$\sqrt{201}$`, R`$-1$`], a: 0,
  h: R`$\nabla f=(2xy,\ x^2+2yz,\ y^2)$. $\|\mathbf v\|=3$.`,
  e: R`$\nabla f(1,2,3)=(4,13,4)$, $\mathbf u=\frac13(2,-1,2)$ → $D_{\mathbf u}f=\frac13(8-13+8)=1$. 정규화를 안 하면 3.`,
  r: "9.5 노트 방향도함수" });

OX({ id: "f22-10", ch: "4.5", kind: K, src: S + " 10번",
  q: R`$\mathbb R^2$의 기저 $\mathcal B,\mathcal C$에 대해 $[\mathbf b_1\ \mathbf b_2\,|\,\mathbf c_1\ \mathbf c_2]$가 행축약으로 $[I\,|\,P]$가 되면 $P$는 모든 $\mathbf x$에 대해 $[\mathbf x]_{\mathcal C}=P[\mathbf x]_{\mathcal B}$를 만족한다.`, a: false,
  h: R`왼쪽에 $\mathcal B$를 두면 $\mathcal C$의 벡터를 $\mathcal B$로 표현하는 것.`,
  e: R`$[\mathbf b_1\ \mathbf b_2\,|\,\mathbf c_1\ \mathbf c_2]\sim[I\,|\,P]$이면 $P=[[\mathbf c_1]_{\mathcal B}\ [\mathbf c_2]_{\mathcal B}]=P(\mathcal C;\mathcal B)$이므로 $[\mathbf x]_{\mathcal B}=P[\mathbf x]_{\mathcal C}$. 방향이 반대다.`,
  r: "4.5 노트 p.2 Example 2, p.5 Problem 1-3)" });
OX({ id: "f22-11", ch: "5.1", kind: K, src: S + " 11번",
  q: R`$W$가 $\mathbb R^n$의 부분공간이고 $\mathbf v$가 $W$에도 속하고 $W^\perp$에도 속하면 $\mathbf v$는 영벡터이다.`, a: true,
  h: R`$\mathbf v$는 자기 자신과 직교해야 한다.`,
  e: R`$\mathbf v\in W$, $\mathbf v\in W^\perp$ → $\mathbf v\cdot\mathbf v=\|\mathbf v\|^2=0$ → $\mathbf v=\mathbf 0$.`,
  r: "5.1 노트 p.1 orthogonal complement" });
OX({ id: "f22-12", ch: "5.2-4", kind: K, src: S + " 12번",
  q: R`$\hat{\mathbf x}$가 $A\mathbf x=\mathbf b$의 최소제곱해이면 $\hat{\mathbf x}=(A^TA)^{-1}A^T\mathbf b$이다.`, a: false,
  h: R`$(A^TA)^{-1}$은 언제 존재하지?`,
  e: R`이 공식은 $A$의 열이 독립일 때만 쓸 수 있다. 종속이면 $A^TA$가 가역이 아니고 최소제곱해가 무수히 많다.`,
  r: "5.2–4 노트 p.3 Theorem 5.3, p.8 Problem 1-6)" });
OX({ id: "f22-13", ch: "6.2-3", kind: K, src: S + " 13번",
  q: R`$n\times n$ 행렬 $Q,R$에 대해 $Q$가 가역이면 $B=RQ$는 $A=QR$과 닮음(similar)이다.`, a: true,
  h: R`$Q^{-1}AQ$를 계산해 보자.`,
  e: R`$Q^{-1}AQ=Q^{-1}QRQ=RQ=B$. 그래서 닮음이다 (QR 알고리즘의 원리).`,
  r: "4.5 노트 p.4 Similarity, 6.2–3 노트" });
OX({ id: "f22-14", ch: "6.2-3", kind: K, src: S + " 14번",
  q: R`$n\times n$ 행렬 $A$가 가역이면 $A$는 대각화 가능하다.`, a: false,
  h: R`$\begin{bmatrix}1&1\\0&1\end{bmatrix}$.`,
  e: R`$A=\begin{bmatrix}1&1\\0&1\end{bmatrix}$은 $\det A=1$로 가역이지만 $\lambda=1$의 고유공간이 1차원이라 대각화 불가. 가역성과 대각화 가능성은 별개다.`,
  r: "6.2–3 노트 대각화 정리" });
OX({ id: "f22-15", ch: "6.2-3", kind: K, src: S + " 15번",
  q: R`$n\times n$ 행렬 $A$가 선형독립인 $n$개의 고유벡터를 가지면 $A^T$도 그러하다.`, a: true,
  h: R`$A=PDP^{-1}$을 전치해 보자.`,
  e: R`$A^T=(PDP^{-1})^T=(P^T)^{-1}DP^T=QDQ^{-1}$ ($Q=(P^T)^{-1}$). $A^T$도 대각화 가능하고 $Q$의 열이 $n$개의 독립인 고유벡터다.`,
  r: "6.2–3 노트 대각화 정리" });
OX({ id: "f22-16", ch: "6.4", kind: K, src: S + " 16번",
  q: R`$S$가 Hermitian 행렬이면 $S+iI$는 가역이다.`, a: true,
  h: R`Hermitian 행렬의 고유값은 실수. $S+iI$의 고유값은?`,
  e: R`$S$의 고유값 $\lambda$가 실수이므로 $S+iI$의 고유값 $\lambda+i$는 0이 될 수 없다 → 가역.`,
  r: "6.4 노트 p.4 Theorem 6.3" });
OX({ id: "f22-17", ch: "6.5", kind: K, src: S + " 17번",
  q: R`$n\times n$ 행렬 $A$가 strictly dominant eigenvalue를 가지면 임의의 $\mathbf x$에 대해 $A^k\mathbf x$는 $k$가 커질수록 $A$의 고유벡터로 수렴한다.`, a: false,
  h: R`$A=\mathrm{diag}(8,2)$이면 $A^k\mathbf x$의 크기는?`,
  e: R`$A=\mathrm{diag}(8,2)$, $\mathbf x$가 고유벡터가 아니면 $A^k\mathbf x$는 크기가 $8^k$처럼 커져 발산한다. 수렴하는 것은 $A^k\mathbf x$의 **방향**(또는 $A^k\mathbf x/\lambda_1^k$)이다.`,
  r: "6.5 노트 p.1 거듭제곱법" });
OX({ id: "f22-18", ch: "7.3", kind: K, src: S + " 18번",
  q: R`$A$가 정사각행렬이면 $|\det A|$는 $A$의 특이값을 모두 곱한 것과 같다.`, a: true,
  h: R`직교행렬의 행렬식은 $\pm1$.`,
  e: R`$A=U\Sigma V^T$에서 $\det U,\det V^T=\pm1$이므로 $\det A=\pm\det\Sigma=\pm\sigma_1\cdots\sigma_n$ → $|\det A|=\sigma_1\cdots\sigma_n$.`,
  r: "7.3 노트 p.5 Theorem 7.2 (SVD), 3.1–2 노트 행렬식의 곱" });
OX({ id: "f22-19", ch: "8.1-2", kind: K, src: S + " 19번",
  q: R`점 $P$가 세 점 $Q,R,S$를 지나는 평면 밖의 점일 때, $\mathbf a=\overrightarrow{QR}$, $\mathbf b=\overrightarrow{QS}$, $\mathbf c=\overrightarrow{QP}$에 대해 $P$와 평면 사이의 거리는 $d=\dfrac{|\mathbf a\cdot(\mathbf b\times\mathbf c)|}{\|\mathbf a\times\mathbf b\|}$이다.`, a: true,
  h: R`평행육면체의 부피 = 밑면 넓이 × 높이.`,
  e: R`분자 $|\mathbf a\cdot(\mathbf b\times\mathbf c)|$는 $\mathbf a,\mathbf b,\mathbf c$가 만드는 평행육면체의 부피, 분모 $\|\mathbf a\times\mathbf b\|$는 밑면 평행사변형의 넓이. 부피/넓이 = 높이 = $d$.`,
  r: "8.1–2 노트 스칼라 삼중곱" });
OX({ id: "f22-20", ch: "9.5", kind: K, src: S + " 20번",
  q: R`뿔 $x^2+y^2=z^2$의 모든 접평면은 항상 원점을 지난다.`, a: true,
  h: R`$(x_0,y_0,z_0)$에서 접평면을 쓰고 $x_0^2+y_0^2=z_0^2$을 대입.`,
  e: R`$\nabla F=(2x_0,2y_0,-2z_0)$ → 접평면 $x_0x+y_0y-z_0z=x_0^2+y_0^2-z_0^2=0$. 상수항이 0이라 원점을 지난다 (원점 자체는 제외).`,
  r: "9.5 노트 등위곡면의 접평면" });
})();
