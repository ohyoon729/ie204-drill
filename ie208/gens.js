/* IE208 drill — calculation generators.
   Every problem is solvable with a basic calculator: critical values are printed in the problem
   (as on the exam), and each solution is laid out as a working table. */
(function (G) {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const sum = a => a.reduce((s, x) => s + x, 0);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fix = x => Math.round(x * 1e9) / 1e9;
  const rd = (x, d) => { const m = Math.pow(10, d); return Math.round(x * m) / m; };
  const f = (x, d = 4) => { const v = rd(x, d); return (Object.is(v, -0) ? 0 : v).toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: 0 }); };
  const fd = (x, d) => rd(x, d).toFixed(d);
  const coin = () => Math.random() < 0.5;
  function draw(make, ok) { for (let i = 0; i < 3000; i++) { const v = make(); if (ok(v)) return v; } return make(); }
  // standard normal cdf
  function Phi(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)); const d = 0.3989422804 * Math.exp(-z * z / 2);
    const p = d * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z >= 0 ? 1 - p : p; }
  const C = G.CRIT;
  const tc = (a, df) => C.t[String(a)][String(df)] ?? C.t[String(a)][String(df > 40 ? (df > 60 ? 120 : 60) : 40)];
  const fc = (a, d1, d2) => C.F[String(a)][d1 + ',' + d2];
  const chic = (a, df) => C.chi[String(a)][String(df)];
  const qc = (k, v) => C.q['0.05'][k + ',' + v];
  const ZC = [[90, 1.645], [95, 1.96], [99, 2.576]];
  const ZA = { 0.10: 1.282, 0.05: 1.645, 0.025: 1.96, 0.01: 2.326, 0.005: 2.576 };

  // multiple choice from a numeric answer: ans and wrong values formatted with fmt
  function mc(q, ans, wrong, fmt) {
    const A = fmt(ans), seen = new Set([A]), opts = [A];
    for (const w of wrong) { if (!isFinite(w)) continue; const s = fmt(w); if (!seen.has(s)) { seen.add(s); opts.push(s); } if (opts.length === 4) break; }
    const step = Math.max(Math.abs(ans) * 0.15, 0.05);
    for (let k = 1; opts.length < 4 && k < 60; k++) { const s = fmt(ans + step * Math.ceil(k / 2) * (k % 2 ? 1 : -1)); if (!seen.has(s)) { seen.add(s); opts.push(s); } }
    const ord = shuffle([...opts.keys()]); q.t = 'mc'; q.o = ord.map(i => opts[i]); q.a = ord.indexOf(0); q.as = A; return q;
  }
  function mcs(q, right, wrongs) { // string options
    const opts = [right, ...wrongs.filter((w, i, a) => w !== right && a.indexOf(w) === i)].slice(0, 4);
    const ord = shuffle([...opts.keys()]); q.t = 'mc'; q.o = ord.map(i => opts[i]); q.a = ord.indexOf(0); q.as = right; return q;
  }
  function num(q, ans, d, tol) { q.t = 'num'; q.a = fix(ans); q.as = f(ans, d); q.tol = tol ?? Math.max(Math.abs(ans) * 0.01, 0.5 * Math.pow(10, -d)); return q; }
  const tb = (h, r) => ({ h, r });
  const mini = (h, r) => `<div class="scroll"><table class="mini"><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${r.map(row => `<tr>${row.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const anovaT = (rows) => tb(['Source', 'df', 'SS', 'MS', 'F'], rows);

  const GEN = [
  // ================= 10.1 =================
  { u: '10.1', p: 21, s: '모비율 양측 신뢰구간', f() {
    const [cl, z] = pick(ZC);
    const d = draw(() => { const n = pick([200, 250, 400, 500, 800, 1000, 1250]); const x = ri(Math.ceil(n * 0.04), Math.floor(n * 0.6)); return { n, x }; }, d => d.x > 5 && d.n - d.x > 5);
    const ph = d.x / d.n, se = Math.sqrt(ph * (1 - ph) / d.n), h = z * se, low = coin();
    const ans = low ? ph - h : ph + h;
    const q = { q: `A random sample of <b>${d.n}</b> items has <b>${d.x}</b> items with a particular characteristic. Find the <b>${low ? 'lower' : 'upper'}</b> bound of the ${cl}% two-sided confidence interval for the population proportion $p$. (Round to 4 decimals.)`,
      qk: `표본 <b>${d.n}</b>개 중 특성을 가진 것이 <b>${d.x}</b>개다. 모비율 $p$의 ${cl}% 양측 신뢰구간의 <b>${low ? '하한' : '상한'}</b>을 구하시오. (소수 넷째 자리)`,
      tbl: tb(['Critical values', ''], [['$z_{0.05}$', '1.645'], ['$z_{0.025}$', '1.960'], ['$z_{0.005}$', '2.576']]),
      x: `① $\\hat p = ${d.x}/${d.n} = ${f(ph)}$<br>② $\\text{s.e.}(\\hat p)=\\sqrt{\\hat p(1-\\hat p)/n}=\\sqrt{${f(ph)}\\times${f(1 - ph)}/${d.n}}=${f(se, 5)}$<br>③ ${cl}% → $z_{${f((1 - cl / 100) / 2, 3)}}=${z}$, 반폭 $=${z}\\times${f(se, 5)}=${f(h)}$<br>④ $p \\in (${f(ph - h)},\\ ${f(ph + h)})$ → ${low ? '하한' : '상한'} <b>${f(ans)}</b>` };
    const zw = cl === 95 ? 1.645 : cl === 99 ? 2.326 : 1.282;
    return mc(q, ans, [low ? ph - zw * se : ph + zw * se, low ? ph - z * ph * (1 - ph) / d.n : ph + z * ph * (1 - ph) / d.n, low ? ph - z * Math.sqrt(ph * (1 - ph) / (d.n - d.x)) : ph + z * Math.sqrt(ph * (1 - ph) / (d.n - d.x)), low ? ph + h : ph - h], v => fd(v, 4));
  } },
  { u: '10.1', p: 40, s: '모비율 z 검정 (연속성 수정)', f() {
    const p0 = pick([0.2, 0.25, 0.3, 0.4, 0.5]);
    const d = draw(() => { const n = pick([40, 50, 60, 80, 100, 120, 150, 200]); const x = Math.round(n * p0 + ri(-12, 12)); return { n, x }; }, d => Math.abs(d.x - d.n * p0) > 1 && d.n * p0 >= 5 && d.n * (1 - p0) >= 5 && d.x > 0 && d.x < d.n);
    const m = d.n * p0, sd = Math.sqrt(d.n * p0 * (1 - p0)), cc = d.x - m > 0 ? -0.5 : 0.5, z = (d.x - m + cc) / sd;
    const askZ = coin();
    const q = { q: `In a sample of <b>${d.n}</b>, <b>${d.x}</b> have the characteristic. Test $H_0: p=${p0}$ versus $H_A: p\\neq${p0}$ using the normal approximation <b>with the continuity correction</b>. ${askZ ? 'What is the $z$-statistic? (2 decimals)' : 'What is the conclusion at $\\alpha=0.05$? ($z_{0.025}=1.96$)'}`,
      qk: `표본 <b>${d.n}</b>개 중 <b>${d.x}</b>개가 특성을 가진다. 연속성 수정을 쓴 정규근사로 $H_0: p=${p0}$ 대 $H_A: p\\neq${p0}$를 검정한다. ${askZ ? '$z$ 통계량은? (소수 둘째 자리)' : '$\\alpha=0.05$에서 결론은? ($z_{0.025}=1.96$)'}`,
      x: `① $np_0=${d.n}\\times${p0}=${f(m)}$, $\\sqrt{np_0(1-p_0)}=${f(sd)}$ (검정이니 $\\hat p$이 아니라 $p_0$!)<br>② $x-np_0=${f(d.x - m)}$ ${d.x - m > 0 ? '> 0.5 → 0.5를 뺌' : '< −0.5 → 0.5를 더함'}<br>③ $z=\\frac{${d.x}-${f(m)}${cc > 0 ? '+' : '-'}0.5}{${f(sd)}}=${fd(z, 2)}$<br>④ $|z|=${fd(Math.abs(z), 2)}$ ${Math.abs(z) > 1.96 ? '> 1.96 → <b>기각</b>' : '≤ 1.96 → <b>채택</b>'} (p-value $=2\\Phi(-|z|)\\approx${fd(2 * Phi(-Math.abs(z)), 4)}$)` };
    if (askZ) return mc(q, z, [(d.x - m) / sd, (d.x - m - cc) / sd, (d.x / d.n - p0) / Math.sqrt((d.x / d.n) * (1 - d.x / d.n) / d.n), -z], v => fd(v, 2));
    const rej = Math.abs(z) > 1.96;
    return mcs(q, rej ? 'Reject $H_0$ (|z| > 1.96)' : 'Accept $H_0$ (|z| ≤ 1.96)', [rej ? 'Accept $H_0$ (|z| ≤ 1.96)' : 'Reject $H_0$ (|z| > 1.96)', 'Reject $H_0$ because $z<0$', 'Cannot decide without the exact binomial p-value']);
  } },
  { u: '10.1', p: 55, s: '표본 크기 (최악의 경우)', f() {
    const [cl, z] = pick(ZC), L = pick([0.02, 0.03, 0.04, 0.05, 0.06, 0.08, 0.1]);
    const raw = z * z / (L * L), n = Math.ceil(raw - 1e-9);
    const q = { q: `How large a sample is needed so that a ${cl}% two-sided confidence interval for $p$ has length at most <b>${L}</b>, when nothing is known about $p$ (worst case)?`,
      qk: `$p$에 대해 아무것도 모를 때(최악의 경우), $p$의 ${cl}% 양측 신뢰구간 길이가 최대 <b>${L}</b>가 되려면 표본이 몇 개 필요한가?`,
      tbl: tb(['Critical values', ''], [['$z_{0.05}$', '1.645'], ['$z_{0.025}$', '1.960'], ['$z_{0.005}$', '2.576']]),
      x: `$L=2z_{\\alpha/2}\\sqrt{\\hat p(1-\\hat p)/n}$, 최악은 $\\hat p(1-\\hat p)=1/4$ → $n=\\frac{z_{\\alpha/2}^2}{L^2}=\\frac{${z}^2}{${L}^2}=${f(raw, 1)}$ → 올림 <b>${n}</b>. ($L$은 구간 전체 길이, 반폭이 아니에요.)` };
    return mc(q, n, [Math.ceil(raw / 4), Math.ceil(4 * raw), Math.ceil((cl === 99 ? 1.96 : 2.576) ** 2 / L / L), Math.floor(raw)], v => String(Math.round(v)));
  } },
  { u: '10.1', p: 8, s: '이항분포의 정규근사 (연속성 수정)', f() {
    const d = draw(() => { const n = pick([20, 30, 40, 50, 60, 100]), p = pick([0.2, 0.25, 0.3, 0.4, 0.5]); const m = n * p; const x = Math.round(m + ri(-5, 5)); return { n, p, m, x }; }, d => d.m >= 5 && d.n * (1 - d.p) >= 5 && d.x !== d.m && d.x > 0);
    const sd = Math.sqrt(d.n * d.p * (1 - d.p)), le = coin();
    const z = le ? (d.x + 0.5 - d.m) / sd : (d.x - 0.5 - d.m) / sd, zr = rd(z, 2), ans = le ? Phi(zr) : 1 - Phi(zr);
    const z0 = rd((d.x - d.m) / sd, 2), zw = rd(le ? (d.x - 0.5 - d.m) / sd : (d.x + 0.5 - d.m) / sd, 2);
    const q = { q: `$X \\sim B(${d.n},\\ ${d.p})$. Use the normal approximation with the continuity correction to find $P(X ${le ? '\\le' : '\\ge'} ${d.x})$. (Round $z$ to 2 decimals, answer to 4 decimals.)`,
      qk: `$X \\sim B(${d.n},\\ ${d.p})$. 연속성 수정을 쓴 정규근사로 $P(X ${le ? '\\le' : '\\ge'} ${d.x})$를 구하시오. ($z$는 소수 둘째 자리, 답은 넷째 자리)`,
      x: `① $np=${f(d.m)}$, $\\sqrt{np(1-p)}=${f(sd)}$<br>② ${le ? `$X\\le${d.x}$ → 막대 ${d.x}의 오른쪽 끝 ${d.x}+0.5` : `$X\\ge${d.x}$ → 막대 ${d.x}의 왼쪽 끝 ${d.x}-0.5`}<br>③ $z=\\frac{${le ? d.x + 0.5 : d.x - 0.5}-${f(d.m)}}{${f(sd)}}=${fd(zr, 2)}$<br>④ ${le ? `$\\Phi(${fd(zr, 2)})$` : `$1-\\Phi(${fd(zr, 2)})$`} $=$ <b>${fd(ans, 4)}</b>` };
    return mc(q, ans, [le ? Phi(z0) : 1 - Phi(z0), le ? Phi(zw) : 1 - Phi(zw), le ? 1 - Phi(zr) : Phi(zr)], v => fd(v, 4));
  } },
  // ================= 10.2 =================
  { u: '10.2', p: 67, s: '두 모비율 차이의 신뢰구간', f() {
    const [cl, z] = pick(ZC);
    const d = draw(() => { const n = pick([200, 300, 400, 500, 600]), m = pick([200, 250, 300, 400, 500]); return { n, m, x: ri(Math.ceil(n * 0.08), Math.floor(n * 0.5)), y: ri(Math.ceil(m * 0.05), Math.floor(m * 0.45)) }; }, d => d.x > 5 && d.y > 5);
    const pa = d.x / d.n, pb = d.y / d.m, se = Math.sqrt(pa * (1 - pa) / d.n + pb * (1 - pb) / d.m), h = z * se, low = coin(), ans = low ? pa - pb - h : pa - pb + h;
    const pp = (d.x + d.y) / (d.n + d.m), sep = Math.sqrt(pp * (1 - pp) * (1 / d.n + 1 / d.m));
    const q = { q: `Population A: <b>${d.x}</b> successes out of <b>${d.n}</b>. Population B: <b>${d.y}</b> successes out of <b>${d.m}</b>. Find the <b>${low ? 'lower' : 'upper'}</b> bound of the ${cl}% two-sided confidence interval for $p_A-p_B$. (4 decimals)`,
      qk: `모집단 A: <b>${d.n}</b>개 중 성공 <b>${d.x}</b>개, 모집단 B: <b>${d.m}</b>개 중 성공 <b>${d.y}</b>개. $p_A-p_B$의 ${cl}% 양측 신뢰구간의 <b>${low ? '하한' : '상한'}</b>은? (소수 넷째 자리)`,
      tbl: tb(['Critical values', ''], [['$z_{0.05}$', '1.645'], ['$z_{0.025}$', '1.960'], ['$z_{0.005}$', '2.576']]),
      x: `① $\\hat p_A=${f(pa)}$, $\\hat p_B=${f(pb)}$, $\\hat p_A-\\hat p_B=${f(pa - pb)}$<br>② $\\text{s.e.}=\\sqrt{\\frac{${f(pa)}(${f(1 - pa)})}{${d.n}}+\\frac{${f(pb)}(${f(1 - pb)})}{${d.m}}}=${f(se, 5)}$ (신뢰구간은 합동 추정치를 쓰지 않아요)<br>③ 반폭 $${z}\\times${f(se, 5)}=${f(h)}$ → <b>${f(ans)}</b>` };
    return mc(q, ans, [low ? pa - pb - z * sep : pa - pb + z * sep, low ? pa - pb - (cl === 95 ? 1.645 : 1.96) * se : pa - pb + (cl === 95 ? 1.645 : 1.96) * se, low ? pa - pb + h : pa - pb - h], v => fd(v, 4));
  } },
  { u: '10.2', p: 70, s: '두 모비율 z 검정 (합동 추정치)', f() {
    const d = draw(() => { const n = pick([100, 150, 200, 250, 300]), m = pick([100, 150, 200, 250]); return { n, m, x: ri(Math.ceil(n * 0.1), Math.floor(n * 0.5)), y: ri(Math.ceil(m * 0.1), Math.floor(m * 0.5)) }; }, d => d.x > 5 && d.y > 5);
    const pa = d.x / d.n, pb = d.y / d.m, pp = (d.x + d.y) / (d.n + d.m), se = Math.sqrt(pp * (1 - pp) * (1 / d.n + 1 / d.m)), z = (pa - pb) / se;
    const sen = Math.sqrt(pa * (1 - pa) / d.n + pb * (1 - pb) / d.m), what = pick(['z', 'p', 'dec']);
    const q = { q: `Population A: <b>${d.x}</b> of <b>${d.n}</b>; population B: <b>${d.y}</b> of <b>${d.m}</b>. For $H_0: p_A=p_B$ versus $H_A: p_A\\neq p_B$, ${what === 'p' ? 'what is the pooled estimate $\\hat p$? (4 decimals)' : what === 'z' ? 'what is the $z$-statistic? (2 decimals)' : 'what is the conclusion at $\\alpha=0.05$? ($z_{0.025}=1.96$)'}`,
      qk: `A: <b>${d.n}</b>개 중 <b>${d.x}</b>, B: <b>${d.m}</b>개 중 <b>${d.y}</b>. $H_0: p_A=p_B$ 대 $H_A: p_A\\neq p_B$에서 ${what === 'p' ? '합동 추정치 $\\hat p$은? (소수 넷째 자리)' : what === 'z' ? '$z$ 통계량은? (소수 둘째 자리)' : '$\\alpha=0.05$에서 결론은?'}`,
      x: `① 합동 추정치 $\\hat p=\\frac{x+y}{n+m}=\\frac{${d.x + d.y}}{${d.n + d.m}}=${f(pp)}$ ($H_0$가 $p_A=p_B$를 가정하니까)<br>② $\\sqrt{\\hat p(1-\\hat p)(\\frac1n+\\frac1m)}=${f(se, 5)}$<br>③ $z=\\frac{${f(pa)}-${f(pb)}}{${f(se, 5)}}=${fd(z, 2)}$ → $|z|$ ${Math.abs(z) > 1.96 ? '> 1.96 → <b>기각</b>' : '≤ 1.96 → <b>채택</b>'} (p-value $\\approx${fd(2 * Phi(-Math.abs(z)), 4)}$)` };
    if (what === 'p') return mc(q, pp, [(pa + pb) / 2, pa - pb, d.x / (d.n + d.m)], v => fd(v, 4));
    if (what === 'z') return mc(q, z, [(pa - pb) / sen, -z, (pa - pb) / (pp * (1 - pp) * (1 / d.n + 1 / d.m))], v => fd(v, 2));
    const rej = Math.abs(z) > 1.96; return mcs(q, rej ? 'Reject $H_0$: the proportions differ' : 'Accept $H_0$: no evidence the proportions differ', [rej ? 'Accept $H_0$: no evidence the proportions differ' : 'Reject $H_0$: the proportions differ', 'Reject $H_0$ only if $\\hat p_A>\\hat p_B$', 'Accept $H_0$ because the pooled estimate is used']);
  } },
  // ================= 10.3 GOF =================
  { u: '10.3G', p: 103, s: '적합도 검정 (카이제곱)', f() {
    const sets = [[[1 / 3, 1 / 3, 1 / 3], 'equal'], [[0.25, 0.25, 0.25, 0.25], 'equal'], [[0.2, 0.2, 0.2, 0.2, 0.2], 'equal'], [[0.2, 0.5, 0.3], ''], [[0.1, 0.3, 0.6], ''], [[0.4, 0.35, 0.25], ''], [[0.1, 0.2, 0.3, 0.4], '']];
    const [P] = pick(sets), k = P.length;
    const d = draw(() => { const n = pick(k === 3 && P[0] === 1 / 3 ? [60, 90, 120, 150] : [60, 80, 100, 120, 200]); const e = P.map(p => n * p); const x = e.map(v => Math.max(1, Math.round(v + ri(-Math.ceil(v * 0.3), Math.ceil(v * 0.3))))); x[k - 1] = n - sum(x.slice(0, -1)); return { n, e, x }; },
      d => d.x[k - 1] > 0 && d.e.every(v => v >= 5 && Number.isInteger(rd(v, 6))));
    const terms = d.x.map((x, i) => (x - d.e[i]) ** 2 / d.e[i]), X2 = sum(terms), cv = chic(0.05, k - 1), what = pick(['x2', 'x2', 'df', 'dec', 'e']);
    const labels = ['A', 'B', 'C', 'D', 'E'].slice(0, k), ei = ri(0, k - 1);
    const q = { q: `Observed frequencies in ${k} categories are below. Test $H_0: ${P.map((p, i) => `p_${i + 1}=${p === 1 / 3 ? '1/3' : p}`).join(',\\ ')}$. ${what === 'x2' ? 'What is the Pearson chi-square statistic $X^2$? (2 decimals)' : what === 'df' ? 'With how many degrees of freedom is $X^2$ compared?' : what === 'e' ? `What is the expected frequency of category ${labels[ei]}?` : `What is the conclusion at $\\alpha=0.05$? ($\\chi^2_{0.05,${k - 1}}=${cv}$)`}`,
      qk: `${k}개 범주의 관측도수가 아래와 같다. $H_0$를 검정한다. ${what === 'x2' ? '피어슨 카이제곱 통계량 $X^2$은? (소수 둘째 자리)' : what === 'df' ? '$X^2$은 자유도 몇과 비교하는가?' : what === 'e' ? `범주 ${labels[ei]}의 기대도수는?` : `$\\alpha=0.05$에서 결론은? ($\\chi^2_{0.05,${k - 1}}=${cv}$)`}`,
      tbl: tb(['Category', ...labels, 'Total'], [['Observed $x_i$', ...d.x, d.n]]),
      x: `기대도수 $e_i=np_i^*$, 각 항 $\\frac{(x_i-e_i)^2}{e_i}$:` + mini(['', ...labels], [['$x_i$', ...d.x], ['$e_i$', ...d.e.map(v => f(v, 2))], ['항', ...terms.map(v => f(v, 3))]]) + `$X^2=${f(X2, 3)}$, 자유도 $k-1=${k - 1}$, $\\chi^2_{0.05,${k - 1}}=${cv}$ → ${X2 > cv ? '<b>기각</b> (관측이 가정한 비율과 맞지 않음)' : '<b>채택</b> (가정한 비율이 그럴듯함)'}` };
    if (what === 'x2') return mc(q, X2, [sum(d.x.map((x, i) => (x - d.e[i]) ** 2 / x)), sum(d.x.map((x, i) => (x - d.e[i]) ** 2)) / d.n, X2 / (k - 1)], v => fd(v, 2));
    if (what === 'df') return mc(q, k - 1, [k, d.n - 1, d.n - k], v => String(v));
    if (what === 'e') return mc(q, d.e[ei], [d.x[ei], d.n / k, d.e[ei] / d.n * 100], v => f(v, 2));
    const rej = X2 > cv; return mcs(q, rej ? `Reject $H_0$ ($X^2>${cv}$)` : `Accept $H_0$ ($X^2\\le${cv}$)`, [rej ? `Accept $H_0$ ($X^2\\le${cv}$)` : `Reject $H_0$ ($X^2>${cv}$)`, 'Reject $H_0$ because some $x_i \\neq e_i$', 'Accept $H_0$ because $\\sum x_i=n$']);
  } },
  // ================= 10.3 Independence =================
  { u: '10.3I', p: 117, s: '독립성 검정 (분할표)', f() {
    const r = 2, c = pick([2, 3]);
    const d = draw(() => { const R = [pick([40, 50, 60, 80, 100]), pick([40, 50, 60, 80, 100])]; const x = R.map(t => { const a = []; let left = t; for (let j = 0; j < c - 1; j++) { const v = ri(Math.round(t / c * 0.5), Math.round(t / c * 1.5)); a.push(v); left -= v; } a.push(left); return a; }); return { R, x }; },
      d => d.x.every(row => row.every(v => v > 0)) && (() => { const n = sum(d.R); const Cc = [...Array(c).keys()].map(j => d.x[0][j] + d.x[1][j]); return Cc.every(cc => d.R.every(rr => rr * cc / n >= 5)); })());
    const n = sum(d.R), Cc = [...Array(c).keys()].map(j => d.x[0][j] + d.x[1][j]);
    const e = d.R.map(rr => Cc.map(cc => rr * cc / n)), terms = d.x.map((row, i) => row.map((v, j) => (v - e[i][j]) ** 2 / e[i][j])), X2 = sum(terms.flat()), df = (r - 1) * (c - 1), cv = chic(0.05, df);
    const what = pick(['e', 'x2', 'df', 'dec']), ci = ri(0, 1), cj = ri(0, c - 1);
    const cols = ['Level 1', 'Level 2', 'Level 3'].slice(0, c);
    const q = { q: `A two-way contingency table is given. For the test of independence, ${what === 'e' ? `what is the expected frequency $e_{${ci + 1}${cj + 1}}$? (2 decimals)` : what === 'x2' ? 'what is the Pearson chi-square statistic? (2 decimals)' : what === 'df' ? 'what are the degrees of freedom?' : `what is the conclusion at $\\alpha=0.05$? ($\\chi^2_{0.05,${df}}=${cv}$)`}`,
      qk: `이원 분할표가 주어졌다. 독립성 검정에서 ${what === 'e' ? `기대도수 $e_{${ci + 1}${cj + 1}}$은? (소수 둘째 자리)` : what === 'x2' ? '피어슨 카이제곱 통계량은? (소수 둘째 자리)' : what === 'df' ? '자유도는?' : `$\\alpha=0.05$에서 결론은? ($\\chi^2_{0.05,${df}}=${cv}$)`}`,
      tbl: tb(['', ...cols, 'Total'], [['Group 1', ...d.x[0], d.R[0]], ['Group 2', ...d.x[1], d.R[1]], ['Total', ...Cc, n]]),
      x: `$e_{ij}=\\frac{x_{i\\cdot}x_{\\cdot j}}{n}$ (행 합 × 열 합 ÷ 전체):` + mini(['$e_{ij}$', ...cols], e.map((row, i) => [`Group ${i + 1}`, ...row.map(v => f(v, 2))])) + `$X^2=\\sum\\sum\\frac{(x_{ij}-e_{ij})^2}{e_{ij}}=${f(X2, 3)}$, 자유도 $(r-1)(c-1)=${df}$, $\\chi^2_{0.05,${df}}=${cv}$ → ${X2 > cv ? '<b>기각</b> (두 분류는 독립이 아님)' : '<b>채택</b> (독립이 그럴듯함)'}` };
    if (what === 'e') return mc(q, e[ci][cj], [d.R[ci] / c, (d.R[ci] + Cc[cj]) / 2, d.x[ci][cj] * Cc[cj] / n], v => fd(v, 2));
    if (what === 'x2') return mc(q, X2, [sum(d.x.flat().map((v, i) => (v - e.flat()[i]) ** 2 / v)), X2 / df, X2 * 2], v => fd(v, 2));
    if (what === 'df') return mc(q, df, [r * c - 1, r + c - 2, r * (c - 1)], v => String(v));
    const rej = X2 > cv; return mcs(q, rej ? 'Reject independence' : 'Accept independence (plausible)', [rej ? 'Accept independence (plausible)' : 'Reject independence', 'Reject independence because the row totals are fixed', 'Cannot test with a 2-row table']);
  } },
  // ================= 11.1 ANOVA from summary =================
  { u: '11.1', p: 54, s: '분산분석표 완성 (요약통계)', f() {
    const k = pick([3, 3, 4, 5]);
    const d = draw(() => { const n = [...Array(k)].map(() => ri(4, 9)); const m = [...Array(k)].map(() => ri(150, 260) / 10); const s = [...Array(k)].map(() => ri(15, 45) / 10); return { n, m, s }; }, () => true);
    const nT = sum(d.n), gm = sum(d.n.map((n, i) => n * d.m[i])) / nT, SSTr = sum(d.n.map((n, i) => n * (d.m[i] - gm) ** 2)), SSE = sum(d.n.map((n, i) => (n - 1) * d.s[i] ** 2));
    const df1 = k - 1, df2 = nT - k, MSTr = SSTr / df1, MSE = SSE / df2, F = MSTr / MSE, cv = fc(0.05, df1, df2);
    const what = pick(['SSTr', 'SSE', 'MSE', 'F', 'F', 'dec']);
    const q = { q: `Summary statistics for a one-factor layout with $k=${k}$ treatments are given. ${what === 'dec' ? `What is the conclusion of the F-test at $\\alpha=0.05$? ($F_{0.05,${df1},${df2}}=${cv}$)` : `Find <b>${what}</b>. (2 decimals)`}`,
      qk: `처리 $k=${k}$개인 일원배치의 요약통계다. ${what === 'dec' ? `$\\alpha=0.05$에서 F 검정 결론은? ($F_{0.05,${df1},${df2}}=${cv}$)` : `<b>${what}</b>을 구하시오. (소수 둘째 자리)`}`,
      tbl: tb(['Treatment', '$n_i$', '$\\bar x_{i\\cdot}$', '$s_i$'], d.n.map((n, i) => [i + 1, n, fd(d.m[i], 1), fd(d.s[i], 1)])),
      x: `① $n_T=${nT}$, $\\bar x_{\\cdot\\cdot}=\\frac{\\sum n_i\\bar x_{i\\cdot}}{n_T}=${f(gm, 4)}$ (가중평균!)<br>② $SSTr=\\sum n_i(\\bar x_{i\\cdot}-\\bar x_{\\cdot\\cdot})^2=${f(SSTr, 2)}$<br>③ $SSE=\\sum(n_i-1)s_i^2=${f(SSE, 2)}$` +
        mini(['Source', 'df', 'SS', 'MS', 'F'], [['Treatments', df1, f(SSTr, 2), f(MSTr, 3), f(F, 3)], ['Error', df2, f(SSE, 2), f(MSE, 3), ''], ['Total', nT - 1, f(SSTr + SSE, 2), '', '']]) +
        `$F=${f(F, 3)}$ ${F > cv ? `> ${cv} → <b>기각</b> (적어도 한 쌍의 평균이 다름)` : `≤ ${cv} → <b>채택</b>`}` };
    if (what === 'SSTr') return mc(q, SSTr, [sum(d.m.map(m => (m - gm) ** 2)), SSTr / df1, sum(d.n.map((n, i) => n * (d.m[i] - sum(d.m) / k) ** 2))], v => fd(v, 2));
    if (what === 'SSE') return mc(q, SSE, [sum(d.n.map((n, i) => n * d.s[i] ** 2)), sum(d.n.map((n, i) => (n - 1) * d.s[i])), SSE / df2], v => fd(v, 2));
    if (what === 'MSE') return mc(q, MSE, [SSE / (nT - 1), SSE / df1, SSE / nT], v => fd(v, 2));
    if (what === 'F') return mc(q, F, [MSE / MSTr, SSTr / SSE, (SSTr / k) / (SSE / nT)], v => fd(v, 2));
    const rej = F > cv; return mcs(q, rej ? `Reject $H_0$: at least one pair of means differs` : `Accept $H_0$: no evidence the means differ`, [rej ? `Accept $H_0$: no evidence the means differ` : `Reject $H_0$: at least one pair of means differs`, `Reject $H_0$: all treatment means are different`, `Accept $H_0$ because $F>1$`]);
  } },
  // ================= 11.1 HW2-style raw-data ANOVA =================
  { u: '11.1', p: 56, s: 'HW2 1·2번 변형: 원자료로 ANOVA 표', tag: 'hw', src: 'HW2 1·2번 (숫자 변경)', f() {
    const k = pick([3, 4]);
    const d = draw(() => { const base = ri(12, 25); const n = [...Array(k)].map(() => ri(3, 6)); const mu = [...Array(k)].map(() => base + ri(-4, 6)); const x = n.map((ni, i) => [...Array(ni)].map(() => Math.max(1, mu[i] + ri(-6, 6)))); return { n, x }; }, d => true);
    const S = d.x.map(sum), Q = d.x.map(a => sum(a.map(v => v * v))), nT = sum(d.n), mean = S.map((s, i) => s / d.n[i]), gm = sum(S) / nT;
    const SST = sum(Q) - nT * gm * gm, SSTr = sum(mean.map((m, i) => d.n[i] * m * m)) - nT * gm * gm, SSE = SST - SSTr, df1 = k - 1, df2 = nT - k, MSTr = SSTr / df1, MSE = SSE / df2, F = MSTr / MSE, cv = fc(0.05, df1, df2);
    const what = pick(['SSTr', 'SSE', 'SST', 'MSTr', 'MSE', 'F', 'dfE', 'dec']);
    const mx = Math.max(...d.n);
    const rows = [...Array(mx)].map((_, j) => d.x.map(a => a[j] ?? ''));
    const name = { SSTr: 'the treatment sum of squares (SSTr)', SSE: 'the error sum of squares (SSE)', SST: 'the total sum of squares (SST)', MSTr: 'MSTr', MSE: 'MSE', F: 'the F-statistic', dfE: 'the error degrees of freedom' }[what];
    const nk = { SSTr: '처리제곱합 SSTr', SSE: '오차제곱합 SSE', SST: '총제곱합 SST', MSTr: 'MSTr', MSE: 'MSE', F: 'F 통계량', dfE: '오차 자유도' }[what];
    const q = { q: `There are ${k} treatments with the sample data below. Set the hypothesis test $H_0:\\mu_1=\\cdots=\\mu_${k}$ and complete the ANOVA table. ${what === 'dec' ? `What is the conclusion at $\\alpha=0.05$? ($F_{0.05,${df1},${df2}}=${cv}$)` : `What is <b>${name}</b>?${what === 'dfE' ? '' : ' (2 decimals)'}`}`,
      qk: `처리 ${k}개의 표본 데이터가 아래와 같다. $H_0:\\mu_1=\\cdots=\\mu_${k}$를 세우고 ANOVA 표를 완성한다. ${what === 'dec' ? `$\\alpha=0.05$에서 결론은? ($F_{0.05,${df1},${df2}}=${cv}$)` : `<b>${nk}</b>은?`}`,
      tbl: tb([...Array(k)].map((_, i) => `Treatment ${i + 1}`), rows),
      x: `시험장 계산표 (그룹마다 $n_i$, $\\sum x$, $\\bar x_{i\\cdot}$, $\\sum x^2$):` + mini(['', ...[...Array(k)].map((_, i) => `T${i + 1}`), '합계'], [['$n_i$', ...d.n, nT], ['$\\sum x$', ...S, sum(S)], ['$\\bar x_{i\\cdot}$', ...mean.map(v => f(v, 4)), `$\\bar x_{\\cdot\\cdot}=${f(gm, 4)}$`], ['$\\sum x^2$', ...Q, sum(Q)]]) +
        `① $SST=\\sum\\sum x_{ij}^2-n_T\\bar x_{\\cdot\\cdot}^2=${sum(Q)}-${nT}(${f(gm, 4)})^2=${f(SST, 2)}$<br>② $SSTr=\\sum n_i\\bar x_{i\\cdot}^2-n_T\\bar x_{\\cdot\\cdot}^2=${f(SSTr, 2)}$<br>③ $SSE=SST-SSTr=${f(SSE, 2)}$` +
        mini(['Source', 'df', 'SS', 'MS', 'F'], [['Treatments', df1, f(SSTr, 2), f(MSTr, 3), f(F, 3)], ['Error', df2, f(SSE, 2), f(MSE, 3), ''], ['Total', nT - 1, f(SST, 2), '', '']]) +
        `$F=${f(F, 3)}$ ${F > cv ? `> ${cv} → <b>기각</b>` : `≤ ${cv} → <b>채택</b>`} (HW처럼 p-value로 쓰려면 "p-value < 0.05" 또는 "> 0.05"로 표현)` };
    if (what === 'SSTr') return mc(q, SSTr, [SSE, sum(mean.map(m => (m - gm) ** 2)), SST], v => fd(v, 2));
    if (what === 'SSE') return mc(q, SSE, [SSTr, SST, SSE / df2], v => fd(v, 2));
    if (what === 'SST') return mc(q, SST, [sum(Q) - nT * gm, SSTr, sum(Q) / nT], v => fd(v, 2));
    if (what === 'MSTr') return mc(q, MSTr, [SSTr / k, SSTr / df2, SSTr], v => fd(v, 2));
    if (what === 'MSE') return mc(q, MSE, [SSE / (nT - 1), SSE / df1, SSE / nT], v => fd(v, 2));
    if (what === 'F') return mc(q, F, [1 / F, SSTr / SSE, MSTr / (SST / (nT - 1))], v => fd(v, 2));
    if (what === 'dfE') return mc(q, df2, [nT - 1, df1, nT], v => String(v));
    const rej = F > cv; return mcs(q, rej ? 'Reject $H_0$ (p-value < 0.05)' : 'Accept $H_0$ (p-value > 0.05)', [rej ? 'Accept $H_0$ (p-value > 0.05)' : 'Reject $H_0$ (p-value < 0.05)', 'Reject $H_0$: all means are different', 'Accept $H_0$: all means are proven equal']);
  } },
  { u: '11.1', p: 54, s: '자유도 채우기', f() {
    const k = ri(3, 7), nT = k * ri(3, 8) + ri(0, k - 1), what = pick(['tr', 'e', 't']);
    const q = { q: `A one-factor ANOVA has $k=${k}$ treatments and a total of $n_T=${nT}$ observations. What is the degrees of freedom for <b>${what === 'tr' ? 'Treatments' : what === 'e' ? 'Error' : 'Total'}</b>?`,
      qk: `처리 $k=${k}$개, 전체 관측치 $n_T=${nT}$개인 일원분산분석에서 <b>${what === 'tr' ? '처리' : what === 'e' ? '오차' : '전체'}</b>의 자유도는?`,
      x: `처리 $k-1=${k - 1}$, 오차 $n_T-k=${nT - k}$, 전체 $n_T-1=${nT - 1}$. 처리가 $k$가 아니라 $k-1$인 이유: 전체 평균 $\\bar x_{\\cdot\\cdot}$을 쓰느라 하나를 잃음 (교수님이 시험 때 물어본다고 한 것).` };
    const ans = what === 'tr' ? k - 1 : what === 'e' ? nT - k : nT - 1;
    return mc(q, ans, [k, nT, nT - k - 1, k - 1, nT - k, nT - 1].filter(v => v !== ans), v => String(v));
  } },
  // ================= 11.1 Pairwise =================
  { u: '11.1P', p: 69, s: 'HW2 2(b) 변형: 쌍별 비교', tag: 'hw', src: 'HW2 2(b) (숫자 변경)', f() {
    const k = pick([3, 4]);
    const d = draw(() => { const n = [...Array(k)].map(() => ri(5, 9)); const m = [...Array(k)].map(() => ri(140, 260) / 10); const mse = ri(80, 300) / 10; return { n, m, mse }; }, d => true);
    const nT = sum(d.n), v = nT - k, qv = qc(k, v), s = Math.sqrt(d.mse);
    const pairs = []; for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) pairs.push([a, b]);
    const hw = (a, b) => s * qv / Math.SQRT2 * Math.sqrt(1 / d.n[a] + 1 / d.n[b]);
    const [a, b] = pick(pairs), diff = d.m[a] - d.m[b], h = hw(a, b), what = pick(['half', 'lo', 'sig', 'sig']);
    const sig = Math.abs(diff) > h;
    const q = { q: `A one-factor ANOVA with $k=${k}$ treatments gave $MSE=${d.mse}$ (error df $\\nu=${v}$). Using the pairwise comparison with $\\alpha=0.05$ ($q_{0.05,${k},${v}}=${qv}$), ${what === 'half' ? `what is the half-width of the interval for $\\mu_${a + 1}-\\mu_${b + 1}$? (3 decimals)` : what === 'lo' ? `what is the lower bound of the interval for $\\mu_${a + 1}-\\mu_${b + 1}$? (3 decimals)` : `is there evidence that $\\mu_${a + 1}$ and $\\mu_${b + 1}$ are different?`}`,
      qk: `처리 $k=${k}$개인 일원분산분석 결과 $MSE=${d.mse}$ (오차 자유도 $\\nu=${v}$). $\\alpha=0.05$ 쌍별 비교($q_{0.05,${k},${v}}=${qv}$)에서 ${what === 'half' ? `$\\mu_${a + 1}-\\mu_${b + 1}$ 구간의 반폭은?` : what === 'lo' ? `$\\mu_${a + 1}-\\mu_${b + 1}$ 구간의 하한은?` : `$\\mu_${a + 1}$과 $\\mu_${b + 1}$이 다르다는 증거가 있는가?`}`,
      tbl: tb(['Treatment', '$n_i$', '$\\bar x_{i\\cdot}$'], d.n.map((n, i) => [i + 1, n, fd(d.m[i], 1)])),
      x: `$s=\\sqrt{MSE}=${f(s, 4)}$, 반폭 $=\\frac{s\\,q_{0.05,${k},${v}}}{\\sqrt2}\\sqrt{\\frac1{n_{${a + 1}}}+\\frac1{n_{${b + 1}}}}=\\frac{${f(s, 4)}\\times${qv}}{\\sqrt2}\\sqrt{\\frac1{${d.n[a]}}+\\frac1{${d.n[b]}}}=${f(h, 3)}$<br>$\\bar x_{${a + 1}\\cdot}-\\bar x_{${b + 1}\\cdot}=${f(diff, 2)}$ → 구간 $(${f(diff - h, 3)},\\ ${f(diff + h, 3)})$ → ${sig ? '0을 포함하지 않음 → <b>다르다는 증거 있음</b>' : '0을 포함 → <b>다르다는 증거 없음</b>'}<br>전체 쌍:` +
        mini(['쌍', '차이', '구간', '판정'], pairs.map(([i, j]) => { const dd = d.m[i] - d.m[j], hh = hw(i, j); return [`${i + 1}−${j + 1}`, f(dd, 2), `(${f(dd - hh, 2)}, ${f(dd + hh, 2)})`, Math.abs(dd) > hh ? '다름' : '구별 안 됨']; })) };
    if (what === 'half') return mc(q, h, [s * qv * Math.sqrt(1 / d.n[a] + 1 / d.n[b]), d.mse * qv / Math.SQRT2 * Math.sqrt(1 / d.n[a] + 1 / d.n[b]), s * qv / Math.SQRT2 * (1 / d.n[a] + 1 / d.n[b])], v => fd(v, 3));
    if (what === 'lo') return mc(q, diff - h, [diff - s * qv * Math.sqrt(1 / d.n[a] + 1 / d.n[b]), -diff - h, diff + h], v => fd(v, 3));
    return mcs(q, sig ? 'Yes — the interval does not contain 0' : 'No — the interval contains 0', [sig ? 'No — the interval contains 0' : 'Yes — the interval does not contain 0', 'Yes — because the sample means are not equal', 'Cannot tell without the F-statistic']);
  } },
  // ================= 11.2 RBD =================
  { u: '11.2', p: 99, s: '무선화 구획설계 ANOVA', f() {
    const k = 3, b = pick([4, 5]);
    const d = draw(() => { const ta = [0, ri(-3, 4), ri(-3, 5)], bl = [...Array(b)].map(() => ri(-5, 5)); const x = ta.map(t => bl.map(be => 20 + t + be + ri(-2, 2))); return { x }; }, () => true);
    const N = k * b, all = d.x.flat(), gm = sum(all) / N, rm = d.x.map(r => sum(r) / b), cm = [...Array(b)].map((_, j) => sum(d.x.map(r => r[j])) / k);
    const SST = sum(all.map(v => v * v)) - N * gm * gm, SSTr = b * sum(rm.map(m => (m - gm) ** 2)), SSBl = k * sum(cm.map(m => (m - gm) ** 2)), SSE = SST - SSTr - SSBl;
    const dfT = k - 1, dfB = b - 1, dfE = (k - 1) * (b - 1), MSTr = SSTr / dfT, MSE = SSE / dfE, FT = MSTr / MSE, cv = fc(0.05, dfT, dfE);
    const what = pick(['SSTr', 'SSBl', 'SSE', 'dfE', 'FT']);
    const nm = { SSTr: 'SSTr', SSBl: 'SSBl', SSE: 'SSE', dfE: 'the error degrees of freedom', FT: '$F_T=\\mathrm{MSTr}/\\mathrm{MSE}$' }[what];
    const q = { q: `A randomized block design compares $k=3$ treatments in $b=${b}$ blocks. Find <b>${nm}</b>.${what === 'dfE' ? '' : ' (2 decimals)'}`,
      qk: `무선화 구획설계로 처리 $k=3$개를 구획 $b=${b}$개에서 비교한다. <b>${nm}</b>을 구하시오.`,
      tbl: tb(['', ...[...Array(b)].map((_, j) => `Block ${j + 1}`)], d.x.map((r, i) => [`Treatment ${i + 1}`, ...r])),
      x: mini(['', ...[...Array(b)].map((_, j) => `B${j + 1}`), '$\\bar x_{i\\cdot}$'], [...d.x.map((r, i) => [`T${i + 1}`, ...r, f(rm[i], 3)]), ['$\\bar x_{\\cdot j}$', ...cm.map(v => f(v, 3)), `$\\bar x_{\\cdot\\cdot}=${f(gm, 3)}$`]]) +
        `$SST=\\sum x^2-kb\\bar x_{\\cdot\\cdot}^2=${f(SST, 2)}$<br>$SSTr=\\sum b(\\bar x_{i\\cdot}-\\bar x_{\\cdot\\cdot})^2=${f(SSTr, 2)}$ (가중치 $b$)<br>$SSBl=\\sum k(\\bar x_{\\cdot j}-\\bar x_{\\cdot\\cdot})^2=${f(SSBl, 2)}$ (가중치 $k$)<br>$SSE=SST-SSTr-SSBl=${f(SSE, 2)}$, 자유도 $(k-1)(b-1)=${dfE}$<br>$F_T=\\frac{${f(SSTr, 2)}/${dfT}}{${f(SSE, 2)}/${dfE}}=${f(FT, 3)}$ (참고: $F_{0.05,${dfT},${dfE}}=${cv}$ → ${FT > cv ? '기각' : '채택'})` };
    if (what === 'SSTr') return mc(q, SSTr, [k * sum(rm.map(m => (m - gm) ** 2)), SSBl, sum(rm.map(m => (m - gm) ** 2))], v => fd(v, 2));
    if (what === 'SSBl') return mc(q, SSBl, [b * sum(cm.map(m => (m - gm) ** 2)), SSTr, sum(cm.map(m => (m - gm) ** 2))], v => fd(v, 2));
    if (what === 'SSE') return mc(q, SSE, [SST - SSTr, SST - SSBl, SSE / dfE], v => fd(v, 2));
    if (what === 'dfE') return mc(q, dfE, [N - k, N - 1, b - 1], v => String(v));
    return mc(q, FT, [(SSTr / dfT) / ((SST - SSTr) / (N - k)), SSTr / SSE, (SSBl / dfB) / MSE], v => fd(v, 2));
  } },
  // ================= 12.1 HW2 Q3-style least squares =================
  { u: '12.1', p: 46, s: 'HW2 3번 변형: 최소제곱 직선·오차분산·예측', tag: 'hw', src: 'HW2 3번 (숫자 변경)', f() {
    const n = pick([5, 6, 7, 8]);
    const d = draw(() => { const x0 = ri(2, 30), x = [...Array(n)].map(() => x0 + ri(0, 12)); const b1 = pick([0.5, 0.8, 1.2, 1.5, 2, -0.6, -1.1]), b0 = ri(30, 60); const y = x.map(v => Math.round(b0 + b1 * v + ri(-3, 3))); return { x, y }; },
      d => { const mx = sum(d.x) / n; const sxx = sum(d.x.map(v => (v - mx) ** 2)); return sxx > 10 && new Set(d.x).size >= n - 1 && d.y.every(v => v > 0); });
    const swap = Math.random() < 0.3; const X = swap ? d.y : d.x, Y = swap ? d.x : d.y;
    const Sx = sum(X), Sy = sum(Y), Sxx0 = sum(X.map(v => v * v)), Syy0 = sum(Y.map(v => v * v)), Sxy0 = sum(X.map((v, i) => v * Y[i]));
    const SXX = Sxx0 - Sx * Sx / n, SXY = Sxy0 - Sx * Sy / n, SYY = Syy0 - Sy * Sy / n, b1 = SXY / SXX, b0 = Sy / n - b1 * Sx / n;
    const SSE = Syy0 - b0 * Sy - b1 * Sxy0, s2 = SSE / (n - 2), xs = Math.round(Sx / n + ri(-2, 2)), yh = b0 + b1 * xs;
    const what = pick(['b1', 'b0', 's2', 'pred']);
    const lx = swap ? 'B' : 'A', ly = swap ? 'A' : 'B';
    const q = { q: `Sample data of A and B are given. Setting <b>${lx}</b> as the explanatory variable and <b>${ly}</b> as the dependent variable, ${what === 'b1' ? 'find the slope $\\hat\\beta_1$ of the line that best fits the data. (4 decimals)' : what === 'b0' ? 'find the intercept $\\hat\\beta_0$. (3 decimals)' : what === 's2' ? 'find the error variance estimate $\\hat\\sigma^2$. (3 decimals)' : `what is the reasonable (fitted) value of ${ly} when ${lx} = ${xs}? (2 decimals)`}`,
      qk: `A, B의 표본 데이터가 주어졌다. <b>${lx}</b>를 설명변수, <b>${ly}</b>를 종속변수로 할 때 ${what === 'b1' ? '최적 직선의 기울기 $\\hat\\beta_1$은?' : what === 'b0' ? '절편 $\\hat\\beta_0$은?' : what === 's2' ? '오차분산 추정값 $\\hat\\sigma^2$은?' : `${lx} = ${xs}일 때 ${ly}의 합리적인 값(적합값)은?`}`,
      tbl: tb(['i', ...d.x.map((_, i) => i + 1)], [['A', ...d.x], ['B', ...d.y]]),
      x: `계산표 ($x$=${lx}, $y$=${ly}):` + mini(['$n$', '$\\sum x$', '$\\sum y$', '$\\sum x^2$', '$\\sum y^2$', '$\\sum xy$'], [[n, Sx, Sy, Sxx0, Syy0, Sxy0]]) +
        `① $S_{XX}=\\sum x^2-\\frac{(\\sum x)^2}{n}=${f(SXX, 4)}$, $S_{XY}=\\sum xy-\\frac{\\sum x\\sum y}{n}=${f(SXY, 4)}$<br>② $\\hat\\beta_1=S_{XY}/S_{XX}=${f(b1, 5)}$<br>③ $\\hat\\beta_0=\\bar y-\\hat\\beta_1\\bar x=${f(Sy / n, 4)}-${f(b1, 5)}\\times${f(Sx / n, 4)}=${f(b0, 4)}$<br>④ $SSE=S_{YY}-\\hat\\beta_1S_{XY}=${f(SYY - b1 * SXY, 4)}$, $\\hat\\sigma^2=SSE/(n-2)=${f(s2, 4)}$<br>⑤ $\\hat y(${xs})=${f(b0, 4)}+${f(b1, 5)}\\times${xs}=${f(yh, 3)}$<br><small>※ 반대로 회귀하면 기울기는 $S_{XY}/S_{YY}=${f(SXY / SYY, 4)}$ (역수 $${f(1 / b1, 4)}$와 다름)</small>` };
    if (what === 'b1') return mc(q, b1, [SXY / SYY, 1 / b1, Sxy0 / Sxx0], v => fd(v, 4));
    if (what === 'b0') return mc(q, b0, [Sy / n + b1 * Sx / n, Sx / n - b1 * Sy / n, Sy / n - (SXY / SYY) * Sx / n], v => fd(v, 3));
    if (what === 's2') return mc(q, s2, [SSE / (n - 1), SSE / n, Math.sqrt(s2)], v => fd(v, 3));
    return mc(q, yh, [b0 + (SXY / SYY) * xs, b1 + b0 * xs, Sy / n], v => fd(v, 2));
  } },
  // ================= 12.3 slope inference =================
  { u: '12.3', p: 75, s: '기울기 t 검정·신뢰구간', f() {
    const n = pick([10, 12, 15, 18, 20, 25]), df = n - 2;
    const d = draw(() => ({ b1: rd(pick([1, -1]) * ri(5, 250) / 100, 2), s: rd(ri(5, 60) / 10, 1), Sxx: pick([16, 25, 36, 49, 64, 81, 100, 144, 225]) }), () => true);
    const se = d.s / Math.sqrt(d.Sxx), t = d.b1 / se, a = pick([0.05, 0.01]), tcv = tc(a / 2, df), what = pick(['se', 't', 'ci', 'dec']);
    const cl = Math.round((1 - a) * 100), low = coin();
    const q = { q: `A simple linear regression with $n=${n}$ gives $\\hat\\beta_1=${d.b1}$, $\\hat\\sigma=${d.s}$ and $S_{XX}=${d.Sxx}$. ${what === 'se' ? 'What is $\\text{s.e.}(\\hat\\beta_1)$? (4 decimals)' : what === 't' ? 'What is the t-statistic for $H_0:\\beta_1=0$? (3 decimals)' : what === 'ci' ? `What is the ${low ? 'lower' : 'upper'} bound of the ${cl}% two-sided confidence interval for $\\beta_1$? ($t_{${a / 2},${df}}=${tcv}$, 3 decimals)` : `Test $H_0:\\beta_1=0$ versus $H_A:\\beta_1\\neq0$ at $\\alpha=${a}$. ($t_{${a / 2},${df}}=${tcv}$)`}`,
      qk: `$n=${n}$인 단순선형회귀에서 $\\hat\\beta_1=${d.b1}$, $\\hat\\sigma=${d.s}$, $S_{XX}=${d.Sxx}$. ${what === 'se' ? '$\\text{s.e.}(\\hat\\beta_1)$는?' : what === 't' ? '$H_0:\\beta_1=0$의 t 통계량은?' : what === 'ci' ? `$\\beta_1$의 ${cl}% 양측 신뢰구간의 ${low ? '하한' : '상한'}은?` : `$\\alpha=${a}$에서 $H_0:\\beta_1=0$ 검정 결론은?`}`,
      x: `① $\\text{s.e.}(\\hat\\beta_1)=\\hat\\sigma/\\sqrt{S_{XX}}=${d.s}/${Math.sqrt(d.Sxx)}=${f(se, 4)}$<br>② $t=\\hat\\beta_1/\\text{s.e.}=${f(t, 3)}$, 자유도 $n-2=${df}$ ($\\sigma$를 몰라서 t)<br>③ ${cl}% 구간: $${d.b1}\\pm${tcv}\\times${f(se, 4)}=(${f(d.b1 - tcv * se, 3)},\\ ${f(d.b1 + tcv * se, 3)})$<br>④ $|t|$ ${Math.abs(t) > tcv ? `> ${tcv} → <b>기각</b> (기울기 ≠ 0)` : `≤ ${tcv} → <b>채택</b>`}` };
    if (what === 'se') return mc(q, se, [d.s / d.Sxx, d.s * d.s / d.Sxx, d.s * Math.sqrt(d.Sxx)], v => fd(v, 4));
    if (what === 't') return mc(q, t, [d.b1 / (d.s / d.Sxx), d.b1 * se, d.b1 / d.s], v => fd(v, 3));
    if (what === 'ci') { const ans = low ? d.b1 - tcv * se : d.b1 + tcv * se; return mc(q, ans, [low ? d.b1 - tc(a, df) * se : d.b1 + tc(a, df) * se, low ? d.b1 - tcv * d.s / d.Sxx : d.b1 + tcv * d.s / d.Sxx, low ? d.b1 + tcv * se : d.b1 - tcv * se], v => fd(v, 3)); }
    const rej = Math.abs(t) > tcv; return mcs(q, rej ? 'Reject $H_0$: the slope is nonzero' : 'Accept $H_0$: no evidence of a linear relationship', [rej ? 'Accept $H_0$: no evidence of a linear relationship' : 'Reject $H_0$: the slope is nonzero', 'Reject $H_0$ because $\\hat\\beta_1\\neq0$', 'Accept $H_0$ because $R^2<1$']);
  } },
  // ================= 12.6 regression ANOVA =================
  { u: '12.6', p: 96, s: '회귀 ANOVA 표·결정계수', f() {
    const n = pick([10, 12, 15, 20, 24]);
    const d = draw(() => { const SST = rd(ri(200, 2000) / 10, 1); const SSE = rd(SST * ri(10, 70) / 100, 1); return { SST, SSE, sgn: pick([1, -1]) }; }, () => true);
    const SSR = d.SST - d.SSE, MSE = d.SSE / (n - 2), F = SSR / MSE, R2 = SSR / d.SST, r = d.sgn * Math.sqrt(R2), what = pick(['MSE', 'F', 'R2', 'r', 'rmse']);
    const q = { q: `A simple linear regression with $n=${n}$ has $SST=${d.SST}$ and $SSE=${d.SSE}$${what === 'r' ? `, and the fitted slope is <b>${d.sgn > 0 ? 'positive' : 'negative'}</b>` : ''}. ${what === 'MSE' ? 'What is MSE? (3 decimals)' : what === 'F' ? 'What is the F-statistic? (2 decimals)' : what === 'R2' ? 'What is the coefficient of determination $R^2$? (3 decimals)' : what === 'r' ? 'What is the sample correlation coefficient $r$? (3 decimals)' : 'What is $\\hat\\sigma$ (Root MSE)? (3 decimals)'}`,
      qk: `$n=${n}$인 단순선형회귀에서 $SST=${d.SST}$, $SSE=${d.SSE}$${what === 'r' ? `, 기울기는 <b>${d.sgn > 0 ? '양수' : '음수'}</b>` : ''}. ${what === 'MSE' ? 'MSE는?' : what === 'F' ? 'F 통계량은?' : what === 'R2' ? '결정계수 $R^2$은?' : what === 'r' ? '표본상관계수 $r$은?' : '$\\hat\\sigma$ (Root MSE)는?'}`,
      x: mini(['Source', 'df', 'SS', 'MS', 'F'], [['Regression', 1, f(SSR, 2), f(SSR, 3), f(F, 3)], ['Error', n - 2, f(d.SSE, 2), f(MSE, 4), ''], ['Total', n - 1, f(d.SST, 2), '', '']]) +
        `$R^2=SSR/SST=${f(R2, 4)}$, $r=${d.sgn > 0 ? '+' : '−'}\\sqrt{R^2}=${f(r, 4)}$ (부호는 기울기와 같음)<br>$\\hat\\sigma=\\sqrt{MSE}=${f(Math.sqrt(MSE), 4)}$ ← 교수님: "옛날에 시험 문제 낸 적 있다"` };
    if (what === 'MSE') return mc(q, MSE, [d.SSE / (n - 1), d.SSE / n, SSR / (n - 2)], v => fd(v, 3));
    if (what === 'F') return mc(q, F, [MSE / SSR, SSR / d.SSE, (SSR / 1) / (d.SSE / (n - 1))], v => fd(v, 2));
    if (what === 'R2') return mc(q, R2, [d.SSE / d.SST, SSR / d.SSE, 1 - R2 / 2], v => fd(v, 3));
    if (what === 'r') return mc(q, r, [-r, d.sgn * R2, d.sgn * (1 - R2)], v => fd(v, 3));
    return mc(q, Math.sqrt(MSE), [MSE, Math.sqrt(d.SSE / (n - 1)), Math.sqrt(d.SSE)], v => fd(v, 3));
  } },
  // ================= 13 multiple regression =================
  { u: '13', p: 26, s: '다중회귀 ANOVA 표', tag: 'prof', src: '11/30 · 12/7 강의', f() {
    const n = pick([20, 25, 30, 40]), k = pick([2, 3, 4]);
    const d = draw(() => { const SSR = rd(ri(300, 3000) / 10, 1); const SSE = rd(ri(200, 2000) / 10, 1); return { SSR, SSE }; }, () => true);
    const df2 = n - k - 1, MSR = d.SSR / k, MSE = d.SSE / df2, F = MSR / MSE, R2 = d.SSR / (d.SSR + d.SSE), cv = fc(0.05, k, df2), what = pick(['df', 'MSE', 'F', 'R2', 'rmse', 'dec']);
    const q = { q: `A multiple linear regression with $k=${k}$ input variables is fitted to $n=${n}$ observations, giving $SSR=${d.SSR}$ and $SSE=${d.SSE}$. ${what === 'df' ? 'What is the error degrees of freedom?' : what === 'MSE' ? 'What is MSE? (3 decimals)' : what === 'F' ? 'What is the F-statistic? (2 decimals)' : what === 'R2' ? 'What is $R^2$? (3 decimals)' : what === 'rmse' ? 'What is $\\hat\\sigma$? (3 decimals)' : `What is the conclusion of the overall F-test at $\\alpha=0.05$? ($F_{0.05,${k},${df2}}=${cv}$)`}`,
      qk: `입력변수 $k=${k}$개, 관측치 $n=${n}$개로 다중선형회귀를 적합해 $SSR=${d.SSR}$, $SSE=${d.SSE}$를 얻었다. ${what === 'df' ? '오차 자유도는?' : what === 'MSE' ? 'MSE는?' : what === 'F' ? 'F 통계량은?' : what === 'R2' ? '$R^2$은?' : what === 'rmse' ? '$\\hat\\sigma$는?' : `$\\alpha=0.05$ 전체 F 검정의 결론은?`}`,
      x: mini(['Source', 'df', 'SS', 'MS', 'F'], [['Regression', k, d.SSR, f(MSR, 3), f(F, 3)], ['Error', df2, d.SSE, f(MSE, 3), ''], ['Total', n - 1, f(d.SSR + d.SSE, 1), '', '']]) +
        `오차 자유도 $n-k-1=${df2}$ ($n$ − 추정한 모수 $k+1$개), $\\hat\\sigma=\\sqrt{MSE}=${f(Math.sqrt(MSE), 4)}$, $R^2=${f(R2, 4)}$<br>귀무가설은 $H_0:${k === 2 ? '\\beta_1=\\beta_2' : '\\beta_1=\\cdots=\\beta_' + k}=0$ (<b>$\\beta_0$ 미포함!</b>) → $F$ ${F > cv ? `> ${cv} → <b>기각</b>: 적어도 한 변수가 유용` : `≤ ${cv} → <b>채택</b>`}` };
    if (what === 'df') return mc(q, df2, [n - k, n - 2, n - 1, n - k - 2, k + 1], v => String(v));
    if (what === 'MSE') return mc(q, MSE, [d.SSE / (n - k), d.SSE / (n - 2), d.SSE / k], v => fd(v, 3));
    if (what === 'F') return mc(q, F, [d.SSR / d.SSE, MSE / MSR, (d.SSR / (k + 1)) / (d.SSE / (n - k))], v => fd(v, 2));
    if (what === 'R2') return mc(q, R2, [d.SSE / (d.SSR + d.SSE), d.SSR / d.SSE, MSR / (MSR + MSE)], v => fd(v, 3));
    if (what === 'rmse') return mc(q, Math.sqrt(MSE), [MSE, Math.sqrt(d.SSE / (n - k)), Math.sqrt(MSR)], v => fd(v, 3));
    const rej = F > cv; return mcs(q, rej ? 'Reject $H_0:\\beta_1=\\cdots=\\beta_k=0$; at least one variable is useful' : 'Accept $H_0:\\beta_1=\\cdots=\\beta_k=0$', [rej ? 'Accept $H_0:\\beta_1=\\cdots=\\beta_k=0$' : 'Reject $H_0:\\beta_1=\\cdots=\\beta_k=0$; at least one variable is useful', 'Reject $H_0:\\beta_0=\\beta_1=\\cdots=\\beta_k=0$', 'Every input variable is significant']);
  } },
  { u: '13', p: 78, s: '개별 계수 t 검정', f() {
    const n = pick([15, 20, 25, 30]), k = pick([2, 3, 4]), df = n - k - 1;
    const b = rd(pick([1, -1]) * ri(10, 400) / 100, 2), se = rd(ri(8, 120) / 100, 2), t = b / se, tcv = tc(0.025, df), what = pick(['t', 'df', 'dec']);
    const q = { q: `In a multiple regression with $n=${n}$ observations and $k=${k}$ input variables, $\\hat\\beta_2=${b}$ with $\\text{s.e.}(\\hat\\beta_2)=${se}$. ${what === 't' ? 'What is the t-statistic for $H_0:\\beta_2=0$? (3 decimals)' : what === 'df' ? 'With how many degrees of freedom is the t-statistic compared?' : `Should $x_2$ be kept at $\\alpha=0.05$? ($t_{0.025,${df}}=${tcv}$)`}`,
      qk: `관측치 $n=${n}$, 입력변수 $k=${k}$개인 다중회귀에서 $\\hat\\beta_2=${b}$, $\\text{s.e.}(\\hat\\beta_2)=${se}$. ${what === 't' ? '$H_0:\\beta_2=0$의 t 통계량은?' : what === 'df' ? 't 통계량은 자유도 몇과 비교하는가?' : `$\\alpha=0.05$에서 $x_2$를 남겨야 하는가?`}`,
      x: `$t=\\hat\\beta_2/\\text{s.e.}(\\hat\\beta_2)=${b}/${se}=${f(t, 3)}$, 자유도 $n-k-1=${df}$ (12장은 $n-2$, 13장은 $n-k-1$)<br>$|t|$ ${Math.abs(t) > tcv ? `> ${tcv} → $H_0$ 기각 → <b>남김</b>` : `≤ ${tcv} → $H_0$ 채택 → <b>제거 후보</b> (한 번에 하나씩, p-value 가장 큰 것부터)`}` };
    if (what === 't') return mc(q, t, [b * se, se / b, b / (se * se)], v => fd(v, 3));
    if (what === 'df') return mc(q, df, [n - 2, n - k, n - 1], v => String(v));
    const keep = Math.abs(t) > tcv; return mcs(q, keep ? 'Keep $x_2$ (reject $H_0:\\beta_2=0$)' : 'Drop candidate (accept $H_0:\\beta_2=0$)', [keep ? 'Drop candidate (accept $H_0:\\beta_2=0$)' : 'Keep $x_2$ (reject $H_0:\\beta_2=0$)', 'Keep $x_2$ because $\\hat\\beta_2\\neq0$', 'Drop $x_2$ because $\\text{s.e.}>0$']);
  } },
  { u: '13', p: 82, s: '어떤 변수를 먼저 뺄까 (p-value)', f() {
    const k = pick([3, 4]);
    const d = draw(() => [...Array(k)].map(() => rd(pick([ri(1, 40) / 1000, ri(5, 95) / 100, ri(100, 500) / 1000]), 3)), ps => new Set(ps).size === k && ps.some(p => p > 0.1));
    const big = d.indexOf(Math.max(...d)), over = d.map((p, i) => p > 0.1 ? i : -1).filter(i => i >= 0);
    const q = { q: `A fitted multiple regression model gives the p-values below for $H_0:\\beta_i=0$. Following backwards elimination in the textbook, what should be done next?`,
      qk: `적합된 다중회귀모형에서 $H_0:\\beta_i=0$의 p-value가 아래와 같다. 교재의 후진 제거에 따르면 다음에 할 일은?`,
      tbl: tb(['Variable', 'Intercept', ...d.map((_, i) => `$x_${i + 1}$`)], [['p-value', rd(ri(200, 900) / 1000, 3), ...d]]),
      x: `① 절편의 p-value는 보지 않아요(항상 남김). ② p > 0.1인 변수 중 <b>p-value가 가장 큰 $x_${big + 1}$ 하나만</b> 제거하고 다시 적합. ③ 다시 적합하면 나머지 p-value가 바뀌니 한꺼번에 빼면 안 돼요.` };
    const opts = [`Remove only $x_${big + 1}$ and refit the model`];
    if (over.length > 1) opts.push(`Remove ${over.map(i => `$x_${i + 1}$`).join(' and ')} at the same time`);
    opts.push('Remove the intercept first because its p-value is large', `Remove only $x_${d.indexOf(Math.min(...d)) + 1}$`, 'Stop: the model is final');
    return mcs(q, opts[0], opts.slice(1));
  } },
  ];
  G.GEN = GEN;
})(window);
