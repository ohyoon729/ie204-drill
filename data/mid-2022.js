/* 2022학년도 중간고사 (2022. 10. 25.) — 정답지 기준 */
(function () {
const S = "2022 중간", K = "중간";
Q({ id: "m22-01", ch: "1.1-2", kind: K, src: S + " 1번",
  q: R`$\mathbf u=(3,2,-1)$과 $\mathbf v=(2,-1,4)$ 사이의 각은?`,
  o: [R`$90°$`, R`$60°$`, R`$45°$`, R`$0°$`], a: 0,
  h: R`내적부터 계산.`,
  e: R`$\mathbf u\cdot\mathbf v=6-2-4=0$ → $\cos\theta=0$ → $90°$.`,
  r: "1.1–2 노트 내적과 각" });
Q({ id: "m22-02", ch: "1.3", kind: K, src: S + " 2번",
  q: R`세 점 $A(0,1,1)$, $B(1,0,1)$, $C(1,1,0)$을 지나는 평면의 방정식은?`,
  o: [R`$x+y+z=2$`, R`$x+y+z=0$`, R`$x-y+z=0$`, R`$x+y+z=3$`], a: 0,
  h: R`$\overrightarrow{AB}\times\overrightarrow{AC}$가 법선벡터.`,
  e: R`$\overrightarrow{AB}=(1,-1,0)$, $\overrightarrow{AC}=(1,0,-1)$ → 둘에 수직인 $\mathbf n=(1,1,1)$. $x+y+z=d$에 $A$ 대입 → $d=2$.`,
  r: "1.3 노트 평면의 방정식" });
Q({ id: "m22-03", ch: "2.1-2", kind: K, cat: "개념", src: S + " 3번",
  q: R`다음 중 $(A+B)^2$과 같은 것을 모두 고르면?
1. $A^2+2AB+B^2$
2. $A(A+B)+B(B+A)$
3. $(A+B)(B+A)$
4. $A^2+AB+BA+B^2$`,
  o: [R`2, 3, 4`, R`1, 2, 3, 4`, R`4`, R`1, 4`], a: 0, 
  h: R`행렬곱은 교환법칙이 성립하지 않는다. $AB=BA$일 때만 같아지는 건?`,
  e: R`$(A+B)^2=(A+B)(A+B)=(A+B)(B+A)=A(A+B)+B(B+A)=A^2+AB+BA+B^2$.
1번은 $AB+BA=2AB$, 즉 $AB=BA$일 때만 성립한다.`,
  r: "2.1–2 노트 행렬곱의 성질 (교환법칙 불성립)" });
Q({ id: "m22-04", ch: "2.3", kind: K, src: S + " 4번",
  q: R`$T(x_1,x_2,x_3)=(x_1+5x_2-3x_3,\ x_2-5x_3)$의 표준행렬은?`,
  o: [R`$\begin{bmatrix}1&5&-3\\0&1&-5\end{bmatrix}$`, R`$\begin{bmatrix}1&0\\5&1\\-3&-5\end{bmatrix}$`, R`$\begin{bmatrix}1&5&-3\\1&-5&0\end{bmatrix}$`, R`$\begin{bmatrix}1&5\\-3&1\\-5&0\end{bmatrix}$`], a: 0,
  h: R`$A=[T(\mathbf e_1)\ T(\mathbf e_2)\ T(\mathbf e_3)]$, 크기는 $2\times3$.`,
  e: R`$T(\mathbf e_1)=(1,0)$, $T(\mathbf e_2)=(5,1)$, $T(\mathbf e_3)=(-3,-5)$를 열로 → $\begin{bmatrix}1&5&-3\\0&1&-5\end{bmatrix}$. $3\times2$ 보기는 전치한 것.`,
  r: "2.3 노트 표준행렬" });
Q({ id: "m22-05", ch: "2.5", kind: K, src: S + " 5번",
  q: R`$x+by=0,\ x-2y-z=0,\ y+z=0$에 행축약을 적용하면 $b=b_1$일 때 행 교환이 발생하고, $b=b_2$일 때 피벗이 2개이다. $b_1-b_2$는?`,
  o: [R`$-1$`, R`$1$`, R`$-3$`, R`$0$`], a: 0,
  h: R`R2 − R1 후 두 번째 피벗 자리에 $-2-b$가 온다.`,
  e: R`R2 − R1 → $(0,-2-b,-1)$. $-2-b=0$이면 행 교환 필요 → $b_1=-2$.
피벗이 2개가 되려면 $(0,-2-b,-1)$이 $(0,1,1)$과 평행 → $-2-b=-1$ → $b_2=-1$. $b_1-b_2=-1$.`,
  r: "2.5 노트 행축약 알고리즘" });
Q({ id: "m22-06", ch: "2.5", kind: K, src: S + " 6번",
  q: R`$[A\,|\,\mathbf b]=\left[\begin{array}{ccc|c}1&3&4&7\\3&9&7&6\end{array}\right]$의 일반해는?`,
  o: [R`$(-5,0,3)+\lambda(-3,1,0)$`, R`$(7,0,0)+\lambda(-3,1,0)$`, R`$(-5,0,3)+\lambda(3,1,0)$`, R`$(-5,3,0)+\lambda(-4,0,1)$`], a: 0,
  h: R`R2 − 3R1 → $[0\ 0\ -5\,|\,-15]$. 피벗은 1열과 3열.`,
  e: R`$\sim\left[\begin{array}{ccc|c}1&3&0&-5\\0&0&1&3\end{array}\right]$. 자유변수 $x_2=\lambda$: $x_1=-5-3\lambda$, $x_3=3$ → $(-5,0,3)+\lambda(-3,1,0)$.`,
  r: "2.5 노트 일반해" });
Q({ id: "m22-07", ch: "2.7-8", kind: K, src: S + " 7번",
  q: R`$\begin{bmatrix}I&0&0\\C&I&0\\A&B&I\end{bmatrix}^{-1}=\begin{bmatrix}I&0&0\\Z&I&0\\X&Y&I\end{bmatrix}$일 때 $X$는?`,
  o: [R`$-A+BC$`, R`$-A$`, R`$-A-BC$`, R`$A-CB$`], a: 0,
  h: R`두 행렬을 곱해서 $I$와 비교. (2,1)블록 → $Z$, (3,1)블록 → $X$.`,
  e: R`(2,1): $C+Z=0$ → $Z=-C$. (3,2): $B+Y=0$ → $Y=-B$. (3,1): $A+BZ+X=0$ → $X=-A-BZ=-A+BC$. 블록 곱은 순서($BC$ vs $CB$)에 주의.`,
  r: "2.7–8 노트 블록행렬의 곱" });
Q({ id: "m22-08", ch: "2.7-8", kind: K, src: S + " 8번",
  q: R`$A=LU$, $L=\begin{bmatrix}1&0&0&0\\-3&1&0&0\\3&-2&1&0\\-5&4&-1&1\end{bmatrix}$, $U=\begin{bmatrix}1&3&4&0\\0&3&5&2\\0&0&-2&0\\0&0&0&1\end{bmatrix}$, $\mathbf b=(1,-2,-1,2)$일 때 $A\mathbf x=\mathbf b$의 해는?`,
  o: [R`$(3,-2,1,1)$`, R`$(1,1,-2,1)$`, R`$(-3,2,1,1)$`, R`$(3,-2,-1,1)$`], a: 0,
  h: R`$L\mathbf y=\mathbf b$ (전진대입) → $U\mathbf x=\mathbf y$ (후진대입).`,
  e: R`$L\mathbf y=\mathbf b$: $y_1=1$, $y_2=-2+3=1$, $y_3=-1-3+2=-2$, $y_4=2+5-4-2=1$ → $\mathbf y=(1,1,-2,1)$.
$U\mathbf x=\mathbf y$: $x_4=1$, $-2x_3=-2$ → $x_3=1$, $3x_2+5+2=1$ → $x_2=-2$, $x_1-6+4=1$ → $x_1=3$.`,
  r: "2.7–8 노트 LU 분해" });
Q({ id: "m22-09", ch: "3.1-2", kind: K, src: S + " 9번",
  q: R`$B=\begin{bmatrix}1&0&1\\1&1&2\\1&2&1\end{bmatrix}$일 때 $\det(B^4)$는?`,
  o: [R`$16$`, R`$-16$`, R`$-8$`, R`$8$`], a: 0,
  h: R`$\det B$를 먼저 구하고 $\det(B^4)=(\det B)^4$.`,
  e: R`1행 전개: $\det B=1\cdot(1-4)+1\cdot(2-1)=-2$. $(-2)^4=16$. 짝수 거듭제곱이라 음수가 될 수 없다.`,
  r: "3.1–2 노트 $\det(AB)=\det A\det B$" });
Q({ id: "m22-10", ch: "4.3-4", kind: K, src: S + " 10번",
  q: R`부분공간 $\{(a,b,c): a-3b+c=0,\ b-2c=0,\ 2b-c=0\}$의 차원은?`,
  o: [R`$0$`, R`$1$`, R`$2$`, R`$3$`], a: 0,
  h: R`이 부분공간은 $\mathrm{Nul}A$. $A$에 피벗이 몇 개?`,
  e: R`$A=\begin{bmatrix}1&-3&1\\0&1&-2\\0&2&-1\end{bmatrix}$는 피벗 3개 → $A\mathbf x=\mathbf 0$은 자명해만 → $\mathcal H=\{\mathbf 0\}$, 차원 0. 식 3개라 차원 0이라고 외우면 안 되고 실제로 피벗을 세야 한다.`,
  r: "4.3–4 노트 p.5 dim Nul(A) = n − r" });

const T = [
 ["1.1-2", false, R`$\mathbf u=(1,-2,1)$과 $\mathbf v=(0,-1,1)$의 선형결합으로 $\mathbf w=(3,3,6)$을 표현할 수 있다.`, R`$\mathbf u$, $\mathbf v$의 성분 합은?`, R`$\mathbf u$, $\mathbf v$ 모두 성분 합이 0이라 선형결합도 성분 합이 0. $\mathbf w$는 합이 12라 표현 불가.`, "1.1–2 노트 선형결합"],
 ["1.3", true, R`$\mathbb R^3$에서 어떤 직선에 평행인 두 직선은 평행이다.`, R`방향벡터가 같은 방향.`, R`평행 = 방향벡터가 상수배. 두 직선 모두 같은 방향벡터의 상수배를 가지므로 서로 평행.`, "1.3 노트 직선"],
 ["2.1-2", true, R`행렬 $B$의 열들이 선형종속이면 $AB$의 열들도 선형종속이다.`, R`$B\mathbf c=\mathbf 0$ ($\mathbf c\ne\mathbf 0$)이면 $AB\mathbf c=?$`, R`$B\mathbf c=\mathbf 0$이면 $AB\mathbf c=A\mathbf 0=\mathbf 0$. 같은 계수로 $AB$의 열도 종속. (반대로 '독립이면 독립'은 거짓, 2024 중간 12번.)`, "2.1–2 노트"],
 ["2.3", false, R`$3\times2$ 행렬 $A$가 나타내는 선형변환 $\mathbf x\mapsto A\mathbf x$는 일대일이 될 수 없다.`, R`$A=\begin{bmatrix}1&0\\0&1\\1&1\end{bmatrix}$.`, R`열이 2개이고 둘 다 피벗열이면 일대일. 예 $\begin{bmatrix}1&0\\0&1\\1&1\end{bmatrix}$. 일대일이 될 수 없는 건 열이 행보다 많을 때(위로가 될 수 없는 건 행이 열보다 많을 때).`, "2.3 노트 일대일"],
 ["4.3-4", true, R`$m\times n$ 행렬 $A$의 랭크가 $n$이면 $A\mathbf x=\mathbf b$는 항상 해가 1개 이하이다.`, R`자유변수가 없다.`, R`rank $=n$이면 모든 열이 피벗열 → 자유변수 없음 → 해가 있으면 유일. 없을 수도 있으니 '1개 이하'.`, "4.3–4 노트 p.8 Theorem 4.9"],
 ["2.6", true, R`$n\times n$ 행렬 $A$에 대해 $AD=I$인 $D$가 존재하면 $CA=I$인 $C$가 존재한다.`, R`정사각행렬은 한쪽 역행렬이 있으면 가역.`, R`정사각에서 $AD=I$이면 IMT에 의해 $A$는 가역이고 $C=D=A^{-1}$.`, "2.6 노트 가역행렬 정리"],
 ["2.7-8", false, R`$A$와 $D$가 가역이면 블록행렬 $\begin{bmatrix}A&B\\C&D\end{bmatrix}$도 가역이다.`, R`$A=B=C=D=I_2$이면?`, R`반례: 모든 블록이 $I_2$이면 1행 블록 = 2행 블록이라 행렬식 0. 블록 삼각행렬일 때만 대각 블록의 가역성으로 결정된다.`, "2.7–8 노트 블록행렬"],
 ["3.1-2", true, R`$5\times6$ 행렬 $A$에 대하여 $\det(A^TA)=0$이다.`, R`$A^TA$는 $6\times6$인데 rank는?`, R`$\mathrm{rank}(A^TA)\le\mathrm{rank}A\le5<6$ → $6\times6$ 행렬이 가역이 아니므로 $\det=0$.`, "3.1–2 노트, 4.3–4 노트 rank"],
 ["4.1-2", true, R`$F$가 $3\times2$ 행렬이고 $\mathcal H$가 $FA=0$을 만족하는 $2\times4$ 행렬 $A$의 집합이면 $\mathcal H$는 부분공간이다.`, R`영행렬, 합, 상수배를 확인.`, R`$F0=0$, $F(A+B)=FA+FB=0$, $F(cA)=cFA=0$ → 세 조건 모두 성립.`, "4.1–2 노트 p.2 Def 4.2"],
 ["4.3-4", false, R`벡터공간 $\mathcal V$의 원소 $\mathbf v_1,\dots,\mathbf v_p$가 선형종속이면 $\mathcal V$의 차원은 $p$ 이하이다.`, R`$\mathbb R^3$에서 $\mathbf e_1$, $2\mathbf e_1$.`, R`반례: $\mathbf v_1=\mathbf e_1$, $\mathbf v_2=2\mathbf e_1$은 종속이지만 $\dim\mathbb R^3=3>2$. 종속인 집합은 차원에 대해 아무것도 말해주지 않는다.`, "4.3–4 노트 p.2 Theorem 4.2"]
];
T.forEach(([ch, a, q, h, e, r], i) => OX({ id: "m22-" + (11 + i), ch, kind: K, src: S + " " + (11 + i) + "번", q, a, h, e, r }));
})();
