/* 2023학년도 중간고사 (2023. 10. 25.) — 정답지 기준 */
(function () {
const S = "2023 중간", K = "중간";
Q({ id: "m23-01", ch: "1.1-2", kind: K, src: S + " 1번",
  q: R`$\|\mathbf u\|=5$, $\|\mathbf v\|=3$인 두 벡터에 대해 $\|\mathbf u-\mathbf v\|$의 최댓값과 $\mathbf u\cdot\mathbf v$의 최솟값을 더한 값은?`,
  o: [R`$-7$`, R`$23$`, R`$-13$`, R`$17$`], a: 0,
  h: R`삼각부등식 $\|\mathbf u-\mathbf v\|\le\|\mathbf u\|+\|\mathbf v\|$, 코시-슈바르츠 $\mathbf u\cdot\mathbf v\ge-\|\mathbf u\|\|\mathbf v\|$.`,
  e: R`$\|\mathbf u-\mathbf v\|\le5+3=8$ (반대 방향일 때), $\mathbf u\cdot\mathbf v\ge-15$ (역시 반대 방향일 때). $8+(-15)=-7$.
$23=8+15$는 내적의 최댓값을 쓴 것, $-13=2-15$는 거리의 최솟값을 쓴 것.`,
  r: "1.1–2 노트 삼각부등식, 코시-슈바르츠 부등식" });
Q({ id: "m23-02", ch: "1.3", kind: K, src: S + " 2번",
  q: R`평면 $P_1: x+2y+3z=d$는 평면 $P_2: 2x+4y+6z=-6\sqrt{14}$를 $\mathbf n=(1,2,3)$ 방향으로 2만큼 평행이동한 평면이다. $d$는?`,
  o: [R`$-\sqrt{14}$`, R`$-3\sqrt{14}+2$`, R`$-5\sqrt{14}$`, R`$2\sqrt{14}$`], a: 0,
  h: R`$P_2$는 $\mathbf n\cdot\mathbf u=-3\sqrt{14}$. 이동 벡터는 $2\mathbf n/\|\mathbf n\|$, $\|\mathbf n\|=\sqrt{14}$.`,
  e: R`$P_2$ 위의 $\mathbf u$: $\mathbf u\cdot\mathbf n=-3\sqrt{14}$. $\mathbf v=\mathbf u+2\mathbf n/\|\mathbf n\|$ → $d=\mathbf v\cdot\mathbf n=-3\sqrt{14}+2\|\mathbf n\|=-3\sqrt{14}+2\sqrt{14}=-\sqrt{14}$.
$-3\sqrt{14}+2$는 단위벡터로 바꾸지 않고 상수 2만 더한 실수.`,
  r: "1.3 노트 평면의 방정식, 점과 평면의 거리" });
Q({ id: "m23-03", ch: "2.1-2", kind: K, src: S + " 3번",
  q: R`$A=\begin{bmatrix}1&-2\\-2&5\end{bmatrix}$, $AB=A\begin{bmatrix}7&-8&\square&\square\\4&-5&\square&\square\end{bmatrix}=\begin{bmatrix}-1&2&-1&-2\\6&-9&3&12\end{bmatrix}$일 때 $B$의 3열과 4열은?`,
  o: [R`$\mathbf b_3=(1,1),\ \mathbf b_4=(14,8)$`, R`$\mathbf b_3=(-1,-1),\ \mathbf b_4=(14,8)$`, R`$\mathbf b_3=(1,1),\ \mathbf b_4=(-2,12)$`, R`$\mathbf b_3=(-1,3),\ \mathbf b_4=(-2,12)$`], a: 0,
  h: R`$AB$의 열끼리 관계를 보자: 3열 $=-(1열+2열)$, 4열 $=2\times$1열. $A$가 가역이면 $B$도 같은 관계.`,
  e: R`$A\mathbf b_3=-(A\mathbf b_1+A\mathbf b_2)$이고 $A^{-1}$이 존재하므로 $\mathbf b_3=-(\mathbf b_1+\mathbf b_2)=(1,1)$. $A\mathbf b_4=2A\mathbf b_1$ → $\mathbf b_4=2\mathbf b_1=(14,8)$.
$(-1,3)$, $(-2,12)$는 $AB$의 열을 그대로 옮긴 실수.`,
  r: "2.1–2 노트 행렬곱의 열 관점" });
Q({ id: "m23-04", ch: "2.3", kind: K, cat: "개념", src: S + " 4번",
  q: R`$\mathbb R^n\to\mathbb R^m$ 선형변환 $T$의 표준행렬이 $A$일 때, $T$가 일대일이 될 필요충분조건은 $A$가 몇 개의 피벗열을 갖는 것인가?`,
  o: [R`$n$`, R`$m$`, R`$\min(m,n)$`, R`$1$`], a: 0,
  h: R`일대일 ⇔ $A\mathbf x=\mathbf 0$의 해가 $\mathbf 0$뿐 ⇔ 자유변수 없음.`,
  e: R`일대일 ⇔ 자유변수가 없음 ⇔ 모든 **열**($n$개)이 피벗열. $m$개의 피벗(모든 행에 피벗)은 '위로(onto)'의 조건이다.`,
  r: "2.3 노트 일대일·위로" });
Q({ id: "m23-05", ch: "2.6", kind: K, src: S + " 5번",
  q: R`$A=\begin{bmatrix}a&3&3\\a&a&5\\a&a&a\end{bmatrix}$의 역행렬이 존재하지 않는 $a$를 모두 고르면?`,
  o: [R`$0,\ 3,\ 5$`, R`$3,\ 5$`, R`$0,\ 3$`, R`$0,\ 5$`], a: 0, 
  h: R`R2 − R1, R3 − R1 후 사다리꼴로. 첫 열 전체가 $a$라는 점도 놓치지 말자.`,
  e: R`$\sim\begin{bmatrix}a&3&3\\0&a-3&2\\0&0&a-5\end{bmatrix}$ → $\det A=a(a-3)(a-5)$. $a=0$이면 첫 열이 영벡터라 바로 비가역. 0을 빠뜨리기 쉽다.`,
  r: "2.6 노트, 3.1–2 노트 삼각행렬의 행렬식" });
Q({ id: "m23-06", ch: "2.5", kind: K, src: S + " 6번",
  q: R`$[A\,|\,\mathbf b]=\left[\begin{array}{ccccc|c}1&-3&0&-1&0&-2\\0&1&0&0&-4&1\\0&0&0&1&9&4\\0&0&0&0&0&0\end{array}\right]$의 일반해에서 자유변수 $x_5$에 대응하는 벡터는?`,
  o: [R`$(3,4,0,-9,1)$`, R`$(-3,-4,0,9,1)$`, R`$(5,1,0,4,0)$`, R`$(0,4,0,-9,1)$`], a: 0,
  h: R`R1 + R3, 그다음 R1 + 3R2로 기약사다리꼴을 만들고 $x_5=1$, $x_3=0$, 우변 0으로.`,
  e: R`기약사다리꼴: $[1\ 0\ 0\ 0\ -3\,|\,5]$, $[0\ 1\ 0\ 0\ -4\,|\,1]$, $[0\ 0\ 0\ 1\ 9\,|\,4]$.
$x_5=1$: $x_1=3$, $x_2=4$, $x_4=-9$ → $(3,4,0,-9,1)$. 일반해 $=(5,1,0,4,0)+\lambda_1(0,0,1,0,0)+\lambda_2(3,4,0,-9,1)$.`,
  r: "2.5 노트 일반해" });
Q({ id: "m23-07", ch: "2.7-8", kind: K, src: S + " 7번",
  q: R`$A=\begin{bmatrix}1&2&0&0&0\\3&5&0&0&0\\0&0&2&0&0\\0&0&0&7&8\\0&0&0&5&6\end{bmatrix}$의 역행렬의 오른쪽 아래 $2\times2$ 블록은?`,
  o: [R`$\begin{bmatrix}3&-4\\-2.5&3.5\end{bmatrix}$`, R`$\begin{bmatrix}6&-8\\-5&7\end{bmatrix}$`, R`$\begin{bmatrix}3.5&-4\\-2.5&3\end{bmatrix}$`, R`$\begin{bmatrix}-5&2\\3&-1\end{bmatrix}$`], a: 0,
  h: R`블록 대각행렬의 역행렬은 각 블록의 역행렬. $\begin{bmatrix}7&8\\5&6\end{bmatrix}^{-1}=\frac{1}{2}\begin{bmatrix}6&-8\\-5&7\end{bmatrix}$.`,
  e: R`$\det\begin{bmatrix}7&8\\5&6\end{bmatrix}=42-40=2$ → 역행렬 $\frac12\begin{bmatrix}6&-8\\-5&7\end{bmatrix}=\begin{bmatrix}3&-4\\-2.5&3.5\end{bmatrix}$.
나머지: $\begin{bmatrix}1&2\\3&5\end{bmatrix}^{-1}=\begin{bmatrix}-5&2\\3&-1\end{bmatrix}$, $2^{-1}=0.5$. 2로 나누는 걸 빠뜨리면 $\begin{bmatrix}6&-8\\-5&7\end{bmatrix}$.`,
  r: "2.7–8 노트 블록 대각행렬" });
Q({ id: "m23-08", ch: "2.7-8", kind: K, src: S + " 8번",
  q: R`$A=\begin{bmatrix}3&-1&0&0&0\\-1&3&-1&0&0\\0&-1&3&-1&0\\0&0&-1&3&-1\\0&0&0&-1&3\end{bmatrix}=LU$일 때 $L$의 $(2,1)$, $(3,2)$ 성분은?`,
  o: [R`$-1/3,\ -3/8$`, R`$1/3,\ 3/8$`, R`$-1/3,\ -1/3$`, R`$-1,\ -1$`], a: 0,
  h: R`R2 + (1/3)R1 → 피벗 $8/3$. 다음 배수는 $-1/(8/3)$.`,
  e: R`$\ell_{21}=-1/3$ (R2 − (−1/3)R1), 새 피벗 $3-1/3=8/3$. $\ell_{32}=-1/(8/3)=-3/8$, 다음 피벗 $3-3/8=21/8$ …
$L$의 대각 아래: $-1/3,\ -3/8,\ -8/21,\ -21/55$, $U$의 대각: $3,\ 8/3,\ 21/8,\ 55/21,\ 144/55$.`,
  r: "2.7–8 노트 LU 분해" });
Q({ id: "m23-09", ch: "3.1-2", kind: K, src: S + " 9번",
  q: R`$4\times4$ 행렬 $A,B$가 $\det A=-3$, $\det B=-1$일 때 **틀린** 것은?`,
  o: [R`$\det 2A=-6$`, R`$\det AB=3$`, R`$\det A^TBA=-9$`, R`$\det B^{-1}AB=-3$`], a: 0,
  h: R`$\det(cA)=c^n\det A$ ($n=4$).`,
  e: R`$\det2A=2^4(-3)=-48$이라 틀렸다. $\det AB=3$, $\det A^TBA=(-3)(-1)(-3)=-9$, $\det B^{-1}AB=\det A=-3$은 맞다. 원래 보기 $\det B^5=(-1)^5=-1$도 맞다.`,
  r: "3.1–2 노트 행렬식의 성질" });
Q({ id: "m23-10", ch: "3.1-2", kind: K, src: S + " 10번",
  q: R`$\begin{vmatrix}1&5&4&1\\0&-2&-4&0\\3&5&4&1\\-6&5&5&0\end{vmatrix}$의 값은?`,
  o: [R`$20$`, R`$-20$`, R`$10$`, R`$40$`], a: 0,
  h: R`R3 − R1로 4열에 0을 만들고 4열로 전개.`,
  e: R`R3 − R1 → $(2,0,0,0)$. 4열 전개: $(1,4)$ 여인자 $=(-1)^{5}\begin{vmatrix}0&-2&-4\\2&0&0\\-6&5&5\end{vmatrix}$.
2행 전개: $-1\cdot(-2)\begin{vmatrix}-2&-4\\5&5\end{vmatrix}=2\cdot10=20$. 부호 $(-1)^{i+j}$를 놓치면 $-20$.`,
  r: "3.1–2 노트 여인자 전개" });

const T = [
 ["1.1-2", false, R`평행사변형의 두 대각선 길이의 합은 네 변의 길이의 합과 같다.`, R`성립하는 것은 '제곱의 합'이다.`, R`평행사변형 법칙: $\|\mathbf u+\mathbf v\|^2+\|\mathbf u-\mathbf v\|^2=2(\|\mathbf u\|^2+\|\mathbf v\|^2)$. 길이 자체의 합은 같지 않다 (삼각부등식으로 대각선 합이 더 작다).`, "1.1–2 노트 노름의 성질"],
 ["1.3", false, R`두 점 $(-4,-6,1)$, $(-2,0,-3)$을 지나는 직선은 두 점 $(10,18,4)$, $(5,3,14)$를 지나는 직선과 평행하지 않다.`, R`방향벡터가 서로 상수배인지 확인.`, R`$\mathbf v_1=(2,6,-4)$, $\mathbf v_2=(-5,-15,10)=-\frac52\mathbf v_1$ → 평행하다.`, "1.3 노트 직선의 방향벡터"],
 ["2.5", false, R`$A$와 $B$가 행동치(row equivalent)이면 $\mathrm{Col}(A)=\mathrm{Col}(B)$이다.`, R`행 연산이 보존하는 건 행공간.`, R`행 연산은 $\mathrm{Row}(A)=\mathrm{Row}(B)$를 보존하지만 열공간은 바뀐다. (피벗 열 기저는 원래 $A$에서 가져오는 이유)`, "4.1–2 노트 p.8 Example 4.14"],
 ["2.6", false, R`$n\times n$ 행렬 $A$에 대해 $A\mathbf x=\mathbf b$가 모든 $\mathbf b$에 대해 해를 가지면, 어떤 $\mathbf v$에 대해서는 $A\mathbf x=\mathbf v$의 해가 두 개 이상일 수 있다.`, R`정사각에서 '모든 b에 해 존재' ⇔ 가역.`, R`정사각이므로 가역이고 해는 $A^{-1}\mathbf v$ 하나뿐이다.`, "2.6 노트 가역행렬 정리"],
 ["2.6", true, R`$n\times n$ 행렬 $B$와 $AB$가 가역이면 $A$도 가역이다.`, R`$A=(AB)B^{-1}$.`, R`$A=(AB)B^{-1}$는 가역행렬의 곱 → 가역, $A^{-1}=B(AB)^{-1}$.`, "2.6 노트 역행렬의 성질"],
 ["3.1-2", false, R`$5\times6$ 행렬 $A$에 대해 $\det(A^TA)=\det(AA^T)$가 항상 성립한다.`, R`$A^TA$는 $6\times6$이고 rank ≤ 5.`, R`반례 $A=[I_5\,|\,\mathbf 0]$: $\det(A^TA)=0$, $\det(AA^T)=\det I_5=1$.`, "3.1–2 노트, 4.3–4 노트"],
 ["4.1-2", false, R`$\det A=0$인 $2\times2$ 행렬 전체 $\mathcal H$는 $2\times2$ 행렬 공간의 부분공간이다.`, R`$\mathrm{diag}(1,0)+\mathrm{diag}(0,1)$은?`, R`$X=\mathrm{diag}(1,0)$, $Y=\mathrm{diag}(0,1)$은 $\det=0$이지만 $X+Y=I$의 $\det=1$. 덧셈에 닫혀 있지 않다.`, "4.1–2 노트 p.2 Def 4.2"],
 ["4.3-4", true, R`벡터공간 $\mathcal V$의 원소 $\mathbf v_1,\dots,\mathbf v_p$가 선형독립이면 $\mathcal V$의 차원은 $p$ 이상이다.`, R`독립집합의 크기 ≤ 차원.`, R`독립집합은 기저로 확장할 수 있으므로 $p\le\dim\mathcal V$.`, "4.3–4 노트 p.2 Theorem 4.2, p.4 Theorem 4.4"],
 ["4.1-2", true, R`$S$가 벡터공간 $\mathcal V$에 속하는 유한집합이고 $\mathcal V$의 임의의 원소가 $S$의 원소의 선형결합으로 유일하게 표현되면 $S$는 $\mathcal V$의 기저이다.`, R`표현이 '존재'하면 생성, '유일'하면 독립.`, R`모든 원소가 표현되니 $\mathrm{Span}S=\mathcal V$, $\mathbf 0$의 표현이 유일하니 선형독립 → 기저. (2024 중간 19번과 달리 여기서는 $S\subset\mathcal V$가 주어져 참.)`, "4.1–2 노트 p.8 Def 4.4"],
 ["2.4", true, R`$5x_1+x_2-3x_3=0,\ -9x_1+2x_2+5x_3=1,\ 4x_1+x_2-6x_3=9$와 우변이 $(0,5,45)$인 같은 계수의 시스템은 해의 유무가 같다.`, R`두 번째 우변은 첫 번째의 5배.`, R`$A\mathbf x=\mathbf b$가 해가 있다 ⇔ $\mathbf b\in\mathrm{Col}A$ ⇔ $5\mathbf b\in\mathrm{Col}A$ ⇔ $A\mathbf x=5\mathbf b$가 해가 있다.`, "2.4 노트 해의 존재"]
];
T.forEach(([ch, a, q, h, e, r], i) => OX({ id: "m23-" + (11 + i), ch, kind: K, src: S + " " + (11 + i) + "번", q, a, h, e, r }));
})();
