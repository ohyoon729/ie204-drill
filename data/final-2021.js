/* 2021학년도 기말고사 (2021. 12. 16.) — 정답 포함본 기준. 1번은 x가 Span{u, v}에 없어 문제 자체에 오류가 있으므로 제외 */
(function () {
const S = "2021 기말", K = "기말";
Q({ id: "f21-02", ch: "5.5-6", kind: K, src: S + " 2번",
  q: R`$A=\begin{bmatrix}2&3\\2&4\\1&1\end{bmatrix}=\frac13\begin{bmatrix}2&-1\\2&2\\1&-2\end{bmatrix}\begin{bmatrix}3&5\\0&1\end{bmatrix}$, $\mathbf b=(7,3,1)$일 때 최소제곱해 $\hat{\mathbf x}$의 성분의 합은?`,
  o: [R`$3$`, R`$6$`, R`$4$`, R`$-1$`], a: 0,
  h: R`$R\hat{\mathbf x}=Q^T\mathbf b$, $Q^T\mathbf b=\frac13(14+6+1,\ -7+6-2)$.`,
  e: R`$Q^T\mathbf b=(7,-1)$ → $x_2=-1$, $3x_1-5=7$ → $x_1=4$. $\hat{\mathbf x}=(4,-1)$, 합 3. ($6$은 $Q^T\mathbf b$ 성분의 합.)`,
  r: "5.5–6 노트 p.8 Theorem 5.6" });
Q({ id: "f21-03", cat: "개념", ch: "6.5", kind: K, src: S + " 3번",
  q: R`$n\times n$ 행렬의 고유값을 구하는 방법에 대한 설명 중 **틀린** 것은?`,
  o: [R`Rayleigh quotient iteration은 절댓값이 가장 큰 고유값이 두 번째로 큰 고유값보다 큰 경우에만 수렴한다.`,
      R`특성다항식의 해를 구하는 방법은 $n$이 커질수록 해를 구하기 힘들어진다.`,
      R`Inverse power method는 절댓값이 가장 작은 고유값을 구하는 알고리즘이다.`,
      R`Rayleigh quotient iteration은 수렴 속도가 매우 빠르다.`], a: 0,
  h: R`"가장 큰 고유값이 두 번째보다 커야 한다(strictly dominant)"는 어느 방법의 조건이었지?`,
  e: R`strictly dominant 고유값 조건은 **power method**의 수렴 조건이다. Rayleigh quotient iteration은 대칭행렬에서 매우 빠르게(3차 수렴) 수렴하는 방법으로, 그 조건이 아니다.
나머지는 모두 맞는 설명이다. 원래 문항의 다른 보기: "power method는 절댓값이 가장 큰 고유값", "근사치를 알면 shifted inverse power method가 더 빠르다"도 옳다.`,
  r: "6.5 노트 p.1 The Power Method, p.6 The Inverse Power Method, p.9 Rayleigh Quotient Iteration" });
Q({ id: "f21-04", ch: "7.1-2", kind: K, src: S + " 4번",
  q: R`$\mathbf x^T\mathbf x=1$에서 $Q(\mathbf x)=x_1^2+x_2^2+ax_1x_2$의 최댓값이 6일 때 $a^2$은?`,
  o: [R`$100$`, R`$25$`, R`$36$`, R`$20$`], a: 0,
  h: R`최댓값 = 큰 고유값. $A=\begin{bmatrix}1&a/2\\a/2&1\end{bmatrix}$의 고유값은 $1\pm a/2$.`,
  e: R`$A$의 고유값 $1\pm|a|/2$ 중 큰 값이 6 → $|a|/2=5$ → $a^2=100$.
교차항 계수 $a$가 행렬에는 $a/2$로 들어간다는 점을 놓치면 $a^2=25$가 나온다.`,
  r: "7.1–2 노트 p.12 Theorem 7.3" });
Q({ id: "f21-05", ch: "7.3", kind: K, src: S + " 5번",
  q: R`$A=\begin{bmatrix}3&2&2\\2&3&-2\end{bmatrix}$의 양수 특이값 중 가장 큰 것과 가장 작은 것의 차이는?`,
  o: [R`$2$`, R`$16$`, R`$8$`, R`$4$`], a: 0,
  h: R`$AA^T=\begin{bmatrix}17&8\\8&17\end{bmatrix}$의 고유값은 $17\pm8$.`,
  e: R`$AA^T$의 고유값 25, 9 → 특이값 5, 3 → 차이 2. 고유값의 차 16을 답하면 제곱근을 빠뜨린 것. (2023 기말 7번은 같은 행렬의 합 = 8.)`,
  r: "7.3 노트 p.3 특이값" });
Q({ id: "f21-06", ch: "9.1-4", kind: K, src: S + " 6번",
  q: R`곡선 $\mathbf r(t)=(\cos^3t,\ \sin^3t)$의 $0\le t\le\pi/2$에서의 길이는?`,
  o: [R`$3/2$`, R`$3$`, R`$1$`, R`$3/4$`], a: 0,
  h: R`$\|\mathbf r'(t)\|$를 정리하면 $3\sin t\cos t$가 된다.`,
  e: R`$\mathbf r'=(-3\cos^2t\sin t,\ 3\sin^2t\cos t)$, $\|\mathbf r'\|=3\sin t\cos t\sqrt{\cos^2t+\sin^2t}=3\sin t\cos t$ ($0\le t\le\pi/2$).
길이 $=\int_0^{\pi/2}3\sin t\cos t\,dt=\frac32[\sin^2t]_0^{\pi/2}=\frac32$.`,
  r: "9.1–4 노트 호의 길이" });
Q({ id: "f21-07", ch: "9.1-4", kind: K, src: S + " 7번",
  q: R`곡선 $y=2x^2$의 곡률이 가장 큰 점에서의 곡률은?`,
  o: [R`$4$`, R`$2$`, R`$1/4$`, R`$8$`], a: 0,
  h: R`$\mathbf r(t)=(t,2t^2,0)$로 두고 $\kappa=\|\mathbf r'\times\mathbf r''\|/\|\mathbf r'\|^3$.`,
  e: R`$\mathbf r'=(1,4t,0)$, $\mathbf r''=(0,4,0)$, $\mathbf r'\times\mathbf r''=(0,0,4)$.
$\kappa(t)=\frac{4}{(1+16t^2)^{3/2}}$는 $t=0$에서 최대 → $\kappa(0)=4$ (꼭짓점). 공식 $\kappa=|y''|/(1+y'^2)^{3/2}$로도 같다.`,
  r: "9.1–4 노트 곡률" });
Q({ id: "f21-08", ch: "9.5", kind: K, src: S + " 8번",
  q: R`점 $P(1,-1,2)$에서 $f(x,y,z)=x^2yz$가 가장 빠르게 증가하는 방향으로의 방향도함수 값이 $\sqrt a$이다. $a$는?`,
  o: [R`$21$`, R`$\sqrt{21}$`, R`$9$`, R`$5$`], a: 0,
  h: R`최대 방향도함수 = $\|\nabla f\|$.`,
  e: R`$\nabla f=(2xyz,\ x^2z,\ x^2y)$ → $P$에서 $(-4,2,-1)$. 최댓값 $\|\nabla f\|=\sqrt{16+4+1}=\sqrt{21}$ → $a=21$.`,
  r: "9.5 노트 p.7 Theorem 9.3" });
Q({ id: "f21-09", ch: "9.5", kind: K, src: S + " 9번",
  q: R`곡면 $z=2x^2+y^2$의 점 $(1,-1,3)$에서의 접평면 $H$ 위에 점 $P(-1,1,a)$가 있을 때 $a$는?`,
  o: [R`$-9$`, R`$3$`, R`$9$`, R`$-3$`], a: 0,
  h: R`$z-z_0=f_x(x-x_0)+f_y(y-y_0)$.`,
  e: R`$f_x=4x=4$, $f_y=2y=-2$ → $z-3=4(x-1)-2(y+1)$, 즉 $z=4x-2y-3$.
$(-1,1)$ 대입: $a=-4-2-3=-9$.`,
  r: "9.5 노트 접평면" });

OX({ id: "f21-t01", ch: "5.1", kind: K, src: S + " T/F 1",
  q: R`$\mathbf x$에서 $\mathbf y$까지의 거리가 $\mathbf x$에서 $-\mathbf y$까지의 거리와 같으면 $\mathbf x$와 $\mathbf y$는 수직이다.`, a: true,
  h: R`$\|\mathbf x-\mathbf y\|^2=\|\mathbf x+\mathbf y\|^2$를 전개.`,
  e: R`전개하면 $-2\mathbf x\cdot\mathbf y=2\mathbf x\cdot\mathbf y$ → $\mathbf x\cdot\mathbf y=0$.`,
  r: "5.1 노트 p.7 Problem 1-3)" });
OX({ id: "f21-t02", ch: "5.2-4", kind: K, src: S + " T/F 2",
  q: R`$A$의 열이 선형독립이든 종속이든 상관없이 $A\mathbf x=\mathbf b$는 항상 최소제곱해가 있다.`, a: true,
  h: R`정규방정식의 해집합은 공집합이 아니다.`,
  e: R`$\hat{\mathbf b}\in\mathrm{Col}A$라 $A\mathbf x=\hat{\mathbf b}$는 항상 해가 있다. 열이 종속이면 유일하지 않을 뿐이다.`,
  r: "5.2–4 노트 p.1 Theorem 5.1" });
OX({ id: "f21-t04", ch: "6.1", kind: K, src: S + " T/F 4",
  q: R`서로 다른 고유값에 대응하는 고유벡터들은 서로 직교한다.`, a: false,
  h: R`보장되는 것은 '선형독립'이다. 직교까지 되려면 어떤 행렬이어야 할까?`,
  e: R`서로 다른 고유값의 고유벡터는 **선형독립**일 뿐이다. 예: $\begin{bmatrix}1&1\\0&2\end{bmatrix}$의 고유벡터 $(1,0)$, $(1,1)$은 직교하지 않는다. **대칭행렬**일 때만 직교한다.`,
  r: "6.1 노트 p.1, 6.4 노트 p.8 Theorem 6.10 (스펙트럼 정리)" });
OX({ id: "f21-t05", ch: "6.1", kind: K, src: S + " T/F 5",
  q: R`어떤 자연수 $k$에 대해 $A^k=O$이면 $\mathrm{trace}(A)=0$이다.`, a: true,
  h: R`$\lambda$가 $A$의 고유값이면 $\lambda^k$는 $A^k$의 고유값.`,
  e: R`$A^k=O$의 고유값은 0뿐이므로 $\lambda^k=0$ → 모든 고유값 $\lambda=0$. trace = 고유값의 합 = 0.`,
  r: "6.1 노트 p.4 Example 6.5, p.5 Theorem 6.1" });
OX({ id: "f21-t06", ch: "7.3", kind: K, src: S + " T/F 6",
  q: R`$A^TA$의 고유값은 $A$의 특이값과 같다.`, a: false,
  h: R`제곱근!`,
  e: R`$A^TA$ 고유값의 **제곱근**이 특이값이다.`,
  r: "7.3 노트 p.3 특이값의 정의" });
OX({ id: "f21-t07", ch: "7.3", kind: K, src: S + " T/F 7",
  q: R`양수 $\sigma$가 $A$의 특이값이면 $\sigma$는 $A^T$의 특이값도 된다.`, a: true,
  h: R`$A=U\Sigma V^T$를 전치.`,
  e: R`$A^T=V\Sigma^TU^T$. $\Sigma$와 $\Sigma^T$의 0이 아닌 대각성분은 같으므로 양의 특이값이 같다.`,
  r: "7.3 노트 p.5 Theorem 7.2 (SVD)" });
OX({ id: "f21-t08", ch: "7.3", kind: K, src: S + " T/F 8",
  q: R`$m\times n$ 행렬 $A$와 $m\times m$ 직교행렬 $Q$에 대하여 $A$와 $QA$의 특이값은 같다.`, a: true,
  h: R`$(QA)^T(QA)$를 계산.`,
  e: R`$(QA)^TQA=A^TQ^TQA=A^TA$. 같은 행렬의 고유값이므로 특이값이 같다.`,
  r: "7.3 노트 p.3 특이값" });
OX({ id: "f21-t09", ch: "8.1-2", kind: K, src: S + " T/F 9",
  q: R`0이 아닌 **모든** 벡터 $\mathbf a$에 대해 $\mathbf a\times\mathbf b=\mathbf a\times\mathbf c$이면 $\mathbf b=\mathbf c$이다 ($\mathbb R^3$).`, a: true,
  h: R`$\mathbf a\times(\mathbf b-\mathbf c)=\mathbf 0$이 모든 $\mathbf a$에 대해 성립하면?`,
  e: R`$\mathbf b-\mathbf c$가 0이 아닌 모든 $\mathbf a$와 평행해야 하는데 그런 벡터는 $\mathbf 0$뿐 → $\mathbf b=\mathbf c$. (한 개의 $\mathbf a$에 대해서만이면 거짓!)`,
  r: "8.1–2 노트 외적의 성질" });
OX({ id: "f21-t10", ch: "9.1-4", kind: K, src: S + " T/F 10",
  q: R`중심이 원점인 구면 위를 따라 움직이는 매끄러운 곡선은 모든 점에서 곡률이 일정하다.`, a: false,
  h: R`구면 위의 작은 원과 큰 원(대원)의 곡률은?`,
  e: R`반지름 $R$인 구면 위의 대원은 곡률 $1/R$, 작은 원은 곡률이 더 크다. 두 가지를 이어 붙이거나 나선 모양으로 움직이면 곡률이 변한다.`,
  r: "9.1–4 노트 곡률" });
OX({ id: "f21-t11", ch: "9.5", kind: K, src: S + " T/F 11",
  q: R`$f(x_0,y_0)=d$이고 $\nabla f(x_0,y_0)\ne\mathbf 0$이면 $\nabla f(x_0,y_0)$는 등고선 $f(x,y)=d$와 점 $P$에서 수직이다.`, a: true,
  h: R`등고선을 따라 움직이면 $f$는 변하지 않는다 → 방향도함수 0.`,
  e: R`등고선 방향의 단위벡터 $\mathbf u$에 대해 $D_{\mathbf u}f=\nabla f\cdot\mathbf u=0$ → 그래디언트는 등고선에 수직이다.`,
  r: "9.5 노트 p.1 Definition 9.3, p.8 tangent plane to level surface" });
})();
