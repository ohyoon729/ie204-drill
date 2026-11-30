/* 2024학년도 중간고사 (2024. 10. 23.) — 정답지 기준 */
(function () {
const S = "2024 중간", K = "중간";
Q({ id: "m24-01", ch: "1.1-2", kind: K, src: S + " 1번",
  q: R`$\mathbf v_i$는 시계 중심에서 $i$시 정각의 시침 끝으로 가는 벡터이다 ($i=1,\dots,12$). $\mathbf v_{10}$을 제외한 나머지 11개를 모두 더한 벡터 $\mathbf v$와 같은 것은?`,
  o: [R`$\mathbf v_4$`, R`$\mathbf v_{10}$`, R`$\mathbf 0$`, R`$-\mathbf v_4$`], a: 0,
  h: R`12개를 모두 더하면 대칭이라 $\mathbf 0$.`,
  e: R`$\mathbf v_1+\dots+\mathbf v_{12}=\mathbf 0$ → $\mathbf v=-\mathbf v_{10}$. 10시의 반대 방향은 4시 → $\mathbf v=\mathbf v_4$.`,
  r: "1.1–2 노트 벡터의 덧셈" });
Q({ id: "m24-02", ch: "1.3", kind: K, src: S + " 2번",
  q: R`평면 $P_i:\ 2w+4x+6y+8z=a_i$ ($i=1,2$)는 평면 $P:\ w+2x+3y+4z=5$를 $(3-2i)\mathbf n$ 방향으로 3만큼 평행이동한 평면이다 ($\mathbf n=(1,2,3,4)$). $a_1+a_2$는?`,
  o: [R`$20$`, R`$10$`, R`$40$`, R`$20+6\sqrt{30}$`], a: 0,
  h: R`$i=1$이면 $+\mathbf n$ 방향, $i=2$면 $-\mathbf n$ 방향으로 같은 거리. 법선이 $2\mathbf n$이라 상수도 2배.`,
  e: R`$P$ 위의 점 $\mathbf v$를 옮긴 점 $\mathbf u_i=\mathbf v+3(3-2i)\mathbf n/\|\mathbf n\|$. $a_i=2\mathbf n\cdot\mathbf u_i=10+6(3-2i)\|\mathbf n\|$.
$i=1,2$에서 $(3-2i)=1,-1$이라 이동분이 상쇄 → $a_1+a_2=20$. 식 양변이 2배된 것($2\mathbf n$)을 놓치면 10.`,
  r: "1.3 노트 평면의 방정식, 평행이동" });
Q({ id: "m24-03", ch: "2.1-2", kind: K, src: S + " 3번",
  q: R`$S=\begin{bmatrix}0&1&0&0&0\\0&0&1&0&0\\0&0&0&1&0\\0&0&0&0&1\\0&0&0&0&0\end{bmatrix}$일 때 $S^k\ne O$인 자연수 $k$를 모두 고르면?`,
  o: [R`$1,2,3,4$`, R`$1,2,3,4,5$`, R`$1,2,3$`, R`$1,2$`], a: 0, 
  h: R`$AS$는 $A$의 열을 오른쪽으로 한 칸씩 밀고 첫 열에 $\mathbf 0$을 넣는다.`,
  e: R`$S=[\mathbf 0\ \mathbf e_1\ \mathbf e_2\ \mathbf e_3\ \mathbf e_4]$. 곱할 때마다 열이 한 칸씩 밀려 $S^2=[\mathbf 0\ \mathbf 0\ \mathbf e_1\ \mathbf e_2\ \mathbf e_3]$, …, $S^4=[\mathbf 0\ \mathbf 0\ \mathbf 0\ \mathbf 0\ \mathbf e_1]\ne O$, $S^5=O$.`,
  r: "2.1–2 노트 행렬곱의 열 관점" });
Q({ id: "m24-04", ch: "2.3", kind: K, src: S + " 4번",
  q: R`$T$는 $\mathbb R^2$의 벡터를 시계방향으로 $7\pi/8$만큼 회전시킨 후 $x_1$축에 대칭시키는 선형변환이다. $T(\mathbf e_1)$과 $T(\mathbf e_1+\mathbf e_2)$ 사이의 각은?`,
  o: [R`$\pi/4$`, R`$7\pi/8$`, R`$\pi/8$`, R`$3\pi/4$`], a: 0,
  h: R`회전과 대칭은 두 벡터 사이의 각을 바꾸지 않는다.`,
  e: R`회전·대칭은 길이와 각을 보존하므로 답은 $\mathbf e_1$과 $\mathbf e_1+\mathbf e_2$ 사이의 각. $\cos\varphi=\frac{1}{1\cdot\sqrt2}$ → $\pi/4$. 회전각 $7\pi/8$은 함정.`,
  r: "2.3 노트 회전·대칭 변환" });
Q({ id: "m24-05", ch: "2.6", kind: K, src: S + " 5번",
  q: R`$\begin{bmatrix}4&-1&-1&-1\\-1&4&-1&-1\\-1&-1&4&-1\\-1&-1&-1&4\end{bmatrix}^{-1}=\begin{bmatrix}a&b&b&b\\b&a&b&b\\b&b&a&b\\b&b&b&a\end{bmatrix}$일 때 $(a,b)$는?`,
  o: [R`$(2/5,\ 1/5)$`, R`$(1/5,\ 2/5)$`, R`$(1/4,\ -1)$`, R`$(1/4,\ 1/5)$`], a: 0,
  h: R`$AB=I$의 대각성분 하나, 비대각성분 하나만 계산하면 식 두 개.`,
  e: R`대각: $4a-3b=1$. 비대각: $-a+4b-2b=2b-a=0$ → $a=2b$. 대입: $8b-3b=1$ → $b=1/5$, $a=2/5$.
역행렬의 성분을 원래 행렬 성분의 역수로 쓴 $(1/4,-1)$은 흔한 착각.`,
  r: "2.6 노트 역행렬의 정의 $AB=I$" });
Q({ id: "m24-06", ch: "2.5", kind: K, src: S + " 6번",
  q: R`$[A\,|\,\mathbf b]=\left[\begin{array}{ccccc|c}1&2&-5&-6&0&5\\0&1&-6&-3&0&2\\0&0&0&0&1&1\\0&0&0&0&0&0\end{array}\right]$의 일반해를 $\mathbf x_p+\lambda_1\mathbf u+\lambda_2\mathbf w$로 쓸 때 자유변수 $x_3$에 대응하는 $\mathbf u$는?`,
  o: [R`$(-7,6,1,0,0)$`, R`$(7,-6,1,0,0)$`, R`$(5,6,1,0,0)$`, R`$(0,3,0,1,0)$`], a: 0,
  h: R`R1 − 2R2로 기약사다리꼴을 만든 뒤 $x_3=1,\ x_4=0$, 우변 0으로 풀기.`,
  e: R`R1 − 2R2 → $[1\ 0\ 7\ 0\ 0\,|\,1]$. 자유변수 $x_3,x_4$.
$x_3=1$: $x_1=-7$, $x_2=6$ → $(-7,6,1,0,0)$. $x_4=1$: $(0,3,0,1,0)$. 특수해 $(1,2,0,0,1)$.
부호를 그대로 옮긴 $(7,-6,\dots)$은 이항할 때 부호를 안 바꾼 실수.`,
  r: "2.5 노트 일반해 구하기" });
Q({ id: "m24-07", ch: "2.7-8", kind: K, src: S + " 7번",
  q: R`$A=\begin{bmatrix}1&0&0&0\\3&-1&0&0\\0&0&-1&0\\a&0&-3&1\end{bmatrix}$의 역행렬의 $(4,1)$ 성분은?`,
  o: [R`$-a$`, R`$a$`, R`$3a$`, R`$-3a$`], a: 0,
  h: R`$A=\begin{bmatrix}B&0\\C&-B\end{bmatrix}$, $B=\begin{bmatrix}1&0\\3&-1\end{bmatrix}$. $B^2=I$임을 확인해 보자.`,
  e: R`블록 하삼각 역행렬 $\begin{bmatrix}A_{11}&0\\A_{21}&A_{22}\end{bmatrix}^{-1}=\begin{bmatrix}A_{11}^{-1}&0\\-A_{22}^{-1}A_{21}A_{11}^{-1}&A_{22}^{-1}\end{bmatrix}$.
$B^2=I$라 $B^{-1}=B$, $(-B)^{-1}=-B$. 왼쪽 아래 블록 $=BCB$이고 $C=\begin{bmatrix}0&0\\a&0\end{bmatrix}$이면 $BCB=-C$ → $(4,1)$ 성분 $-a$.
결과적으로 $A^{-1}$은 $A$와 $(4,1)$ 성분만 부호가 다르다.`,
  r: "2.7–8 노트 블록행렬의 역행렬" });
Q({ id: "m24-08", ch: "2.7-8", kind: K, src: S + " 8번",
  q: R`$PA=LU$, $P=\begin{bmatrix}0&1&0&0\\0&0&1&0\\0&0&0&1\\1&0&0&0\end{bmatrix}$, $L=\begin{bmatrix}1&0&0&0\\2&1&0&0\\-1&0&1&0\\-4&3&-5&1\end{bmatrix}$, $U=\begin{bmatrix}1&-2&-4&-3\\0&-3&1&0\\0&0&2&1\\0&0&0&1\end{bmatrix}$, $\mathbf b=(9,1,7,0)$일 때 $A\mathbf x=\mathbf b$의 해는?`,
  o: [R`$(2,-2,-1,3)$`, R`$(1,5,1,3)$`, R`$(3,-1,-2,2)$`, R`$(9,1,7,0)$`], a: 0,
  h: R`$LU\mathbf x=P\mathbf b$. 먼저 $\mathbf b'=P\mathbf b$, 그다음 $L\mathbf y=\mathbf b'$ (전진대입), $U\mathbf x=\mathbf y$ (후진대입).`,
  e: R`$\mathbf b'=P\mathbf b=(1,7,0,9)$. $L\mathbf y=\mathbf b'$ → $\mathbf y=(1,5,1,3)$.
$U\mathbf x=\mathbf y$ → $x_4=3$, $2x_3+3=1$ → $x_3=-1$, $-3x_2-1=5$ → $x_2=-2$, $x_1+4+4-9=1$ → $x_1=2$.
$(1,5,1,3)$은 중간 단계 $\mathbf y$에서 멈춘 값.`,
  r: "2.7–8 노트 LU 분해로 연립방정식 풀기" });
Q({ id: "m24-09", ch: "3.1-2", kind: K, src: S + " 9번",
  q: R`$C=\begin{bmatrix}0&5&4&-1&0\\2&1&0&0&0\\3&0&1&0&0\\a&0&0&1&0\\b&0&0&0&1\end{bmatrix}$의 행렬식은?`,
  o: [R`$a-22$`, R`$22-a$`, R`$a-22+b$`, R`$-22$`], a: 0,
  h: R`$C=\begin{bmatrix}0&A\\B&I\end{bmatrix}$ ($A=[5\ 4\ -1\ 0]$, $B=[2\ 3\ a\ b]^T$). 오른쪽에 $\begin{bmatrix}I&0\\-B&I\end{bmatrix}$를 곱해 보자.`,
  e: R`$\begin{bmatrix}0&A\\B&I\end{bmatrix}\begin{bmatrix}I&0\\-B&I\end{bmatrix}=\begin{bmatrix}-AB&A\\0&I\end{bmatrix}$ → $\det C=\det(-AB)=-(10+12-a+0)=a-22$.
$b$에는 $A$의 4번째 성분 0이 곱해져 사라진다.`,
  r: "3.1–2 노트 블록행렬의 행렬식" });
Q({ id: "m24-10", ch: "2.6", kind: K, cat: "개념", src: S + " 10번",
  q: R`$n\times n$ 행렬 $A$가 가역인 것과 **동치가 아닌** 것을 모두 고르면?
1. $AC=I_n$인 행렬 $C$가 존재한다.
2. 모든 $\mathbf b$에 대해 $A\mathbf x=\mathbf b$의 해가 정확히 한 개 존재한다.
3. $A$의 열의 집합은 선형독립이다.
4. $\det A^T=0$.
5. $\mathrm{rank}\,A=n$.
6. $\dim\mathbf N(A)=n$.
7. $A$의 행의 집합은 $\mathbb R^n$의 기저이다.`,
  o: [R`4, 6`, R`4`, R`6`, R`1, 4, 6`], a: 0, 
  h: R`가역이면 $\det A^T=\det A\ne0$, $\dim\mathbf N(A)=0$.`,
  e: R`4는 $\det A^T\ne0$이어야 하고, 6은 $\dim\mathbf N(A)=0$이어야 한다. 1(정사각이면 오른쪽 역행렬만 있어도 가역), 2, 3, 5, 7은 모두 IMT 조건.`,
  r: "2.6 노트 가역행렬 정리, 4.3–4 노트 p.8 Theorem 4.8" });

const T = [
 ["2.3", true, R`$\mathbb R^2$의 벡터를 $x_1$축에 대칭시킨 후 다시 직선 $x_2=x_1$에 대칭시키는 선형변환은 회전 변환이다.`, R`$\mathbf e_1$, $\mathbf e_2$가 어디로 가는지 추적.`, R`$\mathbf e_1\to\mathbf e_1\to\mathbf e_2$, $\mathbf e_2\to-\mathbf e_2\to-\mathbf e_1$. 표준행렬 $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$ = 반시계 $\pi/2$ 회전. (대칭 두 번 = 회전)`, "2.3 노트 선형변환의 합성"],
 ["2.1-2", false, R`$B$의 열이 선형독립이면 $AB$의 열은 선형독립이다.`, R`$A$가 열을 뭉개 버리면?`, R`반례: $A=[\mathbf e_1\ \mathbf e_1]$, $B=I_2$. $B$의 열은 독립이지만 $AB=A$의 열은 같아서 종속.`, "2.1–2 노트 행렬곱"],
 ["2.7-8", false, R`$A=\begin{bmatrix}0&0&0&1\\2&0&2&0\\0&3&0&0\\4&0&0&0\end{bmatrix}$, $A^{-1}=\begin{bmatrix}0&0&0&1/4\\0&0&1/3&0\\0&1/2&0&-1/4\\1&0&0&0\end{bmatrix}$, $B=A+\begin{bmatrix}1\\1\\1\\1\end{bmatrix}\begin{bmatrix}1&0&-1&-1\end{bmatrix}$이면 $B$는 가역이다.`, R`$\det(I_n+UV^T)=\det(I_k+V^TU)$를 이용. $\mathbf v^TA^{-1}\mathbf u$를 계산.`, R`$B=A(I+A^{-1}\mathbf u\mathbf v^T)$ → $\det B=\det A\cdot(1+\mathbf v^TA^{-1}\mathbf u)$. $A^{-1}\mathbf u=(1/4,1/3,1/4,1)$, $\mathbf v^TA^{-1}\mathbf u=1/4-1/4-1=-1$ → $\det B=0$, 가역 아님.`, "2.7–8 노트, 3.1–2 노트 행렬식"],
 ["3.1-2", true, R`$n\times n$ 순열행렬 $P,Q$에 대해 $\det(P-Q)=0$이다.`, R`모든 성분이 1인 벡터 $\mathbf 1$을 곱해 보자.`, R`순열행렬은 각 행에 1이 하나씩이라 $P\mathbf 1=Q\mathbf 1=\mathbf 1$ → $(P-Q)\mathbf 1=\mathbf 0$. 0이 아닌 해가 있으니 가역이 아니고 $\det=0$.`, "3.1–2 노트 행렬식과 가역성"],
 ["2.4", false, R`$A\mathbf x=\begin{bmatrix}0\\1\end{bmatrix}$의 해가 $\mathbf x=(1,2,3)$으로 유일한 행렬 $A$가 존재한다.`, R`$A$는 $2\times3$. 자유변수가 생길까?`, R`$A$는 $2\times3$이라 rank ≤ 2 < 3 → 자유변수가 있어 해는 없거나 무수히 많다. 유일할 수 없다.`, "2.4 노트 해의 개수"],
 ["4.1-2", false, R`$\mathcal W=\{(x,y):xy\ge0\}$ (1사분면과 3사분면의 합집합)은 부분공간이다.`, R`$\mathbf e_1$과 $-\mathbf e_2$를 더해 보자.`, R`$\mathbf e_1$, $-\mathbf e_2$는 모두 $\mathcal W$에 있지만 합 $(1,-1)$은 $xy=-1<0$이라 밖. 덧셈에 닫혀 있지 않다.`, "4.1–2 노트 p.2 Def 4.2"],
 ["4.3-4", true, R`유한차원 부분공간 $\mathcal V$, $\mathcal W$와 선형변환 $T:\mathcal V\to\mathcal W$에 대해 $T(\mathcal V)$는 부분공간이고 $\dim T(\mathcal V)\le\dim\mathcal V$이다.`, R`$\mathcal V$의 기저 $\{\mathbf v_1,\dots,\mathbf v_p\}$의 상 $T(\mathbf v_i)$들이 $T(\mathcal V)$를 생성한다.`, R`$\mathbf y=T(c_1\mathbf v_1+\dots+c_p\mathbf v_p)=c_1T(\mathbf v_1)+\dots$ → $T(\mathcal V)=\mathrm{Span}\{T(\mathbf v_i)\}$. 생성집합에서 기저를 뽑으면 $p$개 이하 → $\dim T(\mathcal V)\le p$.`, "4.1–2 노트 p.9 Spanning Set Theorem"],
 ["3.1-2", false, R`$5\times6$ 행렬 $A$는 항상 $\det(AA^T)=0$이다.`, R`$A=[I_5\ \ \mathbf 0]$이면 $AA^T=?$`, R`반례 $A=[I_5\ \mathbf 0]$: $AA^T=I_5$, $\det=1$. ($6\times5$ 행렬 $B$의 $BB^T$는 $6\times6$인데 rank ≤ 5라 항상 $\det=0$.)`, "3.1–2 노트, 4.3–4 노트 rank"],
 ["4.1-2", false, R`부분공간 $\mathcal H$의 임의의 원소가 유한집합 $S$의 원소들의 선형결합으로 유일하게 표현되면 $S$는 $\mathcal H$의 기저이다.`, R`$S$의 원소가 $\mathcal H$ 밖에 있을 수도 있다.`, R`반례: $\mathcal H=\{(s,t,t)\}$, $S=\{(1,0,1),(0,1,1),(0,1,0)\}$. $\mathcal H$의 원소는 $s\mathbf v_1+(t-s)\mathbf v_2+s\mathbf v_3$으로 유일하게 표현되지만 $\mathbf v_1\notin\mathcal H$라 기저가 아니다.`, "4.1–2 노트 p.8 Def 4.4"],
 ["4.1-2", true, R`$C[a,b]$의 부분집합 $\mathcal H=\{f\in C[a,b]:f(a)=f(b)\}$는 부분공간이다.`, R`영함수, 합, 상수배를 차례로 확인.`, R`영함수: $0=0$ ✓. $f,g\in\mathcal H$면 $(f+g)(a)=f(b)+g(b)=(f+g)(b)$ ✓. $cg(a)=cg(b)$ ✓.`, "4.1–2 노트 p.1 Example 4.2, p.2 Def 4.2"]
];
T.forEach(([ch, a, q, h, e, r], i) => OX({ id: "m24-" + (11 + i), ch, kind: K, src: S + " " + (11 + i) + "번", q, a, h, e, r }));
})();
