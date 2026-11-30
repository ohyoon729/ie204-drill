/* 4~9장 강의노트 한국어판 — tools/tex2notes.py가 notes-kr/*.tex에서 만든 파일. 직접 고치지 말 것. */
window.NOTES_KR = {
"4.1-2": [
{
"note": "4.1-2",
"page": 1,
"kind": "Section",
"num": "",
"title": "벡터공간 (Vector Spaces)",
"html": ""
},
{
"note": "4.1-2",
"page": 1,
"kind": "Section",
"num": "",
"title": "벡터공간과 부분공간 (Vector Space and Subspace)",
"html": ""
},
{
"note": "4.1-2",
"page": 1,
"kind": "Definition",
"num": "4.1",
"title": "정의 4.1: 벡터공간 (Vector space)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p><b>벡터공간(vector space)</b>(<b>선형공간(linear space)</b>이라고도 한다)이란 <b>덧셈(addition)</b>과 <b>스칼라배(multiplication by scalars, 실수배)</b>라는 두 연산이 정의되어 있고, 아래의 열 가지 <b>공리(axiom, 규칙)</b>를 만족하는 벡터들의 모임 $\\V$이다. 공리는 $\\V$의 모든 벡터 $\\vb u,\\vb v,\\vb w$와 모든 스칼라 $c,d$에 대해 성립해야 한다. <ol><li>$\\vb u$와 $\\vb v$의 합 $\\vb u+\\vb v$는 $\\V$에 속한다.</li><li>$\\vb u+\\vb v=\\vb v+\\vb u$.</li><li>$(\\vb u+\\vb v)+\\vb w=\\vb u+(\\vb v+\\vb w)$.</li><li>$\\V$ 안에 $\\vb u+\\mathbf{0}=\\vb u$를 만족하는 <b>영벡터(zero vector)</b> $\\mathbf{0}$이 있다.</li><li>$\\V$의 각 $\\vb u$에 대해 $\\vb u+(-\\vb u)=\\mathbf{0}$을 만족하는 벡터 $-\\vb u$가 $\\V$ 안에 있다.</li><li>$\\vb u$의 $c$배, 즉 $c\\vb u$는 $\\V$에 속한다.</li><li>$c(\\vb u+\\vb v)=c\\vb u+c\\vb v$.</li><li>$(c+d)\\vb u=c\\vb u+d\\vb u$.</li><li>$c(d\\vb u)=(cd)\\vb u$.</li><li>$1\\vb u=\\vb u$.</li></ol></p></div>"
},
{
"note": "4.1-2",
"page": 1,
"kind": "Example",
"num": "4.1",
"title": "예제 4.1",
"html": "<p>공간 $\\R^n$ ($n\\ge 1$)은 벡터공간의 가장 대표적인 예이다.</p>"
},
{
"note": "4.1-2",
"page": 1,
"kind": "Example",
"num": "4.2",
"title": "예제 4.2",
"html": "<p>함수 $f(x)$들의 공간. 정해진 구간, 예를 들어 $0\\le x\\le 1$에서 정의된 모든 함수 $f$를 원소로 받아들인다. 이 공간에는 $f(x)=x^2$, $g(x)=\\sin x$, 그 합 $(f+g)(x)=x^2+\\sin x$, 그리고 $3x^2$, $-\\sin x$ 같은 모든 상수배가 들어 있다. <div class=\"nmemo\"><b>메모</b> 항등원은 $f(x)=0$</div></p>"
},
{
"note": "4.1-2",
"page": 2,
"kind": "Definition",
"num": "4.2",
"title": "정의 4.2: 부분공간 (Subspaces)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>벡터공간 $\\V$의 <b>부분공간(subspace)</b>이란 다음 세 가지 성질을 가진 $\\V$의 <b>부분집합(subset)</b> $\\Hs$이다. <ol><li>$\\V$의 영벡터 $\\mathbf{0}$이 $\\Hs$에 속한다.</li><li>$\\Hs$는 벡터 덧셈에 대해 <b>닫혀 있다(closed)</b>. 즉, $\\Hs$의 임의의 $\\vb u,\\vb v$에 대해 합 $\\vb u+\\vb v$가 $\\Hs$에 속한다.</li><li>$\\Hs$는 스칼라배에 대해 닫혀 있다. 즉, $\\Hs$의 임의의 $\\vb u$와 임의의 스칼라 $c$에 대해 벡터 $c\\vb u$가 $\\Hs$에 속한다.</li></ol></p></div>"
},
{
"note": "4.1-2",
"page": 2,
"kind": "Example",
"num": "4.3",
"title": "예제 4.3",
"html": "<p>벡터공간 $\\V$에서 영벡터 하나만으로 이루어진 집합은 $\\V$의 부분공간이며, 이를 <b>영부분공간(zero subspace)</b>이라 하고 $\\{\\mathbf{0}\\}$으로 쓴다.</p>"
},
{
"note": "4.1-2",
"page": 2,
"kind": "Example",
"num": "4.4",
"title": "예제 4.4",
"html": "<p>$n\\ge 0$일 때, 차수가 $n$ 이하인 다항식(polynomial)들의 집합 $\\Pp_n$은 실계수 다항식 전체의 집합 $\\Pp$의 부분공간이다.</p>"
},
{
"note": "4.1-2",
"page": 2,
"kind": "Example",
"num": "4.5",
"title": "예제 4.5",
"html": "<p>원점을 지나는 직선 $\\Hs=\\left\\{\\bmat{t\\\\2t}: t\\text{는 실수}\\right\\}$는 $\\R^2$의 부분공간이다.</p>"
},
{
"note": "4.1-2",
"page": 2,
"kind": "Example",
"num": "4.6",
"title": "예제 4.6",
"html": "<p>원점을 지나지 않는 평면 $\\Hs=\\left\\{\\bmat{t\\\\2t+1\\\\3t}: t\\text{는 실수}\\right\\}$는 $\\R^3$의 부분공간이 아니다. 이 평면이 $\\R^3$의 영벡터를 포함하지 않기 때문이다.</p>"
},
{
"note": "4.1-2",
"page": 2,
"kind": "Section",
"num": "",
"title": "집합이 생성하는 부분공간 (A Subspace Spanned by a Set)",
"html": "<p>$\\Span\\{\\vb v_1,\\dots,\\vb v_p\\}$는 $\\vb v_1,\\dots,\\vb v_p$의 <b>선형결합(linear combination)</b>으로 쓸 수 있는 모든 벡터의 집합을 나타낸다. 즉, $$\\Span\\{\\vb v_1,\\dots,\\vb v_p\\}=\\{c_1\\vb v_1+\\cdots+c_p\\vb v_p : c_1,\\dots,c_p\\text{는 실수}\\}.$$</p>"
},
{
"note": "4.1-2",
"page": 3,
"kind": "Example",
"num": "4.7",
"title": "예제 4.7",
"html": "<p>벡터공간 $\\V$의 $\\vb v_1,\\vb v_2$가 주어졌을 때 $\\Hs=\\Span\\{\\vb v_1,\\vb v_2\\}$라 하자. $\\Hs$가 $\\V$의 부분공간임을 보여라. <b class=\"nlab\">풀이.</b> <ol><li>$\\mathbf{0}=0\\vb v_1+0\\vb v_2$이므로 $\\mathbf{0}$은 $\\Hs$에 속한다.</li><li>$\\vb u=s_1\\vb v_1+s_2\\vb v_2$, $\\vb w=t_1\\vb v_1+t_2\\vb v_2$가 $\\Hs$에 속한다고 하자. 그러면 $$\\vb u+\\vb w=(s_1\\vb v_1+s_2\\vb v_2)+(t_1\\vb v_1+t_2\\vb v_2)=(s_1+t_1)\\vb v_1+(s_2+t_2)\\vb v_2$$ 이므로 $\\vb u+\\vb w$는 $\\Hs$에 속한다.</li><li>$c\\vb u=c(s_1\\vb v_1+s_2\\vb v_2)=cs_1\\vb v_1+cs_2\\vb v_2$이므로 $c\\vb u$는 $\\Hs$에 속한다.  <span class=\"nqed\">■</span></li></ol></p>"
},
{
"note": "4.1-2",
"page": 3,
"kind": "Theorem",
"num": "4.1",
"title": "정리 4.1",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\vb v_1,\\dots,\\vb v_p$가 벡터공간 $\\V$에 속하면, $\\Span\\{\\vb v_1,\\dots,\\vb v_p\\}$는 $\\V$의 부분공간이다.</p></div><p>$\\Span\\{\\vb v_1,\\dots,\\vb v_p\\}$를 $\\{\\vb v_1,\\dots,\\vb v_p\\}$가 <b>생성하는 부분공간(the subspace spanned by)</b>이라 부른다. 또한 벡터공간 $\\V$가 $\\Span\\{\\vb v_1,\\dots,\\vb v_p\\}$와 같으면, $\\vb v_1,\\dots,\\vb v_p$가 벡터공간 $\\V$를 <b>생성한다(span)</b>고 한다. 이때 모든 벡터 $\\vb w\\in\\V$는 $\\vb v_i$들의 어떤 결합이다. $$\\text{모든 $\\vb w$는 $\\vb v_i$들로부터 나온다}\\qquad \\vb w=c_1\\vb v_1+\\cdots+c_p\\vb v_p\\quad(\\text{적당한 계수 } c_i\\text{들에 대해}).$$</p>"
},
{
"note": "4.1-2",
"page": 3,
"kind": "Example",
"num": "4.8",
"title": "예제 4.8",
"html": "<p>$\\vb e_1,\\dots,\\vb e_n$은 벡터공간 $\\R^n$을 생성한다.</p>"
},
{
"note": "4.1-2",
"page": 3,
"kind": "Example",
"num": "4.9",
"title": "예제 4.9",
"html": "<p>벡터 $\\vb w_1=[1\\ 0\\ 0]^T$, $\\vb w_2=[0\\ 2\\ 0]^T$, $\\vb w_3=[3\\ 0\\ 0]^T$는 $\\R^3$에서 평면($x$-$y$ 평면)을 생성한다. 처음 두 벡터만으로도 이 평면을 생성하지만, $\\vb w_1$과 $\\vb w_3$은 직선 하나만 생성한다.</p>"
},
{
"note": "4.1-2",
"page": 3,
"kind": "Section",
"num": "",
"title": "행렬의 네 부분공간 (4 Subspaces for a Matrix)",
"html": "<ol><li>$m\\times n$ 행렬 $A$의 <b>열공간(column space)</b>은 $\\CA(A)$ 또는 $\\Col(A)$로 쓰며, $A$의 열들로 만들 수 있는 모든 선형결합의 집합이다. 이는 $\\R^m$의 부분공간이다. 즉, $\\CA(A)=\\{A\\vb x\\mid \\vb x\\in\\R^n\\}$. <div class=\"nmemo\"><b>메모</b> $C(A)$는 $m$차원 벡터 $n$개의 선형결합</div></li><li>$m\\times n$ 행렬 $A$의 <b>행공간(row space)</b>은 $\\RA(A)$ 또는 $\\Row(A)$로 쓰며, $A$의 행들로 만들 수 있는 모든 선형결합의 집합이다. 이는 $\\R^n$의 부분공간이다. $\\RA(A)=\\CA(A^T)$이고 $\\RA(A)=\\{A^T\\vb y\\mid \\vb y\\in\\R^m\\}$임에 주의하라.</li><li>$m\\times n$ 행렬 $A$의 <b>영공간(nullspace)</b>은 $\\NA(A)$ 또는 $\\Nul(A)$로 쓰며, <b>동차방정식(homogeneous equation)</b> $A\\vb x=\\mathbf{0}$의 모든 해의 집합이다. 이는 $\\R^n$의 부분공간이다.</li><li>$m\\times n$ 행렬 $A$의 <b>왼쪽 영공간(left nullspace)</b>은 $\\NA(A^T)$ 또는 $\\Nul(A^T)$로 쓰며, 동차방정식 $A^T\\vb x=\\mathbf{0}$의 모든 해의 집합이다. 이는 $\\R^m$의 부분공간이다.</li></ol>"
},
{
"note": "4.1-2",
"page": 4,
"kind": "Example",
"num": "4.10",
"title": "예제 4.10",
"html": "<p>다음 행렬의 영공간을 생성하는 집합(spanning set)을 구하라. $$A=\\bmat{-3&6&-1&1&-7\\\\1&-2&2&3&-1\\\\2&-4&5&8&-4}.$$ <b class=\"nlab\">풀이.</b> 행 축약 알고리즘(row reduction algorithm)으로 첨가행렬 $[A\\,|\\,\\mathbf{0}]$을 <b>기약 사다리꼴(reduced echelon form)</b>로 바꾼다. $$\\left[\\begin{array}{rrrrr|r}1&-2&0&-1&3&0\\\\0&0&1&2&-2&0\\\\0&0&0&0&0&0\\end{array}\\right],\\qquad\n\\begin{array}{rcrcrcrcl}\nx_1&-&2x_2&&&-&x_4&+\\ 3x_5&=0\\\\\n&&&&x_3&+&2x_4&-\\ 2x_5&=0\\\\\n&&&&&&&0&=0\n\\end{array}$$ 일반해는 $x_1=2x_2+x_4-3x_5$, $x_3=-2x_4+2x_5$이고 $x_2,x_4,x_5$는 자유변수(free variable)이다. 즉, $$\\bmat{x_1\\\\x_2\\\\x_3\\\\x_4\\\\x_5}=\\bmat{2x_2+x_4-3x_5\\\\x_2\\\\-2x_4+2x_5\\\\x_4\\\\x_5}\n=x_2\\underbrace{\\bmat{2\\\\1\\\\0\\\\0\\\\0}}_{\\vb u}+x_4\\underbrace{\\bmat{1\\\\0\\\\-2\\\\1\\\\0}}_{\\vb v}+x_5\\underbrace{\\bmat{-3\\\\0\\\\2\\\\0\\\\1}}_{\\vb w}.$$ 따라서 $\\vb u,\\vb v,\\vb w$는 $\\NA(A)$를 생성한다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "4.1-2",
"page": 5,
"kind": "Lemma",
"num": "4.1",
"title": "보조정리 4.1",
"html": "<p>$A$의 열 수와 $B$의 행 수가 같은 임의의 행렬 $A,B$에 대해 $\\CA(AB)\\subset\\CA(A)$이다. $B$가 가역이면 $\\CA(AB)=\\CA(A)$이다. 또한 $\\RA(AB)\\subset\\RA(B)$이고, $A$가 가역이면 등호가 성립한다.</p><p><b class=\"nlab\">증명.</b> 임의의 $\\vb v$에 대해 $AB\\vb v=A(B\\vb v)\\in\\Col(A)$이다. 따라서 $\\Col(AB)\\subset\\Col(A)$. $B$가 가역이라 하자. 그러면 보조정리의 첫 부분에 의해 $\\CA(A)=\\CA(ABB^{-1})\\subset\\CA(AB)$이다. 또 첫 부분에 의해 $\\RA(AB)=\\CA((AB)^T)=\\CA(B^TA^T)\\subset\\CA(B^T)=\\RA(B)$이다. 이제 $A$가 가역이라 하자. $A^T$도 가역이므로, 보조정리의 둘째 부분에 의해 $\\RA(AB)=\\CA((AB)^T)=\\CA(B^TA^T)=\\CA(B^T)=\\RA(B)$이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "4.1-2",
"page": 5,
"kind": "Section",
"num": "",
"title": "연습문제 (Exercises)",
"html": ""
},
{
"note": "4.1-2",
"page": 5,
"kind": "Problem",
"num": "1",
"title": "문제 1",
"html": "<p>다음 중 $\\R^3$의 부분공간인 것을 고르라. <span class=\"nans\">답: 1), 3)</span> <ol class=\"paren\"><li>$(a,0,0)$ 꼴의 모든 벡터</li><li>$(a,1,1)$ 꼴의 모든 벡터</li><li>$b=a+c$인 $(a,b,c)$ 꼴의 모든 벡터</li><li>$b=a+c+1$인 $(a,b,c)$ 꼴의 모든 벡터</li></ol></p>"
},
{
"note": "4.1-2",
"page": 5,
"kind": "Problem",
"num": "2",
"title": "문제 2",
"html": "<p>다음 중 $\\R^{n\\times n}$의 부분공간인 것을 고르라. <span class=\"nans\">답: 1), 2)</span> <ol class=\"paren\"><li>$\\tr(A)=0$인 모든 $n\\times n$ 행렬 $A$</li><li>$A^T=-A$인 모든 $n\\times n$ 행렬 $A$</li><li>선형연립방정식 $A\\vb x=\\mathbf{0}$이 자명해(trivial solution)만 갖는 모든 $n\\times n$ 행렬 $A$</li></ol></p>"
},
{
"note": "4.1-2",
"page": 5,
"kind": "Section",
"num": "",
"title": "선형독립 집합과 기저 (Linearly Independent Set; Bases)",
"html": ""
},
{
"note": "4.1-2",
"page": 6,
"kind": "Definition",
"num": "4.3",
"title": "정의 4.3: 선형독립 (Linearly Independent)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>$n$차원 벡터들의 집합 $S=\\{\\vb v_1,\\vb v_2,\\dots,\\vb v_k\\}$에서 어떤 벡터 하나를 나머지 벡터들의 선형결합으로 나타낼 수 있으면 $S$를 <b>선형종속(linearly dependent)</b>이라 한다. 집합 안의 어떤 벡터도 그렇게 쓸 수 없으면 그 벡터들을 <b>선형독립(linearly independent)</b>이라 한다.</p></div>"
},
{
"note": "4.1-2",
"page": 6,
"kind": "Theorem",
"num": "4.2",
"title": "정리 4.2",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>벡터 집합 $S=\\{\\vb v_1,\\vb v_2,\\dots,\\vb v_k\\}$가 선형독립일 필요충분조건은 $c_1\\vb v_1+c_2\\vb v_2+\\cdots+c_k\\vb v_k=\\mathbf{0}$이 $c_1=c_2=\\cdots=c_k=0$일 때만 성립하는 것이다.</p></div><p><b class=\"nlab\">증명.</b> ($\\Leftarrow$) $S$가 선형종속이라 하자. 즉 $\\vb v_h=\\sum_{i\\ne h}c_i\\vb v_i$인 $h$가 있다. 그러면 $\\sum_{i\\ne h}c_i\\vb v_i-\\vb v_h=\\mathbf{0}$이 성립하고, 이때 $\\vb v_h$의 계수는 $-1\\ne 0$이다.<br> ($\\Rightarrow$) 어떤 $h$에 대해 $c_h\\ne 0$인데도 $c_1\\vb v_1+c_2\\vb v_2+\\cdots+c_k\\vb v_k=\\mathbf{0}$이 성립한다고 하자. 그러면 $\\vb v_h$를 다른 벡터들의 선형결합 $\\vb v_h=\\sum_{i\\ne h}-\\frac{c_i}{c_h}\\vb v_i$로 나타낼 수 있다. 따라서 $S$는 선형종속이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "4.1-2",
"page": 6,
"kind": "Example",
"num": "4.11",
"title": "예제 4.11",
"html": "<p>$A=\\bmat{3&4&2\\\\0&1&5\\\\0&0&2}$의 열들의 집합이 선형독립임을 보여라.</p>"
},
{
"note": "4.1-2",
"page": 6,
"kind": "Example",
"num": "4.12",
"title": "예제 4.12",
"html": "<p>$\\R^n$의 $\\vb x_1,\\vb x_2,\\vb x_3$가 선형독립이면 $\\vb x_1,\\ \\vb x_1+\\vb x_2,\\ \\vb x_1+\\vb x_2+\\vb x_3$도 선형독립임을 보여라. <b class=\"nlab\">풀이.</b> 임의의 $c_1,c_2,c_3\\in\\R$에 대해 $$\\mathbf{0}=c_1\\vb x_1+c_2(\\vb x_1+\\vb x_2)+c_3(\\vb x_1+\\vb x_2+\\vb x_3)=(c_1+c_2+c_3)\\vb x_1+(c_2+c_3)\\vb x_2+c_3\\vb x_3$$ 이라 하자. $\\R^n$의 $\\vb x_1,\\vb x_2,\\vb x_3$가 선형독립이므로 $$c_1+c_2+c_3=0,\\quad c_2+c_3=0,\\quad c_3=0\\quad\\Rightarrow\\quad c_1=c_2=c_3=0.$$ 따라서 $\\vb x_1,\\ \\vb x_1+\\vb x_2,\\ \\vb x_1+\\vb x_2+\\vb x_3$도 선형독립이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "4.1-2",
"page": 7,
"kind": "Theorem",
"num": "4.3",
"title": "정리 4.3",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\vb v_1\\ne\\mathbf{0}$이고 벡터가 두 개 이상인 번호 붙은 집합 $\\{\\vb v_1,\\vb v_2,\\dots,\\vb v_k\\}$가 선형종속일 필요충분조건은, 어떤 $\\vb v_j$ ($j&gt;1$)가 그 앞의 벡터들 $\\vb v_1,\\vb v_2,\\dots,\\vb v_{j-1}$의 선형결합인 것이다.</p></div>"
},
{
"note": "4.1-2",
"page": 7,
"kind": "Theorem",
"num": "4.4",
"title": "정리 4.4: 가역행렬 정리 (The Invertible Matrix Theorem, 계속)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$A$를 $n\\times n$ 정사각행렬이라 하자. 다음 각 명제는 “$A$가 가역행렬이다”와 동치이다. <ol start=\"9\" class=\"paren\"><li>$\\det A\\ne 0$.</li><li>$A$의 열들은 선형독립 집합이다.</li><li>선형변환 $\\vb x\\mapsto A\\vb x$는 <b>일대일(one-to-one)</b>이다.</li><li>$A$의 열들은 $\\R^n$을 생성한다.</li><li>선형변환 $\\vb x\\mapsto A\\vb x$는 $\\R^n$을 $\\R^n$ <b>위로(onto)</b> 보낸다.</li></ol></p></div><div class=\"nmemo\"><b>메모</b> $A\\vb x=A\\vb y$를 만족하려면 $\\vb x=\\vb y$여야 함</div><p><b class=\"nlab\">증명.</b> 4) 방정식 $A\\vb x=\\mathbf{0}$은 자명해만 갖는다 $\\Leftrightarrow$ 10) $\\Leftrightarrow$ 11).<br> 5) 방정식 $A\\vb x=\\vb b$는 $\\R^n$의 모든 $\\vb b$에 대해 해를 적어도 하나 갖는다 $\\Leftrightarrow$ 12) $\\Leftrightarrow$ 13).  <span class=\"nqed\">■</span></p>"
},
{
"note": "4.1-2",
"page": 8,
"kind": "Definition",
"num": "4.4",
"title": "정의 4.4: 기저 (Basis)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>$\\V$의 <b>기저(basis)</b>란 다음 두 성질을 동시에 갖는 벡터들의 집합이다. <ol><li>벡터들이 선형독립이다 (벡터가 너무 많지 않다).</li><li>벡터들이 공간 $\\V$를 생성한다 (벡터가 너무 적지 않다).</li></ol></p></div>"
},
{
"note": "4.1-2",
"page": 8,
"kind": "Example",
"num": "4.13",
"title": "예제 4.13",
"html": "<p>다음 행렬의 열공간의 기저를 구하라. $$B=\\bmat{1&0&-3&5&0\\\\0&1&2&-1&0\\\\0&0&0&0&1\\\\0&0&0&0&0}.$$ <b class=\"nlab\">풀이.</b> $B$의 열을 $\\vb b_1,\\dots,\\vb b_5$라 하면 $\\vb b_3=-3\\vb b_1+2\\vb b_2$, $\\vb b_4=5\\vb b_1-\\vb b_2$이다. $\\vb b_3$와 $\\vb b_4$가 피벗 열(pivot column)들의 결합이라는 것은, $\\vb b_1,\\dots,\\vb b_5$의 어떤 결합도 사실은 $\\vb b_1,\\vb b_2,\\vb b_5$만의 결합이라는 뜻이다. 또한 $\\{\\vb b_1,\\vb b_2,\\vb b_5\\}$는 선형독립이므로 $\\CA(B)$의 기저이다.  <span class=\"nqed\">■</span> <div class=\"nmemo\"><b>메모</b> $C(B)=[\\,a\\ \\ b\\ \\ c\\ \\ 0\\,]^T$</div></p>"
},
{
"note": "4.1-2",
"page": 8,
"kind": "Example",
"num": "4.14",
"title": "예제 4.14",
"html": "<p>$A=\\bmat{1&3&3&2&-9\\\\-2&-2&2&-8&2\\\\2&3&0&7&1\\\\3&4&-1&11&-8}$일 때 $\\CA(A)$의 기저를 구하라. <b class=\"nlab\">풀이.</b> 예제 4.13의 $B$가 $A$의 기약 사다리꼴이다. 따라서 $A$의 피벗 열은 1, 2, 5열이다. 또한 $\\vb b_3=-3\\vb b_1+2\\vb b_2$, $\\vb b_4=5\\vb b_1-\\vb b_2$이다. 행 연산은 행렬의 열들 사이의 선형종속 관계에 영향을 주지 않으므로 $$\\vb a_3=-3\\vb a_1+2\\vb a_2\\quad\\text{그리고}\\quad \\vb a_4=5\\vb a_1-\\vb a_2$$ 가 성립해야 한다. 또한 $\\{\\vb a_1,\\vb a_2,\\vb a_5\\}$는 선형독립이므로 $\\CA(A)$의 기저이다.  <span class=\"nqed\">■</span></p><p>$\\{\\vb b_1,\\vb b_2,\\vb b_5\\}$는 $\\CA(A)$의 기저가 <em>아니라는</em> 점에 주의하라. <div class=\"nmemo\"><b>메모</b> $A\\vb x=\\mathbf{0}$과 $B\\vb x=\\mathbf{0}$의 solution이 같다. 따라서, $\\vb x=[-3\\ \\ 2\\ \\ {-1}\\ \\ 0\\ \\ 0]^T$를 넣으면 $\\mathbf{0}$이 나온다.</div></p>"
},
{
"note": "4.1-2",
"page": 9,
"kind": "Theorem",
"num": "4.5",
"title": "정리 4.5: 생성집합 정리 (Spanning Set Theorem)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$S=\\{\\vb v_1,\\dots,\\vb v_k\\}$를 $\\V$의 집합이라 하고 $\\Hs=\\Span\\{\\vb v_1,\\dots,\\vb v_k\\}$라 하자. <ol type=\"a\"><li>$S$의 벡터 중 하나, 예를 들어 $\\vb v_k$가 $S$의 나머지 벡터들의 선형결합이면, 집합 $S\\setminus\\{\\vb v_k\\}$도 여전히 $\\Hs$를 생성한다.</li><li>$\\Hs\\ne\\{\\mathbf{0}\\}$이면 $S$의 어떤 부분집합은 $\\Hs$의 기저이다.</li></ol></p></div><p><b class=\"nlab\">증명.</b> a. 필요하면 $S$의 벡터 순서를 바꾸어, $\\vb v_k$가 $\\vb v_1,\\dots,\\vb v_{k-1}$의 선형결합이라고 가정할 수 있다. 즉, $$\\tag{4.1}\n\\vb v_k=a_1\\vb v_1+\\cdots+a_{k-1}\\vb v_{k-1}.$$ $\\Hs$의 임의의 $\\vb x$는 적당한 스칼라 $c_1,\\dots,c_k$에 대해 $$\\tag{4.2}\n\\vb x=c_1\\vb v_1+\\cdots+c_k\\vb v_k$$ 로 쓸 수 있다. (4.1)의 $\\vb v_k$를 (4.2)에 대입하면 $\\vb x$가 $\\vb v_1,\\dots,\\vb v_{k-1}$의 선형결합임을 쉽게 알 수 있다. 따라서 $\\{\\vb v_1,\\dots,\\vb v_{k-1}\\}$은 $\\Hs$를 생성한다.<br> b. $S$가 선형독립이면 이미 $\\Hs$의 기저이다. 그렇지 않으면 $S$의 벡터 중 하나가 나머지에 종속되어 있으므로 (a)에 의해 그 벡터를 지울 수 있다.  <span class=\"nqed\">■</span> <div class=\"nmemo\"><b>메모</b> 4.1을 4.2에 대입하면 $k-1$개의 linear combination으로 표현 가능</div> <div class=\"nmemo\"><b>메모</b> 선형 종속이면 a에 의해 벡터를 하나씩 제외시키면 여전히 $\\Hs$를 span하게 된다.</div></p>"
},
{
"note": "4.1-2",
"page": 9,
"kind": "Example",
"num": "4.15",
"title": "예제 4.15",
"html": "<p>다음과 같이 두자. $$\\vb v_1=\\bmat{0\\\\2\\\\-1},\\quad \\vb v_2=\\bmat{2\\\\2\\\\0},\\quad \\vb v_3=\\bmat{6\\\\16\\\\-5},\\quad\\text{그리고}\\quad \\Hs=\\Span\\{\\vb v_1,\\vb v_2,\\vb v_3\\}.$$ $\\vb v_3=5\\vb v_1+3\\vb v_2$이므로 $\\Span\\{\\vb v_1,\\vb v_2,\\vb v_3\\}=\\Span\\{\\vb v_1,\\vb v_2\\}$이다. $\\{\\vb v_1,\\vb v_2\\}$는 선형독립이므로 부분공간 $\\Hs$의 기저이다.</p>"
},
{
"note": "4.1-2",
"page": 9,
"kind": "Theorem",
"num": "4.6",
"title": "정리 4.6",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>행렬 $A$의 피벗 열들의 집합은 $\\CA(A)$의 기저이다.<br> $U$가 $A$의 (기약) 사다리꼴일 때, 보조정리 4.1에 의해 $\\RA(A)=\\RA(U)$이므로 $A$의 피벗 행들의 집합과 $U$의 피벗 행들의 집합은 각각 $\\RA(A)$의 기저이다.<br> 동차방정식 $A\\vb x=\\mathbf{0}$을 풀어 얻은 $n-r$개의 벡터의 집합은 $\\NA(A)$의 기저를 이룬다.</p></div><div class=\"nmemo\"><b>메모</b> $U$ 행렬의 column이 아니라 $A$ 행렬의 column이어야 함!</div> <div class=\"nmemo\"><b>메모</b> row로 볼 때는 $A$나 $U$나 모두 가능. 왜냐하면 row operation은 row들의 선형결합을 진행하는 것이기 때문</div><p>좌표벡터 $\\vb e_1,\\dots,\\vb e_n$은 $\\R^n$의 기저이다 (그러나 기저가 이것 하나뿐인 것은 아니다).</p>"
},
{
"note": "4.1-2",
"page": 9,
"kind": "Example",
"num": "4.16",
"title": "예제 4.16",
"html": "<p>$n\\times n$ 행렬이 가역이면 언제나 그 열들은 독립이고, $\\R^n$의 기저가 된다.</p><p>더 볼 자료: <a href=\"https://youtu.be/k7RM-ot2NWY\" target=\"_blank\" rel=\"noopener\">https://youtu.be/k7RM-ot2NWY</a></p>"
},
{
"note": "4.1-2",
"page": 10,
"kind": "Section",
"num": "",
"title": "연습문제 (Exercises)",
"html": ""
},
{
"note": "4.1-2",
"page": 10,
"kind": "Problem",
"num": "1",
"title": "문제 1",
"html": "<p>다음 중 $\\R^4$의 벡터 집합이 선형독립인 것은? <span class=\"nans\">답: 1), 2)</span> <ol class=\"paren\"><li>$(3,8,7,-3),\\ (1,5,3,-1),\\ (2,-1,2,6),\\ (1,4,0,3)$</li><li>$(0,0,2,2),\\ (3,3,0,0),\\ (1,1,0,-1)$</li></ol></p>"
}
],
"4.3-4": [
{
"note": "4.3-4",
"page": 1,
"kind": "Section",
"num": "",
"title": "벡터공간의 차원 (Dimension of a Vector Space)",
"html": ""
},
{
"note": "4.3-4",
"page": 1,
"kind": "Section",
"num": "",
"title": "좌표계 (Coordinate system)",
"html": ""
},
{
"note": "4.3-4",
"page": 1,
"kind": "Theorem",
"num": "4.1",
"title": "정리 4.1",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\vb v\\in\\V$를 기저 벡터들의 결합으로 쓰는 방법은 오직 한 가지뿐이다.</p></div><p><b class=\"nlab\">증명.</b> $\\vb v_1,\\dots,\\vb v_k$를 $\\V$의 기저라 하자. $\\vb v=a_1\\vb v_1+\\cdots+a_k\\vb v_k$이면서 동시에 $\\vb v=b_1\\vb v_1+\\cdots+b_k\\vb v_k$라면, 두 식을 빼서 $\\mathbf{0}=\\sum(a_i-b_i)\\vb v_i$를 얻는다. 이제 독립성이 역할을 한다. 모든 계수 $a_i-b_i$가 0이어야 한다. 따라서 $a_i=b_i$이다.  <span class=\"nqed\">■</span> <div class=\"nmemo\"><b>메모</b> basis는 선형독립이기 때문에 0이 되어야 함</div></p><p>$\\vb v_1,\\dots,\\vb v_k$를 $\\V$의 기저라 하고, 임의의 벡터 $\\vb a\\in\\V$에 대해 $\\vb a=c_1\\vb v_1+\\cdots+c_k\\vb v_k$라 하자. 이때 $c_1,\\dots,c_k$를 기저 $\\B=\\{\\vb v_1,\\dots,\\vb v_k\\}$에 대한 $\\vb a$의 <b>좌표(coordinates)</b>라 부르고 $$[\\vb a]_\\B=\\bmat{c_1\\\\\\vdots\\\\c_k}$$ 로 쓸 수 있다. 따라서 $\\V$의 기저 하나는 $\\V$에 새로운 좌표계를 정해 준다.</p>"
},
{
"note": "4.3-4",
"page": 1,
"kind": "Example",
"num": "4.1",
"title": "예제 4.1",
"html": "<p>$\\R^2$의 기저 $\\B=\\{\\vb v_1,\\vb v_2\\}$, $\\vb v_1=\\bmat{2\\\\1}$, $\\vb v_2=\\bmat{1\\\\2}$를 생각하자. $3\\vb v_1+2\\vb v_2=3\\bmat{2\\\\1}+2\\bmat{1\\\\2}=\\bmat{8\\\\7}=\\vb a$. 따라서 $[\\vb a]_\\B=\\bmat{3\\\\2}$이다.</p>"
},
{
"note": "4.3-4",
"page": 2,
"kind": "Theorem",
"num": "4.2",
"title": "정리 4.2",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>벡터공간 $\\V$가 기저 $\\B=\\{\\vb w_1,\\dots,\\vb w_m\\}$을 가지면, $\\V$에서 $m$개보다 많은 벡터를 담은 집합은 반드시 선형종속이다.</p></div><p><b class=\"nlab\">증명.</b> $\\{\\vb v_1,\\dots,\\vb v_n\\}$을 벡터가 $m$개보다 많은 $\\V$의 집합이라 하자. $\\B$가 $\\V$를 생성하므로 $$\\vb v_j=a_{1j}\\vb w_1+\\cdots+a_{mj}\\vb w_m=\\sum_{i=1}^m a_{ij}\\vb w_i\\qquad (j=1,\\dots,n)$$ 인 $a_{ij}$들이 존재한다. $m\\times n$ 행렬 $A=(a_{ij})$를 만들자. $A$는 행보다 열이 많으므로 $A\\vb x^*=\\mathbf{0}$을 만족하는 0이 아닌 벡터 $\\vb x^*\\in\\R^n$이 존재한다. 그러면 모든 $i=1,\\dots,m$에 대해 $\\sum_{j=1}^n x^*_j a_{ij}=0$이다. 이 $\\vb x^*$에 대해 $$\\begin{aligned}\n\\sum_{j=1}^n x^*_j\\vb v_j&=\\sum_{j=1}^n x^*_j\\left(\\sum_{i=1}^m a_{ij}\\vb w_i\\right)\n=\\sum_{j=1}^n\\sum_{i=1}^m x^*_j a_{ij}\\vb w_i\\\\\n&=\\sum_{i=1}^m\\sum_{j=1}^n x^*_j a_{ij}\\vb w_i\n=\\sum_{i=1}^m\\left(\\sum_{j=1}^n x^*_j a_{ij}\\right)\\vb w_i=\\mathbf{0}\n\\end{aligned}$$ 이므로 $\\vb v_j$들은 선형종속이다.  <span class=\"nqed\">■</span> <div class=\"nmemo\"><b>메모</b> $m&lt;n$이므로 free variable이 존재하고 $A\\vb x=\\mathbf{0}$인 0이 아닌 해 $\\vb x$가 존재</div> <div class=\"nmemo\"><b>메모</b> 즉, $n$개의 벡터로 구성된 basis는 선형독립이 되려면 $n$개 이하의 벡터여야 한다.</div></p><p>위 정리에 따르면, 벡터공간 $\\V$가 기저 $\\B=\\{\\vb b_1,\\dots,\\vb b_n\\}$을 가질 때 $\\V$의 선형독립 집합은 어느 것이든 벡터가 $n$개를 넘지 않는다.</p>"
},
{
"note": "4.3-4",
"page": 2,
"kind": "Theorem",
"num": "4.3",
"title": "정리 4.3",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>벡터공간 $\\V$가 $n$개의 벡터로 된 기저를 가지면, $\\V$의 모든 기저는 정확히 $n$개의 벡터로 이루어진다.</p></div><p><b class=\"nlab\">증명.</b> $\\B_1$을 벡터 $n$개짜리 기저, $\\B_2$를 벡터 $k$개짜리 기저라 하자. $\\B_1$이 기저이고 $\\B_2$가 선형독립이므로 $k\\le n$이다. $\\B_2$가 기저이고 $\\B_1$이 선형독립이므로 $k\\ge n$이다. 따라서 $k=n$이다.  <span class=\"nqed\">■</span> <div class=\"nmemo\"><b>메모</b> Theorem 4.2에 의해 $k\\le n$이면서 $k\\ge n$이어야 함</div></p>"
},
{
"note": "4.3-4",
"page": 2,
"kind": "Definition",
"num": "4.1",
"title": "정의 4.1: 차원 (Dimension)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>$\\V$가 유한집합으로 생성되면 $\\V$를 <b>유한차원(finite-dimensional)</b>이라 하고, $\\V$의 <b>차원(dimension)</b> $\\dim\\V$는 $\\V$의 기저에 들어 있는 벡터의 개수이다. 영벡터공간 $\\{\\mathbf{0}\\}$의 차원은 0으로 정의한다.</p></div>"
},
{
"note": "4.3-4",
"page": 3,
"kind": "Example",
"num": "4.2",
"title": "예제 4.2",
"html": "<p>다음 부분공간의 차원을 구하라. $$\\Hs=\\left\\{\\bmat{a-3b+6c\\\\5a+4d\\\\b-2c-d\\\\5d}: a,b,c,d\\in\\R\\right\\}.$$ <b class=\"nlab\">풀이.</b> 다음 벡터들이 $\\Hs$를 생성함은 쉽게 알 수 있다. $$\\vb v_1=\\bmat{1\\\\5\\\\0\\\\0},\\quad \\vb v_2=\\bmat{-3\\\\0\\\\1\\\\0},\\quad \\vb v_3=\\bmat{6\\\\0\\\\-2\\\\0},\\quad \\vb v_4=\\bmat{0\\\\4\\\\-1\\\\5}.$$ 분명히 $\\vb v_1\\ne\\mathbf{0}$이고, $\\vb v_2$는 $\\vb v_1$의 상수배가 아니지만 $\\vb v_3$는 $\\vb v_2$의 상수배이다. 생성집합 정리(Spanning Set Theorem)에 의해 $\\vb v_3$를 버려도 여전히 $\\Hs$의 생성집합이다. 마지막으로 $\\vb v_4$는 $\\vb v_1$과 $\\vb v_2$의 선형결합이 아니다. 그러므로 $\\{\\vb v_1,\\vb v_2,\\vb v_4\\}$는 $\\Hs$의 기저이고 $\\dim\\Hs=3$이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "4.3-4",
"page": 3,
"kind": "Example",
"num": "4.3",
"title": "예제 4.3",
"html": "<p>$\\R^3$의 부분공간은 차원으로 분류할 수 있다. <ol class=\"paren\"><li>0차원 부분공간. 영부분공간 하나뿐이다.</li><li>1차원 부분공간. 0이 아닌 벡터 하나가 생성하는 부분공간. 이런 부분공간은 원점을 지나는 직선이다.</li><li>2차원 부분공간. 선형독립인 벡터 두 개가 생성하는 부분공간. 이런 부분공간은 원점을 지나는 평면이다.</li><li>3차원 부분공간. $\\R^3$ 자신뿐이다. 가역행렬 정리(Invertible Matrix Theorem)에 의해 $\\R^3$의 선형독립인 벡터 세 개는 $\\R^3$ 전체를 생성한다.</li></ol> 아래 그림을 보라. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p></p>"
},
{
"note": "4.3-4",
"page": 4,
"kind": "Theorem",
"num": "4.4",
"title": "정리 4.4",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\Hs$를 유한차원 벡터공간 $\\V$의 부분공간이라 하자. $\\Hs$ 안의 선형독립 집합은 필요하면 확장해서 $\\Hs$의 기저로 만들 수 있다. 또한 $\\Hs$는 유한차원이고 $$\\dim\\Hs\\le\\dim\\V$$ 이다.</p></div><div class=\"nmemo\"><b>메모</b> 증명 생략.  뜻: $\\Hs$ 안의 linearly independent set은 basis로 확장될 수 있다. $\\Hs$가 $\\V$의 subspace이면 $\\dim\\Hs\\le\\dim\\V$이다.</div><p><b class=\"nlab\">증명.</b> $\\Hs=\\{\\mathbf{0}\\}$이면 당연히 $\\dim\\Hs=0\\le\\dim\\V$이다. 그렇지 않으면 $S=\\{\\vb u_1,\\dots,\\vb u_k\\}$를 $\\Hs$의 임의의 선형독립 집합이라 하자. $S$가 $\\Hs$를 생성하면 $S$는 $\\Hs$의 기저이다. 그렇지 않으면 $\\Span S$에 속하지 않는 어떤 $\\vb u_{k+1}$이 $\\Hs$에 있다. 그러면 $\\{\\vb u_1,\\dots,\\vb u_k,\\vb u_{k+1}\\}$은 선형독립이다. 집합의 어떤 벡터도 그 앞의 벡터들의 선형결합이 될 수 없기 때문이다(4.2절의 정리 4.3).</p><p>새 집합이 $\\Hs$를 생성하지 못하는 동안에는 이 과정을 계속하여 $S$를 $\\Hs$ 안의 더 큰 선형독립 집합으로 확장할 수 있다. 그런데 정리 4.2에 의해, $S$를 선형독립으로 확장한 집합의 벡터 개수는 $\\V$의 차원을 넘을 수 없다. 그러므로 결국 확장된 $S$는 $\\Hs$를 생성하게 되어 $\\Hs$의 기저가 되고, $\\dim\\Hs\\le\\dim\\V$이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "4.3-4",
"page": 4,
"kind": "Theorem",
"num": "4.5",
"title": "정리 4.5: 기저 정리 (Basis Theorem)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\V$를 $p$차원 벡터공간($p\\ge1$)이라 하자. $\\V$에서 원소가 정확히 $p$개인 선형독립 집합은 자동으로 $\\V$의 기저이다. 원소가 정확히 $p$개이면서 $\\V$를 생성하는 집합도 자동으로 $\\V$의 기저이다.</p></div><div class=\"nmemo\"><b>메모</b> 증명 생략.  $\\V$가 $p$차원이라고 하자. 만약 $p$개의 벡터가 선형독립이면 자동적으로 basis for $\\V$가 된다. 만약 $p$개의 벡터가 $\\V$로 span이 되면 자동적으로 basis for $\\V$가 된다.</div> <div class=\"nmemo\"><b>메모</b> 차원 $\\leftrightarrow$ basis 수 $\\leftrightarrow$ 선형독립 벡터 수 $\\leftrightarrow$ span 수</div><p><b class=\"nlab\">증명.</b> 정리 4.4에 의해 원소가 $p$개인 선형독립 집합 $S$는 $\\V$의 기저로 확장할 수 있다. 그런데 $\\dim\\V=p$이므로 그 기저는 정확히 $p$개의 원소를 가져야 한다. 따라서 $S$는 이미 $\\V$의 기저이다. 이제 $S$가 원소 $p$개를 가지고 $\\V$를 생성한다고 하자. $\\V$는 영공간이 아니므로, 생성집합 정리에 의해 $S$의 어떤 부분집합 $S'$이 $\\V$의 기저이다. $\\dim\\V=p$이므로 $S'$은 벡터 $p$개를 가져야 한다. 따라서 $S=S'$이다.  <span class=\"nqed\">■</span></p><div class=\"nkey\"> $\\NA(A)$의 차원은 방정식 $A\\vb x=\\mathbf{0}$의 자유변수 개수인 $n-r$이고, $\\CA(A)$의 차원은 $A$의 피벗 열 개수인 $r$이다. </div>"
},
{
"note": "4.3-4",
"page": 5,
"kind": "Example",
"num": "4.4",
"title": "예제 4.4",
"html": "<p>다음 행렬의 영공간과 열공간의 차원을 구하라. $$A=\\bmat{-3&6&-1&1&-7\\\\1&-2&2&3&-1\\\\2&-4&5&8&-4}.$$ <b class=\"nlab\">풀이.</b> 첨가행렬 $[\\,A\\mid\\mathbf{0}\\,]$을 사다리꼴(echelon form)로 행 축약한다. $$\\left[\\begin{array}{rrrrr|r}1&-2&2&3&-1&0\\\\0&0&1&2&-2&0\\\\0&0&0&0&0&0\\end{array}\\right]$$ 자유변수가 $x_2,x_4,x_5$ 세 개이다. 따라서 $\\NA(A)$의 차원은 3이다. 또한 $A$의 피벗 열이 두 개이므로 $\\dim\\CA(A)=2$이다.  <span class=\"nqed\">■</span> <div class=\"nmemo\"><b>메모</b> subspace의 basis 찾아보기. left nullspace는 새로 구해야 함</div></p>"
},
{
"note": "4.3-4",
"page": 5,
"kind": "Theorem",
"num": "4.6",
"title": "정리 4.6",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>행렬 $A$의 피벗 열들은 $\\CA(A)$의 기저를 이룬다. 행렬 $A$의 피벗 행들은 $\\RA(A)$의 기저를 이룬다. 동차방정식 $A\\vb x=\\mathbf{0}$을 풀어 얻은 $n-r$개의 벡터는 $\\NA(A)$의 기저를 이룬다. $$\\dim\\CA(A)=\\dim\\RA(A)=r,\\qquad \\dim\\NA(A)=n-r,\\qquad \\dim\\NA(A^T)=m-r.$$</p></div>"
},
{
"note": "4.3-4",
"page": 6,
"kind": "Lemma",
"num": "4.1",
"title": "보조정리 4.1",
"html": "<p>$\\V$를 유한차원 벡터공간, $\\W_1$과 $\\W_2$를 $\\V$의 두 부분공간이라 하자. 그러면 $\\dim(\\W_1\\cap\\W_2)\\ge\\dim\\W_1+\\dim\\W_2-\\dim\\V$이다.</p><p><b class=\"nlab\">증명.</b> (원본도 한국어로 쓰여 있다.) $\\dim\\V=n$, $\\dim\\W_1=n_1$, $\\dim\\W_2=n_2$라고 하자. $\\dim(\\W_1\\cap\\W_2)=k$이고 $\\B=\\{\\vb v_1,\\dots,\\vb v_k\\}$가 $\\W_1\\cap\\W_2$의 기저라 하자. $\\B$는 선형독립이므로 정리 4.4에 의해서 $\\W_1$의 기저 $\\B\\cup\\{\\vb w_{k+1},\\dots,\\vb w_{n_1}\\}$과 $\\W_2$의 기저 $\\B\\cup\\{\\vb u_{k+1},\\dots,\\vb u_{n_2}\\}$를 찾을 수 있다. <ul><li>$\\vb u=z_{k+1}\\vb u_{k+1}+\\cdots+z_{n_2}\\vb u_{n_2}$가 $\\vb u\\in\\W_1\\cap\\W_2$라 가정하자. $\\B$가 $\\W_1\\cap\\W_2$의 기저이므로 $$\\vb u=x_1\\vb v_1+\\cdots+x_k\\vb v_k\\quad\\text{또는}\\quad z_{k+1}\\vb u_{k+1}+\\cdots+z_{n_2}\\vb u_{n_2}-x_1\\vb v_1-\\cdots-x_k\\vb v_k=\\mathbf{0}$$ 인데 $\\B\\cup\\{\\vb u_{k+1},\\dots,\\vb u_{n_2}\\}$가 기저이므로 $x_1=\\cdots=x_k=z_{k+1}=\\cdots=z_{n_2}=0$이고 $\\vb u=\\mathbf{0}$이 된다.</li><li>가중치 $x_1,\\dots,x_k,\\ y_{k+1},\\dots,y_{n_1},\\ z_{k+1},\\dots,z_{n_2}$에 의한 선형조합이 영벡터인 $$\\underbrace{x_1\\vb v_1+\\cdots+x_k\\vb v_k}_{=\\vb v}+\\underbrace{y_{k+1}\\vb w_{k+1}+\\cdots+y_{n_1}\\vb w_{n_1}}_{=\\vb w}+\\underbrace{z_{k+1}\\vb u_{k+1}+\\cdots+z_{n_2}\\vb u_{n_2}}_{=\\vb u}=\\mathbf{0}$$ 를 생각해 보자. $\\vb u=-(\\vb v+\\vb w)\\in\\W_1$이므로 $\\vb u\\in\\W_1\\cap\\W_2$가 되고, 직전에 얻어진 결과에 의해 $\\vb u=\\mathbf{0}$이 되어 $z_{k+1}=\\cdots=z_{n_2}=0$이다. 또한 $\\vb v+\\vb w=\\mathbf{0}$이어서 $\\B\\cup\\{\\vb w_{k+1},\\dots,\\vb w_{n_1}\\}$이 기저라는 사실과 합치면 $x_1=\\cdots=x_k=y_{k+1}=\\cdots=y_{n_1}=0$을 얻는다.</li></ul> 따라서 $n_1+n_2-k$개 벡터 $\\{\\vb v_1,\\dots,\\vb v_k,\\vb w_{k+1},\\dots,\\vb w_{n_1},\\vb u_{k+1},\\dots,\\vb u_{n_2}\\}\\subset\\V$가 선형독립이므로 $n_1+n_2-k\\le n$이다. 따라서 $\\dim(\\W_1\\cap\\W_2)\\ge n_1+n_2-n$이 성립한다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "4.3-4",
"page": 7,
"kind": "Section",
"num": "",
"title": "행렬의 랭크 (Rank of a matrix)",
"html": ""
},
{
"note": "4.3-4",
"page": 7,
"kind": "Definition",
"num": "4.2",
"title": "정의 4.2: 랭크 (Rank)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>행렬의 <b>랭크(rank, 계수)</b>는 다음과 같이 정의한다. <ol class=\"paren\"><li>행렬의 열공간의 차원 (<b>열 랭크, column rank</b>), 또는</li><li>행렬의 행공간의 차원 (<b>행 랭크, row rank</b>).</li></ol> 두 정의는 동치이다. 행렬 $A$의 랭크는 `$\\rank(A)$' 또는 `$\\rank A$'로 나타낸다.</p></div>"
},
{
"note": "4.3-4",
"page": 7,
"kind": "Theorem",
"num": "4.7",
"title": "정리 4.7: 랭크 정리 (The Rank Theorem)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$m\\times n$ 행렬 $A$의 열공간과 행공간의 차원은 같다. 이 공통의 차원, 즉 $A$의 랭크는 $A$의 피벗 위치(pivot position)의 개수와도 같고, 다음 식을 만족한다. $$\\rank A+\\dim\\NA(A)=n.$$</p></div><p><b class=\"nlab\">증명.</b> 정리 4.6에 의해 $\\rank A$는 $A$의 피벗 열의 개수 $r$이다. 같은 말로, $\\rank A$는 $A$의 사다리꼴 $B$에 있는 피벗 위치의 개수이다. 또한 $B$에는 0이 아닌 행이 $r$개 있고 이 행들이 $A$의 행공간의 기저를 이루므로, $A$의 행 랭크는 $r$이다.</p><p>$\\NA(A)$의 차원은 방정식 $A\\vb x=\\mathbf{0}$의 자유변수 개수와 같다. 다르게 말하면, $\\NA(A)$의 차원은 $A$에서 피벗 열이 아닌 열의 개수이다. ($\\NA(A)$와 관련된 것은 이 열들 자체가 아니라 이 열들의 <em>개수</em>이다.) 따라서 $\\dim\\NA(A)=n-r$이다.  <span class=\"nqed\">■</span> <div class=\"nmemo\"><b>메모</b> Nullspace의 dim은 free variable 수임을 알고 있음</div></p><p>따라서 $A$와 그 전치 $A^T$는 랭크가 같다 ($\\rank A=\\rank A^T$).</p>"
},
{
"note": "4.3-4",
"page": 7,
"kind": "Example",
"num": "4.5",
"title": "예제 4.5",
"html": "<ol class=\"paren\"><li>$A$가 영공간이 2차원인 $7\\times9$ 행렬이면 $A$의 랭크는 얼마인가?</li><li>$6\\times9$ 행렬이 2차원 영공간을 가질 수 있는가?</li></ol>"
},
{
"note": "4.3-4",
"page": 8,
"kind": "Theorem",
"num": "4.8",
"title": "정리 4.8: 가역행렬 정리 (The Invertible Matrix Theorem, 계속)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$A$를 $n\\times n$ 정사각행렬이라 하자. 다음 각 명제는 “$A$가 가역행렬이다”와 동치이다. <ol start=\"14\" class=\"paren\"><li>$A$의 열들은 $\\R^n$의 기저를 이룬다.</li><li>$\\CA(A)=\\R^n$.</li><li>$\\dim\\CA(A)=n$.</li><li>$\\rank A=n$.</li><li>$\\dim\\NA(A)=0$.</li><li>$\\NA(A)=\\{\\mathbf{0}\\}$.</li></ol></p></div><p><b class=\"nlab\">증명.</b> 14) $\\Leftrightarrow$ 10) $A$의 열들은 선형독립 집합이다.<br> 5) 방정식 $A\\vb x=\\vb b$는 $\\R^n$의 모든 $\\vb b$에 대해 해를 적어도 하나 갖는다 $\\Rightarrow$ 15) $\\Rightarrow$ 16) $\\Rightarrow$ 17) $\\Rightarrow$ 18) $\\Rightarrow$ 19) $\\Rightarrow$ 4) 방정식 $A\\vb x=\\mathbf{0}$은 자명해만 갖는다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "4.3-4",
"page": 8,
"kind": "Theorem",
"num": "4.9",
"title": "정리 4.9",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$m\\times n$ 행렬 $A$에 대해, 선형연립방정식 $A\\vb x=\\vb b$가 해를 가질 필요충분조건은 $\\rank A=\\rank\\hat A$이다. 여기서 $\\hat A$는 첨가행렬 $[A\\mid\\vb b]$이다. 또한 $\\rank A=m$이면 $\\rank A=\\rank\\hat A=m$이고 선형연립방정식 $A\\vb x=\\vb b$는 해를 갖는다. $\\rank A=\\rank\\hat A=n$이면 $A\\vb x=\\vb b$는 해가 유일하다. $\\rank A=\\rank\\hat A&lt;n$이면 $A\\vb x=\\vb b$는 해가 무수히 많다.</p></div><div class=\"nmemo\"><b>메모</b> $A$의 선형결합으로 $\\vb b$를 표현할 수 있다는 뜻</div> <div class=\"nmemo\"><b>메모</b> Case 1) $\\rank A&lt;\\rank A'$: 해가 없다.  Case 2) $\\rank A=\\rank A'=n$: 해가 유일하다.  Case 3) $\\rank A=\\rank A'&lt;n$: 해가 무수히 많다. ($m&lt;n$인 경우 포함)</div>"
},
{
"note": "4.3-4",
"page": 8,
"kind": "Example",
"num": "4.6",
"title": "예제 4.6",
"html": "<p>$\\rank(AB)\\le\\rank(A)$이고 $\\rank(AB)\\le\\rank(B)$임을 보여라. <b class=\"nlab\">풀이.</b> $AB$의 모든 열은 $A$의 열들의 결합이다. 또한 $AB$의 모든 행은 $B$의 행들의 결합이다.  <span class=\"nqed\">■</span></p><p>더 볼 자료: <a href=\"https://youtu.be/uQhTuRlWMxw\" target=\"_blank\" rel=\"noopener\">https://youtu.be/uQhTuRlWMxw</a></p>"
},
{
"note": "4.3-4",
"page": 9,
"kind": "Section",
"num": "",
"title": "연습문제 (Exercises)",
"html": ""
},
{
"note": "4.3-4",
"page": 9,
"kind": "Problem",
"num": "1",
"title": "문제 1",
"html": "<p>$\\R^2$의 기저 $\\{\\vb u_1,\\vb u_2\\}$에 대한 $\\vb w$의 좌표벡터를 구하라. <ol class=\"paren\"><li>$\\vb u_1=(2,-4)$, $\\vb u_2=(3,8)$, $\\vb w=(1,1)$. <span class=\"nans\">답: $(5/28,\\ 3/14)$</span></li><li>$\\vb u_1=(1,1)$, $\\vb u_2=(0,2)$, $\\vb w=(a,b)$. <span class=\"nans\">답: $\\left(a,\\ \\frac{b-a}{2}\\right)$</span></li></ol></p>"
},
{
"note": "4.3-4",
"page": 9,
"kind": "Problem",
"num": "2",
"title": "문제 2",
"html": "<p>$A$가 영공간이 3차원 공간에서 원점을 지나는 직선인 $3\\times3$ 행렬이라 하자. $A$의 행공간이나 열공간도 원점을 지나는 직선일 수 있는가? 설명하라. <span class=\"nans\">답: 아니다(No)</span></p>"
},
{
"note": "4.3-4",
"page": 9,
"kind": "Problem",
"num": "3",
"title": "문제 3",
"html": "<p>참인가 거짓인가? <ol class=\"paren\"><li>$A$가 정사각행렬이 아니면 $A$의 행벡터들은 반드시 선형종속이다. <span class=\"nans\">답: 거짓(F)</span></li><li>$A$의 행벡터들과 열벡터들이 모두 선형독립이면 $A$는 정사각행렬이어야 한다. <span class=\"nans\">답: 참(T)</span></li></ol></p>"
}
],
"4.5": [
{
"note": "4.5",
"page": 1,
"kind": "Section",
"num": "",
"title": "기저 변환 (Change of Basis)",
"html": "<p>$n$차원 벡터공간 $\\V$의 기저 $\\B$를 하나 정하면, 그에 딸린 $\\R^n$ 위로의 좌표 사상(coordinate mapping)이 $\\V$에 좌표계를 준다. $\\V$의 각 $\\vb x$는 $\\B$-좌표벡터 $[\\vb x]_\\B$로 하나뿐인 방식으로 식별된다.</p><p>어떤 응용에서는 문제를 처음에 기저 $\\B$로 기술하지만, $\\B$를 새 기저 $\\Cc$로 바꾸면 문제를 푸는 데 도움이 된다. 그러면 각 벡터에 새로운 $\\Cc$-좌표벡터가 배정된다. $\\V$의 각 $\\vb x$에 대해 $[\\vb x]_\\Cc$와 $[\\vb x]_\\B$가 어떤 관계인지 알아보자.</p>"
},
{
"note": "4.5",
"page": 1,
"kind": "Example",
"num": "1",
"title": "예제 1",
"html": "<p>벡터공간 $\\V$의 두 기저 $\\B=\\{\\vb b_1,\\vb b_2\\}$와 $\\Cc=\\{\\vb c_1,\\vb c_2\\}$가 $$\\tag{4.1}\n\\vb b_1=4\\vb c_1+\\vb c_2\\quad\\text{그리고}\\quad \\vb b_2=-6\\vb c_1+\\vb c_2$$ 를 만족한다고 하자. $\\vb x=3\\vb b_1+\\vb b_2$, 즉 $[\\vb x]_\\B=\\bmat{3\\\\1}$이라 할 때 $[\\vb x]_\\Cc$를 구하라.</p><p><b class=\"nlab\">풀이.</b> 좌표 사상은 선형변환이므로 $$[\\vb x]_\\Cc=[3\\vb b_1+\\vb b_2]_\\Cc=3[\\vb b_1]_\\Cc+[\\vb b_2]_\\Cc.$$ 선형결합에 쓰인 벡터들을 행렬의 열로 놓으면 이 벡터방정식을 행렬방정식으로 쓸 수 있다. $$[\\vb x]_\\Cc=\\Big[\\,[\\vb b_1]_\\Cc\\ \\ [\\vb b_2]_\\Cc\\,\\Big]\\bmat{3\\\\1}.$$ 이 식은 행렬의 열만 알면 $[\\vb x]_\\Cc$를 준다. (4.1)에서 $$[\\vb b_1]_\\Cc=\\bmat{4\\\\1}\\quad\\text{그리고}\\quad[\\vb b_2]_\\Cc=\\bmat{-6\\\\1},\\qquad\n[\\vb x]_\\Cc=\\bmat{4&-6\\\\1&1}\\bmat{3\\\\1}=\\bmat{6\\\\4}.$$<span class=\"nqed\">■</span></p><p>위의 논리를 일반화하면 다음 결과를 얻는다.</p>"
},
{
"note": "4.5",
"page": 2,
"kind": "Theorem",
"num": "4.1",
"title": "정리 4.1",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\B=\\{\\vb b_1,\\vb b_2,\\dots,\\vb b_n\\}$과 $\\Cc=\\{\\vb c_1,\\vb c_2,\\dots,\\vb c_n\\}$을 벡터공간 $\\V$의 기저라 하자. 그러면 $$\\tag{4.2}\n[\\vb x]_\\Cc=P(\\B;\\Cc)[\\vb x]_\\B$$ 를 만족하는 $n\\times n$ 행렬 $P(\\B;\\Cc)$가 유일하게 존재한다. $P(\\B;\\Cc)$의 열은 기저 $\\B$에 속한 벡터들의 $\\Cc$-좌표벡터이다. 즉, $$P(\\B;\\Cc)=\\Big[\\,[\\vb b_1]_\\Cc\\ \\ [\\vb b_2]_\\Cc\\ \\ \\cdots\\ \\ [\\vb b_n]_\\Cc\\,\\Big].$$</p></div><p>$P(\\B;\\Cc)$를 $\\B$에서 $\\Cc$로의 <b>좌표 변환 행렬(change-of-coordinate matrix)</b>이라 부른다. <div class=\"nmemo\"><b>메모</b> 행렬 변환과 같이 생각하면 됨. $\\B$ 좌표계의 $[1\\ 0]$이 $\\Cc$ 좌표계의 어디로 가는지? 즉 $[1\\ 0]$은 $\\vb b_1$이므로 $[\\vb b_1]_\\Cc$를 구하는 것과 같음</div></p>"
},
{
"note": "4.5",
"page": 2,
"kind": "Example",
"num": "2",
"title": "예제 2",
"html": "<p>$\\vb b_1=\\bmat{-9\\\\1}$, $\\vb b_2=\\bmat{-5\\\\-1}$, $\\vb c_1=\\bmat{1\\\\-4}$, $\\vb c_2=\\bmat{3\\\\-5}$라 하고, $\\B=\\{\\vb b_1,\\vb b_2\\}$와 $\\Cc=\\{\\vb c_1,\\vb c_2\\}$로 주어진 $\\R^2$의 기저를 생각하자. $\\B$에서 $\\Cc$로의 좌표 변환 행렬을 구하라. $\\vb x=3\\vb b_1+\\vb b_2$, 즉 $[\\vb x]_\\B=\\bmat{3\\\\1}$일 때 $[\\vb x]_\\Cc$를 구하라.</p><p><b class=\"nlab\">풀이.</b> 행렬 $P(\\B;\\Cc)$에는 $\\vb b_1$과 $\\vb b_2$의 $\\Cc$-좌표벡터가 들어간다. $[\\vb b_1]_\\Cc=\\bmat{x_1\\\\x_2}$, $[\\vb b_2]_\\Cc=\\bmat{y_1\\\\y_2}$라 두자. 그러면 정의에 의해 $$\\bmat{\\vb c_1&\\vb c_2}\\bmat{x_1\\\\x_2}=\\vb b_1\\quad\\text{그리고}\\quad\\bmat{\\vb c_1&\\vb c_2}\\bmat{y_1\\\\y_2}=\\vb b_2.$$ 두 연립방정식을 한꺼번에 풀기 위해 계수행렬에 $\\vb b_1$과 $\\vb b_2$를 덧붙여 행 축약한다. $$\\left[\\begin{array}{cc|cc}\\vb c_1&\\vb c_2&\\vb b_1&\\vb b_2\\end{array}\\right]\n=\\left[\\begin{array}{rr|rr}1&3&-9&-5\\\\-4&-5&1&-1\\end{array}\\right]\n\\sim\\left[\\begin{array}{rr|rr}1&0&6&4\\\\0&1&-5&-3\\end{array}\\right].$$ 따라서 $$[\\vb b_1]_\\Cc=\\bmat{6\\\\-5}\\quad\\text{그리고}\\quad[\\vb b_2]_\\Cc=\\bmat{4\\\\-3}.$$ 그러므로 구하는 $\\B$에서 $\\Cc$로의 좌표 변환 행렬은 $$P(\\B;\\Cc)=\\Big[\\,[\\vb b_1]_\\Cc\\ \\ [\\vb b_2]_\\Cc\\,\\Big]=\\bmat{6&4\\\\-5&-3},\\qquad\n[\\vb x]_\\Cc=P(\\B;\\Cc)[\\vb x]_\\B=\\bmat{6&4\\\\-5&-3}\\bmat{3\\\\1}=\\bmat{22\\\\-18}.$$<span class=\"nqed\">■</span></p><p>식 (4.2)의 양변 왼쪽에 $P(\\B;\\Cc)^{-1}$을 곱하면 $$P(\\B;\\Cc)^{-1}[\\vb x]_\\Cc=[\\vb x]_\\B$$ 를 얻는다. 따라서 $P(\\B;\\Cc)^{-1}$은 $\\Cc$-좌표를 $\\B$-좌표로 바꾸는 행렬이다. 즉, $$P(\\B;\\Cc)^{-1}=P(\\Cc;\\B).$$ $\\B=\\{\\vb b_1,\\vb b_2,\\dots,\\vb b_n\\}$이고 $\\E$가 $\\R^n$의 표준기저(standard basis) $\\{\\vb e_1,\\vb e_2,\\dots,\\vb e_n\\}$이면 $[\\vb b_1]_\\E=\\vb b_1$이고, $\\B$의 다른 벡터도 마찬가지다. 이 경우 $$P(\\B;\\E)=\\bmat{\\vb b_1&\\vb b_2&\\cdots&\\vb b_n}\n\\qquad\\text{그리고}\\qquad\nP(\\E;\\B)=P(\\B;\\E)^{-1}=\\bmat{\\vb b_1&\\vb b_2&\\cdots&\\vb b_n}^{-1}.$$ <div class=\"nmemo\"><b>메모</b> Linear transformation과 change of basis는 역으로 생각하는 게 좋음. LT는 좌표계를 고정하고 벡터를 변환하는 개념이라면, CB는 벡터를 고정하고 좌표계를 바꾸는 개념</div></p><p>더 볼 자료: <a href=\"https://youtu.be/P2LTAUO1TdA\" target=\"_blank\" rel=\"noopener\">https://youtu.be/P2LTAUO1TdA</a></p>"
},
{
"note": "4.5",
"page": 3,
"kind": "Section",
"num": "",
"title": "행렬의 닮음 (Similarity of Matrices)",
"html": "<ul><li>어떤 (<b>비특이(nonsingular)</b>) $n\\times n$ 행렬 $M$에 대해 $$\\tilde A=M^{-1}AM$$ 이면, $n\\times n$ 행렬 $\\tilde A$를 $n\\times n$ 행렬 $A$와 <b>닮은 행렬(similar matrix)</b>이라 한다.</li><li>$A$로부터 $\\tilde A$를 만드는 이 변환을 <b>닮음 변환(similarity transformation)</b>이라 한다.</li></ul> 행렬 $M^{-1}AM$들의 한 무리 전체가 $A$와 닮았고, 여기서 두 가지 질문이 생긴다. <ol><li>이 닮은 행렬 $M^{-1}AM$들은 무엇을 공통으로 가지는가?</li><li>$M$을 특별하게 고르면 $M^{-1}AM$을 어떤 특별한 꼴로 만들 수 있는가?</li></ol>"
},
{
"note": "4.5",
"page": 4,
"kind": "Section",
"num": "",
"title": "기저 변환 = 닮음 변환 (Change of Basis = Similarity Transformation)",
"html": ""
},
{
"note": "4.5",
"page": 4,
"kind": "Example",
"num": "3",
"title": "예제 3",
"html": "<p>선형변환($x_1$축 위로의 정사영, projection)을 나타내는 $A=\\bmat{1&0\\\\0&0}$을 생각하고, $A$와 닮은 $$B=\\bmat{1&1\\\\-1&1}\\bmat{1&0\\\\0&0}\\bmat{1&1\\\\-1&1}^{-1}$$ 을 생각하자. $\\vb b_1=\\bmat{1\\\\-1}$, $\\vb b_2=\\bmat{1\\\\1}$, $\\B=\\{\\vb b_1,\\vb b_2\\}$라 하자. 그러면 $$B\\vb x=P(\\B;\\E)AP(\\B;\\E)^{-1}[\\vb x]_\\E=P(\\B;\\E)A[\\vb x]_\\B=P(\\B;\\E)[\\vb y]_\\B=\\vb y.$$ 따라서 $B$는 정사영을 나타내는 행렬이다. 이 예제는 닮은 행렬들이 서로 다른 기저에 대해 <em>같은 변환</em>을 나타낸다는 것을 보여 준다. <div class=\"nmemo\"><b>메모</b> $[1\\ 0]$은 그대로 있고, 좌표계를 $\\B$로 바꾼 후, $\\vb b_1$에 대해 projection하고, 다시 좌표계를 $\\E$로 바꾼다.</div> <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p></p>"
},
{
"note": "4.5",
"page": 4,
"kind": "Example",
"num": "4",
"title": "예제 4",
"html": "<p>다음 행렬 $A$에 대해 선형변환 $T(\\vb x)=A\\vb x$의 기하학적 의미는 무엇인가? $$A=\\bmat{0.6&0.8\\\\0.8&-0.6}\n=\\bmat{\\frac{2}{\\sqrt5}&-\\frac{1}{\\sqrt5}\\\\\\frac{1}{\\sqrt5}&\\frac{2}{\\sqrt5}}\n\\bmat{1&0\\\\0&-1}\n\\bmat{\\frac{2}{\\sqrt5}&-\\frac{1}{\\sqrt5}\\\\\\frac{1}{\\sqrt5}&\\frac{2}{\\sqrt5}}^{-1}.$$</p>"
},
{
"note": "4.5",
"page": 5,
"kind": "Section",
"num": "",
"title": "연습문제 (Exercises)",
"html": ""
},
{
"note": "4.5",
"page": 5,
"kind": "Problem",
"num": "1",
"title": "문제 1",
"html": "<p>$\\B$와 $\\Cc$를 벡터공간 $V$의 기저라 하자. 각 명제의 참·거짓을 표시하고 이유를 말하라. <ol class=\"paren\"><li>좌표 변환 행렬 $P(\\B;\\Cc)$의 열은 $\\Cc$에 속한 벡터들의 $\\B$-좌표벡터이다. <span class=\"nans\">답: 거짓(F)</span></li><li>$P(\\B;\\Cc)$의 열들은 선형독립이다. <span class=\"nans\">답: 참(T)</span> <div class=\"nmemo\"><b>메모</b> basis여야 하므로</div></li><li>$V=\\R^2$, $\\B=\\{\\vb b_1,\\vb b_2\\}$, $\\Cc=\\{\\vb c_1,\\vb c_2\\}$일 때, $[\\,\\vb c_1\\ \\vb c_2\\mid\\vb b_1\\ \\vb b_2\\,]$를 행 축약하여 $[\\,I\\mid P\\,]$로 만들면, 그 $P$는 $V$의 모든 $\\vb x$에 대해 $[\\vb x]_\\B=P[\\vb x]_\\Cc$를 만족한다. <span class=\"nans\">답: 거짓(F)</span></li></ol></p>"
},
{
"note": "4.5",
"page": 5,
"kind": "Problem",
"num": "2",
"title": "문제 2",
"html": "<p>차수가 2 이하인 다항식들의 집합 $\\Pp_2$에서, 기저 $\\B=\\{1-2t+t^2,\\ 3-5t+4t^2,\\ 2t+3t^2\\}$에서 표준기저 $\\Cc=\\{1,t,t^2\\}$로의 좌표 변환 행렬을 구하라. 그다음 $-1+2t$의 $\\B$-좌표벡터를 구하라. <b class=\"nlab\">풀이.</b> $$P(\\B;\\Cc)=\\bmat{1&3&0\\\\-2&-5&2\\\\1&4&3},$$ $$[-1+2t]_\\B=P(\\Cc;\\B)[-1+2t]_\\Cc=P(\\B;\\Cc)^{-1}\\bmat{-1\\\\2\\\\0}=\\bmat{1&3&0\\\\-2&-5&2\\\\1&4&3}^{-1}\\bmat{-1\\\\2\\\\0}.$$</p>"
},
{
"note": "4.5",
"page": 5,
"kind": "Problem",
"num": "3",
"title": "문제 3",
"html": "<p>다음과 같이 두자. $$P=\\bmat{1&2&-1\\\\-3&-5&0\\\\4&6&1},\\qquad\n\\vb v_1=\\bmat{-2\\\\2\\\\3},\\quad \\vb v_2=\\bmat{-8\\\\5\\\\2},\\quad \\vb v_3=\\bmat{-7\\\\2\\\\6}.$$ $P$가 $\\{\\vb u_1,\\vb u_2,\\vb u_3\\}$에서 기저 $\\{\\vb v_1,\\vb v_2,\\vb v_3\\}$로의 좌표 변환 행렬이 되도록 하는 $\\R^3$의 기저 $\\{\\vb u_1,\\vb u_2,\\vb u_3\\}$를 구하라. [힌트: $P(\\B;\\Cc)$의 열은 무엇을 나타내는가?] <div class=\"nmemo\"><b>메모</b> $P=P(U;V)=\\big[\\,[\\vb u_1]_V\\ \\ [\\vb u_2]_V\\ \\ [\\vb u_3]_V\\,\\big]$</div></p>"
},
{
"note": "4.5",
"page": 5,
"kind": "Problem",
"num": "4",
"title": "문제 4",
"html": "<p>닮은 행렬은 랭크가 같고, 따라서 영공간의 차원(nullity)도 같음을 보여라. <b class=\"nlab\">풀이.</b> $\\tilde A=M^{-1}AM$이라 하자. 행렬을 곱해서 랭크가 커질 수는 없으므로 $\\rank(A)\\ge\\rank\\left(M^{-1}AM\\right)=\\rank(\\tilde A)$이다. 또한 $A=M\\tilde AM^{-1}$이므로 $\\rank(\\tilde A)\\ge\\rank\\left(M\\tilde AM^{-1}\\right)=\\rank(A)$이다. 따라서 $\\rank(A)=\\rank(\\tilde A)$이다.  <span class=\"nqed\">■</span></p>"
}
],
"5.1": [
{
"note": "5.1",
"page": 1,
"kind": "Section",
"num": "",
"title": "직교성과 최소제곱 (Orthogonality and Least Squares)",
"html": ""
},
{
"note": "5.1",
"page": 1,
"kind": "Section",
"num": "",
"title": "직교성 (Orthogonality)",
"html": ""
},
{
"note": "5.1",
"page": 1,
"kind": "Definition",
"num": "5.1",
"title": "정의 5.1",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>$\\vb v$의 <b>길이(length)</b> 또는 <b>노름(norm)</b>은 다음으로 정의되는 음이 아닌 스칼라 $\\|\\vb v\\|$이다. $$\\|\\vb v\\|=\\sqrt{\\vb v\\cdot\\vb v}=\\sqrt{v_1^2+v_2^2+\\cdots+v_n^2},\\qquad \\|\\vb v\\|^2=\\vb v\\cdot\\vb v.$$</p></div>"
},
{
"note": "5.1",
"page": 1,
"kind": "Definition",
"num": "5.2",
"title": "정의 5.2",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>$\\R^n$의 $\\vb u$와 $\\vb v$에 대해, $\\vb u$와 $\\vb v$ 사이의 <b>거리(distance)</b> $\\dist(\\vb u,\\vb v)$는 벡터 $\\vb u-\\vb v$의 길이이다. 즉, $$\\dist(\\vb u,\\vb v)=\\|\\vb u-\\vb v\\|.$$</p></div>"
},
{
"note": "5.1",
"page": 1,
"kind": "Definition",
"num": "5.3",
"title": "정의 5.3",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>$\\R^n$의 두 벡터 $\\vb u$와 $\\vb v$가 $\\vb u\\cdot\\vb v=0$이면 (서로) <b>직교한다(orthogonal)</b>고 한다.</p></div>"
},
{
"note": "5.1",
"page": 1,
"kind": "Theorem",
"num": "5.1",
"title": "정리 5.1: 피타고라스 정리 (The Pythagorean Theorem)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>두 벡터 $\\vb u$와 $\\vb v$가 직교할 필요충분조건은 $\\|\\vb u+\\vb v\\|^2=\\|\\vb u\\|^2+\\|\\vb v\\|^2$이다.</p></div><div class=\"nmemo\"><b>메모</b> $(\\vb u+\\vb v)\\cdot(\\vb u+\\vb v)$ 내적으로 증명</div><p>$\\R^n$의 벡터 집합 $\\{\\vb u_1,\\dots,\\vb u_p\\}$에서 서로 다른 두 벡터가 모두 직교하면, 즉 $i\\ne j$일 때마다 $\\vb u_i\\cdot\\vb u_j=0$이면 이 집합을 <b>직교집합(orthogonal set)</b>이라 한다. $\\R^n$의 벡터 집합 $\\{\\vb u_1,\\dots,\\vb u_p\\}$가 단위벡터들로 된 직교집합이면, 즉 $i\\ne j$일 때마다 $\\vb u_i\\cdot\\vb u_j=0$이고 $i=1,\\dots,p$에 대해 $\\vb u_i\\cdot\\vb u_i=1$이면 <b>정규직교집합(orthonormal set)</b>이라 한다. $\\W$에 직교하는 벡터 $\\vb z$들의 집합을 $\\W$의 <b>직교여공간(orthogonal complement)</b>이라 하고 $\\W^\\perp$로 나타낸다(“$\\W$ perpendicular” 또는 간단히 “$\\W$ perp”라고 읽는다). 예를 들어 $\\Nul(A^T)=\\Col(A)^\\perp$이고 $\\Nul(A)=\\Row(A)^\\perp$이다. <div class=\"nmemo\"><b>메모</b> orthogonal complement = 직교여공간</div></p>"
},
{
"note": "5.1",
"page": 1,
"kind": "Example",
"num": "1",
"title": "예제 1",
"html": "<p>$S=\\{\\vb u_1,\\vb u_2,\\vb u_3\\}$가 직교집합임을 보여라. $$\\vb u_1=\\bmat{3\\\\1\\\\1},\\quad \\vb u_2=\\bmat{-1\\\\2\\\\1},\\quad \\vb u_3=\\bmat{-1\\\\-4\\\\7}.$$ <b class=\"nlab\">풀이.</b> 서로 다른 두 벡터로 된 세 쌍을 모두 확인한다. $$\\begin{aligned}\n\\vb u_1\\cdot\\vb u_2&=3(-1)+1(2)+1(1)=0\\\\\n\\vb u_1\\cdot\\vb u_3&=3(-1)+1(-4)+1(7)=0\\\\\n\\vb u_2\\cdot\\vb u_3&=-1(-1)+2(-4)+1(7)=0.\n\\end{aligned}$$ 따라서 $S=\\{\\vb u_1,\\vb u_2,\\vb u_3\\}$는 직교집합이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "5.1",
"page": 2,
"kind": "Theorem",
"num": "5.2",
"title": "정리 5.2",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$S=\\{\\vb u_1,\\dots,\\vb u_p\\}$가 $\\R^n$에서 0이 아닌 벡터들로 된 직교집합이면, $S$는 선형독립이고 따라서 $S$가 생성하는 부분공간의 기저이다.</p></div><p><b class=\"nlab\">증명.</b> 어떤 스칼라 $c_1,\\dots,c_p$에 대해 $\\mathbf{0}=c_1\\vb u_1+\\cdots+c_p\\vb u_p$이면 $$\\begin{aligned}\n0&=\\mathbf{0}\\cdot\\vb u_1=(c_1\\vb u_1+c_2\\vb u_2+\\cdots+c_p\\vb u_p)\\cdot\\vb u_1\\\\\n&=(c_1\\vb u_1)\\cdot\\vb u_1+(c_2\\vb u_2)\\cdot\\vb u_1+\\cdots+(c_p\\vb u_p)\\cdot\\vb u_1\\\\\n&=c_1(\\vb u_1\\cdot\\vb u_1)+c_2(\\vb u_2\\cdot\\vb u_1)+\\cdots+c_p(\\vb u_p\\cdot\\vb u_1)\\\\\n&=c_1(\\vb u_1\\cdot\\vb u_1)\n\\end{aligned}$$ 이다. $\\vb u_1$이 $\\vb u_2,\\dots,\\vb u_p$와 직교하기 때문이다. $\\vb u_1$은 0이 아니므로 $\\vb u_1\\cdot\\vb u_1$도 0이 아니고, 따라서 $c_1=0$이다. 같은 방법으로 $c_2,\\dots,c_p$도 0이어야 한다. 그러므로 $S$는 선형독립이다.  <span class=\"nqed\">■</span> <div class=\"nmemo\"><b>메모</b> 이렇게 하면 $c_1$부터 $c_p$까지 모두 0이 되므로 선형독립</div></p>"
},
{
"note": "5.1",
"page": 2,
"kind": "Definition",
"num": "5.4",
"title": "정의 5.4",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>$\\R^n$의 부분공간 $\\W$의 <b>직교기저(orthogonal basis)</b>란 직교집합이기도 한 $\\W$의 기저이다. $\\R^n$의 부분공간 $\\W$의 <b>정규직교기저(orthonormal basis)</b>란 정규직교집합이기도 한 $\\W$의 기저이다.</p></div>"
},
{
"note": "5.1",
"page": 2,
"kind": "Theorem",
"num": "5.3",
"title": "정리 5.3",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\{\\vb u_1,\\dots,\\vb u_p\\}$를 $\\R^n$의 부분공간 $\\W$의 직교기저라 하자. $\\W$의 각 $\\vb y$에 대해, 선형결합 $$\\vb y=c_1\\vb u_1+c_2\\vb u_2+\\cdots+c_p\\vb u_p$$ 의 가중치(weight)는 $$c_j=\\frac{\\vb y\\cdot\\vb u_j}{\\vb u_j\\cdot\\vb u_j}\\qquad(j=1,\\dots,p)$$ 로 주어진다.</p></div><div class=\"nmemo\"><b>메모</b> 각 직교 축으로 projection한 값</div> <b class=\"nlab\">증명.</b> 앞의 증명에서처럼 $\\{\\vb u_1,\\dots,\\vb u_p\\}$의 직교성으로부터 $$\\vb y\\cdot\\vb u_1=(c_1\\vb u_1+c_2\\vb u_2+\\cdots+c_p\\vb u_p)\\cdot\\vb u_1=c_1(\\vb u_1\\cdot\\vb u_1)$$ 이다. $\\vb u_1$은 0이 아니므로 위 식을 $c_1$에 대해 풀 수 있다. $j=2,\\dots,p$에 대한 $c_j$를 구하려면 $\\vb y\\cdot\\vb u_j$를 계산해 $c_j$에 대해 풀면 된다.  <span class=\"nqed\">■</span>"
},
{
"note": "5.1",
"page": 2,
"kind": "Example",
"num": "2",
"title": "예제 2",
"html": "<p>예제 1의 집합 $S=\\{\\vb u_1,\\vb u_2,\\vb u_3\\}$는 $\\R^3$의 직교기저이다. 벡터 $\\vb y=\\bmat{6\\\\1\\\\-8}$을 $S$의 벡터들의 선형결합으로 나타내라. <b class=\"nlab\">풀이.</b> 필요한 내적을 계산한다. $$\\begin{aligned}\n\\vb y\\cdot\\vb u_1&=6(3)+1(1)-8(1)=11, & \\vb u_1\\cdot\\vb u_1&=3(3)+1(1)+1(1)=11,\\\\\n\\vb y\\cdot\\vb u_2&=6(-1)+1(2)-8(1)=-12, & \\vb u_2\\cdot\\vb u_2&=-1(-1)+2(2)+1(1)=6,\\\\\n\\vb y\\cdot\\vb u_3&=6(-1)+1(-4)-8(7)=-66, & \\vb u_3\\cdot\\vb u_3&=-1(-1)-4(-4)+7(7)=66.\n\\end{aligned}$$ 따라서 $$\\vb y=\\frac{\\vb y\\cdot\\vb u_1}{\\vb u_1\\cdot\\vb u_1}\\vb u_1+\\frac{\\vb y\\cdot\\vb u_2}{\\vb u_2\\cdot\\vb u_2}\\vb u_2+\\frac{\\vb y\\cdot\\vb u_3}{\\vb u_3\\cdot\\vb u_3}\\vb u_3\n=\\frac{11}{11}\\vb u_1+\\frac{-12}{6}\\vb u_2+\\frac{-66}{66}\\vb u_3\n=\\vb u_1-2\\vb u_2-\\vb u_3.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "5.1",
"page": 2,
"kind": "Section",
"num": "",
"title": "정사영 (Orthogonal Projections)",
"html": ""
},
{
"note": "5.1",
"page": 3,
"kind": "Theorem",
"num": "5.4",
"title": "정리 5.4: 직교분해 정리 (Orthogonal Decomposition Theorem)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\W$를 $\\R^n$의 부분공간이라 하자. 그러면 $\\R^n$의 각 $\\vb y$는 $$\\tag{5.1}\n\\vb y=\\hat{\\vb y}+\\vb z$$ 꼴로 유일하게 쓸 수 있다. 여기서 $\\hat{\\vb y}$는 $\\W$에, $\\vb z$는 $\\W^\\perp$에 속한다. 실제로 $\\{\\vb u_1,\\dots,\\vb u_p\\}$가 $\\W$의 임의의 직교기저이면 $$\\tag{5.2}\n\\hat{\\vb y}=\\frac{\\vb y\\cdot\\vb u_1}{\\vb u_1\\cdot\\vb u_1}\\vb u_1+\\cdots+\\frac{\\vb y\\cdot\\vb u_p}{\\vb u_p\\cdot\\vb u_p}\\vb u_p$$ 이고 $\\vb z=\\vb y-\\hat{\\vb y}$이다.</p></div><div class=\"nmemo\"><b>메모</b> * $\\vb y$가 이미 $\\W$에 속하는 벡터면 $\\vb z=\\mathbf{0}$이 나옴</div><p>(5.1)의 벡터 $\\hat{\\vb y}$를 <b>$\\W$ 위로의 $\\vb y$의 정사영(orthogonal projection of $\\vb y$ onto $\\W$)</b>이라 하고, 흔히 $\\proj_\\W\\vb y$로 쓴다. 아래 그림을 보라. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p></p><p><b class=\"nlab\">증명.</b> $\\{\\vb u_1,\\dots,\\vb u_p\\}$를 $\\W$의 임의의 직교기저라 하고 $\\hat{\\vb y}$를 (5.2)로 정의하자. $\\hat{\\vb y}$는 기저 $\\vb u_1,\\dots,\\vb u_p$의 선형결합이므로 $\\W$에 속한다. $\\vb z=\\vb y-\\hat{\\vb y}$라 하자. $\\vb u_1$은 $\\vb u_2,\\dots,\\vb u_p$와 직교하므로 (5.2)로부터 $$\\vb z\\cdot\\vb u_1=(\\vb y-\\hat{\\vb y})\\cdot\\vb u_1=\\vb y\\cdot\\vb u_1-\\left(\\frac{\\vb y\\cdot\\vb u_1}{\\vb u_1\\cdot\\vb u_1}\\right)\\vb u_1\\cdot\\vb u_1-0-\\cdots-0\n=\\vb y\\cdot\\vb u_1-\\vb y\\cdot\\vb u_1=0.$$ 따라서 $\\vb z$는 $\\vb u_1$과 직교한다. 같은 방법으로 $\\vb z$는 $\\W$의 기저에 있는 모든 $\\vb u_i$와 직교한다. 그러므로 $\\vb z$는 $\\W$의 모든 벡터와 직교한다. 즉 $\\vb z$는 $\\W^\\perp$에 속한다.</p><p>(5.1)의 분해가 유일함을 보이기 위해, $\\vb y$를 $\\W$의 $\\hat{\\vb y}_1$과 $\\W^\\perp$의 $\\vb z_1$로 $\\vb y=\\hat{\\vb y}_1+\\vb z_1$이라고도 쓸 수 있다고 하자. 그러면 (양변이 모두 $\\vb y$와 같으므로) $\\hat{\\vb y}+\\vb z=\\hat{\\vb y}_1+\\vb z_1$이고, 따라서 $$\\hat{\\vb y}-\\hat{\\vb y}_1=\\vb z_1-\\vb z.$$ 이 등식은 벡터 $\\vb v=\\hat{\\vb y}-\\hat{\\vb y}_1$이 $\\W$에도, $\\W^\\perp$에도 속함을 보여 준다($\\vb z_1$과 $\\vb z$가 모두 $\\W^\\perp$에 속하고 $\\W^\\perp$는 부분공간이기 때문). 따라서 $\\vb v\\cdot\\vb v=0$이고, 이는 $\\vb v=\\mathbf{0}$임을 뜻한다. 이로써 $\\hat{\\vb y}=\\hat{\\vb y}_1$이고 $\\vb z_1=\\vb z$임이 증명된다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "5.1",
"page": 4,
"kind": "Example",
"num": "3",
"title": "예제 3",
"html": "<p>다음과 같이 두자. $$\\vb u_1=\\bmat{2\\\\5\\\\-1},\\quad \\vb u_2=\\bmat{-2\\\\1\\\\1},\\quad \\vb y=\\bmat{1\\\\2\\\\3}.$$ $\\{\\vb u_1,\\vb u_2\\}$는 $\\W=\\Span\\{\\vb u_1,\\vb u_2\\}$의 직교기저임을 확인하라. $\\vb y$를 $\\W$의 벡터와 $\\W$에 직교하는 벡터의 합으로 나타내라. <b class=\"nlab\">풀이.</b> $\\W$ 위로의 $\\vb y$의 정사영은 $$\\begin{aligned}\n\\hat{\\vb y}&=\\frac{\\vb y\\cdot\\vb u_1}{\\vb u_1\\cdot\\vb u_1}\\vb u_1+\\frac{\\vb y\\cdot\\vb u_2}{\\vb u_2\\cdot\\vb u_2}\\vb u_2\n=\\frac{9}{30}\\bmat{2\\\\5\\\\-1}+\\frac{3}{6}\\bmat{-2\\\\1\\\\1}\\\\\n&=\\frac{9}{30}\\bmat{2\\\\5\\\\-1}+\\frac{15}{30}\\bmat{-2\\\\1\\\\1}\n=\\frac{1}{30}\\bmat{-12\\\\60\\\\6}=\\bmat{-2/5\\\\2\\\\1/5}\n\\end{aligned}$$ 이다. 또한 $$\\vb z=\\vb y-\\hat{\\vb y}=\\bmat{1\\\\2\\\\3}-\\bmat{-2/5\\\\2\\\\1/5}=\\bmat{7/5\\\\0\\\\14/5}.$$ 구하는 $\\vb y$의 분해는 $$\\vb y=\\bmat{1\\\\2\\\\3}=\\bmat{-2/5\\\\2\\\\1/5}+\\bmat{7/5\\\\0\\\\14/5}.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "5.1",
"page": 4,
"kind": "Theorem",
"num": "5.5",
"title": "정리 5.5",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\W$를 $\\R^n$의 부분공간이라 하자. 그러면 $$(\\W^\\perp)^\\perp=\\W.$$</p></div><p><b class=\"nlab\">증명.</b> ($\\Rightarrow$) $\\vb x\\in(\\W^\\perp)^\\perp$라 하자. 직교분해 정리에 의해 $\\vb x=\\vb w+\\vb v$인 $\\vb w\\in\\W$와 $\\vb v\\in\\W^\\perp$가 존재한다. 양변에 $\\vb v$를 내적하면 $$\\vb x\\cdot\\vb v=0=(\\vb w+\\vb v)\\cdot\\vb v=\\vb v\\cdot\\vb v=\\|\\vb v\\|^2.$$ 이는 $\\vb v=\\mathbf{0}$임을 뜻하고, 따라서 $\\vb x\\in\\W$이다.<br> ($\\Leftarrow$) $\\vb x\\in\\W$라 하자. 직교분해 정리에 의해 $\\vb x=\\vb w+\\vb v$인 $\\vb v\\in\\W^\\perp$와 $\\vb w\\in(\\W^\\perp)^\\perp$가 존재한다. 양변에 $\\vb v$를 내적하면 $$\\vb x\\cdot\\vb v=0=(\\vb w+\\vb v)\\cdot\\vb v=\\vb v\\cdot\\vb v=\\|\\vb v\\|^2.$$ 이는 $\\vb v=\\mathbf{0}$임을 뜻하고, 따라서 $\\vb x\\in(\\W^\\perp)^\\perp$이다.  <span class=\"nqed\">■</span> <div class=\"nmemo\"><b>메모</b> $\\vb v=\\mathbf{0}$이므로 $\\vb x=\\vb w$</div></p>"
},
{
"note": "5.1",
"page": 5,
"kind": "Theorem",
"num": "5.6",
"title": "정리 5.6: 최적 근사 정리 (Best Approximation Theorem)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\W$를 $\\R^n$의 부분공간, $\\vb y$를 $\\R^n$의 임의의 벡터, $\\hat{\\vb y}$를 $\\W$ 위로의 $\\vb y$의 정사영이라 하자. 그러면 $\\hat{\\vb y}$는 $\\W$에서 $\\vb y$에 가장 가까운 점이다. 즉, $\\hat{\\vb y}$와 다른 $\\W$의 모든 $\\vb v$에 대해 $$\\tag{5.3}\n\\|\\vb y-\\hat{\\vb y}\\|&lt;\\|\\vb y-\\vb v\\|$$ 이다.</p></div><p><b class=\"nlab\">증명.</b> $\\hat{\\vb y}$와 다른 $\\vb v$를 $\\W$에서 하나 잡자(아래 그림 참고). 그러면 $\\hat{\\vb y}-\\vb v$는 $\\W$에 속한다. 직교분해 정리에 의해 $\\vb y-\\hat{\\vb y}$는 $\\W$에 직교한다. 특히 $\\vb y-\\hat{\\vb y}$는 ($\\W$에 속하는) $\\hat{\\vb y}-\\vb v$와 직교한다. $$\\vb y-\\vb v=(\\vb y-\\hat{\\vb y})+(\\hat{\\vb y}-\\vb v)$$ 이므로 피타고라스 정리에 의해 $$\\|\\vb y-\\vb v\\|^2=\\|\\vb y-\\hat{\\vb y}\\|^2+\\|\\hat{\\vb y}-\\vb v\\|^2$$ 이다. (아래 그림의 색칠한 직각삼각형을 보라. 각 변에 길이가 적혀 있다.) 이제 $\\hat{\\vb y}\\ne\\vb v$이므로 $\\|\\hat{\\vb y}-\\vb v\\|^2&gt;0$이고, 따라서 부등식 (5.3)이 바로 나온다.  <span class=\"nqed\">■</span> <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p></p>"
},
{
"note": "5.1",
"page": 5,
"kind": "Example",
"num": "4",
"title": "예제 4",
"html": "<p>예제 3처럼 $\\vb u_1=\\bmat{2\\\\5\\\\-1}$, $\\vb u_2=\\bmat{-2\\\\1\\\\1}$, $\\vb y=\\bmat{1\\\\2\\\\3}$, $\\W=\\Span\\{\\vb u_1,\\vb u_2\\}$이면, $\\W$에서 $\\vb y$에 가장 가까운 점은 $$\\hat{\\vb y}=\\frac{\\vb y\\cdot\\vb u_1}{\\vb u_1\\cdot\\vb u_1}\\vb u_1+\\frac{\\vb y\\cdot\\vb u_2}{\\vb u_2\\cdot\\vb u_2}\\vb u_2=\\bmat{-2/5\\\\2\\\\1/5}.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "5.1",
"page": 6,
"kind": "Example",
"num": "5",
"title": "예제 5",
"html": "<p>$\\R^n$의 점 $\\vb y$에서 부분공간 $\\W$까지의 거리는 $\\vb y$에서 $\\W$의 가장 가까운 점까지의 거리로 정의한다. 다음에 대해 $\\vb y$에서 $\\W=\\Span\\{\\vb u_1,\\vb u_2\\}$까지의 거리를 구하라. $$\\vb y=\\bmat{-1\\\\-5\\\\10},\\quad \\vb u_1=\\bmat{5\\\\-2\\\\1},\\quad \\vb u_2=\\bmat{1\\\\2\\\\-1}.$$ <b class=\"nlab\">풀이.</b> 최적 근사 정리에 의해 $\\vb y$에서 $\\W$까지의 거리는 $\\|\\vb y-\\hat{\\vb y}\\|$이고, 여기서 $\\hat{\\vb y}=\\proj_\\W\\vb y$이다. $\\{\\vb u_1,\\vb u_2\\}$는 $\\W$의 직교기저이므로 $$\\begin{aligned}\n\\hat{\\vb y}&=\\frac{15}{30}\\vb u_1+\\frac{-21}{6}\\vb u_2=\\frac12\\bmat{5\\\\-2\\\\1}-\\frac72\\bmat{1\\\\2\\\\-1}=\\bmat{-1\\\\-8\\\\4},\\\\\n\\vb y-\\hat{\\vb y}&=\\bmat{-1\\\\-5\\\\10}-\\bmat{-1\\\\-8\\\\4}=\\bmat{0\\\\3\\\\6},\\\\\n\\|\\vb y-\\hat{\\vb y}\\|^2&=3^2+6^2=45.\n\\end{aligned}$$ $\\vb y$에서 $\\W$까지의 거리는 $\\sqrt{45}=3\\sqrt5$이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "5.1",
"page": 6,
"kind": "Theorem",
"num": "5.7",
"title": "정리 5.7",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\{\\vb u_1,\\dots,\\vb u_p\\}$가 $\\R^n$의 부분공간 $\\W$의 정규직교기저이면 $$\\proj_\\W\\vb y=(\\vb y\\cdot\\vb u_1)\\vb u_1+(\\vb y\\cdot\\vb u_2)\\vb u_2+\\cdots+(\\vb y\\cdot\\vb u_p)\\vb u_p$$ 이다. $U=\\bmat{\\vb u_1&\\vb u_2&\\cdots&\\vb u_p}$이면 $\\R^n$의 모든 $\\vb y$에 대해 $$\\proj_\\W\\vb y=UU^T\\vb y$$ 이다.</p></div>"
},
{
"note": "5.1",
"page": 7,
"kind": "Section",
"num": "",
"title": "연습문제 (Exercises)",
"html": ""
},
{
"note": "5.1",
"page": 7,
"kind": "Problem",
"num": "1",
"title": "문제 1",
"html": "<p>참인가 거짓인가? <ol class=\"paren\"><li>$\\vb v\\cdot\\vb v=\\|\\vb v\\|^2$. <span class=\"nans\">답: 참(T)</span></li><li>임의의 스칼라 $c$에 대해 $\\vb u\\cdot(c\\vb v)=c(\\vb u\\cdot\\vb v)$. <span class=\"nans\">답: 참(T)</span></li><li>$\\vb u$에서 $\\vb v$까지의 거리와 $\\vb u$에서 $-\\vb v$까지의 거리가 같으면 $\\vb u$와 $\\vb v$는 직교한다. <span class=\"nans\">답: 참(T)</span></li><li>정사각행렬 $A$에 대해 $\\Col(A)$의 벡터는 $\\Nul(A)$의 벡터와 직교한다. <span class=\"nans\">답: 거짓(F)</span></li><li>벡터 $\\vb v_1,\\dots,\\vb v_p$가 부분공간 $\\W$를 생성하고 $\\vb x$가 $j=1,\\dots,p$의 각 $\\vb v_j$와 직교하면 $\\vb x$는 $\\W^\\perp$에 속한다. <span class=\"nans\">답: 참(T)</span></li><li>임의의 스칼라 $c$에 대해 $\\|c\\vb v\\|=c\\|\\vb v\\|$. <span class=\"nans\">답: 거짓(F)</span></li><li>$\\|\\vb u\\|^2+\\|\\vb v\\|^2=\\|\\vb u+\\vb v\\|^2$이면 $\\vb u$와 $\\vb v$는 직교한다. <span class=\"nans\">답: 참(T)</span></li><li>$m\\times n$ 행렬 $A$에 대해, $A$의 영공간의 벡터는 $A$의 행공간의 벡터와 직교한다. <span class=\"nans\">답: 참(T)</span></li></ol></p>"
}
],
"5.2-4": [
{
"note": "5.2-4",
"page": 1,
"kind": "Section",
"num": "",
"title": "최소제곱 문제 (Least-Squares Problems)",
"html": "<p>응용에서는 해가 없는(inconsistent) 연립방정식 $A\\vb x=\\vb b$가 자주 나온다. 해가 필요한데 존재하지 않을 때 할 수 있는 최선은 $A\\vb x$를 $\\vb b$에 가능한 한 가깝게 만드는 $\\vb x$를 찾는 것이다. $A\\vb x$를 $\\vb b$의 근사(approximation)로 생각하자. $\\vb b$와 $A\\vb x$ 사이의 거리 $\\|\\vb b-A\\vb x\\|$가 작을수록 더 좋은 근사이다.</p>"
},
{
"note": "5.2-4",
"page": 1,
"kind": "Definition",
"num": "5.1",
"title": "정의 5.1",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>$A$가 $m\\times n$ 행렬이고 $\\vb b$가 $\\R^m$에 속할 때, $A\\vb x=\\vb b$의 <b>최소제곱해(least-squares solution)</b>란 $\\R^n$의 모든 $\\vb x$에 대해 $$\\|\\vb b-A\\hat{\\vb x}\\|\\le\\|\\vb b-A\\vb x\\|$$ 를 만족하는 $\\R^n$의 $\\hat{\\vb x}$이다.</p></div><p>최소제곱 문제에서 가장 중요한 점은, 어떤 $\\vb x$를 고르든 벡터 $A\\vb x$는 반드시 $A$의 열공간에 들어 있다는 것이다. 그래서 우리는 $A\\vb x$를 $\\Col(A)$에서 $\\vb b$에 가장 가까운 점으로 만드는 $\\vb x$를 찾는다. 부분공간 $\\Col(A)$에 최적 근사 정리(Best Approximation Theorem)를 적용하자. $$\\hat{\\vb b}=\\proj_{\\Col(A)}\\vb b$$ 라 두자. $\\hat{\\vb b}$는 $A$의 열공간에 속하므로 방정식 $A\\vb x=\\hat{\\vb b}$는 해를 가지고(consistent), $$\\tag{5.1}\nA\\hat{\\vb x}=\\hat{\\vb b}$$ 를 만족하는 $\\hat{\\vb x}$가 $\\R^n$에 있다. $\\hat{\\vb b}$가 $\\Col(A)$에서 $\\vb b$에 가장 가까운 점이므로, 벡터 $\\hat{\\vb x}$가 $A\\vb x=\\vb b$의 최소제곱해일 필요충분조건은 $\\hat{\\vb x}$가 (5.1)을 만족하는 것이다.</p><p>$\\hat{\\vb x}$가 $A\\hat{\\vb x}=\\hat{\\vb b}$를 만족한다고 하자. 직교분해 정리(Orthogonal Decomposition Theorem)에 의해, 정사영 $\\hat{\\vb b}$는 $\\vb b-\\hat{\\vb b}$가 $\\Col(A)$와 직교한다는 성질을 가진다. $$\\tag{5.2}\nA^T(\\vb b-\\hat{\\vb b})=A^T(\\vb b-A\\hat{\\vb x})=\\mathbf{0}.$$ 따라서 $$A^T\\vb b-A^TA\\hat{\\vb x}=\\mathbf{0},\\qquad A^TA\\hat{\\vb x}=A^T\\vb b.$$ 이 계산은 $A\\vb x=\\vb b$의 모든 최소제곱해가 다음 방정식을 만족함을 보여 준다. $$\\tag{5.3}\nA^TA\\vb x=A^T\\vb b.$$ 행렬방정식 (5.3)을 $A\\vb x=\\vb b$의 <b>정규방정식(normal equation)</b>이라 부른다.</p>"
},
{
"note": "5.2-4",
"page": 1,
"kind": "Theorem",
"num": "5.1",
"title": "정리 5.1",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$A\\vb x=\\vb b$의 최소제곱해의 집합은 정규방정식 $A^TA\\vb x=A^T\\vb b$의 해의 집합(공집합이 아님)과 일치한다.</p></div><p><b class=\"nlab\">증명.</b> 위에서 보였듯이 최소제곱해의 집합은 공집합이 아니고, 각 최소제곱해 $\\hat{\\vb x}$는 정규방정식을 만족한다. 거꾸로 $\\hat{\\vb x}$가 $A^TA\\hat{\\vb x}=A^T\\vb b$를 만족한다고 하자. 그러면 $\\hat{\\vb x}$는 위의 (5.2)를 만족하고, 이는 $\\vb b-A\\hat{\\vb x}$가 $A^T$의 행과 직교하고, 따라서 $A$의 열과 직교한다는 뜻이다. $A$의 열들이 $\\Col(A)$를 생성하므로 벡터 $\\vb b-A\\hat{\\vb x}$는 $\\Col(A)$ 전체와 직교한다. 그러므로 식 $$\\vb b=A\\hat{\\vb x}+(\\vb b-A\\hat{\\vb x})$$ 는 $\\vb b$를 $\\Col(A)$의 벡터와 $\\Col(A)$에 직교하는 벡터의 합으로 분해한 것이다. 직교분해의 유일성에 의해 $A\\hat{\\vb x}$는 $\\Col(A)$ 위로의 $\\vb b$의 정사영이어야 한다. 즉 $A\\hat{\\vb x}=\\hat{\\vb b}$이고, $\\hat{\\vb x}$는 최소제곱해이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "5.2-4",
"page": 2,
"kind": "Example",
"num": "1",
"title": "예제 1",
"html": "<p>다음과 같은 해가 없는 연립방정식 $A\\vb x=\\vb b$의 최소제곱해를 구하라. $$A=\\bmat{4&0\\\\0&2\\\\1&1},\\qquad \\vb b=\\bmat{2\\\\0\\\\11}.$$ <b class=\"nlab\">풀이.</b> 정규방정식을 쓰기 위해 다음을 계산한다. $$A^TA=\\bmat{4&0&1\\\\0&2&1}\\bmat{4&0\\\\0&2\\\\1&1}=\\bmat{17&1\\\\1&5},\\qquad\nA^T\\vb b=\\bmat{4&0&1\\\\0&2&1}\\bmat{2\\\\0\\\\11}=\\bmat{19\\\\11}.$$ 그러면 정규방정식 $A^TA\\vb x=A^T\\vb b$는 $$\\bmat{17&1\\\\1&5}\\bmat{x_1\\\\x_2}=\\bmat{19\\\\11}$$ 이 된다. 따라서 $$\\bmat{x_1\\\\x_2}=\\bmat{17&1\\\\1&5}^{-1}\\bmat{19\\\\11}=\\frac{1}{84}\\bmat{5&-1\\\\-1&17}\\bmat{19\\\\11}=\\bmat{1\\\\2}.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "5.2-4",
"page": 3,
"kind": "Theorem",
"num": "5.2",
"title": "정리 5.2",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$A\\vb x=\\mathbf{0}$의 해집합은 $A^TA\\vb x=\\mathbf{0}$의 해집합과 일치한다.</p></div><p><b class=\"nlab\">증명.</b> $A\\vb x=\\mathbf{0}$이라 하자. 그러면 당연히 $A^TA\\vb x=A^T\\mathbf{0}=\\mathbf{0}$이다. $A^TA\\vb x=\\mathbf{0}$이라 하자. 그러면 $\\|A\\vb x\\|^2=\\vb x^TA^TA\\vb x=0$이다. 따라서 $A\\vb x=\\mathbf{0}$이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "5.2-4",
"page": 3,
"kind": "Theorem",
"num": "5.3",
"title": "정리 5.3",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$A$를 $m\\times n$ 행렬이라 하자. 다음 명제들은 논리적으로 동치이다. <ol><li>$\\R^m$의 각 $\\vb b$에 대해 방정식 $A\\vb x=\\vb b$의 최소제곱해가 유일하다.</li><li>$A$의 열들은 선형독립이다.</li><li>행렬 $A^TA$는 가역이다.</li></ol> 이 명제들이 참일 때, 최소제곱해 $\\hat{\\vb x}$와 $\\Col(A)$ 위로의 $\\vb b$의 정사영 $\\hat{\\vb b}$는 $$\\hat{\\vb x}=(A^TA)^{-1}A^T\\vb b\\qquad\\text{그리고}\\qquad \\hat{\\vb b}=A(A^TA)^{-1}A^T\\vb b$$ 로 주어진다.</p></div>"
},
{
"note": "5.2-4",
"page": 3,
"kind": "Example",
"num": "2",
"title": "예제 2",
"html": "<p>다음과 같은 해가 없는 연립방정식 $A\\vb x=\\vb b$의 최소제곱해를 구하라. $$A=\\bmat{2&4\\\\0&0\\\\1&2},\\qquad \\vb b=\\bmat{5\\\\1\\\\4}.$$ <b class=\"nlab\">풀이.</b> 정규방정식을 쓰기 위해 다음을 계산한다. $$A^TA=\\bmat{2&0&1\\\\4&0&2}\\bmat{2&4\\\\0&0\\\\1&2}=\\bmat{5&10\\\\10&20},\\qquad\nA^T\\vb b=\\bmat{2&0&1\\\\4&0&2}\\bmat{5\\\\1\\\\4}=\\bmat{14\\\\28}.$$ 그러면 정규방정식 $A^TA\\vb x=A^T\\vb b$는 $$\\bmat{5&10\\\\10&20}\\bmat{x_1\\\\x_2}=\\bmat{14\\\\28}\n\\qquad\\text{그리고}\\qquad\n\\bmat{x_1\\\\x_2}=\\bmat{14/5\\\\0}+\\lambda\\bmat{-2\\\\1}$$ 이 된다. $A$의 선형독립인 열들을 열로 갖는 행렬을 $B$라 하자. $$\\hat{\\vb b}=B(B^TB)^{-1}B^T\\vb b=\\frac{14}{5}\\bmat{2\\\\0\\\\1}.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "5.2-4",
"page": 4,
"kind": "Section",
"num": "",
"title": "사영행렬 (Projection Matrices)",
"html": "<p>$\\vb b$에 가장 가까운 점은 $\\hat{\\vb b}=A\\hat{\\vb x}=A(A^TA)^{-1}A^T\\vb b$임을 보였다. 이 공식은 $\\vb b$에서 $A$의 열공간으로 수선을 내리는 작도를 행렬로 표현한 것이다. $\\hat{\\vb b}$를 주는 행렬은 <b>사영행렬(projection matrix)</b>이며 $P$로 나타낸다. $$\\text{사영행렬}\\quad P=A(A^TA)^{-1}A^T.$$ 이 행렬은 임의의 벡터 $\\vb b$를 $A$의 열공간 위로 사영한다. 다시 말해 $\\hat{\\vb b}=P\\vb b$는 열공간 안의 $\\vb b$의 성분이고, 오차 $\\vb e=\\vb b-P\\vb b$는 직교여공간 안의 성분이다. ($I-P$도 사영행렬이다! 이 행렬은 $\\vb b$를 직교여공간 위로 사영하며, 그 사영은 $\\vb b-P\\vb b$이다.)</p><p>요약하면, 임의의 $\\vb b$를 서로 수직인 두 성분으로 나누는 행렬 공식을 얻었다. $P\\vb b$는 열공간 $\\Col(A)$에 있고, 다른 성분 $(I-P)\\vb b$는 열공간과 직교하는 왼쪽 영공간(left nullspace) $\\Nul(A^T)$에 있다. 이 사영행렬들은 기하학적으로도, 대수적으로도 이해할 수 있다.</p>"
},
{
"note": "5.2-4",
"page": 4,
"kind": "Theorem",
"num": "5.4",
"title": "정리 5.4",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>사영행렬 $P=A(A^TA)^{-1}A^T$는 두 가지 기본 성질을 가진다. <ol><li>자기 제곱과 같다: $P^2=P$.</li><li>자기 전치와 같다: $P^T=P$.</li></ol> 거꾸로, $P^2=P$인 대칭행렬은 모두 사영을 나타낸다.</p></div><p><b class=\"nlab\">증명.</b> $P^2=P$인 이유는 쉽게 알 수 있다. 아무 $\\vb b$에서 시작하든 $P\\vb b$는 사영하려는 부분공간 안에 놓인다. 한 번 더 사영해도 아무것도 바뀌지 않는다. 벡터 $P\\vb b$는 이미 부분공간 안에 있으므로 $P(P\\vb b)$는 여전히 $P\\vb b$이다. 다시 말해 $P^2=P$이다. 두 번, 세 번, 쉰 번 사영해도 첫 사영과 같은 점 $\\hat{\\vb b}$가 나온다. $$P^2=A(A^TA)^{-1}A^TA(A^TA)^{-1}A^T=A(A^TA)^{-1}A^T=P.$$ $P$가 대칭이기도 함을 증명하려면 전치를 취하자. 전치들을 거꾸로 된 순서로 곱하고 $(A^TA)^{-1}$이 대칭임을 이용하면 다시 $P$로 돌아온다. $$P^T=\\left(A(A^TA)^{-1}A^T\\right)^T=A^{TT}\\left((A^TA)^{-1}\\right)^TA^T=A(A^TA)^{-1}A^T=P.$$ 역을 보이려면 $P^2=P$와 $P^T=P$로부터 $P\\vb b$가 $P$의 열공간 위로의 $\\vb b$의 사영임을 이끌어내야 한다. 오차벡터 $\\vb b-P\\vb b$는 그 공간과 직교한다. $P$의 열공간에 있는 임의의 벡터 $P\\vb c$에 대해 내적은 0이다. $$(\\vb b-P\\vb b)^TP\\vb c=\\vb b^T(I-P)^TP\\vb c=\\vb b^T(P-P^2)\\vb c=0.$$ 따라서 $\\vb b-P\\vb b$는 $P$의 열공간과 직교하고, $P\\vb b$는 $P$의 열공간 위로의 사영이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "5.2-4",
"page": 4,
"kind": "Section",
"num": "",
"title": "데이터의 최소제곱 맞춤 (Least-Squares Fitting of Data)",
"html": "<p>일련의 실험을 하고, 출력 $y$가 입력 $x$의 일차함수일 것이라고 예상한다고 하자. 직선 $y=\\beta_0+\\beta_1x$를 찾는다. $\\beta_0$와 $\\beta_1$을 어떻게 계산할까? 실험 오차가 없다면 관측 두 개로 직선 $y=\\beta_0+\\beta_1x$가 정해진다. 그러나 오차가 있다면 실험들을 “평균”해서 최적의 직선을 찾을 준비를 해야 한다. 사실 정해야 할 미지수가 $\\beta_0$와 $\\beta_1$ 두 개이므로, 이제 2차원 부분공간 위로 사영하게 된다. 완벽한 실험이라면 완벽한 $\\beta_0$와 $\\beta_1$을 줄 것이다. $$\\begin{aligned}\n\\beta_0+\\beta_1x_1&=y_1\\\\\n\\beta_0+\\beta_1x_2&=y_2\\\\\n&\\ \\,\\vdots\\\\\n\\beta_0+\\beta_1x_m&=y_m\n\\end{aligned}$$ 이것은 방정식이 $m$개인데 미지수는 두 개뿐인 <b>과결정계(overdetermined system)</b>이다. 오차가 있으면 해가 없다. $A$는 열이 두 개이고 $\\vb x^T=\\bmat{\\beta_0&\\beta_1}$이다. $$\\bmat{1&x_1\\\\1&x_2\\\\\\vdots&\\vdots\\\\1&x_m}\\bmat{\\beta_0\\\\\\beta_1}=\\bmat{y_1\\\\y_2\\\\\\vdots\\\\y_m}\\qquad\\text{또는}\\qquad A\\vb x=\\vb y.$$ 최적의 해 $(\\hat\\beta_0,\\hat\\beta_1)$은 제곱오차 $E^2$을 최소화하는 $\\hat{\\vb x}$이다. $$\\text{최소화}\\quad E^2=\\|\\vb y-A\\vb x\\|^2=(y_1-\\beta_0-\\beta_1x_1)^2+\\cdots+(y_m-\\beta_0-\\beta_1x_m)^2.$$ 벡터 $\\hat{\\vb y}=A\\hat{\\vb x}$는 $\\vb y$에 가능한 한 가깝다. 모든 직선 $y=\\beta_0+\\beta_1x$ 가운데 데이터에 가장 잘 맞는 것을 고르는 것이다(다음 쪽 그림 참고). 그래프에서 오차는 직선까지의 <em>수직</em> 거리 $y-\\beta_0-\\beta_1x$이다(직선에 수선을 내린 거리가 아니다!). 제곱해서 더하고 최소화하는 것은 이 수직 거리들이다. 참고: <a href=\"https://www.geogebra.org/m/tRUGb6Hg\" target=\"_blank\" rel=\"noopener\">https://www.geogebra.org/m/tRUGb6Hg</a></p>"
},
{
"note": "5.2-4",
"page": 6,
"kind": "Example",
"num": "1",
"title": "예제 1",
"html": "<p>아래 그림에 세 측정값 $y_1,y_2,y_3$가 표시되어 있다. $$x=-1\\text{에서 }y=1,\\qquad x=1\\text{에서 }y=1,\\qquad x=2\\text{에서 }y=3.$$ 데이터 점들에 가장 잘 맞는 최소제곱 직선 $y=\\beta_0+\\beta_1x$의 방정식을 구하라. <b class=\"nlab\">풀이.</b> $x=-1,1,2$가 같은 간격일 필요는 없다는 점에 주의하자. 첫 단계는 직선이 세 점을 모두 지난다면 성립할 방정식을 쓰는 것이다. 그러면 모든 $\\beta_0+\\beta_1x$가 $y$와 정확히 같다. $$A\\vb x=\\vb y\\ \\text{는}\\quad\n\\begin{aligned}\n\\beta_0-\\beta_1&=1\\\\\n\\beta_0+\\beta_1&=1\\\\\n\\beta_0+2\\beta_1&=3\n\\end{aligned}\n\\qquad\\text{또는}\\qquad\n\\bmat{1&-1\\\\1&1\\\\1&2}\\bmat{\\beta_0\\\\\\beta_1}=\\bmat{1\\\\1\\\\3}.$$ 방정식 $A\\vb x=\\vb b$를 풀 수 있다면 오차가 없을 것이다. 점들이 한 직선 위에 있지 않으므로 풀 수 없다. 그래서 최소제곱으로 푼다. $$A^TA\\hat{\\vb x}=A^T\\vb y\\ \\text{는}\\quad \\bmat{3&2\\\\2&6}\\bmat{\\beta_0\\\\\\beta_1}=\\bmat{5\\\\6}.$$ 따라서 $$\\bmat{\\beta_0\\\\\\beta_1}=\\bmat{3&2\\\\2&6}^{-1}\\bmat{5\\\\6}=\\frac{1}{14}\\bmat{6&-2\\\\-2&3}\\bmat{5\\\\6}=\\frac{1}{14}\\bmat{18\\\\8}=\\bmat{9/7\\\\4/7}.$$ 그러므로 최소제곱 직선의 방정식은 $$y=\\frac97+\\frac47x.$$<span class=\"nqed\">■</span> <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p></p>"
},
{
"note": "5.2-4",
"page": 7,
"kind": "Example",
"num": "2",
"title": "예제 2",
"html": "<p>데이터 점 $(1,7)$, $(2,2)$, $(3,1)$, $(4,3)$에 가장 잘 맞는 최소제곱 곡선 $y=\\beta_0+\\beta_1x+\\beta_2x^2$의 방정식을 구하라. <b class=\"nlab\">풀이.</b> 데이터의 $x$좌표로 행렬 $A$를, $y$좌표로 관측벡터 $\\vb b$를 만든다. $$A=\\bmat{1&1&1\\\\1&2&4\\\\1&3&9\\\\1&4&16},\\qquad \\vb x=\\bmat{\\beta_0\\\\\\beta_1\\\\\\beta_2},\\qquad \\vb b=\\bmat{7\\\\2\\\\1\\\\3}.$$ $\\|\\vb b-A\\vb x\\|$를 최소로 하는 $\\vb x$를 구하려 한다. $A\\vb x=\\vb b$의 최소제곱해를 위해 정규방정식 $A^TA\\vb x=A^T\\vb b$를 얻는다. $$A^TA=\\bmat{1&1&1&1\\\\1&2&3&4\\\\1&4&9&16}\\bmat{1&1&1\\\\1&2&4\\\\1&3&9\\\\1&4&16}=\\bmat{4&10&30\\\\10&30&100\\\\30&100&354},$$ $$A^T\\vb b=\\bmat{1&1&1&1\\\\1&2&3&4\\\\1&4&9&16}\\bmat{7\\\\2\\\\1\\\\3}=\\bmat{13\\\\26\\\\72},$$ $$\\bmat{4&10&30\\\\10&30&100\\\\30&100&354}\\bmat{\\beta_0\\\\\\beta_1\\\\\\beta_2}=\\bmat{13\\\\26\\\\72}.$$ 따라서 $$\\begin{aligned}\n\\bmat{\\beta_0\\\\\\beta_1\\\\\\beta_2}&=\\bmat{4&10&30\\\\10&30&100\\\\30&100&354}^{-1}\\bmat{13\\\\26\\\\72}\\\\\n&=\\frac{1}{80}\\bmat{620&-540&100\\\\-540&516&-100\\\\100&-100&20}\\bmat{13\\\\26\\\\72}\n=\\frac{1}{80}\\bmat{1220\\\\-804\\\\140}=\\bmat{15.25\\\\-10.05\\\\1.75}.\n\\end{aligned}$$ 그러므로 최소제곱 곡선의 방정식은 $$y=15.25-10.05x+1.75x^2.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "5.2-4",
"page": 8,
"kind": "Section",
"num": "",
"title": "연습문제 (Exercises)",
"html": ""
},
{
"note": "5.2-4",
"page": 8,
"kind": "Problem",
"num": "1",
"title": "문제 1",
"html": "<p>참인가 거짓인가? <ol class=\"paren\"><li>$A\\vb x=\\vb b$의 최소제곱해는 $A\\hat{\\vb x}=\\hat{\\vb b}$를 만족하는 벡터 $\\hat{\\vb x}$이다. 여기서 $\\hat{\\vb b}$는 $\\Col(A)$ 위로의 $\\vb b$의 정사영이다. <span class=\"nans\">답: 참(T)</span></li><li>$A\\vb x=\\vb b$의 최소제곱해는 $\\R^n$의 모든 $\\vb x$에 대해 $\\|\\vb b-A\\vb x\\|\\le\\|\\vb b-A\\hat{\\vb x}\\|$인 벡터 $\\hat{\\vb x}$이다. <span class=\"nans\">답: 거짓(F)</span></li><li>$A^TA\\vb x=A^T\\vb b$의 해는 모두 $A\\vb x=\\vb b$의 최소제곱해이다. <span class=\"nans\">답: 참(T)</span></li><li>$A$의 열들이 선형독립이면 방정식 $A\\vb x=\\vb b$의 최소제곱해는 정확히 하나이다. <span class=\"nans\">답: 참(T)</span></li><li>$\\vb b$가 $A$의 열공간에 속하면 $A\\vb x=\\vb b$의 모든 해는 최소제곱해이다. <span class=\"nans\">답: 참(T)</span></li><li>$\\hat{\\vb x}$가 $A\\vb x=\\vb b$의 최소제곱해이면 $\\hat{\\vb x}=\\left(A^TA\\right)^{-1}A^T\\vb b$이다. <span class=\"nans\">답: 거짓(F)</span></li></ol></p>"
}
],
"5.5-6": [
{
"note": "5.5-6",
"page": 1,
"kind": "Section",
"num": "",
"title": "그람-슈미트 과정 (The Gram-Schmidt Process)",
"html": "<p>$\\R^n$의 부분공간이 있을 때, 표준벡터 $\\vb e_i$들은 그 부분공간 안에 없을 수도 있다. 하지만 부분공간에는 항상 정규직교기저가 있고, 어떤 기저에서 출발하든 간단한 방법으로 만들 수 있다. 비스듬한 축들의 집합을 서로 수직인 축들로 바꾸는 이 작도를 <b>그람-슈미트 직교화(Gram-Schmidt orthogonalization)</b>라 한다.</p>"
},
{
"note": "5.5-6",
"page": 1,
"kind": "Section",
"num": "",
"title": "직교행렬 (Orthogonal Matrices)",
"html": ""
},
{
"note": "5.5-6",
"page": 1,
"kind": "Theorem",
"num": "5.1",
"title": "정리 5.1",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$Q$(정사각이든 직사각이든)가 정규직교인 열들을 가지면 $Q^TQ=I$이다. $$\\underset{\\text{정규직교 열}}{\\bmat{-\\ \\vb q_1^T\\ -\\\\-\\ \\vb q_2^T\\ -\\\\\\vdots\\\\-\\ \\vb q_n^T\\ -}}\n\\bmat{|&|&&|\\\\\\vb q_1&\\vb q_2&\\cdots&\\vb q_n\\\\|&|&&|}\n=\\bmat{1&0&\\cdots&0\\\\0&1&\\cdots&0\\\\\\vdots&\\vdots&\\ddots&\\vdots\\\\0&0&\\cdots&1}=I$$</p></div><p><b>직교행렬(orthogonal matrix)</b>은 정규직교인 열들을 가진 <em>정사각</em>행렬이다. 이때 $Q^T$는 $Q^{-1}$이다. 정사각 직교행렬에서는 전치가 곧 역행렬이다. $Q$가 직사각행렬이어도 $Q^TQ=I$임에 주의하라. 그러나 $Q$가 직사각행렬이면 $Q^{-1}$이 정의되지 않으므로 $Q^T\\ne Q^{-1}$이다. 이때 $Q^T$는 왼쪽 역행렬(left-inverse)일 뿐이다. 모든 회전행렬 $Q$와 모든 순열행렬(permutation matrix) $P$는 직교행렬이다. $$Q=\\bmat{\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta},\\quad Q^T=Q^{-1}=\\bmat{\\cos\\theta&\\sin\\theta\\\\-\\sin\\theta&\\cos\\theta},$$ $$P=\\bmat{0&1&0\\\\0&0&1\\\\1&0&0},\\quad P^{-1}=P^T=\\bmat{0&0&1\\\\1&0&0\\\\0&1&0}.$$ 반사(reflection)도 허용된다. $P=\\bmat{0&1\\\\1&0}$은 모든 점 $(x,y)$를 $45^\\circ$ 직선에 대한 거울상 $(y,x)$로 반사한다. 기하학적으로, 직교행렬 $Q$는 회전과 반사의 곱이다.</p><p>회전과 반사가 공유하는, 그리고 사실 모든 직교행렬이 공유하는 성질이 하나 남아 있다.</p>"
},
{
"note": "5.5-6",
"page": 1,
"kind": "Theorem",
"num": "5.2",
"title": "정리 5.2",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>정규직교인 열들을 가진 $Q$를 곱해도 길이는 보존된다. $$\\text{길이 불변}\\qquad \\|Q\\vb x\\|=\\|\\vb x\\|\\qquad\\text{모든 벡터 }\\vb x\\text{에 대해}.$$</p></div><p>$(Q\\vb x)^T(Q\\vb y)=\\vb x^TQ^TQ\\vb y=\\vb x^T\\vb y$이므로 내적과 각도도 보존된다.</p><p>위 성질은 사영에는 없다. 사영은 벡터의 길이를 줄이기 때문이다.</p>"
},
{
"note": "5.5-6",
"page": 2,
"kind": "Theorem",
"num": "5.3",
"title": "정리 5.3",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$m\\times n$ 행렬 $Q$가 정규직교인 열들을 가지면 최소제곱 문제가 쉬워진다. $$\\begin{array}{rcll}\nQ\\vb x&=&\\vb b & \\text{대부분의 $\\vb b$에 대해 해가 없는 직사각 연립방정식.}\\\\\nQ^TQ\\hat{\\vb x}&=&Q^T\\vb b & \\text{최적 $\\hat{\\vb x}$에 대한 정규방정식. 여기서 } Q^TQ=I.\\\\\n\\hat{\\vb x}&=&Q^T\\vb b & \\hat x_i=\\vb q_i^T\\vb b.\\\\\n\\hat{\\vb b}&=&Q\\hat{\\vb x} & \\vb b\\text{의 사영은 }(\\vb q_1^T\\vb b)\\vb q_1+\\cdots+(\\vb q_n^T\\vb b)\\vb q_n.\\\\\n\\hat{\\vb b}&=&QQ^T\\vb b & \\text{사영행렬은 }P=QQ^T.\n\\end{array}$$ $$Q=\\bmat{\\vb q_1&\\vb q_2&\\vb q_3}=\\bmat{1/\\sqrt2&1/\\sqrt2&0\\\\0&0&1\\\\1/\\sqrt2&-1/\\sqrt2&0}$$</p></div><p>그람-슈미트 과정은 $\\R^n$의 0이 아닌 임의의 부분공간에 대해 정규직교기저를 만들어 내는 간단한 알고리즘이다. 다음 두 예제는 손으로 계산하는 연습이다.</p>"
},
{
"note": "5.5-6",
"page": 2,
"kind": "Example",
"num": "1",
"title": "예제 1",
"html": "<p>$\\W=\\Span\\{\\vb x_1,\\vb x_2\\}$, $\\vb x_1=\\bmat{1\\\\2\\\\2}$, $\\vb x_2=\\bmat{1\\\\1\\\\1}$이라 하자. $\\W$의 정규직교기저를 만들어라. <ul class=\"desc\"><li><b>1단계.</b> $\\vb v_1=\\vb x_1$, $\\vb q_1=\\dfrac{\\vb v_1}{\\|\\vb v_1\\|}=\\vb x_1/3$이라 두자. $\\W_1=\\Span\\{\\vb x_1\\}=\\Span\\{\\vb v_1\\}=\\Span\\{\\vb q_1\\}$임에 주의하라.</li><li><b>2단계.</b> $\\vb x_2$에서 부분공간 $\\W_1$ 위로의 사영을 빼서 만든 벡터를 $\\vb v_2$라 하자. 즉, $$\\vb v_2=\\vb x_2-\\proj_{\\W_1}\\vb x_2=\\vb x_2-\\frac{\\vb x_2\\cdot\\vb v_1}{\\vb v_1\\cdot\\vb v_1}\\vb v_1=\\bmat{1\\\\1\\\\1}-\\frac59\\bmat{1\\\\2\\\\2}=\\frac19\\bmat{4\\\\-1\\\\-1}.$$ 그러면 $\\vb v_2$는 $\\vb x_2$에서 $\\vb x_1$과 직교하는 성분이고, $\\W_2=\\Span\\{\\vb x_1,\\vb x_2\\}=\\Span\\{\\vb v_1,\\vb v_2\\}$이다. $\\vb v_2$를 정규화한 벡터를 $\\vb q_2$라 하자. 즉, $$\\vb q_2=\\frac{\\vb v_2}{\\|\\vb v_2\\|}=\\frac{1}{\\sqrt{18}}\\bmat{4\\\\-1\\\\-1}.$$ 그러면 $\\W_2=\\Span\\{\\vb v_1,\\vb v_2\\}=\\Span\\{\\vb q_1,\\vb q_2\\}$이다.</li></ul></p>"
},
{
"note": "5.5-6",
"page": 3,
"kind": "Example",
"num": "2",
"title": "예제 2",
"html": "<p>$\\vb x_1=\\bmat{1\\\\0\\\\1}$, $\\vb x_2=\\bmat{1\\\\0\\\\0}$, $\\vb x_3=\\bmat{2\\\\1\\\\0}$이라 하자. 그러면 $\\{\\vb x_1,\\vb x_2,\\vb x_3\\}$는 분명히 선형독립이므로 $\\R^3$의 기저이다. $\\R^3$의 정규직교기저를 만들어라. <ul class=\"desc\"><li><b>1단계.</b> $\\vb v_1=\\vb x_1$, $\\vb q_1=\\dfrac{\\vb v_1}{\\|\\vb v_1\\|}=\\vb x_1/\\sqrt2$라 두자. $\\W_1=\\Span\\{\\vb x_1\\}=\\Span\\{\\vb v_1\\}=\\Span\\{\\vb q_1\\}$임에 주의하라.</li><li><b>2단계.</b> $\\vb x_2$에서 부분공간 $\\W_1$ 위로의 사영을 빼서 만든 벡터를 $\\vb v_2$라 하자. 즉, $$\\vb v_2=\\vb x_2-\\proj_{\\W_1}\\vb x_2=\\vb x_2-\\frac{\\vb x_2\\cdot\\vb v_1}{\\vb v_1\\cdot\\vb v_1}\\vb v_1=\\bmat{1\\\\0\\\\0}-\\frac12\\bmat{1\\\\0\\\\1}=\\frac12\\bmat{1\\\\0\\\\-1}.$$ 그러면 $\\vb v_2$는 $\\vb x_2$에서 $\\vb x_1$과 직교하는 성분이고, $\\W_2=\\Span\\{\\vb x_1,\\vb x_2\\}=\\Span\\{\\vb v_1,\\vb v_2\\}$이다. $\\vb v_2$를 정규화한 벡터를 $\\vb q_2$라 하자. 즉, $$\\vb q_2=\\frac{\\vb v_2}{\\|\\vb v_2\\|}=\\bmat{1/\\sqrt2\\\\0\\\\-1/\\sqrt2}.$$ 그러면 $\\W_2=\\Span\\{\\vb v_1,\\vb v_2\\}=\\Span\\{\\vb q_1,\\vb q_2\\}$이다.</li><li><b>2$'$단계 (선택).</b> 적절하면 이후 계산을 쉽게 하기 위해 $\\vb v_2$의 크기를 조정한다. $\\vb v_2$의 성분이 분수이므로 2배 하는 것이 편하다. $\\{\\vb v_1,\\vb v_2\\}$를 직교기저 $\\{\\vb v_1,\\vb v_2'\\}$로 바꾼다. 여기서 $$\\vb v_2'=2\\vb v_2=\\bmat{1\\\\0\\\\-1}.$$</li><li><b>3단계.</b> $\\vb x_3$에서 부분공간 $\\W_2$ 위로의 사영을 빼서 만든 벡터를 $\\vb v_3$라 하자. 즉, $$\\vb v_3=\\vb x_3-\\proj_{\\W_2}\\vb x_3=\\vb x_3-\\frac{\\vb x_3\\cdot\\vb v_1}{\\vb v_1\\cdot\\vb v_1}\\vb v_1-\\frac{\\vb x_3\\cdot\\vb v_2'}{\\vb v_2'\\cdot\\vb v_2'}\\vb v_2'\n=\\bmat{2\\\\1\\\\0}-\\frac22\\bmat{1\\\\0\\\\1}-\\frac22\\bmat{1\\\\0\\\\-1}=\\bmat{0\\\\1\\\\0}.$$ 그러면 $\\vb v_3$는 $\\vb x_3$에서 $\\W_2$와 직교하는 성분이고, $\\W_3=\\Span\\{\\vb x_1,\\vb x_2,\\vb x_3\\}=\\Span\\{\\vb v_1,\\vb v_2',\\vb v_3\\}$이다. $\\vb v_3$는 이미 단위벡터이므로 그대로 $\\vb q_3$이다. 그러면 $\\W_3=\\Span\\{\\vb v_1,\\vb v_2',\\vb v_3\\}=\\Span\\{\\vb q_1,\\vb q_2,\\vb q_3\\}$이다.</li></ul></p>"
},
{
"note": "5.5-6",
"page": 4,
"kind": "Theorem",
"num": "5.4",
"title": "정리 5.4",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\R^n$의 0이 아닌 부분공간 $\\W$의 기저 $\\{\\vb x_1,\\dots,\\vb x_p\\}$가 주어졌을 때 $$\\begin{aligned}\n\\vb v_1&=\\vb x_1,\\\\\n\\vb v_2&=\\vb x_2-\\frac{\\vb x_2\\cdot\\vb v_1}{\\vb v_1\\cdot\\vb v_1}\\vb v_1,\\\\\n\\vb v_3&=\\vb x_3-\\frac{\\vb x_3\\cdot\\vb v_1}{\\vb v_1\\cdot\\vb v_1}\\vb v_1-\\frac{\\vb x_3\\cdot\\vb v_2}{\\vb v_2\\cdot\\vb v_2}\\vb v_2,\\\\\n&\\ \\,\\vdots\\\\\n\\vb v_p&=\\vb x_p-\\frac{\\vb x_p\\cdot\\vb v_1}{\\vb v_1\\cdot\\vb v_1}\\vb v_1-\\frac{\\vb x_p\\cdot\\vb v_2}{\\vb v_2\\cdot\\vb v_2}\\vb v_2-\\cdots-\\frac{\\vb x_p\\cdot\\vb v_{p-1}}{\\vb v_{p-1}\\cdot\\vb v_{p-1}}\\vb v_{p-1}\n\\end{aligned}$$ 로 정의하고, $i=1,\\dots,p$에 대해 $\\vb q_i=\\dfrac{\\vb v_i}{\\|\\vb v_i\\|}$라 하자. 그러면 $\\{\\vb v_1,\\dots,\\vb v_p\\}$는 $\\W$의 직교기저이고 $\\{\\vb q_1,\\dots,\\vb q_p\\}$는 $\\W$의 정규직교기저이다. 또한 $$\\Span\\{\\vb x_1,\\dots,\\vb x_k\\}=\\Span\\{\\vb v_1,\\dots,\\vb v_k\\}=\\Span\\{\\vb q_1,\\dots,\\vb q_k\\}\\qquad(1\\le k\\le p).$$</p></div><p><b class=\"nlab\">증명.</b> $1\\le k\\le p$에 대해 $\\W_k=\\Span\\{\\vb x_1,\\dots,\\vb x_k\\}$라 하자. $\\vb v_1=\\vb x_1$로 두면 $\\Span\\{\\vb v_1\\}=\\Span\\{\\vb x_1\\}$이다. 어떤 $k&lt;p$에 대해 $\\{\\vb v_1,\\dots,\\vb v_k\\}$가 $\\W_k$의 직교기저가 되도록 $\\vb v_1,\\dots,\\vb v_k$를 만들었다고 하자. $$\\tag{5.1}\n\\vb v_{k+1}=\\vb x_{k+1}-\\proj_{\\W_k}\\vb x_{k+1}$$ 로 정의한다. 직교분해 정리에 의해 $\\vb v_{k+1}$은 $\\W_k$와 직교한다. $\\proj_{\\W_k}\\vb x_{k+1}$은 $\\W_k$에 속하므로 $\\W_{k+1}$에도 속한다. $\\vb x_{k+1}$이 $\\W_{k+1}$에 속하므로 $\\vb v_{k+1}$도 그렇다($\\W_{k+1}$은 부분공간이라 뺄셈에 대해 닫혀 있기 때문). 또한 $\\vb x_{k+1}$이 $\\W_k=\\Span\\{\\vb x_1,\\dots,\\vb x_k\\}$에 속하지 않으므로 $\\vb v_{k+1}\\ne\\mathbf{0}$이다. 따라서 $\\{\\vb v_1,\\dots,\\vb v_{k+1}\\}$은 $(k+1)$차원 공간 $\\W_{k+1}$ 안에서 0이 아닌 벡터들로 된 직교집합이다. 기저 정리(Basis Theorem)에 의해 이 집합은 $\\W_{k+1}$의 직교기저이다. $k+1=p$가 되면 과정이 끝난다. $\\{\\vb q_1,\\dots,\\vb q_k\\}$는 $\\{\\vb v_1,\\dots,\\vb v_k\\}$를 정규화한 정규직교집합이므로 $\\W_k$의 정규직교기저이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "5.5-6",
"page": 4,
"kind": "Section",
"num": "",
"title": "행렬의 QR 분해 (QR Factorization of Matrices)",
"html": "<p>$m\\times n$ 행렬 $A$가 선형독립인 열 $\\vb x_1,\\dots,\\vb x_n$을 가지면, $\\vb x_1,\\dots,\\vb x_n$에 (정규화까지 포함한) 그람-슈미트 과정을 적용하는 것은 다음 정리에서 설명하듯 $A$를 인수분해하는 것과 같다. 이 분해는 방정식 풀기, 고유값 구하기 등 여러 계산을 위한 컴퓨터 알고리즘에서 널리 쓰인다.</p>"
},
{
"note": "5.5-6",
"page": 5,
"kind": "Theorem",
"num": "5.5",
"title": "정리 5.5: QR 분해 (The QR Factorization)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$A$가 선형독립인 열들을 가진 $m\\times n$ 행렬이면, $A$는 $A=QR$로 분해된다. 여기서 $Q$는 열들이 $\\Col(A)$의 정규직교기저를 이루는 $m\\times n$ 행렬이고, $R$은 대각성분이 양수인 $n\\times n$ 가역 상삼각행렬(upper triangular invertible matrix)이다.</p></div><p><b class=\"nlab\">증명.</b> $A$의 열들은 $\\Col(A)$의 기저 $\\{\\vb x_1,\\dots,\\vb x_n\\}$을 이룬다. 그람-슈미트 과정으로 정규직교기저 $\\{\\vb q_1,\\dots,\\vb q_n\\}$을 만들고 $Q=[\\vb q_1\\ \\vb q_2\\ \\cdots\\ \\vb q_n]$이라 하자. $k=1,\\dots,n$에 대해 $\\vb x_k$는 $\\Span\\{\\vb x_1,\\dots,\\vb x_k\\}=\\Span\\{\\vb q_1,\\dots,\\vb q_k\\}$에 속한다. 그래서 $\\vb x_k$를 다음과 같이 나타낼 수 있다. $$\\vb x_k=(\\vb x_k\\cdot\\vb q_1)\\vb q_1+\\cdots+(\\vb x_k\\cdot\\vb q_k)\\vb q_k+0\\vb q_{k+1}+\\cdots+0\\vb q_n.$$ $\\vb x_k\\cdot\\vb q_k\\ge0$이라고 가정할 수 있다. ($\\vb x_k\\cdot\\vb q_k&lt;0$이면 $\\vb q_k$에 $-1$을 곱한다.) 이것은 $\\vb x_k$가 벡터 $$\\vb r_k=\\bmat{\\vb x_k\\cdot\\vb q_1\\\\\\vdots\\\\\\vb x_k\\cdot\\vb q_k\\\\0\\\\\\vdots\\\\0}$$ 의 성분들을 가중치로 쓴 $Q$의 열들의 선형결합임을 보여 준다. 즉 $k=1,\\dots,n$에 대해 $\\vb x_k=Q\\vb r_k$이다. $R=[\\vb r_1\\ \\cdots\\ \\vb r_n]$이라 하자. 그러면 $$A=[\\vb x_1\\ \\vb x_2\\ \\cdots\\ \\vb x_n]=[\\vb q_1\\ \\vb q_2\\ \\cdots\\ \\vb q_n]\n\\bmat{\\vb x_1\\cdot\\vb q_1&\\vb x_2\\cdot\\vb q_1&\\cdots&\\vb x_n\\cdot\\vb q_1\\\\\n0&\\vb x_2\\cdot\\vb q_2&\\cdots&\\vb x_n\\cdot\\vb q_2\\\\\n0&0&\\cdots&\\vb x_n\\cdot\\vb q_3\\\\\n\\vdots&\\vdots&\\ddots&\\vdots\\\\\n0&0&\\cdots&\\vb x_n\\cdot\\vb q_n}=QR.$$ $R$이 가역이라는 것은 $A$의 열들이 선형독립이라는 사실로부터 쉽게 나온다. $R$은 분명히 상삼각이므로, 음이 아닌 대각성분들은 양수여야 한다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "5.5-6",
"page": 6,
"kind": "Example",
"num": "1",
"title": "예제 1",
"html": "<p>$A=\\bmat{1&0&0\\\\1&1&0\\\\1&1&1\\\\1&1&1}$의 QR 분해를 구하라. <b class=\"nlab\">풀이.</b> $\\vb x_k$를 $A$의 $k$번째 열이라 하고, $k=1,2,3$에 대해 $\\W_k=\\Span\\{\\vb x_1,\\dots,\\vb x_k\\}$라 하자. 그람-슈미트 과정을 적용한다. $$\\begin{aligned}\n\\vb v_1&=\\vb x_1\\\\\n\\vb v_2&=\\vb x_2-\\proj_{\\W_1}\\vb x_2=\\vb x_2-\\frac{\\vb x_2\\cdot\\vb v_1}{\\vb v_1\\cdot\\vb v_1}\\vb v_1=\\vb x_2-\\frac34\\vb v_1=\\bmat{0\\\\1\\\\1\\\\1}-\\frac34\\bmat{1\\\\1\\\\1\\\\1}=\\frac14\\bmat{-3\\\\1\\\\1\\\\1}\\\\\n\\vb v_2'&=4\\vb v_2\\\\\n\\vb v_3&=\\vb x_3-\\proj_{\\W_2}\\vb x_3=\\vb x_3-\\frac{\\vb x_3\\cdot\\vb v_1}{\\vb v_1\\cdot\\vb v_1}\\vb v_1-\\frac{\\vb x_3\\cdot\\vb v_2'}{\\vb v_2'\\cdot\\vb v_2'}\\vb v_2'=\\vb x_3-\\frac24\\vb v_1-\\frac{2}{12}\\vb v_2'\\\\\n&=\\bmat{0\\\\0\\\\1\\\\1}-\\frac24\\bmat{1\\\\1\\\\1\\\\1}-\\frac{2}{12}\\bmat{-3\\\\1\\\\1\\\\1}=\\frac13\\bmat{0\\\\-2\\\\1\\\\1}.\n\\end{aligned}$$ 따라서 $\\Col(A)$의 직교기저 $\\{\\vb v_1,\\vb v_2',\\vb v_3\\}$와 정규직교기저 $\\{\\vb q_1,\\vb q_2,\\vb q_3\\}$를 다음과 같이 얻었다. $$\\vb v_1=\\bmat{1\\\\1\\\\1\\\\1},\\ \\vb v_2'=\\bmat{-3\\\\1\\\\1\\\\1},\\ \\vb v_3=\\frac13\\bmat{0\\\\-2\\\\1\\\\1}\n\\quad\\text{그리고}$$ $$\\vb q_1=\\frac12\\bmat{1\\\\1\\\\1\\\\1},\\ \\vb q_2=\\frac{1}{\\sqrt{12}}\\bmat{-3\\\\1\\\\1\\\\1},\\ \\vb q_3=\\frac{1}{\\sqrt6}\\bmat{0\\\\-2\\\\1\\\\1}.$$ 그러면 $$R=\\bmat{\\vb x_1\\cdot\\vb q_1&\\vb x_2\\cdot\\vb q_1&\\vb x_3\\cdot\\vb q_1\\\\0&\\vb x_2\\cdot\\vb q_2&\\vb x_3\\cdot\\vb q_2\\\\0&0&\\vb x_3\\cdot\\vb q_3}\n=\\bmat{2&3/2&1\\\\0&3/\\sqrt{12}&2/\\sqrt{12}\\\\0&0&2/\\sqrt6},$$ $$A=\\bmat{1/2&-3/\\sqrt{12}&0\\\\1/2&1/\\sqrt{12}&-2/\\sqrt6\\\\1/2&1/\\sqrt{12}&1/\\sqrt6\\\\1/2&1/\\sqrt{12}&1/\\sqrt6}\n\\bmat{2&3/2&1\\\\0&3/\\sqrt{12}&2/\\sqrt{12}\\\\0&0&2/\\sqrt6}=QR.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "5.5-6",
"page": 6,
"kind": "Section",
"num": "",
"title": "그람-슈미트 알고리즘 (Gram-Schmidt algorithm)",
"html": "<p>$Q$와 $R$을 동시에 계산한다. <ul><li>입력: 선형독립인 열 $\\vb x_1,\\dots,\\vb x_n$을 가진 $m\\times n$ 행렬 $A$</li><li>$k=1$부터 $n$까지 반복 <ol><li>$i=1,\\dots,k-1$에 대해 $r_{i,k}=\\vb x_k\\cdot\\vb q_i$로 둔다.</li><li>$\\vb v_k=\\vb x_k-(\\vb x_k\\cdot\\vb q_1)\\vb q_1-\\cdots-(\\vb x_k\\cdot\\vb q_{k-1})\\vb q_{k-1}$을 계산한다.</li><li>$r_{k,k}=\\|\\vb v_k\\|$와 $\\vb q_k=\\vb v_k/r_{k,k}$를 계산한다.</li></ol></li><li>출력: $Q=[\\vb q_1\\ \\vb q_2\\ \\cdots\\ \\vb q_n]$과 $R=\\bmat{r_{1,1}&r_{1,2}&\\cdots&r_{1,n}\\\\0&r_{2,2}&\\cdots&r_{2,n}\\\\\\vdots&\\vdots&\\ddots&\\vdots\\\\0&0&\\cdots&r_{n,n}}$</li></ul> 다음에 주의하라. $$\\vb x_k=(\\vb x_k\\cdot\\vb q_1)\\vb q_1+\\cdots+(\\vb x_k\\cdot\\vb q_{k-1})\\vb q_{k-1}+\\vb v_k\n=r_{1,k}\\vb q_1+\\cdots+r_{k-1,k}\\vb q_{k-1}+r_{k,k}\\vb q_k.$$ 그람-슈미트 알고리즘의 계산량(complexity): $k$번째 반복에서 <ol><li>$i=1,\\dots,k-1$에 대한 내적 $\\vb x_k\\cdot\\vb q_i$ $k-1$개: $(k-1)(2m-1)$ flops</li><li>$\\vb v_k$ 계산: $2(k-1)m$ flops</li><li>$r_{kk}$와 $\\vb q_k$ 계산: 각각 $2m$ flops와 $m$ flops</li></ol> $k$번째 반복의 총 연산 수는 $(4m-1)(k-1)+3m$ flops이다. 선형독립인 열을 가진 $m\\times n$ 행렬 $A$의 QR 분해에 드는 계산량은 $$\\sum_{k=1}^n\\big((4m-1)(k-1)+3m\\big)=(4m-1)\\frac{n(n-1)}{2}+3mn\\approx 2mn^2\\ \\text{flops}.$$</p>"
},
{
"note": "5.5-6",
"page": 7,
"kind": "Section",
"num": "",
"title": "QR 분해로 선형연립방정식 $A\\vb x=\\vb b$ 풀기",
"html": "<p>$A=QR$이고 $Q^TQ=I$이므로, $A\\vb x=\\vb b$를 다음과 같이 $2mn+n^2$ flops로 풀 수 있다. <ol><li>연립방정식에 $Q^T$를 곱해 $R\\vb x=Q^T\\vb b=\\vb c$를 얻는다. $\\vb c$는 $2mn$ flops로 구할 수 있다.</li><li>$R\\vb x=\\vb c$를 푼다. $R$이 상삼각행렬이므로 $n^2$ flops로 풀 수 있다.</li></ol></p>"
},
{
"note": "5.5-6",
"page": 8,
"kind": "Section",
"num": "",
"title": "QR 분해로 $A\\vb x=\\vb b$의 최소제곱해 구하기",
"html": ""
},
{
"note": "5.5-6",
"page": 8,
"kind": "Theorem",
"num": "5.6",
"title": "정리 5.6",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>선형독립인 열을 가진 $m\\times n$ 행렬 $A$의 QR 분해를 $A=QR$이라 하자. 그러면 $\\R^m$의 각 $\\vb b$에 대해 방정식 $A\\vb x=\\vb b$는 유일한 최소제곱해 $$\\tag{5.2}\n\\hat{\\vb x}=R^{-1}Q^T\\vb b$$ 를 가진다.</p></div><p><b class=\"nlab\">증명.</b> $$A^TA\\hat{\\vb x}=R^TQ^TQR\\hat{\\vb x}=R^TR\\hat{\\vb x},\\qquad A^T\\vb b=R^TQ^T\\vb b$$ 이므로 정규방정식은 $$R^TR\\hat{\\vb x}=R^TQ^T\\vb b$$ 가 된다. $R$이 가역이므로 $R^T$도 가역이다. 양변에 $R^{-1}(R^T)^{-1}$을 곱하면 (5.2)를 얻는다. $A$의 열이 선형독립이므로 $\\hat{\\vb x}$의 유일성이 따라 나온다.  <span class=\"nqed\">■</span></p><p>$R^{-1}$을 구해 (5.2)를 쓰는 것보다 $R\\vb x=Q^T\\vb b$를 후진대입(back-substitution)으로 푸는 것이 훨씬 빠르다. <ol><li>$\\vb c=Q^T\\vb b$라 두자. $\\vb c$는 $2mn$ flops로 구할 수 있다.</li><li>$R\\vb x=\\vb c$를 푼다. $R$이 상삼각행렬이므로 $n^2$ flops로 풀 수 있다.</li></ol></p>"
},
{
"note": "5.5-6",
"page": 9,
"kind": "Example",
"num": "2",
"title": "예제 2",
"html": "<p>$A=QR$을 이용해 다음 $A\\vb x=\\vb b$의 최소제곱해를 구하라. $$A=\\bmat{1&3&5\\\\1&1&0\\\\1&1&2\\\\1&3&3},\\qquad \\vb b=\\bmat{3\\\\5\\\\7\\\\-3},$$ 여기서 $$Q=\\frac12\\bmat{1&1&1\\\\1&-1&-1\\\\1&-1&1\\\\1&1&-1}\\qquad\\text{그리고}\\qquad R=\\bmat{2&4&5\\\\0&2&3\\\\0&0&2}.$$ <b class=\"nlab\">풀이.</b> 다음을 계산한다. $$Q^T\\vb b=\\frac12\\bmat{1&1&1&1\\\\1&-1&-1&1\\\\1&-1&1&-1}\\bmat{3\\\\5\\\\7\\\\-3}=\\bmat{6\\\\-6\\\\4}.$$ 최소제곱해 $\\hat{\\vb x}$는 $R\\vb x=Q^T\\vb b$를 만족한다. 즉, $$\\bmat{2&4&5\\\\0&2&3\\\\0&0&2}\\bmat{x_1\\\\x_2\\\\x_3}=\\bmat{6\\\\-6\\\\4}\\qquad\\text{그리고}\\qquad \\hat{\\vb x}=\\bmat{10\\\\-6\\\\2}.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "5.5-6",
"page": 10,
"kind": "Section",
"num": "",
"title": "연습문제 (Exercises)",
"html": ""
},
{
"note": "5.5-6",
"page": 10,
"kind": "Problem",
"num": "1",
"title": "문제 1",
"html": "<p>$Q$의 열들은 $A$의 열들에 그람-슈미트 과정을 적용해 얻었다. $A=QR$이 되는 상삼각행렬 $R$을 구하라. 결과를 검산하라. $$1)\\ \\ A=\\bmat{5&9\\\\1&7\\\\-3&-5\\\\1&5},\\quad Q=\\bmat{5/6&-1/6\\\\1/6&5/6\\\\-3/6&1/6\\\\1/6&3/6}$$ $$2)\\ \\ A=\\bmat{-2&3\\\\5&7\\\\2&-2\\\\4&6},\\quad Q=\\bmat{-2/7&5/7\\\\5/7&2/7\\\\2/7&-4/7\\\\4/7&2/7}$$</p>"
}
],
"6.1": [
{
"note": "6.1",
"page": 1,
"kind": "Section",
"num": "",
"title": "고유값과 고유벡터 (Eigenvalues and Eigenvectors)",
"html": ""
},
{
"note": "6.1",
"page": 1,
"kind": "Section",
"num": "",
"title": "고유값과 고유벡터 (Eigenvalues and Eigenvectors)",
"html": ""
},
{
"note": "6.1",
"page": 1,
"kind": "Section",
"num": "",
"title": "고유값과 고유벡터의 정의 (The definition of Eigenvalues and Eigenvectors)",
"html": "<ul><li>$A=[a_{ij}]$를 크기가 $n\\times n$인, 영행렬이 아닌 정사각행렬이라 하자.</li><li>다음 벡터방정식을 생각하자. $$\\tag{6.1}\nA\\vb x=\\lambda\\vb x$$</li><li>(6.1)을 만족하는, 영벡터가 아닌 $\\vb x$와 $\\lambda$를 찾는 문제를 <b>고유값 문제(eigenvalue problem)</b>라 한다.</li><li>(6.1)이 $\\vb x\\ne\\mathbf{0}$인 해를 갖게 하는 $\\lambda$의 값을 행렬 $A$의 <b>고유값(eigenvalue)</b>이라 한다.</li><li>(6.1)의 해 $\\vb x\\ne\\mathbf{0}$을 그 고유값 $\\lambda$에 대응하는 $A$의 <b>고유벡터(eigenvector)</b>라 한다.</li><li>참고: <a href=\"https://www.geogebra.org/m/mfvtgzkx\" target=\"_blank\" rel=\"noopener\">https://www.geogebra.org/m/mfvtgzkx</a>, <a href=\"https://www.geogebra.org/m/DJXTtm2k\" target=\"_blank\" rel=\"noopener\">https://www.geogebra.org/m/DJXTtm2k</a></li></ul>"
},
{
"note": "6.1",
"page": 1,
"kind": "Example",
"num": "6.1",
"title": "예제 6.1",
"html": "<p>$A=\\bmat{1&2\\\\2&1}$, $\\vb x=\\bmat{1\\\\1}$이라 하자. 그러면 $A\\vb x=\\bmat{1&2\\\\2&1}\\bmat{1\\\\1}=\\bmat{3\\\\3}=3\\bmat{1\\\\1}=3\\vb x$이다. 따라서 3은 $A$의 고유값이고, $\\vb x=\\bmat{1\\\\1}$은 3에 대응하는 고유벡터이다.</p>"
},
{
"note": "6.1",
"page": 1,
"kind": "Example",
"num": "6.2",
"title": "예제 6.2",
"html": "<p>$A=\\bmat{1&6\\\\5&2}$, $\\vb u=\\bmat{6\\\\-5}$, $\\vb v=\\bmat{3\\\\-2}$라 하자. $\\vb u$와 $\\vb v$는 $A$의 고유벡터인가? <b class=\"nlab\">풀이.</b> $$A\\vb u=\\bmat{1&6\\\\5&2}\\bmat{6\\\\-5}=\\bmat{-24\\\\20}=-4\\bmat{6\\\\-5}=-4\\vb u$$ $$A\\vb v=\\bmat{1&6\\\\5&2}\\bmat{3\\\\-2}=\\bmat{-9\\\\11}\\ne\\lambda\\bmat{3\\\\-2}$$ 따라서 $\\vb u$는 고유값 $(-4)$에 대응하는 고유벡터이지만, $\\vb v$는 $A$의 고유벡터가 아니다. $A\\vb v$가 $\\vb v$의 상수배가 아니기 때문이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "6.1",
"page": 2,
"kind": "Section",
"num": "",
"title": "고유값과 고유벡터를 구하는 방법 (How to find Eigenvalues and Eigenvectors)",
"html": "<ul><li>일반적인 경우: $$\\begin{aligned}\na_{11}x_1+a_{12}x_2+\\cdots+a_{1n}x_n&=\\lambda x_1\\\\\na_{21}x_1+a_{22}x_2+\\cdots+a_{2n}x_n&=\\lambda x_2\\\\\n&\\ \\,\\vdots\\\\\na_{n1}x_1+a_{n2}x_2+\\cdots+a_{nn}x_n&=\\lambda x_n.\n\\end{aligned}$$</li><li>우변의 항을 좌변으로 옮기면 $$\\begin{aligned}\n(a_{11}-\\lambda)x_1+a_{12}x_2+\\cdots+a_{1n}x_n&=0\\\\\na_{21}x_1+(a_{22}-\\lambda)x_2+\\cdots+a_{2n}x_n&=0\\\\\n&\\ \\,\\vdots\\\\\na_{n1}x_1+a_{n2}x_2+\\cdots+(a_{nn}-\\lambda)x_n&=0\n\\end{aligned}$$ 을 얻는다.</li><li>행렬로 쓰면 $$(A-\\lambda I)\\vb x=\\mathbf{0}.$$</li><li>크래머 공식(Cramer's rule)에 의해, 이 동차 연립방정식은 계수행렬식이 0일 때, 그리고 그때에만 자명하지 않은 해(nontrivial solution)를 가진다. $$D(\\lambda)=\\det(A-\\lambda I)=\\begin{vmatrix}a_{11}-\\lambda&a_{12}&\\cdots&a_{1n}\\\\a_{21}&a_{22}-\\lambda&\\cdots&a_{2n}\\\\\\vdots&\\vdots&\\ddots&\\vdots\\\\a_{n1}&a_{n2}&\\cdots&a_{nn}-\\lambda\\end{vmatrix}=0$$</li><li>$\\det(A-\\lambda I)$를 $A$의 <b>특성행렬식(characteristic determinant)</b>이라 한다.</li><li>$D(\\lambda)$를 전개하면 $\\lambda$에 대한 $n$차 다항식을 얻는다. 이것을 $A$의 <b>특성다항식(characteristic polynomial)</b>이라 한다.</li><li>따라서 $n\\times n$ 행렬은 고유값을 <b>적어도 하나</b> 가지고, 서로 다른 값으로는 <b>많아야 $n$개</b> 가진다.</li></ul>"
},
{
"note": "6.1",
"page": 3,
"kind": "Example",
"num": "6.3",
"title": "예제 6.3",
"html": "<p>$A=\\bmat{2&1\\\\1&2}$의 고유값과 고유벡터를 구하라. <b class=\"nlab\">풀이.</b> <ul><li>$\\det(A-\\lambda I)=\\begin{vmatrix}2-\\lambda&1\\\\1&2-\\lambda\\end{vmatrix}=(2-\\lambda)^2-1=\\lambda^2-4\\lambda+3=0$. 따라서 $\\lambda=1,3$.</li><li>$\\lambda=1$일 때, $\\bmat{1&1\\\\1&1}\\bmat{x_1\\\\x_2}=\\mathbf{0}\\ \\Rightarrow\\ x_1=-1,\\ x_2=1$.</li><li>$\\lambda=3$일 때, $\\bmat{-1&1\\\\1&-1}\\bmat{x_1\\\\x_2}=\\mathbf{0}\\ \\Rightarrow\\ x_1=1,\\ x_2=1$.</li></ul></p>"
},
{
"note": "6.1",
"page": 3,
"kind": "Example",
"num": "6.4",
"title": "예제 6.4",
"html": "<p>회전행렬 $A=\\bmat{\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta}$의 고유값과 고유벡터를 구하라. <b class=\"nlab\">풀이.</b> <ul><li>$\\det(A-\\lambda I)=\\begin{vmatrix}\\cos\\theta-\\lambda&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta-\\lambda\\end{vmatrix}=(\\cos\\theta-\\lambda)^2+\\sin^2\\theta=\\lambda^2-2\\cos\\theta\\,\\lambda+1=0$. 따라서 $\\lambda=\\cos\\theta\\pm\\sqrt{\\cos^2\\theta-1}=\\cos\\theta\\pm\\sqrt{-\\sin^2\\theta}=\\cos\\theta\\pm i\\sin\\theta$.</li><li>$\\lambda=\\cos\\theta+i\\sin\\theta$일 때, $\\bmat{-i\\sin\\theta&-\\sin\\theta\\\\\\sin\\theta&-i\\sin\\theta}\\bmat{x_1\\\\x_2}=\\mathbf{0}\\ \\Rightarrow\\ x_1=1,\\ x_2=-i$.</li><li>$\\lambda=\\cos\\theta-i\\sin\\theta$일 때, $\\bmat{i\\sin\\theta&-\\sin\\theta\\\\\\sin\\theta&i\\sin\\theta}\\bmat{x_1\\\\x_2}=\\mathbf{0}\\ \\Rightarrow\\ x_1=1,\\ x_2=i$.</li></ul></p>"
},
{
"note": "6.1",
"page": 4,
"kind": "Section",
"num": "",
"title": "특수한 행렬의 고유값 (Eigenvalues of Special Matrices)",
"html": "<ul><li><b>대각행렬(diagonal matrix)</b>: 대각행렬 $D$의 고유값은 대각성분 $d_{11},d_{22},\\dots,d_{nn}$이고, 대응하는 고유벡터는 $\\vb e_1,\\vb e_2,\\dots,\\vb e_n$이다.<br> 예) $A=\\bmat{4&0\\\\0&3}$</li><li><b>삼각행렬(triangular matrix)</b>의 고유값은 주대각선 위의 성분들이다.<br> 예) $A=\\bmat{3&6&-8\\\\0&0&6\\\\0&0&2}$, $B=\\bmat{4&0&0\\\\-2&1&0\\\\5&3&4}$라 하자. $A$의 고유값은 3, 0, 2이다. $B$의 고유값은 4와 1이다.</li><li><b>사영행렬(projection matrix)</b>: 벡터 $\\vb a$ 위로의 사영행렬 $A$(즉 $A=\\dfrac{\\vb a\\vb a^T}{\\vb a^T\\vb a}$)의 고유값은 1과 0이고, 대응하는 고유벡터는 각각 $\\vb a$와 $\\vb a^\\perp$이다.<br> 예) $A=\\dfrac12\\bmat{1&1\\\\1&1}$</li></ul>"
},
{
"note": "6.1",
"page": 4,
"kind": "Example",
"num": "6.5",
"title": "예제 6.5",
"html": "<p>$A^k$, $A^{-1}$, $A-pI$의 고유값을 $A$의 고유값으로 나타내라. <b class=\"nlab\">풀이.</b> $A$의 고유값을 $\\lambda_1,\\dots,\\lambda_n$, 대응하는 고유벡터를 $\\vb x_1,\\dots,\\vb x_n$이라 하자. $$A^k\\vb x_j=A^{k-1}A\\vb x_j=\\lambda_jA^{k-1}\\vb x_j=\\lambda_jA^{k-2}A\\vb x_j=\\lambda_j^2A^{k-2}\\vb x_j=\\cdots=\\lambda_j^k\\vb x_j.$$ 따라서 $A^k$의 고유값은 $\\lambda_1^k,\\lambda_2^k,\\dots,\\lambda_n^k$이고 대응하는 고유벡터는 $\\vb x_1,\\dots,\\vb x_n$이다. $$A\\vb x_j=\\lambda_j\\vb x_j\\ \\Leftrightarrow\\ \\frac{1}{\\lambda_j}\\vb x_j=A^{-1}\\vb x_j.$$ 따라서 $A^{-1}$의 고유값은 $\\frac1{\\lambda_1},\\frac1{\\lambda_2},\\dots,\\frac1{\\lambda_n}$이고 대응하는 고유벡터는 $\\vb x_1,\\dots,\\vb x_n$이다. $$A\\vb x_j=\\lambda_j\\vb x_j\\ \\Leftrightarrow\\ (A-pI)\\vb x_j=(\\lambda_j-p)\\vb x_j.$$ 따라서 $A-pI$의 고유값은 $\\lambda_1-p,\\lambda_2-p,\\dots,\\lambda_n-p$이고 대응하는 고유벡터는 $\\vb x_1,\\dots,\\vb x_n$이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "6.1",
"page": 5,
"kind": "Theorem",
"num": "6.1",
"title": "정리 6.1",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$A$의 $n$개 고유값의 곱은 $A$의 행렬식과 같다. $$\\det A=\\lambda_1\\lambda_2\\cdots\\lambda_n.$$ $A$의 $n$개 고유값의 합은 $A$의 대각합(trace, 즉 $A$의 대각성분의 합)과 같다. $$\\operatorname{trace}(A)=a_{11}+a_{22}+\\cdots+a_{nn}=\\lambda_1+\\lambda_2+\\cdots+\\lambda_n.$$</p></div><p><b class=\"nlab\">증명.</b> $A$의 $n$개 고유값을 $\\lambda_1,\\lambda_2,\\dots,\\lambda_n$이라 하자. 그러면 $$\\det(A-\\lambda I)=\\begin{vmatrix}a_{11}-\\lambda&a_{12}&\\cdots&a_{1n}\\\\a_{21}&a_{22}-\\lambda&\\cdots&a_{2n}\\\\\\vdots&\\vdots&\\ddots&\\vdots\\\\a_{n1}&a_{n2}&\\cdots&a_{nn}-\\lambda\\end{vmatrix}=(\\lambda_1-\\lambda)(\\lambda_2-\\lambda)\\cdots(\\lambda_n-\\lambda)$$ 로 쓸 수 있다. $\\lambda=0$을 넣으면 $\\det A=\\lambda_1\\lambda_2\\cdots\\lambda_n$이다. 양변에서 $\\lambda^{n-1}$의 계수를 비교하자. 큰 공식(Big formula, 순열 전개)에 의해 $\\det(A-\\lambda I)$에서 $\\lambda^{n-1}$의 계수는 $(a_{11}-\\lambda)(a_{22}-\\lambda)\\cdots(a_{nn}-\\lambda)$에서의 계수와 같다. $$(-1)^{n-1}(a_{11}+a_{22}+\\cdots+a_{nn})=(-1)^{n-1}(\\lambda_1+\\lambda_2+\\cdots+\\lambda_n).$$<span class=\"nqed\">■</span></p>"
},
{
"note": "6.1",
"page": 5,
"kind": "Theorem",
"num": "6.2",
"title": "정리 6.2",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\vb w$와 $\\vb x$가 같은 고유값 $\\lambda$에 대응하는 행렬 $A$의 고유벡터이면, $\\vb w+\\vb x$($\\vb x\\ne-\\vb w$일 때)와 $c\\ne0$인 임의의 $c$에 대한 $c\\vb x$도 그렇다.</p></div><p><b class=\"nlab\">증명.</b> $A\\vb x=\\lambda\\vb x$, $A\\vb w=\\lambda\\vb w$라 하자. 그러면 $A(\\vb x+\\vb w)=A\\vb x+A\\vb w=\\lambda\\vb x+\\lambda\\vb w=\\lambda(\\vb x+\\vb w)$이다. 또 $A(c\\vb x)=c(A\\vb x)=c\\lambda\\vb x=\\lambda(c\\vb x)$이다.  <span class=\"nqed\">■</span> <ul><li>따라서 $\\{\\mathbf{0}\\}\\cup$(고유값 $\\lambda$에 대응하는 $A$의 고유벡터 전체의 집합)은 부분공간이다.</li><li>이 집합을 $\\lambda$에 대응하는 $A$의 <b>고유공간(eigenspace)</b>이라 부른다.</li></ul></p>"
},
{
"note": "6.1",
"page": 6,
"kind": "Section",
"num": "",
"title": "닮은 행렬의 고유값과 고유벡터 (Eigenvalues and Eigenvectors of Similar Matrices)",
"html": "<ul><li>$\\tilde A$가 $A$와 닮았으면(similar), $\\tilde A$는 $A$와 같은 특성다항식, 같은 고유값을 가진다. $$\\det(\\tilde A-\\lambda I)=\\det(P^{-1}(A-\\lambda I)P)=\\det P^{-1}\\det(A-\\lambda I)\\det P=\\det(A-\\lambda I).$$</li><li>더 나아가 $\\vb x$가 $A$의 고유벡터이면 $\\vb y=P^{-1}\\vb x$는 같은 고유값에 대응하는 $\\tilde A$의 고유벡터이다. $$\\tilde A\\vb y=P^{-1}AP(P^{-1}\\vb x)=P^{-1}A\\vb x=\\lambda(P^{-1}\\vb x)=\\lambda\\vb y.$$</li><li>$P=\\bmat{1&3\\\\1&4}$을 이용해 $A=\\bmat{6&-3\\\\4&-1}$의 고유값과 고유벡터를 구하라.</li><li>$\\tilde A=\\bmat{4&-3\\\\-1&1}\\bmat{6&-3\\\\4&-1}\\bmat{1&3\\\\1&4}=\\bmat{4&-3\\\\-1&1}\\bmat{3&6\\\\3&8}=\\bmat{3&0\\\\0&2}$임에 주목하자. 따라서 $\\lambda_1=3$과 $\\lambda_2=2$가 $\\tilde A$의 고유값이고, 대응하는 고유벡터는 $\\vb x_1=[1\\ 0]^T$와 $\\vb x_2=[0\\ 1]^T$이다. $A=P\\tilde AP^{-1}$이 $\\tilde A$와 닮았으므로 $A$의 고유값은 $\\lambda_1=3$과 $\\lambda_2=2$이고, 대응하는 고유벡터는 $\\vb x_1=P[1\\ 0]^T=[1\\ 1]^T$와 $\\vb x_2=P[0\\ 1]^T=[3\\ 4]^T$이다.</li><li>$\\tilde A=P^{-1}AP$이면 $\\tilde A^n=P^{-1}A^nP$이다.</li></ul>"
},
{
"note": "6.1",
"page": 6,
"kind": "Section",
"num": "",
"title": "중복 고유값 (Multiple Eigenvalues)",
"html": "<ul><li>특성다항식 $\\det(A-\\lambda I)$는 중근을 가질 수 있다. $$D(\\lambda)=(\\lambda_1-\\lambda)\\times(\\lambda_2-\\lambda)\\times\\cdots\\times(\\lambda_r-\\lambda)^m\\times\\cdots\\times(\\lambda_t-\\lambda)=0.$$</li><li>이때 $\\lambda_r$은 중근이다.</li><li>특성다항식의 근으로서 고유값 $\\lambda$의 차수 $m$을 $\\lambda$의 <b>대수적 중복도(algebraic multiplicity)</b>라 한다.</li><li>$\\lambda$에 대응하는 선형독립인 고유벡터의 개수 $m$을 $\\lambda$의 <b>기하적 중복도(geometric multiplicity)</b>라 한다.</li><li>일반적으로 <b>`기하적 중복도 $\\le$ 대수적 중복도'</b>이다. 뒤에서 증명한다.</li></ul>"
},
{
"note": "6.1",
"page": 7,
"kind": "Example",
"num": "6.6",
"title": "예제 6.6",
"html": "<p>$A=\\bmat{3&-2\\\\2&-1}$의 고유값의 대수적 중복도와 기하적 중복도를 계산하라. <b class=\"nlab\">풀이.</b> $\\det(A-\\lambda I)=\\lambda^2-2\\lambda+1=(\\lambda-1)^2=0$, $\\lambda=1$. $\\lambda=1$의 대수적 중복도는 2이다. 그러나 선형독립인 고유벡터는 $\\vb x=\\bmat{1\\\\1}$ 하나뿐이다. $\\lambda=1$의 기하적 중복도는 1이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "6.1",
"page": 7,
"kind": "Example",
"num": "6.7",
"title": "예제 6.7",
"html": "<p>$A=\\bmat{-2&2&-3\\\\2&1&-6\\\\-1&-2&0}$의 고유값과 고유벡터를 구하라. <b class=\"nlab\">풀이.</b> $$\\begin{aligned}\n\\det(A-\\lambda I)&=\\begin{vmatrix}-2-\\lambda&2&-3\\\\2&1-\\lambda&-6\\\\-1&-2&-\\lambda\\end{vmatrix}\\\\\n&=-(2+\\lambda)\\begin{vmatrix}1-\\lambda&-6\\\\-2&-\\lambda\\end{vmatrix}-2\\begin{vmatrix}2&-6\\\\-1&-\\lambda\\end{vmatrix}-3\\begin{vmatrix}2&1-\\lambda\\\\-1&-2\\end{vmatrix}\\\\\n&=-(2+\\lambda)(\\lambda^2-\\lambda-12)-2(-2\\lambda-6)-3(-4+1-\\lambda)\\\\\n&=-\\lambda^3-\\lambda^2+21\\lambda+45\\\\\n&=(\\lambda+3)(-\\lambda^2+2\\lambda+15)=(\\lambda+3)^2(-\\lambda+5)\n\\end{aligned}$$ 따라서 $\\lambda_1=5$, $\\lambda_2=\\lambda_3=-3$이다. $\\lambda_1=5$일 때 $(A-\\lambda I)\\vb x=\\mathbf{0}$에서 $$\\begin{aligned}\n-7x_1+2x_2-3x_3&=0\\\\\n2x_1-4x_2-6x_3&=0\\\\\n-x_1-2x_2-5x_3&=0\n\\end{aligned}$$ 을 얻는다. (2행 $+$ 3행$\\times2$)로 $-8x_2-16x_3=0$, 즉 $x_2=-2x_3$을 얻는다. $x_2$를 1행에 대입하면 $x_1=-x_3$을 얻는다. 따라서 고유벡터는 $\\vb x_1=[1\\ 2\\ -1]^T$이다. $\\lambda_2=\\lambda_3=-3$일 때 $(A-\\lambda I)\\vb x=\\mathbf{0}$에서 $$\\begin{aligned}\nx_1+2x_2-3x_3&=0\\\\\n2x_1+4x_2-6x_3&=0\\\\\n-x_1-2x_2+3x_3&=0\n\\end{aligned}$$ 을 얻는다. 2행과 3행은 1행의 상수배이므로 $x_1=-2x_2+3x_3$을 얻는다. $x_2=1,x_3=0$과 $x_2=0,x_3=1$을 대입하면 선형독립인 두 고유벡터 $\\vb x_2=[-2\\ 1\\ 0]^T$와 $\\vb x_3=[3\\ 0\\ 1]^T$를 얻는다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "6.1",
"page": 8,
"kind": "Theorem",
"num": "6.3",
"title": "정리 6.3",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$e$가 $A$의 고유값이면, $e$의 대수적 중복도는 적어도 기하적 중복도만큼 크다.</p></div><p><b class=\"nlab\">증명.</b> $\\vb x_1,\\vb x_2,\\dots,\\vb x_r$을 $e$에 대응하는 선형독립인 고유벡터 전부라 하자. 즉 $e$의 기하적 중복도는 $r$이다. $\\vb x_{r+1},\\dots,\\vb x_n$을 더해 이 집합을 $\\R^n$의 기저로 완성하고, 이 $\\vb x$들을 열로 갖는 행렬을 $S$라 하자. 늘 하던 대로 $AS$를 생각하자. $S$의 앞쪽 열들은 고유벡터이므로 $$AS=\\bmat{|&|&&|&|&&|\\\\e\\vb x_1&e\\vb x_2&\\cdots&e\\vb x_r&A\\vb x_{r+1}&\\cdots&A\\vb x_n\\\\|&|&&|&|&&|}$$ 이다. 이제 $S^{-1}AS$를 곱해 보자. ($S$의 열들이 $\\R^n$의 기저이므로 $S$는 가역이다.) 그러면 $S^{-1}AS$의 앞 $r$개 열은 대각에 $e$가 놓인 대각 형태이다. 즉 어떤 $B$와 $D$에 대해 $S^{-1}AS=\\bmat{eI_r&B\\\\0&D}$이다. 이제 $S^{-1}AS$는 $A$와 같은 특성다항식을 가진다. $$\\det(S^{-1}AS-\\lambda I)=\\det(S^{-1}AS-S^{-1}(\\lambda I)S)$$ (뒤의 곱은 다시 $\\lambda I$와 같으므로) $$=\\det\\big(S^{-1}(A-\\lambda I)S\\big)=\\det(S^{-1})\\det(A-\\lambda I)\\det(S)=\\det(A-\\lambda I)$$ 이다. $S$와 $S^{-1}$의 행렬식이 서로 약분되기 때문이다. 따라서 $A$와 $S^{-1}AS$의 특성다항식은 같다. 그런데 $S^{-1}AS$의 앞 $r$개 열에는 대각에 $e$들이 놓여 있으므로, $S^{-1}AS$의 특성다항식은 적어도 $(e-\\lambda)^r$을 인수로 가진다. 따라서 대수적 중복도는 적어도 기하적 중복도만큼 크다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "6.1",
"page": 9,
"kind": "Section",
"num": "",
"title": "두 행렬의 곱의 고유값",
"html": "<p>두 행렬의 곱에 대해 $AB$의 고유값을 물을 수 있지만, 좋은 답은 얻지 못한다. 같은 논리를 써서, 일반적으로는 참이 아닌 것을 증명하고 싶은 유혹이 매우 크다. $\\lambda$가 $A$의 고유값이고 $\\mu$가 $B$의 고유값일 때, $AB$가 고유값 $\\mu\\lambda$를 가진다는 <b>틀린 증명</b>은 다음과 같다. $$\\text{틀린 증명}\\qquad AB\\vb x=A\\mu\\vb x=\\mu A\\vb x=\\mu\\lambda\\vb x.$$ 잘못은 $A$와 $B$가 같은 고유벡터 $\\vb x$를 공유한다고 가정한 데 있다. 일반적으로 그렇지 않다. 고유값이 모두 0인 두 행렬인데 $AB$는 $\\lambda=1$을 가질 수도 있다. $$AB=\\bmat{0&1\\\\0&0}\\bmat{0&0\\\\1&0}=\\bmat{1&0\\\\0&0}$$ 이 $A$와 $B$의 고유벡터는 완전히 다르며, 이것이 전형적인 경우이다. 같은 이유로 $A+B$의 고유값도 일반적으로 $\\lambda+\\mu$와 아무 관계가 없다. 그래도 이 틀린 증명은 무엇이 참인지 알려 준다. $A$와 $B$의 고유벡터가 같다면 고유값이 곱해지고, $AB$는 고유값 $\\mu\\lambda$를 가진다.</p>"
},
{
"note": "6.1",
"page": 9,
"kind": "Theorem",
"num": "6.4",
"title": "정리 6.4",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$n\\times n$ 행렬 $A$와 $B$에 대해 $AB$와 $BA$는 같은 고유값을 가진다.</p></div><p><b class=\"nlab\">증명.</b> 이 증명은 $2\\times2$ 블록행렬을 이용한다. 네 성분이 $n\\times n$ 행렬이고 $0$이 영행렬인 $(2n)\\times(2n)$ 행렬 $\\bmat{X&Z\\\\0&Y}$를 생각하자. 이 행렬의 고유값은 $X$의 $n$개 고유값과 $Y$의 고유값을 합친 것이다. (이 행렬의 행렬식은 $\\det(X)\\det(Y)$이다.) 임의의 $n\\times n$ 행렬 $A$에 대해 $(2n)\\times(2n)$ 행렬 $\\bmat{I&A\\\\0&I}$는 가역이고, 역행렬은 $\\bmat{I&-A\\\\0&I}$이다. 이를 이용하면 $$\\bmat{I&A\\\\0&I}^{-1}\\bmat{AB&0\\\\B&0}\\bmat{I&A\\\\0&I}=\\bmat{0&0\\\\B&BA}$$ 임을 확인할 수 있다. 따라서 행렬 $\\bmat{AB&0\\\\B&0}$과 $\\bmat{0&0\\\\B&BA}$는 닮았고, 그러므로 같은 고유값을 가진다. 따라서 $AB$와 $BA$는 같은 고유값을 가진다.  <span class=\"nqed\">■</span></p><p>더 알아보기: <a href=\"https://en.wikipedia.org/wiki/Eigenvalues_and_eigenvectors\" target=\"_blank\" rel=\"noopener\">Eigenvectors and eigenvalues</a>.</p>"
},
{
"note": "6.1",
"page": 10,
"kind": "Section",
"num": "",
"title": "연습문제 (Exercises)",
"html": ""
},
{
"note": "6.1",
"page": 10,
"kind": "Problem",
"num": "1",
"title": "문제 1",
"html": "<p>다음 행렬의 고유값과 고유벡터를 구하라. <ol class=\"paren\"><li>$\\bmat{3&0\\\\8&-1}$ <span class=\"nans\">답: $3,\\ -1,\\ (1,2),\\ (0,1)$</span></li><li>$\\bmat{0&0\\\\0&0}$ <span class=\"nans\">답: $0,\\ (1,0),\\ (0,1)$</span></li></ol></p>"
},
{
"note": "6.1",
"page": 10,
"kind": "Problem",
"num": "2",
"title": "문제 2",
"html": "<p>다음 $A$에 대해 $A^9$의 고유값을 구하라. $$A=\\bmat{1&3&7&11\\\\0&\\frac12&3&8\\\\0&0&0&1\\\\0&0&0&2}$$ <span class=\"nans\">답: $1,\\ 1/512,\\ 0,\\ 512$</span></p>"
},
{
"note": "6.1",
"page": 10,
"kind": "Problem",
"num": "3",
"title": "문제 3",
"html": "<p>다음을 증명하라: $a,b,c,d$가 $a+b=c+d$인 정수이면 $$\\bmat{a&b\\\\c&d}$$ 는 정수인 고유값을 가진다. 즉 $\\lambda_1=a+b$, $\\lambda_2=a-c$이다.</p>"
},
{
"note": "6.1",
"page": 10,
"kind": "Problem",
"num": "4",
"title": "문제 4",
"html": "<p>$A$가 정사각행렬이면 $A$와 $A^T$가 같은 고유값을 가짐을 증명하라. 힌트: 특성방정식(characteristic equation) $\\det(A-\\lambda I)=0$과 $\\det A=\\det A^T$를 살펴보라. $A$와 $A^T$의 고유공간은 같지 않을 수 있음을 보여라. 힌트: $$\\bmat{2&1\\\\-1&0}$$</p>"
},
{
"note": "6.1",
"page": 10,
"kind": "Problem",
"num": "5",
"title": "문제 5",
"html": "<p>$\\lambda_i$가 $A$의 고유값이고 $\\mu_i$가 행렬 $B$의 고유값이면, 행렬 $AB$의 고유값의 곱은 무엇인가? 답: $AB$의 고유값을 $\\alpha_i$라 하면 $$\\prod_i\\alpha_i=\\det(AB)=\\det(A)\\det(B)=\\prod_i\\lambda_i\\prod_i\\mu_i.$$</p>"
},
{
"note": "6.1",
"page": 10,
"kind": "Problem",
"num": "6",
"title": "문제 6",
"html": "<p>닮은 행렬은 대각합이 같음을 보여라.</p>"
}
],
"6.2-3": [
{
"note": "6.2-3",
"page": 1,
"kind": "Section",
"num": "",
"title": "행렬의 대각화 (Diagonalization of a Matrix)",
"html": ""
},
{
"note": "6.2-3",
"page": 1,
"kind": "Example",
"num": "6.1",
"title": "예제 6.1",
"html": "<p>$A=\\bmat{7&2\\\\-4&1}$이라 하자. $A=PDP^{-1}$이고 $$P=\\bmat{1&1\\\\-1&-2},\\qquad D=\\bmat{5&0\\\\0&3}$$ 일 때 $A^k$의 공식을 구하라. <b class=\"nlab\">풀이.</b> $2\\times2$ 행렬의 역행렬 공식으로 $$P^{-1}=\\bmat{2&1\\\\-1&-1}$$ 을 얻는다. 그러면 행렬 곱의 결합법칙에 의해 $$\\begin{aligned}\nA^2&=(PDP^{-1})(PDP^{-1})=PD\\underbrace{(P^{-1}P)}_{I}DP^{-1}=PDDP^{-1}\\\\\n&=PD^2P^{-1}=\\bmat{1&1\\\\-1&-2}\\bmat{5^2&0\\\\0&3^2}\\bmat{2&1\\\\-1&-1}\n\\end{aligned}$$ 이다. 다시 $$A^3=(PDP^{-1})A^2=(PD\\underbrace{P^{-1})P}_{I}D^2P^{-1}=PDD^2P^{-1}=PD^3P^{-1}$$ 이다. 일반적으로 $k\\ge1$에 대해 $$A^k=PD^kP^{-1}=\\bmat{1&1\\\\-1&-2}\\bmat{5^k&0\\\\0&3^k}\\bmat{2&1\\\\-1&-1}\n=\\bmat{2\\cdot5^k-3^k&5^k-3^k\\\\2\\cdot3^k-2\\cdot5^k&2\\cdot3^k-5^k}.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "6.2-3",
"page": 1,
"kind": "Definition",
"num": "6.1",
"title": "정의 6.1: 대각화 (Diagonalization)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>$n\\times n$ 행렬 $A$가 대각행렬 $D$와 닮았을 때, 즉 $$X^{-1}AX=D$$ 를 만족하는 가역인 $n\\times n$ 행렬 $X$가 있을 때 $A$는 <b>대각화 가능하다(diagonalizable)</b>고 한다. 이때 행렬 $X$가 $A$를 <b>대각화한다(diagonalize)</b>고 한다(행렬의 대각화, Diagonalization of a matrix).</p></div>"
},
{
"note": "6.2-3",
"page": 2,
"kind": "Theorem",
"num": "6.1",
"title": "정리 6.1: 행렬의 대각화 (Diagonalization of a matrix)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$n\\times n$ 행렬 $A$가 <b>대각화 가능할</b> 필요충분조건은 $A$가 $n$개의 <b>선형독립인 고유벡터</b>를 가지는 것이다.</p></div><p><b class=\"nlab\">증명.</b> $A$의 고유벡터들을 열로 갖는 행렬을 $X$, 대각성분이 그에 대응하는 $A$의 고유값인 대각행렬을 $\\Lambda$라 하자. 그러면 $$AX=X\\Lambda$$ 로 쓸 수 있다. 따라서 $A$가 대각화 가능할 필요충분조건은 $X$가 역행렬을 갖는 것이고, 이는 $A$가 $n$개의 선형독립인 고유벡터를 갖는 것과 동치이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "6.2-3",
"page": 2,
"kind": "Theorem",
"num": "6.2",
"title": "정리 6.2",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\vb v_1,\\dots,\\vb v_r$이 $n\\times n$ 행렬 $A$의 서로 다른 고유값 $\\lambda_1,\\dots,\\lambda_r$에 대응하는 고유벡터이면, 집합 $\\{\\vb v_1,\\dots,\\vb v_r\\}$은 선형독립이다.</p></div><p><b class=\"nlab\">증명.</b> $\\{\\vb v_1,\\dots,\\vb v_r\\}$이 선형종속이라 하자. $\\vb v_1$은 영벡터가 아니므로, 집합 안의 어떤 벡터는 그 앞 벡터들의 선형결합이다. $\\vb v_{p+1}$이 그 앞의 (선형독립인) 벡터들의 선형결합이 되는 가장 작은 첨자를 $p$라 하자. 그러면 $$\\tag{6.1}\nc_1\\vb v_1+\\cdots+c_p\\vb v_p=\\vb v_{p+1}$$ 을 만족하는 스칼라 $c_1,\\dots,c_p$가 있다. (6.1)의 양변에 $A$를 곱하고 각 $k$에 대해 $A\\vb v_k=\\lambda_k\\vb v_k$임을 이용하면 $$\\tag{6.2}\n\\begin{aligned}\nc_1A\\vb v_1+\\cdots+c_pA\\vb v_p&=A\\vb v_{p+1}\\\\\nc_1\\lambda_1\\vb v_1+\\cdots+c_p\\lambda_p\\vb v_p&=\\lambda_{p+1}\\vb v_{p+1}\n\\end{aligned}$$ 을 얻는다. (6.1)의 양변에 $\\lambda_{p+1}$을 곱해 (6.2)에서 빼면 $$\\tag{6.3}\nc_1(\\lambda_1-\\lambda_{p+1})\\vb v_1+\\cdots+c_p(\\lambda_p-\\lambda_{p+1})\\vb v_p=\\mathbf{0}$$ 이다. $\\{\\vb v_1,\\dots,\\vb v_p\\}$가 선형독립이므로 (6.3)의 계수는 모두 0이다. 그런데 고유값들이 서로 다르므로 인수 $\\lambda_i-\\lambda_{p+1}$ 중 0인 것은 없다. 따라서 $i=1,\\dots,p$에 대해 $c_i=0$이다. 그러면 (6.1)은 $\\vb v_{p+1}=\\mathbf{0}$이라는 뜻이 되는데, 이는 불가능하다. 따라서 $\\{\\vb v_1,\\dots,\\vb v_r\\}$은 선형종속일 수 없고, 선형독립이어야 한다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "6.2-3",
"page": 2,
"kind": "Theorem",
"num": "6.3",
"title": "정리 6.3",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>서로 다른 고유값을 $n$개 가지는 행렬은 대각화할 수 있다.</p></div>"
},
{
"note": "6.2-3",
"page": 3,
"kind": "Section",
"num": "",
"title": "$n\\times n$ 행렬 $A$를 대각화하는 방법",
"html": "<ol><li>$A$의 고유값과 고유벡터를 구한다. $A$의 고유값과 고유벡터를 $\\lambda_1,\\dots,\\lambda_n$과 $\\vb x_1,\\dots,\\vb x_n$이라 하자.</li><li>$X=[\\vb x_1\\ \\cdots\\ \\vb x_n]$, $\\Lambda=\\bmat{\\lambda_1&0&\\cdots&0\\\\0&\\lambda_2&\\cdots&0\\\\\\vdots&\\vdots&\\ddots&\\vdots\\\\0&0&\\cdots&\\lambda_n}$이라 둔다.</li><li>$X^{-1}AX=\\Lambda$인지 확인한다.</li></ol>"
},
{
"note": "6.2-3",
"page": 3,
"kind": "Example",
"num": "6.2",
"title": "예제 6.2",
"html": "<p>$A=\\bmat{2&6\\\\0&-1}$을 대각화하는 행렬을 구하라. $A^{10}$은 무엇인가? <b class=\"nlab\">풀이.</b> 먼저 고유값과 고유벡터를 구한다. $$\\det(A-\\lambda I)=\\begin{vmatrix}2-\\lambda&6\\\\0&-1-\\lambda\\end{vmatrix}=(2-\\lambda)(-1-\\lambda)=0$$ $\\therefore\\ \\lambda_1=2,\\ \\lambda_2=-1$.</p><p>1) $\\lambda_1=2$. $$\\bmat{0&6\\\\0&-3}\\bmat{x_1\\\\x_2}=\\bmat{0\\\\0}\\ \\Rightarrow\\ x_2=0\\ \\Rightarrow\\ \\vb x_1=\\bmat{1\\\\0}$$ 2) $\\lambda_2=-1$. $$\\bmat{3&6\\\\0&0}\\bmat{x_1\\\\x_2}=\\bmat{0\\\\0}\\ \\Rightarrow\\ 3x_1+6x_2=0\\ \\Rightarrow\\ \\vb x_2=\\bmat{-2\\\\1}$$ 이제 두 고유벡터를 행렬 $X$의 열벡터로 놓는다. $\\Lambda=\\bmat{2&0\\\\0&-1}$, $X=\\bmat{1&-2\\\\0&1}$, $X^{-1}=\\bmat{1&2\\\\0&1}$이다. $$\\therefore\\ \\Lambda=X^{-1}AX=\\bmat{1&2\\\\0&1}\\bmat{2&6\\\\0&-1}\\bmat{1&-2\\\\0&1}=\\bmat{2&4\\\\0&-1}\\bmat{1&-2\\\\0&1}=\\bmat{2&0\\\\0&-1}.$$ $$A^{10}=(X\\Lambda X^{-1})^{10}=X\\Lambda^{10}X^{-1}=\\bmat{1&-2\\\\0&1}\\bmat{1024&0\\\\0&1}\\bmat{1&2\\\\0&1}.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "6.2-3",
"page": 4,
"kind": "Example",
"num": "6.3",
"title": "예제 6.3",
"html": "<p>$A=\\bmat{5&-8&1\\\\0&0&7\\\\0&0&-2}$가 대각화 가능한지 판단하라. <b class=\"nlab\">풀이.</b> 쉽다! 삼각행렬이므로 고유값은 분명히 5, 0, $-2$이다. $A$는 서로 다른 고유값 세 개를 가진 $3\\times3$ 행렬이므로 대각화 가능하다.</p>"
},
{
"note": "6.2-3",
"page": 4,
"kind": "Example",
"num": "6.4",
"title": "예제 6.4",
"html": "<p>$A=\\bmat{2&0&0\\\\1&3&0\\\\-3&5&3}$이 대각화 가능한지 판단하라. <b class=\"nlab\">풀이.</b> 먼저 고유값과 고유벡터를 구한다. $$\\det(A-\\lambda I)=\\begin{vmatrix}2-\\lambda&0&0\\\\1&3-\\lambda&0\\\\-3&5&3-\\lambda\\end{vmatrix}=(2-\\lambda)(3-\\lambda)^2=0$$ $\\therefore\\ \\lambda_1=2,\\ \\lambda_2=3$(중근).</p><p>1) $\\lambda_1=2$. $$\\bmat{0&0&0\\\\1&1&0\\\\-3&5&1}\\bmat{x_1\\\\x_2\\\\x_3}=\\mathbf{0}\\ \\Rightarrow\\ \\bmat{1&0&\\frac18\\\\0&1&-\\frac18\\\\0&0&0}\\bmat{x_1\\\\x_2\\\\x_3}=\\mathbf{0}\\ \\Rightarrow\\ \\vb x_1=\\bmat{-1\\\\1\\\\8}$$ 2) $\\lambda_2=3$. $$\\bmat{-1&0&0\\\\1&0&0\\\\-3&5&0}\\bmat{x_1\\\\x_2\\\\x_3}=\\mathbf{0}\\ \\Rightarrow\\ \\bmat{1&0&0\\\\0&5&0\\\\0&0&0}\\bmat{x_1\\\\x_2\\\\x_3}=\\mathbf{0}\\ \\Rightarrow\\ \\vb x_2=\\bmat{0\\\\0\\\\1}$$ 선형독립인 고유벡터가 두 개뿐이므로 $A$를 대각화하는 것은 불가능하다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "6.2-3",
"page": 5,
"kind": "Theorem",
"num": "6.4",
"title": "정리 6.4",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>대각화 가능한 행렬들이 같은 고유벡터 행렬 $S$를 공유할 필요충분조건은 $AB=BA$이다.</p></div><p><b class=\"nlab\">증명.</b> 같은 $S$가 $A=S\\Lambda_1S^{-1}$와 $B=S\\Lambda_2S^{-1}$를 모두 대각화하면, 어느 순서로든 곱할 수 있다. $$AB=S\\Lambda_1S^{-1}S\\Lambda_2S^{-1}=S\\Lambda_1\\Lambda_2S^{-1}\\qquad\\text{그리고}\\qquad BA=S\\Lambda_2S^{-1}S\\Lambda_1S^{-1}=S\\Lambda_2\\Lambda_1S^{-1}.$$ $\\Lambda_1\\Lambda_2=\\Lambda_2\\Lambda_1$(대각행렬은 항상 교환된다)이므로 $AB=BA$이다. 반대 방향으로, $AB=BA$라 하자. $A\\vb x=\\lambda\\vb x$에서 시작하면 $$AB\\vb x=BA\\vb x=B\\lambda\\vb x=\\lambda B\\vb x$$ 이다. 따라서 $\\vb x$와 $B\\vb x$는 같은 $\\lambda$를 공유하는 $A$의 고유벡터이다(또는 $B\\vb x=\\mathbf{0}$). 편의상 $A$의 고유값들이 서로 다르다고(고유공간이 모두 1차원이라고) 가정하면, $B\\vb x$는 $\\vb x$의 상수배여야 한다. 다시 말해 $\\vb x$는 $A$뿐 아니라 $B$의 고유벡터이기도 하다. 고유값이 중복되는 경우의 증명은 조금 더 길다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "6.2-3",
"page": 5,
"kind": "Theorem",
"num": "6.5",
"title": "정리 6.5",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>순열행렬(permutation matrix)의 실수 고유값은 1 또는 $-1$뿐이다.</p></div><p><b class=\"nlab\">증명.</b> 벡터의 각 성분의 절댓값의 합을 생각하자. 순열행렬은 벡터 성분의 순서만 바꾸고 덧셈은 교환법칙이 성립하므로, 이 합은 순열행렬을 곱해도 변하지 않는다. $P$를 순열행렬, $\\lambda$를 고유값, $\\vb v$를 $\\lambda$의 고유벡터라 하자. 고유값의 정의에 의해 $P\\vb v=\\lambda\\vb v$이다. $\\vb v$의 각 성분의 절댓값의 합을 계산하면 $$\\sum_{i=1}^n|\\lambda v_i|=\\sum_{i=1}^n|v_i|,\\qquad\n|\\lambda|\\sum_{i=1}^n|v_i|=\\sum_{i=1}^n|v_i|,\\qquad\n|\\lambda|=1,\\qquad \\lambda=-1,1.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "6.2-3",
"page": 5,
"kind": "Section",
"num": "",
"title": "고유값과 고유벡터의 응용 (Applications of Eigenvalues and Eigenvectors)",
"html": ""
},
{
"note": "6.2-3",
"page": 6,
"kind": "Section",
"num": "",
"title": "응용 1: 개체군의 안정 연령 분포 (Application 1: Stable Age Distribution in a Population)",
"html": "<ul><li>최대 $n$년까지 살 수 있는 동물의 개체군을 생각하자.</li><li>$x_i^{(k)}$: 시점 $k$에 살아 있는 나이 $i$의 암컷 수, $0\\le i\\le n$.</li><li>$f_i$: 나이 $i$의 암컷 중 1년 뒤에도 살아 있을 비율.</li><li>$b_i$: 나이 $i$의 암컷 한 마리가 낳는 암컷의 평균 수.</li><li>$\\vb x^{(k)}=[x_0^{(k)}\\ x_1^{(k)}\\ \\cdots\\ x_n^{(k)}]^T$, $(k\\ge0)$.</li><li>$\\vb x^{(k+1)}=A\\vb x^{(k)}$, 여기서 $$A=\\bmat{b_0&b_1&b_2&\\cdots&b_{n-1}&b_n\\\\f_0&0&0&\\cdots&0&0\\\\0&f_1&0&\\cdots&0&0\\\\0&0&f_2&\\cdots&0&0\\\\&&&\\ddots&&\\\\0&0&0&\\cdots&f_{n-1}&0}.$$</li><li>예를 들어 최대 2년까지 살 수 있는 딱정벌레를 생각하자.</li><li>그 개체군의 변화는 행렬 $A=\\bmat{0&0&6\\\\\\frac12&0&0\\\\0&\\frac13&0}$로 나타난다.</li><li>딱정벌레의 안정 연령 분포는 무엇인가?</li><li>안정 연령 분포 $\\vb x^{(k)}$는 고유값 $\\lambda=1$에 대응한다.</li><li>그러면 안정 연령 분포는 $[6\\ 3\\ 1]^T$이다.</li></ul> 다른 응용: 피보나치 수열 <a href=\"https://medium.com/@andrew.chamberlain/the-linear-algebra-view-of-the-fibonacci-sequence-4e81f78935a3\" target=\"_blank\" rel=\"noopener\">https://medium.com/@andrew.chamberlain/the-linear-algebra-view-of-the-fibonacci-sequence</a>"
},
{
"note": "6.2-3",
"page": 7,
"kind": "Section",
"num": "",
"title": "응용 2: 마르코프 과정 (Application 2: Markov Process)",
"html": "<ul><li>어떤 시기에 계가 특정 상태에 있을 확률은 바로 앞 시기의 상태에만 의존한다.</li><li>상태 D를 맑은(건조한) 날, 상태 R을 비 오는 날이라 하자.</li><li>이 마르코프 과정의 전이행렬(transition matrix)은 $T=\\bmat{\\frac23&\\frac12\\\\\\frac13&\\frac12}$(행과 열의 순서: D, R)이고 초기 상태벡터는 $\\vb x^{(0)}=\\bmat{1\\\\0}$이다.</li><li>$\\vb x^{(\\infty)}$는 무엇인가?</li><li>$\\vb x^{(1)}=T\\vb x^{(0)}=\\bmat{\\frac23\\\\\\frac13}$, $\\vb x^{(2)}=T\\vb x^{(1)}=\\bmat{\\frac{11}{18}\\\\\\frac{7}{18}}$.</li><li>$T\\vb x=\\lambda\\vb x$를 구한다.</li><li>$\\det(T-\\lambda I)=\\begin{vmatrix}\\frac23-\\lambda&\\frac12\\\\\\frac13&\\frac12-\\lambda\\end{vmatrix}=(\\frac23-\\lambda)(\\frac12-\\lambda)-\\frac16=\\lambda^2-\\frac76\\lambda+\\frac16=0$. 따라서 $\\lambda=1,\\frac16$.</li><li>$\\lambda=1$일 때, $\\bmat{-\\frac13&\\frac12\\\\\\frac13&-\\frac12}\\bmat{x_1\\\\x_2}=\\mathbf{0}\\ \\Rightarrow\\ x_1=3,\\ x_2=2$.</li><li>$\\lambda=\\frac16$일 때, $\\bmat{\\frac12&\\frac12\\\\\\frac13&\\frac13}\\bmat{x_1\\\\x_2}=\\mathbf{0}\\ \\Rightarrow\\ x_1=1,\\ x_2=-1$.</li><li>$\\lambda_1=1,\\ \\vb x_1=\\bmat{3\\\\2}$, 그리고 $\\lambda_2=\\frac16,\\ \\vb x_2=\\bmat{1\\\\-1}$.</li><li>$P=[\\vb x_1\\ \\vb x_2]=\\bmat{3&1\\\\2&-1}$, $D=\\bmat{1&0\\\\0&\\frac16}$이라 하자. 그러면 $TP=PD$이고 $T=PDP^{-1}$, 여기서 $P^{-1}=-\\frac15\\bmat{-1&-1\\\\-2&3}=\\frac15\\bmat{1&1\\\\2&-3}$이다.</li><li>$\\vb x^{(\\infty)}=T^\\infty\\vb x^{(0)}=PD^\\infty P^{-1}\\vb x^{(0)}=\\frac15\\bmat{3&1\\\\2&-1}\\bmat{1&0\\\\0&0}\\bmat{1&1\\\\2&-3}\\bmat{1\\\\0}=\\bmat{0.6\\\\0.4}$.</li></ul> 다른 응용: 구글의 PageRank <a href=\"https://www.intmath.com/matrices-determinants/8-applications-eigenvalues-eigenvectors.php\" target=\"_blank\" rel=\"noopener\">https://www.intmath.com/matrices-determinants/8-applications-eigenvalues-eigenvectors.php</a>"
},
{
"note": "6.2-3",
"page": 8,
"kind": "Section",
"num": "",
"title": "응용 3: 상미분방정식 — 두 탱크의 혼합 문제 (Application 3: Ordinary differential equations, Mixing Problem)",
"html": "<ul><li>두 탱크가 관련된 혼합 문제(Mixing Problem Involving Two Tanks).</li><li>아래 그림의 탱크 $T_1$과 $T_2$에는 처음에 각각 물 100 gal이 들어 있다.</li></ul> <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> <ul><li>$T_1$의 물은 깨끗하고, $T_2$에는 소금 150 g이 녹아 있다.</li><li>액체를 2 gal/min의 속도로 순환시키고, 혼합물이 균일하도록 저어 준다.</li><li>$T_1$의 소금의 양 $v(t)$와 $T_2$의 소금의 양 $w(t)$는 시간 $t$에 따라 어떻게 변하는가?</li><li>$\\dfrac{dv}{dt}=-0.02v+0.02w$, $t=0$에서 $v=0$.</li><li>$\\dfrac{dw}{dt}=0.02v-0.02w$, $t=0$에서 $w=150$.</li><li>$\\dfrac{d\\vb u}{dt}=A\\vb u$, $t=0$에서 $\\vb u=\\vb u(0)$, 여기서 $$\\vb u(t)=\\bmat{v(t)\\\\w(t)},\\qquad \\vb u(0)=\\bmat{0\\\\150},\\qquad A=\\bmat{-0.02&0.02\\\\0.02&-0.02}.$$</li><li>$\\dfrac{du}{dt}=au$, $t=0$에서 $u=u(0)$ $\\Rightarrow$ $u(t)=ce^{at}=u(0)e^{at}$.</li><li>$v(t)=e^{\\lambda t}y$, $w(t)=e^{\\lambda t}z$, 즉 $\\vb u(t)=e^{\\lambda t}\\vb x$라 두자. 여기서 $\\vb x=\\bmat{y\\\\z}$이다. $$\\begin{aligned}\n\\lambda e^{\\lambda t}y&=-0.02e^{\\lambda t}y+0.02e^{\\lambda t}z\\\\\n\\lambda e^{\\lambda t}z&=\\phantom{-}0.02e^{\\lambda t}y-0.02e^{\\lambda t}z\n\\end{aligned}$$ $e^{\\lambda t}$를 없애면 $$\\lambda\\bmat{y\\\\z}=\\bmat{-0.02&0.02\\\\0.02&-0.02}\\bmat{y\\\\z}\\ \\Leftrightarrow\\ \\lambda\\vb x=A\\vb x.$$</li><li>$\\det(A-\\lambda I)=\\begin{vmatrix}-0.02-\\lambda&0.02\\\\0.02&-0.02-\\lambda\\end{vmatrix}=(-0.02-\\lambda)^2-0.02^2=\\lambda(\\lambda+0.04)=0$.</li><li>$\\lambda_1=0,\\ \\vb x_1=\\bmat{1\\\\1}$이고 $\\lambda_2=-0.04,\\ \\vb x_2=\\bmat{1\\\\-1}$이므로, $\\bmat{1\\\\1}$과 $e^{-0.04t}\\bmat{1\\\\-1}$은 $\\dfrac{d\\vb u}{dt}=A\\vb u$의 해이다.</li><li>완전해: $\\vb u(t)=c_1\\bmat{1\\\\1}+c_2e^{-0.04t}\\bmat{1\\\\-1}$.</li><li>$\\vb u(0)=\\bmat{0\\\\150}$이 $c_1$과 $c_2$를 정한다: $\\bmat{1&1\\\\1&-1}\\bmat{c_1\\\\c_2}=\\bmat{0\\\\150}$.</li><li>크래머 공식으로: $\\begin{vmatrix}1&1\\\\1&-1\\end{vmatrix}=-2$, $\\begin{vmatrix}0&1\\\\150&-1\\end{vmatrix}=-150$, $\\begin{vmatrix}1&0\\\\1&150\\end{vmatrix}=150$.</li><li>완전해: $\\vb u(t)=75\\bmat{1\\\\1}-75e^{-0.04t}\\bmat{1\\\\-1}=\\bmat{75-75e^{-0.04t}\\\\75+75e^{-0.04t}}$.</li></ul>"
}
],
"6.4": [
{
"note": "6.4",
"page": 1,
"kind": "Section",
"num": "",
"title": "복소수와 켤레복소수 (Complex Numbers and Their Conjugates)",
"html": "<p>이제 실수 벡터와 실수 행렬만으로는 다룰 수 없다. 실수 행렬이라도 $\\det(A-\\lambda I)$의 계수는 실수이지만, (회전처럼) 고유값은 복소수일 수 있다. 이제 $n$개의 복소수 성분을 가진 벡터들의 공간 $\\Cn^n$을 도입한다. 덧셈과 행렬 곱은 전과 같은 규칙을 따른다. 길이는 다르게 계산한다. 아마 독자는 이미 복소수를 만나 보았을 것이고, 복습은 쉽다. 중요한 개념은 <b>켤레복소수(complex conjugate)</b> $\\bar x$와 <b>절댓값(absolute value)</b> $|x|$이다. $i$가 무엇이든 $i^2=-1$을 만족한다는 것은 모두 안다. $i$는 <b>순허수(pure imaginary number)</b>이고, 그 상수배 $ib$($b$는 실수)도 그렇다. 합 $a+ib$는 <b>복소수(complex number)</b>이며, 아래의 <b>복소평면(complex plane)</b>에 자연스럽게 나타낼 수 있다. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> 실수 $a$와 허수 $ib$는 복소수의 특별한 경우이며, 축 위에 놓인다. 두 복소수는 더하기 쉽다. $$\\text{복소수의 덧셈}\\qquad (a+ib)+(c+id)=(a+c)+i(b+d).$$ $a+ib$와 $c+id$를 곱할 때는 $i^2=-1$이라는 규칙을 쓴다. $$\\text{곱셈}\\qquad\n\\begin{aligned}\n(a+ib)(c+id)&=ac+ibc+iad+i^2bd\\\\\n&=(ac-bd)+i(bc+ad)\n\\end{aligned}$$ $a+ib$의 <b>켤레복소수</b>는 $a-ib$이다. 허수부의 부호가 바뀐다. 실수축에 대한 거울상이며, 실수는 $b=0$이므로 자기 자신이 켤레이다. 켤레복소수는 막대나 별표로 나타낸다: $(a+ib)^*=\\overline{a+ib}=a-ib$. 켤레에는 세 가지 중요한 성질이 있다. <ol><li>곱의 켤레는 켤레들의 곱과 같다. $$\\overline{(a+ib)(c+id)}=(ac-bd)-i(bc+ad)=\\overline{(a+ib)}\\;\\overline{(c+id)}$$</li><li>합의 켤레는 켤레들의 합과 같다. $$\\overline{(a+c)+i(b+d)}=(a+c)-i(b+d)=\\overline{(a+ib)}+\\overline{(c+id)}$$</li><li>임의의 $a+ib$에 그 켤레 $a-ib$를 곱하면 실수 $a^2+b^2$이 된다. $$\\text{절댓값}\\qquad (a+ib)(a-ib)=a^2+b^2=r^2$$ 이 거리 $r$이 <b>절댓값</b> $|a+ib|=\\sqrt{a^2+b^2}$이다.</li></ol></p>"
},
{
"note": "6.4",
"page": 2,
"kind": "Example",
"num": "6.1",
"title": "예제 6.1",
"html": "<p>$x=3+4i$와 그 켤레 $\\bar x=3-4i$의 곱은 절댓값의 제곱이다. $$x\\bar x=(3+4i)(3-4i)=25=|x|^2\\qquad\\text{따라서}\\qquad r=|x|=5$$ $3+4i$로 나눌 때는 분자와 분모에 그 켤레 $3-4i$를 곱한다. $$\\frac{2+i}{3+4i}=\\frac{2+i}{3+4i}\\cdot\\frac{3-4i}{3-4i}=\\frac{10-5i}{25}$$</p>"
},
{
"note": "6.4",
"page": 2,
"kind": "Section",
"num": "",
"title": "복소수의 경우의 길이와 전치 (Lengths and Transposes in the Complex Case)",
"html": "<p>선형대수로 돌아가 실수에서 복소수로 옮겨 가자. 정의에 의해 복소 벡터공간 $\\Cn^n$은 $n$개의 복소수 성분을 가진 모든 벡터 $\\vb x$를 포함한다. $$\\text{복소 벡터}\\quad \\vb x=\\bmat{x_1\\\\x_2\\\\\\vdots\\\\x_n},\\qquad \\text{성분 } x_j=a_j+ib_j$$ 벡터 $\\vb x$와 $\\vb y$는 여전히 성분별로 더한다. 스칼라배 $c\\vb x$는 이제 복소수 $c$로 한다. 벡터 $\\vb v_1,\\dots,\\vb v_k$는 자명하지 않은 어떤 결합이 $c_1\\vb v_1+\\cdots+c_k\\vb v_k=\\mathbf{0}$을 줄 때 선형종속이다. 이제 $c_j$는 복소수일 수 있다. 단위 좌표벡터들은 여전히 $\\Cn^n$에 있고, 여전히 독립이며, 여전히 기저를 이룬다. 따라서 $\\Cn^n$은 $n$차원 복소 벡터공간이다. 길이의 새 정의에서는 각 $x_j^2$을 그 <b>크기(modulus)</b> $|x_j|^2$으로 바꾼다. $$\\text{길이의 제곱}\\qquad \\|\\vb x\\|^2=|x_1|^2+\\cdots+|x_n|^2$$</p>"
},
{
"note": "6.4",
"page": 2,
"kind": "Example",
"num": "6.2",
"title": "예제 6.2",
"html": "<p>$\\vb x=\\bmat{1\\\\i}$이면 $\\|\\vb x\\|^2=2$이고, $\\vb y=\\bmat{2+i\\\\2-4i}$이면 $\\|\\vb y\\|^2=25$이다.</p><p>실수 벡터에서는 길이와 내적 사이에 $\\|\\vb x\\|^2=\\vb x^T\\vb x$라는 밀접한 관계가 있었다. 이 관계를 유지하고 싶다. 내적은 새 길이 정의에 맞게 고쳐야 하며, 내적의 첫 번째 벡터에 켤레를 취한다. $\\vb x$를 $\\bar{\\vb x}$로 바꾸면 내적은 $$\\text{내적}\\qquad \\bar{\\vb x}^T\\vb y=\\bar x_1y_1+\\cdots+\\bar x_ny_n$$ 이 된다. $\\vb x=(1+i,3i)$와 자기 자신의 내적을 취하면 다시 $\\|\\vb x\\|^2$이 된다. $$\\text{길이의 제곱}\\qquad \\bar{\\vb x}^T\\vb x=\\overline{(1+i)}(1+i)+\\overline{(3i)}(3i)=2+9\\qquad\\text{그리고}\\qquad \\|\\vb x\\|^2=11$$ $\\bar{\\vb y}^T\\vb x$는 $\\bar{\\vb x}^T\\vb y$와 다르다는 점에 주의하자. 벡터의 순서를 지켜야 한다.</p><p>이제 표기를 하나만 더 바꾸면 되는데, 두 기호를 하나로 합치는 것이다. 켤레를 나타내는 막대와 전치를 나타내는 $T$ 대신, 이 둘을 합쳐 <b>켤레전치(conjugate transpose)</b>로 쓴다. 벡터와 행렬에 대해 위첨자 $H$(또는 별표)가 두 연산을 함께 나타낸다. 이 행렬 $\\bar A^T=A^H=A^*$를 “$A$ 에르미트(A Hermitian)”라고 부른다. $$\\text{``}A\\text{ 에르미트''}\\qquad A^H=\\bar A^T\\qquad\\text{성분}\\quad (A^H)_{ij}=\\overline{A_{ji}}$$ 이 이름을 “$A$는 에르미트이다($A$ is Hermitian)”라는 말과 잘 구별해야 한다. 후자는 $A$가 $A^H$와 같다는 뜻이다. $A$가 $m\\times n$ 행렬이면 $A^H$는 $n\\times m$이다. $$\\text{켤레전치}\\qquad \\bmat{2+i&3i\\\\4-i&5\\\\0&0}^H=\\bmat{2-i&4+i&0\\\\-3i&5&0}$$ 기호 $A^H$는, 복소수 성분이 있을 때 전치만 원하는 경우는 거의 없다는 사실을 공식적으로 인정한 것이다. 알맞은 것은 켤레전치 $A^H$이며, $\\vb x^H$는 행벡터 $[\\bar x_1\\ \\cdots\\ \\bar x_n]$이다.</p>"
},
{
"note": "6.4",
"page": 3,
"kind": "Theorem",
"num": "6.1",
"title": "정리 6.1",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><ol><li>$\\vb x$와 $\\vb y$의 내적은 $\\vb x^H\\vb y$이다. 직교하는 벡터는 $\\vb x^H\\vb y=0$이다.</li><li>$\\vb x$의 길이의 제곱은 $\\|\\vb x\\|^2=\\vb x^H\\vb x=|x_1|^2+\\cdots+|x_n|^2$이다.</li><li>$(AB)^T=B^TA^T$에 켤레를 취하면 $(AB)^H=B^HA^H$가 된다.</li></ol></div>"
},
{
"note": "6.4",
"page": 4,
"kind": "Section",
"num": "",
"title": "에르미트 행렬 (Hermitian Matrices)",
"html": "<p>앞 장들에서 대칭행렬 $A=A^T$를 다루었다. 복소수 성분이 있으면 이 대칭의 개념을 넓혀야 한다. 올바른 일반화는 자기 전치와 같은 행렬이 아니라 자기 켤레전치와 같은 행렬이다. 이것이 <b>에르미트 행렬(Hermitian matrix)</b>이며, 전형적인 예는 다음 $A$이다. $$\\text{에르미트 행렬}\\qquad A=\\bmat{2&3-3i\\\\3+3i&5}=A^H$$ 대각성분은 켤레를 취해도 바뀌지 않으므로 반드시 실수이다. 각 비대각 성분은 주대각선에 대한 거울상 성분과 짝을 이루며, $3-3i$는 $3+3i$의 켤레이다. 모든 경우에 $a_{ij}=\\overline{a_{ji}}$이다.</p><p>우리의 주된 목표는 에르미트 행렬의 세 가지 기본 성질을 세우는 것이다. 이 성질들은 대칭행렬에도 똑같이 적용된다. 실수 대칭행렬은 당연히 에르미트이다. (실수 행렬에서는 $A^T$와 $A^H$에 차이가 없다.) $A$의 고유값은 실수이다. 이제 이를 증명한다.</p>"
},
{
"note": "6.4",
"page": 4,
"kind": "Theorem",
"num": "6.2",
"title": "정리 6.2: 성질 1 (Property 1)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$A=A^H$이면, 모든 복소 벡터 $\\vb x$에 대해 수 $\\vb x^HA\\vb x$는 실수이다.</p></div><p><b class=\"nlab\">증명.</b> $(\\vb x^HA\\vb x)^H$는 $1\\times1$ 행렬 $\\vb x^HA\\vb x$의 켤레이지만, 실제로 같은 수가 다시 나온다: $(\\vb x^HA\\vb x)^H=\\vb x^HA^H\\vb x^{HH}=\\vb x^HA\\vb x$. 따라서 이 수는 실수여야 한다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "6.4",
"page": 4,
"kind": "Theorem",
"num": "6.3",
"title": "정리 6.3: 성질 2 (Property 2)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$A=A^H$이면 모든 고유값은 실수이다.</p></div><p><b class=\"nlab\">증명.</b> $A\\vb x=\\lambda\\vb x$라 하자. 요령은 $\\vb x^H$를 곱하는 것이다: $\\vb x^HA\\vb x=\\lambda\\vb x^H\\vb x$. 좌변은 성질 1에 의해 실수이고, 우변의 $\\vb x^H\\vb x=\\|\\vb x\\|^2$은 $\\vb x\\ne\\mathbf{0}$이므로 양의 실수이다. 따라서 $\\lambda=\\vb x^HA\\vb x/\\vb x^H\\vb x$는 실수여야 한다.  <span class=\"nqed\">■</span></p><p><b>주의.</b> 실고유값에 대한 이 증명은 임의의 실수 행렬에서도 옳아 보인다. $$\\text{틀린 증명}\\qquad A\\vb x=\\lambda\\vb x\\ \\text{에서}\\ \\vb x^TA\\vb x=\\lambda\\vb x^T\\vb x,\\ \\text{따라서}\\ \\lambda=\\frac{\\vb x^TA\\vb x}{\\vb x^T\\vb x}\\ \\text{는 실수이다.}$$ 함정이 있다. 고유벡터 $\\vb x$가 복소수일 수 있다. $A=A^T$일 때에만 $\\lambda$와 $\\vb x$가 실수로 남는다고 확신할 수 있다. 그뿐 아니라 고유벡터들은 서로 수직이다. 실수 대칭인 경우 $\\vb x^T\\vb y=0$이고, 복소 에르미트인 경우 $\\vb x^H\\vb y=0$이다.</p>"
},
{
"note": "6.4",
"page": 5,
"kind": "Theorem",
"num": "6.4",
"title": "정리 6.4: 성질 3 (Property 3)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>실수 대칭행렬 또는 에르미트 행렬의 두 고유벡터가 서로 다른 고유값에서 나온 것이면, 두 고유벡터는 서로 직교한다.</p></div><p><b class=\"nlab\">증명.</b> 증명은 $A\\vb x=\\lambda_1\\vb x$, $A\\vb y=\\lambda_2\\vb y$, $A=A^H$에서 시작한다. $$(\\lambda_1\\vb x)^H\\vb y=(A\\vb x)^H\\vb y=\\vb x^HA\\vb y=\\vb x^H(\\lambda_2\\vb y)$$ $\\lambda$들이 실수이므로 바깥의 두 식은 $\\lambda_1\\vb x^H\\vb y=\\lambda_2\\vb x^H\\vb y$이다. 이제 $\\lambda_1\\ne\\lambda_2$라는 가정을 쓰면 $\\vb x^H\\vb y=0$이라는 결론이 나온다.  <span class=\"nqed\">■</span></p><p>$A$가 실수 대칭행렬인 경우 고유값은 성질 2에 의해 실수이다. 고유벡터도 실수이다. 고유벡터는 $(A-\\lambda I)\\vb x=\\mathbf{0}$을 풀어서 얻고, 소거법으로 계산할 수 있기 때문이다. 실수 대칭행렬 $A$가 서로 다른 고유값을 가지면, 단위 고유벡터들은 성질 3에 의해 직교한다. 이 정규직교 고유벡터들은 $Q^TQ=I$, $Q^T=Q^{-1}$인 직교행렬 $Q$에 들어간다. 그러면 $S^{-1}AS=\\Lambda$는 특별해져서 $Q^{-1}AQ=\\Lambda$, 즉 $A=Q\\Lambda Q^{-1}=Q\\Lambda Q^T$가 된다. 선형대수의 위대한 정리 가운데 하나를 말할 수 있다.</p>"
},
{
"note": "6.4",
"page": 5,
"kind": "Theorem",
"num": "6.5",
"title": "정리 6.5",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>모든 실수 대칭행렬 $A$는 직교대각화 가능하다(orthogonally diagonalizable). 즉 $A=Q\\Lambda Q^T$로 인수분해할 수 있으며, 정규직교 고유벡터들이 직교행렬 $Q$에, 고유값들이 $\\Lambda$에 들어간다.</p></div><p>엄밀히 말하면 스펙트럼 정리 $A=Q\\Lambda Q^T$는 $A$의 고유값들이 서로 다른 경우에만 증명했다. 그 경우에는 독립인 고유벡터가 확실히 $n$개 있으므로 $A$를 안심하고 대각화할 수 있다. 그럼에도 (뒤에서 보듯이) 고유값이 중복되어도 대칭행렬은 여전히 완전한 정규직교 고유벡터 집합을 가진다. 극단적인 예는 단위행렬로, $\\lambda=1$이 $n$번 중복되지만 고유벡터는 부족하지 않다.</p>"
},
{
"note": "6.4",
"page": 6,
"kind": "Section",
"num": "",
"title": "유니터리 행렬 (Unitary Matrices)",
"html": "<p>$Q^{-1}=Q^T$인 $n\\times n$ 실수 행렬 $Q$를 <b>직교행렬(orthogonal matrix)</b>이라 한다. $U^{-1}=U^H$인 $n\\times n$ 복소 행렬 $U$를 <b>유니터리 행렬(unitary matrix)</b>이라 한다.</p>"
},
{
"note": "6.4",
"page": 6,
"kind": "Theorem",
"num": "6.6",
"title": "정리 6.6: 성질 1$'$ (Property 1$'$)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$(U\\vb x)^H(U\\vb y)=\\vb x^HU^HU\\vb y=\\vb x^H\\vb y$이고 $U$는 길이를 보존한다. $$\\text{길이가 변하지 않는다}\\qquad \\|U\\vb x\\|^2=\\vb x^HU^HU\\vb x=\\|\\vb x\\|^2.$$</p></div>"
},
{
"note": "6.4",
"page": 6,
"kind": "Theorem",
"num": "6.7",
"title": "정리 6.7: 성질 2$'$ (Property 2$'$)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$U$의 모든 고유값은 절댓값이 $|\\lambda|=1$이다.</p></div><p><b class=\"nlab\">증명.</b> $U\\vb x=\\lambda\\vb x$에서 양변의 길이를 비교하면 바로 나온다. 성질 1$'$에 의해 $\\|U\\vb x\\|=\\|\\vb x\\|$이고, 항상 $\\|\\lambda\\vb x\\|=|\\lambda|\\|\\vb x\\|$이다. 따라서 $|\\lambda|=1$이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "6.4",
"page": 6,
"kind": "Theorem",
"num": "6.8",
"title": "정리 6.8: 성질 3$'$ (Property 3$'$)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>서로 다른 고유값에 대응하는 $U$의 고유벡터들은 정규직교한다.</p></div><p><b class=\"nlab\">증명.</b> $U\\vb x=\\lambda_1\\vb x$와 $U\\vb y=\\lambda_2\\vb y$에서 시작해 성질 1$'$로 내적을 취한다. $$\\vb x^H\\vb y=(U\\vb x)^H(U\\vb y)=(\\lambda_1\\vb x)^H(\\lambda_2\\vb y)=\\overline{\\lambda_1}\\lambda_2\\,\\vb x^H\\vb y$$ 좌변과 우변을 비교하면 $\\overline{\\lambda_1}\\lambda_2=1$이거나 $\\vb x^H\\vb y=0$이다. 그런데 성질 2$'$는 $\\overline{\\lambda_1}\\lambda_1=1$이므로 $\\overline{\\lambda_1}\\lambda_2=1$일 수는 없다. 따라서 $\\vb x^H\\vb y=0$이고 고유벡터들은 직교한다.  <span class=\"nqed\">■</span></p><div class=\"ntab\"><table><tr><td colspan=\"3\" class=\"ncap\"><b>실수와 복소수의 비교 (Real versus Complex)</b></td></tr><tr><td>$\\R^n$ ($n$개의 실수 성분)</td><td>$\\leftrightarrow$</td><td>$\\Cn^n$ ($n$개의 복소수 성분)</td></tr><tr><td>길이: $\\|\\vb x\\|^2=x_1^2+\\cdots+x_n^2$</td><td>$\\leftrightarrow$</td><td>길이: $\\|\\vb x\\|^2=|x_1|^2+\\cdots+|x_n|^2$</td></tr><tr><td>전치: $A^T_{ij}=A_{ji}$</td><td>$\\leftrightarrow$</td><td>에르미트 전치: $A^H_{ij}=\\overline{A_{ji}}$</td></tr><tr><td>$(AB)^T=B^TA^T$</td><td>$\\leftrightarrow$</td><td>$(AB)^H=B^HA^H$</td></tr><tr><td>내적: $\\vb x^T\\vb y=x_1y_1+\\cdots+x_ny_n$</td><td>$\\leftrightarrow$</td><td>내적: $\\vb x^H\\vb y=\\bar x_1y_1+\\cdots+\\bar x_ny_n$</td></tr><tr><td>$(A\\vb x)^T\\vb y=\\vb x^T(A^T\\vb y)$</td><td>$\\leftrightarrow$</td><td>$(A\\vb x)^H\\vb y=\\vb x^H(A^H\\vb y)$</td></tr><tr><td>직교: $\\vb x^T\\vb y=0$</td><td>$\\leftrightarrow$</td><td>직교: $\\vb x^H\\vb y=0$</td></tr><tr><td>대칭행렬: $A^T=A$</td><td>$\\leftrightarrow$</td><td>에르미트 행렬: $A^H=A$</td></tr><tr><td>$A=Q\\Lambda Q^{-1}=Q\\Lambda Q^T$ (실수 $\\Lambda$)</td><td>$\\leftrightarrow$</td><td>$A=U\\Lambda U^{-1}=U\\Lambda U^H$ (실수 $\\Lambda$)</td></tr><tr><td>반대칭(skew-symmetric) $K^T=-K$</td><td>$\\leftrightarrow$</td><td>반에르미트(skew-Hermitian) $K^H=-K$</td></tr><tr><td>직교 $Q^TQ=I$ 또는 $Q^T=Q^{-1}$</td><td>$\\leftrightarrow$</td><td>유니터리 $U^HU=I$ 또는 $U^H=U^{-1}$</td></tr><tr><td>$(Q\\vb x)^T(Q\\vb y)=\\vb x^T\\vb y$, $\\|Q\\vb x\\|=\\|\\vb x\\|$</td><td>$\\leftrightarrow$</td><td>$(U\\vb x)^H(U\\vb y)=\\vb x^H\\vb y$, $\\|U\\vb x\\|=\\|\\vb x\\|$</td></tr><tr><td colspan=\"3\" class=\"ncap\">$Q$와 $U$의 열, 행, 고유벡터는 정규직교이고, 모든 $|\\lambda|=1$이다.</td></tr></table></div>"
},
{
"note": "6.4",
"page": 7,
"kind": "Theorem",
"num": "6.9",
"title": "정리 6.9: 슈어 보조정리 (Schur's lemma)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>모든 $n\\times n$ 복소 행렬 $A$는, $A$의 고유값이 대각선에 나타나는 상삼각행렬 $T$와 닮았다. 즉 $U^{-1}AU=T$가 상삼각행렬이 되게 하는 유니터리 행렬 $U$가 있다.</p></div><p><b class=\"nlab\">증명.</b> $n$에 대한 귀납법으로 증명한다. 모든 $1\\times1$ 행렬 $A$에 대해서는 분명히 성립한다: $A=[a]$이면 $A=[1][a][1]=UAU^H$이다. 이제 모든 $(n-1)\\times(n-1)$ 복소 행렬이 상삼각행렬과 닮았다고 가정하자. (6.1)</p><p>$n&gt;1$인 $n\\times n$ 복소 행렬 $A$를 생각하자. $A$는 단위 고유벡터 $\\vb v_1$을 적어도 하나 가지므로 이를 $U$의 첫 열에 놓을 수 있다. 벡터를 덧붙여 $\\{\\vb v_1\\}$을 $\\Cn^n$의 기저로 확장한 뒤 <b>그람-슈미트 과정(Gram-Schmidt process)</b>을 써서 $\\Cn^n$의 정규직교기저 $\\B=\\{\\vb v_1,\\dots,\\vb v_n\\}$을 얻는다. $P=[\\vb v_1\\ \\vb v_2\\ \\cdots\\ \\vb v_n]$이라 하자. $P$는 유니터리이므로 $P^{-1}=P^H$이다. 이제 행렬 $P^{-1}AP$를 보자. 그 첫 열은 $$P^{-1}AP\\vb e_1=P^{-1}A\\vb v_1=P^{-1}\\lambda_1\\vb v_1=\\lambda_1P^{-1}\\vb v_1=\\lambda_1\\vb e_1$$ 이다. 그러면 $P^{-1}AP$를 “블록행렬” $\\bmat{\\lambda_1&B\\\\\\mathbf{0}&C}$로 분할할 수 있다. 여기서 $\\mathbf{0}$은 영이 $n-1$개인 블록이고 $C$는 $(n-1)\\times(n-1)$ 복소 행렬이다. 그러면 가정 (6.1)에 의해, $Q^{-1}CQ=T'$이고 $T'$의 대각성분이 $C$의 고유값이 되게 하는 상삼각행렬 $T'$과 $(n-1)\\times(n-1)$ 유니터리 행렬 $Q$가 있다. 분할된 $n\\times n$ 행렬 $R=\\bmat{1&\\mathbf{0}\\\\\\mathbf{0}&Q}$를 정의하자. $$\\bmat{1&\\mathbf{0}\\\\\\mathbf{0}&Q}\\bmat{1&\\mathbf{0}\\\\\\mathbf{0}&Q^{-1}}=\\bmat{1&\\mathbf{0}\\\\\\mathbf{0}&I}$$ 이므로 $R$은 가역이다: $R^{-1}=\\bmat{1&\\mathbf{0}\\\\\\mathbf{0}&Q^{-1}}$. $U=PR$이라 하면 $U$는 유니터리이다. (유니터리 행렬들의 곱이 왜 유니터리인지 설명해 보라!) 그러면 $$\\begin{aligned}\nU^{-1}AU&=(R^{-1}P^{-1})A(PR)=R^{-1}\\bmat{\\lambda_1&B\\\\\\mathbf{0}&C}R=\\bmat{1&\\mathbf{0}\\\\\\mathbf{0}&Q^{-1}}\\bmat{\\lambda_1&B\\\\\\mathbf{0}&C}\\bmat{1&\\mathbf{0}\\\\\\mathbf{0}&Q}\\\\\n&=\\bmat{\\lambda_1&B\\\\\\mathbf{0}&Q^{-1}C}\\bmat{1&\\mathbf{0}\\\\\\mathbf{0}&Q}=\\bmat{\\lambda_1&BQ\\\\\\mathbf{0}&Q^{-1}CQ}=\\bmat{\\lambda_1&BQ\\\\\\mathbf{0}&T'}=T.\n\\end{aligned}$$ <span class=\"nqed\">■</span></p>"
},
{
"note": "6.4",
"page": 7,
"kind": "Example",
"num": "6.3",
"title": "예제 6.3",
"html": "<p>$A=\\bmat{2&-1\\\\1&0}$은 고유값 $\\lambda=1$을 (두 번) 가진다. 고유벡터들의 직선은 $(1,1)$을 지나는 것 하나뿐이다. $\\sqrt2$로 나누면 이것이 $U$의 첫 열이 되고, 삼각행렬 $U^{-1}AU=T$의 대각선에는 고유값이 놓인다. $$U^{-1}AU=\\bmat{1/\\sqrt2&1/\\sqrt2\\\\1/\\sqrt2&-1/\\sqrt2}\\bmat{2&-1\\\\1&0}\\bmat{1/\\sqrt2&1/\\sqrt2\\\\1/\\sqrt2&-1/\\sqrt2}=\\bmat{1&2\\\\0&1}=T$$</p>"
},
{
"note": "6.4",
"page": 8,
"kind": "Section",
"num": "",
"title": "대칭행렬과 에르미트 행렬의 대각화 (Diagonalizing Symmetric and Hermitian Matrices)",
"html": "<p>이 삼각 형태를 이용하면, 고유값이 서로 다르든 아니든 모든 대칭행렬이나 에르미트 행렬이 완전한 정규직교 고유벡터 집합을 가진다는 것을 보일 수 있다. $U^{-1}AU$가 대각행렬이 되게 하는 유니터리 행렬이 필요하다. 슈어 보조정리가 방금 그것을 찾아 주었다. $A=A^H$이면 이 삼각행렬 $T$는 에르미트이기도 하므로 대각행렬이어야 한다. $$T=T^H\\qquad (U^{-1}AU)^H=U^HA^H(U^{-1})^H=U^{-1}AU$$ 대각행렬 $U^{-1}AU$는 선형대수의 핵심 정리를 나타낸다.</p>"
},
{
"note": "6.4",
"page": 8,
"kind": "Theorem",
"num": "6.10",
"title": "정리 6.10: 스펙트럼 정리 (Spectral Theorem)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>모든 실수 대칭행렬 $A$는 직교행렬 $Q$로 대각화할 수 있다. 모든 에르미트 행렬은 유니터리 행렬 $U$로 대각화할 수 있다. $$\\begin{aligned}\n&(\\text{실수})\\quad &Q^{-1}AQ&=\\Lambda\\quad\\text{또는}\\quad A=Q\\Lambda Q^T\\\\\n&(\\text{복소수})\\quad &U^{-1}AU&=\\Lambda\\quad\\text{또는}\\quad A=U\\Lambda U^H\n\\end{aligned}$$ $Q$(또는 $U$)의 열은 $A$의 정규직교 고유벡터들이다.</p></div>"
},
{
"note": "6.4",
"page": 8,
"kind": "Remark",
"num": "1",
"title": "참고 1 (Remark 1)",
"html": "<p>실수 대칭인 경우에는 모든 단계에서 고유값과 고유벡터가 실수이다. 그래서 실수인 유니터리 행렬 $U$, 즉 직교행렬이 나온다.</p><p>중요한 질문에 거의 답할 수 있게 되었으니 계속 가 보자. 어떤 행렬에서 $T=\\Lambda$인가? 대칭, 반대칭, 직교 행렬의 $T$는 모두 대각행렬이다! 에르미트, 반에르미트, 유니터리 행렬도 이 부류에 속한다. 이들은 각각 실수축, 허수축, 단위원 위의 수에 대응한다. 이제 모든 복소수에 대응하는 부류 전체를 원한다. 그런 행렬들을 “정규(normal)”라고 부른다.</p>"
},
{
"note": "6.4",
"page": 8,
"kind": "Theorem",
"num": "6.11",
"title": "정리 6.11: 정규행렬 (Normal matrix)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$N$이 $N^H$와 교환될 때, 즉 $NN^H=N^HN$일 때 행렬 $N$을 <b>정규행렬(normal matrix)</b>이라 한다. 이런 행렬에서, 그리고 오직 이런 행렬에서만, 삼각행렬 $T=U^{-1}NU$가 대각행렬 $\\Lambda$가 된다. 정규행렬은 정확히 <b>완전한 정규직교 고유벡터 집합</b>을 가진 행렬들이다.</p></div><p>대칭행렬과 에르미트 행렬은 당연히 정규행렬이다. $A=A^H$이면 $AA^H$와 $A^HA$가 모두 $A^2$과 같다. 직교행렬과 유니터리 행렬도 정규행렬이다. $UU^H$와 $U^HU$가 모두 $I$와 같다. 임의의 정규행렬에 대해 다음 세 단계가 성립한다. <ol><li>$N$이 정규이면 모든 벡터 $\\vb x$에 대해 $\\|N\\vb x\\|=\\|N^H\\vb x\\|$이다.</li><li>$N$이 정규이면 삼각행렬 $T=U^{-1}NU$도 정규이다. $$TT^H=U^{-1}NUU^HN^HU=U^{-1}NN^HU=U^{-1}N^HNU=U^HN^HUU^{-1}NU=T^HT$$</li><li>정규인 삼각행렬 $T$는 대각행렬이어야 한다! ($T$의 $i$번째 행의 길이가 $i$번째 열의 길이와 같음을 이끌어 내 보라.)</li></ol> 따라서 $N$이 정규이면 삼각행렬 $T=U^{-1}NU$는 대각행렬이어야 한다. $T$는 $N$과 같은 고유값을 가지므로 $\\Lambda$여야 한다. $N$의 고유벡터는 $U$의 열이고, 이들은 정규직교한다. 이것이 좋은 경우이다. 이제 가장 좋은 행렬(정규)에서 가장 나쁜 행렬(결함, defective)로 넘어간다. $$\\text{정규}\\quad N=\\bmat{2&1\\\\-1&2}\\qquad\\qquad \\text{결함}\\quad A=\\bmat{2&1\\\\0&2}.$$</p>"
}
],
"6.5": [
{
"note": "6.5",
"page": 1,
"kind": "Section",
"num": "",
"title": "고유값의 반복 추정 (Iterative Estimates for Eigenvalues)",
"html": ""
},
{
"note": "6.5",
"page": 1,
"kind": "Section",
"num": "",
"title": "거듭제곱법 (The Power Method)",
"html": "<p><b>거듭제곱법(power method)</b>은 <b>순 지배적 고유값(strictly dominant eigenvalue)</b> $\\lambda_1$을 가진 $n\\times n$ 행렬 $A$에 적용된다. 순 지배적이란 $\\lambda_1$의 절댓값이 다른 모든 고유값의 절댓값보다 커야 한다는 뜻이다. 이 경우 거듭제곱법은 $\\lambda_1$에 다가가는 스칼라 수열과, 대응하는 고유벡터에 다가가는 벡터 수열을 만든다. 간단히 하기 위해 $A$가 대각화 가능하고 $\\R^n$이 고유벡터들로 이루어진 기저 $\\vb v_1,\\dots,\\vb v_n$을 가지며, 대응하는 고유값 $\\lambda_1,\\dots,\\lambda_n$이 순 지배적 고유값부터 크기가 줄어드는 순서로 놓여 있다고 가정하자. 즉 $$\\tag{6.1}\n|\\lambda_1|&gt;|\\lambda_2|\\ge|\\lambda_3|\\ge\\cdots\\ge|\\lambda_n|$$ 이다. $\\R^n$의 $\\vb x$를 $\\vb x=c_1\\vb v_1+\\cdots+c_n\\vb v_n$으로 쓰면 $$A^k\\vb x=c_1(\\lambda_1)^k\\vb v_1+c_2(\\lambda_2)^k\\vb v_2+\\cdots+c_n(\\lambda_n)^k\\vb v_n\\qquad(k=1,2,\\dots)$$ 이다. $c_1\\ne0$이라 가정하자. 그러면 $(\\lambda_1)^k$로 나누어 $$\\tag{6.2}\n\\frac{1}{(\\lambda_1)^k}A^k\\vb x=c_1\\vb v_1+c_2\\left(\\frac{\\lambda_2}{\\lambda_1}\\right)^k\\vb v_2+\\cdots+c_n\\left(\\frac{\\lambda_n}{\\lambda_1}\\right)^k\\vb v_n\\qquad(k=1,2,\\dots)$$ 을 얻는다. 부등식 (6.1)에서 분수 $\\lambda_2/\\lambda_1,\\dots,\\lambda_n/\\lambda_1$은 모두 크기가 1보다 작으므로 그 거듭제곱은 0으로 간다. 따라서 $$\\tag{6.3}\nA^k\\vb x\\to c_1(\\lambda_1)^k\\vb v_1\\qquad k\\to\\infty$$ 이다. 그러므로 $k$가 크면 $A^k\\vb x$의 스칼라배는 고유벡터 $c_1\\vb v_1$과 거의 같은 방향을 정한다. 양수배는 벡터의 방향을 바꾸지 않으므로, $c_1\\ne0$이기만 하면 $A^k\\vb x$ 자체가 $\\vb v_1$ 또는 $-\\vb v_1$과 거의 같은 방향을 가리킨다.</p>"
},
{
"note": "6.5",
"page": 2,
"kind": "Example",
"num": "6.1",
"title": "예제 6.1",
"html": "<p>$A=\\bmat{1.8&.8\\\\.2&1.2}$, $\\vb v_1=\\bmat{4\\\\1}$, $\\vb x=\\bmat{-.5\\\\1}$이라 하자. $A$의 고유값은 2와 1이고, $\\lambda_1=2$의 고유공간은 $\\mathbf{0}$과 $\\vb v_1$을 지나는 직선이다. $k=0,\\dots,8$에 대해 $A^k\\vb x$를 계산하고 $\\mathbf{0}$과 $A^k\\vb x$를 지나는 직선을 그려라. $k$가 커지면 어떻게 되는가? <b class=\"nlab\">풀이.</b> 처음 세 계산은 $$\\begin{aligned}\nA\\vb x&=\\bmat{1.8&.8\\\\.2&1.2}\\bmat{-.5\\\\1}=\\bmat{-.1\\\\1.1}\\\\\nA^2\\vb x=A(A\\vb x)&=\\bmat{1.8&.8\\\\.2&1.2}\\bmat{-.1\\\\1.1}=\\bmat{.7\\\\1.3}\\\\\nA^3\\vb x=A(A^2\\vb x)&=\\bmat{1.8&.8\\\\.2&1.2}\\bmat{.7\\\\1.3}=\\bmat{2.3\\\\1.7}\n\\end{aligned}$$ 이다. 같은 계산으로 표 1을 완성한다. <div class=\"ntab\"><table><tr><td colspan=\"10\" class=\"ncap\"><b>표 1</b>  벡터의 반복 (Iterates of a Vector)</td></tr><tr><td>$k$</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr><tr><td>$A^k\\vb x$</td><td>$\\bmat{-.5\\\\1}$</td><td>$\\bmat{-.1\\\\1.1}$</td><td>$\\bmat{.7\\\\1.3}$</td><td>$\\bmat{2.3\\\\1.7}$</td><td>$\\bmat{5.5\\\\2.5}$</td><td>$\\bmat{11.9\\\\4.1}$</td><td>$\\bmat{24.7\\\\7.3}$</td><td>$\\bmat{50.3\\\\13.7}$</td><td>$\\bmat{101.5\\\\26.5}$</td></tr></table></div> 벡터 $\\vb x,A\\vb x,\\dots,A^4\\vb x$가 그림 1에 있다. 나머지 벡터는 너무 길어서 그리기 어렵다. 대신 그 벡터들의 방향을 보여 주는 선분을 그렸다. 사실 우리가 정말 보고 싶은 것은 벡터 자체가 아니라 벡터의 방향이다. 직선들은 $\\vb v_1$이 생성하는 고유공간을 나타내는 직선에 다가가는 것처럼 보인다. 더 정확히 말하면, $A^k\\vb x$가 정하는 직선(부분공간)과 $\\vb v_1$이 정하는 직선(고유공간) 사이의 각은 $k\\to\\infty$일 때 0으로 간다. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> (6.3)의 벡터 $A^k\\vb x$는 $c_1\\ne0$이면 $c_1(\\lambda_1)^k\\vb v_1$로 수렴하도록 크기가 맞춰져 있다. 우리는 $\\lambda_1$을 모르므로 $A^k\\vb x$를 이런 식으로 조정할 수 없다. 그러나 각 $A^k\\vb x$를 $A^k\\vb x/\\|A^k\\vb x\\|$로 조정하면 길이가 1인 $\\vb v_1$로 수렴한다. 또 각 $A^k\\vb x$를 가장 큰 성분이 1이 되도록 조정할 수도 있다. 이렇게 얻은 수열 $\\{\\vb x_k\\}$는 가장 큰 성분이 1인 $\\vb v_1$의 배수로 수렴한다는 것이 알려져 있다. 그림 2는 예제 6.1의 조정된 수열을 보여 준다. 고유값 $\\lambda_1$도 수열 $\\{\\vb x_k\\}$로부터 추정할 수 있다. $\\vb x_k$가 $\\lambda_1$의 고유벡터에 가까우면 벡터 $A\\vb x_k$는 $\\lambda_1\\vb x_k$에 가깝고, $A\\vb x_k$의 각 성분은 $\\vb x_k$의 대응 성분의 약 $\\lambda_1$배이다. $\\vb x_k$의 가장 큰 성분이 1이므로 $A\\vb x_k$의 가장 큰 성분은 $\\lambda_1$에 가깝다. (이 명제들의 엄밀한 증명은 생략한다.) <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> 참고: <a href=\"https://www.geogebra.org/m/CfFjb56e\" target=\"_blank\" rel=\"noopener\">https://www.geogebra.org/m/CfFjb56e</a></p><div class=\"nkey\"> <b>순 지배적 고유값을 추정하는 거듭제곱법 (THE POWER METHOD FOR ESTIMATING A STRICTLY DOMINANT EIGENVALUE)</b> <ol><li>가장 큰 성분이 1인 초기 벡터 $\\vb x_0$를 고른다.</li><li>$k=0,1,\\dots$에 대해 <ol type=\"a\"><li>$A\\vb x_k$를 계산한다.</li><li>$A\\vb x_k$의 성분 중 절댓값이 가장 큰 것을 $\\mu_k$라 한다.</li><li>$\\vb x_{k+1}=(1/\\mu_k)A\\vb x_k$를 계산한다.</li></ol></li><li>거의 모든 $\\vb x_0$에 대해 수열 $\\{\\mu_k\\}$는 지배적 고유값에 다가가고, 수열 $\\{\\vb x_k\\}$는 대응하는 고유벡터에 다가간다.</li></ol> </div>"
},
{
"note": "6.5",
"page": 4,
"kind": "Example",
"num": "6.2",
"title": "예제 6.2",
"html": "<p>$A=\\bmat{6&5\\\\1&2}$에 $\\vb x_0=\\bmat{0\\\\1}$로 거듭제곱법을 적용하라. $k=5$에서 멈추고, 지배적 고유값과 대응하는 고유벡터를 추정하라. <b class=\"nlab\">풀이.</b> 먼저 $A\\vb x_0$를 계산하고 $A\\vb x_0$의 가장 큰 성분 $\\mu_0$를 찾는다. $$A\\vb x_0=\\bmat{6&5\\\\1&2}\\bmat{0\\\\1}=\\bmat{5\\\\2},\\qquad \\mu_0=5$$ $A\\vb x_0$를 $1/\\mu_0$배 해서 $\\vb x_1$을 얻고, $A\\vb x_1$을 계산해 $A\\vb x_1$의 가장 큰 성분을 찾는다. $$\\vb x_1=\\frac1{\\mu_0}A\\vb x_0=\\frac15\\bmat{5\\\\2}=\\bmat{1\\\\.4},\\qquad\nA\\vb x_1=\\bmat{6&5\\\\1&2}\\bmat{1\\\\.4}=\\bmat{8\\\\1.8},\\qquad \\mu_1=8$$ $A\\vb x_1$을 $1/\\mu_1$배 해서 $\\vb x_2$를 얻고, $A\\vb x_2$를 계산해 $A\\vb x_2$의 가장 큰 성분을 찾는다. $$\\vb x_2=\\frac1{\\mu_1}A\\vb x_1=\\frac18\\bmat{8\\\\1.8}=\\bmat{1\\\\.225},\\qquad\nA\\vb x_2=\\bmat{6&5\\\\1&2}\\bmat{1\\\\.225}=\\bmat{7.125\\\\1.450},\\qquad \\mu_2=7.125.$$ $A\\vb x_2$를 $1/\\mu_2$배 해서 $\\vb x_3$을 얻는 식으로 계속한다. 처음 다섯 번 반복한 결과를 표 2에 정리했다. <div class=\"ntab\"><table><tr><td colspan=\"7\" class=\"ncap\"><b>표 2</b>  예제 6.2의 거듭제곱법 (The Power Method for Example 2)</td></tr><tr><td>$k$</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><td>$\\vb x_k$</td><td>$\\bmat{0\\\\1}$</td><td>$\\bmat{1\\\\.4}$</td><td>$\\bmat{1\\\\.225}$</td><td>$\\bmat{1\\\\.2035}$</td><td>$\\bmat{1\\\\.2005}$</td><td>$\\bmat{1\\\\.20007}$</td></tr><tr><td>$A\\vb x_k$</td><td>$\\bmat{5\\\\2}$</td><td>$\\bmat{8\\\\1.8}$</td><td>$\\bmat{7.125\\\\1.450}$</td><td>$\\bmat{7.0175\\\\1.4070}$</td><td>$\\bmat{7.0025\\\\1.4010}$</td><td>$\\bmat{7.00036\\\\1.40014}$</td></tr><tr><td>$\\mu_k$</td><td>5</td><td>8</td><td>7.125</td><td>7.0175</td><td>7.0025</td><td>7.00036</td></tr></table></div> 표 2는 $\\{\\vb x_k\\}$가 $\\bmat{1\\\\.2}$에, $\\{\\mu_k\\}$가 7에 다가간다는 것을 강하게 시사한다. 그렇다면 $\\bmat{1\\\\.2}$는 고유벡터이고 7은 지배적 고유값이다. 이는 다음 계산으로 쉽게 확인된다. $$A\\bmat{1\\\\.2}=\\bmat{6&5\\\\1&2}\\bmat{1\\\\.2}=\\bmat{7\\\\1.4}=7\\bmat{1\\\\.2}$$<span class=\"nqed\">■</span></p><p>거듭제곱법은 간단하고 깔끔하지만 큰 단점이 몇 가지 있다. 이 방법은 고유벡터 추정값을 하나만 돌려주며, 그것은 항상 절댓값이 가장 큰 고유값에 대응하는 것이다. 게다가 수렴은 고유값들이 서로 다를 때에만 보장된다. 특히 절댓값이 가장 큰 두 고유값의 크기가 달라야 한다. 수렴 속도는 주로 이 두 크기의 비에 달려 있으므로, 가장 큰 두 고유값의 크기가 비슷하면 수렴이 느리다.</p><p>이런 단점에도 불구하고 거듭제곱법은 일부 응용에서 여전히 쓰인다. 고유벡터 하나만 필요할 때, 크고 희소한(sparse) 행렬에서 잘 작동하기 때문이다. 그러나 거듭제곱 반복법의 어려움을 극복하는 다른 방법들이 있다.</p>"
},
{
"note": "6.5",
"page": 6,
"kind": "Section",
"num": "",
"title": "역거듭제곱법 (The Inverse Power Method)",
"html": "<p><b>역거듭제곱법(inverse power method)</b>은 거듭제곱법을 자연스럽게 일반화한 것이다. $A$가 0이 아닌 실수 고유값 $\\{\\lambda_1,\\dots,\\lambda_n\\}$을 가진 가역행렬이면, $A^{-1}$의 고유값은 $\\{1/\\lambda_1,\\dots,1/\\lambda_n\\}$이다. 따라서 $|\\lambda_1|\\ge|\\lambda_2|\\ge\\cdots\\ge|\\lambda_{n-1}|&gt;|\\lambda_n|$이면 $|1/\\lambda_1|\\le|1/\\lambda_2|\\le\\cdots\\le|1/\\lambda_{n-1}|&lt;|1/\\lambda_n|$이므로, $A^{-1}$에 거듭제곱법을 적용하면 고유값 $\\lambda_n$과 대응하는 고유벡터를 얻을 수 있다.</p><p>이것은 $A^{-1}$을 안다고 가정할 때 크기가 가장 작은 고유값을 찾는 방법이 된다. 그러나 일반적으로 역행렬은 주어지지 않으며, 역행렬을 계산하는 것은 계산 비용이 큰 연산이다. 그런데 $\\vb x=A^{-1}\\vb b$를 계산하는 것은 주어진 $\\vb b$에 대해 연립방정식 $A\\vb x=\\vb b$를 $\\vb x$에 대해 푸는 것과 같고, 이 연산은 효율적으로 할 수 있다. 다행히 역반복법에 필요한 것은 이것뿐이며, 다음과 같이 정리할 수 있다.</p><div class=\"nkey\"> <b>가장 작은 고유값을 추정하는 역거듭제곱법 (THE INVERSE POWER METHOD FOR ESTIMATING A STRICTLY DOMINATED EIGENVALUE)</b> <ol><li>가장 큰 성분이 1인 초기 벡터 $\\vb x_0$를 고른다.</li><li>$k=0,1,\\dots$에 대해 <ol type=\"a\"><li>$A\\vb y_k=\\vb x_k$를 $\\vb y_k$에 대해 푼다.</li><li>$\\vb y_k$의 성분 중 절댓값이 가장 큰 것을 $\\mu_k$라 한다.</li><li>$\\nu_k=1/\\mu_k$라 둔다.</li><li>$\\vb x_{k+1}=(1/\\mu_k)\\vb y_k$를 계산한다.</li></ol></li><li>거의 모든 $\\vb x_0$에 대해 수열 $\\{\\nu_k\\}$는 가장 작은(dominated) 고유값에 다가가고, 수열 $\\{\\vb x_k\\}$는 대응하는 고유벡터에 다가간다.</li></ol> </div><p>역거듭제곱의 장점은 양 끝의 고유값만이 아니라 행렬 $A$의 어떤 고유값이든 찾도록 쉽게 고칠 수 있다는 것이다. 임의의 $\\alpha\\in\\R$에 대해 행렬 $B=A-\\alpha I$의 고유값은 $\\{\\lambda_1-\\alpha,\\dots,\\lambda_n-\\alpha\\}$임에 주목하자. 특히 $\\alpha$를 $A$의 고유값 $\\lambda_j$에 가깝게 고르면 $\\lambda_j-\\alpha$가 크기가 가장 작은 $B$의 고유값이 되게 할 수 있다. 그러면 $B$에 역거듭제곱을 적용해 $\\lambda_j$와 대응하는 고유벡터의 근삿값을 얻을 수 있다.</p><div class=\"nkey\"> <b>$A$의 고유값 $\\lambda_j$를 추정하는 이동 역거듭제곱법 (THE SHIFTED INVERSE POWER METHOD FOR ESTIMATING AN EIGENVALUE $\\lambda_j$ OF $A$)</b> <ol><li>다른 어떤 고유값보다 $\\lambda_j$에 충분히 가까운 초기 추정값 $\\alpha$를 고른다(아래 그림 참고).</li><li>가장 큰 성분이 1인 초기 벡터 $\\vb x_0$를 고른다.</li><li>$k=0,1,\\dots$에 대해 <ol type=\"a\"><li>$(A-\\alpha I)\\vb y_k=\\vb x_k$를 $\\vb y_k$에 대해 푼다.</li><li>$\\vb y_k$의 성분 중 절댓값이 가장 큰 것을 $\\mu_k$라 한다.</li><li>$\\nu_k=\\alpha+(1/\\mu_k)$를 계산한다.</li><li>$\\vb x_{k+1}=(1/\\mu_k)\\vb y_k$를 계산한다.</li></ol></li><li>거의 모든 $\\vb x_0$에 대해 수열 $\\{\\nu_k\\}$는 $A$의 고유값 $\\lambda_j$에 다가가고, 수열 $\\{\\vb x_k\\}$는 대응하는 고유벡터에 다가간다.</li></ol> </div> <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> 알고리즘에 $B$, 더 정확히는 $(A-\\alpha I)^{-1}$이 나타나지 않는다는 점에 주목하자. 수열의 다음 벡터를 얻기 위해 $(A-\\alpha I)^{-1}\\vb x_k$를 계산하는 대신, 방정식 $(A-\\alpha I)\\vb y_k=\\vb x_k$를 $\\vb y_k$에 대해 푸는 것이 낫다(그다음 $\\vb y_k$를 조정해 $\\vb x_{k+1}$을 만든다). 이 방정식은 매 $k$마다 풀어야 하므로, $A-\\alpha I$의 LU 분해를 해 두면 과정이 빨라진다."
},
{
"note": "6.5",
"page": 8,
"kind": "Example",
"num": "6.3",
"title": "예제 6.3",
"html": "<p>응용에서 행렬 $A$의 가장 작은 고유값을 알아야 하고, 고유값들의 대략적인 추정값이 손에 있는 경우가 드물지 않다. 21, 3.3, 1.9가 아래 행렬 $A$의 고유값 추정값이라 하자. 가장 작은 고유값을 소수점 아래 여섯 자리까지 정확하게 구하라. $$A=\\bmat{10&-8&-4\\\\-8&13&4\\\\-4&5&4}$$ <b class=\"nlab\">풀이.</b> 가장 작은 두 고유값이 서로 가까워 보이므로 $A-1.9I$에 이동 역거듭제곱법을 쓴다. 결과는 표 3에 있다. 여기서 $\\vb x_0$는 임의로 골랐고, $\\vb y_k=(A-1.9I)^{-1}\\vb x_k$, $\\mu_k$는 $\\vb y_k$의 가장 큰 성분, $\\nu_k=1.9+1/\\mu_k$, $\\vb x_{k+1}=(1/\\mu_k)\\vb y_k$이다. 결과적으로 초기 고유값 추정이 꽤 좋아서 이동 역거듭제곱 수열이 빠르게 수렴했다. 가장 작은 고유값은 정확히 2이다.  <span class=\"nqed\">■</span> <div class=\"ntab\"><table><tr><td colspan=\"6\" class=\"ncap\"><b>표 3</b>  역거듭제곱법 (The Inverse Power Method)</td></tr><tr><td>$k$</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><td>$\\vb x_k$</td><td>$\\bmat{1\\\\1\\\\1}$</td><td>$\\bmat{.5736\\\\.0646\\\\1}$</td><td>$\\bmat{.5054\\\\.0045\\\\1}$</td><td>$\\bmat{.5004\\\\.0003\\\\1}$</td><td>$\\bmat{.50003\\\\.00002\\\\1}$</td></tr><tr><td>$\\vb y_k$</td><td>$\\bmat{4.45\\\\.50\\\\7.76}$</td><td>$\\bmat{5.0131\\\\.0442\\\\9.9197}$</td><td>$\\bmat{5.0012\\\\.0031\\\\9.9949}$</td><td>$\\bmat{5.0001\\\\.0002\\\\9.9996}$</td><td>$\\bmat{5.000006\\\\.000015\\\\9.999975}$</td></tr><tr><td>$\\mu_k$</td><td>7.76</td><td>9.9197</td><td>9.9949</td><td>9.9996</td><td>9.999975</td></tr><tr><td>$\\nu_k$</td><td>2.03</td><td>2.0008</td><td>2.00005</td><td>2.000004</td><td>2.0000002</td></tr></table></div> 이동 역거듭제곱법을 쓰면 행렬의 어떤 고유값이든 계산할 수 있다. 그러나 특정 고유값을 계산하려면 반복을 시작할 그 고유값의 초기 근삿값이 있어야 한다. 고유값 추정값이 주어진 경우에는 이동을 쓴 역반복법이 잘 작동한다.</p>"
},
{
"note": "6.5",
"page": 9,
"kind": "Section",
"num": "",
"title": "레일리 몫 반복법 (Rayleigh Quotient Iteration)",
"html": "<p>이동값이 반복 내내 일정하다는 제약을 없애면 이동 역거듭제곱법을 개선할 수 있다. 이동 역거듭제곱법은 고유값 추정값이 주어지면 매 반복마다 근사 고유벡터를 돌려준다. 반면 <b>레일리 몫(Rayleigh quotient)</b>은 추정 고유벡터가 주어지면 근사 고유값을 만든다. 두 연산을 결합하면 이동 역거듭제곱의 새 변형을 얻는데, 이동값을 매 반복마다 현재 고유벡터 추정값의 레일리 몫으로 다시 계산한다. <b>레일리 몫 반복법(Rayleigh quotient iteration, 줄여서 RQI)</b>이라 부르는 이 방법은 다음과 같다.</p><div class=\"nkey\"> <b>$A$의 고유값 $\\lambda$를 추정하는 레일리 몫 반복법 (THE RAYLEIGH QUOTIENT ITERATION FOR ESTIMATING AN EIGENVALUE $\\lambda$ OF $A$)</b> <ol><li>$\\|\\vb x_0\\|=1$인 초기 벡터 $\\vb x_0$를 고른다.</li><li>$v_0=\\vb x_0^TA\\vb x_0$.</li><li>$k=0,1,\\dots$에 대해 <ol type=\"a\"><li>$(A-v_kI)\\vb y_k=\\vb x_k$를 $\\vb y_k$에 대해 푼다.</li><li>$\\vb x_{k+1}=\\vb y_k/\\|\\vb y_k\\|$를 계산한다.</li><li>$v_{k+1}=\\vb x_{k+1}^TA\\vb x_{k+1}$을 계산한다.</li></ol></li><li>거의 모든 $\\vb x_0$에 대해 수열 $\\{v_k\\}$는 $A$의 고유값 $\\lambda$에 다가가고, 수열 $\\{\\vb x_k\\}$는 대응하는 고유벡터에 다가간다.</li></ol> </div><p>이 방법에서는 더 이상 초기 고유값 추정값을 줄 필요가 없다. 필요한 것은 초기 벡터 $\\vb x_0$뿐이다. 만들어지는 고유벡터는 고른 초기 벡터에 따라 달라진다.</p><p>RQI 방법의 주된 장점은 매 반복마다 고유값과 고유벡터의 근삿값이 모두 개선되므로 고유벡터로 매우 빠르게 수렴한다는 것이다. 지금까지 반복 수열이 극한으로 수렴하는 속도를 정량적으로 다루지는 않았다. 그런 기술적 세부 사항은 이 강의의 목적이 아니기 때문이다. 그러나 RQI 방법의 수렴 속도는 <b>3차(cubic)</b>라고 알려져 있다는 점은 언급할 만하다. 반면 이 강의의 다른 알고리즘들은 모두 훨씬 느린 <b>1차(linear)</b> 수렴 속도를 가진다.</p><p>RQI 방법의 아주 중요한 단점 하나는 일반적인 경우에 항상 작동하지는 않는다는 것이다. 이 방법은 행렬 $A$가 실수이면서 대칭일 때에만 수렴이 보장된다.</p>"
},
{
"note": "6.5",
"page": 10,
"kind": "Section",
"num": "",
"title": "연습문제 (Exercises)",
"html": ""
},
{
"note": "6.5",
"page": 10,
"kind": "Problem",
"num": "1",
"title": "문제 1",
"html": "<p>흔한 오해는 $A$가 순 지배적 고유값을 가지면, 충분히 큰 모든 $k$에 대해 벡터 $A^k\\vb x$가 $A$의 고유벡터와 거의 같다는 것이다. 아래 세 행렬에 대해 $\\vb x=\\bmat{0.5\\\\0.5}$일 때 $A^k\\vb x$가 어떻게 되는지 조사하고, ($2\\times2$ 행렬에 대한) 일반적인 결론을 이끌어 내 보라. <ol type=\"a\"><li>$A=\\bmat{.8&0\\\\0&.2}$</li><li>$A=\\bmat{1&0\\\\0&.8}$</li><li>$A=\\bmat{8&0\\\\0&2}$</li></ol></p>"
}
],
"7.1-2": [
{
"note": "7.1-2",
"page": 1,
"kind": "Section",
"num": "",
"title": "대칭행렬과 이차형식 (Symmetric Matrices and Quadratic Forms)",
"html": ""
},
{
"note": "7.1-2",
"page": 1,
"kind": "Section",
"num": "",
"title": "이차형식 (Quadratic Forms)",
"html": "<p><b>이차형식(quadratic form)</b>은 모든 항이 이차인 다항식이다. 이차형식은 수학, 물리학, 경제학, 통계학, 영상 처리를 비롯한 많은 과학 분야에 나타난다. 대칭행렬은 이차형식을 분석하는 데 중요한 역할을 한다. 이 절에서는 대칭행렬의 대각화를 이차형식 분석에 어떻게 적용할 수 있는지 공부한다. <ul><li>$f(x)=ax^2-bx$는 언제 최솟값을 가지는가? $a&gt;0$일 때.</li><li>이것을 다변수의 경우로 확장하고 싶다.</li><li>정의에 의해, 벡터 $\\vb x$의 성분 $x_1,x_2,\\dots,x_n$과 $A$에 대한 이차형식 $Q(\\vb x)$는 $n^2$개 항의 합, 즉 $$\\begin{aligned}\nQ(\\vb x)=\\vb x^TA\\vb x&=\\textstyle\\sum_{i=1}^n\\sum_{j=1}^na_{ij}x_ix_j\\\\\n&=a_{11}x_1^2+a_{12}x_1x_2+\\cdots+a_{1n}x_1x_n\\\\\n&\\quad+a_{21}x_2x_1+a_{22}x_2^2+\\cdots+a_{2n}x_2x_n\\\\\n&\\quad+\\cdots\\\\\n&\\quad+a_{n1}x_nx_1+a_{n2}x_nx_2+\\cdots+a_{nn}x_n^2\n\\end{aligned}$$ 이다.</li><li>$A=[a_{ij}]$를 형식 $Q(\\vb x)$의 <b>계수행렬(coefficient matrix)</b>이라 한다.</li><li>$A$가 대칭이라고 가정해도 된다. 비대각 항들을 쌍으로 묶어 같은 두 항의 합으로 쓸 수 있기 때문이다. $i\\ne j$에 대해 $a_{ij}=a_{ji}$를 $Q(\\vb x)$에서 $x_ix_j$의 계수의 $\\frac12$배로 둔다.</li><li>$3x_1^2+10x_1x_2+2x_2^2=\\bmat{x_1&x_2}\\bmat{3&4\\\\6&2}\\bmat{x_1\\\\x_2}=\\bmat{x_1&x_2}\\bmat{3&5\\\\5&2}\\bmat{x_1\\\\x_2}$.</li><li>$3x_1^2+10x_1x_2+2x_2^2+4x_1+5x_2+10=\\bmat{x_1&x_2}\\bmat{3&5\\\\5&2}\\bmat{x_1\\\\x_2}+\\bmat{4&5}\\bmat{x_1\\\\x_2}+10$은 이차형식이 아니다.</li></ul></p>"
},
{
"note": "7.1-2",
"page": 2,
"kind": "Section",
"num": "",
"title": "주축변환 (Transformation to Principal Axes)",
"html": "<p>$n$변수 이차형식은 $x_1,\\dots,x_n$의 이차항들의 선형결합인 함수 $Q(\\vb x)$이다. 이런 이차형식은 언제나 $\\vb x^TA\\vb x$ 꼴로 쓸 수 있다. 여기서 $\\vb x=[x_1\\ x_2\\ \\cdots\\ x_n]$이고 $A$는 $n\\times n$ 대칭행렬이다.</p><p>$A$가 대칭이므로 정규직교 고유벡터들을 열벡터로 잡을 수 있고, 그러면 $U^{-1}=U^T$인 직교행렬 $U$를 얻는다. $U^{-1}AU=D$에서 $A=UDU^{-1}=UDU^T$이다. 이를 이차형식에 대입하면 $$Q(\\vb x)=\\vb x^TA\\vb x=\\vb x^T(UDU^T)\\vb x=(U^T\\vb x)^TD(U^T\\vb x)$$ 이다. $U^T\\vb x=\\vb y$라 두면 $\\vb x=U\\vb y$이다. 그러면 $Q(\\vb x)$는 간단히 $$Q(\\vb x)=\\vb y^TD\\vb y=\\lambda_1y_1^2+\\lambda_2y_2^2+\\cdots+\\lambda_ny_n^2$$ 이 된다. 이 사실을 이차형식에 대한 <b>주축정리(Principal Axes Theorem)</b>라 한다: $A$의 식에 교차항(mixed term)이 없는 새로운 직교좌표계가 존재한다.</p>"
},
{
"note": "7.1-2",
"page": 2,
"kind": "Example",
"num": "1",
"title": "예제 1",
"html": "<p>3변수 이차형식: $$Q(\\vb x)=Q(x_1,x_2,x_3)=x_1^2+x_2^2+x_3^2+2x_1x_2+2x_1x_3+2x_2x_3=\\vb x^T\\bmat{1&1&1\\\\1&1&1\\\\1&1&1}\\vb x.$$ $$A=\\bmat{-\\frac1{\\sqrt2}&-\\frac1{\\sqrt6}&\\frac1{\\sqrt3}\\\\\\frac1{\\sqrt2}&-\\frac1{\\sqrt6}&\\frac1{\\sqrt3}\\\\0&\\frac2{\\sqrt6}&\\frac1{\\sqrt3}}\n\\bmat{0&0&0\\\\0&0&0\\\\0&0&3}\n\\bmat{-\\frac1{\\sqrt2}&\\frac1{\\sqrt2}&0\\\\-\\frac1{\\sqrt6}&-\\frac1{\\sqrt6}&\\frac2{\\sqrt6}\\\\\\frac1{\\sqrt3}&\\frac1{\\sqrt3}&\\frac1{\\sqrt3}}=UDU^T.$$ $U^T\\vb x=\\vb y$, 즉 $\\vb x=U\\vb y$라 두자. 그러면 $Q(\\vb x)=3y_3^2$이다.</p>"
},
{
"note": "7.1-2",
"page": 3,
"kind": "Example",
"num": "2",
"title": "예제 2",
"html": "<p>다음 방정식을 만족하는 $\\R^2$의 점들의 집합이 어떤 모양인지 밝혀라. $$5x_1^2-4x_1x_2+5x_2^2=63.$$ <b class=\"nlab\">풀이.</b> $\\vb x=\\bmat{x_1\\\\x_2}$라는 표기를 쓰면 $$5x_1^2-4x_1x_2+5x_2^2=\\vb x^T\\bmat{5&-2\\\\-2&5}\\vb x$$ 로 쓸 수 있다. 이 행렬의 고유값은 $\\lambda_1=3$과 $\\lambda_2=7$이고, 고유벡터는 $\\bmat{\\frac1{\\sqrt2}\\\\\\frac1{\\sqrt2}}$와 $\\bmat{-\\frac1{\\sqrt2}\\\\\\frac1{\\sqrt2}}$이다. 따라서 $A$를 다음과 같이 직교대각화할 수 있다. $$A=\\bmat{\\frac1{\\sqrt2}&-\\frac1{\\sqrt2}\\\\\\frac1{\\sqrt2}&\\frac1{\\sqrt2}}\\bmat{3&0\\\\0&7}\\bmat{\\frac1{\\sqrt2}&\\frac1{\\sqrt2}\\\\-\\frac1{\\sqrt2}&\\frac1{\\sqrt2}}=UDU^T.$$ $U^T\\vb x=\\vb y$, 즉 $\\vb x=U\\vb y$라 두자. 그러면 $Q(\\vb x)=3y_1^2+7y_2^2$이다. $$5x_1^2-4x_1x_2+5x_2^2=63\\ \\Leftrightarrow\\ 3y_1^2+7y_2^2=63.$$ 새 좌표축 $y_1$과 $y_2$는 벡터 $\\bmat{1\\\\1}$과 $\\bmat{-1\\\\1}$($U$의 열을 보기 좋게 다시 조정한 것)을 포함하는 서로 직교하는 직선이다. (그림에 새 축을 그려 보면!) $y_1$-$y_2$ 축은 원래의 $x_1$-$x_2$ 축을 $\\frac\\pi4$만큼 회전한 결과임이 분명하다. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p></p>"
},
{
"note": "7.1-2",
"page": 4,
"kind": "Example",
"num": "3",
"title": "예제 3",
"html": "<p>다음 이차방정식의 그래프를 그려라. $$\\tag{7.1}\n34x^2-24xy+41y^2-40x-30y-25=0.$$ <b class=\"nlab\">풀이.</b> $A=\\bmat{34&-12\\\\-12&41}$, $B=[-40,\\ -30]$, $\\vb x=\\bmat{x\\\\y}$라 두면 방정식 (7.1)을 다음과 같이 다시 쓸 수 있다. $$\\tag{7.2}\n\\vb x^TA\\vb x+B\\vb x-25=0.$$ 먼저 회전을 이용해 교차항을 없앤다. $A$의 특성방정식이 $$|A-\\lambda I|=(\\lambda-25)(\\lambda-50)=0$$ 이므로 $A$의 고유값은 $\\lambda_1=25$, $\\lambda_2=50$이고 대응하는 정규직교 고유벡터는 각각 $\\vb v_1=\\frac15\\bmat{4\\\\3}$, $\\vb v_2=\\frac15\\bmat{-3\\\\4}$이다. 따라서 $P=[\\vb v_1\\ \\vb v_2]=\\frac15\\bmat{4&-3\\\\3&4}$로 잡을 수 있다.</p><p>축의 회전 $\\vb x=P\\vb x'$을 쓰면 $\\vb x^TA\\vb x=25(x')^2+50(y')^2$과 $B\\vb x=BP\\vb x'=-50x'$을 얻고, 따라서 (7.2)에서 $$\\tag{7.3}\n25(x')^2+50(y')^2-50x'-25=0$$ 을 얻는다. 이제 수평 평행이동으로 (7.3)의 $x'$ 항을 없앤다. (7.3)에서 완전제곱식을 만들면 $$25\\left[(x')^2-2(x')+1\\right]+50(y')^2=25+25=50$$ 이다. 즉 $25(x'-1)^2+50(y')^2=50$이다. 따라서 방정식 (7.3)은 $x''y''$-좌표계, 즉 $x'$축을 따라 1만큼 옮긴 좌표계에서 타원을 나타낸다. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p></p>"
},
{
"note": "7.1-2",
"page": 5,
"kind": "Section",
"num": "",
"title": "주축의 기하학적 의미 (A Geometric View of Principal Axes)",
"html": "<p>$Q(\\vb x)=\\vb x^TA\\vb x$이고 $A$는 가역인 $2\\times2$ 대칭행렬, $c$는 상수라 하자. 다음을 만족하는 $\\R^2$의 모든 $\\vb x$의 집합은 $$\\tag{7.4}\n\\vb x^TA\\vb x=c$$ 타원(또는 원), 쌍곡선, 만나는 두 직선, 한 점 가운데 하나이거나, 점을 하나도 포함하지 않음을 보일 수 있다. $A$가 대각행렬이면 그래프는 아래 그림처럼 <b>표준 위치(standard position)</b>에 있다. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> $A$가 대각행렬이 아니면 방정식 (7.4)의 그래프는 아래 그림처럼 표준 위치에서 회전되어 있다. (A의 고유벡터들이 정하는) 주축을 찾는 것은 그래프가 표준 위치에 놓이게 되는 새 좌표계를 찾는 것과 같다. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p></p><p>$3\\times3$ 대칭행렬 $A$의 경우: <p class=\"nfig\">그림(원본 p.6): $3\\times3$ 대칭행렬의 이차형식 $\\vb x^TA\\vb x=c$가 만드는 이차곡면(quadric surface)들을 정리한 표(사진). 타원면, 일엽·이엽 쌍곡면, 원뿔, 타원 포물면, 쌍곡 포물면 등의 입체 그림과 표준형 방정식, 단면의 모양에 대한 설명이 들어 있다.</p></p>"
},
{
"note": "7.1-2",
"page": 7,
"kind": "Section",
"num": "",
"title": "이차형식의 분류 (Classifying Quadratic Forms)",
"html": "<p>$A$가 $n\\times n$ 행렬일 때, 이차형식 $Q(\\vb x)=\\vb x^TA\\vb x$는 정의역이 $\\R^n$인 실숫값 함수이다. 아래 그림은 정의역이 $\\R^2$인 이차형식 네 개의 그래프를 보여 준다. 이차형식 $Q(\\vb x)$의 정의역의 각 점 $\\vb x=(x_1,x_2)$에 대해 그래프는 $z=Q(\\vb x)$인 점 $(x_1,x_2,z)$를 나타낸다. $\\vb x=\\mathbf{0}$을 빼면 $Q(\\vb x)$의 값이 (a)에서는 모두 양수이고 (d)에서는 모두 음수임에 주목하자. 그래프의 수평 단면은 (a)와 (d)에서는 타원이고 (c)에서는 쌍곡선이다. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> 위 그림의 간단한 $2\\times2$ 예들이 다음 정의를 보여 준다.</p>"
},
{
"note": "7.1-2",
"page": 7,
"kind": "Definition",
"num": "7.1",
"title": "정의 7.1: 양의 정부호 (Positive definite)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>$A$를 $n\\times n$ 대칭행렬이라 하자. 이차형식 $Q(\\vb x)=\\vb x^TA\\vb x$ 또는 간단히 $A$는 <ol type=\"a\"><li>모든 $\\vb x\\ne\\mathbf{0}$에 대해 $Q(\\vb x)&gt;0$이면 <b>양의 정부호(positive definite)</b>,</li><li>모든 $\\vb x\\ne\\mathbf{0}$에 대해 $Q(\\vb x)&lt;0$이면 <b>음의 정부호(negative definite)</b>,</li><li>$Q(\\vb x)$가 양수 값과 음수 값을 모두 가지면 <b>부정부호(indefinite)</b></li></ol> 라 한다.</p></div><p>또 모든 $\\vb x$에 대해 $Q(\\vb x)\\ge0$이면 $Q(\\vb x)$를 <b>양의 준정부호(positive semidefinite)</b>, 모든 $\\vb x$에 대해 $Q(\\vb x)\\le0$이면 <b>음의 준정부호(negative semidefinite)</b>라 한다. 위 그림의 (a)와 (b)의 이차형식은 둘 다 양의 준정부호이지만, (a)의 형식은 양의 정부호라고 하는 것이 더 적절하다.</p>"
},
{
"note": "7.1-2",
"page": 8,
"kind": "Theorem",
"num": "7.1",
"title": "정리 7.1",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$A$를 $n\\times n$ 대칭행렬이라 하자. 이차형식 $\\vb x^TA\\vb x$ 또는 간단히 $A$는 <ol type=\"a\"><li>$A$의 고유값이 모두 양수일 때, 그리고 그때에만 양의 정부호이고,</li><li>$A$의 고유값이 모두 음수일 때, 그리고 그때에만 음의 정부호이며,</li><li>$A$가 양의 고유값과 음의 고유값을 모두 가질 때, 그리고 그때에만 부정부호이다.</li></ol></p></div><p><b class=\"nlab\">증명.</b> 주축정리에 의해 $$\\tag{7.5}\nQ(\\vb x)=\\vb x^TA\\vb x=\\vb y^TD\\vb y=\\lambda_1y_1^2+\\lambda_2y_2^2+\\cdots+\\lambda_ny_n^2$$ 을 만족하는 직교 변수변환 $\\vb x=P\\vb y$가 존재한다. 여기서 $\\lambda_1,\\dots,\\lambda_n$은 $A$의 고유값이다. $P$가 가역이므로 0이 아닌 모든 $\\vb x$와 0이 아닌 모든 $\\vb y$ 사이에 일대일 대응이 있다. 따라서 $\\vb x\\ne\\mathbf{0}$에 대한 $Q(\\vb x)$의 값들은 (7.5)의 우변 식의 값들과 일치하며, 이 값들은 정리에 적힌 세 가지 방식으로 고유값 $\\lambda_1,\\dots,\\lambda_n$의 부호에 의해 분명히 결정된다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "7.1-2",
"page": 8,
"kind": "Example",
"num": "4",
"title": "예제 4",
"html": "<p>$Q(\\vb x)=3x_1^2+2x_2^2+x_3^2+4x_1x_2+4x_2x_3$은 양의 정부호인가? <b class=\"nlab\">풀이.</b> 모두 더하기 부호이므로 이 형식은 양의 정부호처럼 “보인다”. 그러나 이 형식의 행렬은 $$A=\\bmat{3&2&0\\\\2&2&2\\\\0&2&1}$$ 이고, $A$의 고유값은 5, 2, $-1$로 나온다. 따라서 $Q(\\vb x)$는 양의 정부호가 아니라 부정부호 이차형식이다.</p>"
},
{
"note": "7.1-2",
"page": 9,
"kind": "Definition",
"num": "7.2",
"title": "정의 7.2: 주부분행렬과 주소행렬식 (Principal Submatrix and Principal Minor)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>대칭행렬 $A$에 대해, $A$의 <b>주부분행렬(principal submatrix)</b>이란 $A$에서 몇 개의 행과 그에 대응하는 열을 지워 만든 부분행렬이고, $A$의 <b>주소행렬식(principal minor)</b>이란 $A$의 주부분행렬의 행렬식이다.</p></div>"
},
{
"note": "7.1-2",
"page": 9,
"kind": "Theorem",
"num": "7.2",
"title": "정리 7.2",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>대칭행렬 $A$에 대해 다음 조건들은 동치이다. <ol type=\"a\"><li>$A$는 양의 준정부호이다.</li><li>$A$의 모든 고유값은 음이 아니다.</li><li>어떤 행렬 $U$에 대해 $A=U^\\top U$이다.</li><li>$A$의 모든 주소행렬식은 음이 아니다.</li></ol></p></div><p><b class=\"nlab\">증명.</b> (a) $\\Rightarrow$ (b): $\\vb v$가 고유값 $\\lambda$의 $A$의 고유벡터이면 $0\\le\\vb v^\\top A\\vb v=\\lambda\\vb v^\\top\\vb v$이고, 이는 $\\lambda\\ge0$을 뜻한다.<br> (b) $\\Rightarrow$ (c): $U$가 직교행렬이고 $D$가 대각행렬인 $A=UDU^\\top$로 쓰자. $D$의 대각성분은 (음이 아닌) $A$의 고유값이므로, 대각행렬 $C$로 $D=C^2$이라 쓸 수 있다. 그러면 원하는 대로 $A=UCCU^\\top=UC(UC)^\\top$이다.<br> (c) $\\Rightarrow$ (a): 모든 $\\vb x\\in\\R^n$에 대해 $\\vb x^\\top A\\vb x=\\vb x^\\top U^\\top U\\vb x=(U\\vb x)^\\top(U\\vb x)\\ge0$이다.<br> (b) $\\Rightarrow$ (d): 행렬의 행렬식은 고유값들의 곱이다. $A$가 양의 준정부호이므로 $A$의 모든 주부분행렬도 양의 준정부호이다. 고유값이 모두 음이 아니므로 행렬식도 음이 아니다.<br> (d) $\\Rightarrow$ (b): 대우를 귀납법으로 증명한다. $A$가 고유값 $\\lambda&lt;0$인 단위 고유벡터 $\\vb v$를 가진다고 가정해도 된다. $\\det(A)\\ge0$이므로, $\\vb v$와 직교하고 고유값이 $\\mu\\le0$인 단위 고유벡터 $\\vb u$가 존재한다. 이제 벡터 $\\vb w=\\vb v+s\\vb u$가 적어도 한 성분, 예를 들어 $i$번째 성분이 0이 되도록 $s\\in\\R$를 고르자. $A$에서 $i$번째 행과 열을 지워 얻은 행렬을 $A'$, $\\vb w$에서 $i$번째 성분을 지워 얻은 벡터를 $\\vb w'$이라 하면 $(\\vb w')^\\top A'\\vb w'=\\vb w^\\top A\\vb w=\\lambda+s^2\\mu&lt;0$이다. 따라서 ((b) $\\Leftrightarrow$ (a)를 이미 보였으므로) $A'$은 준정부호가 아니고, 여기에 귀납법을 적용하면 결과가 나온다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "7.1-2",
"page": 9,
"kind": "Section",
"num": "",
"title": "이차형식의 제약 최적화 (Constrained Optimization of Quadratic Forms)",
"html": ""
},
{
"note": "7.1-2",
"page": 10,
"kind": "Example",
"num": "1",
"title": "예제 1",
"html": "<p>제약조건 $\\vb x^T\\vb x=1$ 아래에서 $Q(\\vb x)=9x_1^2+4x_2^2+3x_3^2$의 최댓값과 최솟값을 구하라. <b class=\"nlab\">풀이.</b> $x_2^2$과 $x_3^2$은 음이 아니므로 $$4x_2^2\\le9x_2^2\\qquad\\text{그리고}\\qquad 3x_3^2\\le9x_3^2$$ 임에 주목하자. 따라서 $x_1^2+x_2^2+x_3^2=1$일 때마다 $$\\begin{aligned}\nQ(\\vb x)&=9x_1^2+4x_2^2+3x_3^2\\\\\n&\\le9x_1^2+9x_2^2+9x_3^2\\\\\n&=9\\left(x_1^2+x_2^2+x_3^2\\right)\\\\\n&=9\n\\end{aligned}$$ 이다. 그러므로 $\\vb x$가 단위벡터일 때 $Q(\\vb x)$의 최댓값은 9를 넘을 수 없다. 게다가 $\\vb x=(1,0,0)$일 때 $Q(\\vb x)=9$이다. 따라서 $\\vb x^T\\vb x=1$에서 $Q(\\vb x)$의 최댓값은 9이다. $Q(\\vb x)$의 최솟값을 구하기 위해 $$9x_1^2\\ge3x_1^2,\\qquad 4x_2^2\\ge3x_2^2$$ 임을 보면, $x_1^2+x_2^2+x_3^2=1$일 때마다 $$Q(\\vb x)\\ge3x_1^2+3x_2^2+3x_3^2=3\\left(x_1^2+x_2^2+x_3^2\\right)=3$$ 이다. 또 $x_1=0$, $x_2=0$, $x_3=1$일 때 $Q(\\vb x)=3$이다. 따라서 $\\vb x^T\\vb x=1$일 때 $Q(\\vb x)$의 최솟값은 3이다.  <span class=\"nqed\">■</span></p><p>예제 1에서 이차형식 $Q(\\vb x)$의 행렬의 고유값이 9, 4, 3이고, 가장 큰 고유값과 가장 작은 고유값이 각각 $Q(\\vb x)$의 (제약된) 최댓값과 최솟값과 같다는 것을 쉽게 알 수 있다. 앞으로 보듯이 임의의 이차형식에서도 같은 사실이 성립한다.</p>"
},
{
"note": "7.1-2",
"page": 11,
"kind": "Example",
"num": "2",
"title": "예제 2",
"html": "<p>$A=\\bmat{3&0\\\\0&7}$이고 $\\R^2$의 $\\vb x$에 대해 $Q(\\vb x)=\\vb x^TA\\vb x$라 하자. 그림 1은 $Q(\\vb x)$의 그래프를 보여 준다. 그림 2는 원기둥 안쪽에 있는 그래프 부분만 보여 준다. 원기둥과 곡면의 교선은 $z=Q(x_1,x_2)$이고 $x_1^2+x_2^2=1$인 점 $(x_1,x_2,z)$들의 집합이다. 이 점들의 “높이”가 $Q(\\vb x)$의 제약된 값이다. 기하적으로 제약 최적화 문제는 이 교선 위의 가장 높은 점과 가장 낮은 점을 찾는 것이다.</p><p>곡선 위의 가장 높은 두 점은 $x_1x_2$-평면에서 7만큼 위에 있으며, $x_1=0$, $x_2=\\pm1$인 곳에서 나타난다. 이 점들은 $A$의 고유값 7과 고유벡터 $\\vb x=(0,1)$, $-\\vb x=(0,-1)$에 대응한다. 마찬가지로 곡선 위의 가장 낮은 두 점은 $x_1x_2$-평면에서 3만큼 위에 있다. 이 점들은 고유값 3과 고유벡터 $(1,0)$, $(-1,0)$에 대응한다.  <span class=\"nqed\">■</span> <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> 그림 2의 교선 위의 모든 점은 $z$좌표가 3과 7 사이에 있고, 3과 7 사이의 임의의 수 $t$에 대해 $Q(\\vb x)=t$인 단위벡터 $\\vb x$가 있다. 다시 말해 $\\|\\vb x\\|=1$일 때 $\\vb x^TA\\vb x$가 가질 수 있는 값 전체의 집합은 닫힌구간 $3\\le t\\le7$이다.</p><p>임의의 대칭행렬 $A$에 대해 $\\|\\vb x\\|=1$일 때 $\\vb x^TA\\vb x$가 가질 수 있는 값 전체의 집합은 실수축 위의 닫힌구간임을 보일 수 있다. ($\\vb x^T\\vb x=1$에서 이차형식 $\\vb x^TA\\vb x$의 최댓값과 최솟값을 $M$과 $m$, 대응하는 단위 고유벡터를 $\\vb u_1$과 $\\vb u_n$이라 하자. 0과 1 사이의 수 $\\alpha$에 대해 $t=(1-\\alpha)m+\\alpha M$이라 하고 $\\vb x=\\sqrt{1-\\alpha}\\,\\vb u_n+\\sqrt\\alpha\\,\\vb u_1$이라 하자. 그러면 $\\vb x^T\\vb x=1$이고 $\\vb x^TA\\vb x=t$임을 보일 수 있다.)</p>"
},
{
"note": "7.1-2",
"page": 12,
"kind": "Theorem",
"num": "7.3",
"title": "정리 7.3",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$Q(\\vb x)=\\vb x^TA\\vb x$를 이차형식이라 하자. 여기서 $A$는 $n\\times n$ 대칭행렬이고 $\\vb x\\in\\R^n$이다. $A$의 고유값을 크기순으로 $\\lambda_n\\le\\cdots\\le\\lambda_2\\le\\lambda_1$이라 하자. 그러면 <ol class=\"paren\"><li>단위구면(unit sphere) 위의 모든 $\\vb x$(즉 $\\|\\vb x\\|=1$인 모든 $\\vb x$)에 대해 $\\lambda_n\\le Q(\\vb x)\\le\\lambda_1$이다.</li><li>단위구면 위에서 $A\\vb x=\\lambda_i\\vb x$인 모든 $\\vb x$에 대해 $Q(\\vb x)=\\lambda_i$이다.</li></ol></p></div><p><b class=\"nlab\">증명.</b> 1) $A$가 대칭이므로 $$A=UDU^T=U\\bmat{\\lambda_1&0&\\cdots&0\\\\0&\\lambda_2&\\cdots&0\\\\\\vdots&\\vdots&\\ddots&\\vdots\\\\0&0&\\cdots&\\lambda_n}U^T$$ 인 직교행렬 $U$가 있다. $U$와 $U^T$는 모두 직교행렬이므로 곱셈이 길이를 보존한다. 즉 $U^T\\vb x=\\vb y$이면 $\\|\\vb x\\|=\\|\\vb y\\|$이다. 따라서 $\\|\\vb x\\|=1$일 필요충분조건은 $\\|\\vb y\\|=1$이다. $$Q(\\vb x)=\\vb x^TA\\vb x=\\vb x^TUDU^T\\vb x=\\vb y^TD\\vb y=\\lambda_1y_1^2+\\lambda_2y_2^2+\\cdots+\\lambda_ny_n^2.$$ $\\|\\vb y\\|=1$이므로 $$Q(\\vb x)\\le\\lambda_1(y_1^2+y_2^2+\\cdots+y_n^2)=\\lambda_1$$ 이다. 마찬가지로 단위구면 위의 임의의 $\\vb x$에 대해 $\\lambda_n\\le Q(\\vb x)$이다.<br> 2) $A\\vb x=\\lambda_i\\vb x$이고 $\\|\\vb x\\|=1$이면 $Q(\\vb x)=\\vb x^TA\\vb x=\\lambda_i\\vb x^T\\vb x=\\lambda_i$이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "7.1-2",
"page": 12,
"kind": "Example",
"num": "3",
"title": "예제 3",
"html": "<p>$A=\\bmat{3&2&1\\\\2&3&1\\\\1&1&4}$라 하자. 제약조건 $\\vb x^T\\vb x=1$ 아래에서 이차형식 $\\vb x^TA\\vb x$의 최댓값을 구하고, 이 최댓값을 얻는 단위벡터를 구하라. <b class=\"nlab\">풀이.</b> 정리 7.3에 의해 구하려는 최댓값은 $A$의 가장 큰 고유값이다. 특성방정식은 $$0=-\\lambda^3+10\\lambda^2-27\\lambda+18=(6-\\lambda)(3-\\lambda)(1-\\lambda)$$ 로 나온다. 가장 큰 고유값은 6이다. $\\vb x^TA\\vb x$의 제약된 최댓값은 $\\vb x$가 $\\lambda=6$의 단위 고유벡터일 때 얻는다. $(A-6I)\\vb x=\\mathbf{0}$을 풀어 고유벡터 $\\bmat{1\\\\1\\\\1}$을 구한다. $\\vb u_1=\\bmat{1/\\sqrt3\\\\1/\\sqrt3\\\\1/\\sqrt3}$로 둔다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "7.1-2",
"page": 13,
"kind": "Theorem",
"num": "7.4",
"title": "정리 7.4",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$A$를 직교대각화 $A=UDU^T$를 가진 $n\\times n$ 대칭행렬이라 하자. 여기서 $D$의 대각성분은 $\\lambda_1\\ge\\lambda_2\\ge\\cdots\\ge\\lambda_n$이 되도록 놓여 있고, $U$의 열은 대응하는 단위 고유벡터 $\\vb u_1,\\dots,\\vb u_n$이다. 그러면 $k=2,\\dots,n$에 대해 제약조건 $$\\vb x^T\\vb x=1,\\qquad \\vb x^T\\vb u_1=0,\\qquad\\dots,\\qquad \\vb x^T\\vb u_{k-1}=0$$ 아래에서 $\\vb x^TA\\vb x$의 최댓값은 고유값 $\\lambda_k$이고, 이 최댓값은 $\\vb x=\\vb u_k$에서 얻는다.</p></div><p><b class=\"nlab\">증명.</b> $U$는 직교행렬이므로 곱셈이 길이를 보존한다. 즉 $\\vb x=U\\vb y$이면 $\\|\\vb x\\|=\\|\\vb y\\|$이다. 따라서 $\\|\\vb x\\|=1$일 필요충분조건은 $\\|\\vb y\\|=1$이다. $$\\vb x^TA\\vb x=\\vb x^TUDU^T\\vb x=\\vb y^TD\\vb y=\\lambda_1y_1^2+\\lambda_2y_2^2+\\cdots+\\lambda_ny_n^2.$$ $$0=\\vb x^T\\vb u_i=(U\\vb y)^TU\\vb e_i=\\vb y^T\\vb e_i=y_i,\\qquad i=1,\\dots,k-1.$$ 따라서 문제는 제약조건 $$\\|\\vb y\\|=1,\\qquad y_1=0,\\qquad\\dots,\\qquad y_{k-1}=0$$ 아래에서 $$\\lambda_1y_1^2+\\cdots+\\lambda_{k-1}y_{k-1}^2+\\lambda_ky_k^2+\\cdots+\\lambda_ny_n^2$$ 의 최댓값을 구하는 것과 같다. 최댓값은 $\\lambda_k$이고, $\\vb y=\\vb e_k$, 즉 $\\vb x=\\vb u_k$에서 얻는다.  <span class=\"nqed\">■</span></p><p>정리 7.4는 SVD 절에서 유용하다.</p>"
}
],
"7.3": [
{
"note": "7.3",
"page": 1,
"kind": "Section",
"num": "",
"title": "특이값 분해 (The Singular Value Decomposition, SVD)",
"html": "<p>대각화 정리들은 많은 흥미로운 응용에서 역할을 한다. 안타깝게도 모든 행렬을 $D$가 대각행렬인 $A=PDP^{-1}$로 인수분해할 수 있는 것은 아니다. 선형독립인 고유벡터들을 가진 행렬 $A$만 $A=PDP^{-1}$로 인수분해할 수 있고, 대칭행렬 $A$만 $A=PDP^T$로 인수분해할 수 있다. 그러나 $A=QDP^T$ 꼴의 인수분해는 <em>임의의</em> $m\\times n$ 행렬 $A$에 대해 가능하다! 이런 꼴의 특별한 인수분해를 <b>특이값 분해(singular value decomposition)</b>라 부르며, 응용 선형대수에서 가장 유용한 행렬 분해 가운데 하나이다.</p><p>특이값 분해는 보통의 대각화가 가진 다음 성질에 바탕을 두며, 이 성질은 직사각행렬에서도 흉내 낼 수 있다. 대칭행렬 $A$의 고유값의 절댓값은 $A$가 어떤 벡터들(고유벡터들)을 늘이거나 줄이는 정도를 잰다. $A\\vb x=\\lambda\\vb x$이고 $\\|\\vb x\\|=1$이면 $$\\tag{7.1}\n\\|A\\vb x\\|=\\|\\lambda\\vb x\\|=|\\lambda|\\|\\vb x\\|=|\\lambda|$$ 이다. $\\lambda_1$이 크기가 가장 큰 고유값이면, 대응하는 단위 고유벡터 $\\vb v_1$은 $A$의 늘이는 효과가 가장 큰 방향을 나타낸다. 즉 $\\|A\\vb x\\|$는 $\\vb x=\\vb v_1$일 때 최대가 되며, (7.1)에 의해 $\\|A\\vb v_1\\|=|\\lambda_1|$이다. $\\vb v_1$과 $|\\lambda_1|$에 대한 이 설명은 직사각행렬에도 대응하는 것이 있으며, 그것이 특이값 분해로 이어진다. 더 알아보기: <a href=\"https://angeloyeo.github.io/2019/08/01/SVD.html\" target=\"_blank\" rel=\"noopener\">https://angeloyeo.github.io/2019/08/01/SVD.html</a></p>"
},
{
"note": "7.3",
"page": 2,
"kind": "Example",
"num": "7.1",
"title": "예제 7.1",
"html": "<p>$A=\\bmat{4&11&14\\\\8&7&-2}$이면 선형변환 $\\vb x\\mapsto A\\vb x$는 $\\R^3$의 단위구면 $\\{\\vb x:\\|\\vb x\\|=1\\}$을 그림 1과 같이 $\\R^2$의 타원 위로 보낸다. 길이 $\\|A\\vb x\\|$를 최대로 하는 단위벡터 $\\vb x$를 구하고, 이 최대 길이를 계산하라. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> <b class=\"nlab\">풀이.</b> $\\|A\\vb x\\|^2$을 최대로 하는 $\\vb x$에서 $\\|A\\vb x\\|$도 최대가 된다. $$\\|A\\vb x\\|^2=(A\\vb x)^TA\\vb x=\\vb x^TA^TA\\vb x=\\vb x^T(A^TA)\\vb x.$$ 또 $(A^TA)^T=A^TA^{TT}=A^TA$이므로 $A^TA$는 대칭행렬이다. 따라서 이제 문제는 제약조건 $\\|\\vb x\\|=1$ 아래에서 이차형식 $\\vb x^T(A^TA)\\vb x$를 최대로 하는 것이다. 최댓값은 $A^TA$의 가장 큰 고유값 $\\lambda_1$이다. 또 최댓값은 $\\lambda_1$에 대응하는 $A^TA$의 단위 고유벡터에서 얻는다. 이 예제의 행렬에서 $$A^TA=\\bmat{4&8\\\\11&7\\\\14&-2}\\bmat{4&11&14\\\\8&7&-2}=\\bmat{80&100&40\\\\100&170&140\\\\40&140&200}.$$ $\\det(A^TA-\\lambda I)=(360-\\lambda)(90-\\lambda)(0-\\lambda)$이므로 $A^TA$의 고유값은 $\\lambda_1=360$, $\\lambda_2=90$, $\\lambda_3=0$이다. 대응하는 단위 고유벡터는 각각 $$\\vb v_1=\\frac13\\bmat{1\\\\2\\\\2},\\qquad \\vb v_2=\\frac13\\bmat{-2\\\\-1\\\\2},\\qquad \\vb v_3=\\frac13\\bmat{2\\\\-2\\\\1}$$ 이다. $\\|A\\vb x\\|^2$의 최댓값은 360이며, $\\vb x$가 단위벡터 $\\vb v_1$일 때 얻는다. 벡터 $A\\vb v_1$은 그림 1의 타원에서 원점으로부터 가장 먼 점이다. $\\|\\vb x\\|=1$일 때 $\\|A\\vb x\\|$의 최댓값은 $\\|A\\vb v_1\\|=\\sqrt{360}=6\\sqrt{10}$이다.  <span class=\"nqed\">■</span></p><p>예제 7.1은 $\\R^3$의 단위구면에 대한 $A$의 효과가 이차형식 $\\vb x^T(A^TA)\\vb x$와 관련이 있음을 시사한다. 사실 앞으로 보듯이 변환 $\\vb x\\mapsto A\\vb x$의 기하적 행동 전체가 이 이차형식에 담겨 있다.</p>"
},
{
"note": "7.3",
"page": 3,
"kind": "Section",
"num": "",
"title": "$m\\times n$ 행렬의 특이값 (The Singular Values of an $m\\times n$ Matrix)",
"html": "<p>$A$를 $m\\times n$ 행렬이라 하자. 그러면 $A^TA$는 대칭이고 직교대각화할 수 있다. $\\{\\vb v_1,\\dots,\\vb v_n\\}$을 $A^TA$의 고유벡터들로 이루어진 $\\R^n$의 정규직교기저라 하고, $\\lambda_1,\\dots,\\lambda_n$을 그에 대응하는 $A^TA$의 고유값이라 하자. 그러면 $1\\le i\\le n$에 대해 $$\\tag{7.2}\n\\begin{aligned}\n\\|A\\vb v_i\\|^2&=(A\\vb v_i)^TA\\vb v_i=\\vb v_i^TA^TA\\vb v_i\\\\\n&=\\vb v_i^T(\\lambda_i\\vb v_i)\\qquad(\\vb v_i\\text{가 }A^TA\\text{의 고유벡터이므로})\\\\\n&=\\lambda_i\\qquad(\\vb v_i\\text{가 단위벡터이므로})\n\\end{aligned}$$ 이다. 따라서 $A^TA$의 고유값은 모두 음이 아니다. 필요하면 번호를 다시 매겨서 고유값들이 $$\\lambda_1\\ge\\lambda_2\\ge\\cdots\\ge\\lambda_n\\ge0$$ 이 되도록 놓여 있다고 가정할 수 있다. $A$의 <b>특이값(singular values)</b>은 $A^TA$의 고유값들의 제곱근으로, $\\sigma_1,\\dots,\\sigma_n$으로 나타내며 감소하는 순서로 놓는다. 즉 $1\\le i\\le n$에 대해 $\\sigma_i=\\sqrt{\\lambda_i}$이다. 식 (7.2)에 의해 $A$의 특이값은 벡터 $A\\vb v_1,\\dots,A\\vb v_n$의 길이이다.</p>"
},
{
"note": "7.3",
"page": 3,
"kind": "Example",
"num": "7.2",
"title": "예제 7.2",
"html": "<p>$A$를 예제 7.1의 행렬이라 하자. $A^TA$의 고유값이 360, 90, 0이므로 $A$의 특이값은 $$\\sigma_1=\\sqrt{360}=6\\sqrt{10},\\qquad \\sigma_2=\\sqrt{90}=3\\sqrt{10},\\qquad \\sigma_3=0$$ 이다. 예제 7.1에서 $A$의 첫 번째 특이값은 모든 단위벡터에 대한 $\\|A\\vb x\\|$의 최댓값이고, 그 최댓값은 단위 고유벡터 $\\vb v_1$에서 얻는다. $A$의 두 번째 특이값은 $\\vb v_1$과 직교하는 모든 단위벡터에 대한 $\\|A\\vb x\\|$의 최댓값이고, 그 최댓값은 두 번째 단위 고유벡터 $\\vb v_2$에서 얻는다. 예제 7.1의 $\\vb v_2$에 대해 $$A\\vb v_2=\\frac13\\bmat{4&11&14\\\\8&7&-2}\\bmat{-2\\\\-1\\\\2}=\\bmat{3\\\\-9}$$ 이다. 이 점은 그림 1의 타원의 단축 위에 있고, $A\\vb v_1$은 장축 위에 있다. $A$의 처음 두 특이값은 타원의 장반축과 단반축의 길이이다.  <span class=\"nqed\">■</span></p><p>오른쪽 그림(그림 1의 타원)에서 $A\\vb v_1$과 $A\\vb v_2$가 직교하는 것은 우연이 아니다. 다음 정리가 이를 보여 준다.</p>"
},
{
"note": "7.3",
"page": 4,
"kind": "Theorem",
"num": "7.1",
"title": "정리 7.1",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\{\\vb v_1,\\dots,\\vb v_n\\}$이 $A^TA$의 고유벡터들로 이루어진 $\\R^n$의 정규직교기저이고, 대응하는 $A^TA$의 고유값들이 $\\lambda_1\\ge\\lambda_2\\ge\\cdots\\ge\\lambda_n$이 되도록 놓여 있으며, $A$가 0이 아닌 특이값을 $r$개 가진다고 하자. 그러면 $\\{A\\vb v_1,\\dots,A\\vb v_r\\}$은 $\\Col A$의 직교기저이고, $\\rank A=r$이다.</p></div><p><b class=\"nlab\">증명.</b> $i\\ne j$이면 $\\vb v_i$와 $\\lambda_j\\vb v_j$가 직교하므로 $$(A\\vb v_i)^T(A\\vb v_j)=\\vb v_i^TA^TA\\vb v_j=\\vb v_i^T(\\lambda_j\\vb v_j)=0$$ 이다. 따라서 $\\{A\\vb v_1,\\dots,A\\vb v_n\\}$은 직교집합이다. 또 벡터 $A\\vb v_1,\\dots,A\\vb v_n$의 길이는 $A$의 특이값이고 0이 아닌 특이값이 $r$개이므로, $A\\vb v_i\\ne\\mathbf{0}$일 필요충분조건은 $1\\le i\\le r$이다. 따라서 $A\\vb v_1,\\dots,A\\vb v_r$은 선형독립인 벡터들이고 $\\Col A$에 속한다. 마지막으로 $\\Col A$의 임의의 $\\vb y$, 예를 들어 $\\vb y=A\\vb x$에 대해 $\\vb x=c_1\\vb v_1+\\cdots+c_n\\vb v_n$이라 쓸 수 있고 $$\\begin{aligned}\n\\vb y&=A\\vb x=c_1A\\vb v_1+\\cdots+c_rA\\vb v_r+c_{r+1}A\\vb v_{r+1}+\\cdots+c_nA\\vb v_n\\\\\n&=c_1A\\vb v_1+\\cdots+c_rA\\vb v_r+\\mathbf{0}+\\cdots+\\mathbf{0}\n\\end{aligned}$$ 이다. 따라서 $\\vb y$는 $\\Span\\{A\\vb v_1,\\dots,A\\vb v_r\\}$에 속하고, 이는 $\\{A\\vb v_1,\\dots,A\\vb v_r\\}$이 $\\Col A$의 (직교)기저임을 보여 준다. 그러므로 $\\rank A=\\dim\\Col A=r$이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "7.3",
"page": 5,
"kind": "Section",
"num": "",
"title": "특이값 분해 (The Singular Value Decomposition)",
"html": "<p>$A$의 분해에는 다음 꼴의 $m\\times n$ “대각”행렬 $\\Sigma$가 쓰인다. $$\\tag{7.3}\n\\Sigma=\\bmat{D&0\\\\0&0}\\begin{array}{l}\\leftarrow r\\text{개의 행}\\\\\\leftarrow m-r\\text{개의 행}\\end{array}$$ 여기서 $D$는 $m$과 $n$ 중 작은 것을 넘지 않는 어떤 $r$에 대한 $r\\times r$ 대각행렬이다. ($r$이 $m$ 또는 $n$, 또는 둘 다와 같으면 영행렬 블록 일부나 전부가 나타나지 않는다.)</p>"
},
{
"note": "7.3",
"page": 5,
"kind": "Theorem",
"num": "7.2",
"title": "정리 7.2: 특이값 분해 (The Singular Value Decomposition)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$A$를 계수(rank)가 $r$인 $m\\times n$ 행렬이라 하자. 그러면 $D$의 대각성분이 $A$의 처음 $r$개 특이값 $\\sigma_1\\ge\\sigma_2\\ge\\cdots\\ge\\sigma_r&gt;0$인 (7.3) 꼴의 $m\\times n$ 행렬 $\\Sigma$가 존재하고, $$A=U\\Sigma V^T$$ 를 만족하는 $m\\times m$ 직교행렬 $U$와 $n\\times n$ 직교행렬 $V$가 존재한다.</p></div><p><b class=\"nlab\">증명.</b> $\\lambda_i$와 $\\vb v_i$를 정리 7.1에서처럼 잡으면 $\\{A\\vb v_1,\\dots,A\\vb v_r\\}$은 $\\Col A$의 직교기저이다. 각 $A\\vb v_i$를 정규화해 정규직교기저 $\\{\\vb u_1,\\dots,\\vb u_r\\}$을 얻는다. 여기서 $$\\vb u_i=\\frac{1}{\\|A\\vb v_i\\|}A\\vb v_i=\\frac1{\\sigma_i}A\\vb v_i$$ 이고 $$\\tag{7.4}\nA\\vb v_i=\\sigma_i\\vb u_i\\qquad(1\\le i\\le r)$$ 이다. 이제 $\\{\\vb u_1,\\dots,\\vb u_r\\}$을 $\\R^m$의 정규직교기저 $\\{\\vb u_1,\\dots,\\vb u_m\\}$으로 확장하고 $$U=[\\vb u_1\\ \\vb u_2\\ \\cdots\\ \\vb u_m],\\qquad V=[\\vb v_1\\ \\vb v_2\\ \\cdots\\ \\vb v_n]$$ 이라 하자. 만든 방법에 의해 $U$와 $V$는 직교행렬이다. 또 (7.4)에서 $$AV=[A\\vb v_1\\ \\cdots\\ A\\vb v_r\\ \\mathbf{0}\\ \\cdots\\ \\mathbf{0}]=[\\sigma_1\\vb u_1\\ \\cdots\\ \\sigma_r\\vb u_r\\ \\mathbf{0}\\ \\cdots\\ \\mathbf{0}]$$ 이다. 대각성분이 $\\sigma_1,\\dots,\\sigma_r$인 대각행렬을 $D$라 하고, $\\Sigma$를 위의 (7.3)과 같이 잡자. 그러면 $$U\\Sigma=[\\vb u_1\\ \\vb u_2\\ \\cdots\\ \\vb u_m]\\bmat{\\sigma_1&&&&0\\\\&\\sigma_2&&&\\\\&&\\ddots&&\\\\&&&\\sigma_r&\\\\0&&&&0}=[\\sigma_1\\vb u_1\\ \\cdots\\ \\sigma_r\\vb u_r\\ \\mathbf{0}\\ \\cdots\\ \\mathbf{0}]=AV$$ 이다. $V$는 직교행렬이므로 $U\\Sigma V^T=AVV^T=A$이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "7.3",
"page": 6,
"kind": "Example",
"num": "7.3",
"title": "예제 7.3",
"html": "<p>예제 7.1과 7.2의 결과를 이용해 $A=\\bmat{4&11&14\\\\8&7&-2}$의 특이값 분해를 만들어라. <b class=\"nlab\">풀이.</b> 만드는 과정은 세 단계로 나눌 수 있다. <ul><li><b>1단계. $A^TA$의 직교대각화를 구한다.</b></li><li><b>2단계. $V$와 $\\Sigma$를 정한다.</b> $$V=[\\vb v_1\\ \\vb v_2\\ \\vb v_3]=\\bmat{1/3&-2/3&2/3\\\\2/3&-1/3&-2/3\\\\2/3&2/3&1/3},$$ $$D=\\bmat{6\\sqrt{10}&0\\\\0&3\\sqrt{10}},\\qquad \\Sigma=\\bmat{6\\sqrt{10}&0&0\\\\0&3\\sqrt{10}&0}.$$</li><li><b>3단계. $U$를 만든다.</b> $$\\vb u_1=\\frac1{\\sigma_1}A\\vb v_1=\\bmat{3/\\sqrt{10}\\\\1/\\sqrt{10}},\\qquad \\vb u_2=\\frac1{\\sigma_2}A\\vb v_2=\\bmat{1/\\sqrt{10}\\\\-3/\\sqrt{10}}.$$ $A$의 특이값 분해는 $$A=\\bmat{3/\\sqrt{10}&1/\\sqrt{10}\\\\1/\\sqrt{10}&-3/\\sqrt{10}}\\bmat{6\\sqrt{10}&0&0\\\\0&3\\sqrt{10}&0}\\bmat{1/3&2/3&2/3\\\\-2/3&-1/3&2/3\\\\2/3&-2/3&1/3}$$ 이다.</li></ul></p>"
},
{
"note": "7.3",
"page": 6,
"kind": "Example",
"num": "7.4",
"title": "예제 7.4",
"html": "<p>이 $A$는 열이 하나뿐이다: 계수 $r=1$. 그러면 $\\Sigma$에는 $\\sigma_1=3$만 있다. $$\\text{SVD}\\qquad A=\\bmat{-1\\\\2\\\\2}=\\bmat{-1/3&2/3&2/3\\\\2/3&-1/3&2/3\\\\2/3&2/3&-1/3}\\bmat{3\\\\0\\\\0}\\bmat{1}^T=U_{3\\times3}\\Sigma_{3\\times1}V^T_{1\\times1}.$$</p><p>$U$와 $V$가 직교행렬이고 $\\Sigma$가 (7.3)과 같으며 $D$의 대각성분이 양수인 인수분해 $A=U\\Sigma V^T$를 $A$의 <b>특이값 분해(singular value decomposition, SVD)</b>라 한다. 행렬 $U$와 $V$는 $A$에 의해 유일하게 정해지지 않지만, $\\Sigma$의 대각성분은 반드시 $A$의 특이값이다. (왜 그런가?) 이런 분해에서 $U$의 열을 $A$의 <b>왼쪽 특이벡터(left singular vectors)</b>, $V$의 열을 $A$의 <b>오른쪽 특이벡터(right singular vectors)</b>라 한다.</p>"
},
{
"note": "7.3",
"page": 7,
"kind": "Remark",
"num": "7.1",
"title": "참고 7.1 (Remark 7.1)",
"html": "<p>양의 정부호 행렬에서는 $\\Sigma$가 $\\Lambda$이고 $U\\Sigma V^T$는 $Q\\Lambda Q^T$와 같다. 다른 대칭행렬에서는 $\\Lambda$의 음의 고유값이 $\\Sigma$에서 양수가 된다. $$A=\\bmat{2&0\\\\0&1}=\\bmat{\\vb e_1&\\vb e_2}\\bmat{2&0\\\\0&1}\\bmat{\\vb e_1&\\vb e_2}^T,$$ $$A=\\bmat{-2&0\\\\0&1}=\\bmat{-\\vb e_1&\\vb e_2}\\bmat{2&0\\\\0&1}\\bmat{\\vb e_1&\\vb e_2}^T.$$</p>"
},
{
"note": "7.3",
"page": 7,
"kind": "Remark",
"num": "7.2",
"title": "참고 7.2 (Remark 7.2)",
"html": "<p>$AA^T$와 $A^TA$의 고유벡터들이 $U$와 $V$의 열에 들어가야 한다. $$AA^T=(U\\Sigma V^T)(V\\Sigma^TU^T)=U\\Sigma\\Sigma^TU^T\\qquad\\text{그리고 마찬가지로}\\qquad A^TA=V\\Sigma^T\\Sigma V^T.$$ $U$는 $AA^T$의 고유벡터 행렬이어야 한다. 가운데 고유값 행렬은 $\\Sigma\\Sigma^T$로, 대각선에 $\\sigma_1^2,\\sigma_2^2,\\dots,\\sigma_r^2$이 있는 $m\\times m$ 행렬이다. $A^TA=V\\Sigma^T\\Sigma V^T$에서 $V$는 $A^TA$의 고유벡터 행렬이어야 한다. 대각행렬 $\\Sigma^T\\Sigma$는 같은 $\\sigma_1^2,\\sigma_2^2,\\dots,\\sigma_r^2$을 가지지만 $n\\times n$이다.</p>"
},
{
"note": "7.3",
"page": 7,
"kind": "Remark",
"num": "7.3",
"title": "참고 7.3 (Remark 7.3)",
"html": "<p>(7.4)에 $A^T$를 곱하면 $$\\tag{7.5}\nA^T\\vb u_i=\\sigma_i\\vb v_i\\quad\\text{그리고}\\quad \\|A^T\\vb u_i\\|=\\sigma_i\\qquad(1\\le i\\le r)$$ 을 얻는다.</p>"
},
{
"note": "7.3",
"page": 7,
"kind": "Example",
"num": "7.5",
"title": "예제 7.5",
"html": "<p>$A=\\bmat{-1&1&0\\\\0&-1&1}$의 특이값 분해를 만들어라. <b class=\"nlab\">풀이.</b> $AA^T=\\bmat{2&-1\\\\-1&2}$이고 $\\lambda_1=3$, $\\lambda_2=1$($\\sigma_1=\\sqrt3$, $\\sigma_2=1$)이다. $$\\vb u_1=\\frac1{\\sqrt2}\\bmat{-1\\\\1},\\qquad \\vb u_2=\\frac1{\\sqrt2}\\bmat{1\\\\1}.$$ (7.5)에 의해 $$\\vb v_1=\\frac1{\\sigma_1}A^T\\vb u_1=\\frac1{\\sqrt3}\\bmat{-1&0\\\\1&-1\\\\0&1}\\frac1{\\sqrt2}\\bmat{-1\\\\1}=\\frac1{\\sqrt6}\\bmat{1\\\\-2\\\\1},$$ $$\\vb v_2=\\frac1{\\sigma_2}A^T\\vb u_2=\\bmat{-1&0\\\\1&-1\\\\0&1}\\frac1{\\sqrt2}\\bmat{1\\\\1}=\\frac1{\\sqrt2}\\bmat{-1\\\\0\\\\1}.$$ $\\vb v_3$는 $\\vb v_1$과 $\\vb v_2$ 모두와 직교하므로 $\\vb v_3=\\frac1{\\sqrt3}\\bmat{1&1&1}^T$를 얻을 수 있다. 마지막으로 $$A=\\bmat{-1&1&0\\\\0&-1&1}=U\\Sigma V^T=\\bmat{-1/\\sqrt2&1/\\sqrt2\\\\1/\\sqrt2&1/\\sqrt2}\\bmat{\\sqrt3&0&0\\\\0&1&0}\\bmat{1/\\sqrt6&-2/\\sqrt6&1/\\sqrt6\\\\-1/\\sqrt2&0&1/\\sqrt2\\\\1/\\sqrt3&1/\\sqrt3&1/\\sqrt3}.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "7.3",
"page": 8,
"kind": "Remark",
"num": "7.4",
"title": "참고 7.4 (Remark 7.4)",
"html": "<p>$U$와 $V$는 네 가지 기본 부분공간 모두의 정규직교기저를 준다. <ul><li>정리 7.1에 의해 $\\{\\vb u_1,\\dots,\\vb u_r\\}$은 $\\Col A$의 정규직교기저이다.</li><li>$(\\Col A)^\\perp=\\Nul A^T$이므로 $\\{\\vb u_{r+1},\\dots,\\vb u_m\\}$은 $\\Nul A^T$의 정규직교기저이다.</li><li>(7.5)와 기저 정리(Basis Theorem)에 의해 $\\{\\vb v_1,\\dots,\\vb v_r\\}$은 $\\Row A$의 정규직교기저이다.</li><li>$(\\Row A)^\\perp=\\Nul A$이므로 $\\{\\vb v_{r+1},\\dots,\\vb v_n\\}$은 $\\Nul A$의 정규직교기저이다.</li></ul> 그림 2는 위의 참고들을 요약한다. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p></p>"
},
{
"note": "7.3",
"page": 8,
"kind": "Example",
"num": "7.6",
"title": "예제 7.6",
"html": "<p>$A=\\bmat{4&3\\\\8&6}$의 특이값 분해를 구하라. <b class=\"nlab\">풀이.</b> $A^TA=\\bmat{80&60\\\\60&45}$이고 $\\rank A=1$이므로 $A^TA$의 고유값은 $\\lambda=0,\\ (80+45)$이다. $\\rank A=1$이므로 $\\vb v_1$은 $\\Row A$의 정규직교기저이고 $\\vb u_1$은 $\\Col A$의 정규직교기저이다. $$\\vb v_1=\\frac1{10}\\bmat{8\\\\6},\\qquad \\vb v_2=\\frac1{10}\\bmat{6\\\\-8},\\qquad \\vb u_1=\\frac1{\\sqrt5}\\bmat{1\\\\2}=A\\vb v_1/\\sigma_1,\\qquad \\vb u_2=\\frac1{\\sqrt5}\\bmat{2\\\\-1}.$$ 마지막으로 $$A=\\bmat{4&3\\\\8&6}=U\\Sigma V^T=\\bmat{1/\\sqrt5&2/\\sqrt5\\\\2/\\sqrt5&-1/\\sqrt5}\\bmat{\\sqrt{125}&0\\\\0&0}\\bmat{0.8&0.6\\\\0.6&-0.8}.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "7.3",
"page": 9,
"kind": "Example",
"num": "7.7",
"title": "예제 7.7",
"html": "<p>$A=\\bmat{1&-1\\\\-2&2\\\\2&-2}$의 특이값 분해를 구하라. <b class=\"nlab\">풀이.</b> $A^TA=\\bmat{9&-9\\\\-9&9}$이고 $\\rank A=1$이므로 $A^TA$의 고유값은 0과 $18(=9+9)$이다. $\\rank A=1$이므로 $\\vb v_1$은 $\\Row A$의 정규직교기저이다. $$\\vb v_1=\\frac1{\\sqrt2}\\bmat{1\\\\-1},\\qquad \\vb v_2=\\frac1{\\sqrt2}\\bmat{1\\\\1}.$$ $\\vb u_1$은 $\\Col A$의 정규직교기저이므로 $$\\vb u_1=\\frac13\\bmat{1\\\\-2\\\\2}=A\\vb v_1/\\sigma_1.$$ $\\vb u_1$과 직교하는 서로 직교하는 단위벡터 $\\vb u_2$와 $\\vb u_3$가 필요하다. $\\vb u_1^T\\vb x=0$의 해집합의 기저는 $$\\vb w_1=\\bmat{2\\\\1\\\\0},\\qquad \\vb w_2=\\bmat{-2\\\\0\\\\1}$$ 이다. $\\vb w_1,\\vb w_2$에 (정규화를 포함한) 그람-슈미트 과정을 적용하면 $$\\vb u_2=\\frac1{\\sqrt5}\\bmat{2\\\\1\\\\0},\\qquad \\vb u_3=\\vb w_2-\\frac{\\vb w_2^T\\vb w_1}{\\vb w_1^T\\vb w_1}\\vb w_1=\\vb w_2+\\frac45\\vb w_1=\\frac15\\bmat{-2\\\\4\\\\5},\\qquad \\vb u_3'=\\frac1{\\sqrt{45}}\\bmat{-2\\\\4\\\\5}$$ 을 얻는다. 마지막으로 $$A=\\bmat{1&-1\\\\-2&2\\\\2&-2}=U\\Sigma V^T=\\bmat{1/3&2/\\sqrt5&-2/\\sqrt{45}\\\\-2/3&1/\\sqrt5&4/\\sqrt{45}\\\\2/3&0&5/\\sqrt{45}}\\bmat{3\\sqrt2&0\\\\0&0\\\\0&0}\\bmat{1/\\sqrt2&-1/\\sqrt2\\\\1/\\sqrt2&1/\\sqrt2}.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "7.3",
"page": 10,
"kind": "Section",
"num": "",
"title": "SVD의 응용 (Application of the SVD)",
"html": "<p><b>1. 영상 처리(Image processing).</b> 인공위성이 사진을 찍어 지구로 보내려 한다고 하자. 사진은 $1000\\times1000$개의 “화소(pixel)”, 즉 각각 색이 정해진 작은 정사각형 백만 개로 이루어져 있을 수 있다. 색을 부호로 바꾸어 수 1,000,000개를 보낼 수 있다. 그보다는 $1000\\times1000$ 행렬 안의 핵심 정보를 찾아 그것만 보내는 편이 낫다. SVD를 안다고 하자. 열쇠는 ($\\Sigma$ 안의) 특이값에 있다. 보통 어떤 $\\sigma$들은 크고 나머지는 매우 작다. 20개를 남기고 980개를 버리면, $U$와 $V$에서 대응하는 20개 열만 보내면 된다. 나머지 980개 열은 $U\\Sigma V^T$에서 무시되는 작은 $\\sigma$들과 곱해진다. 행렬 곱셈을 열 곱하기 행으로 할 수 있다. $$A=U\\Sigma V^T=\\sigma_1\\vb u_1\\vb v_1^T+\\sigma_2\\vb u_2\\vb v_2^T+\\cdots+\\sigma_r\\vb u_r\\vb v_r^T.$$ 이 행렬은 계수가 1인 행렬 $r$개의 합이다. 20개 항만 남기면 백만 개 대신 20 곱하기 2000개의 수를 보낸다(25 대 1 압축). 특이값을 점점 더 많이 포함할수록 사진은 정말 놀랍게 선명해진다. 아래 그림을 보라. 더 알아보기: <a href=\"https://angeloyeo.github.io/2019/08/01/SVD.html\" target=\"_blank\" rel=\"noopener\">https://angeloyeo.github.io/2019/08/01/SVD.html</a> <p class=\"nfig\">그림(원본 p.10): 같은 흑백 사진을 특이값 개수를 늘려 가며 근사한 그림 여러 장(원본 전체 계수부터 적은 수의 특이값만 남긴 근사까지). 특이값을 적게 남기면 흐릿하고, 많이 남길수록 원본에 가까워진다.</p> 더 알아보기: Gilbert Strang의 강의와 “SVD 특이값 분해”.</p>"
}
],
"8.1-2": [
{
"note": "8.1-2",
"page": 1,
"kind": "Section",
"num": "",
"title": "벡터곱 (Vector Product)",
"html": ""
},
{
"note": "8.1-2",
"page": 1,
"kind": "Section",
"num": "",
"title": "외적 (Outer Product, Cross Product)",
"html": "<p>영벡터가 아닌 두 벡터 $\\vb a=[a_1\\ a_2\\ a_3]$와 $\\vb b=[b_1\\ b_2\\ b_3]$가 주어졌을 때, $\\vb a$와 $\\vb b$에 모두 수직인 영벡터가 아닌 벡터 $\\vb v$를 찾을 수 있으면 매우 유용하다. $\\vb v=[v_1\\ v_2\\ v_3]$가 그런 벡터이면 $\\vb a\\cdot\\vb v=0$이고 $\\vb b\\cdot\\vb v=0$이므로 $$\\begin{aligned}\na_1v_1+a_2v_2+a_3v_3&=0\\qquad(8.1)\\\\\nb_1v_1+b_2v_2+b_3v_3&=0.\\qquad(8.2)\n\\end{aligned}$$ 이다. $v_3$를 소거하기 위해 (8.1)에 $b_3$를, (8.2)에 $a_3$를 곱해 뺀다. $$\\tag{8.3}\n(a_1b_3-a_3b_1)v_1+(a_2b_3-a_3b_2)v_2=0.$$ 식 (8.3)은 $pv_1+qv_2=0$ 꼴이며, 분명한 해 하나는 $v_1=q$, $v_2=-p$이다. 따라서 (8.3)의 해 하나는 $$v_1=a_2b_3-a_3b_2,\\qquad v_2=a_3b_1-a_1b_3$$ 이다. 이 값들을 (8.1)과 (8.2)에 대입하면 $$v_3=a_1b_2-a_2b_1$$ 을 얻는다. 이는 $\\vb a$와 $\\vb b$에 모두 수직인 벡터가 $$\\vb v=[v_1\\ v_2\\ v_3]=[a_2b_3-a_3b_2\\ \\ a_3b_1-a_1b_3\\ \\ a_1b_2-a_2b_1]$$ 라는 뜻이다. 이렇게 얻은 벡터를 $\\vb a$와 $\\vb b$의 <b>외적(cross product)</b>이라 하고 $\\vb a\\times\\vb b$로 나타낸다(“a 크로스 b”라고 읽는다).</p>"
},
{
"note": "8.1-2",
"page": 2,
"kind": "Definition",
"num": "8.1",
"title": "정의 8.1: 벡터의 외적 (Cross Product, Outer Product of Vectors)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>$\\vb a=[a_1\\ a_2\\ a_3]$, $\\vb b=[b_1\\ b_2\\ b_3]$이면 $\\vb a$와 $\\vb b$의 <b>외적(cross product, outer product)</b>은 다음 벡터이다. $$\\tag{8.4}\n\\vb v=\\vb a\\times\\vb b=[a_2b_3-a_3b_2\\ \\ a_3b_1-a_1b_3\\ \\ a_1b_2-a_2b_1].$$</p></div><p>두 벡터 $\\vb a$와 $\\vb b$의 외적 $\\vb a\\times\\vb b$는 내적과 달리 <em>벡터</em>라는 점에 주목하자. 이런 이유로 <b>벡터곱(vector product)</b>이라고도 부른다. $\\vb a\\times\\vb b$는 $\\vb a$와 $\\vb b$가 <em>3차원</em> 벡터일 때에만 정의된다는 점에 주의하자. 참고: <a href=\"https://www.geogebra.org/m/RrDv9Wea\" target=\"_blank\" rel=\"noopener\">https://www.geogebra.org/m/RrDv9Wea</a></p><p><b>(8.4)를 기억하는 방법.</b> 2차와 3차 행렬식을 알고 있다면 (8.4)를 다음과 같이 쓸 수 있음을 알 것이다. $$(8.4^*)\\qquad v_1=\\begin{vmatrix}a_2&a_3\\\\b_2&b_3\\end{vmatrix},\\qquad v_2=-\\begin{vmatrix}a_1&a_3\\\\b_1&b_3\\end{vmatrix},\\qquad v_3=\\begin{vmatrix}a_1&a_2\\\\b_1&b_2\\end{vmatrix}$$ 그리고 $\\vb v=v_1\\vb i+v_2\\vb j+v_3\\vb k$는 다음 기호 행렬식을 첫 행으로 전개한 것이다. (첫 행이 수가 아니라 벡터로 이루어져 있으므로 “기호(symbolic)” 행렬식이라 부른다.) $$(8.4^{**})\\qquad \\vb v=\\vb a\\times\\vb b=\\begin{vmatrix}\\vb i&\\vb j&\\vb k\\\\a_1&a_2&a_3\\\\b_1&b_2&b_3\\end{vmatrix}=\\begin{vmatrix}a_2&a_3\\\\b_2&b_3\\end{vmatrix}\\vb i-\\begin{vmatrix}a_1&a_3\\\\b_1&b_3\\end{vmatrix}\\vb j+\\begin{vmatrix}a_1&a_2\\\\b_1&b_2\\end{vmatrix}\\vb k.$$</p>"
},
{
"note": "8.1-2",
"page": 2,
"kind": "Example",
"num": "8.1",
"title": "예제 8.1",
"html": "<p><b>외적.</b> $\\vb a=[3\\ 0\\ 0]$과 $\\vb b=[1\\ 1\\ 0]$의 외적 $\\vb v=\\vb a\\times\\vb b$를 (8.4)로 구하면 $$v_1=0\\cdot0-0\\cdot1=0,\\qquad v_2=-(3\\cdot0-0\\cdot1)=0,\\qquad v_3=3\\cdot1-0\\cdot1=3$$ 이다. 이를 $(8.4^{**})$로 확인하자. $$\\vb v=\\vb a\\times\\vb b=\\begin{vmatrix}\\vb i&\\vb j&\\vb k\\\\3&0&0\\\\1&1&0\\end{vmatrix}=\\begin{vmatrix}0&0\\\\1&0\\end{vmatrix}\\vb i-\\begin{vmatrix}3&0\\\\1&0\\end{vmatrix}\\vb j+\\begin{vmatrix}3&0\\\\1&1\\end{vmatrix}\\vb k=3\\vb k=[0\\ 0\\ 3].$$ 이 간단한 경우에서 결과를 확인하려면 $\\vb a$, $\\vb b$, $\\vb v$를 그려 보라. $xy$-평면의 두 벡터의 벡터곱은 항상 $z$축과 평행하다(또는 영벡터이다)는 것이 보이는가?</p>"
},
{
"note": "8.1-2",
"page": 3,
"kind": "Example",
"num": "8.2",
"title": "예제 8.2",
"html": "<p>$\\R^3$의 임의의 벡터 $\\vb a$에 대해 $\\vb a\\times\\vb a=\\mathbf{0}$임을 보여라. <b class=\"nlab\">풀이.</b> $\\vb a=[a_1\\ a_2\\ a_3]$이면 $$\\begin{aligned}\n\\vb a\\times\\vb a&=\\begin{vmatrix}\\vb i&\\vb j&\\vb k\\\\a_1&a_2&a_3\\\\a_1&a_2&a_3\\end{vmatrix}\\\\\n&=(a_2a_3-a_3a_2)\\vb i-(a_1a_3-a_3a_1)\\vb j+(a_1a_2-a_2a_1)\\vb k\\\\\n&=0\\vb i-0\\vb j+0\\vb k=\\mathbf{0}.\n\\end{aligned}$$ <span class=\"nqed\">■</span></p><p>외적 $\\vb a\\times\\vb b$는 $\\vb a$와 $\\vb b$에 모두 수직이 되도록 만든 것이다. 이것은 외적의 가장 중요한 성질 가운데 하나이므로, 다음 정리에서 강조하고 정식으로 증명하자.</p>"
},
{
"note": "8.1-2",
"page": 3,
"kind": "Theorem",
"num": "8.1",
"title": "정리 8.1",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>벡터 $\\vb a\\times\\vb b$는 $\\vb a$와 $\\vb b$에 모두 직교한다.</p></div><p><b class=\"nlab\">증명.</b> $\\vb a\\times\\vb b$가 $\\vb a$와 직교함을 보이기 위해 둘의 내적을 다음과 같이 계산한다. $$(\\vb a\\times\\vb b)\\cdot\\vb a=\\begin{vmatrix}a_2&a_3\\\\b_2&b_3\\end{vmatrix}a_1-\\begin{vmatrix}a_1&a_3\\\\b_1&b_3\\end{vmatrix}a_2+\\begin{vmatrix}a_1&a_2\\\\b_1&b_2\\end{vmatrix}a_3\n=\\begin{vmatrix}a_1&a_2&a_3\\\\a_1&a_2&a_3\\\\b_1&b_2&b_3\\end{vmatrix}=0.$$ 비슷한 계산으로 $(\\vb a\\times\\vb b)\\cdot\\vb b=0$임을 보일 수 있다. 따라서 $\\vb a\\times\\vb b$는 $\\vb a$와 $\\vb b$에 모두 직교한다.  <span class=\"nqed\">■</span></p><p>$\\vb a$와 $\\vb b$를 (오른쪽 그림처럼) 시작점이 같은 유향 선분으로 나타내면, 정리 8.1은 외적 $\\vb a\\times\\vb b$가 $\\vb a$와 $\\vb b$를 지나는 평면에 수직인 방향을 가리킨다는 뜻이다. $\\vb a\\times\\vb b$의 방향은 <b>오른손 법칙(right-hand rule)</b>으로 정해진다: 오른손 손가락을 $\\vb a$에서 $\\vb b$로 (180°보다 작은 각만큼) 회전하는 방향으로 감으면 엄지가 $\\vb a\\times\\vb b$의 방향을 가리킨다. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p></p><p>$\\vb a\\times\\vb b$의 방향을 알았으니, 기하적 설명을 완성하는 데 남은 것은 길이 $\\|\\vb a\\times\\vb b\\|$이다. 이것은 다음 정리가 알려 준다.</p>"
},
{
"note": "8.1-2",
"page": 4,
"kind": "Theorem",
"num": "8.2",
"title": "정리 8.2",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\theta$가 $\\vb a$와 $\\vb b$ 사이의 각($0\\le\\theta\\le\\pi$)이면 $$\\|\\vb a\\times\\vb b\\|=\\|\\vb a\\|\\|\\vb b\\|\\sin\\theta.$$</p></div><p><b class=\"nlab\">증명.</b> 외적과 벡터의 길이의 정의로부터 $$\\begin{aligned}\n\\|\\vb a\\times\\vb b\\|^2&=(a_2b_3-a_3b_2)^2+(a_3b_1-a_1b_3)^2+(a_1b_2-a_2b_1)^2\\\\\n&=a_2^2b_3^2-2a_2a_3b_2b_3+a_3^2b_2^2+a_3^2b_1^2-2a_1a_3b_1b_3+a_1^2b_3^2\\\\\n&\\quad+a_1^2b_2^2-2a_1a_2b_1b_2+a_2^2b_1^2\\\\\n&=(a_1^2+a_2^2+a_3^2)(b_1^2+b_2^2+b_3^2)-(a_1b_1+a_2b_2+a_3b_3)^2\\\\\n&=\\|\\vb a\\|^2\\|\\vb b\\|^2-(\\vb a\\cdot\\vb b)^2\\\\\n&=\\|\\vb a\\|^2\\|\\vb b\\|^2-\\|\\vb a\\|^2\\|\\vb b\\|^2\\cos^2\\theta\\\\\n&=\\|\\vb a\\|^2\\|\\vb b\\|^2(1-\\cos^2\\theta)\\\\\n&=\\|\\vb a\\|^2\\|\\vb b\\|^2\\sin^2\\theta\n\\end{aligned}$$ 이다. 제곱근을 취하고, $0\\le\\theta\\le\\pi$에서 $\\sin\\theta\\ge0$이므로 $\\sqrt{\\sin^2\\theta}=\\sin\\theta$임을 이용하면 $$\\|\\vb a\\times\\vb b\\|=\\|\\vb a\\|\\|\\vb b\\|\\sin\\theta.$$<span class=\"nqed\">■</span></p><p><b>$\\vb a\\times\\vb b$의 기하적 특징.</b> 벡터는 크기와 방향으로 완전히 정해지므로, 이제 $\\vb a\\times\\vb b$는 $\\vb a$와 $\\vb b$에 모두 수직이고, 방향이 오른손 법칙으로 정해지며, 길이가 $\\|\\vb a\\|\\|\\vb b\\|\\sin\\theta$인 벡터라고 말할 수 있다. 사실 물리학자들은 $\\vb a\\times\\vb b$를 바로 이렇게 정의한다.</p>"
},
{
"note": "8.1-2",
"page": 4,
"kind": "Corollary",
"num": "8.1",
"title": "따름정리 8.1 (Corollary 8.1)",
"html": "<p>영벡터가 아닌 두 벡터 $\\vb a$와 $\\vb b$가 평행할 필요충분조건은 $$\\vb a\\times\\vb b=\\mathbf{0}$$ 이다. <b class=\"nlab\">증명.</b> 영벡터가 아닌 두 벡터 $\\vb a$와 $\\vb b$가 평행할 필요충분조건은 $\\theta=0$ 또는 $\\pi$이다. 어느 경우든 $\\sin\\theta=0$이므로 $\\|\\vb a\\times\\vb b\\|=0$이고, 따라서 $\\vb a\\times\\vb b=\\mathbf{0}$이다.  <span class=\"nqed\">■</span></p><p>정리 8.2의 기하적 의미는 아래 그림에서 볼 수 있다. $\\vb a$와 $\\vb b$를 시작점이 같은 유향 선분으로 나타내면, 두 벡터는 밑변이 $\\|\\vb a\\|$, 높이가 $\\|\\vb b\\|\\sin\\theta$, 넓이가 $$A=\\|\\vb a\\|(\\|\\vb b\\|\\sin\\theta)=\\|\\vb a\\times\\vb b\\|$$ 인 평행사변형을 정한다. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p></p><p><b>외적 $\\vb a\\times\\vb b$의 길이는 $\\vb a$와 $\\vb b$가 정하는 평행사변형의 넓이와 같다.</b></p>"
},
{
"note": "8.1-2",
"page": 5,
"kind": "Example",
"num": "8.3",
"title": "예제 8.3",
"html": "<p>세 점 $P(1,4,6)$, $Q(-2,5,-1)$, $R(1,-1,1)$을 지나는 평면에 수직인 벡터를 구하라. <b class=\"nlab\">풀이.</b> 벡터 $\\overrightarrow{PQ}\\times\\overrightarrow{PR}$는 $\\overrightarrow{PQ}$와 $\\overrightarrow{PR}$에 모두 수직이므로 $P,Q,R$을 지나는 평면에 수직이다. $$\\overrightarrow{PQ}=[-3\\ 1\\ -7]\\qquad\\text{그리고}\\qquad \\overrightarrow{PR}=[0\\ -5\\ -5]$$ 이다. 이 벡터들의 외적을 계산한다. $$\\overrightarrow{PQ}\\times\\overrightarrow{PR}=\\begin{vmatrix}\\vb i&\\vb j&\\vb k\\\\-3&1&-7\\\\0&-5&-5\\end{vmatrix}\n=\\vb i\\begin{vmatrix}1&-7\\\\-5&-5\\end{vmatrix}-\\vb j\\begin{vmatrix}-3&-7\\\\0&-5\\end{vmatrix}+\\vb k\\begin{vmatrix}-3&1\\\\0&-5\\end{vmatrix}\n=[-40\\ -15\\ 15].$$ 따라서 벡터 $[-40\\ -15\\ 15]$는 주어진 평면에 수직이다. 이 벡터의 영이 아닌 스칼라배, 예를 들어 $[-8\\ -3\\ 3]$도 평면에 수직이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "8.1-2",
"page": 5,
"kind": "Example",
"num": "8.4",
"title": "예제 8.4",
"html": "<p>꼭짓점이 $P(1,4,6)$, $Q(-2,5,-1)$, $R(1,-1,1)$인 삼각형의 넓이를 구하라. <b class=\"nlab\">풀이.</b> 예제 8.3에서 $\\overrightarrow{PQ}\\times\\overrightarrow{PR}=[-40\\ -15\\ 15]$를 계산했다. 이웃한 두 변이 $PQ$와 $PR$인 평행사변형의 넓이는 이 외적의 길이이다. $$\\|\\overrightarrow{PQ}\\times\\overrightarrow{PR}\\|=\\sqrt{(-40)^2+(-15)^2+15^2}=5\\sqrt{82}.$$ 삼각형 $PQR$의 넓이 $A$는 이 평행사변형 넓이의 절반, 즉 $5\\sqrt{82}/2$이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "8.1-2",
"page": 5,
"kind": "Example",
"num": "8.5",
"title": "예제 8.5",
"html": "<p><b>표준기저벡터들의 외적(Cross Products of the Standard Basis Vectors)</b> $$\\tag{8.5}\n\\begin{aligned}\n\\vb i\\times\\vb j&=\\vb k,&\\quad \\vb j\\times\\vb k&=\\vb i,&\\quad \\vb k\\times\\vb i&=\\vb j\\\\\n\\vb j\\times\\vb i&=-\\vb k,&\\quad \\vb k\\times\\vb j&=-\\vb i,&\\quad \\vb i\\times\\vb k&=-\\vb j.\n\\end{aligned}$$ 이것을 다음 증명에서 쓴다.</p>"
},
{
"note": "8.1-2",
"page": 6,
"kind": "Theorem",
"num": "8.3",
"title": "정리 8.3: 외적의 일반적 성질 (General Properties of Cross Products)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><ul><li>(a) 모든 스칼라 $l$에 대해 $$\\tag{8.6}\n(l\\vb a)\\times\\vb b=l(\\vb a\\times\\vb b)=\\vb a\\times(l\\vb b).$$</li><li>(b) 외적은 벡터 덧셈에 대해 분배법칙이 성립한다. 즉 $$\\tag{8.7}\n\\begin{aligned}\n(\\alpha):&\\quad \\vb a\\times(\\vb b+\\vb c)=(\\vb a\\times\\vb b)+(\\vb a\\times\\vb c),\\\\\n(\\beta):&\\quad (\\vb a+\\vb b)\\times\\vb c=(\\vb a\\times\\vb c)+(\\vb b\\times\\vb c).\n\\end{aligned}$$</li><li>(c) 외적은 교환법칙이 성립하지 않고 반교환적(anticommutative)이다. 즉 $$\\tag{8.8}\n\\vb b\\times\\vb a=-\\vb a\\times\\vb b.$$</li><li>(d) 외적은 결합법칙이 성립하지 않는다. 즉 일반적으로 $$\\tag{8.9}\n\\vb a\\times(\\vb b\\times\\vb c)\\ne(\\vb a\\times\\vb b)\\times\\vb c$$ 이므로 괄호를 생략할 수 없다.</li></ul></div><p><b class=\"nlab\">증명.</b> 식 (8.6)은 정의에서 바로 나온다. (8.7$\\alpha$)에서 공식 $(8.4^*)$는 좌변의 첫 성분을 $$\\begin{vmatrix}a_2&a_3\\\\b_2+c_2&b_3+c_3\\end{vmatrix}=\\begin{vmatrix}a_2&a_3\\\\b_2&b_3\\end{vmatrix}+\\begin{vmatrix}a_2&a_3\\\\c_2&c_3\\end{vmatrix}$$ 로 준다. $(8.4^*)$에 의해 두 행렬식의 합은 (8.7$\\alpha$)의 우변 $(\\vb a\\times\\vb b)+(\\vb a\\times\\vb c)$의 첫 성분이다. (8.7$\\alpha$)의 다른 성분과 (8.7$\\beta$)에서도 같은 생각으로 등식이 나온다. 반교환성 (8.8)은 $(8.4^{**})$에서 2행과 3행을 바꾸면 행렬식에 $-1$이 곱해진다는 것으로부터 나온다. 기하적으로도 확인할 수 있다. $\\vb a\\times\\vb b=\\vb v$, $\\vb b\\times\\vb a=\\vb w$라 두면 정리 8.2에 의해 $\\|\\vb v\\|=\\|\\vb w\\|$이고, $\\vb b,\\vb a,\\vb w$가 오른손 계를 이루려면 $\\vb w=-\\vb v$여야 한다. 마지막으로 $\\vb i\\times(\\vb i\\times\\vb j)=\\vb i\\times\\vb k=-\\vb j$인 반면 $(\\vb i\\times\\vb i)\\times\\vb j=\\mathbf{0}\\times\\vb j=\\mathbf{0}$이다(예제 8.5 참고). 이것이 (8.9)를 증명한다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "8.1-2",
"page": 7,
"kind": "Example",
"num": "8.6",
"title": "예제 8.6",
"html": "<p><b>회전하는 물체의 속도(Velocity of a Rotating Body).</b> 공간에서 강체 $B$의 회전은 다음과 같이 벡터 $\\vb w$로 간단하고 유일하게 나타낼 수 있다. $\\vb w$의 방향은 회전축의 방향이고, $\\vb w$의 시작점에서 끝점 쪽을 바라볼 때 회전이 시계 방향으로 보이도록 정한다. $\\vb w$의 길이는 회전의 <b>각속력(angular speed)</b> $\\omega(&gt;0)$, 즉 $B$의 한 점의 선(접선) 속력을 그 점에서 회전축까지의 거리로 나눈 값과 같다. $P$를 $B$의 임의의 점, $d$를 $P$에서 축까지의 거리라 하자. 그러면 $P$의 속력은 $\\omega d$이다. 회전축 위에 원점 $0$이 있는 좌표계에 대한 $P$의 위치벡터를 $\\vb r$이라 하자. 그러면 $d=\\|\\vb r\\|\\sin\\gamma$이며, $\\gamma$는 $\\vb w$와 $\\vb r$ 사이의 각이다. 따라서 $$\\omega d=\\|\\vb w\\|\\|\\vb r\\|\\sin\\gamma=\\|\\vb w\\times\\vb r\\|$$ 이다. 이것과 벡터곱의 정의로부터, $P$의 속도벡터 $\\vb v$를 다음 꼴로 나타낼 수 있음을 안다(아래 그림 참고). $$\\vb v=\\vb w\\times\\vb r.$$ 이 간단한 공식은 $B$의 임의의 점에서 $\\vb v$를 구하는 데 유용하다. <p class=\"nfig\">그림(원본 p.7): 회전축을 따라 놓인 벡터 $\\vb w$, 축 위의 원점에서 점 $P$로 가는 위치벡터 $\\vb r$, $\\vb w$와 $\\vb r$ 사이의 각 $\\gamma$, $P$에서 축까지의 거리 $d$, 그리고 $P$에서 회전 방향으로 그린 속도벡터 $\\vb v=\\vb w\\times\\vb r$를 나타낸 그림.</p></p>"
},
{
"note": "8.1-2",
"page": 7,
"kind": "Example",
"num": "8.7",
"title": "예제 8.7",
"html": "<p>두 평면 $3x-y+z=5$와 $x+y-z=3$이 만나는 직선 $L$에 평행한 벡터 $\\vb v$를 구하라. <b class=\"nlab\">풀이.</b> 직선 $L$은 두 법선벡터 $\\vb n_1=[3\\ -1\\ 1]$과 $\\vb n_2=[1\\ 1\\ -1]$에 직교한다는 점에 주목하자. 따라서 $$\\vb v=\\vb n_1\\times\\vb n_2=\\begin{vmatrix}\\vb i&\\vb j&\\vb k\\\\3&-1&1\\\\1&1&-1\\end{vmatrix}\n=\\vb i\\begin{vmatrix}-1&1\\\\1&-1\\end{vmatrix}-\\vb j\\begin{vmatrix}3&1\\\\1&-1\\end{vmatrix}+\\vb k\\begin{vmatrix}3&-1\\\\1&1\\end{vmatrix}\n=[0\\ 4\\ 4].$$<span class=\"nqed\">■</span></p>"
},
{
"note": "8.1-2",
"page": 8,
"kind": "Section",
"num": "",
"title": "토크 (Torque)",
"html": "<p>외적이라는 개념은 물리학에 자주 나온다. 특히 위치벡터 $\\vb r$로 주어진 점에서 강체에 작용하는 힘 $\\vb F$를 생각하자. (예를 들어 렌치에 힘을 주어 볼트를 조이면 회전 효과가 생긴다.) (원점에 대한) <b>토크(torque)</b> $\\boldsymbol\\tau$는 위치벡터와 힘벡터의 외적으로 정의된다. $$\\boldsymbol\\tau=\\vb r\\times\\vb F$$ 이것은 물체가 원점을 중심으로 회전하려는 경향을 잰다. 토크 벡터의 방향은 회전축을 나타낸다. 정리 8.2에 의해 토크 벡터의 크기는 $$\\|\\boldsymbol\\tau\\|=\\|\\vb r\\times\\vb F\\|=\\|\\vb r\\|\\|\\vb F\\|\\sin\\theta$$ 이며, $\\theta$는 위치벡터와 힘벡터 사이의 각이다. 회전을 일으킬 수 있는 $\\vb F$의 성분은 $\\vb r$에 수직인 성분, 즉 $\\|\\vb F\\|\\sin\\theta$뿐이라는 점에 주목하자. 토크의 크기는 $\\vb r$과 $\\vb F$가 정하는 평행사변형의 넓이와 같다.</p>"
},
{
"note": "8.1-2",
"page": 8,
"kind": "Example",
"num": "8.8",
"title": "예제 8.8",
"html": "<p>아래 그림처럼 0.25 m 렌치에 40 N의 힘을 주어 볼트를 조인다. 볼트 중심에 대한 토크의 크기를 구하라. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> <b class=\"nlab\">풀이.</b> 토크 벡터의 크기는 $$\\|\\boldsymbol\\tau\\|=\\|\\vb r\\times\\vb F\\|=\\|\\vb r\\|\\|\\vb F\\|\\sin75^\\circ=(0.25)(40)\\sin75^\\circ=10\\sin75^\\circ\\approx9.66\\ \\mathrm{N\\cdot m}$$ 이다. 볼트가 오른나사이면 토크 벡터 자체는 $$\\boldsymbol\\tau=\\|\\boldsymbol\\tau\\|\\vb n\\approx9.66\\vb n$$ 이며, $\\vb n$은 (오른손 법칙에 따라) 종이 안쪽 아래로 향하는 단위벡터이다.  <span class=\"nqed\">■</span></p><p>더 알아보기: <a href=\"https://youtu.be/eu6i7WJeinw\" target=\"_blank\" rel=\"noopener\">https://youtu.be/eu6i7WJeinw</a>, <a href=\"https://youtu.be/BaM7OCEm3G0\" target=\"_blank\" rel=\"noopener\">https://youtu.be/BaM7OCEm3G0</a></p>"
},
{
"note": "8.1-2",
"page": 8,
"kind": "Section",
"num": "",
"title": "스칼라 삼중곱 (Scalar Triple Product)",
"html": "<p>인수가 셋 이상인 벡터의 곱 가운데 응용에 나오는 것들이 있다. 그중 가장 중요한 것이 세 벡터 $\\vb a,\\vb b,\\vb c$의 <b>스칼라 삼중곱(scalar triple product)</b> 또는 <b>혼합곱(mixed product)</b>이다. $$(8.10^*)\\qquad (\\vb a\\ \\vb b\\ \\vb c)=\\vb a\\cdot(\\vb b\\times\\vb c).$$ $(8.10^*)$는 내적을 포함하고 내적은 스칼라이므로, 스칼라 삼중곱은 정말로 스칼라이다. 스칼라 삼중곱을 성분과 3차 행렬식으로 나타내 보자. 이를 위해 $\\vb a=[a_1\\ a_2\\ a_3]$, $\\vb b=[b_1\\ b_2\\ b_3]$, $\\vb c=[c_1\\ c_2\\ c_3]$이라 하자. 또 $\\vb b\\times\\vb c=\\vb v=[v_1\\ v_2\\ v_3]$이라 두자. 그러면 성분으로 쓴 내적과, $\\vb a$와 $\\vb b$ 대신 $\\vb b$와 $\\vb c$를 넣은 $(8.4^*)$로부터 먼저 $$\\vb a\\cdot(\\vb b\\times\\vb c)=a_1\\begin{vmatrix}b_2&b_3\\\\c_2&c_3\\end{vmatrix}-a_2\\begin{vmatrix}b_1&b_3\\\\c_1&c_3\\end{vmatrix}+a_3\\begin{vmatrix}b_1&b_2\\\\c_1&c_2\\end{vmatrix}$$ 을 얻는다. 우변의 합은 3차 행렬식을 첫 행으로 전개한 것이다. 따라서 스칼라 삼중곱에 대한 원하는 공식을 얻는다. $$\\tag{8.10}\n(\\vb a\\ \\vb b\\ \\vb c)=\\vb a\\cdot(\\vb b\\times\\vb c)=\\begin{vmatrix}a_1&a_2&a_3\\\\b_1&b_2&b_3\\\\c_1&c_2&c_3\\end{vmatrix}.$$</p><p>스칼라 삼중곱의 가장 중요한 성질은 다음과 같다.</p>"
},
{
"note": "8.1-2",
"page": 10,
"kind": "Theorem",
"num": "8.4",
"title": "정리 8.4: 스칼라 삼중곱의 성질과 응용 (Properties and Applications of Scalar Triple Products)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><ul><li>(a) (8.10)에서 내적과 외적의 자리를 바꿀 수 있다. $$\\tag{8.11}\n(\\vb a\\ \\vb b\\ \\vb c)=\\vb a\\cdot(\\vb b\\times\\vb c)=(\\vb a\\times\\vb b)\\cdot\\vb c.$$</li><li>(b) <b>기하적 의미(Geometric interpretation).</b> (8.10)의 절댓값은 $\\vb a,\\vb b,\\vb c$를 모서리 벡터로 하는 평행육면체(비스듬한 상자)의 부피이다(아래 그림 참고).</li><li>(c) <b>선형독립(Linear independence).</b> $\\R^3$의 세 벡터가 선형독립일 필요충분조건은 스칼라 삼중곱이 0이 아닌 것이다.</li></ul></div><p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> <b class=\"nlab\">증명.</b> (a) 내적은 교환법칙이 성립하므로 (8.10)에 의해 $$(\\vb a\\times\\vb b)\\cdot\\vb c=\\vb c\\cdot(\\vb a\\times\\vb b)=\\begin{vmatrix}c_1&c_2&c_3\\\\a_1&a_2&a_3\\\\b_1&b_2&b_3\\end{vmatrix}$$ 이다. 이 행렬식에서 1행과 2행을 바꾸고, 그 결과에서 다시 2행과 3행을 바꾸면 (8.10)의 행렬식을 얻는다. 그런데 행을 한 번 바꿀 때마다 $-1$이 곱해지고 $(-1)(-1)=1$이므로 행렬식의 값은 변하지 않는다. 이것이 (8.11)을 증명한다.<br> (b) 그 상자의 부피는 높이 $h=\\|\\vb a\\||\\sin\\gamma|=\\|\\vb a\\||\\cos\\beta|$(위 그림)에 밑면의 넓이, 즉 변이 $\\vb b$와 $\\vb c$인 평행사변형의 넓이 $\\|\\vb b\\times\\vb c\\|$를 곱한 것이다. 따라서 부피는 $$\\|\\vb a\\|\\|\\vb b\\times\\vb c\\||\\cos\\beta|=|\\vb a\\cdot(\\vb b\\times\\vb c)|$$ 이며, 이는 (8.11)의 절댓값과 같다.<br> (c) 시작점이 같은 영벡터가 아닌 세 벡터가 선형독립일 필요충분조건은 세 벡터가 같은 평면에 놓이지도 않고 같은 직선 위에 놓이지도 않는 것이다. 이는 (b)의 삼중곱이 0이 아닐 때, 그리고 그때에만 일어나므로 독립성 판정법이 나온다. (벡터 하나가 영벡터인 경우는 자명하다.)  <span class=\"nqed\">■</span>"
},
{
"note": "8.1-2",
"page": 11,
"kind": "Example",
"num": "8.9",
"title": "예제 8.9",
"html": "<p><b>사면체(Tetrahedron).</b> 사면체는 오른쪽 그림처럼 세 모서리 벡터 $\\vb a,\\vb b,\\vb c$로 정해진다. $\\vb a=[2\\ 0\\ 3]$, $\\vb b=[0\\ 4\\ 1]$, $\\vb c=[5\\ 6\\ 0]$일 때 그림의 사면체의 부피를 구하라. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> <b class=\"nlab\">풀이.</b> 이 벡터들을 모서리 벡터로 하는 평행육면체의 부피 $V$는 스칼라 삼중곱의 절댓값이다. $$(\\vb a\\ \\vb b\\ \\vb c)=\\begin{vmatrix}2&0&3\\\\0&4&1\\\\5&6&0\\end{vmatrix}=2\\begin{vmatrix}4&1\\\\6&0\\end{vmatrix}+3\\begin{vmatrix}0&4\\\\5&6\\end{vmatrix}=-12-60=-72.$$ 따라서 $V=72$이다. 사면체의 부피는 평행육면체 부피의 $1/6$(증명할 수 있는가?)이므로 12이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "8.1-2",
"page": 11,
"kind": "Example",
"num": "8.10",
"title": "예제 8.10",
"html": "<p>스칼라 삼중곱을 이용해 벡터 $\\vb a=[1\\ 4\\ -7]$, $\\vb b=[2\\ -1\\ 4]$, $\\vb c=[0\\ -9\\ 18]$이 한 평면 위에 있음(coplanar)을 보여라. <b class=\"nlab\">풀이.</b> 이 벡터들을 모서리 벡터로 하는 평행육면체의 부피 $V$는 스칼라 삼중곱의 절댓값이다. $$\\begin{aligned}\n(\\vb a\\ \\vb b\\ \\vb c)&=\\begin{vmatrix}1&4&-7\\\\2&-1&4\\\\0&-9&18\\end{vmatrix}\n=1\\begin{vmatrix}-1&4\\\\-9&18\\end{vmatrix}-4\\begin{vmatrix}2&4\\\\0&18\\end{vmatrix}-7\\begin{vmatrix}2&-1\\\\0&-9\\end{vmatrix}\\\\\n&=1(18)-4(36)-7(-18)=0.\n\\end{aligned}$$ 따라서 $\\vb a$, $\\vb b$, $\\vb c$가 정하는 평행육면체의 부피는 0이다. 이는 $\\vb a$, $\\vb b$, $\\vb c$가 한 평면 위에 있다는 뜻이다.  <span class=\"nqed\">■</span></p>"
}
],
"9.1-4": [
{
"note": "9.1-4",
"page": 1,
"kind": "Section",
"num": "",
"title": "벡터함수 (Vector Functions)",
"html": "<p>일반적으로 함수는 정의역의 각 원소에 치역의 원소 하나를 대응시키는 규칙이다. <b>벡터값 함수(vector-valued function)</b> 또는 <b>벡터함수(vector function)</b>란 정의역이 실수들의 집합이고 치역이 벡터들의 집합인 함수이다. 우리는 값이 3차원 벡터인 벡터함수 $\\vb r$에 가장 관심이 있다. 이는 $\\vb r$의 정의역의 모든 수 $t$에 대해 $\\vb r(t)$로 나타내는 $\\R^3$의 벡터가 하나씩 있다는 뜻이다. $f(t)$, $g(t)$, $h(t)$가 벡터 $\\vb r(t)$의 성분이면 $f$, $g$, $h$는 $\\vb r$의 <b>성분함수(component functions)</b>라 부르는 실숫값 함수이고 $$\\vb r(t)=[f(t)\\ g(t)\\ h(t)]=f(t)\\vb i+g(t)\\vb j+h(t)\\vb k$$ 로 쓸 수 있다. 대부분의 응용에서 독립변수가 시간을 나타내므로 문자 $t$를 쓴다.</p>"
},
{
"note": "9.1-4",
"page": 1,
"kind": "Example",
"num": "9.1",
"title": "예제 9.1",
"html": "<p>$\\vb r(t)=[t^3\\ \\ \\ln(3-t)\\ \\ \\sqrt t]$이면 성분함수는 $$f(t)=t^3,\\qquad g(t)=\\ln(3-t),\\qquad h(t)=\\sqrt t$$ 이다. 관례에 따라 $\\vb r$의 정의역은 $\\vb r(t)$의 식이 정의되는 모든 $t$로 이루어진다. 식 $t^3$, $\\ln(3-t)$, $\\sqrt t$는 $3-t&gt;0$이고 $t\\ge0$일 때 모두 정의된다. 따라서 $\\vb r$의 정의역은 구간 $[0,3)$이다.</p>"
},
{
"note": "9.1-4",
"page": 1,
"kind": "Section",
"num": "",
"title": "극한과 연속 (Limits and Continuity)",
"html": "<p>벡터함수 $\\vb r$의 <b>극한(limit)</b>은 성분함수들의 극한을 취해 다음과 같이 정의한다. $\\vb r(t)=[f(t)\\ g(t)\\ h(t)]$이면 $$\\tag{9.1}\n\\lim_{t\\to a}\\vb r(t)=\\left[\\lim_{t\\to a}f(t)\\ \\ \\lim_{t\\to a}g(t)\\ \\ \\lim_{t\\to a}h(t)\\right]$$ 이다. 단 성분함수의 극한들이 존재해야 한다. 벡터함수의 극한은 실숫값 함수의 극한과 같은 규칙을 따른다.</p>"
},
{
"note": "9.1-4",
"page": 1,
"kind": "Example",
"num": "9.2",
"title": "예제 9.2",
"html": "<p>$\\vb r(t)=(1+t^3)\\vb i+te^{-t}\\vb j+\\dfrac{\\sin t}{t}\\vb k$일 때 $\\lim_{t\\to0}\\vb r(t)$를 구하라. <b class=\"nlab\">풀이.</b> 정의 (9.1)에 의해 $\\vb r$의 극한은 성분이 $\\vb r$의 성분함수들의 극한인 벡터이다. $$\\begin{aligned}\n\\lim_{t\\to0}\\vb r(t)&=\\left[\\lim_{t\\to0}(1+t^3)\\right]\\vb i+\\left[\\lim_{t\\to0}te^{-t}\\right]\\vb j+\\left[\\lim_{t\\to0}\\frac{\\sin t}{t}\\right]\\vb k\\\\\n&=\\vb i+\\vb k=[1\\ 0\\ 1].\n\\end{aligned}$$ <span class=\"nqed\">■</span></p><p>$\\lim_{t\\to a}\\vb r(t)=\\vb r(a)$이면 벡터함수 $\\vb r$은 $a$에서 <b>연속(continuous)</b>이다. 정의 (9.1)로 보면, $\\vb r$이 $a$에서 연속일 필요충분조건은 그 성분함수 $f$, $g$, $h$가 $a$에서 연속인 것이다.</p>"
},
{
"note": "9.1-4",
"page": 2,
"kind": "Section",
"num": "",
"title": "공간곡선 (Space Curves)",
"html": "<p>연속인 벡터함수와 공간곡선 사이에는 밀접한 관계가 있다. $f$, $g$, $h$가 구간 $I$에서 연속인 실숫값 함수라 하자. 그러면 $t$가 구간 $I$ 전체를 움직일 때 $$\\tag{9.2}\nx=f(t),\\qquad y=g(t),\\qquad z=h(t)$$ 인 공간의 모든 점 $(x,y,z)$의 집합 $C$를 <b>공간곡선(space curve)</b>이라 한다. (9.2)의 식들을 $C$의 <b>매개변수 방정식(parametric equations)</b>이라 하고, $t$를 <b>매개변수(parameter)</b>라 한다. $C$는 시각 $t$에서의 위치가 $(f(t),g(t),h(t))$인, 움직이는 입자가 그리는 자취로 생각할 수 있다. 이제 벡터함수 $\\vb r(t)=[f(t)\\ g(t)\\ h(t)]$를 생각하면, $\\vb r(t)$는 $C$ 위의 점 $P(f(t),g(t),h(t))$의 위치벡터이다. 따라서 연속인 벡터함수 $\\vb r$은 오른쪽 그림처럼 움직이는 벡터 $\\vb r(t)$의 끝점이 그리는 공간곡선 $C$를 정한다. <p class=\"nfig\">그림(원본 p.2): 원점에서 곡선 $C$ 위의 점 $P(f(t),g(t),h(t))$로 가는 위치벡터 $\\vb r(t)=[f(t)\\ g(t)\\ h(t)]$가 $t$에 따라 움직이며 곡선을 그리는 모습.</p></p>"
},
{
"note": "9.1-4",
"page": 2,
"kind": "Example",
"num": "9.3",
"title": "예제 9.3",
"html": "<p>벡터방정식이 $$\\vb r(t)=\\cos t\\,\\vb i+\\sin t\\,\\vb j+t\\,\\vb k$$ 인 곡선을 그려라. <b class=\"nlab\">풀이.</b> 이 곡선의 매개변수 방정식은 $$x=\\cos t,\\qquad y=\\sin t,\\qquad z=t$$ 이다. 모든 $t$에 대해 $x^2+y^2=\\cos^2t+\\sin^2t=1$이므로 곡선은 원기둥 $x^2+y^2=1$ 위에 놓여야 한다. 점 $(x,y,z)$는 점 $(x,y,0)$의 바로 위에 있고, $(x,y,0)$은 $xy$-평면의 원 $x^2+y^2=1$ 위를 시계 반대 방향으로 움직인다. ($xy$-평면으로의 곡선의 사영은 벡터방정식 $\\vb r(t)=[\\cos t\\ \\sin t\\ 0]$을 가진다.) $z=t$이므로 $t$가 커지면 곡선은 원기둥을 따라 위로 감겨 올라간다. 아래 그림의 이 곡선을 <b>나선(helix)</b>이라 한다. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p></p>"
},
{
"note": "9.1-4",
"page": 3,
"kind": "Section",
"num": "",
"title": "도함수 (Derivatives)",
"html": "<p>벡터함수 $\\vb r$의 <b>도함수(derivative)</b> $\\vb r'$은 실숫값 함수와 거의 같은 방식으로 정의한다. $$\\tag{9.3}\n\\frac{d\\vb r}{dt}=\\vb r'(t)=\\lim_{h\\to0}\\frac{\\vb r(t+h)-\\vb r(t)}{h}$$ 단 이 극한이 존재해야 한다. 이 정의의 기하적 의미는 아래 그림에 있다. (또는 <a href=\"https://integral-domain.org/lwilliams/Applets/calculus/derivative.php\" target=\"_blank\" rel=\"noopener\">https://integral-domain.org/lwilliams/Applets/calculus/derivative.php</a> 참고) <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> 점 $P$와 $Q$의 위치벡터가 $\\vb r(t)$와 $\\vb r(t+h)$이면 $\\overrightarrow{PQ}$는 벡터 $\\vb r(t+h)-\\vb r(t)$를 나타낸다. $h&gt;0$이면 스칼라배 $(1/h)(\\vb r(t+h)-\\vb r(t))$는 $\\vb r(t+h)-\\vb r(t)$와 같은 방향이며, 따라서 <b>할선벡터(secant vector)</b>로 볼 수 있다. $h\\to0$이면 이 벡터는 접선 위에 놓인 벡터에 다가가는 것처럼 보인다. 이런 이유로 $\\vb r'(t)$가 존재하고 $\\vb r'(t)\\ne\\mathbf{0}$이면 벡터 $\\vb r'$을 점 $P$에서 $\\vb r$이 정하는 곡선의 <b>접선벡터(tangent vector)</b>라 한다. $P$에서 $C$의 <b>접선(tangent line)</b>은 $P$를 지나고 접선벡터 $\\vb r'(t)$에 평행한 직선으로 정의한다. <b>단위접선벡터(unit tangent vector)</b>도 다룰 일이 있을 텐데, 이는 $$\\vb T(t)=\\frac{\\vb r'(t)}{\\|\\vb r'(t)\\|}$$ 이다. 다음 정리는 벡터함수 $\\vb r$의 도함수를 계산하는 편리한 방법을 준다: $\\vb r$의 각 성분을 미분하기만 하면 된다.</p>"
},
{
"note": "9.1-4",
"page": 3,
"kind": "Theorem",
"num": "9.1",
"title": "정리 9.1",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$f$, $g$, $h$가 미분가능한 함수이고 $\\vb r(t)=[f(t)\\ g(t)\\ h(t)]=f(t)\\vb i+g(t)\\vb j+h(t)\\vb k$이면 $$\\vb r'(t)=[f'(t)\\ g'(t)\\ h'(t)]=f'(t)\\vb i+g'(t)\\vb j+h'(t)\\vb k.$$</p></div><p><b class=\"nlab\">증명.</b> $$\\begin{aligned}\n\\vb r'(t)&=\\lim_{h\\to0}\\frac{\\vb r(t+h)-\\vb r(t)}{h}\n=\\lim_{h\\to0}\\left[\\frac{f(t+h)-f(t)}{h}\\ \\ \\frac{g(t+h)-g(t)}{h}\\ \\ \\frac{h(t+h)-h(t)}{h}\\right]\\\\\n&=\\left[\\lim_{h\\to0}\\frac{f(t+h)-f(t)}{h}\\ \\ \\lim_{h\\to0}\\frac{g(t+h)-g(t)}{h}\\ \\ \\lim_{h\\to0}\\frac{h(t+h)-h(t)}{h}\\right]\n=[f'(t)\\ g'(t)\\ h'(t)].\n\\end{aligned}$$ <span class=\"nqed\">■</span></p>"
},
{
"note": "9.1-4",
"page": 4,
"kind": "Example",
"num": "9.4",
"title": "예제 9.4",
"html": "<p>(a) $\\vb r(t)=(1+t^3)\\vb i+te^{-t}\\vb j+\\sin2t\\,\\vb k$의 도함수를 구하라. (b) $t=0$인 점에서 단위접선벡터를 구하라. <b class=\"nlab\">풀이.</b> (a) 정리 9.1에 따라 $\\vb r$의 각 성분을 미분한다. $$\\vb r'(t)=3t^2\\vb i+(e^{-t}-te^{-t})\\vb j+2\\cos2t\\,\\vb k$$ (b) $\\vb r(0)=\\vb i$이고 $\\vb r'(0)=\\vb j+2\\vb k$이므로 점 $(1,0,0)$에서의 단위접선벡터는 $$\\vb T(0)=\\frac{\\vb r'(0)}{\\|\\vb r'(0)\\|}=\\frac1{\\sqrt5}\\vb j+\\frac2{\\sqrt5}\\vb k=\\frac1{\\sqrt5}[0\\ 1\\ 2]$$ 이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "9.1-4",
"page": 4,
"kind": "Example",
"num": "9.5",
"title": "예제 9.5",
"html": "<p>점 $(3,4)$에서 $x^2+y^2=25$의 접선을 구하라. <b class=\"nlab\">풀이.</b> 곡선 $x^2+y^2=25$ 위의 임의의 점의 위치벡터를 $\\vb r$이라 하자. $$\\vb r(t)=[5\\cos t\\ \\ 5\\sin t]\\qquad\\text{그리고}\\qquad \\vb r'(t)=[-5\\sin t\\ \\ 5\\cos t]$$ $\\vb r(t_0)=[5\\cos t_0\\ \\ 5\\sin t_0]=[3\\ 4]$인 $t_0$를 잡자. 그러면 점 $(3,4)$에서의 접선벡터는 $\\vb r'(t_0)=[-5\\sin t_0\\ \\ 5\\cos t_0]=[-4\\ 3]$이다. 따라서 접선은 $\\dfrac{x-3}{-4}=\\dfrac{y-4}{3}$, 즉 $3x+4y=25$이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "9.1-4",
"page": 4,
"kind": "Section",
"num": "",
"title": "미분 규칙 (Differentiation Rules)",
"html": "<p>다음 정리는 실숫값 함수의 미분 공식들이 벡터값 함수에도 대응하는 공식을 가진다는 것을 보여 준다.</p>"
},
{
"note": "9.1-4",
"page": 5,
"kind": "Theorem",
"num": "9.2",
"title": "정리 9.2",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$\\vb u$와 $\\vb v$가 미분가능한 벡터함수, $c$가 스칼라, $f$가 실숫값 함수라 하자. 그러면 <ol><li>$\\dfrac{d}{dt}[\\vb u(t)+\\vb v(t)]=\\vb u'(t)+\\vb v'(t)$</li><li>$\\dfrac{d}{dt}[c\\vb u(t)]=c\\vb u'(t)$</li><li>$\\dfrac{d}{dt}[f(t)\\vb u(t)]=f'(t)\\vb u(t)+f(t)\\vb u'(t)$</li><li>$\\dfrac{d}{dt}[\\vb u(t)\\cdot\\vb v(t)]=\\vb u'(t)\\cdot\\vb v(t)+\\vb u(t)\\cdot\\vb v'(t)$</li><li>$\\dfrac{d}{dt}[\\vb u(t)\\times\\vb v(t)]=\\vb u'(t)\\times\\vb v(t)+\\vb u(t)\\times\\vb v'(t)$</li><li>$\\dfrac{d}{dt}[\\vb u(f(t))]=f'(t)\\vb u'(f(t))$ (연쇄법칙, Chain Rule)</li></ol></p></div><p>이 정리는 정의 (9.3)에서 직접 증명하거나, 정리 9.1과 실숫값 함수의 해당 미분 공식을 이용해 증명할 수 있다. 4의 증명은 아래와 같고, 나머지 공식은 연습문제로 남긴다.</p><p><b>4의 증명.</b> $\\vb u(t)=[u_1(t)\\ u_2(t)\\ u_3(t)]$, $\\vb v(t)=[v_1(t)\\ v_2(t)\\ v_3(t)]$라 하자. 그러면 $$\\vb u(t)\\cdot\\vb v(t)=u_1(t)v_1(t)+u_2(t)v_2(t)+u_3(t)v_3(t)$$ 이므로 보통의 곱의 법칙(Product Rule)으로 $$\\begin{aligned}\n\\frac{d}{dt}[\\vb u(t)\\cdot\\vb v(t)]&=(u_1'(t)v_1(t)+u_1(t)v_1'(t))+(u_2'(t)v_2(t)+u_2(t)v_2'(t))\\\\\n&\\quad+(u_3'(t)v_3(t)+u_3(t)v_3'(t))\\\\\n&=(u_1'(t)v_1(t)+u_2'(t)v_2(t)+u_3'(t)v_3(t))\\\\\n&\\quad+(u_1(t)v_1'(t)+u_2(t)v_2'(t)+u_3(t)v_3'(t))\\\\\n&=\\vb u'(t)\\cdot\\vb v(t)+\\vb u(t)\\cdot\\vb v'(t)\n\\end{aligned}$$ 을 얻는다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "9.1-4",
"page": 5,
"kind": "Example",
"num": "9.6",
"title": "예제 9.6",
"html": "<p>$\\|\\vb r(t)\\|=c$(상수)이면 모든 $t$에 대해 $\\vb r'(t)$가 $\\vb r(t)$와 직교함을 보여라. <b class=\"nlab\">풀이.</b> $$\\vb r(t)\\cdot\\vb r(t)=\\|\\vb r(t)\\|^2=c^2$$ 이고 $c^2$은 상수이므로, 정리 9.2의 공식 4에 의해 $$0=\\frac{d}{dt}[\\vb r(t)\\cdot\\vb r(t)]=\\vb r'(t)\\cdot\\vb r(t)+\\vb r(t)\\cdot\\vb r'(t)=2\\vb r'(t)\\cdot\\vb r(t)$$ 이다. 따라서 $\\vb r'(t)\\cdot\\vb r(t)=0$이고, 이는 $\\vb r'(t)$가 $\\vb r(t)$와 직교한다는 뜻이다.  <span class=\"nqed\">■</span></p><p>기하적으로 이 결과는, 곡선이 원점을 중심으로 하는 구면 위에 놓여 있으면 접선벡터 $\\vb r'(t)$가 항상 위치벡터 $\\vb r(t)$에 수직이라는 뜻이다. <p class=\"nfig\">그림(원본 p.5): 원점을 중심으로 하는 구면 위의 곡선과, 그 위의 한 점에서 위치벡터 $\\vb r(t)$와 그에 수직인 접선벡터 $\\vb r'(t)$를 그린 그림.</p></p>"
},
{
"note": "9.1-4",
"page": 5,
"kind": "Section",
"num": "",
"title": "호의 길이와 곡률 (Arc length and Curvature)",
"html": "<p>곡선이 벡터방정식 $\\vb r(t)=[f(t)\\ g(t)\\ h(t)]$, $a\\le t\\le b$, 또는 동치인 매개변수 방정식 $x=f(t)$, $y=g(t)$, $z=h(t)$를 가지며 $f'$, $g'$, $h'$이 연속이라 하자. $t$가 $a$에서 $b$로 커질 때 곡선을 정확히 한 번 지나가면, 그 길이는 $$\\tag{9.4}\nL=\\int_a^b\\sqrt{[f'(t)]^2+[g'(t)]^2+[h'(t)]^2}\\,dt=\\int_a^b\\sqrt{\\left(\\frac{dx}{dt}\\right)^2+\\left(\\frac{dy}{dt}\\right)^2+\\left(\\frac{dz}{dt}\\right)^2}\\,dt$$ 임을 보일 수 있다. 호의 길이 공식 (9.4)의 두 식은 모두 더 간결한 꼴 $$\\tag{9.5}\nL=\\int_a^b\\|\\vb r'(t)\\|\\,dt$$ 로 쓸 수 있다는 점에 주목하자. 왜냐하면 $$\\|\\vb r'(t)\\|=\\|f'(t)\\vb i+g'(t)\\vb j+h'(t)\\vb k\\|=\\sqrt{[f'(t)]^2+[g'(t)]^2+[h'(t)]^2}$$ 이기 때문이다.</p>"
},
{
"note": "9.1-4",
"page": 6,
"kind": "Example",
"num": "9.7",
"title": "예제 9.7",
"html": "<p>벡터방정식 $\\vb r(t)=\\cos t\\,\\vb i+\\sin t\\,\\vb j+t\\,\\vb k$인 원형 나선의 점 $(1,0,0)$부터 점 $(1,0,2\\pi)$까지의 호의 길이를 구하라. <b class=\"nlab\">풀이.</b> $\\vb r'(t)=-\\sin t\\,\\vb i+\\cos t\\,\\vb j+\\vb k$이므로 $\\|\\vb r'(t)\\|=\\sqrt{\\sin^2t+\\cos^2t+1}=\\sqrt2$이다. $(1,0,0)$부터 $(1,0,2\\pi)$까지의 호는 매개변수 구간 $0\\le t\\le2\\pi$로 나타나므로 공식 (9.5)에서 $$L=\\int_0^{2\\pi}\\sqrt2\\,dt=2\\sqrt2\\,\\pi$$ 이다.</p><p><b>호길이함수(The Arc Length Function).</b> 이제 $C$가 벡터함수 $\\vb r(t)=[f(t)\\ g(t)\\ h(t)]$, $a\\le t\\le b$로 주어진 곡선이고, $\\vb r$은 연속이며, $t$가 $a$에서 $b$로 커질 때 $C$를 정확히 한 번 지나간다고 하자. <b>호길이함수(arc length function)</b> $s$를 다음과 같이 정의한다. $$\\tag{9.6}\ns(t)=\\int_a^t\\|\\vb r'(u)\\|\\,du=\\int_a^t\\sqrt{\\left(\\frac{dx}{du}\\right)^2+\\left(\\frac{dy}{du}\\right)^2+\\left(\\frac{dz}{du}\\right)^2}\\,du$$ 따라서 $s(t)$는 $\\vb r(a)$와 $\\vb r(t)$ 사이의 $C$ 부분의 길이이다. 미적분학의 기본정리를 이용해 식 (9.6)의 양변을 미분하면 $$\\tag{9.7}\n\\frac{ds}{dt}=\\|\\vb r'(t)\\|$$ 을 얻는다.</p><p><b>곡률(Curvature).</b> 매개변수화 $\\vb r(t)$는 구간 $I$에서 $\\vb r'$이 연속이고 $\\vb r'(t)\\ne\\mathbf{0}$이면 $I$에서 <b>매끄럽다(smooth)</b>고 한다. 곡선이 매끄러운 매개변수화를 가지면 그 곡선을 매끄럽다고 한다. 매끄러운 곡선에는 날카로운 모서리나 첨점이 없다. 접선벡터가 돌 때 연속적으로 돈다. $C$가 벡터함수 $\\vb r$로 정의된 매끄러운 곡선이면, 단위접선벡터 $\\vb T(t)$가 $\\vb T(t)=\\dfrac{\\vb r'(t)}{\\|\\vb r'(t)\\|}$로 주어지고 곡선의 방향을 나타낸다는 것을 기억하자. 아래 그림에서 $C$가 꽤 곧을 때는 $\\vb T(t)$의 방향이 아주 천천히 바뀌지만, $C$가 더 급하게 휘거나 꼬이는 곳에서는 더 빨리 바뀐다는 것을 볼 수 있다. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> 곡선의 한 점에서의 곡률은 그 점에서 곡선의 방향이 얼마나 빨리 바뀌는지를 재는 양이다. 구체적으로, 단위접선벡터의 호의 길이에 대한 변화율의 크기로 정의한다. (곡률이 매개변수화에 의존하지 않도록 호의 길이를 쓴다.) 단위접선벡터는 길이가 일정하므로 방향의 변화만이 $\\vb T$의 변화율에 기여한다.</p>"
},
{
"note": "9.1-4",
"page": 7,
"kind": "Definition",
"num": "9.1",
"title": "정의 9.1: 곡률 (Curvature)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>곡선의 <b>곡률(curvature)</b>은 $$\\kappa=\\left\\|\\frac{d\\vb T}{ds}\\right\\|$$ 이다. 여기서 $\\vb T$는 단위접선벡터이다.</p></div><p>왜 곡선의 곡률을 $\\kappa'=\\left\\|\\dfrac{d\\vb T}{dt}\\right\\|$로 정의하지 않을까? 곡선 $\\vb r_1=[\\cos t\\ \\sin t]$와 $\\vb r_2=[\\cos2t\\ \\sin2t]$에서 $\\kappa$와 $\\kappa'$을 비교해 보라.</p><p>곡률은 $s$ 대신 매개변수 $t$로 나타내면 계산하기 더 쉬우므로, 연쇄법칙(정리 9.2, 공식 6)을 이용해 $$\\frac{d\\vb T}{dt}=\\frac{d\\vb T}{ds}\\frac{ds}{dt}\\qquad\\text{그리고}\\qquad \\kappa=\\left\\|\\frac{d\\vb T}{ds}\\right\\|=\\left\\|\\frac{d\\vb T/dt}{ds/dt}\\right\\|$$ 로 쓴다. 그런데 식 (9.7)에서 $ds/dt=\\|\\vb r'(t)\\|$이므로 $$\\tag{9.8}\n\\kappa(t)=\\frac{\\|\\vb T'(t)\\|}{\\|\\vb r'(t)\\|}$$ 이다.</p>"
},
{
"note": "9.1-4",
"page": 8,
"kind": "Example",
"num": "9.8",
"title": "예제 9.8",
"html": "<p>반지름이 $a$인 원의 곡률이 $1/a$임을 보여라. <b class=\"nlab\">풀이.</b> 원의 중심을 원점으로 잡을 수 있고, 그러면 매개변수화는 $$\\vb r(t)=a\\cos t\\,\\vb i+a\\sin t\\,\\vb j$$ 이다. 따라서 $\\vb r'(t)=-a\\sin t\\,\\vb i+a\\cos t\\,\\vb j$이고 $\\|\\vb r'(t)\\|=a$이므로 $$\\vb T(t)=\\frac{\\vb r'(t)}{\\|\\vb r'(t)\\|}=-\\sin t\\,\\vb i+\\cos t\\,\\vb j$$ 이고 $\\vb T'(t)=-\\cos t\\,\\vb i-\\sin t\\,\\vb j$이다. 이로부터 $\\|\\vb T'(t)\\|=1$이므로, 공식 (9.8)을 쓰면 $$\\kappa(t)=\\frac{\\|\\vb T'(t)\\|}{\\|\\vb r'(t)\\|}=\\frac1a.$$<span class=\"nqed\">■</span> 더 알아보기: <a href=\"https://youtu.be/ugtUGhBSeE0\" target=\"_blank\" rel=\"noopener\">https://youtu.be/ugtUGhBSeE0</a></p>"
},
{
"note": "9.1-4",
"page": 8,
"kind": "Theorem",
"num": "9.3",
"title": "정리 9.3",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>벡터함수 $\\vb r$로 주어진 곡선의 곡률은 $$\\kappa(t)=\\frac{\\|\\vb r'(t)\\times\\vb r''(t)\\|}{\\|\\vb r'(t)\\|^3}$$ 이다.</p></div><p><b class=\"nlab\">증명.</b> $\\vb T=\\vb r'/\\|\\vb r'\\|$이고 $\\|\\vb r'\\|=ds/dt$이므로 $$\\vb r'=\\|\\vb r'\\|\\vb T=\\frac{ds}{dt}\\vb T$$ 이다. 따라서 곱의 법칙(정리 9.2, 공식 3)으로 $$\\vb r''=\\frac{d^2s}{dt^2}\\vb T+\\frac{ds}{dt}\\vb T'$$ 을 얻는다. $\\vb T\\times\\vb T=\\mathbf{0}$임을 이용하면 $$\\vb r'(t)\\times\\vb r''(t)=\\left(\\frac{ds}{dt}\\right)^2(\\vb T\\times\\vb T')$$ 이다. 이제 모든 $t$에 대해 $\\|\\vb T(t)\\|=1$이므로 예제 9.6에 의해 $\\vb T$와 $\\vb T'$은 직교한다. 따라서 $$\\|\\vb r'(t)\\times\\vb r''(t)\\|=\\left(\\frac{ds}{dt}\\right)^2\\|\\vb T\\|\\|\\vb T'\\|=\\left(\\frac{ds}{dt}\\right)^2\\|\\vb T'\\|$$ 이다. 그러므로 $$\\|\\vb T'\\|=\\frac{\\|\\vb r'(t)\\times\\vb r''(t)\\|}{(ds/dt)^2}=\\frac{\\|\\vb r'(t)\\times\\vb r''(t)\\|}{\\|\\vb r'(t)\\|^2}$$ 이고 $$\\kappa(t)=\\frac{\\|\\vb T'(t)\\|}{\\|\\vb r'(t)\\|}=\\frac{\\|\\vb r'(t)\\times\\vb r''(t)\\|}{\\|\\vb r'(t)\\|^3}.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "9.1-4",
"page": 9,
"kind": "Example",
"num": "9.9",
"title": "예제 9.9",
"html": "<p>꼬인 삼차곡선(twisted cubic) $\\vb r(t)=[t\\ t^2\\ t^3]$의 일반적인 점과 $(0,0,0)$에서의 곡률을 구하라. <b class=\"nlab\">풀이.</b> 먼저 필요한 재료를 계산한다. $$\\vb r'(t)=[1\\ 2t\\ 3t^2],\\qquad \\|\\vb r'(t)\\|=\\sqrt{1+4t^2+9t^4},\\qquad \\vb r''(t)=[0\\ 2\\ 6t]$$ $$\\vb r'(t)\\times\\vb r''(t)=\\begin{vmatrix}\\vb i&\\vb j&\\vb k\\\\1&2t&3t^2\\\\0&2&6t\\end{vmatrix}=6t^2\\vb i-6t\\vb j+2\\vb k,\\qquad\n\\|\\vb r'(t)\\times\\vb r''(t)\\|=\\sqrt{36t^4+36t^2+4}.$$ 그러면 정리 9.3에 의해 $$\\kappa(t)=\\frac{\\|\\vb r'(t)\\times\\vb r''(t)\\|}{\\|\\vb r'(t)\\|^3}=\\frac{\\sqrt{36t^4+36t^2+4}}{(1+4t^2+9t^4)\\sqrt{1+4t^2+9t^4}}$$ 이다. 원점, 즉 $t=0$에서 곡률은 $\\kappa(0)=2$이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "9.1-4",
"page": 9,
"kind": "Example",
"num": "9.10",
"title": "예제 9.10",
"html": "<p>곡선 $\\vb r(t)=[a\\cos t\\ \\ a\\sin t\\ \\ ct]$의 곡률을 구하라. <b class=\"nlab\">풀이.</b> 먼저 필요한 재료를 계산한다. $$\\vb r'(t)=[-a\\sin t\\ \\ a\\cos t\\ \\ c],\\qquad \\|\\vb r'(t)\\|=\\sqrt{a^2+c^2},\\qquad \\vb r''(t)=[-a\\cos t\\ \\ -a\\sin t\\ \\ 0]$$ $$\\vb r'(t)\\times\\vb r''(t)=\\begin{vmatrix}\\vb i&\\vb j&\\vb k\\\\-a\\sin t&a\\cos t&c\\\\-a\\cos t&-a\\sin t&0\\end{vmatrix}=ac\\sin t\\,\\vb i-ac\\cos t\\,\\vb j+a^2\\vb k$$ $$\\|\\vb r'(t)\\times\\vb r''(t)\\|=\\sqrt{a^2c^2\\sin^2t+a^2c^2\\cos^2t+a^4}=a\\sqrt{a^2+c^2}.$$ 그러면 정리 9.3에 의해 $$\\kappa(t)=\\frac{\\|\\vb r'(t)\\times\\vb r''(t)\\|}{\\|\\vb r'(t)\\|^3}=\\frac{a\\sqrt{a^2+c^2}}{(a^2+c^2)\\sqrt{a^2+c^2}}=\\frac{a}{a^2+c^2}.$$<span class=\"nqed\">■</span></p>"
}
],
"9.5": [
{
"note": "9.5",
"page": 1,
"kind": "Section",
"num": "",
"title": "그래디언트 (Gradient)",
"html": ""
},
{
"note": "9.5",
"page": 1,
"kind": "Section",
"num": "",
"title": "두 변수 함수 (Functions of Two Variables)",
"html": ""
},
{
"note": "9.5",
"page": 1,
"kind": "Definition",
"num": "9.1",
"title": "정의 9.1: 두 변수 함수 (Function of two variables)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p><b>두 변수 함수(function of two variables)</b> $f$는 집합 $D$의 실수 순서쌍 $(x,y)$ 각각에 $f(x,y)$로 나타내는 실수 하나를 대응시키는 규칙이다. 집합 $D$는 $f$의 <b>정의역(domain)</b>이고, $f$의 <b>치역(range)</b>은 $f$가 갖는 값들의 집합, 즉 $\\{f(x,y)\\mid(x,y)\\in D\\}$이다.</p></div><p>$(x,y)$라는 일반적인 점에서 $f$가 갖는 값을 분명히 하기 위해 흔히 $z=f(x,y)$로 쓴다. 변수 $x$와 $y$는 <b>독립변수(independent variables)</b>이고 $z$는 <b>종속변수(dependent variable)</b>이다.</p><p><b>그래프(Graphs).</b> 두 변수 함수의 행동을 시각화하는 한 가지 방법은 그 그래프를 생각하는 것이다.</p>"
},
{
"note": "9.5",
"page": 1,
"kind": "Definition",
"num": "9.2",
"title": "정의 9.2: 그래프 (Graph)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>$f$가 정의역이 $D$인 두 변수 함수이면, $f$의 <b>그래프(graph)</b>는 $z=f(x,y)$이고 $(x,y)$가 $D$에 속하는 $\\R^3$의 모든 점 $(x,y,z)$의 집합이다.</p></div><p class=\"nfig\">그림(원본 p.1): 왼쪽: 정의역 $D$ 위의 점 $(x,y,0)$ 바로 위에 점 $(x,y,f(x,y))$가 놓여 곡면 $S$를 이루는 그림. 오른쪽: 반구 모양의 그래프 $g(x,y)=\\sqrt{9-(x^2+y^2)}$ (꼭대기 $(0,0,3)$, 밑면은 반지름 3인 원).</p> 위 그림의 오른쪽은 $g(x,y)=\\sqrt{9-(x^2+y^2)}$의 그래프를 그린 것이다. 함수를 시각화하는 또 다른 방법은 높이가 같은 점들을 이어 <b>등고선(contour curves)</b> 또는 <b>등위곡선(level curves)</b>을 만든 <b>등고선 지도(contour map)</b>이다."
},
{
"note": "9.5",
"page": 1,
"kind": "Definition",
"num": "9.3",
"title": "정의 9.3: 등위곡선 (Level curves)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>두 변수 함수 $f$의 <b>등위곡선(level curves)</b>은 방정식이 $f(x,y)=k$인 곡선들이다. 여기서 $k$는 ($f$의 치역에 속하는) 상수이다.</p></div><p class=\"nfig\">그림(원본 p.1): 언덕 모양 곡면과 그 아래 평면에 그린 등위곡선들, 그리고 실제 지형의 등고선 지도. 높이가 같은 점들이 하나의 곡선으로 이어진다.</p> 더 알아보기: <a href=\"https://youtu.be/WsZj5Rb6do8\" target=\"_blank\" rel=\"noopener\">https://youtu.be/WsZj5Rb6do8</a>"
},
{
"note": "9.5",
"page": 2,
"kind": "Section",
"num": "",
"title": "편미분 (Partial Derivatives)",
"html": "<p>일반적으로 $f$가 두 변수 $x$와 $y$의 함수일 때, $y$를 고정하고(예를 들어 상수 $b$에 대해 $y=b$) $x$만 변하게 한다고 하자. 그러면 실제로는 한 변수 $x$의 함수, 즉 $g(x)=f(x,b)$를 생각하는 셈이다. $g$가 $a$에서 도함수를 가지면 그것을 $(a,b)$에서 $x$에 대한 $f$의 <b>편도함수(partial derivative)</b>라 하고 $f_x(a,b)$로 나타낸다. 따라서 $$\\tag{9.1}\nf_x(a,b)=g'(a)\\qquad\\text{그리고}\\qquad g(x)=f(x,b)$$ 이다. 도함수의 정의에 의해 $$g'(a)=\\lim_{h\\to0}\\frac{g(a+h)-g(a)}{h}$$ 이므로 식 (9.1)은 $$\\tag{9.2}\nf_x(a,b)=\\lim_{h\\to0}\\frac{f(a+h,b)-f(a,b)}{h}$$ 가 된다. 마찬가지로 $(a,b)$에서 $y$에 대한 $f$의 편도함수 $f_y(a,b)$는 $x$를 $x=a$로 고정하고 함수 $G(y)=f(a,y)$의 $b$에서의 보통 도함수를 구해 얻는다. $$\\tag{9.3}\nf_y(a,b)=\\lim_{h\\to0}\\frac{f(a,b+h)-f(a,b)}{h}.$$</p><p><b>편도함수의 표기(Notations for Partial Derivatives)</b> $z=f(x,y)$이면 다음과 같이 쓴다. $$\\begin{aligned}\nf_x(x,y)&=f_x=\\frac{\\partial f}{\\partial x}=\\frac{\\partial}{\\partial x}f(x,y)=\\frac{\\partial z}{\\partial x}=f_1=D_1f=D_xf\\\\\nf_y(x,y)&=f_y=\\frac{\\partial f}{\\partial y}=\\frac{\\partial}{\\partial y}f(x,y)=\\frac{\\partial z}{\\partial y}=f_2=D_2f=D_yf\n\\end{aligned}$$ 편도함수를 계산하려면, 식 (9.3)에서 $x$에 대한 편도함수가 $y$를 고정해 얻은 한 변수 함수 $g$의 <em>보통</em> 도함수일 뿐이라는 것만 기억하면 된다. 따라서 다음 규칙을 얻는다.</p><p><b>$z=f(x,y)$의 편도함수를 구하는 규칙(Rule for Finding Partial Derivatives)</b> <ol><li>$f_x$는 $y$를 상수로 보고 $f(x,y)$를 $x$에 대해 미분한다.</li><li>$f_y$는 $x$를 상수로 보고 $f(x,y)$를 $y$에 대해 미분한다.</li></ol></p>"
},
{
"note": "9.5",
"page": 2,
"kind": "Example",
"num": "9.1",
"title": "예제 9.1",
"html": "<p>$f(x,y)=x^3+x^2y^3-2y^2$이면 $f_x(2,1)$과 $f_y(2,1)$을 구하라. <b class=\"nlab\">풀이.</b> $y$를 상수로 두고 $x$에 대해 미분하면 $$f_x(x,y)=3x^2+2xy^3\\qquad\\text{그리고}\\qquad f_x(2,1)=16$$ 을 얻는다. $x$를 상수로 두고 $y$에 대해 미분하면 $$f_y(x,y)=3x^2y^2-4y\\qquad\\text{그리고}\\qquad f_y(2,1)=8$$ 을 얻는다.  <span class=\"nqed\">■</span> 더 알아보기: <a href=\"https://youtu.be/dfvnCHqzK54\" target=\"_blank\" rel=\"noopener\">https://youtu.be/dfvnCHqzK54</a></p>"
},
{
"note": "9.5",
"page": 3,
"kind": "Section",
"num": "",
"title": "방향도함수 (Directional Derivatives)",
"html": "<p>$z=f(x,y)$이면 편도함수 $f_x$와 $f_y$가 $$\\tag{9.4}\n\\begin{aligned}\nf_x(x_0,y_0)&=\\lim_{h\\to0}\\frac{f(x_0+h,y_0)-f(x_0,y_0)}{h}\\\\\nf_y(x_0,y_0)&=\\lim_{h\\to0}\\frac{f(x_0,y_0+h)-f(x_0,y_0)}{h}\n\\end{aligned}$$ 로 정의되며, $x$- 방향과 $y$- 방향, 즉 단위벡터 $\\vb i$와 $\\vb j$ 방향으로의 $z$의 변화율을 나타낸다는 것을 기억하자.</p><p>이제 임의의 단위벡터 $\\vb u=[a\\ b]$ 방향으로 $(x_0,y_0)$에서 $z$의 변화율을 구하고 싶다고 하자. (오른쪽 그림 참고.) 이를 위해 방정식이 $z=f(x,y)$인 곡면 $S$($f$의 그래프)를 생각하고 $z_0=f(x_0,y_0)$라 하자. 그러면 점 $P(x_0,y_0,z_0)$는 $S$ 위에 있다. $P$를 지나고 $\\vb u$ 방향인 수직 평면은 $S$와 곡선 $C$에서 만난다. (아래 그림 참고.) $P$에서 $C$의 접선 $T$의 기울기가 $\\vb u$ 방향으로의 $z$의 변화율이다. <p class=\"nfig\">(그림은 PDF 한국어판을 참고)</p> <p class=\"nfig\">그림(원본 p.3): 곡면 $S$: $z=f(x,y)$ 위의 점 $P(x_0,y_0,z_0)$와, $P$를 지나 $\\vb u$ 방향으로 세운 수직 평면이 $S$를 자르는 곡선 $C$, $P$에서 $C$의 접선 $T$, 그리고 $xy$-평면에 사영한 점 $P'$, $Q'$를 그린 그림.</p> $Q(x,y,z)$가 $C$ 위의 다른 점이고 $P'$, $Q'$이 $P$, $Q$를 $xy$-평면에 사영한 점이면 벡터 $\\overrightarrow{P'Q'}$은 $\\vb u$와 평행하므로 $$\\overrightarrow{P'Q'}=h\\vb u=[ha\\ hb]$$ 인 스칼라 $h$가 있다. 따라서 $x-x_0=ha$, $y-y_0=hb$, 즉 $x=x_0+ha$, $y=y_0+hb$이고 $$\\frac{\\Delta z}{h}=\\frac{z-z_0}{h}=\\frac{f(x_0+ha,y_0+hb)-f(x_0,y_0)}{h}$$ 이다. $h\\to0$의 극한을 취하면 $\\vb u$ 방향으로의 (거리에 대한) $z$의 변화율을 얻는데, 이것을 $\\vb u$ 방향으로의 $f$의 방향도함수라 한다. 참고: <a href=\"https://youtu.be/4tdyIGIEtNU\" target=\"_blank\" rel=\"noopener\">https://youtu.be/4tdyIGIEtNU</a></p>"
},
{
"note": "9.5",
"page": 4,
"kind": "Definition",
"num": "9.4",
"title": "정의 9.4: 방향도함수 (Directional derivative)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>단위벡터 $\\vb u=[a\\ b]$ 방향으로 $(x_0,y_0)$에서 $f$의 <b>방향도함수(directional derivative)</b>는 $$D_{\\vb u}f(x_0,y_0)=\\lim_{h\\to0}\\frac{f(x_0+ha,y_0+hb)-f(x_0,y_0)}{h}$$ 이다. 단 이 극한이 존재해야 한다.</p></div><p>정의 9.4를 식 (9.4)와 비교하면, $\\vb u=\\vb i=[1\\ 0]$이면 $D_{\\vb i}f=f_x$이고 $\\vb u=\\vb j=[0\\ 1]$이면 $D_{\\vb j}f=f_y$임을 안다. 다시 말해 $x$와 $y$에 대한 $f$의 편도함수는 방향도함수의 특별한 경우일 뿐이다. 참고: <a href=\"https://mathinsight.org/applet/gradient_directional_derivative_mountain\" target=\"_blank\" rel=\"noopener\">https://mathinsight.org/applet/gradient\\_directional\\_derivative\\_mountain</a></p>"
},
{
"note": "9.5",
"page": 4,
"kind": "Theorem",
"num": "9.1",
"title": "정리 9.1: 연쇄법칙 (The Chain Rule)",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$z=f(x,y)$가 $x$와 $y$의 미분가능한 함수이고, $x=g(t)$와 $y=h(t)$가 모두 $t$의 미분가능한 함수라 하자. 그러면 $z$는 $t$의 미분가능한 함수이고 $$\\frac{dz}{dt}=\\frac{\\partial f}{\\partial x}\\frac{dx}{dt}+\\frac{\\partial f}{\\partial y}\\frac{dy}{dt}$$ 이다.</p></div>"
},
{
"note": "9.5",
"page": 4,
"kind": "Theorem",
"num": "9.2",
"title": "정리 9.2",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$f$가 $x$와 $y$의 미분가능한 함수이면, $f$는 임의의 단위벡터 $\\vb u=[a\\ b]$ 방향으로 방향도함수를 가지며 $$D_{\\vb u}f(x,y)=f_x(x,y)a+f_y(x,y)b$$ 이다.</p></div><p><b class=\"nlab\">증명.</b> 한 변수 $h$의 함수 $g$를 $$g(h)=f(x_0+ha,y_0+hb)$$ 로 정의하면, 도함수의 정의에 의해 $$\\tag{9.5}\ng'(0)=\\lim_{h\\to0}\\frac{g(h)-g(0)}{h}=\\lim_{h\\to0}\\frac{f(x_0+ha,y_0+hb)-f(x_0,y_0)}{h}=D_{\\vb u}f(x_0,y_0)$$ 이다. 한편 $x=x_0+ha$, $y=y_0+hb$라 두면 $g(h)=f(x,y)$로 쓸 수 있으므로 연쇄법칙(정리 9.1)에 의해 $$g'(h)=\\frac{\\partial f}{\\partial x}\\frac{dx}{dh}+\\frac{\\partial f}{\\partial y}\\frac{dy}{dh}=f_x(x,y)a+f_y(x,y)b$$ 이다. 이제 $h=0$을 넣으면 $x=x_0$, $y=y_0$이고 $$\\tag{9.6}\ng'(0)=f_x(x_0,y_0)a+f_y(x_0,y_0)b$$ 이다. 식 (9.5)와 (9.6)을 비교하면 $$D_{\\vb u}f(x_0,y_0)=f_x(x_0,y_0)a+f_y(x_0,y_0)b.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "9.5",
"page": 5,
"kind": "Example",
"num": "9.2",
"title": "예제 9.2",
"html": "<p>$f(x,y)=x^3-3xy+4y^2$이고 $\\vb u$가 양의 $x$축과 각 $\\theta=\\pi/6$을 이루는 단위벡터일 때 방향도함수 $D_{\\vb u}f(x,y)$를 구하라. $D_{\\vb u}f(1,2)$는 얼마인가? <b class=\"nlab\">풀이.</b> $\\vb u=[\\cos\\theta\\ \\sin\\theta]=\\frac12[\\sqrt3\\ 1]$임에 주목하자. 그러면 $$\\begin{aligned}\nD_{\\vb u}f(x,y)&=f_x(x,y)\\cos\\theta+f_y(x,y)\\sin\\theta\\\\\n&=\\tfrac12\\left[(3x^2-3y)\\sqrt3+(-3x+8y)\\right]=\\tfrac12\\left[3\\sqrt3x^2-3x+(8-3\\sqrt3)y\\right]\n\\end{aligned}$$ 이다. 따라서 $$D_{\\vb u}f(1,2)=\\frac12\\left[3\\sqrt3(1)-3(1)+(8-3\\sqrt3)(2)\\right]=\\frac{13-3\\sqrt3}{2}.$$<span class=\"nqed\">■</span></p>"
},
{
"note": "9.5",
"page": 6,
"kind": "Section",
"num": "",
"title": "그래디언트 벡터 (The Gradient Vector)",
"html": "<p>정리 9.2로부터, 미분가능한 함수의 방향도함수는 두 벡터의 내적으로 쓸 수 있다는 것을 알 수 있다. $$\\tag{9.7}\n\\begin{aligned}\nD_{\\vb u}f(x,y)&=f_x(x,y)a+f_y(x,y)b\\\\\n&=[f_x(x,y)\\ f_y(x,y)]\\cdot[a\\ b]\\\\\n&=[f_x(x,y)\\ f_y(x,y)]\\cdot\\vb u.\n\\end{aligned}$$ 이 내적의 첫 번째 벡터는 방향도함수 계산뿐 아니라 다른 많은 곳에서도 나타난다. 그래서 여기에 특별한 이름($f$의 <b>그래디언트(gradient)</b>)과 특별한 기호($\\operatorname{grad}f$ 또는 $\\nabla f$, “나블라 $f$” 또는 “델 $f$”라고 읽는다)를 붙인다.</p>"
},
{
"note": "9.5",
"page": 6,
"kind": "Definition",
"num": "9.5",
"title": "정의 9.5: 그래디언트 (Gradient)",
"box": "defbox",
"html": "<div class=\"nbox ndefbox\"><p>$f$가 두 변수 $x$와 $y$의 함수이면, $f$의 <b>그래디언트(gradient)</b>는 다음으로 정의되는 벡터함수 $\\nabla f$이다. $$\\nabla f(x,y)=[f_x(x,y)\\ f_y(x,y)]=\\frac{\\partial f}{\\partial x}\\vb i+\\frac{\\partial f}{\\partial y}\\vb j.$$</p></div>"
},
{
"note": "9.5",
"page": 6,
"kind": "Example",
"num": "9.3",
"title": "예제 9.3",
"html": "<p>$f(x,y)=\\sin x+e^{xy}$이면 $$\\nabla f(x,y)=[f_x\\ f_y]=[\\cos x+ye^{xy}\\ \\ xe^{xy}]\\qquad\\text{그리고}\\qquad \\nabla f(0,1)=[2\\ 0]$$ 이다.</p><p>그래디언트 벡터의 이 기호를 쓰면, 미분가능한 함수의 방향도함수에 대한 식 (9.7)을 $$\\tag{9.8}\nD_{\\vb u}f(x,y)=\\nabla f(x,y)\\cdot\\vb u$$ 로 다시 쓸 수 있다. 이는 단위벡터 $\\vb u$ 방향의 방향도함수를 그래디언트 벡터의 $\\vb u$ 위로의 스칼라 사영(scalar projection)으로 나타낸 것이다.</p>"
},
{
"note": "9.5",
"page": 6,
"kind": "Example",
"num": "9.4",
"title": "예제 9.4",
"html": "<p>$f(x,y,z)=x\\sin yz$이면 (a) $f$의 그래디언트를 구하고 (b) $\\vb v=\\vb i+2\\vb j-\\vb k$ 방향으로 $(1,3,0)$에서 $f$의 방향도함수를 구하라. <b class=\"nlab\">풀이.</b> $f$의 그래디언트는 $$\\nabla f(x,y,z)=[f_x(x,y,z)\\ f_y(x,y,z)\\ f_z(x,y,z)]=[\\sin yz\\ \\ xz\\cos yz\\ \\ xy\\cos yz]$$ 이다. (b) $(1,3,0)$에서 $\\nabla f(1,3,0)=[0\\ 0\\ 3]$이다. $\\vb v=\\vb i+2\\vb j-\\vb k$ 방향의 단위벡터는 $$\\vb u=\\frac1{\\sqrt6}[1\\ 2\\ -1]$$ 이다. 따라서 $$D_{\\vb u}f(1,3,0)=\\nabla f(1,3,0)\\cdot\\vb u=[0\\ 0\\ 3]\\cdot\\frac1{\\sqrt6}[1\\ 2\\ -1]=-\\sqrt{\\tfrac32}$$ 이다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "9.5",
"page": 7,
"kind": "Section",
"num": "",
"title": "방향도함수의 최대화 (Maximizing the Directional Derivative)",
"html": ""
},
{
"note": "9.5",
"page": 7,
"kind": "Theorem",
"num": "9.3",
"title": "정리 9.3",
"box": "thmbox",
"html": "<div class=\"nbox nthmbox\"><p>$f$가 두 변수 또는 세 변수의 미분가능한 함수라 하자. 방향도함수 $D_{\\vb u}f(\\vb x)$의 최댓값은 $\\|\\nabla f(\\vb x)\\|$이고, 이 최댓값은 $\\vb u$가 그래디언트 벡터 $\\nabla f(\\vb x)$와 같은 방향일 때 나타난다.</p></div><p><b class=\"nlab\">증명.</b> 식 (9.8)에서 $$D_{\\vb u}f=\\nabla f\\cdot\\vb u=\\|\\nabla f\\|\\|\\vb u\\|\\cos\\theta=\\|\\nabla f\\|\\cos\\theta\\le\\|\\nabla f\\|$$ 이다. 여기서 $\\theta$는 $\\nabla f$와 $\\vb u$ 사이의 각이다. $\\cos\\theta$의 최댓값은 1이고 $\\theta=0$일 때 나타난다. 따라서 $D_{\\vb u}f$의 최댓값은 $\\|\\nabla f\\|$이고, $\\theta=0$, 즉 $\\vb u$가 $\\nabla f$와 같은 방향일 때 나타난다.  <span class=\"nqed\">■</span></p>"
},
{
"note": "9.5",
"page": 7,
"kind": "Example",
"num": "9.5",
"title": "예제 9.5",
"html": "<p>(a) $f(x,y)=xe^y$일 때, 점 $P(2,0)$에서 $P$부터 $Q(\\frac12,2)$로 향하는 방향으로의 $f$의 변화율을 구하라. (b) $f$는 어느 방향으로 최대 변화율을 가지는가? 그 최대 변화율은 얼마인가? <b class=\"nlab\">풀이.</b> (a) 먼저 그래디언트 벡터를 계산한다. $$\\nabla f(x,y)=[f_x\\ f_y]=[e^y\\ \\ xe^y]\\qquad\\text{그리고}\\qquad \\nabla f(2,0)=[1\\ 2]$$ $\\overrightarrow{PQ}=[-\\frac32\\ 2]$ 방향의 단위벡터는 $\\vb u=[-\\frac35\\ \\frac45]$이므로, $P$에서 $Q$로 향하는 방향으로의 $f$의 변화율은 $$D_{\\vb u}f(2,0)=\\nabla f(2,0)\\cdot\\vb u=[1\\ 2]\\cdot\\left[-\\tfrac35\\ \\tfrac45\\right]=1$$ 이다. (b) 정리 9.3에 따르면 $f$는 그래디언트 벡터 $\\nabla f(2,0)=[1\\ 2]$의 방향으로 가장 빨리 증가한다. 최대 변화율은 $$\\|\\nabla f(2,0)\\|=\\|[1\\ 2]\\|=\\sqrt5$$ 이다.  <span class=\"nqed\">■</span> <p class=\"nfig\">그림(원본 p.7): $f(x,y)=xe^y$의 등위곡선들과 점 $(2,0)$에서 그래디언트 벡터 $\\nabla f(2,0)$가 등위곡선에 수직으로 그려진 그림, 그리고 $f$의 그래프 곡면.</p> 더 알아보기: <a href=\"https://youtu.be/_-02ze7tf08\" target=\"_blank\" rel=\"noopener\">https://youtu.be/\\_-02ze7tf08</a></p>"
},
{
"note": "9.5",
"page": 8,
"kind": "Section",
"num": "",
"title": "등위곡면의 접평면 (Tangent Planes to Level Surfaces)",
"html": "<p>$S$가 방정식이 $F(x,y,z)=k$인 곡면, 즉 세 변수 함수 $F$의 <b>등위곡면(level surface)</b>이라 하고, $P(x_0,y_0,z_0)$를 $S$ 위의 점이라 하자. $C$를 곡면 $S$ 위에 놓여 점 $P$를 지나는 임의의 곡선이라 하자. 곡선 $C$는 연속인 벡터함수 $\\vb r(t)=[x(t)\\ y(t)\\ z(t)]$로 나타난다는 것을 기억하자. $P$에 대응하는 매개변숫값을 $t_0$, 즉 $\\vb r(t_0)=[x_0\\ y_0\\ z_0]$이라 하자. $C$는 $S$ 위에 있으므로 임의의 점 $(x(t),y(t),z(t))$는 $S$의 방정식을 만족해야 한다. 즉 $$\\tag{9.9}\nF(x(t),y(t),z(t))=k$$ 이다. $x$, $y$, $z$가 $t$의 미분가능한 함수이고 $F$도 미분가능하면, 연쇄법칙을 써서 식 (9.9)의 양변을 다음과 같이 미분할 수 있다. $$\\tag{9.10}\n\\frac{\\partial F}{\\partial x}\\frac{dx}{dt}+\\frac{\\partial F}{\\partial y}\\frac{dy}{dt}+\\frac{\\partial F}{\\partial z}\\frac{dz}{dt}=0.$$ 그런데 $\\nabla F=[F_x\\ F_y\\ F_z]$이고 $\\vb r'(t)=[x'(t)\\ y'(t)\\ z'(t)]$이므로 식 (9.10)은 내적으로 $$\\nabla F\\cdot\\vb r'(t)=0$$ 이라 쓸 수 있다. 특히 $t=t_0$일 때 $\\vb r(t_0)=[x_0\\ y_0\\ z_0]$이므로 $$\\tag{9.11}\n\\nabla F(x_0,y_0,z_0)\\cdot\\vb r'(t_0)=0$$ 이다. 식 (9.11)은 $P$에서의 그래디언트 벡터 $\\nabla F(x_0,y_0,z_0)$가 $P$를 지나는 $S$ 위의 임의의 곡선 $C$의 접선벡터 $\\vb r'(t_0)$에 수직이라는 뜻이다. (오른쪽 그림 참고.) 따라서 $\\nabla F(x_0,y_0,z_0)\\ne\\mathbf{0}$이면, 등위곡면 $F(x,y,z)=k$의 $P(x_0,y_0,z_0)$에서의 <b>접평면(tangent plane)</b>을 $P$를 지나고 법선벡터가 $\\nabla F(x_0,y_0,z_0)$인 평면으로 정의하는 것이 자연스럽다. 평면의 표준 방정식을 이용하면 이 접평면의 방정식을 $$\\tag{9.12}\nF_x(x_0,y_0,z_0)(x-x_0)+F_y(x_0,y_0,z_0)(y-y_0)+F_z(x_0,y_0,z_0)(z-z_0)=0$$ 으로 쓸 수 있다. <p class=\"nfig\">그림(원본 p.8): 곡면 $S$ 위의 점 $P$에서 그래디언트 벡터 $\\nabla F(x_0,y_0,z_0)$가 위로 서 있고, $P$를 지나는 곡면 위의 여러 곡선의 접선벡터 $\\vb r'(t_0)$들이 모두 이에 수직인 하나의 평면, 즉 접평면(tangent plane)을 이루는 그림.</p></p>"
},
{
"note": "9.5",
"page": 9,
"kind": "Example",
"num": "9.6",
"title": "예제 9.6",
"html": "<p>타원면 $$\\frac{x^2}{4}+y^2+\\frac{z^2}{9}=3$$ 의 점 $(-2,1,-3)$에서의 접평면의 방정식을 구하라. <b class=\"nlab\">풀이.</b> 이 타원면은 함수 $$F(x,y,z)=\\frac{x^2}{4}+y^2+\\frac{z^2}{9}$$ 의 ($k=3$인) 등위곡면이다. 따라서 $$F_x(x,y,z)=\\frac x2,\\qquad F_y(x,y,z)=2y,\\qquad F_z(x,y,z)=\\frac{2z}{9},$$ $$F_x(-2,1,-3)=-1,\\qquad F_y(-2,1,-3)=2,\\qquad F_z(-2,1,-3)=-\\frac23$$ 이다. 그러면 식 (9.12)는 $(-2,1,-3)$에서의 접평면의 방정식을 $$-(x+2)+2(y-1)-\\frac23(z+3)=0$$ 으로 주고, 이를 정리하면 $3x-6y+2z=-18$이다.  <span class=\"nqed\">■</span></p><p>곡면 $S$의 방정식이 $z=f(x,y)$ 꼴인(즉 $S$가 두 변수 함수 $f$의 그래프인) 특별한 경우에는 방정식을 $$F(x,y,z)=f(x,y)-z=0$$ 으로 다시 쓰고 $S$를 $F$의 ($k=0$인) 등위곡면으로 볼 수 있다. 그러면 $$F_x(x_0,y_0,z_0)=f_x(x_0,y_0),\\qquad F_y(x_0,y_0,z_0)=f_y(x_0,y_0),\\qquad F_z(x_0,y_0,z_0)=-1$$ 이므로 식 (9.12)는 $$\\tag{9.13}\nf_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)-(z-z_0)=0$$ 이 된다.</p>"
},
{
"note": "9.5",
"page": 9,
"kind": "Example",
"num": "9.7",
"title": "예제 9.7",
"html": "<p>타원 포물면 $z=2x^2+y^2$의 점 $(1,1,3)$에서의 접평면을 구하라. <b class=\"nlab\">풀이.</b> $f(x,y)=2x^2+y^2$이라 하자. 그러면 $$f_x(x,y)=4x,\\qquad f_y(x,y)=2y,\\qquad f_x(1,1)=4,\\qquad f_y(1,1)=2$$ 이다. 그러면 (9.13)은 $(1,1,3)$에서의 접평면의 방정식을 $$z-3=4(x-1)+2(y-1)\\qquad\\text{또는}\\qquad z=4x+2y-3$$ 으로 준다.  <span class=\"nqed\">■</span></p>"
}
]
};
