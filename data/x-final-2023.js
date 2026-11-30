/* 2023 기말 — 단계별 해설 */
(function () {
EXP("f23-01", R`[무엇을 묻나]
오차 $\|A\mathbf x-\mathbf b\|$가 똑같이 $\sqrt{24}$인 두 후보 $\mathbf u,\mathbf v$ 중 최소제곱해가 될 수 있는 것.
[쓰는 개념]
최소제곱해 $\hat{\mathbf x}$는 $A\hat{\mathbf x}=\hat{\mathbf b}$(= $\mathbf b$를 $\mathrm{Col}A$에 정사영한 점)를 만족하고, 최적 근사 정리(5.1 노트 Theorem 5.6)에 의해 $\mathrm{Col}A$에서 $\mathbf b$에 가장 가까운 점은 **하나뿐**이다.
[풀이]
1) $A\mathbf u=(3,8,2)$, $A\mathbf v=(7,2,8)$ → 서로 다른 점
2) 두 점 모두 $\mathbf b$까지 거리가 $\sqrt{24}$
3) 만약 $\mathbf u$가 최소제곱해라면 $\sqrt{24}$가 최소 거리이고, 같은 거리인 $A\mathbf v$도 가장 가까운 점이 된다 → 가장 가까운 점이 둘이 되어 유일성에 모순
4) $\mathbf v$도 같은 이유로 안 된다 → 둘 다 최소제곱해가 아니다
[오답이 왜 틀렸나]
"둘 다 가능"은 거리만 같으면 둘 다 최소라고 착각한 것이다. "하나만 가능"은 근거 없이 하나를 고른 것으로, 두 후보가 대칭적인 조건이라 하나만 될 이유가 없다.`);

EXP("f23-02", R`[무엇을 묻나]
$\mathbf b$를 세 직선 각각에 사영한 벡터들의 합.
[쓰는 개념]
Theorem 5.3 (5.1 노트): $\{\mathbf a_1,\mathbf a_2,\mathbf a_3\}$가 직교기저이면 $\mathbf b=\sum\frac{\mathbf b\cdot\mathbf a_i}{\mathbf a_i\cdot\mathbf a_i}\mathbf a_i$, 그리고 각 항이 바로 $\mathbf a_i$ 방향 사영 $\mathbf p_i$다.
[풀이]
1) 직교 확인: $\mathbf a_1\cdot\mathbf a_2=-2+4-2=0$, $\mathbf a_1\cdot\mathbf a_3=-2-2+4=0$, $\mathbf a_2\cdot\mathbf a_3=4-2-2=0$ ✓
2) 서로 직교인 0이 아닌 벡터 3개 → $\mathbb R^3$의 직교기저
3) 따라서 $\mathbf p_1+\mathbf p_2+\mathbf p_3=\mathbf b=(1,2,3)$, 계산할 필요 없음
[오답이 왜 틀렸나]
$(0,0,0)$은 사영들이 서로 상쇄된다고 착각한 것, $(3,3,3)$은 성분을 더하는 실수, $\frac19(1,2,3)$은 $\mathbf a_i\cdot\mathbf a_i=9$로 한 번 더 나눈 실수다.`);

EXP("f23-03", R`[무엇을 묻나]
랭크 1 행렬 $A=\mathbf u\mathbf v^T$의 고유값.
[쓰는 개념]
고유값의 정의 $A\mathbf x=\lambda\mathbf x$, 고유값의 합 = trace (6.1 노트). 랭크가 1이면 $\dim\mathrm{Nul}A=2$라 0이 고유값으로 (적어도) 두 번 나온다.
[풀이]
1) $A\mathbf u=\mathbf u(\mathbf v^T\mathbf u)$이고 $\mathbf v^T\mathbf u=-2+15-3=10$ → $A\mathbf u=10\mathbf u$, 고유값 10
2) $\mathbf v$에 수직인 벡터 $\mathbf x$는 $A\mathbf x=\mathbf u(\mathbf v^T\mathbf x)=\mathbf 0$ → 그런 독립 벡터가 2개 → 고유값 0, 0
3) 검산: $10+0+0=\mathrm{tr}A=(2)(-1)+(3)(5)+(1)(-3)=10$ ✓
[오답이 왜 틀렸나]
$2,15,-3$은 대각성분($u_iv_i$)을 고유값으로 착각한 것(삼각행렬이 아니다), $10,10,0$은 랭크 1인데 0이 아닌 고유값을 둘로 센 것, $35$는 $\mathbf v\cdot\mathbf v$를 쓴 것이다.`);

EXP("f23-04", R`[무엇을 묻나]
$Q$가 주어졌을 때 QR 분해로 최소제곱해 구하기.
[쓰는 개념]
Theorem 5.6 (5.5–6 노트): $\hat{\mathbf x}$는 $R\mathbf x=Q^T\mathbf b$를 후진대입으로 풀면 된다. $R=Q^TA$.
[풀이]
1) $R=Q^TA$: $r_{11}=\frac{4+4+1}{3}=3$, $r_{12}=\frac{6+8+1}{3}=5$, $r_{22}=\frac{-3+8-2}{3}=1$ → $R=\begin{bmatrix}3&5\\0&1\end{bmatrix}$
2) $Q^T\mathbf b=\left(\frac{14+6+1}{3},\ \frac{-7+6-2}{3}\right)=(7,\ -1)$
3) 아래 행부터: $x_2=-1$
4) $3x_1+5(-1)=7$ → $x_1=4$
[오답이 왜 틀렸나]
$(7,-1)$은 $Q^T\mathbf b$에서 멈춘 값, $(-1,4)$는 성분 순서를 바꾼 값, $(2,1)$은 후진대입 중 $r_{12}x_2$ 항의 부호를 틀린 값이다.`);

EXP("f23-05", R`[무엇을 묻나]
"앞 두 수의 평균" 점화식의 극한.
[쓰는 개념]
$\mathbf u_k=(G_{k+1},G_k)$로 두면 $\mathbf u_{k+1}=A\mathbf u_k$, $A=\begin{bmatrix}1/2&1/2\\1&0\end{bmatrix}$. 초기벡터를 고유벡터로 나누면 $A^k\mathbf u_0=c_1\lambda_1^k\mathbf x_1+c_2\lambda_2^k\mathbf x_2$ (6.2–3 노트).
[풀이]
1) 특성방정식 $\lambda^2-\frac12\lambda-\frac12=0$ → $\lambda_1=1$, $\lambda_2=-\frac12$
2) 고유벡터: $\mathbf x_1=(1,1)$, $\mathbf x_2=(1,-2)$
3) $\mathbf u_0=(1,0)=c_1(1,1)+c_2(1,-2)$ → $c_1=\frac23$, $c_2=\frac13$
4) $(-\frac12)^k\to0$이므로 $\mathbf u_k\to\frac23(1,1)$ → 극한 $\frac23$
[오답이 왜 틀렸나]
$1/2$은 "0과 1의 평균"이라고 직관만으로 고른 값이다. 실제로는 $G_2=\frac12$, $G_3=\frac34$, $G_4=\frac58$처럼 진동하며 $\frac23$으로 간다. $1/3$은 $c_2$를 답으로 쓴 것, "발산"은 고유값 $-\frac12$의 절댓값이 1보다 작다는 점을 놓친 것이다.`);

EXP("f23-06", R`[무엇을 묻나]
가장 큰 고유벡터 $\mathbf v_1$에 수직이라는 제약까지 붙었을 때 $Q$의 최댓값.
[쓰는 개념]
Theorem 7.4 (7.1–2 노트): $\mathbf x^T\mathbf x=1$, $\mathbf x\perp\mathbf v_1$에서 $\mathbf x^TA\mathbf x$의 최댓값은 두 번째로 큰 고유값 $\lambda_2$.
[풀이]
1) $A=\begin{bmatrix}3&3&1\\3&3&1\\1&1&5\end{bmatrix}$ (교차항 계수의 절반)
2) 1행 = 2행이라 $\det A=0$ → 고유값 하나는 0
3) 고유값의 합 $=\mathrm{tr}A=11$ → $7+\lambda_2+0=11$ → $\lambda_2=4$
4) 따라서 최댓값은 4
[오답이 왜 틀렸나]
$0$은 가장 작은 고유값(최솟값), $5$는 대각성분 $a_{33}$, $11$은 trace다.`);

EXP("f23-07", R`[무엇을 묻나]
$2\times3$ 행렬의 두 특이값의 합.
[쓰는 개념]
특이값 = $AA^T$(또는 $A^TA$) 고유값의 제곱근 (7.3 노트). 작은 쪽인 $AA^T$($2\times2$)로 계산하면 편하다.
[풀이]
1) $AA^T=\begin{bmatrix}17&8\\8&17\end{bmatrix}$
2) 고유값 $17\pm8=25,\ 9$
3) 특이값 $\sigma_1=5$, $\sigma_2=3$ → 합 8
[오답이 왜 틀렸나]
$34$는 고유값의 합($\sigma_1^2+\sigma_2^2$), $\sqrt{34}$는 그 제곱근을 한 번에 취한 값, $25$는 가장 큰 고유값이다. 특이값은 고유값 하나하나의 제곱근이다.`);

EXP("f23-08", R`[무엇을 묻나]
로그나선의 곡률이 가장 큰 곳과 그 값.
[쓰는 개념]
Theorem 9.3 (9.1–4 노트): $\kappa=\dfrac{\|\mathbf r'\times\mathbf r''\|}{\|\mathbf r'\|^3}$.
[풀이]
1) $\mathbf r'=e^t(\cos t-\sin t,\ \cos t+\sin t,\ 0)$, $\|\mathbf r'\|=\sqrt2\,e^t$
2) $\mathbf r''=2e^t(-\sin t,\ \cos t,\ 0)$
3) $\mathbf r'\times\mathbf r''=(0,0,2e^{2t})$ → 크기 $2e^{2t}$
4) $\kappa(t)=\dfrac{2e^{2t}}{2\sqrt2\,e^{3t}}=\dfrac{1}{\sqrt2\,e^t}$ → $t$가 커질수록 감소
5) 최댓값은 $t=0$에서 $\dfrac1{\sqrt2}=\dfrac{\sqrt2}{2}$
[오답이 왜 틀렸나]
$t=0$에서 분모 $\|\mathbf r'\|^3=(\sqrt2)^3=2\sqrt2$를 $\sqrt2$로 쓰면 $\sqrt2$, $2$로 쓰면 $1$이 나온다. $\frac{1}{\sqrt2e^{10}}$은 반대로 최솟값($t=10$)이다.`);

EXP("f23-09", R`[무엇을 묻나]
곡면 위 아무 점에서 그은 접평면의 세 절편의 합.
[쓰는 개념]
등위곡면 $F=c$의 접평면: $\nabla F(P)\cdot(\mathbf x-P)=0$ (9.5 노트).
[풀이]
1) $F=\sqrt x+\sqrt y+\sqrt z$, $\nabla F=\left(\frac{1}{2\sqrt{x_0}},\frac{1}{2\sqrt{y_0}},\frac{1}{2\sqrt{z_0}}\right)$
2) 접평면에 2를 곱해 정리: $\frac{x}{\sqrt{x_0}}+\frac{y}{\sqrt{y_0}}+\frac{z}{\sqrt{z_0}}=\sqrt{x_0}+\sqrt{y_0}+\sqrt{z_0}=5$
3) $x$절편: $y=z=0$ 대입 → $x=5\sqrt{x_0}$. 마찬가지로 $5\sqrt{y_0}$, $5\sqrt{z_0}$
4) 합 $=5(\sqrt{x_0}+\sqrt{y_0}+\sqrt{z_0})=5\cdot5=25$
[오답이 왜 틀렸나]
"접점에 따라 다르다"는 마지막에 곡면의 식 $\sqrt{x_0}+\sqrt{y_0}+\sqrt{z_0}=5$를 다시 쓸 수 있다는 점을 놓친 것, $5$와 $15$는 절편 계산에서 계수 5를 빠뜨리거나 중간값을 답으로 쓴 것이다.`);

EXP("f23-11", R`[판단]
거짓.
[쓰는 개념]
사영행렬은 $P^2=P$ (5.2–4 노트 Theorem 5.4). $P_1+P_2$가 사영행렬이려면 $P_1P_2+P_2P_1=0$이어야 하고, 그건 두 직선이 수직일 때다.
[왜 그런가]
$\mathbf a_1\cdot\mathbf a_2=1\ne0$이라 수직이 아니다. $P_1=\begin{bmatrix}1&0\\0&0\end{bmatrix}$, $P_2=\frac12\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$이면 $P_1P_2=\frac12\begin{bmatrix}1&-1\\0&0\end{bmatrix}\ne0$ → $(P_1+P_2)^2\ne P_1+P_2$.
[헷갈리기 쉬운 점]
2024 기말 14번은 $\mathbf a_1\perp\mathbf a_2$라서 참이었다. 문제의 핵심은 언제나 "두 방향이 직교하는가"다.`);

EXP("f23-12", R`[판단]
참.
[쓰는 개념]
$\mathrm{Nul}A=(\mathrm{Row}A)^\perp$ (5.1 노트), 직교분해 정리(Theorem 5.4)로 $\mathbf x=\mathbf p+\mathbf u$ ($\mathbf p\in\mathrm{Row}A$, $\mathbf u\in\mathrm{Nul}A$)로 유일하게 나뉜다.
[왜 그런가]
1) 존재: 해 $\mathbf x$를 나누면 $A\mathbf p=A\mathbf x-A\mathbf u=\mathbf b$ → $\mathbf p$도 해이고 행공간에 있다.
2) 유일: 행공간에 있는 해가 $\mathbf p,\mathbf p_1$ 둘이면 $\mathbf p-\mathbf p_1$은 행공간에도, $A(\mathbf p-\mathbf p_1)=\mathbf 0$이라 영공간에도 있다. 둘의 교집합은 $\{\mathbf 0\}$ → $\mathbf p=\mathbf p_1$.
[헷갈리기 쉬운 점]
해 전체는 "행공간의 해 하나 + 영공간 전체"라는 모양이다. 해가 무수히 많아도 그중 행공간 성분은 하나로 고정된다.`);

EXP("f23-13", R`[판단]
참.
[쓰는 개념]
최소제곱해 = 정규방정식의 해 (5.2–4 노트 Theorem 5.1). 열이 종속이면 해가 무수히 많다 (Example 2).
[왜 그런가]
1) $A=\begin{bmatrix}1&1\\1&1\end{bmatrix}$, $\mathbf b=(2,4)$
2) 정규방정식: $\begin{bmatrix}2&2\\2&2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}6\\6\end{bmatrix}$ → $x+y=3$
3) 직선 $x+y=3$은 평행한 두 직선 $x+y=2$, $x+y=4$의 정확히 가운데라 두 직선까지 거리가 같다.
[헷갈리기 쉬운 점]
모순인 두 식 $x+y=2$, $x+y=4$의 "평균"인 $x+y=3$이 답이 된다. 최소제곱은 오차 $(x+y-2)^2+(x+y-4)^2$을 줄이는 것이라 가운데가 최적이다.`);

EXP("f23-14", R`[판단]
참.
[쓰는 개념]
QR 분해(5.5–6 노트 Theorem 5.5): $Q$의 열은 $\mathrm{Col}A$의 정규직교기저이고, $R$은 가역이다.
[왜 그런가]
1) $A\mathbf x=Q(R\mathbf x)$ → $A$의 열공간의 벡터는 모두 $Q$의 열공간에 있다.
2) $R$이 가역이라 $Q=AR^{-1}$ → $Q\mathbf x=A(R^{-1}\mathbf x)$ → 반대 방향도 포함된다.
3) 양쪽으로 포함되므로 $\mathrm{Col}A=\mathrm{Col}Q$.
[헷갈리기 쉬운 점]
일반적으로 $\mathrm{Col}(AB)\subset\mathrm{Col}A$이고, 곱하는 행렬이 가역일 때만 등호다 (4.1–2 노트 Lemma 4.1). 여기서는 $R$의 가역성이 핵심이다.`);

EXP("f23-15", R`[판단]
거짓.
[쓰는 개념]
고유값은 $\det(A-\lambda I)=0$의 근 (6.1 노트). 행 연산은 해집합(영공간)은 보존하지만 고유값은 보존하지 않는다.
[왜 그런가]
반례: $A=\begin{bmatrix}2&1\\-1&0\end{bmatrix}$의 특성방정식은 $(\lambda-1)^2=0$이라 고유값은 1(중근). $R_2+\frac12R_1$로 행 교체하면 $\begin{bmatrix}2&1\\0&0.5\end{bmatrix}$가 되고, 이 삼각행렬의 고유값은 $2,\ 0.5$다.
[헷갈리기 쉬운 점]
행 교체는 **행렬식**은 바꾸지 않지만 고유값은 바꾼다. 고유값을 구할 때 행축약부터 하면 안 된다.`);

EXP("f23-16", R`[판단]
거짓.
[쓰는 개념]
대각화 가능 ⇔ 고유공간 차원의 합 $=n$ (6.2–3 노트). 서로 다른 고유값마다 고유공간은 최소 1차원이다.
[왜 그런가]
고유값 3개 중 하나의 고유공간이 2차원이고, 나머지 두 개는 각각 최소 1차원 → $2+1+1=4=n$. 독립인 고유벡터가 4개 생기므로 오히려 대각화가 **가능**하다.
[헷갈리기 쉬운 점]
중근이 있다고 대각화가 안 되는 게 아니다. 중근의 고유공간이 중복도만큼 넓으면 된다.`);

EXP("f23-17", R`[판단]
거짓 (수렴한다).
[쓰는 개념]
$\mathbf x_k=A^k\mathbf x_0=\sum c_i\lambda_i^k\mathbf v_i$. 모든 $|\lambda_i|<1$이면 $\mathbf 0$으로 수렴 (6.2–3 노트 동적계).
[왜 그런가]
1) $\det(A-\lambda I)=(0.4-\lambda)(1.2-\lambda)+0.15=\lambda^2-1.6\lambda+0.63$
2) $=(\lambda-0.9)(\lambda-0.7)$ → 고유값 $0.9,\ 0.7$
3) 둘 다 절댓값 1 미만 → $\mathbf x_k\to\mathbf 0$
[헷갈리기 쉬운 점]
성분 $1.2$가 1보다 크다고 발산한다고 판단하면 안 된다. 수렴 여부는 성분이 아니라 고유값의 크기로 정해진다.`);

EXP("f23-18", R`[판단]
참.
[쓰는 개념]
Hermitian 행렬: $H^*=\bar H^T=H$ (6.4 노트).
[왜 그런가]
1) $(A+iB)^*=A^T-iB^T$. 이것이 $A+iB$와 같으려면 실수부·허수부를 비교해 $A^T=A$, $B^T=-B$
2) 블록행렬을 전치하면 $\begin{bmatrix}A&-B\\B&A\end{bmatrix}^T=\begin{bmatrix}A^T&B^T\\-B^T&A^T\end{bmatrix}=\begin{bmatrix}A&-B\\B&A\end{bmatrix}$
3) 자기 자신과 같으므로 대칭
[헷갈리기 쉬운 점]
블록행렬의 전치는 블록 위치도 바꾸고(대각선 기준) 각 블록도 전치한다. 둘 중 하나만 하면 틀린다.`);

EXP("f23-19", R`[판단]
거짓 (부호가 틀렸다).
[쓰는 개념]
$\|\mathbf a\times\mathbf b\|=\|\mathbf a\|\|\mathbf b\|\sin\theta$, $\mathbf a\cdot\mathbf b=\|\mathbf a\|\|\mathbf b\|\cos\theta$ (8.1–2 노트).
[왜 그런가]
$\|\mathbf a\times\mathbf b\|^2=\|\mathbf a\|^2\|\mathbf b\|^2\sin^2\theta=\|\mathbf a\|^2\|\mathbf b\|^2(1-\cos^2\theta)=\|\mathbf a\|^2\|\mathbf b\|^2-(\mathbf a\cdot\mathbf b)^2$. 더하기가 아니라 빼기다.
[헷갈리기 쉬운 점]
간단한 검사: $\mathbf a=\mathbf b$이면 좌변은 0인데 문제의 식은 $2\|\mathbf a\|^4$이 된다.`);

EXP("f23-20", R`[판단]
참.
[쓰는 개념]
SVD $A=U\Sigma V^T$에서 $U,V$는 직교행렬, $\Sigma$에 특이값 (7.3 노트). 직교행렬끼리의 곱도 직교행렬이다.
[왜 그런가]
$PA=(PU)\Sigma V^T$이고 $PU$는 직교행렬이므로 이것이 그대로 $PA$의 SVD다. $\Sigma$가 같으니 특이값도 같다. ($(PA)^T(PA)=A^TP^TPA=A^TA$로 봐도 된다.)
[헷갈리기 쉬운 점]
직교행렬은 길이와 각도를 보존하는 회전·반사라서, 곱해도 "얼마나 늘이는가"(특이값)는 그대로다.`);
})();
