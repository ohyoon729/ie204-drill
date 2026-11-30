/* 2025학년도 중간고사 (2025. 10. 23.) — 정답지 기준 */
(function () {
const S = "2025 중간", K = "중간";
const T = [
 ["1.1-2", true, R`두 벡터 $\mathbf a,\mathbf b$가 수직일 때, $\mathbf a$를 $\mathbf b$로 사영한 벡터는 영벡터이다.`, R`$\mathrm{proj}_{\mathbf b}\mathbf a=\frac{\mathbf a\cdot\mathbf b}{\mathbf b\cdot\mathbf b}\mathbf b$에서 분자가?`, R`수직이면 $\mathbf a\cdot\mathbf b=0$이라 $\mathrm{proj}_{\mathbf b}\mathbf a=0\cdot\mathbf b=\mathbf 0$.`, "1.1–2 노트 벡터의 사영"],
 ["1.1-2", false, R`임의의 두 벡터 $\mathbf a,\mathbf b$에 대해 항상 $\|\mathbf a\|+\|\mathbf b\|\le\|\mathbf a+\mathbf b\|$이다.`, R`삼각형의 두 변의 합과 나머지 한 변.`, R`부등호가 반대다. 삼각부등식은 $\|\mathbf a+\mathbf b\|\le\|\mathbf a\|+\|\mathbf b\|$. 예: $\mathbf b=-\mathbf a\ne\mathbf 0$이면 좌변 $2\|\mathbf a\|$, 우변 0.`, "1.1–2 노트 삼각부등식"],
 ["2.3", true, R`모든 $\mathbb R^n\to\mathbb R^m$ 선형변환은 행렬로 표현할 수 있다.`, R`표준행렬 $A=[T(\mathbf e_1)\ \cdots\ T(\mathbf e_n)]$.`, R`$T(\mathbf x)=T(x_1\mathbf e_1+\dots+x_n\mathbf e_n)=x_1T(\mathbf e_1)+\dots=A\mathbf x$, $A=[T(\mathbf e_1)\cdots T(\mathbf e_n)]$ (표준행렬).`, "2.3 노트 선형변환의 표준행렬"],
 ["2.1-2", true, R`행렬 $B$의 첫 번째, 세 번째 열이 같으면 $AB$의 첫 번째, 세 번째 열도 같다.`, R`$AB=[A\mathbf b_1\ A\mathbf b_2\ \cdots]$.`, R`$AB$의 $j$열은 $A\mathbf b_j$. $\mathbf b_1=\mathbf b_3$이면 $A\mathbf b_1=A\mathbf b_3$.`, "2.1–2 노트 행렬곱의 열 관점"],
 ["2.3", false, R`$m\times n$ 행렬 $A$에 대해 행렬 변환 $\mathbf x\mapsto A\mathbf x$의 정의역은 $\mathbb R^m$이다.`, R`$A\mathbf x$가 정의되려면 $\mathbf x$의 성분은 몇 개?`, R`$\mathbf x$는 성분이 $n$개여야 하므로 정의역은 $\mathbb R^n$, 공역은 $\mathbb R^m$.`, "2.3 노트 정의역·공역"],
 ["2.4", true, R`$m\times n$ 행렬 $A$에 대해 $A\mathbf x=\mathbf b$를 풀 때 만드는 첨가행렬은 $m\times(n+1)$ 행렬이다.`, R`$[A\,|\,\mathbf b]$는 $A$ 옆에 열 하나를 붙인 것.`, R`행은 식의 개수 $m$, 열은 변수 $n$개 + 우변 1개.`, "2.4 노트 첨가행렬"],
 ["2.6", false, R`$A$가 가역이면 $(A^T)^{-1}=A^{-1}$이다.`, R`$(A^T)^{-1}$은 무엇의 전치?`, R`올바른 식은 $(A^T)^{-1}=(A^{-1})^T$. $A$가 대칭이 아니면 $A^{-1}$과 다르다.`, "2.6 노트 역행렬의 성질"],
 ["2.6", false, R`$A=\begin{bmatrix}0&0&1\\1&0&0\\0&1&0\end{bmatrix}$는 기본행렬이다.`, R`기본행렬은 $I$에 기본행연산을 **한 번** 한 것.`, R`이 행렬은 $I$의 행을 순환시킨 것이라 행 교환이 두 번 필요하다. 기본행렬이 아니다 (기본행렬 두 개의 곱).`, "2.6 노트 기본행렬"],
 ["2.6", false, R`$A$의 역행렬이 존재하지 않으면 $A\mathbf x=\mathbf b$의 해는 없다.`, R`$A=O$, $\mathbf b=\mathbf 0$이면?`, R`가역이 아니면 '모든 $\mathbf b$에 대해 유일한 해'가 보장되지 않을 뿐이다. $\mathbf b\in\mathrm{Col}A$이면 해가 (무수히) 있다. 예: $A\mathbf x=\mathbf 0$은 항상 해가 있다.`, "2.6 노트 가역행렬 정리"],
 ["3.1-2", true, R`정사각행렬 $A,B$에 대해 $\det(AB)=\det((AB)^T)$가 항상 성립한다.`, R`$\det M^T=\det M$.`, R`전치해도 행렬식은 같으므로 $M=AB$에 적용하면 성립한다.`, "3.1–2 노트 행렬식의 성질"]
];
T.forEach(([ch, a, q, h, e, r], i) => OX({ id: "m25-1-" + (i + 1), ch, kind: K, src: S + " 1-" + (i + 1), q, a, h, e, r }));

Q({ id: "m25-2", ch: "1.3", kind: K, src: S + " 2-1",
  q: R`직선 $\mathbf r(t)=(2,0,1)+t(-2,3,1)$을 $(1,2,0)$만큼 평행이동한 직선은?`,
  o: [R`$(3,2,1)+t(-2,3,1)$`, R`$(2,0,1)+t(-1,5,1)$`, R`$(3,2,1)+t(-1,5,1)$`, R`$(1,-2,1)+t(-2,3,1)$`], a: 0,
  h: R`평행이동은 지나는 점만 옮기고 방향벡터는 그대로.`,
  e: R`점 $(2,0,1)\to(3,2,1)$, 방향 $(-2,3,1)$ 유지. 방향벡터에 이동량을 더하면 기울어진 다른 직선이 된다.`,
  r: "1.3 노트 직선의 벡터방정식" });
Q({ id: "m25-3", ch: "1.3", kind: K, src: S + " 3번",
  q: R`두 점 $(2,0,1)$, $(0,3,2)$를 지나는 직선과 평면 $x+2y-z=7$의 교점은?`,
  o: [R`$(-2,6,3)$`, R`$(0,3,2)$`, R`$(4,-3,0)$`, R`$(-4,9,4)$`], a: 0,
  h: R`직선 $(2-2t,\ 3t,\ 1+t)$를 평면식에 대입.`,
  e: R`$2-2t+6t-(1+t)=7$ → $3t=6$ → $t=2$ → $(-2,6,3)$. 검산: $-2+12-3=7$ ✓.`,
  r: "1.3 노트 직선과 평면의 교점" });
Q({ id: "m25-4", ch: "2.3", kind: K, src: S + " 4번",
  q: R`$\begin{bmatrix}\cos\frac\pi4&-\sin\frac\pi4\\\sin\frac\pi4&\cos\frac\pi4\end{bmatrix}^{10}$은?`,
  o: [R`$\begin{bmatrix}0&-1\\1&0\end{bmatrix}$`, R`$\begin{bmatrix}0&1\\-1&0\end{bmatrix}$`, R`$\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$`, R`$\begin{bmatrix}1&0\\0&1\end{bmatrix}$`], a: 0,
  h: R`45° 회전을 10번 = 450° 회전 = 몇 도?`,
  e: R`$10\times45°=450°=360°+90°$ → 반시계 90° 회전 $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$. 시계 90° 회전 $\begin{bmatrix}0&1\\-1&0\end{bmatrix}$와 헷갈리지 말자.`,
  r: "2.3 노트 회전 변환" });
Q({ id: "m25-5", ch: "2.4", kind: K, src: S + " 5번",
  q: R`$x+2y=1,\ 2x+3y+z=4,\ x+y+az=b$의 해가 **존재하지 않을** 조건은?`,
  o: [R`$a=1,\ b\ne3$`, R`$a\ne1$`, R`$a=1,\ b=3$`, R`$a=3,\ b\ne1$`], a: 0,
  h: R`가우스 소거로 마지막 행을 $[0\ 0\ a-1\,|\,b-3]$ 꼴로 만들자.`,
  e: R`$\begin{bmatrix}1&2&0&1\\2&3&1&4\\1&1&a&b\end{bmatrix}\sim\begin{bmatrix}1&2&0&1\\0&-1&1&2\\0&0&a-1&b-3\end{bmatrix}$.
$a=1$이고 $b\ne3$이면 $0=b-3\ne0$ → 해 없음. $a=1,b=3$이면 무수히 많음, $a\ne1$이면 유일.`,
  r: "2.4 노트 해의 존재" });
Q({ id: "m25-6", ch: "2.5", kind: K, src: S + " 6번",
  q: R`$[A\,|\,\mathbf b]=\left[\begin{array}{ccccc|c}1&1&3&0&7&2\\0&1&1&0&2&-1\\0&0&0&1&4&6\\0&0&0&0&0&0\end{array}\right]$의 일반해에서 특수해(자유변수 = 0)는?`,
  o: [R`$(3,-1,0,6,0)$`, R`$(2,-1,0,6,0)$`, R`$(3,-1,1,6,0)$`, R`$(-2,-1,1,0,0)$`], a: 0,
  h: R`먼저 1행에서 2행을 빼서 기약사다리꼴로 만든 뒤 $x_3=x_5=0$.`,
  e: R`R1 − R2 → $[1\ 0\ 2\ 0\ 5\,|\,3]$. 자유변수 $x_3=x_5=0$이면 $x_1=3$, $x_2=-1$, $x_4=6$.
일반해: $(3,-1,0,6,0)+\lambda_1(-2,-1,1,0,0)+\lambda_2(-5,-2,0,-4,1)$. $(2,-1,\dots)$은 기약화를 안 하고 읽은 실수, $(-2,-1,1,0,0)$은 동차해 쪽 벡터.`,
  r: "2.5 노트 기약사다리꼴과 일반해" });
Q({ id: "m25-7", ch: "2.7-8", kind: K, src: S + " 7번",
  q: R`$A=\begin{bmatrix}1&0&1\\100&1&100\\0&200&1\end{bmatrix}=LU$일 때 $L$은?`,
  o: [R`$\begin{bmatrix}1&0&0\\100&1&0\\0&200&1\end{bmatrix}$`, R`$\begin{bmatrix}1&0&0\\-100&1&0\\0&-200&1\end{bmatrix}$`, R`$\begin{bmatrix}1&0&0\\100&1&0\\0&0&1\end{bmatrix}$`, R`$\begin{bmatrix}1&100&0\\0&1&200\\0&0&1\end{bmatrix}$`], a: 0,
  h: R`$L$의 대각 아래에는 소거할 때 **뺀 배수**가 부호 그대로 들어간다.`,
  e: R`R2 − 100R1 → $(0,1,0)$, R3 − 200R2 → $(0,0,1)$. $U=\begin{bmatrix}1&0&1\\0&1&0\\0&0&1\end{bmatrix}$.
$L$에는 배수 $\ell_{21}=100$, $\ell_{32}=200$이 그대로 들어간다. 부호를 바꾼 것은 $E$ (기본행렬) 쪽이다.`,
  r: "2.7–8 노트 LU 분해" });
Q({ id: "m25-8", ch: "2.6", kind: K, src: S + " 8번",
  q: R`$E_3E_2E_1A=I$이고 $E_1=\begin{bmatrix}1&0&0\\0&1&0\\-4&0&1\end{bmatrix}$, $E_2=\begin{bmatrix}0&1&0\\1&0&0\\0&0&1\end{bmatrix}$, $E_3=\begin{bmatrix}1&0&0\\0&1&0\\0&0&1/2\end{bmatrix}$일 때 $A^{-1}$은?`,
  o: [R`$\begin{bmatrix}0&1&0\\1&0&0\\-2&0&1/2\end{bmatrix}$`, R`$\begin{bmatrix}0&1&0\\1&0&0\\-4&0&1/2\end{bmatrix}$`, R`$\begin{bmatrix}0&1&0\\1&0&0\\0&-2&1/2\end{bmatrix}$`, R`$\begin{bmatrix}1&0&0\\0&1&0\\-2&0&1/2\end{bmatrix}$`], a: 0,
  h: R`$A^{-1}=E_3E_2E_1$. 곱하는 순서 그대로 계산.`,
  e: R`$E_2E_1=\begin{bmatrix}0&1&0\\1&0&0\\-4&0&1\end{bmatrix}$, 여기에 $E_3$ (3행 × 1/2) → $\begin{bmatrix}0&1&0\\1&0&0\\-2&0&1/2\end{bmatrix}$. 3행 전체에 1/2이 곱해진다는 점이 포인트.`,
  r: "2.6 노트 기본행렬로 역행렬 구하기" });
Q({ id: "m25-9", ch: "3.1-2", kind: K, src: S + " 9번",
  q: R`$\begin{vmatrix}5&1&-1\\1&-3&-2\\0&5&3\end{vmatrix}=-3$을 이용하면 $A=\begin{bmatrix}3&5&1&-1\\1&5&1&-1\\3&1&-3&-2\\4&0&5&3\end{bmatrix}$의 $\det(2A)$는?`,
  o: [R`$-96$`, R`$-12$`, R`$-6$`, R`$-48$`], a: 0,
  h: R`R1 − R2 = $(2,0,0,0)$으로 만들고 첫 행으로 전개. $\det(cA)=c^n\det A$.`,
  e: R`R1 ← R1 − R2: 행렬식 불변, 1행 $(2,0,0,0)$ → $\det A=2\cdot(-3)=-6$.
$\det(2A)=2^4\det A=16\cdot(-6)=-96$. $-12$는 $2\det A$로 계산한 실수, $-48$은 $2^3$을 쓴 실수.`,
  r: "3.1–2 노트 행렬식의 성질 (행 연산, 상수배)" });
})();
