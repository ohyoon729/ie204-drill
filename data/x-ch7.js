/* 7장 노트 개념·예제 — 단계별 해설 */
(function () {
EXP("c71-01", R`[판단]
참.
[쓰는 개념]
이차형식(quadratic form)의 계수행렬 (7.1–2 노트 p.1).
[왜 그런가]
$\mathbf x^TA\mathbf x$에서 $x_ix_j$ ($i\ne j$)의 계수는 $a_{ij}+a_{ji}$다. 대칭으로 잡으면 $a_{ij}=a_{ji}=$ (교차항 계수)$/2$. 예: $10x_1x_2$ → $a_{12}=a_{21}=5$.
[헷갈리기 쉬운 점]
$\begin{bmatrix}3&4\\6&2\end{bmatrix}$도 같은 식을 만들지만, 고유값·주축 분석을 하려면 대칭인 $\begin{bmatrix}3&5\\5&2\end{bmatrix}$를 쓴다. 교차항을 반으로 나누는 것을 잊는 게 단골 실수다.`);

EXP("c71-02", R`[판단]
거짓.
[쓰는 개념]
이차형식의 정의 (7.1–2 노트 p.1): 모든 항이 정확히 2차.
[왜 그런가]
$4x_1+5x_2$(1차항)과 $10$(상수항)이 있어서 $\mathbf x^TA\mathbf x$ 꼴로 쓸 수 없다.
[헷갈리기 쉬운 점]
"이차식"과 "이차형식"은 다르다. 이차형식은 $Q(c\mathbf x)=c^2Q(\mathbf x)$를 만족해야 한다.`);

EXP("c71-03", R`[판단]
참.
[쓰는 개념]
주축정리(Principal Axes Theorem) (7.1–2 노트 p.2).
[왜 그런가]
대칭 $A=PDP^T$ ($P$ 직교)이므로 $\mathbf x=P\mathbf y$를 넣으면 $\mathbf x^TA\mathbf x=\mathbf y^TP^TAP\mathbf y=\mathbf y^TD\mathbf y=\lambda_1y_1^2+\cdots+\lambda_ny_n^2$.
[헷갈리기 쉬운 점]
$P$의 열(정규직교 고유벡터)이 새 좌표축, 즉 주축이다. 기울어진 타원을 똑바로 세우는 회전이라고 보면 된다.`);

EXP("c71-04", R`[판단]
참.
[쓰는 개념]
Theorem 7.1 (7.1–2 노트 p.8).
[왜 그런가]
주축 좌표에서 $Q=\lambda_1y_1^2+\cdots+\lambda_ny_n^2$. 모든 $\lambda_i>0$이면 $\mathbf y\ne\mathbf 0$일 때 $Q>0$. 하나라도 $\lambda_i\le0$이면 그 축 방향 $\mathbf y=\mathbf e_i$에서 $Q\le0$.
[헷갈리기 쉬운 점]
모두 음수 → negative definite, 부호가 섞이면 indefinite, 0이 섞이고 나머지가 양수면 positive semidefinite.`);

EXP("c71-05", R`[판단]
거짓.
[쓰는 개념]
정부호 판정은 고유값으로 (7.1–2 노트 p.8 Example 4).
[왜 그런가]
노트 Example 4의 식은 모든 계수가 양수지만, 계수행렬 $\begin{bmatrix}3&2&0\\2&2&2\\0&2&1\end{bmatrix}$의 고유값은 $5,2,-1$이다. 음수 고유값이 있어 indefinite.
[헷갈리기 쉬운 점]
검산 방법: 합 $5+2-1=6=\mathrm{tr}A$, 곱 $-10=\det A$ ✓. 교차항이 크면 계수가 모두 양수여도 음수 방향이 생긴다.`);

EXP("c71-06", R`[판단]
참.
[쓰는 개념]
Definition 7.2, Theorem 7.2 (7.1–2 노트 p.9).
[왜 그런가]
semidefinite도 주축 좌표에서 보면 "모든 $\lambda_i\ge0$"과 같다. 주소행렬식(principal minor) 판정은 그것과 동치인 다른 표현이다.
[헷갈리기 쉬운 점]
semidefinite는 왼쪽 위부터의 leading minor만 보면 부족하고 **모든** principal minor를 봐야 한다. 예: $\mathrm{diag}(0,-1)$은 leading minor가 $0,0$이지만 음수 고유값이 있다.`);

EXP("c71-07", R`[판단]
참.
[쓰는 개념]
Theorem 7.3 (7.1–2 노트 p.12).
[왜 그런가]
$\|\mathbf x\|=1$이면 $\|\mathbf y\|=1$이고 $Q=\lambda_1y_1^2+\cdots+\lambda_ny_n^2$. $y_i^2$의 합이 1인 가중평균이라 가장 작은 $\lambda_n$과 가장 큰 $\lambda_1$ 사이에 있다.
[헷갈리기 쉬운 점]
최댓값은 $\lambda_1$의 단위 고유벡터에서, 최솟값은 $\lambda_n$의 단위 고유벡터에서 얻는다. 산업경영공학의 제약 최적화(PCA 첫 주성분 등)의 기본 꼴이다.`);

EXP("c71-08", R`[판단]
참.
[쓰는 개념]
제약조건 하 최대·최소 (7.1–2 노트, Theorem 7.4).
[왜 그런가]
$\mathbf x\perp\mathbf u_1$이면 주축 좌표에서 $y_1=0$이다. 그래서 $Q=\lambda_2y_2^2+\cdots+\lambda_ny_n^2\le\lambda_2$이고, $\mathbf x=\mathbf u_2$에서 등호.
[헷갈리기 쉬운 점]
2022·2023 기말 6번이 이 정리를 쓴다. "첫 번째 축을 막으면 다음 최댓값은 두 번째 고유값".`);

EXP("c71-09", R`[판단]
참.
[쓰는 개념]
스펙트럼 정리 (6.4 노트 p.5 Theorem 6.5, p.8 Theorem 6.10).
[왜 그런가]
대칭이면 ① 고유값이 모두 실수 ② 서로 다른 고유값의 고유벡터가 직교 ③ 중복 고유값에서도 고유공간 차원이 충분하다. 그래서 정규직교 고유벡터로 $A=QDQ^T$.
[헷갈리기 쉬운 점]
역도 성립한다: $A=QDQ^T$면 $A^T=QD^TQ^T=A$라 대칭이다.`);

EXP("p71-01", R`[무엇을 묻나]
이차형식의 대칭 계수행렬.
[쓰는 개념]
대각 = $x_i^2$의 계수, 비대각 = $x_ix_j$ 계수의 절반 (7.1–2 노트 p.2 Example 1).
[풀이]
1) 대각: $x_1^2,x_2^2,x_3^2$의 계수 → $1,1,1$
2) 비대각: $2x_1x_2,\ 2x_1x_3,\ 2x_2x_3$ → 절반씩 $a_{ij}=a_{ji}=1$
3) 모든 성분이 1인 행렬. 참고로 $Q=(x_1+x_2+x_3)^2$이라 고유값 $3,0,0$ → positive semidefinite
[오답이 왜 틀렸나]
비대각이 2인 행렬은 절반으로 나누지 않아 $4x_ix_j$를 만든다. 상삼각 행렬은 같은 식을 만들지만 대칭이 아니라 계수행렬로 쓰지 않는다. 단위행렬은 교차항을 빼먹은 것이다.`);

EXP("p71-02", R`[무엇을 묻나]
교차항이 있는 이차곡선의 모양.
[쓰는 개념]
주축정리로 교차항을 없애고, 고유값의 부호로 모양을 판정 (7.1–2 노트 p.3 Example 2).
[풀이]
1) $A=\begin{bmatrix}5&-2\\-2&5\end{bmatrix}$ ($-4$의 절반)
2) 고유값: 합 10, 곱 21 → $3,\ 7$. 고유벡터 $(1,1)$, $(-1,1)$
3) 주축 좌표에서 $3y_1^2+7y_2^2=63$ → $\dfrac{y_1^2}{21}+\dfrac{y_2^2}{9}=1$
4) 두 고유값이 모두 양수이고 서로 다르므로 45° 기울어진 타원
[오답이 왜 틀렸나]
쌍곡선은 고유값 부호가 다를 때, 원은 두 고유값이 같을 때, 두 직선은 고유값 0이 있는 퇴화된 경우다.`);

EXP("p71-03", R`[무엇을 묻나]
이차형식의 정부호 판정.
[쓰는 개념]
Theorem 7.1: 고유값의 부호로 판정 (7.1–2 노트 p.8 Example 4).
[풀이]
1) 고유값 $5,\ 2,\ -1$
2) 양수와 음수가 섞여 있다 → indefinite
3) 예: $\lambda=-1$의 고유벡터 방향으로 가면 $Q<0$
[오답이 왜 틀렸나]
positive definite·semidefinite는 음수 고유값이 없어야 하고, negative definite는 모두 음수여야 한다. 계수가 모두 양수라 positive처럼 "보이는" 함정이다.`);

EXP("p71-04", R`[무엇을 묻나]
단위구 위에서 이차형식의 최대·최소.
[쓰는 개념]
Theorem 7.3: 최대 = 가장 큰 고유값, 최소 = 가장 작은 고유값 (7.1–2 노트 p.10 Example 1).
[풀이]
1) 이미 대각형이라 고유값은 $9,4,3$
2) $Q\le9(x_1^2+x_2^2+x_3^2)=9$, $\mathbf x=\mathbf e_1$에서 달성
3) $Q\ge3(x_1^2+x_2^2+x_3^2)=3$, $\mathbf x=\mathbf e_3$에서 달성
[오답이 왜 틀렸나]
$(16,0)$은 계수를 모두 더한 것과 원점 값, $(9,0)$은 최솟값을 원점에서 잰 것(단위벡터 조건 위반), $(3,9)$는 순서가 바뀐 것이다.`);

EXP("p71-05", R`[무엇을 묻나]
$2\times2$ 이차형식의 정부호 판정.
[쓰는 개념]
Theorem 7.1 (7.1–2 노트 p.8).
[풀이]
1) $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$
2) 고유값: 합 4, 곱 3 → $3,\ 1$ 모두 양수
3) positive definite. 다른 확인: $a_{11}=2>0$, $\det A=3>0$
[오답이 왜 틀렸나]
indefinite·negative definite는 음수 고유값이 있어야 하고, "semidefinite이지만 definite 아님"은 고유값 0이 있어야 한다.`);

EXP("c73-01", R`[판단]
참.
[쓰는 개념]
특이값(singular value)의 정의 (7.3 노트 p.3 Example 7.2).
[왜 그런가]
$A^TA$는 대칭이고 $\mathbf x^TA^TA\mathbf x=\|A\mathbf x\|^2\ge0$이라 positive semidefinite다. 그래서 고유값이 모두 0 이상이고 제곱근을 취할 수 있다: $\sigma_i=\sqrt{\lambda_i}=\|A\mathbf v_i\|$.
[헷갈리기 쉬운 점]
$A$가 직사각이어도 $A^TA$는 정사각이라 항상 계산할 수 있다.`);

EXP("c73-02", R`[판단]
참.
[쓰는 개념]
특이값과 최대 늘림 (7.3 노트 p.2–3 Example 7.1–7.2).
[왜 그런가]
$\|A\mathbf x\|^2=\mathbf x^T(A^TA)\mathbf x$. 이차형식 최댓값 정리(Theorem 7.3)에 의해 단위벡터에서 최댓값은 $\lambda_1$이고, 제곱근을 취하면 $\sigma_1$ ($\mathbf x=\mathbf v_1$).
[헷갈리기 쉬운 점]
기하: $A$는 단위구를 타원(체)으로 보내고, 가장 긴 반축의 길이가 $\sigma_1$이다.`);

EXP("c73-03", R`[판단]
참.
[쓰는 개념]
Theorem 7.1 (7.3 노트 p.4).
[왜 그런가]
$(A\mathbf v_i)^T(A\mathbf v_j)=\mathbf v_i^TA^TA\mathbf v_j=\lambda_j\mathbf v_i^T\mathbf v_j=0$ ($i\ne j$)이라 직교. $i\le r$이면 길이 $\sigma_i>0$, $i>r$이면 $A\mathbf v_i=\mathbf 0$. 그래서 $\mathrm{Col}A$는 $r$개의 직교벡터로 생성된다.
[헷갈리기 쉬운 점]
rank = 0이 아닌 특이값의 개수 (2024 기말 7번 ②).`);

EXP("c73-04", R`[판단]
참.
[쓰는 개념]
Theorem 7.2 특이값 분해(SVD) (7.3 노트 p.5).
[왜 그런가]
$A^TA$의 정규직교 고유벡터로 $V$, $\mathbf u_i=A\mathbf v_i/\sigma_i$로 $U$의 앞부분을 만들고 나머지를 정규직교로 채우면 언제나 $A=U\Sigma V^T$가 된다.
[헷갈리기 쉬운 점]
$\Sigma$는 $A$와 같은 $m\times n$ 크기다. 대각화가 안 되는 행렬, 정사각이 아닌 행렬도 SVD는 항상 있다.`);

EXP("c73-05", R`[판단]
참.
[쓰는 개념]
SVD와 네 기본 부분공간 (7.3 노트 p.8 Figure 2).
[왜 그런가]
$i>r$이면 $A\mathbf v_i=\mathbf 0$ → $\mathbf v_{r+1},\dots,\mathbf v_n\in\mathrm{Nul}A$. 그 직교여공간 $\mathrm{Row}A$의 기저가 $\mathbf v_1,\dots,\mathbf v_r$이다 (5.1 노트 $(\mathrm{Row}A)^\perp=\mathrm{Nul}A$).
[헷갈리기 쉬운 점]
$U$ 쪽: $\mathbf u_1..\mathbf u_r$ → $\mathrm{Col}A$, $\mathbf u_{r+1}..\mathbf u_m$ → $\mathrm{Nul}A^T$. $V$는 정의역($\mathbb R^n$), $U$는 공역($\mathbb R^m$) 쪽이다.`);

EXP("c73-06", R`[판단]
참.
[쓰는 개념]
Remark 7.1 (7.3 노트 p.7).
[왜 그런가]
positive definite 대칭이면 $A^TA=A^2$의 고유값은 $\lambda_i^2$이고 $\sigma_i=|\lambda_i|=\lambda_i$. 고유벡터도 같아 $U=V=Q$, $\Sigma=\Lambda$.
[헷갈리기 쉬운 점]
음수 고유값이 있는 대칭행렬은 $\Sigma$에 절댓값이 들어가고, 부호는 $U$나 $V$의 열 부호로 옮겨진다 (c73-07).`);

EXP("c73-07", R`[판단]
거짓. 특이값은 고유값의 **절댓값**이다.
[쓰는 개념]
Remark 7.1 (7.3 노트 p.7).
[왜 그런가]
특이값은 정의상 0 이상이다. 예: $\mathrm{diag}(-2,1)$의 고유값은 $-2,1$이지만 $A^TA=\mathrm{diag}(4,1)$이라 특이값은 $2,1$.
[헷갈리기 쉬운 점]
음수 고유값이 없는(positive semidefinite) 대칭행렬일 때만 둘이 같다.`);

EXP("p73-01", R`[무엇을 묻나]
$A^TA$의 고유값에서 특이값과 rank 구하기.
[쓰는 개념]
$\sigma_i=\sqrt{\lambda_i(A^TA)}$, rank = 양의 특이값 수 (7.3 노트 p.3 Example 7.2, Theorem 7.1).
[풀이]
1) $\sqrt{360}=\sqrt{36\cdot10}=6\sqrt{10}$
2) $\sqrt{90}=\sqrt{9\cdot10}=3\sqrt{10}$, $\sqrt0=0$
3) 양의 특이값 2개 → rank 2
[오답이 왜 틀렸나]
$360,90,0$은 제곱근을 빼먹은 $A^TA$의 고유값이다. rank 3은 $2\times3$ 행렬에서 불가능(rank ≤ 2). rank 1은 양의 특이값 개수를 잘못 센 것이다.`);

EXP("p73-02", R`[무엇을 묻나]
$3\times2$ 행렬의 특이값.
[쓰는 개념]
$A^TA$의 고유값 → 제곱근 (7.3 노트 p.9 Example 7.7).
[풀이]
1) $A^TA=\begin{bmatrix}9&-9\\-9&9\end{bmatrix}$
2) 고유값: 합 18, 곱 0 → $18,\ 0$
3) 특이값 $\sqrt{18}=3\sqrt2$, $0$
4) 참고: $\mathbf v_1=\frac1{\sqrt2}(1,-1)$, $\mathbf u_1=A\mathbf v_1/\sigma_1=\frac13(1,-2,2)$
[오답이 왜 틀렸나]
$18,0$은 제곱근 전 값이다. $3,3$이나 $\sqrt{18},\sqrt{18}$은 양의 특이값이 2개라 rank 2를 뜻하는데, 2열 $=-$1열이라 rank는 1이다.`);

EXP("p73-03", R`[무엇을 묻나]
$\|A\mathbf x\|$를 최대로 만드는 단위벡터.
[쓰는 개념]
$\|A\mathbf x\|^2=\mathbf x^T(A^TA)\mathbf x$에 Theorem 7.3 적용 (7.3 노트 p.2 Example 7.1).
[풀이]
1) 최대화할 이차형식의 행렬은 $A^TA$
2) 단위벡터에서 최댓값은 $A^TA$의 가장 큰 고유값 $\lambda_1$, 그 단위 고유벡터 $\mathbf v_1$에서 달성
3) 최댓값 $\|A\mathbf v_1\|=\sqrt{\lambda_1}=\sigma_1$
[오답이 왜 틀렸나]
$A$는 직사각일 수 있어 고유값이 없을 수 있다. $AA^T$의 가장 작은 고유값은 최소 쪽, 첫 열 정규화는 근거가 없다.`);

EXP("p73-04", R`[무엇을 묻나]
정사각행렬의 특이값의 곱.
[쓰는 개념]
$\sigma_1\cdots\sigma_n=|\det A|$ (일반적인 지식 기준: $\det(A^TA)=(\det A)^2=\prod\sigma_i^2$).
[풀이]
1) $\det A=15-0=15$ → $\sigma_1\sigma_2=15$
2) 직접 확인: $A^TA=\begin{bmatrix}25&20\\20&25\end{bmatrix}$, 고유값 $45,5$
3) $\sigma=3\sqrt5,\ \sqrt5$, 곱 $\sqrt{225}=15$ ✓
[오답이 왜 틀렸나]
$225=\det(A^TA)$는 제곱근 전 값, $50$은 $A^TA$의 대각합, $8$은 $A$의 대각합이다.`);
})();
