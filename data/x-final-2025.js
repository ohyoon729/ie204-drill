/* 2025 기말 — 단계별 해설 */
(function () {
EXP("f25-01", R`[판단]
참.
[쓰는 개념]
정리 4.9 (4.3–4 노트): 해가 존재할 때 $\mathrm{rank}A=n$이면 해가 유일, $\mathrm{rank}A<n$이면 무수히 많다. 랭크 정리: 자유변수 개수 $=n-\mathrm{rank}A$.
[왜 그런가]
$\mathrm{rank}A\le\min(m,n)=m<n$이므로 $\mathrm{rank}A<n$이 항상 성립한다. 자유변수가 $n-r\ge1$개 생기고, 해가 있다고 했으니 그 해에 영공간 벡터를 얼마든지 더할 수 있어 해가 무수히 많다.
[헷갈리기 쉬운 점]
"$m<n$이면 해가 무수히 많다"는 해가 **존재할 때만** 맞다. 해가 아예 없는 경우도 있다.`);

EXP("f25-02", R`[판단]
거짓.
[쓰는 개념]
정리 4.9 (4.3–4 노트): 해가 무수히 많으려면 $\mathrm{rank}A<n$(열 수보다 작음)이어야 한다. $\mathrm{rank}A<m$(행 수보다 작음)은 해의 개수와 상관이 없다.
[왜 그런가]
반례: $A=\begin{bmatrix}1\\0\end{bmatrix}$ ($m=2>n=1$), $\mathbf b=\begin{bmatrix}1\\0\end{bmatrix}$. $\mathrm{rank}A=1<2=m$이지만 $\mathrm{rank}A=1=n$이라 자유변수가 없어 해는 $x=1$ 하나뿐이다.
[헷갈리기 쉬운 점]
해의 개수는 **열 수 $n$**과 랭크를 비교한다. 행 수 $m$과의 비교는 "모든 $\mathbf b$에 대해 해가 있는가"를 판정할 때 쓴다.`);

EXP("f25-03", R`[판단]
참.
[쓰는 개념]
정리 5.3 (5.2–4 노트): 최소제곱해가 유일 ⇔ $A$의 열이 선형독립 ⇔ $A^TA$가 가역.
[왜 그런가]
열이 독립이면 $A^TA$가 가역이라 정규방정식 $A^TA\mathbf x=A^T\mathbf b$의 해가 $\hat{\mathbf x}=(A^TA)^{-1}A^T\mathbf b$ 하나뿐이다.
[헷갈리기 쉬운 점]
열이 종속이면 최소제곱해는 무수히 많지만, 그 해들이 만드는 $A\hat{\mathbf x}=\hat{\mathbf b}$는 여전히 하나다.`);

EXP("f25-04", R`[판단]
참.
[쓰는 개념]
최소제곱해의 정의 (5.2–4 노트 Definition 5.1): 모든 $\mathbf x$에 대해 $\|\mathbf b-A\hat{\mathbf x}\|\le\|\mathbf b-A\mathbf x\|$인 $\hat{\mathbf x}$.
[왜 그런가]
$\mathbf b\in\mathrm{Col}(A)$이면 $A\mathbf x=\mathbf b$의 해가 있고, 그 해에서 오차 $\|\mathbf b-A\mathbf x\|=0$이다. 거리는 0보다 작아질 수 없으니 이것이 최솟값이고, 따라서 모든 해가 최소제곱해다.
[헷갈리기 쉬운 점]
최소제곱해는 "해가 없을 때 쓰는 대용품"이 아니라 더 넓은 개념이다. 해가 있으면 진짜 해가 곧 최소제곱해다.`);

EXP("f25-05", R`[판단]
참.
[쓰는 개념]
정리 5.1 (5.5–6 노트): 정규직교 열을 가진 $Q$는 정사각이든 직사각이든 $Q^TQ=I$.
[왜 그런가]
$Q^TQ$의 $(i,j)$ 성분은 $\mathbf q_i\cdot\mathbf q_j$이다. 정규직교라 $i=j$이면 1, $i\ne j$이면 0 → $Q^TQ=I_n$.
[헷갈리기 쉬운 점]
순서를 바꾼 $QQ^T$는 $m>n$이면 $I$가 아니다. 그건 $\mathrm{Col}Q$ 위로의 사영행렬이다.`);

EXP("f25-06", R`[판단]
참.
[쓰는 개념]
이차형식 $Q(\mathbf x)=\mathbf x^TA\mathbf x$의 행렬은 대칭행렬로 쓴다 (7.1–2 노트).
[왜 그런가]
대각행렬 $D=\mathrm{diag}(d_1,\dots,d_n)$는 대칭이므로 $\mathbf x^TD\mathbf x=d_1x_1^2+\cdots+d_nx_n^2$, 즉 교차항이 없는 이차형식의 행렬이 된다.
[헷갈리기 쉬운 점]
행렬이 대각이면 교차항이 없고, 교차항이 있으면 그 계수의 절반이 비대각 두 자리에 나뉘어 들어간다.`);

EXP("f25-07", R`[판단]
거짓.
[쓰는 개념]
고유값의 정의 $A\mathbf x=\lambda\mathbf x$ (6.1 노트). $AB\mathbf x=\lambda\mu\mathbf x$가 되려면 **같은** 벡터 $\mathbf x$가 두 행렬 모두의 고유벡터여야 한다.
[왜 그런가]
반례: $A=\mathrm{diag}(1,0)$, $B=\mathrm{diag}(0,1)$. $A$의 고유값 $\lambda=1$, $B$의 고유값 $\mu=1$인데 $AB=O$의 고유값은 0뿐이라 $\lambda\mu=1$이 나오지 않는다. $A$의 고유벡터 $\mathbf e_1$과 $B$의 고유벡터 $\mathbf e_2$가 서로 달라서다.
[헷갈리기 쉬운 점]
$A^2$의 고유값이 $\lambda^2$인 것처럼 같은 행렬끼리는 되지만, 서로 다른 행렬의 곱은 고유벡터를 공유할 때만 된다.`);

EXP("f25-08", R`[판단]
거짓.
[쓰는 개념]
순열행렬은 직교행렬이다 (5.5–6 노트). 직교행렬은 길이를 보존하므로 실수 고유값은 $\pm1$뿐이다.
[왜 그런가]
$P=\begin{bmatrix}0&1\\1&0\end{bmatrix}$의 특성방정식은 $\lambda^2-1=0$ → $\lambda=1,\ -1$. $-1$도 실수 고유값이다. 또 순열행렬은 가역이라 0은 고유값이 될 수 없다.
[헷갈리기 쉬운 점]
"1 또는 0"은 사영행렬($P^2=P$)의 고유값이다. 순열행렬과 사영행렬을 섞지 말자.`);

EXP("f25-09", R`[판단]
참.
[쓰는 개념]
대각화 응용(6.2–3 노트): $A^k\mathbf x=\sum c_i\lambda_i^k\mathbf v_i$. 고유값의 크기가 1보다 작으면 $\lambda_i^k\to0$.
[왜 그런가]
가장 큰 고유값의 절댓값이 1보다 작으면 모든 고유값이 $|\lambda_i|<1$이다. 그러면 각 성분 $c_i\lambda_i^k\mathbf v_i$가 0으로 가므로 $A^k\mathbf x\to\mathbf 0$ (대각화가 안 되는 경우에도 성립한다는 것이 정답지 판정).
[헷갈리기 쉬운 점]
가장 큰 고유값이 정확히 1이면(마르코프 행렬) 0이 아니라 정상상태로 수렴한다. 1보다 크면 발산한다.`);

EXP("f25-10", R`[판단]
참.
[쓰는 개념]
방향도함수 $D_{\mathbf u}f=\nabla f\cdot\mathbf u$ (9.5 노트 Theorem 9.2).
[왜 그런가]
$D_{\mathbf u}f=\|\nabla f\|\|\mathbf u\|\cos\theta=\|\nabla f\|\cos\theta$ ($\mathbf u$는 단위벡터). $\cos\theta$의 최댓값은 1이고, 이는 $\mathbf u$가 $\nabla f$ 방향일 때다. 그때 값이 $\|\nabla f\|$.
[헷갈리기 쉬운 점]
최솟값은 반대 방향에서 $-\|\nabla f\|$이고, 그래디언트에 수직인 방향에서는 0이다(등위선 방향).`);

EXP("f25-11", R`[무엇을 묻나]
"$A$가 가역"과 동치가 **아닌** 문장 고르기.
[쓰는 개념]
가역행렬 정리(IMT, 4.1–2 노트 Theorem 4.4, 4.3–4 노트 Theorem 4.8): $A\mathbf x=\mathbf 0$이 자명해만, 일대일, 열(행)이 기저, $\dim\mathbf N(A)=0$ 등은 모두 동치. 대각화 가능성은 IMT에 없다.
[보기별 판단]
· a, b, e: IMT 조건 그대로 → 동치
· c: 행이 기저 ⇔ $\mathrm{rank}A^T=n$ ⇔ $\mathrm{rank}A=n$ → 동치
· d: 동치 아님. $\begin{bmatrix}1&1\\0&1\end{bmatrix}$은 가역인데 대각화 불가, $\mathrm{diag}(0,1)$은 대각화 가능한데 가역 아님
· f: 동치 아님. 가역이면 $\dim\mathbf N(A^T)=n-n=0$이어야 한다. $n$이 되는 건 $A=O$일 때다
→ d, f
[오답이 왜 틀렸나]
"d"만 고르면 f를 놓친 것, "c, d, f"는 행에 관한 조건도 IMT에 포함된다는 점(랭크가 같으므로)을 놓친 것, "d, e"는 $\dim\mathbf N(A)=0$이 IMT 조건이라는 점을 놓친 것이다.`);

EXP("f25-12", R`[무엇을 묻나]
사다리꼴로 정리된 첨가행렬을 보고 네 부분공간의 차원과 해의 개수를 판단.
[쓰는 개념]
$\dim\mathbf R(A)=\dim\mathbf C(A)=r$, $\dim\mathbf N(A)=n-r$, $\dim\mathbf N(A^T)=m-r$ (4.3–4 노트 Theorem 4.6). 첨가한 열에 피벗이 생기면($0=1$ 꼴) 해가 없다 (Theorem 4.9).
[풀이]
1) $A$ 부분(왼쪽 5열)의 피벗: 1, 2, 4열 → $r=3$, $m=4$, $n=5$
2) a. 행공간 $r=3$차원 → 맞음
3) b. 영공간 $n-r=2$차원 → **틀림**
4) c. 좌영공간 $m-r=1$차원 → 맞음
5) d. 마지막 행이 $[0\ 0\ 0\ 0\ 0\,|\,1]$, 즉 $0=1$ → 해가 없다 → **틀림**
6) e. 자유변수가 2개라 $A\mathbf x=\mathbf 0$의 해는 무수히 많다 → **틀림**
→ b, d, e
[오답이 왜 틀렸나]
"b, d"는 e를 놓친 것(동차방정식은 $\mathbf b$와 무관하게 자유변수만 본다), "a, b, d, e"는 a를 틀렸다고 본 것, "c, d, e"는 좌영공간 차원을 $n-r$로 잘못 센 것이다.`);

EXP("f25-13", R`[무엇을 묻나]
$\mathcal B$-좌표가 $(-1,1)$인 벡터의 $\mathcal C$-좌표.
[쓰는 개념]
$[\mathbf x]_{\mathcal C}=P(\mathcal B;\mathcal C)[\mathbf x]_{\mathcal B}$, $P(\mathcal B;\mathcal C)=\big[[\mathbf b_1]_{\mathcal C}\ [\mathbf b_2]_{\mathcal C}\big]$. 구할 때는 $[\mathbf c_1\ \mathbf c_2\,|\,\mathbf b_1\ \mathbf b_2]\sim[I\,|\,P]$ (4.5 노트 Theorem 4.1, Example 2).
[풀이]
1) $\left[\begin{array}{cc|cc}1&0&1&3\\-1&1&2&1\end{array}\right]\xrightarrow{R_2+R_1}\left[\begin{array}{cc|cc}1&0&1&3\\0&1&3&4\end{array}\right]$
2) $P(\mathcal B;\mathcal C)=\begin{bmatrix}1&3\\3&4\end{bmatrix}$
3) $[\mathbf x]_{\mathcal C}=\begin{bmatrix}1&3\\3&4\end{bmatrix}\begin{bmatrix}-1\\1\end{bmatrix}=\begin{bmatrix}2\\1\end{bmatrix}$
4) 검산: $2\mathbf c_1+\mathbf c_2=(2,-1)$, $-\mathbf b_1+\mathbf b_2=(2,-1)$ ✓
[오답이 왜 틀렸나]
$(2,-1)$은 $\mathbf x$의 표준좌표, $(-1,1)$은 $[\mathbf x]_{\mathcal B}$를 그대로 쓴 것이다. $(5,-3)$은 검산에서 바로 걸러진다: $5\mathbf c_1-3\mathbf c_2=(5,-8)\ne\mathbf x$.`);

EXP("f25-14", R`[무엇을 묻나]
그람-슈미트로 만든 $A=QR$의 $R$.
[쓰는 개념]
그람-슈미트(5.5–6 노트 Theorem 5.4)로 $\mathbf q_k$를 만들고, $r_{ik}=\mathbf x_k\cdot\mathbf q_i$ ($i\le k$) (Theorem 5.5).
[풀이]
1) $\mathbf v_1=\mathbf x_1=(1,1,0)$, $\mathbf q_1=\frac{1}{\sqrt2}(1,1,0)$
2) $\mathbf v_2=\mathbf x_2-\frac{\mathbf x_2\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}\mathbf v_1=(2,0,0)-\frac22(1,1,0)=(1,-1,0)$, $\mathbf q_2=\frac1{\sqrt2}(1,-1,0)$
3) $\mathbf v_3=(1,1,1)-\frac22(1,1,0)-\frac02\mathbf v_2=(0,0,1)=\mathbf q_3$
4) $R$의 성분: $r_{11}=\mathbf x_1\cdot\mathbf q_1=\sqrt2$, $r_{12}=\mathbf x_2\cdot\mathbf q_1=\sqrt2$, $r_{13}=\mathbf x_3\cdot\mathbf q_1=\sqrt2$, $r_{22}=\mathbf x_2\cdot\mathbf q_2=\sqrt2$, $r_{23}=\mathbf x_3\cdot\mathbf q_2=0$, $r_{33}=1$
[오답이 왜 틀렸나]
$r_{23}=\sqrt2$인 보기는 $\mathbf q_2$ 대신 $\mathbf q_1$과 내적한 것, 2가 있는 보기는 $\mathbf v$와 내적만 하고 정규화($\div\sqrt2$)를 안 한 것, 1이 있는 보기는 반대로 $\sqrt2$를 한 번 더 나눈 것이다.`);

EXP("f25-15", R`[무엇을 묻나]
세 점에 가장 잘 맞는 직선 $y=ax+b$의 기울기 $a$와 절편 $b$.
[쓰는 개념]
최소제곱 직선(5.2–4 노트 5.4절): 각 점에서 $ax_i+b=y_i$를 세워 $A\mathbf x=\mathbf y$로 쓰고 정규방정식을 푼다.
[풀이]
1) 미지수 순서 $(a,b)$: $A=\begin{bmatrix}0&1\\1&1\\2&1\end{bmatrix}$, $\mathbf y=(1,3,5)$
2) $A^TA=\begin{bmatrix}5&3\\3&3\end{bmatrix}$, $A^T\mathbf y=(13,\ 9)$
3) $\begin{bmatrix}a\\b\end{bmatrix}=\frac16\begin{bmatrix}3&-3\\-3&5\end{bmatrix}\begin{bmatrix}13\\9\end{bmatrix}=\frac16\begin{bmatrix}12\\6\end{bmatrix}=\begin{bmatrix}2\\1\end{bmatrix}$
4) 사실 세 점이 모두 $y=2x+1$ 위에 있어 오차가 0이다 ($\mathbf y\in\mathrm{Col}A$).
[오답이 왜 틀렸나]
$a=1,b=2$는 기울기와 절편을 바꾼 것(노트 예제는 $\beta_0+\beta_1x$ 순서라 헷갈리기 쉽다), $a=3,b=0$과 $a=2,b=3$은 점 하나를 넣어 보면 바로 틀린다($x=0$에서 $y=1$이어야 함).`);

EXP("f25-16", R`[무엇을 묻나]
상삼각행렬에서 중복도 3인 고유값이 생기도록 $b$를 정한 뒤 trace.
[쓰는 개념]
삼각행렬의 고유값은 대각성분 (6.1 노트). 대수적 중복도 = 특성방정식에서 그 근이 몇 번 나오는지.
[풀이]
1) 대각성분 $5,\ 3,\ 5,\ b$ → 이미 5가 두 번
2) 중복도 3이 되려면 $b=5$ (3은 $b=3$이어도 두 번뿐)
3) $\mathrm{tr}A=5+3+5+5=18$
[오답이 왜 틀렸나]
$16$은 $b=3$으로 둔 값, $13$은 $b=0$으로 본 값(대각성분 셋만 더함), $14$는 $b$를 1로 둔 값이다.`);

EXP("f25-17", R`[무엇을 묻나]
삼각행렬이 아닌 경우(4행 3열에 1이 있음) 중복도 3인 고유값이 생기는 $b$.
[쓰는 개념]
특성방정식 $\det(A-\lambda I)=0$에서 근의 중복도를 센다 (6.1 노트). 블록 상삼각이라 행렬식이 블록별로 쪼개진다.
[풀이]
1) $\det(A-\lambda I)=(5-\lambda)(3-\lambda)\big\{(5-\lambda)(b-\lambda)+4\big\}$
2) 중괄호에 $\lambda=5$를 넣으면 $0+4\ne0$ → 5는 많아야 중복도 1
3) 그러니 3이 중복도 3이어야 하고, 중괄호가 $(\lambda-3)^2$이 되어야 한다
4) $\lambda=3$ 대입: $2(b-3)+4=0$ → $b=1$
5) 확인: $(5-\lambda)(1-\lambda)+4=\lambda^2-6\lambda+9=(\lambda-3)^2$ ✓ → $3$의 중복도 $1+2=3$
[오답이 왜 틀렸나]
$b=5$나 $b=3$은 대각성분만 보고 삼각행렬처럼 푼 것이다. 4행 3열의 1 때문에 대각성분이 곧 고유값이 아니다.`);

EXP("f25-18", R`[무엇을 묻나]
이차형식이 양정치·음정치·부정치 중 무엇인지.
[쓰는 개념]
Theorem 7.1 (7.1–2 노트): 고유값이 모두 양수 → positive definite, 모두 음수 → negative definite, 양수·음수 섞임 → indefinite.
[풀이]
1) 계수행렬: $A=\begin{bmatrix}1&0&0\\0&1&2\\0&2&-2\end{bmatrix}$ (교차항 $4x_2x_3$ → 2, 2)
2) $\det(A-\lambda I)=(1-\lambda)\{(1-\lambda)(-2-\lambda)-4\}=(1-\lambda)(\lambda^2+\lambda-6)$
3) 고유값 $1,\ 2,\ -3$
4) 양수와 음수가 섞여 있으므로 indefinite
[오답이 왜 틀렸나]
positive 계열은 $x_3^2$의 계수 $-2$를 무시한 것, negative definite는 고유값 $1,2$를 놓친 것이다. 쉬운 확인: $\mathbf x=(1,0,0)$이면 $Q=1>0$, $\mathbf x=(0,0,1)$이면 $Q=-2<0$ → 섞여 있음.`);

EXP("f25-19", R`[무엇을 묻나]
$3\times2$ 행렬의 SVD에서 $\Sigma$.
[쓰는 개념]
$\Sigma$는 $A$와 같은 크기($m\times n$)이고, 대각에 특이값 $\sigma_i=\sqrt{A^TA\text{의 고유값}}$을 큰 것부터 놓는다 (7.3 노트).
[풀이]
1) $A^TA=\mathrm{diag}(9,\ 1)$ → $\sigma_1=3,\ \sigma_2=1$
2) $\Sigma$는 $3\times2$: $\begin{bmatrix}3&0\\0&1\\0&0\end{bmatrix}$
3) $V=I$, $\mathbf u_1=A\mathbf v_1/3=(-1,0,0)$, $\mathbf u_2=A\mathbf v_2/1=(0,1,0)$, $\mathbf u_3=(0,0,1)$로 채운다. 음수 부호는 $\mathbf u_1$이 가져간다.
[오답이 왜 틀렸나]
$-3$이 있는 보기는 특이값이 음수일 수 없다는 점을 놓친 것, $2\times2$ 보기는 $\Sigma$의 크기를 $A$와 맞추지 않은 것, $9$가 있는 보기는 제곱근을 빼먹은 것이다.`);

EXP("f25-20", R`[무엇을 묻나]
$(\mathbf a+\mathbf b)\times(\mathbf a-\mathbf b)$가 $\mathbf a\times\mathbf b$의 몇 배인지.
[쓰는 개념]
분배법칙, $\mathbf a\times\mathbf a=\mathbf 0$, $\mathbf b\times\mathbf a=-\mathbf a\times\mathbf b$ (8.1–2 노트).
[풀이]
1) 전개: $\mathbf a\times\mathbf a-\mathbf a\times\mathbf b+\mathbf b\times\mathbf a-\mathbf b\times\mathbf b$
2) 자기 자신과의 외적은 0: $-\mathbf a\times\mathbf b+\mathbf b\times\mathbf a$
3) $\mathbf b\times\mathbf a=-\mathbf a\times\mathbf b$ → $-2\,\mathbf a\times\mathbf b$
[오답이 왜 틀렸나]
$2$는 순서가 반대인 2024 기말 9번의 답, $0$은 $\mathbf b\times\mathbf a=\mathbf a\times\mathbf b$로 착각한 값, $-1$은 항 하나를 빠뜨린 값이다.`);

EXP("f25-21", R`[무엇을 묻나]
반지름 $a$인 원을 속도 2로 도는 곡선의 곡률.
[쓰는 개념]
곡률 $\kappa=\dfrac{\|\mathbf T'(t)\|}{\|\mathbf r'(t)\|}$, $\mathbf T=\mathbf r'/\|\mathbf r'\|$ (9.1–4 노트). 반지름 $a$인 원의 곡률은 $1/a$ (Example 9.8).
[풀이]
1) $\mathbf r'=(-2a\sin2t,\ 2a\cos2t)$, $\|\mathbf r'\|=2a$
2) $\mathbf T=(-\sin2t,\ \cos2t)$
3) $\mathbf T'=(-2\cos2t,\ -2\sin2t)$, $\|\mathbf T'\|=2$
4) $\kappa=\dfrac{2}{2a}=\dfrac1a$
[오답이 왜 틀렸나]
$2/a$는 분모 $\|\mathbf r'\|$의 2를 빠뜨린 것, $1/(2a)$는 분자 $\|\mathbf T'\|$의 2를 빠뜨린 것, $a$는 반지름 자체다. 곡률은 곡선의 모양에만 달려 있고 도는 속도($2t$의 2)와 무관하다.`);

EXP("f25-22", R`[무엇을 묻나]
점 $P$에서 $\mathbf v$ 방향으로 움직일 때 $f$의 변화율.
[쓰는 개념]
방향도함수 $D_{\mathbf u}f=\nabla f(P)\cdot\mathbf u$, $\mathbf u$는 **단위벡터** (9.5 노트 Theorem 9.2).
[풀이]
1) $\nabla f=(2x,\ \cos y,\ 3)$ → $P(1,0,0)$에서 $(2,\ 1,\ 3)$
2) $\|\mathbf v\|=\sqrt{9+16}=5$ → $\mathbf u=(3/5,\ 4/5,\ 0)$
3) $D_{\mathbf u}f=2\cdot\frac35+1\cdot\frac45+3\cdot0=\frac{10}{5}=2$
[오답이 왜 틀렸나]
$10$은 $\mathbf v$를 정규화하지 않은 값, $\sqrt{14}=\|\nabla f(P)\|$는 방향도함수의 최댓값, $6/5$는 $y$ 성분($\cos0=1$)을 빠뜨린 값이다.`);
})();
