/* 2022 기말 — 단계별 해설 */
(function () {
EXP("f22-01", R`[무엇을 묻나]
$\mathcal A$-좌표가 $(3,4,1)$인 벡터의 $\mathcal B$-좌표.
[쓰는 개념]
$[\mathbf x]_{\mathcal B}=P(\mathcal A;\mathcal B)[\mathbf x]_{\mathcal A}$이고, $P(\mathcal A;\mathcal B)$의 열은 $[\mathbf a_i]_{\mathcal B}$ (4.5 노트 Example 1, Theorem 4.1).
[풀이]
1) 주어진 식에서 계수를 **열로** 세운다: $[\mathbf a_1]_{\mathcal B}=(4,-1,0)$, $[\mathbf a_2]_{\mathcal B}=(-1,1,1)$, $[\mathbf a_3]_{\mathcal B}=(0,1,-3)$
2) $P(\mathcal A;\mathcal B)=\begin{bmatrix}4&-1&0\\-1&1&1\\0&1&-3\end{bmatrix}$
3) $[\mathbf x]_{\mathcal B}=P\begin{bmatrix}3\\4\\1\end{bmatrix}=(12-4+0,\ -3+4+1,\ 0+4-3)=(8,\ 2,\ 1)$
4) 같은 결과를 직접 대입으로도 얻는다: $3(4\mathbf b_1-\mathbf b_2)+4(-\mathbf b_1+\mathbf b_2+\mathbf b_3)+(\mathbf b_2-3\mathbf b_3)=8\mathbf b_1+2\mathbf b_2+\mathbf b_3$
[오답이 왜 틀렸나]
$(3,4,1)$은 $[\mathbf x]_{\mathcal A}$를 그대로 쓴 것, $(12,-4,-3)$은 행렬 곱 없이 계수 일부만 곱한 것, $(8,1,2)$는 마지막 두 성분을 바꿔 쓴 것이다.`);

EXP("f22-02", R`[무엇을 묻나]
점 $\mathbf y$와 부분공간 $W$ 사이의 거리 $\|\mathbf y-\hat{\mathbf y}\|$.
[쓰는 개념]
최적 근사 정리(5.1 노트 Theorem 5.6, Example 5): 거리 = $\mathbf y$와 정사영 $\hat{\mathbf y}$ 사이의 거리. 기저가 직교일 때 $\hat{\mathbf y}=\sum\frac{\mathbf y\cdot\mathbf v_i}{\mathbf v_i\cdot\mathbf v_i}\mathbf v_i$.
[풀이]
1) 직교 확인: $\mathbf v_1\cdot\mathbf v_2=3-1-1-1=0$ ✓
2) 계수: $\frac{\mathbf y\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}=\frac{6}{12}=\frac12$, $\frac{\mathbf y\cdot\mathbf v_2}{\mathbf v_2\cdot\mathbf v_2}=\frac64=\frac32$
3) $\hat{\mathbf y}=\frac12(3,1,-1,1)+\frac32(1,-1,1,-1)=(3,-1,1,-1)$
4) $\mathbf y-\hat{\mathbf y}=(0,2,4,2)$ → 거리 $\sqrt{4+16+4}=\sqrt{24}=2\sqrt6$
[오답이 왜 틀렸나]
$\sqrt{12}$는 $\|\hat{\mathbf y}\|$(그림자 길이), $6$은 $\|\mathbf y\|$, $\sqrt{24}/2$는 근거 없이 반으로 나눈 값이다.`);

EXP("f22-03", R`[무엇을 묻나]
$A\mathbf x=\mathbf b$의 최소제곱해.
[쓰는 개념]
정규방정식 $A^TA\mathbf x=A^T\mathbf b$ (5.2–4 노트 Theorem 5.1). 열이 서로 직교하면 $A^TA$가 대각행렬.
[풀이]
1) 열끼리 내적이 모두 0이고 각 열의 길이 제곱이 3 → $A^TA=3I$
2) $A^T\mathbf b=(2+5+0-6,\ 2+0+6+6,\ 0-5+6-6)=(1,\ 14,\ -5)$
3) $3\hat{\mathbf x}=(1,14,-5)$ → $\hat{\mathbf x}=\left(\frac13,\ \frac{14}{3},\ -\frac53\right)$
[오답이 왜 틀렸나]
$(1,14,-5)$는 $A^T\mathbf b$에서 3으로 나누지 않은 값, $(1/3,14/3,5/3)$은 셋째 열 내적의 부호를 틀린 값, $(3,3/14,-3/5)$는 분수를 거꾸로 뒤집은 값이다.`);

EXP("f22-04", R`[무엇을 묻나]
$A=QR$이 주어졌을 때 최소제곱해.
[쓰는 개념]
Theorem 5.6 (5.5–6 노트): $R\hat{\mathbf x}=Q^T\mathbf b$를 후진대입으로 푼다.
[풀이]
1) $Q^T\mathbf b=\frac12(-1+6+5+8,\ 1+6-5+8)=(9,\ 5)$
2) 아래 행: $5x_2=5$ → $x_2=1$
3) 위 행: $2x_1+3(1)=9$ → $x_1=3$
4) $\hat{\mathbf x}=(3,1)$
[오답이 왜 틀렸나]
$(9,5)$는 $Q^T\mathbf b$에서 멈춘 값, $(1,3)$은 성분 순서를 바꾼 값, $(4.5,1)$은 위 행에서 $3x_2$ 항을 빼먹고 $9/2$로 계산한 값이다.`);

EXP("f22-05", R`[무엇을 묻나]
고유공간(= $\mathrm{Nul}(A-\lambda I)$)이 2차원이 되는 $h$.
[쓰는 개념]
기하적 중복도 = $\dim\mathrm{Nul}(A-\lambda I)$ = 자유변수 개수 (6.1 노트 고유공간). 기하적 중복도 ≤ 대수적 중복도라서, 중근인 고유값만 후보다.
[풀이]
1) 대각성분 $5,3,5,1$ → 중근은 $\lambda=5$뿐
2) $A-5I=\begin{bmatrix}0&-2&6&-1\\0&-2&h&0\\0&0&0&4\\0&0&0&-4\end{bmatrix}$
3) $R_2-R_1$, $R_4+R_3$: $\begin{bmatrix}0&-2&6&-1\\0&0&h-6&1\\0&0&0&4\\0&0&0&0\end{bmatrix}$
4) $h=6$이면 2행이 $(0,0,0,1)$이 되어 3행과 겹친다 → 피벗 2개($x_2,x_4$) → 자유변수 2개 → 고유공간 2차원
5) $h\ne6$이면 피벗 3개 → 1차원
[오답이 왜 틀렸나]
$h=0$, $h=-6$은 계산 없이 고른 값으로, 3단계에서 $h-6=0$이 되어야 피벗이 하나 줄어든다. "불가능"은 $h$가 피벗 개수를 바꿀 수 있다는 점을 놓친 것이다.`);

EXP("f22-06", R`[무엇을 묻나]
가장 큰 고유벡터에 수직이라는 제약 아래에서 $\mathbf x^TA\mathbf x$의 최댓값.
[쓰는 개념]
Theorem 7.4 (7.1–2 노트): 답은 두 번째로 큰 고유값. 나머지 고유값은 trace(합)와 det(곱)로 구한다.
[풀이]
1) $\mathrm{tr}A=5+6+7=18$ → $\lambda_2+\lambda_3=18-9=9$
2) $\det A=5(42-4)-2(14-0)=162$ → $\lambda_2\lambda_3=162/9=18$
3) $t^2-9t+18=0$ → $\lambda=6,\ 3$
4) 두 번째로 큰 고유값 6이 답
[오답이 왜 틀렸나]
$3$은 가장 작은 고유값, $9$는 제약 없는 최댓값(가장 큰 고유값), $7$은 대각성분 중 가장 큰 값일 뿐이다.`);

EXP("f22-07", R`[무엇을 묻나]
랭크가 1인 $2\times2$ 행렬의 특이값.
[쓰는 개념]
특이값 = $A^TA$ 고유값의 제곱근, 0이 아닌 특이값의 개수 = 랭크 (7.3 노트).
[풀이]
1) 2행이 1행의 3배 → $\mathrm{rank}A=1$ → 특이값 하나는 0
2) $A^TA=\begin{bmatrix}10&20\\20&40\end{bmatrix}$ → 고유값 $0$과 $\mathrm{tr}=50$
3) 특이값 $\sqrt{50}=5\sqrt2$와 $0$
[오답이 왜 틀렸나]
$50,0$은 제곱근을 빼먹은 것, $7,0$은 $A$의 고유값(trace $=7$)과 혼동한 것, $\sqrt{10},\sqrt{40}$은 각 열의 길이를 특이값으로 착각한 것이다.`);

EXP("f22-08", R`[무엇을 묻나]
단위 접선벡터 $\mathbf T(t)$와 $z$축이 이루는 각의 사인값.
[쓰는 개념]
$\mathbf T=\mathbf r'/\|\mathbf r'\|$ (9.1–4 노트). 두 단위벡터 사이 각은 $\cos\theta=\mathbf T\cdot\mathbf k$, 또는 $\sin\theta=\|\mathbf T\times\mathbf k\|$ (8.1–2 노트).
[풀이]
1) $\mathbf r'=e^t(\cos t-\sin t,\ \cos t+\sin t,\ 1)$
2) $\|\mathbf r'\|^2=e^{2t}\{(\cos t-\sin t)^2+(\cos t+\sin t)^2+1\}=3e^{2t}$ → $\|\mathbf r'\|=\sqrt3e^t$
3) $\cos\theta=\mathbf T\cdot\mathbf k=\frac{1}{\sqrt3}$로 $t$와 무관
4) $\sin\theta=\sqrt{1-\frac13}=\sqrt{\frac23}$, 항상 이 값이므로 최댓값도 $\sqrt{2/3}$
[오답이 왜 틀렸나]
$1/\sqrt3$은 $\cos\theta$, $1$은 접선이 $z$축과 수직이라고 본 값, $\sqrt2/2$는 $\|\mathbf r'\|$을 $\sqrt2e^t$로 잘못 계산한 경우다.`);

EXP("f22-09", R`[무엇을 묻나]
점 $P(1,2,3)$에서 $\mathbf v$ 방향의 변화율.
[쓰는 개념]
$D_{\mathbf u}f=\nabla f(P)\cdot\mathbf u$, $\mathbf u=\mathbf v/\|\mathbf v\|$ (9.5 노트 Theorem 9.2).
[풀이]
1) $\nabla f=(2xy,\ x^2+2yz,\ y^2)$ → $P$에서 $(4,\ 13,\ 4)$
2) $\|\mathbf v\|=\sqrt{4+1+4}=3$ → $\mathbf u=\frac13(2,-1,2)$
3) $D_{\mathbf u}f=\frac13(8-13+8)=1$
[오답이 왜 틀렸나]
$3$은 정규화를 안 한 값, $\sqrt{201}=\|\nabla f(P)\|$는 방향도함수의 최댓값, $-1$은 $\mathbf j$ 성분의 부호를 놓친 값이다.`);

EXP("f22-10", R`[판단]
거짓 (방향이 반대다).
[쓰는 개념]
$[\mathbf c_1\ \mathbf c_2\,|\,\mathbf b_1\ \mathbf b_2]\sim[I\,|\,P(\mathcal B;\mathcal C)]$ (4.5 노트 Example 2). 왼쪽에 놓는 것이 "목적지" 기저다.
[왜 그런가]
문제는 왼쪽에 $\mathcal B$, 오른쪽에 $\mathcal C$를 놓았다. 그러면 오른쪽 블록은 $[\mathbf c_1]_{\mathcal B},[\mathbf c_2]_{\mathcal B}$, 즉 $P=P(\mathcal C;\mathcal B)$이고 $[\mathbf x]_{\mathcal B}=P[\mathbf x]_{\mathcal C}$를 만족한다. $[\mathbf x]_{\mathcal C}=P[\mathbf x]_{\mathcal B}$가 아니다.
[헷갈리기 쉬운 점]
외우는 법: "$[\,$새 좌표계의 기저 $|$ 옛 기저$\,]$를 행축약하면 옛 → 새 변환 행렬". 4.5 노트 연습문제 1-3)과 같은 함정이다.`);

EXP("f22-11", R`[판단]
참.
[쓰는 개념]
직교여공간 $W^\perp$는 $W$의 모든 벡터와 직교하는 벡터들의 집합 (5.1 노트).
[왜 그런가]
$\mathbf v\in W^\perp$이므로 $W$의 모든 벡터와 직교하는데, $\mathbf v$ 자신도 $W$에 있으니 자기 자신과도 직교한다: $\mathbf v\cdot\mathbf v=\|\mathbf v\|^2=0$ → $\mathbf v=\mathbf 0$.
[헷갈리기 쉬운 점]
$W\cap W^\perp=\{\mathbf 0\}$은 직교분해가 유일한 이유이기도 하다 (5.1 노트 Theorem 5.4 증명).`);

EXP("f22-12", R`[판단]
거짓.
[쓰는 개념]
Theorem 5.3 (5.2–4 노트): $\hat{\mathbf x}=(A^TA)^{-1}A^T\mathbf b$는 $A$의 열이 선형독립($A^TA$ 가역)일 때만 쓸 수 있다.
[왜 그런가]
열이 종속이면 $A^TA$의 역행렬이 없어 이 식 자체가 정의되지 않는다. 그 경우에도 최소제곱해는 존재하고(무수히 많다), 5.2–4 노트 Example 2가 그 예다.
[헷갈리기 쉬운 점]
5.2–4 노트 연습문제 1-6)과 같은 문장이다. "최소제곱해이면 공식으로 쓸 수 있다"는 조건 없이 쓴 공식을 의심하자.`);

EXP("f22-13", R`[판단]
참.
[쓰는 개념]
닮음: 가역인 $M$이 있어 $B=M^{-1}AM$이면 $A$와 $B$는 닮았다 (4.5 노트 Similarity).
[왜 그런가]
$M=Q$로 두면 $Q^{-1}AQ=Q^{-1}(QR)Q=RQ=B$. 따라서 닮음이다.
[헷갈리기 쉬운 점]
이것이 고유값을 구하는 QR 알고리즘의 원리다. $A=QR$을 $RQ$로 바꿔도 닮음이라 고유값이 그대로 유지된다 (일반적인 지식 기준).`);

EXP("f22-14", R`[판단]
거짓.
[쓰는 개념]
대각화 가능 ⇔ 선형독립인 고유벡터 $n$개 (6.2–3 노트). 가역 ⇔ 0이 고유값이 아님. 둘은 서로 다른 조건이다.
[왜 그런가]
반례 $A=\begin{bmatrix}1&1\\0&1\end{bmatrix}$: $\det A=1$이라 가역이지만, 고유값 1(중근)의 고유공간 $\mathrm{Nul}(A-I)$가 1차원이라 고유벡터가 1개뿐 → 대각화 불가.
[헷갈리기 쉬운 점]
반대로 $\mathrm{diag}(0,1)$은 대각화 가능하지만 가역이 아니다. 가역성과 대각화 가능성은 서로 아무 관계가 없다.`);

EXP("f22-15", R`[판단]
참.
[쓰는 개념]
선형독립인 고유벡터 $n$개 ⇔ $A=PDP^{-1}$로 대각화 가능 (6.2–3 노트).
[왜 그런가]
$A^T=(PDP^{-1})^T=(P^{-1})^TD^TP^T=(P^T)^{-1}D\,P^T$. $Q=(P^T)^{-1}$로 두면 $A^T=QDQ^{-1}$이므로 $A^T$도 대각화 가능하고, $Q$의 열들이 $n$개의 독립인 고유벡터다.
[헷갈리기 쉬운 점]
$A$와 $A^T$는 고유값은 같지만 고유벡터는 보통 다르다. 그래도 "대각화 가능하다"는 성질은 함께 간다.`);

EXP("f22-16", R`[판단]
참.
[쓰는 개념]
Hermitian 행렬의 고유값은 모두 실수 (6.4 노트).
[왜 그런가]
$S\mathbf x=\lambda\mathbf x$이면 $(S+iI)\mathbf x=(\lambda+i)\mathbf x$. $\lambda$가 실수라 $\lambda+i$의 허수부는 1이므로 0이 될 수 없다. 0이 고유값이 아니면 가역이다.
[헷갈리기 쉬운 점]
$S+cI$의 고유값은 $\lambda+c$로 한꺼번에 이동한다. 이 성질을 쓰면 계산 없이 판단할 수 있다.`);

EXP("f22-17", R`[판단]
거짓.
[쓰는 개념]
거듭제곱법(6.5 노트): 수렴하는 것은 $A^k\mathbf x$ 자체가 아니라 그 **방향**, 또는 $A^k\mathbf x/\lambda_1^k$이다.
[왜 그런가]
$A=\mathrm{diag}(8,2)$, $\mathbf x=(1,1)$이면 $A^k\mathbf x=(8^k,2^k)$로 길이가 끝없이 커져 수렴하지 않는다. 방향만 $\mathbf e_1$ 쪽으로 맞춰진다.
[헷갈리기 쉬운 점]
그래서 실제 알고리즘은 매 단계 벡터를 가장 큰 성분으로 나눠(정규화) 크기를 유지한다.`);

EXP("f22-18", R`[판단]
참.
[쓰는 개념]
SVD $A=U\Sigma V^T$ (7.3 노트), $\det(AB)=\det A\det B$ (3.1–2 노트), 직교행렬의 행렬식은 $\pm1$.
[왜 그런가]
$\det A=\det U\cdot\det\Sigma\cdot\det V^T=(\pm1)(\sigma_1\cdots\sigma_n)(\pm1)$ → $|\det A|=\sigma_1\sigma_2\cdots\sigma_n$.
[헷갈리기 쉬운 점]
$\det A$는 고유값의 곱이기도 하다. 그래서 "고유값 곱의 절댓값 = 특이값의 곱"이지만, 고유값 하나하나가 특이값과 같은 것은 아니다.`);

EXP("f22-19", R`[판단]
참.
[쓰는 개념]
스칼라 삼중곱 $|\mathbf a\cdot(\mathbf b\times\mathbf c)|$ = 평행육면체의 부피, $\|\mathbf a\times\mathbf b\|$ = 평행사변형의 넓이 (8.1–2 노트).
[왜 그런가]
$\mathbf a,\mathbf b$는 평면 위의 벡터, $\mathbf c$는 평면 밖의 점 $P$로 가는 벡터다. 세 벡터로 만든 평행육면체의 부피를 밑면($\mathbf a,\mathbf b$의 평행사변형) 넓이로 나누면 높이, 즉 $P$와 평면 사이의 거리다. 순환 성질로 $\mathbf a\cdot(\mathbf b\times\mathbf c)=\mathbf c\cdot(\mathbf a\times\mathbf b)$라 어떤 순서로 써도 부피는 같다.
[헷갈리기 쉬운 점]
분모는 반드시 **평면 위** 두 벡터의 외적이어야 한다. $\|\mathbf b\times\mathbf c\|$로 나누면 다른 면을 밑면으로 잡은 셈이라 틀린다.`);

EXP("f22-20", R`[판단]
참.
[쓰는 개념]
등위곡면 $F=0$의 접평면: $\nabla F(P)\cdot(\mathbf x-P)=0$ (9.5 노트).
[왜 그런가]
1) $F=x^2+y^2-z^2$, $\nabla F=(2x_0,\ 2y_0,\ -2z_0)$
2) 접평면: $x_0(x-x_0)+y_0(y-y_0)-z_0(z-z_0)=0$
3) 정리하면 $x_0x+y_0y-z_0z=x_0^2+y_0^2-z_0^2=0$ (점이 뿔 위에 있으므로)
4) 상수항이 0이라 원점 $(0,0,0)$을 지난다
[헷갈리기 쉬운 점]
원점(꼭짓점)에서는 $\nabla F=\mathbf 0$이라 접평면이 정의되지 않는다. 그 점을 뺀 모든 점에서 성립한다.`);
})();
