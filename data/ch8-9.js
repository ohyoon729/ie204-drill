/* Ch.8 외적, Ch.9 벡터함수·그래디언트 — 강의노트 8.1–2, 9.1–4, 9.5 기준 */
(function () {
const K = "노트";
const ox = (id, ch, src, a, q, h, e, r) => OX({ id, ch, kind: K, src, q, a, h, e, r });

/* ---------- 8.1–2 ---------- */
ox("c81-01", "8.1-2", "노트 개념 OX", true, R`$\mathbf a\times\mathbf b$는 $\mathbf a$와 $\mathbf b$ 모두에 수직이다.`, R`$(\mathbf a\times\mathbf b)\cdot\mathbf a$를 행렬식으로 쓰면 같은 행이 두 개.`,
  R`$(\mathbf a\times\mathbf b)\cdot\mathbf a=\det[\mathbf a;\mathbf a;\mathbf b]=0$. 방향은 오른손 법칙으로 정해진다.`, "8.1–2 노트 p.3 Theorem 8.1");
ox("c81-02", "8.1-2", "노트 개념 OX", true, R`$\|\mathbf a\times\mathbf b\|=\|\mathbf a\|\|\mathbf b\|\sin\theta$이고, 이는 $\mathbf a,\mathbf b$가 만드는 평행사변형의 넓이이다.`, R`밑변 $\|\mathbf a\|$, 높이 $\|\mathbf b\|\sin\theta$.`,
  R`노트 Theorem 8.2. 삼각형 넓이는 그 절반. 결과적으로 $\mathbf a\times\mathbf b=\mathbf 0$ ⇔ 두 벡터가 평행.`, "8.1–2 노트 p.4 Theorem 8.2");
ox("c81-03", "8.1-2", "노트 개념 OX", false, R`외적은 교환법칙이 성립한다: $\mathbf a\times\mathbf b=\mathbf b\times\mathbf a$.`, R`$\mathbf i\times\mathbf j$와 $\mathbf j\times\mathbf i$.`,
  R`반교환: $\mathbf b\times\mathbf a=-(\mathbf a\times\mathbf b)$. 예 $\mathbf i\times\mathbf j=\mathbf k$, $\mathbf j\times\mathbf i=-\mathbf k$.`, "8.1–2 노트 p.5 Example 8.5, p.6 Theorem 8.3");
ox("c81-04", "8.1-2", "노트 개념 OX", false, R`외적은 결합법칙이 성립한다: $\mathbf a\times(\mathbf b\times\mathbf c)=(\mathbf a\times\mathbf b)\times\mathbf c$.`, R`$\mathbf i\times(\mathbf i\times\mathbf j)$와 $(\mathbf i\times\mathbf i)\times\mathbf j$.`,
  R`$\mathbf i\times(\mathbf i\times\mathbf j)=\mathbf i\times\mathbf k=-\mathbf j$, $(\mathbf i\times\mathbf i)\times\mathbf j=\mathbf 0\times\mathbf j=\mathbf 0$. 결합법칙 불성립.`, "8.1–2 노트 p.6 (8.9)");
ox("c81-05", "8.1-2", "노트 개념 OX", true, R`외적은 덧셈에 대해 분배법칙이 성립하고 $(l\mathbf a)\times\mathbf b=l(\mathbf a\times\mathbf b)=\mathbf a\times(l\mathbf b)$이다.`, R`성분 공식이 각 변수에 대해 선형.`,
  R`노트 Theorem 8.3 (a), (b). 그래서 $(\mathbf a\pm\mathbf b)\times(\mathbf a\mp\mathbf b)$ 같은 식을 전개할 수 있다 (2024·2025 기말).`, "8.1–2 노트 p.6 Theorem 8.3");
ox("c81-06", "8.1-2", "노트 개념 OX", true, R`두 평면의 교선의 방향벡터는 두 법선벡터의 외적이다.`, R`교선은 두 평면에 모두 놓여 있어 두 법선에 모두 수직.`,
  R`교선 방향 $\perp\mathbf n_1$, $\perp\mathbf n_2$ → $\mathbf n_1\times\mathbf n_2$ 방향 (노트 Example 8.7).`, "8.1–2 노트 p.7 Example 8.7");
Q({ id: "p81-01", ch: "8.1-2", kind: K, src: "노트 8.1–2 Example 8.4",
  q: R`세 점 $P(1,4,6)$, $Q(-2,5,-1)$, $R(1,-1,1)$을 꼭짓점으로 하는 삼각형의 넓이는?`,
  o: [R`$\dfrac{5\sqrt{82}}{2}$`, R`$5\sqrt{82}$`, R`$\dfrac{\sqrt{82}}{2}$`, R`$25$`], a: 0,
  h: R`$\overrightarrow{PQ}\times\overrightarrow{PR}$의 크기의 절반.`,
  e: R`$\overrightarrow{PQ}=(-3,1,-7)$, $\overrightarrow{PR}=(0,-5,-5)$, 외적 $=(-40,-15,15)$.
$\|(-40,-15,15)\|=\sqrt{2050}=5\sqrt{82}$ (평행사변형) → 삼각형은 절반 $\frac{5\sqrt{82}}{2}$.`,
  r: "8.1–2 노트 p.5 Example 8.3–8.4" });
Q({ id: "p81-02", ch: "8.1-2", kind: K, src: "노트 8.1–2 Example 8.7",
  q: R`평면 $3x-y+z=5$와 $x+y-z=3$의 교선과 평행한 벡터는?`,
  o: [R`$(0,1,1)$`, R`$(1,1,0)$`, R`$(4,0,0)$`, R`$(3,-1,1)$`], a: 0,
  h: R`$\mathbf n_1\times\mathbf n_2$.`,
  e: R`$(3,-1,1)\times(1,1,-1)=((-1)(-1)-1\cdot1,\ 1\cdot1-3(-1),\ 3\cdot1-(-1)\cdot1)=(0,4,4)\parallel(0,1,1)$. $(3,-1,1)$은 법선벡터 그 자체라 교선에 수직.`,
  r: "8.1–2 노트 p.7 Example 8.7" });
Q({ id: "p81-03", ch: "8.1-2", kind: K, src: "노트 8.1–2 Example 8.1",
  q: R`$\mathbf a=(3,0,0)$, $\mathbf b=(1,1,0)$일 때 $\mathbf a\times\mathbf b$는?`,
  o: [R`$(0,0,3)$`, R`$(0,0,-3)$`, R`$(3,3,0)$`, R`$(0,3,0)$`], a: 0,
  h: R`$\mathbf a\times\mathbf b=(a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1)$.`,
  e: R`$v_1=0-0=0$, $v_2=0-0=0$, $v_3=3\cdot1-0\cdot1=3$ → $(0,0,3)$. 두 벡터가 $xy$평면에 있으니 외적은 $z$축 방향. 오른손 법칙으로 $+z$.`,
  r: "8.1–2 노트 p.2 Example 8.1" });
Q({ id: "p81-04", ch: "8.1-2", kind: K, src: "노트 8.1–2 Example 8.8",
  q: R`길이 0.25 m 렌치 끝에 40 N의 힘을 렌치와 75°를 이루게 가했다. 볼트 중심에 대한 토크의 크기는?`,
  o: [R`$10\sin75°\approx9.66$ N·m`, R`$10\cos75°\approx2.59$ N·m`, R`$10$ N·m`, R`$160\sin75°$ N·m`], a: 0,
  h: R`$\|\boldsymbol\tau\|=\|\mathbf r\times\mathbf F\|=\|\mathbf r\|\|\mathbf F\|\sin\theta$.`,
  e: R`$0.25\times40\times\sin75°=10\sin75°\approx9.66$. 외적의 크기는 sin. cos를 쓰면 내적(일)과 혼동한 것.`,
  r: "8.1–2 노트 p.8 Torque, Example 8.8" });

/* ---------- 9.1–4 ---------- */
ox("c91-01", "9.1-4", "노트 개념 OX", true, R`벡터함수 $\mathbf r(t)=(f(t),g(t),h(t))$의 극한·연속·미분은 성분별로 계산한다.`, R`Definition (9.1), Theorem 9.1.`,
  R`$\lim\mathbf r=(\lim f,\lim g,\lim h)$, $\mathbf r'=(f',g',h')$. 예: $\lim_{t\to0}((1+t^3),\ te^{-t},\ \frac{\sin t}{t})=(1,0,1)$.`, "9.1–4 노트 p.1 Example 9.2, p.3 Theorem 9.1");
ox("c91-02", "9.1-4", "노트 개념 OX", true, R`$\|\mathbf r(t)\|$가 상수이면 $\mathbf r'(t)$는 항상 $\mathbf r(t)$와 수직이다.`, R`$\mathbf r\cdot\mathbf r=c^2$을 미분.`,
  R`$\frac{d}{dt}(\mathbf r\cdot\mathbf r)=2\mathbf r'\cdot\mathbf r=0$. 원이나 구 위를 움직이면 속도가 반지름에 수직. 이 사실로 $\mathbf T\perp\mathbf T'$도 나온다.`, "9.1–4 노트 p.5 Example 9.6");
ox("c91-03", "9.1-4", "노트 개념 OX", false, R`곡률을 $\kappa=\|d\mathbf T/dt\|$로 정의해도 매개변수와 무관하다.`, R`같은 곡선을 2배 빠르게 돌면 $d\mathbf T/dt$는?`,
  R`$d\mathbf T/dt$는 속도에 따라 달라진다. 그래서 호의 길이로 미분한 $\kappa=\|d\mathbf T/ds\|=\|\mathbf T'(t)\|/\|\mathbf r'(t)\|$로 정의한다 (2025 기말 11번).`, "9.1–4 노트 p.7 Definition 9.1");
ox("c91-04", "9.1-4", "노트 개념 OX", true, R`곡률은 $\kappa(t)=\dfrac{\|\mathbf r'(t)\times\mathbf r''(t)\|}{\|\mathbf r'(t)\|^3}$으로도 구할 수 있다.`, R`$\mathbf r'=s'\mathbf T$, $\mathbf r''=s''\mathbf T+s'\mathbf T'$.`,
  R`$\mathbf r'\times\mathbf r''=(s')^2\mathbf T\times\mathbf T'$이고 $\mathbf T\perp\mathbf T'$ → $\|\mathbf r'\times\mathbf r''\|=(s')^2\|\mathbf T'\|$ → $\kappa=\|\mathbf T'\|/s'$와 같다.`, "9.1–4 노트 p.8 Theorem 9.3");
ox("c91-05", "9.1-4", "노트 개념 OX", true, R`반지름 $a$인 원의 곡률은 $1/a$이다.`, R`큰 원일수록 덜 휜다.`,
  R`$\mathbf r=(a\cos t,a\sin t)$: $\|\mathbf T'\|=1$, $\|\mathbf r'\|=a$ → $\kappa=1/a$.`, "9.1–4 노트 p.8 Example 9.8");
Q({ id: "p91-01", ch: "9.1-4", kind: K, src: "노트 9.1–4 Example 9.7",
  q: R`나선 $\mathbf r(t)=(\cos t,\ \sin t,\ t)$의 $(1,0,0)$부터 $(1,0,2\pi)$까지의 길이는?`,
  o: [R`$2\sqrt2\pi$`, R`$2\pi$`, R`$\sqrt2\pi$`, R`$4\pi$`], a: 0,
  h: R`$\|\mathbf r'(t)\|=\sqrt{\sin^2t+\cos^2t+1}$, $t:0\to2\pi$.`,
  e: R`$\|\mathbf r'\|=\sqrt2$ (상수) → $\int_0^{2\pi}\sqrt2\,dt=2\sqrt2\pi$. 높이 성분 1을 빼먹으면 $2\pi$ (원 둘레).`,
  r: "9.1–4 노트 p.6 Example 9.7" });
Q({ id: "p91-02", ch: "9.1-4", kind: K, src: "노트 9.1–4 Example 9.4",
  q: R`$\mathbf r(t)=(1+t^3)\mathbf i+te^{-t}\mathbf j+\sin2t\,\mathbf k$의 $t=0$에서의 단위 접선벡터는?`,
  o: [R`$\dfrac{1}{\sqrt5}(0,1,2)$`, R`$(0,1,2)$`, R`$\dfrac{1}{\sqrt5}(1,0,2)$`, R`$(1,0,0)$`], a: 0,
  h: R`$\mathbf T=\mathbf r'/\|\mathbf r'\|$. $\mathbf r'=(3t^2,\ e^{-t}-te^{-t},\ 2\cos2t)$.`,
  e: R`$\mathbf r'(0)=(0,1,2)$, $\|\mathbf r'(0)\|=\sqrt5$ → $\mathbf T(0)=\frac1{\sqrt5}(0,1,2)$. $(1,0,0)$은 위치 $\mathbf r(0)$.`,
  r: "9.1–4 노트 p.4 Example 9.4" });
Q({ id: "p91-03", ch: "9.1-4", kind: K, src: "노트 9.1–4 Example 9.9",
  q: R`꼬인 3차 곡선 $\mathbf r(t)=(t,\ t^2,\ t^3)$의 원점에서의 곡률은?`,
  o: [R`$2$`, R`$1$`, R`$6$`, R`$0$`], a: 0,
  h: R`$t=0$에서 $\mathbf r'=(1,0,0)$, $\mathbf r''=(0,2,0)$.`,
  e: R`$\mathbf r'\times\mathbf r''=(0,0,2)$, $\|\mathbf r'\|=1$ → $\kappa(0)=2/1=2$.`,
  r: "9.1–4 노트 p.9 Example 9.9" });
Q({ id: "p91-04", ch: "9.1-4", kind: K, src: "노트 9.1–4 Example 9.10",
  q: R`나선 $\mathbf r(t)=(a\cos t,\ a\sin t,\ ct)$의 곡률은?`,
  o: [R`$\dfrac{a}{a^2+c^2}$`, R`$\dfrac1a$`, R`$\dfrac{1}{\sqrt{a^2+c^2}}$`, R`$\dfrac{c}{a^2+c^2}$`], a: 0,
  h: R`$\|\mathbf r'\|=\sqrt{a^2+c^2}$, $\|\mathbf r'\times\mathbf r''\|=a\sqrt{a^2+c^2}$.`,
  e: R`$\kappa=\frac{a\sqrt{a^2+c^2}}{(a^2+c^2)^{3/2}}=\frac{a}{a^2+c^2}$ (상수). $c=0$이면 원의 곡률 $1/a$로 돌아온다.`,
  r: "9.1–4 노트 p.9 Example 9.10" });

/* ---------- 9.5 ---------- */
ox("c95-01", "9.5", "노트 개념 OX", true, R`단위벡터 $\mathbf u$ 방향의 방향도함수는 $D_{\mathbf u}f=\nabla f\cdot\mathbf u$이다.`, R`$\mathbf u=\mathbf i$이면 $D_{\mathbf i}f=?$`,
  R`$D_{\mathbf u}f=f_xa+f_yb=\nabla f\cdot(a,b)$. 편도함수는 $\mathbf u=\mathbf i,\mathbf j$인 특수한 경우. **단위**벡터여야 한다는 조건이 핵심.`, "9.5 노트 p.4 Theorem 9.2, p.6 (9.8)");
ox("c95-02", "9.5", "노트 개념 OX", true, R`방향도함수의 최댓값은 $\|\nabla f\|$이고 $\mathbf u$가 $\nabla f$와 같은 방향일 때 얻는다.`, R`$\nabla f\cdot\mathbf u=\|\nabla f\|\cos\theta$.`,
  R`$\theta=0$에서 최대 $\|\nabla f\|$, $\theta=\pi$에서 최소 $-\|\nabla f\|$, 등위곡선 방향($\theta=\pi/2$)에서 0.`, "9.5 노트 p.7 Theorem 9.3");
ox("c95-03", "9.5", "노트 개념 OX", true, R`등위곡면 $F(x,y,z)=k$ 위의 점에서 $\nabla F$는 그 점의 접평면의 법선벡터이다.`, R`곡면 위 곡선을 따라 $F$는 일정.`,
  R`곡면 위 곡선 $\mathbf r(t)$에 대해 $\frac{d}{dt}F(\mathbf r(t))=\nabla F\cdot\mathbf r'=0$ → 모든 접선에 수직. 접평면: $F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0$.`, "9.5 노트 p.8 tangent plane to level surface");
ox("c95-04", "9.5", "노트 개념 OX", false, R`$\mathbf v=(3,4)$ 방향의 방향도함수는 $\nabla f\cdot(3,4)$이다.`, R`$\|\mathbf v\|=5$.`,
  R`방향벡터를 단위벡터 $\mathbf u=(3/5,4/5)$로 바꿔야 한다. 그대로 쓰면 5배 큰 값이 나온다.`, "9.5 노트 p.4 Definition 9.4");
Q({ id: "p95-01", ch: "9.5", kind: K, src: "노트 9.5 Example 9.1",
  q: R`$f(x,y)=x^3+x^2y^3-2y^2$일 때 $(f_x(2,1),\ f_y(2,1))$은?`,
  o: [R`$(16,\ 8)$`, R`$(16,\ 12)$`, R`$(12,\ 8)$`, R`$(8,\ 16)$`], a: 0,
  h: R`$f_x=3x^2+2xy^3$, $f_y=3x^2y^2-4y$.`,
  e: R`$f_x(2,1)=12+4=16$, $f_y(2,1)=12-4=8$. $-4y$ 항을 빼먹으면 12.`,
  r: "9.5 노트 p.2 Example 9.1" });
Q({ id: "p95-02", ch: "9.5", kind: K, src: "노트 9.5 Example 9.4",
  q: R`$f(x,y,z)=x\sin yz$의 점 $(1,3,0)$에서 $\mathbf v=\mathbf i+2\mathbf j-\mathbf k$ 방향의 방향도함수는?`,
  o: [R`$-\sqrt6/2$`, R`$-3$`, R`$3/\sqrt6$`, R`$0$`], a: 0,
  h: R`$\nabla f=(\sin yz,\ xz\cos yz,\ xy\cos yz)$.`,
  e: R`$\nabla f(1,3,0)=(0,0,3)$. $\mathbf u=\frac1{\sqrt6}(1,2,-1)$ → $D_{\mathbf u}f=-3/\sqrt6=-\sqrt6/2$. $-3$은 정규화를 안 한 값.`,
  r: "9.5 노트 p.6 Example 9.4" });
Q({ id: "p95-03", ch: "9.5", kind: K, src: "노트 9.5 Example 9.5",
  q: R`$f(x,y)=xe^y$에 대해 점 $P(2,0)$에서 $f$의 최대 변화율과 그 방향은?`,
  o: [R`$\sqrt5$, 방향 $(1,2)$`, R`$1$, 방향 $(-3/5,4/5)$`, R`$5$, 방향 $(1,2)$`, R`$\sqrt5$, 방향 $(2,1)$`], a: 0,
  h: R`$\nabla f=(e^y,\ xe^y)$.`,
  e: R`$\nabla f(2,0)=(1,2)$ → 최대 변화율 $\|\nabla f\|=\sqrt5$, 방향 $(1,2)$. (참고: $Q(1/2,2)$ 방향의 변화율은 $(1,2)\cdot(-3/5,4/5)=1$.)`,
  r: "9.5 노트 p.7 Example 9.5, Theorem 9.3" });
Q({ id: "p95-04", ch: "9.5", kind: K, src: "노트 9.5 Example 9.6",
  q: R`타원면 $\dfrac{x^2}{4}+y^2+\dfrac{z^2}{9}=3$의 점 $(-2,1,-3)$에서의 접평면은?`,
  o: [R`$3x-6y+2z+18=0$`, R`$-x+2y-\frac23z=3$`, R`$x-2y+3z+13=0$`, R`$3x-6y+2z=0$`], a: 0,
  h: R`$\nabla F=(x/2,\ 2y,\ 2z/9)$.`,
  e: R`$\nabla F(-2,1,-3)=(-1,2,-2/3)$. 접평면 $-(x+2)+2(y-1)-\frac23(z+3)=0$, 양변에 $-3$을 곱하면 $3x-6y+2z+18=0$. 검산: $(-6-6-6)+18=0$ ✓.`,
  r: "9.5 노트 p.9 Example 9.6" });
Q({ id: "p95-05", ch: "9.5", kind: K, src: "노트 9.5 Example 9.7",
  q: R`곡면 $z=2x^2+y^2$의 점 $(1,1,3)$에서의 접평면은?`,
  o: [R`$z=4x+2y-3$`, R`$z=4x+2y+3$`, R`$z=2x+y$`, R`$4x+2y+z=9$`], a: 0,
  h: R`$z-z_0=f_x(x-x_0)+f_y(y-y_0)$.`,
  e: R`$f_x=4x=4$, $f_y=2y=2$ → $z-3=4(x-1)+2(y-1)$ → $z=4x+2y-3$. 검산: $(1,1)$에서 $4+2-3=3$ ✓.`,
  r: "9.5 노트 p.9 Example 9.7" });
})();
