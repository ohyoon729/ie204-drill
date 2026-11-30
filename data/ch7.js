/* Ch.7 대칭행렬·이차형식·SVD — 강의노트 7.1–2, 7.3 기준. '연습' 표시 문항은 노트 유형으로 직접 출제하고 sympy로 검산 */
(function () {
const K = "노트";
const ox = (id, ch, src, a, q, h, e, r) => OX({ id, ch, kind: K, src, q, a, h, e, r });

/* ---------- 7.1–2 개념 ---------- */
ox("c71-01", "7.1-2", "노트 개념 OX", true, R`이차형식 $Q(\mathbf x)=\mathbf x^TA\mathbf x$의 계수행렬은 대칭행렬로 잡을 수 있고, 교차항 $x_ix_j$ 계수의 절반이 $a_{ij}=a_{ji}$에 들어간다.`, R`$3x_1^2+10x_1x_2+2x_2^2$의 행렬은?`,
  R`$\begin{bmatrix}3&4\\6&2\end{bmatrix}$도 같은 식을 만들지만 대칭인 $\begin{bmatrix}3&5\\5&2\end{bmatrix}$로 쓴다 (10의 절반 5씩). 교차항을 반으로 나누는 걸 잊는 게 단골 실수.`, "7.1–2 노트 p.1");
ox("c71-02", "7.1-2", "노트 개념 OX", false, R`$3x_1^2+10x_1x_2+2x_2^2+4x_1+5x_2+10$은 이차형식이다.`, R`이차형식은 모든 항이 2차.`,
  R`1차항 $4x_1+5x_2$와 상수항 10이 있어서 이차형식이 아니다 (이차식이긴 하다).`, "7.1–2 노트 p.1");
ox("c71-03", "7.1-2", "노트 개념 OX", true, R`주축정리(Principal Axes Theorem): 직교 변수변환 $\mathbf x=P\mathbf y$로 교차항이 없는 $\mathbf y^TD\mathbf y$ 꼴을 만들 수 있다.`, R`대칭행렬은 직교대각화 가능.`,
  R`$A=PDP^T$ ($P$ 직교)이면 $\mathbf x^TA\mathbf x=\mathbf y^TD\mathbf y=\lambda_1y_1^2+\dots+\lambda_ny_n^2$. $P$의 열(고유벡터)이 주축이다.`, "7.1–2 노트 p.2 Principal Axes Theorem");
ox("c71-04", "7.1-2", "노트 개념 OX", true, R`대칭행렬 $A$에 대해 $\mathbf x^TA\mathbf x$가 positive definite ⇔ $A$의 고유값이 모두 양수.`, R`$Q=\sum\lambda_iy_i^2$.`,
  R`주축정리로 $Q=\lambda_1y_1^2+\dots$. 모든 $\lambda_i>0$이면 $\mathbf y\ne\mathbf 0$에서 $Q>0$. 음수만 → negative definite, 섞이면 indefinite.`, "7.1–2 노트 p.8 Theorem 7.1");
ox("c71-05", "7.1-2", "노트 개념 OX", false, R`이차형식의 계수가 모두 양수이면 positive definite이다.`, R`$3x_1^2+2x_2^2+x_3^2+4x_1x_2+4x_2x_3$.`,
  R`노트 Example 4: 모두 플러스 부호지만 행렬 $\begin{bmatrix}3&2&0\\2&2&2\\0&2&1\end{bmatrix}$의 고유값은 $5,2,-1$ → indefinite. 판정은 고유값으로.`, "7.1–2 노트 p.8 Example 4");
ox("c71-06", "7.1-2", "노트 개념 OX", true, R`대칭행렬 $A$가 positive semidefinite ⇔ 모든 고유값이 0 이상 ⇔ 모든 주소행렬식(principal minor)이 0 이상.`, R`principal minor는 같은 번호의 행과 열을 지워서 만든 소행렬의 행렬식.`,
  R`노트 Theorem 7.2. 주의: semidefinite 판정은 **모든** principal minor가 필요하다 (왼쪽 위부터의 leading minor만으로는 부족).`, "7.1–2 노트 p.9 Definition 7.2, Theorem 7.2");
ox("c71-07", "7.1-2", "노트 개념 OX", true, R`대칭행렬 $A$의 고유값이 $\lambda_n\le\dots\le\lambda_1$이면 단위벡터 $\mathbf x$에 대해 $\lambda_n\le\mathbf x^TA\mathbf x\le\lambda_1$이다.`, R`$\mathbf x^TA\mathbf x=\sum\lambda_iy_i^2$, $\sum y_i^2=1$.`,
  R`가중평균이므로 최솟값과 최댓값 사이. 최댓값은 $\lambda_1$의 단위 고유벡터에서, 최솟값은 $\lambda_n$의 고유벡터에서 얻는다.`, "7.1–2 노트 p.12 Theorem 7.3");
ox("c71-08", "7.1-2", "노트 개념 OX", true, R`$\mathbf x^T\mathbf x=1$, $\mathbf x^T\mathbf u_1=0$ ($\mathbf u_1$: 최대 고유값의 고유벡터) 조건에서 $\mathbf x^TA\mathbf x$의 최댓값은 두 번째로 큰 고유값이다.`, R`첫 번째 주축 방향을 막으면 남은 것 중 최대.`,
  R`$\mathbf u_1$ 성분이 0이면 $Q=\lambda_2y_2^2+\dots\le\lambda_2$. 기출 2022·2023 기말 6번이 이 정리를 쓴다.`, "7.1–2 노트 p.12 Theorem 7.3");
ox("c71-09", "7.1-2", "노트 개념 OX", true, R`실대칭행렬은 항상 직교대각화 가능하다 ($A=QDQ^T$).`, R`스펙트럼 정리.`,
  R`대칭이면 고유값이 실수이고, 서로 다른 고유값의 고유벡터가 직교하며, 직교대각화가 항상 가능하다. 역으로 직교대각화 가능하면 대칭이다.`, "6.4 노트 p.5 Theorem 6.5, p.8 Theorem 6.10");

/* ---------- 7.1–2 풀이 ---------- */
Q({ id: "p71-01", ch: "7.1-2", kind: K, src: "노트 7.1 Example 1",
  q: R`$Q(\mathbf x)=x_1^2+x_2^2+x_3^2+2x_1x_2+2x_1x_3+2x_2x_3$의 계수행렬은?`,
  o: [R`$\begin{bmatrix}1&1&1\\1&1&1\\1&1&1\end{bmatrix}$`, R`$\begin{bmatrix}1&2&2\\2&1&2\\2&2&1\end{bmatrix}$`, R`$\begin{bmatrix}1&2&2\\0&1&2\\0&0&1\end{bmatrix}$`, R`$\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix}$`], a: 0,
  h: R`교차항 계수 2를 반으로 나눠 $(i,j)$와 $(j,i)$에 1씩.`,
  e: R`교차항 $2x_ix_j$ → $a_{ij}=a_{ji}=1$. 대각은 $x_i^2$의 계수 1. 상삼각 보기도 같은 식을 만들지만 대칭이 아니라 계수행렬로 쓰지 않는다. 이 행렬의 고유값은 $3,0,0$ → positive semidefinite.`,
  r: "7.1–2 노트 p.2 Example 1" });
Q({ id: "p71-02", ch: "7.1-2", kind: K, src: "노트 7.1 Example 2",
  q: R`$5x_1^2-4x_1x_2+5x_2^2=63$이 나타내는 도형은? (계수행렬의 고유값을 이용)`,
  o: [R`타원 ($\frac{y_1^2}{21}+\frac{y_2^2}{9}=1$)`, R`쌍곡선`, R`원`, R`두 직선`], a: 0,
  h: R`$A=\begin{bmatrix}5&-2\\-2&5\end{bmatrix}$의 고유값 둘 다 양수면 타원.`,
  e: R`고유값 3 (고유벡터 $(1,1)$), 7 (고유벡터 $(-1,1)$). 주축 좌표에서 $3y_1^2+7y_2^2=63$ → $\frac{y_1^2}{21}+\frac{y_2^2}{9}=1$. 고유값이 같지 않아 원이 아니라 45° 기울어진 타원이다.`,
  r: "7.1–2 노트 p.3 Example 2" });
Q({ id: "p71-03", ch: "7.1-2", kind: K, src: "노트 7.2 Example 4",
  q: R`$Q(\mathbf x)=3x_1^2+2x_2^2+x_3^2+4x_1x_2+4x_2x_3$의 성질은? (계수행렬의 고유값은 $5,2,-1$)`,
  o: [R`indefinite`, R`positive definite`, R`positive semidefinite`, R`negative definite`], a: 0,
  h: R`고유값 부호가 섞여 있으면?`,
  e: R`양수 고유값과 음수 고유값이 모두 있으므로 indefinite. 계수가 전부 양수라 positive definite처럼 '보이는' 함정 문제.`,
  r: "7.1–2 노트 p.8 Example 4, Theorem 7.1" });
Q({ id: "p71-04", ch: "7.1-2", kind: K, src: "노트 7.3 Example 1",
  q: R`$Q(\mathbf x)=9x_1^2+4x_2^2+3x_3^2$의 $\mathbf x^T\mathbf x=1$에서의 (최댓값, 최솟값)은?`,
  o: [R`$(9,\ 3)$`, R`$(16,\ 0)$`, R`$(9,\ 0)$`, R`$(3,\ 9)$`], a: 0,
  h: R`대각행렬이라 고유값이 바로 보인다.`,
  e: R`$Q\le9(x_1^2+x_2^2+x_3^2)=9$ ($\mathbf e_1$에서 달성), $Q\ge3$ ($\mathbf e_3$에서 달성). 일반적으로 최대·최소 = 가장 큰·작은 고유값.`,
  r: "7.1–2 노트 p.10 Example 1, p.12 Theorem 7.3" });
Q({ id: "p71-05", ch: "7.1-2", kind: K, src: "연습 (노트 7.2 유형)",
  q: R`$Q(\mathbf x)=2x_1^2+2x_2^2+2x_1x_2$는?`,
  o: [R`positive definite`, R`indefinite`, R`positive semidefinite이지만 definite는 아님`, R`negative definite`], a: 0,
  h: R`$A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$의 고유값.`,
  e: R`고유값 $3,1$ 모두 양수 → positive definite. 검산: $\det A=3>0$, $a_{11}=2>0$.`,
  r: "7.1–2 노트 p.8 Theorem 7.1" });

/* ---------- 7.3 개념 ---------- */
ox("c73-01", "7.3", "노트 개념 OX", true, R`$A$의 특이값은 $A^TA$ 고유값의 제곱근이고 $\sigma_1\ge\sigma_2\ge\dots\ge0$으로 나열한다.`, R`$\|A\mathbf v_i\|^2=\mathbf v_i^TA^TA\mathbf v_i=\lambda_i$.`,
  R`$A^TA$는 대칭이고 positive semidefinite라 고유값이 0 이상 → 제곱근을 취할 수 있다. $\sigma_i=\|A\mathbf v_i\|$.`, "7.3 노트 p.3 Example 7.2");
ox("c73-02", "7.3", "노트 개념 OX", true, R`$\sigma_1$은 단위벡터 $\mathbf x$에 대한 $\|A\mathbf x\|$의 최댓값이다.`, R`$\|A\mathbf x\|^2=\mathbf x^T(A^TA)\mathbf x$의 최댓값.`,
  R`이차형식 최대값 정리를 $A^TA$에 적용: 최댓값 $\lambda_1$ → $\|A\mathbf x\|$의 최댓값 $\sqrt{\lambda_1}=\sigma_1$ ($\mathbf x=\mathbf v_1$). 단위구를 타원으로 보낼 때 가장 긴 반축.`, "7.3 노트 p.2–3 Example 7.1–7.2");
ox("c73-03", "7.3", "노트 개념 OX", true, R`$A$가 0이 아닌 특이값을 $r$개 가지면 $\{A\mathbf v_1,\dots,A\mathbf v_r\}$은 $\mathrm{Col}A$의 직교기저이고 $\mathrm{rank}A=r$이다.`, R`$(A\mathbf v_i)\cdot(A\mathbf v_j)=\lambda_j\mathbf v_i\cdot\mathbf v_j$.`,
  R`$i\ne j$면 내적 0 (직교), $i\le r$이면 길이 $\sigma_i>0$. 그래서 rank = 양의 특이값의 개수 (2024 기말 7번 ②).`, "7.3 노트 p.4 Theorem 7.1");
ox("c73-04", "7.3", "노트 개념 OX", true, R`모든 $m\times n$ 실수 행렬은 SVD $A=U\Sigma V^T$를 갖는다 ($U$: $m\times m$ 직교, $V$: $n\times n$ 직교).`, R`대각화와 달리 조건이 없다.`,
  R`노트 Theorem 7.2. 정사각이 아니어도, 대각화가 안 돼도 SVD는 항상 존재한다. $\Sigma$는 $A$와 같은 $m\times n$ 크기.`, "7.3 노트 p.5 Theorem 7.2");
ox("c73-05", "7.3", "노트 개념 OX", true, R`SVD에서 $\{\mathbf v_1,\dots,\mathbf v_r\}$은 $\mathrm{Row}A$의, $\{\mathbf v_{r+1},\dots,\mathbf v_n\}$은 $\mathrm{Nul}A$의 정규직교기저이다.`, R`$\mathrm{Row}A^\perp=\mathrm{Nul}A$.`,
  R`$\mathbf u_1..\mathbf u_r$: $\mathrm{Col}A$, $\mathbf u_{r+1}..\mathbf u_m$: $\mathrm{Nul}A^T$, $\mathbf v_1..\mathbf v_r$: $\mathrm{Row}A$, $\mathbf v_{r+1}..\mathbf v_n$: $\mathrm{Nul}A$. 네 기본 부분공간이 SVD 하나로 다 나온다.`, "7.3 노트 p.8 (Figure 2)");
ox("c73-06", "7.3", "노트 개념 OX", true, R`positive definite 대칭행렬은 SVD와 직교대각화 $Q\Lambda Q^T$가 같다.`, R`고유값이 모두 양수면 $|\lambda|=\lambda$.`,
  R`노트 Remark 7.1: positive definite면 $\Sigma=\Lambda$. 다른 대칭행렬은 음의 고유값이 $\Sigma$에서 양수(절댓값)가 되고 부호는 $U$나 $V$로 간다.`, "7.3 노트 p.7 Remark 7.1");
ox("c73-07", "7.3", "노트 개념 OX", false, R`대칭행렬의 특이값은 고유값과 항상 같다.`, R`$\begin{bmatrix}-2&0\\0&1\end{bmatrix}$.`,
  R`특이값은 고유값의 **절댓값**이다. $\mathrm{diag}(-2,1)$의 특이값은 $2,1$. 음수 고유값이 없을 때만 같다.`, "7.3 노트 p.7 Remark 7.1");

/* ---------- 7.3 풀이 ---------- */
Q({ id: "p73-01", ch: "7.3", kind: K, src: "노트 7.3 Example 7.2",
  q: R`$A=\begin{bmatrix}4&11&14\\8&7&-2\end{bmatrix}$에서 $A^TA$의 고유값이 $360,\ 90,\ 0$이다. $A$의 특이값과 rank는?`,
  o: [R`$6\sqrt{10},\ 3\sqrt{10},\ 0$ / rank 2`, R`$360,\ 90,\ 0$ / rank 2`, R`$6\sqrt{10},\ 3\sqrt{10},\ 0$ / rank 3`, R`$\sqrt{360},\ \sqrt{90}$ / rank 1`], a: 0,
  h: R`특이값 = 제곱근. rank = 0이 아닌 특이값 개수.`,
  e: R`$\sqrt{360}=6\sqrt{10}$, $\sqrt{90}=3\sqrt{10}$, $0$. 양의 특이값 2개 → rank 2. $A$는 $2\times3$이라 rank가 3일 수 없다.`,
  r: "7.3 노트 p.3 Example 7.2, p.4 Theorem 7.1" });
Q({ id: "p73-02", ch: "7.3", kind: K, src: "노트 7.3 Example 7.7",
  q: R`$A=\begin{bmatrix}1&-1\\-2&2\\2&-2\end{bmatrix}$의 특이값은?`,
  o: [R`$3\sqrt2,\ 0$`, R`$18,\ 0$`, R`$3,\ 3$`, R`$\sqrt{18},\ \sqrt{18}$`], a: 0,
  h: R`$A^TA=\begin{bmatrix}9&-9\\-9&9\end{bmatrix}$. rank 1.`,
  e: R`$A^TA$의 고유값: trace 18, det 0 → $18,0$. 특이값 $\sqrt{18}=3\sqrt2$, 0. $\mathbf v_1=\frac1{\sqrt2}(1,-1)$, $\mathbf u_1=A\mathbf v_1/\sigma_1=\frac13(1,-2,2)$.`,
  r: "7.3 노트 p.9 Example 7.7" });
Q({ id: "p73-03", ch: "7.3", kind: K, src: "노트 7.3 Example 7.1 (연습)",
  q: R`단위벡터 $\mathbf x$에 대해 $\|A\mathbf x\|$를 최대로 하는 $\mathbf x$는?`,
  o: [R`$A^TA$의 가장 큰 고유값에 대응하는 단위 고유벡터 $\mathbf v_1$`, R`$A$의 가장 큰 고유값의 고유벡터`, R`$AA^T$의 가장 작은 고유값의 고유벡터`, R`$A$의 첫 번째 열을 정규화한 벡터`], a: 0, cat: "개념",
  h: R`$\|A\mathbf x\|^2=\mathbf x^T(A^TA)\mathbf x$를 단위구 위에서 최대화.`,
  e: R`이차형식 $\mathbf x^T(A^TA)\mathbf x$의 최댓값 정리 → $A^TA$의 최대 고유값의 단위 고유벡터 $\mathbf v_1$, 최댓값 $\sigma_1$. $A$ 자체는 정사각이 아닐 수 있어 고유값이 없을 수도 있다.`,
  r: "7.3 노트 p.2 Example 7.1" });
Q({ id: "p73-04", ch: "7.3", kind: K, src: "연습 (노트 7.3 유형)",
  q: R`$A=\begin{bmatrix}3&0\\4&5\end{bmatrix}$의 특이값의 곱 $\sigma_1\sigma_2$는?`,
  o: [R`$15$`, R`$225$`, R`$50$`, R`$8$`], a: 0,
  h: R`정사각행렬이면 $\sigma_1\sigma_2=|\det A|$.`,
  e: R`$|\det A|=15$. 확인: $A^TA=\begin{bmatrix}25&20\\20&25\end{bmatrix}$의 고유값 45, 5 → $\sigma=3\sqrt5,\ \sqrt5$, 곱 15. 225는 $\det(A^TA)$.`,
  r: "7.3 노트 p.3 특이값, 2022 기말 18번" });
})();
