/* IE216 drill — calculation question generators.
   Numbers are chosen backwards from clean answers so every step works out by hand (no calculator). */
(function (G) {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const sum = a => a.reduce((s, x) => s + x, 0);
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fix = x => Math.round(x * 1e6) / 1e6;
  const isStep = (x, st) => Math.abs(x / st - Math.round(x / st)) < 1e-7;
  const f = x => { x = fix(x); return x.toLocaleString('en-US', { maximumFractionDigits: 4 }); };
  // keep drawing until ok(v) — numbers are small, so this ends fast
  function draw(make, ok) { for (let i = 0; i < 4000; i++) { const v = make(); if (ok(v)) return v; } return make(); }
  function mc(q, ans, wrong, fmt) {
    ans = fix(ans); const seen = new Set([fmt(ans)]); const opts = [fmt(ans)];
    for (const w of wrong) { if (!isFinite(w)) continue; const s = fmt(fix(w)); if (!seen.has(s)) { seen.add(s); opts.push(s); } if (opts.length === 4) break; }
    const base = Math.abs(ans) >= 10 ? Math.pow(10, Math.floor(Math.log10(Math.abs(ans))) - 1) * 5 : 1;
    for (let k = 1; opts.length < 4 && k < 40; k++) { const s = fmt(fix(ans + base * Math.ceil(k / 2) * (k % 2 ? 1 : -1))); if (!seen.has(s)) { seen.add(s); opts.push(s); } }
    const order = shuffle([...opts.keys()]);
    q.t = 'mc'; q.o = order.map(i => opts[i]); q.a = order.indexOf(0); return q;
  }
  function num(q, ans, unit) { q.t = 'num'; q.a = fix(ans); q.tol = 0.001; q.unit = unit || ''; return q; }
  const coin = () => Math.random() < 0.5;
  // slide z values (95% 1.96, 99% 2.58, 90% 1.65) plus round ones (2, 3)
  const ZA = [[95, 1.96], [95, 1.96], [99, 2.58], [90, 1.65], [95.44, 2], [99.74, 3]];
  const EZ = { 1.96: [0.049, 0.098, 0.07, 0.14], 2.58: [0.043, 0.086, 0.129], 1.65: [0.033, 0.055, 0.165], 2: [0.04, 0.05, 0.1], 3: [0.05, 0.06, 0.1] };

  const GEN = [
  // ---------------- L03 ----------------
  { u: 'L03', p: 7, s: '생산성 측정 지표', f() {
    const K = [['Labor Productivity', '노동 생산성', d => d.V / d.L, '산출 가치 ÷ 노동 비용'],
               ['Material Productivity', '재료 생산성', d => d.V / d.M, '산출 가치 ÷ 재료비'],
               ['Energy Productivity', '에너지 생산성', d => d.V / d.E, '산출 가치 ÷ 에너지 비용'],
               ['Multifactor Productivity (labor + material)', '다요소 생산성 (노동 + 재료)', d => d.V / (d.L + d.M), '산출 가치 ÷ (노동 비용 + 재료비)'],
               ['Total Measure productivity (all inputs)', '총 측정 생산성 (모든 투입)', d => d.V / (d.L + d.M + d.E), '산출 가치 ÷ (노동 + 재료 + 에너지 비용)']];
    const k = pick(K);
    const d = draw(() => { const units = ri(1, 10) * 1000, price = pick([10, 20, 25, 50]), hrs = pick([100, 200, 250, 400, 500]), wage = pick([10, 20, 25]), M = ri(1, 10) * 5000, kwh = pick([2000, 4000, 5000, 10000]), ek = pick([0.5, 1]);
      return { units, price, hrs, wage, kwh, ek, V: units * price, L: hrs * wage, M, E: kwh * ek }; }, d => isStep(k[2](d), 0.5) && k[2](d) >= 1);
    const ans = k[2](d);
    const q = { q: `Find the <b>${k[0]}</b> from the data below.`, qk: `다음 데이터로 <b>${k[1]}</b>을 구하시오.`,
      tbl: { h: ['Item', 'Value'], r: [['Units produced', f(d.units)], ['Standard price', `$${d.price}/unit`], ['Labor input', `${f(d.hrs)} hours`], ['Cost of labor', `$${d.wage}/hour`], ['Cost of materials', `$${f(d.M)}`], ['Energy input', `${f(d.kwh)} kWh`], ['Cost of energy', `$${d.ek}/kWh`]] },
      x: `산출 가치 = ${f(d.units)} × $${d.price} = $${f(d.V)}<br>노동 비용 = ${f(d.hrs)} × $${d.wage} = $${f(d.L)}, 에너지 비용 = ${f(d.kwh)} × $${d.ek} = $${f(d.E)}<br>${k[1]} = ${k[3]} = <b>${f(ans)}</b>` };
    return coin() ? num(q, ans) : mc(q, ans, [d.V / (d.L + d.M + d.E), d.V / (d.L + d.M), d.V / d.L, d.V / d.M, d.V / d.E].filter(x => fix(x) !== fix(ans)).map(x => Math.round(x * 2) / 2), f);
  } },
  { u: 'L03', p: 8, s: '생산성 증가율', f() {
    const prev = pick([20, 25, 50]), k = ri(1, 6) * pick([1, -1]), cur = prev + k, ans = fix(k * 100 / prev);
    const q = { q: `Labor productivity of an assembly line was <b>${prev}</b> units per hour last year and <b>${cur}</b> units per hour this year. What is the productivity growth (%)?`,
      qk: `한 조립 라인의 노동 생산성이 작년 시간당 <b>${prev}</b>개, 올해 시간당 <b>${cur}</b>개였다. 생산성 증가율(%)은?`,
      x: `생산성 증가율 = (현재 − 이전) ÷ 이전 × 100% = (${cur} − ${prev}) ÷ ${prev} × 100% = <b>${f(ans)}%</b>` };
    return coin() ? num(q, ans, '%') : mc(q, ans, [-ans, k, ans * 2], x => f(x) + '%');
  } },
  // ---------------- L04 ----------------
  { u: 'L04', p: 13, s: '예측 오차 계산 (MAD·MSE·MAPE)', f() {
    const which = pick(['MAD', 'MSE', 'MAPE']), n = 5;
    const d = draw(() => { const base = which === 'MAPE' ? pick([100, 200]) : 0; const A = [], F = [];
      for (let i = 0; i < n; i++) { const a = base || ri(20, 60) * 5; const e = pick([-4, -3, -2, -1, 0, 1, 2, 3, 4]); A.push(a); F.push(a - e); }
      const e = A.map((a, i) => a - F[i]), ab = e.map(Math.abs), sq = e.map(x => x * x), pc = ab.map((x, i) => x / A[i] * 100);
      return { A, F, e, ab, sq, pc, MAD: sum(ab) / n, MSE: sum(sq) / (n - 1), MAPE: fix(sum(pc) / n) }; },
      d => (which === 'MAD' ? Number.isInteger(d.MAD) : which === 'MSE' ? Number.isInteger(d.MSE) : isStep(d.MAPE, 0.1)) && d[which] > 0);
    const ans = d[which];
    const q = { q: `Actual demand and forecasts for 5 periods. Find <b>${which}</b>.${which === 'MSE' ? ' (MSE divides by n − 1.)' : ''}`,
      qk: `5개 기간의 실제 수요와 예측값이다. <b>${which}</b>를 구하시오.${which === 'MSE' ? ' (MSE의 분모는 n − 1)' : ''}`,
      tbl: { h: ['Period (t)', 'Actual (Aₜ)', 'Forecast (Fₜ)'], r: d.A.map((a, i) => [i + 1, a, d.F[i]]) },
      x: `오차 eₜ = Aₜ − Fₜ: ${d.e.join(', ')}<br>${which === 'MAD' ? `MAD = Σ|e| ÷ n = ${sum(d.ab)} ÷ ${n}` : which === 'MSE' ? `MSE = Σe² ÷ (n − 1) = ${sum(d.sq)} ÷ ${n - 1}` : `|e| ÷ A × 100 = ${d.pc.map(f).join(', ')} → MAPE = ${f(sum(d.pc))} ÷ ${n}`} = <b>${f(ans)}${which === 'MAPE' ? '%' : ''}</b>` };
    if (coin()) return num(q, ans, which === 'MAPE' ? '%' : '');
    const wr = which === 'MSE' ? [sum(d.sq) / n, d.MAD, sum(d.sq)] : which === 'MAD' ? [sum(d.ab) / (n - 1), Math.abs(sum(d.e)) / n, sum(d.ab)] : [sum(d.pc) / (n - 1), d.MAD, sum(d.pc)];
    return mc(q, ans, wr, x => f(Math.round(x * 100) / 100) + (which === 'MAPE' ? '%' : ''));
  } },
  { u: 'L04', p: 18, s: '이동평균 (MA)', ps: [18, 19, 20], f() {
    const a = draw(() => Array.from({ length: 5 }, () => ri(90, 120) * 10), a => (a[2] + a[3] + a[4]) % 30 === 0 && (a[0] + a[1] + a[2]) % 30 === 0);
    const ans = (a[2] + a[3] + a[4]) / 3;
    const q = { q: 'Obtain a three-period moving average (MA₃) forecast for <b>period 6</b>.', qk: '<b>6기</b>에 대한 3기간 이동평균(MA₃) 예측값을 구하시오.',
      tbl: { h: ['Period', 'Actual'], r: a.map((v, i) => [i + 1, v]) },
      x: `가장 최근 실제값 3개만 평균한다: (${a[2]} + ${a[3]} + ${a[4]}) ÷ 3 = ${a[2] + a[3] + a[4]} ÷ 3 = <b>${f(ans)}</b><br>이동평균은 실제값만 사용하며 이전 예측값은 쓰지 않는다.` };
    return coin() ? num(q, ans) : mc(q, ans, [(a[0] + a[1] + a[2]) / 3, (a[3] + a[4]) / 2, a[4]], f);
  } },
  { u: 'L04', p: 22, s: '가중이동평균 (WMA)', ps: [22, 23], f() {
    const W = pick([[0.2, 0.3, 0.5], [0.1, 0.3, 0.6], [0.1, 0.2, 0.7], [0.2, 0.2, 0.6]]);
    const a = Array.from({ length: 4 }, () => ri(45, 60) * 20), L = a.slice(1);
    const ans = fix(L[0] * W[0] + L[1] * W[1] + L[2] * W[2]), rev = L[0] * W[2] + L[1] * W[1] + L[2] * W[0];
    const q = { q: `Suppose the weights are <b>${W.join(', ')}</b> for the recent three periods (oldest → most recent). What is the weighted moving average forecast for <b>period 5</b>?`,
      qk: `최근 3개 기간에 가중치 <b>${W.join(', ')}</b>(오래된 기간 → 최근 기간 순)를 줄 때, <b>5기</b>의 가중이동평균 예측값은?`,
      tbl: { h: ['Period', 'Actual'], r: a.map((v, i) => [i + 1, v]) },
      x: `가장 최근 값에 가장 큰 가중치: ${L[2]} × ${W[2]} + ${L[1]} × ${W[1]} + ${L[0]} × ${W[0]} = ${f(L[2] * W[2])} + ${f(L[1] * W[1])} + ${f(L[0] * W[0])} = <b>${f(ans)}</b>` };
    return coin() ? num(q, ans) : mc(q, ans, [rev, a[0] * W[0] + a[1] * W[1] + a[2] * W[2], L[2]], f);
  } },
  { u: 'L04', p: 26, s: '지수평활법', ps: [25, 26], f() {
    const al = pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8]), unit = { 0.1: 10, 0.2: 5, 0.3: 10, 0.4: 5, 0.5: 2, 0.8: 5 }[al];
    const F1 = ri(95, 105) * 10, A = [], F = [F1];
    for (let t = 0; t < 3; t++) { const a = F[t] + unit * ri(-6, 6) * (al === 0.5 ? 5 : 2); A.push(a); F.push(fix(F[t] + al * (a - F[t]))); }
    const steps = [0, 1, 2].map(t => `F${t + 2} = ${f(F[t])} + ${al}(${A[t]} − ${f(F[t])}) = ${f(F[t])} + (${f(al * (A[t] - F[t]))}) = ${f(F[t + 1])}`).join('<br>');
    const q = { q: `Smoothing constant α = <b>${al}</b>, and the forecast for period 1 is given as <b>${F1}</b>. What is the exponential smoothing forecast for <b>period 4</b>?`,
      qk: `평활상수 α = <b>${al}</b>, 1기 예측값 F₁ = <b>${F1}</b>일 때 <b>4기</b>의 지수평활 예측값은?`,
      tbl: { h: ['Period', 'Actual', 'Forecast'], r: [[1, A[0], F1], [2, A[1], '−'], [3, A[2], '−'], [4, '−', '?']] },
      x: `Fₜ = Fₜ₋₁ + α(Aₜ₋₁ − Fₜ₋₁)<br>${steps}<br>정답 <b>${f(F[3])}</b> — 각 단계에서 직전 '예측값'을 사용한다.` };
    return coin() ? num(q, F[3]) : mc(q, F[3], [F[2], A[2], fix(F1 + al * (A[2] - F1))], f);
  } },
  { u: 'L04', p: 28, s: '선형 추세 모형 (최소제곱법)', ps: [27, 28], f() {
    const a0 = ri(20, 60), b0 = ri(2, 9), N1 = [1, -1, 0, -1, 1], N2 = [1, -2, 0, 2, -1], N3 = [2, -1, -2, -1, 2], k = [ri(-2, 2), ri(-1, 1), ri(-1, 1)];
    const t = [1, 2, 3, 4, 5], y = t.map((x, i) => a0 + b0 * x + k[0] * N1[i] + k[1] * N2[i] + k[2] * N3[i]);
    const Sy = sum(y), Sty = sum(t.map((x, i) => x * y[i])), b = (5 * Sty - 15 * Sy) / 50, a = (Sy - b * 15) / 5, T = pick([6, 7, 8]), ans = a + b * T;
    const askB = coin();
    const q = { q: askB ? 'Fit a linear trend Fₜ = a + bt to the data. What is the slope <b>b</b>?' : `Fit a linear trend Fₜ = a + bt to the data and forecast <b>t = ${T}</b>.`,
      qk: askB ? '다음 데이터에 선형 추세 Fₜ = a + bt를 적합할 때 기울기 <b>b</b>는?' : `다음 데이터에 선형 추세 Fₜ = a + bt를 적합하여 <b>t = ${T}</b>의 예측값을 구하시오.`,
      tbl: { h: ['t', 'y'], r: t.map((x, i) => [x, y[i]]) },
      x: `n = 5, Σt = 15, Σt² = 55, Σy = ${Sy}, Σty = ${Sty}<br>b = (nΣty − ΣtΣy) ÷ (nΣt² − (Σt)²) = (${5 * Sty} − ${15 * Sy}) ÷ (275 − 225) = ${5 * Sty - 15 * Sy} ÷ 50 = ${f(b)}<br>a = (Σy − bΣt) ÷ n = (${Sy} − ${f(b)} × 15) ÷ 5 = ${f(a)}<br>${askB ? `정답 <b>b = ${f(b)}</b>` : `F${T} = ${f(a)} + ${f(b)} × ${T} = <b>${f(ans)}</b>`}` };
    return askB ? (coin() ? num(q, b) : mc(q, b, [b + 1, b - 1, b * 2], f)) : num(q, ans);
  } },
  // ---------------- L06 ----------------
  { u: 'L06', p: 40, s: '가동률과 효율', f() {
    const util = coin();
    const d = draw(() => { const D = pick([40, 50, 60, 80, 100, 120, 200]), E = D - ri(1, Math.floor(D / 4)), A = E - ri(1, Math.floor(E / 5)); return { D, E, A, U: A / D * 100, Ef: A / E * 100 }; },
      d => Number.isInteger(fix(util ? d.U : d.Ef)));
    const ans = fix(util ? d.U : d.Ef);
    const q = { q: `A truck production line: design capacity <b>${d.D}</b> trucks/day, effective capacity <b>${d.E}</b> trucks/day, actual output <b>${d.A}</b> trucks/day. What is the <b>${util ? 'utilization' : 'efficiency'}</b> (%)?`,
      qk: `트럭 생산 라인의 설계 생산능력은 하루 <b>${d.D}</b>대, 유효 생산능력은 <b>${d.E}</b>대, 실제 산출량은 <b>${d.A}</b>대이다. <b>${util ? '가동률' : '효율'}</b>(%)은?`,
      x: `가동률 = 실제 ÷ 설계 × 100, 효율 = 실제 ÷ 유효 × 100<br>${util ? `가동률 = ${d.A} ÷ ${d.D} × 100` : `효율 = ${d.A} ÷ ${d.E} × 100`} = <b>${f(ans)}%</b>` };
    return coin() ? num(q, ans, '%') : mc(q, ans, [util ? d.Ef : d.U, d.E / d.D * 100, 100 - ans], x => f(Math.round(x * 10) / 10) + '%');
  } },
  { u: 'L06', p: 42, s: '필요 기계 대수 계산', f() {
    const rows = draw(() => [1, 2, 3].map(i => { const d = ri(1, 10) * 100, p = pick([1, 2, 3, 4, 5]); return [i, d, p, d * p]; }), r => sum(r.map(x => x[3])) % 1000 === 0);
    const tot = sum(rows.map(r => r[3])), ans = tot / 2000;
    const q = { q: 'One 8-hour shift per day, 250 working days per year. How many machines (N<sub>R</sub>) are required?', qk: '하루 8시간 1교대, 연간 250일 가동할 때 필요한 기계 대수 N<sub>R</sub>은?',
      tbl: { h: ['Product', 'Annual demand', 'Standard processing time per unit (hr)'], r: rows.map(r => r.slice(0, 3)) },
      x: `총 필요 처리 시간 = Σ pᵢDᵢ = ${rows.map(r => `${r[1]}×${r[2]}`).join(' + ')} = ${f(tot)}시간<br>T = 8 × 250 = 2,000시간/대<br>N<sub>R</sub> = ${f(tot)} ÷ 2,000 = <b>${f(ans)}</b>대${Number.isInteger(ans) ? '' : ` (실제로는 올림하여 ${Math.ceil(ans)}대)`}` };
    return coin() ? num(q, ans, 'machines') : mc(q, ans, [tot / 1000, ans + 1, Math.ceil(ans) === ans ? ans - 0.5 : Math.ceil(ans)], x => f(x) + ' machines');
  } },
  { u: 'L06', p: 44, s: '손익분기점 (BEP)', f() {
    const m = pick([5, 10, 20, 25, 50]), v = ri(2, 10) * 5, R = v + m, Q = ri(2, 20) * 50, FC = Q * m;
    if (coin()) {
      const q = { q: `Fixed cost FC = $${f(FC)}, revenue per unit R = $${R}, variable cost per unit v = $${v}. Find the break-even quantity Q<sub>BEP</sub>.`, qk: `고정비 FC = $${f(FC)}, 단위당 수익 R = $${R}, 단위당 변동비 v = $${v}일 때 손익분기 수량 Q<sub>BEP</sub>는?`,
        x: `Q<sub>BEP</sub> = FC ÷ (R − v) = ${f(FC)} ÷ (${R} − ${v}) = ${f(FC)} ÷ ${m} = <b>${f(Q)}</b>` };
      return coin() ? num(q, Q, 'units') : mc(q, Q, [Q * 2, Q / 2, Q + 50], x => f(Math.round(x)) + ' units');
    }
    const Qs = Q + ri(1, 10) * 50, P = Qs * m - FC;
    const q = { q: `FC = $${f(FC)}, R = $${R}, v = $${v}. What is the total profit when <b>${f(Qs)}</b> units are produced and sold?`, qk: `FC = $${f(FC)}, R = $${R}, v = $${v}일 때 <b>${f(Qs)}</b>개를 생산·판매하면 총이익은?`,
      x: `P = Q(R − v) − FC = ${f(Qs)} × ${m} − ${f(FC)} = ${f(Qs * m)} − ${f(FC)} = <b>$${f(P)}</b>` };
    return coin() ? num(q, P, '$') : mc(q, P, [Qs * R - FC, Qs * m, Qs * m + FC], x => '$' + f(x));
  } },
  { u: 'L06', p: 46, s: '계단식 비용과 BEP', ps: [45, 46], f() {
    const m = pick([10, 20, 25, 50]), v = ri(2, 8) * 5, R = v + m, cap = pick([100, 200, 300]);
    const bep = [1, 2, 3].map(k => (k - 1) * cap + ri(2, 12) * cap / 10);
    for (let i = 1; i < 3; i++) if (bep[i] <= bep[i - 1]) bep[i] = bep[i - 1] + cap / 10;
    const FC = bep.map(b => b * m), k = ri(1, 3), b = bep[k - 1], lo = (k - 1) * cap + (k > 1 ? 1 : 0), hi = k * cap, inr = b >= lo && b <= hi;
    const q = { q: `Capacity alternatives involve step costs. Variable cost $${v}/unit, revenue $${R}/unit. What is the break-even quantity for the <b>${k}-machine</b> alternative?`,
      qk: `기계 대수에 따라 고정비가 계단식으로 늘어난다. 단위당 변동비 $${v}, 단위당 수익 $${R}일 때 <b>기계 ${k}대</b> 대안의 손익분기 수량은?`,
      tbl: { h: ['# of machines', 'Total annual fixed cost ($)', 'Corresponding range of output (unit)'], r: [1, 2, 3].map(j => [j, f(FC[j - 1]), `${(j - 1) * cap + (j > 1 ? 1 : 0)} ~ ${j * cap}`]) },
      x: `Q<sub>BEP</sub> = FC ÷ (R − v) = ${f(FC[k - 1])} ÷ ${m} = <b>${f(b)}</b><br>이 값은 기계 ${k}대의 범위(${lo}~${hi}) ${inr ? '안에 있으므로 유효한 손익분기점이다.' : '밖에 있으므로 이 대안에는 손익분기점이 없다(범위를 벗어남).'}` };
    return num(q, b, 'units');
  } },
  // ---------------- L07 ----------------
  { u: 'L07', p: 59, s: '사이클 타임과 산출률', ps: [58, 59], f() {
    if (coin()) { const D = pick([40, 48, 60, 80, 96, 120, 160, 192, 240, 320, 480]), ct = 480 / D;
      const q = { q: `8 hours available per day, desired output <b>${D}</b> units per day. What cycle time (min/unit) is required?`, qk: `하루 가용 시간이 8시간이고 목표 산출량이 하루 <b>${D}</b>개일 때 필요한 사이클 타임(분/개)은?`,
        x: `CT = 하루 가용 시간 ÷ 목표 산출량 = 480분 ÷ ${D} = <b>${f(ct)}분/개</b>` };
      return coin() ? num(q, ct, 'min') : mc(q, ct, [ct * 2, ct / 2, ct + 1], x => f(x) + ' min'); }
    const ct = pick([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12]), out = 480 / ct;
    const q = { q: `8 hours available per day, cycle time <b>${ct} min/unit</b>. What is the output per day?`, qk: `하루 가용 시간이 8시간이고 사이클 타임이 <b>${ct}분/개</b>일 때 하루 산출량은?`,
      x: `산출률 = 가용 시간 ÷ CT = 480 ÷ ${ct} = <b>${f(out)}개/일</b>` };
    return coin() ? num(q, out, 'units') : mc(q, out, [out * 2, out / 2, 8 * ct * 10], x => f(Math.round(x)) + ' units');
  } },
  { u: 'L07', p: 61, s: '이론적 최소 작업장 수', ps: [60, 61], f() {
    const ct = pick([1, 2, 3, 4, 5]), n = ri(5, 7), tasks = Array.from({ length: n }, () => Math.min(ct, ri(2, ct * 10) / 10));
    const tot = fix(sum(tasks)), N = Math.ceil(tot / ct - 1e-9);
    const q = { q: `Cycle time = <b>${ct} min</b>. What is the theoretical minimum number of workstations N<sub>min</sub>?`, qk: `사이클 타임이 <b>${ct}분</b>일 때 이론적 최소 작업장 수 N<sub>min</sub>은?`,
      tbl: { h: ['Task', 'Time (min)'], r: tasks.map((t, i) => [String.fromCharCode(97 + i), t]) },
      x: `총 작업 시간 = ${f(tot)}분<br>N<sub>min</sub> = ⌈${f(tot)} ÷ ${ct}⌉ = <b>${N}</b> (소수점은 올림)<br>단, 하한일 뿐 실제 할당은 선행관계 때문에 더 필요할 수 있다.` };
    return mc(q, N, [Math.floor(tot / ct), N + 1, n], x => String(x));
  } },
  { u: 'L07', p: 65, s: '작업장 할당 (라인 밸런싱)', ps: [62, 63, 64, 65], f() {
    const L = 'abcdef', fmtS = a => a.map(i => L[i]).sort().join(', ');
    function assign(d, rule) {
      const P = rule === 'fol' ? d.fol : d.pw, done = new Set(), st = [], log = []; let cur = null, rem = 0, tie = false, skip = false;
      while (done.size < d.n) {
        if (!cur) { cur = []; st.push(cur); rem = d.ct; log.push(`<b>작업장 ${st.length}</b> (남은 시간 ${f(rem)}분)`); }
        const elig = [...Array(d.n).keys()].filter(i => !done.has(i) && d.pre[i].every(q => done.has(q)));
        const fit = elig.filter(i => d.t[i] <= rem + 1e-9);
        if (!fit.length) { log.push(`· 남은 ${f(rem)}분에 들어갈 후보 없음 → 다음 작업장`); cur = null; continue; }
        const mx = Math.max(...fit.map(i => P[i])), top = fit.filter(i => P[i] === mx); if (top.length > 1) tie = true;
        if (Math.max(...elig.map(i => P[i])) > mx) skip = true;
        const i = top[0], nf = elig.filter(j => !fit.includes(j));
        cur.push(i); done.add(i); rem = fix(rem - d.t[i]);
        const lab = j => `${L[j]}(${rule === 'fol' ? '후속 ' + P[j] + '개' : '가중치 ' + f(P[j])})`;
        log.push(`· 후보 ${fit.map(lab).join(', ')}${nf.length ? ' / ' + nf.map(j => `${L[j]}는 ${f(d.t[j])}분이라 안 들어감`).join(', ') : ''} → <b>${L[i]}</b> 배정, 남은 ${f(rem)}분`);
      }
      return { st, log, tie, skip };
    }
    let rule = pick(['fol', 'pw']), A;
    const d = draw(() => {
      const n = ri(5, 6), ct = 1, t = Array.from({ length: n }, () => ri(1, 9) / 10); t[ri(0, n - 1)] = pick([0.7, 0.8, 1.0]);
      const pre = Array.from({ length: n }, () => []);
      for (let i = 1; i < n; i++) { const k = i === n - 1 ? ri(1, 2) : ri(0, 2); pre[i] = shuffle([...Array(i).keys()]).slice(0, Math.min(k, i)).sort(); }
      const suc = Array.from({ length: n }, () => []); pre.forEach((ps, i) => ps.forEach(q => suc[q].push(i)));
      const desc = i => { const S = new Set(), stk = [...suc[i]]; while (stk.length) { const x = stk.pop(); if (!S.has(x)) { S.add(x); stk.push(...suc[x]); } } return [...S]; };
      const D = t.map((_, i) => desc(i));
      const v = { n, ct, t, pre, suc, D, fol: D.map(a => a.length), pw: t.map((x, i) => fix(x + sum(D[i].map(j => t[j])))) };
      v.A = assign(v, rule); return v;
    }, v => !v.A.tie && v.A.skip && v.A.st.length >= 3 && v.A.st.length <= 4 && v.pre.every((ps, i) => ps.length || v.suc[i].length));
    A = d.A;
    const ruleTxt = rule === 'fol' ? 'the greatest number of following tasks' : 'the greatest positional weight', ruleK = rule === 'fol' ? '후속 작업 수가 가장 많은' : '위치 가중치가 가장 큰';
    const tbl = { h: ['Task', 'Time (min)', 'Immediate predecessor'], r: d.t.map((x, i) => [L[i], f(x), d.pre[i].length ? d.pre[i].map(j => L[j]).join(', ') : '—']) };
    const pri = d.t.map((_, i) => `${L[i]}: ${rule === 'fol' ? '후속 ' + d.fol[i] + '개' : f(d.t[i]) + (d.D[i].length ? ' + ' + d.D[i].sort().map(j => f(d.t[j])).join(' + ') : '') + ' = ' + f(d.pw[i])}`).join(' · ');
    const base = `${rule === 'fol' ? '후속 작업 수(바로 다음뿐 아니라 뒤의 모든 작업)' : '위치 가중치 = 자기 시간 + 모든 후속 작업 시간'}: ${pri}<br>${A.log.join('<br>')}<br>`;
    const lead = `Cycle time = 1 min. Assign tasks in order of ${ruleTxt}.`, leadK = `사이클 타임 = 1분. ${ruleK} 순서로 작업을 할당한다.`;
    const ask = pick(['set', 'set', 'n', 'pri']);
    if (ask === 'n') return num({ q: `${lead} How many workstations are needed?`, qk: `${leadK} 필요한 작업장 수는?`, tbl, x: base + `결과: ${A.st.map((s, j) => `작업장 ${j + 1} = ${fmtS(s)}`).join(' / ')} → <b>${A.st.length}개</b>` }, A.st.length);
    if (ask === 'pri') { const i = ri(0, d.n - 2);
      return num({ q: `What is the ${rule === 'fol' ? '<b>number of following tasks</b>' : '<b>positional weight</b>'} of task <b>${L[i]}</b>?`, qk: `작업 <b>${L[i]}</b>의 ${rule === 'fol' ? '<b>후속 작업 수</b>' : '<b>위치 가중치</b>'}는?`, tbl,
        x: rule === 'fol' ? `${L[i]} 뒤에 오는 모든 작업: ${d.D[i].sort().map(j => L[j]).join(', ') || '없음'} → <b>${d.fol[i]}개</b> (바로 다음 작업만 세지 않는다)` : `위치 가중치 = 자기 시간 + 모든 후속 작업 시간 = ${f(d.t[i])}${d.D[i].length ? ' + ' + d.D[i].map(j => f(d.t[j])).join(' + ') : ''} = <b>${f(d.pw[i])}</b>` }, rule === 'fol' ? d.fol[i] : d.pw[i]); }
    const k = ri(0, A.st.length - 1), ans = fmtS(A.st[k]), opts = [ans], add = x => { if (x && !opts.includes(x) && opts.length < 4) opts.push(x); };
    A.st.forEach((s, j) => { if (j !== k) add(fmtS(s)); });
    const alt = assign(d, rule === 'fol' ? 'pw' : 'fol'); if (alt.st[k]) add(fmtS(alt.st[k]));
    for (let g = 0; opts.length < 4 && g < 200; g++) add(fmtS(shuffle([...Array(d.n).keys()]).slice(0, Math.max(1, A.st[k].length))));
    const order = shuffle([0, 1, 2, 3]);
    return { q: `${lead} Which tasks go to <b>workstation ${k + 1}</b>?`, qk: `${leadK} <b>작업장 ${k + 1}</b>에 들어가는 작업은?`, tbl,
      x: base + `정답 <b>작업장 ${k + 1} = ${ans}</b>`, t: 'mc', o: order.map(i => opts[i]), a: order.indexOf(0) };
  } },
  { u: 'L07', p: 68, s: '밸런스 지연과 라인 효율', ps: [66, 67, 68], f() {
    const eff = coin();
    const d = draw(() => { const ct = pick([1, 2, 4, 5]), N = pick([4, 5]); const loads = Array.from({ length: N }, () => ri(5, 10) * ct / 10); loads[ri(0, N - 1)] = ct;
      const busy = fix(sum(loads)); return { ct, N, loads, busy, idle: fix(N * ct - busy), E: fix(busy / (N * ct) * 100) }; }, d => Number.isInteger(d.E) && d.E < 100);
    const ans = eff ? d.E : 100 - d.E;
    const q = { q: `Cycle time ${d.ct} min, ${d.N} workstations with the loads below. What is the line <b>${eff ? 'efficiency' : 'balance delay'}</b> (%)?`,
      qk: `사이클 타임 ${d.ct}분, 작업장 ${d.N}개의 부하가 아래와 같다. 라인의 <b>${eff ? '효율' : '밸런스 지연'}</b>(%)은?`,
      tbl: { h: ['Station', 'Busy time (min)', 'Idle time (min)'], r: d.loads.map((l, i) => [i + 1, f(l), f(fix(d.ct - l))]) },
      x: `가용 시간 = N × CT = ${d.N} × ${d.ct} = ${f(d.N * d.ct)}분, 총 작업 시간 ${f(d.busy)}분, 총 유휴 시간 ${f(d.idle)}분<br>효율 = ${f(d.busy)} ÷ ${f(d.N * d.ct)} × 100 = ${f(d.E)}%, 밸런스 지연 = ${f(d.idle)} ÷ ${f(d.N * d.ct)} × 100 = ${f(100 - d.E)}%<br>정답 <b>${eff ? '효율' : '밸런스 지연'} = ${f(ans)}%</b>` };
    return coin() ? num(q, ans, '%') : mc(q, ans, [100 - ans, ans + 5, ans - 5], x => f(Math.round(x)) + '%');
  } },
  // ---------------- L08 ----------------
  { u: 'L08', p: 77, s: '관찰할 사이클 수', ps: [76, 77], f() {
    // z·s ÷ e (or z·s ÷ a·x̄) is built to be a whole number k, so n = k² by hand — also with z = 1.96, 2.58, 1.65
    const z = pick(ZA), k = ri(3, 10), s = pick([0.5, 1, 1.5, 2, 2.5, 3]);
    if (coin()) { const a = pick([0.05, 0.1]), xb = fix(z[1] * s / (k * a));
      if (!isStep(xb, 0.1) || xb < 2 || xb > 15) return this.f();
      return num({ q: `Mean task time x̄ = ${xb} min, standard deviation s = ${s} min. Desired confidence ${z[0]}% (z = ${z[1]}). How many observations are needed if the desired maximum error is <b>±${a * 100}% of the sample mean</b>?`,
        qk: `평균 작업 시간 x̄ = ${xb}분, 표준편차 s = ${s}분, 신뢰 수준 ${z[0]}% (z = ${z[1]})에서 최대 오차를 표본 평균의 <b>±${a * 100}%</b>로 하려면 몇 번 관찰해야 하는가?`,
        x: `n = (z·s ÷ (a·x̄))² = (${z[1]} × ${s} ÷ (${a} × ${xb}))² = (${f(z[1] * s)} ÷ ${f(a * xb)})² = ${k}² = <b>${k * k}</b>` }, k * k, 'times'); }
    const e = fix(z[1] * s / k); if (!isStep(e, 0.001) || e < 0.05 || e > 1) return this.f();
    return num({ q: `Standard deviation s = ${s} min. Desired confidence ${z[0]}% (z = ${z[1]}). How many observations are needed if the desired maximum error is <b>${e} minute</b>?`,
      qk: `표준편차 s = ${s}분, 신뢰 수준 ${z[0]}% (z = ${z[1]})에서 최대 오차를 <b>${e}분</b>으로 하려면 몇 번 관찰해야 하는가?`,
      x: `n = (z·s ÷ e)² = (${z[1]} × ${s} ÷ ${e})² = (${f(z[1] * s)} ÷ ${e})² = ${k}² = <b>${k * k}</b>` }, k * k, 'times');
  } },
  { u: 'L08', p: 80, s: '관찰·정상·표준 시간', ps: [78, 79, 80], f() {
    const askNT = Math.random() < 0.35;
    const d = draw(() => { const obs = Array.from({ length: 5 }, () => ri(3, 9)), OT = sum(obs) / 5, PR = pick([0.8, 0.9, 1.1, 1.2, 1.25, 1.5]), day = coin(), A = day ? pick([0.2, 0.5]) : pick([0.1, 0.2, 0.25]);
      const NT = fix(OT * PR), AF = day ? 1 / (1 - A) : 1 + A, ST = fix(NT * AF); return { obs, OT, PR, day, A, NT, AF, ST }; },
      d => Number.isInteger(d.OT) && isStep(d.NT, 0.1) && isStep(d.ST, 0.1));
    const ans = askNT ? d.NT : d.ST;
    const q = { q: `The following are the observed times for one element of a job. The analyst gives a performance rating of ${d.PR}. Allowance is <b>${d.A * 100}% of ${d.day ? 'workday' : 'job time'}</b>. Compute the <b>${askNT ? 'normal time (NT)' : 'standard time (ST)'}</b>.`,
      qk: `한 작업 요소의 관찰 시간(분)이 아래와 같다. 수행도 평정치 PR = ${d.PR}, 여유율은 <b>${d.day ? '근무일' : '작업 시간'} 기준 ${d.A * 100}%</b>이다. <b>${askNT ? '정상 시간(NT)' : '표준 시간(ST)'}</b>은?`,
      tbl: { h: ['Sample', 'Observed time (min)'], r: d.obs.map((o, i) => [i + 1, o]) },
      x: `OT = ${sum(d.obs)} ÷ 5 = ${f(d.OT)}분<br>NT = OT × PR = ${f(d.OT)} × ${d.PR} = ${f(d.NT)}분<br>AF = ${d.day ? `1 ÷ (1 − ${d.A}) = ${f(d.AF)}` : `1 + ${d.A} = ${f(d.AF)}`}<br>ST = NT × AF = ${f(d.NT)} × ${f(d.AF)} = ${f(d.ST)}분<br>정답 <b>${askNT ? 'NT' : 'ST'} = ${f(ans)}분</b>` };
    return coin() ? num(q, ans, 'min') : mc(q, ans, askNT ? [d.OT, d.OT * d.AF, d.OT + d.PR] : [d.OT * d.AF, d.NT, d.NT * (d.day ? 1 + d.A : 1 / (1 - d.A))], x => f(Math.round(x * 100) / 100) + ' min');
  } },
  { u: 'L08', p: 86, s: '워크 샘플링 표본 크기', ps: [84, 85, 86], f() {
    // e is picked so z ÷ e is a whole number, and n = (z/e)² p(1 − p) comes out exact
    const z = pick(ZA), e = pick(EZ[z[1]]), p = pick([0.1, 0.2, 0.4, 0.5]), m = pick([20, 40]), k = fix(p * m), r = fix(z[1] / e);
    const n = fix(r * r * p * (1 - p));
    if (!Number.isInteger(n) || !Number.isInteger(k)) return this.f();
    return num({ q: `Loading occurred in <b>${k}</b> of ${m} random observations. z = ${z[1]} (${z[0]}% confidence), e = ±${e} (percentage points, not % of p). What sample size n is required?`,
      qk: `${m}번 무작위 관찰 중 적재 활동이 <b>${k}번</b> 관찰되었다. 신뢰 수준 ${z[0]}% (z = ${z[1]}), 허용 오차 e = ±${e}(%포인트)일 때 필요한 표본 크기 n은?`,
      x: `p = ${k} ÷ ${m} = ${p}<br>n = (z/e)² p(1 − p) = (${z[1]} ÷ ${e})² × ${p} × ${f(1 - p)} = ${r}² × ${f(p * (1 - p))} = ${f(r * r)} × ${f(p * (1 - p))} = <b>${f(n)}</b><br>${n > m ? `이미 ${m}번 관찰했으므로 ${n - m}번 더 관찰해야 한다.` : '현재 관찰 수로 충분하다.'}` }, n, 'times');
  } },
  // ---------------- L09 ----------------
  { u: 'L09', p: 97, s: '입지 비용-조업도 분석', ps: [95, 96, 97], f() {
    const d = draw(() => { const L = ['A', 'B', 'C', 'D'].map(n => ({ n, fc: ri(5, 30) * 10000, v: ri(2, 12) * 5 })); const Q = ri(1, 12) * 1000; const tc = L.map(l => l.fc + l.v * Q); const mn = Math.min(...tc); return { L, Q, tc, mn }; },
      d => d.tc.filter(x => x === d.mn).length === 1);
    const best = d.tc.indexOf(d.mn);
    const q = { q: `Annual output is <b>${f(d.Q)}</b> units. Which location has the lowest total cost?`, qk: `연간 생산량이 <b>${f(d.Q)}</b>개일 때 총비용이 가장 낮은 입지는?`,
      tbl: { h: ['Location', 'Fixed cost per year', 'Variable cost per unit'], r: d.L.map(l => [l.n, '$' + f(l.fc), '$' + l.v]) },
      x: `총비용 = FC + v × Q<br>${d.L.map((l, i) => `${l.n}: ${f(l.fc)} + ${l.v} × ${f(d.Q)} = $${f(d.tc[i])}`).join('<br>')}<br>정답 <b>${d.L[best].n}</b>` };
    q.t = 'mc'; q.o = d.L.map(l => 'Location ' + l.n); q.a = best; return q;
  } },
  { u: 'L09', p: 96, s: '두 입지의 교차점', ps: [96, 97], f() {
    const v1 = ri(2, 6) * 5, dv = pick([5, 10, 20, 25]), v2 = v1 + dv, Q = ri(2, 12) * 1000, fc2 = ri(5, 15) * 10000, fc1 = fc2 + dv * Q;
    const q = { q: `Location X: fixed cost $${f(fc1)}, variable cost $${v1}/unit. Location Y: fixed cost $${f(fc2)}, variable cost $${v2}/unit. At what volume are the two total costs equal?`,
      qk: `입지 X는 고정비 $${f(fc1)}·변동비 $${v1}, 입지 Y는 고정비 $${f(fc2)}·변동비 $${v2}이다. 두 입지의 총비용이 같아지는 생산량은?`,
      x: `${f(fc1)} + ${v1}Q = ${f(fc2)} + ${v2}Q → ${f(fc1 - fc2)} = ${dv}Q → <b>Q = ${f(Q)}</b><br>이보다 적게 생산하면 고정비가 낮은 Y, 많이 생산하면 변동비가 낮은 X가 유리하다.` };
    return coin() ? num(q, Q, 'units') : mc(q, Q, [Q * 2, Q / 2, Q + 1000], x => f(Math.round(x)) + ' units');
  } },
  { u: 'L09', p: 100, s: '요인 평가법', ps: [99, 100], f() {
    const fac = shuffle(['Proximity to existing source', 'Traffic volume', 'Rental costs', 'Size', 'Layout', 'Operating Cost']).slice(0, 4);
    const w = shuffle(pick([[0.1, 0.2, 0.3, 0.4], [0.2, 0.2, 0.3, 0.3], [0.1, 0.4, 0.4, 0.1], [0.5, 0.2, 0.2, 0.1], [0.25, 0.25, 0.25, 0.25]]).slice());
    const s1 = fac.map(() => ri(5, 10) * 10), s2 = fac.map(() => ri(5, 10) * 10), c1 = fix(sum(w.map((x, i) => x * s1[i]))), c2 = fix(sum(w.map((x, i) => x * s2[i])));
    const ask = pick(['c1', 'c2', 'win']);
    const q = { tbl: { h: ['Factor', 'Weight', 'Alt 1 score', 'Alt 2 score'], r: fac.map((x, i) => [x, w[i].toFixed(2), s1[i], s2[i]]) },
      x: `종합 점수 = Σ(가중치 × 점수)<br>대안 1 = ${w.map((x, i) => `${x}(${s1[i]})`).join(' + ')} = ${f(c1)}<br>대안 2 = ${w.map((x, i) => `${x}(${s2[i]})`).join(' + ')} = ${f(c2)}` };
    if (ask === 'win') { if (c1 === c2) return this.f(); q.q = 'Using factor rating, which alternative is better?'; q.qk = '요인 평가법으로 볼 때 더 나은 대안은?'; q.t = 'mc'; q.o = ['Alt 1', 'Alt 2']; q.a = c1 > c2 ? 0 : 1; q.x += `<br>정답 <b>${q.o[q.a]}</b>`; return q; }
    const ans = ask === 'c1' ? c1 : c2; q.q = `What is the composite score of <b>Alt ${ask === 'c1' ? 1 : 2}</b>?`; q.qk = `<b>대안 ${ask === 'c1' ? 1 : 2}</b>의 종합 점수는?`; q.x += `<br>정답 <b>${f(ans)}</b>`;
    return num(q, ans);
  } },
  { u: 'L09', p: 107, s: '무게중심법', ps: [102, 103, 104, 105, 106, 107, 108], f() {
    const w = coin(), axis = pick(['x', 'y']);
    const d = draw(() => { const qs = [1, 1, 1, 1]; for (let i = 0; i < 6; i++) qs[ri(0, 3)]++; return [1, 2, 3, 4].map(i => ({ n: 'D' + i, x: ri(1, 9), y: ri(1, 9), q: qs[i - 1] * 100 })); },
      D => w || sum(D.map(x => x[axis])) % 2 === 0);
    const ans = w ? sum(d.map(x => x[axis] * x.q)) / 1000 : sum(d.map(x => x[axis])) / 4;
    const q = { q: w ? `Non-identical quantities are shipped to each destination. Find the <b>${axis}</b> coordinate of the center of gravity.` : `Identical quantities are shipped to every destination. Find the <b>${axis}</b> coordinate of the center of gravity.`,
      qk: w ? `각 목적지로 보내는 주간 수량이 다르다. 무게중심의 <b>${axis} 좌표</b>는?` : `모든 목적지에 같은 양을 보낸다. 무게중심의 <b>${axis} 좌표</b>는?`,
      tbl: { h: w ? ['Destination', 'x', 'y', 'Weekly quantity'] : ['Destination', 'x', 'y'], r: d.map(x => w ? [x.n, x.x, x.y, x.q] : [x.n, x.x, x.y]) },
      x: w ? `${axis}̄ = Σ${axis}ᵢQᵢ ÷ ΣQᵢ = (${d.map(x => `${x[axis]}×${x.q}`).join(' + ')}) ÷ 1,000 = ${f(sum(d.map(x => x[axis] * x.q)))} ÷ 1,000 = <b>${f(ans)}</b>` : `${axis}̄ = Σ${axis}ᵢ ÷ n = (${d.map(x => x[axis]).join(' + ')}) ÷ 4 = <b>${f(ans)}</b>` };
    const alt = w ? sum(d.map(x => x[axis])) / 4 : sum(d.map(x => x[axis] * x.q)) / 1000;
    return coin() ? num(q, ans) : mc(q, ans, [alt, ans + 0.5, ans - 0.5], f);
  } },
  { u: 'L09', p: 115, s: 'P-메디안 (P = 2)', ps: [113, 114, 115], f() {
    const N = ['A', 'B', 'C', 'D'], h = N.map(() => ri(2, 10)), M = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) M[i][j] = M[j][i] = ri(2, 12) * 2;
    for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) M[i][j] = Math.min(M[i][j], M[i][k] + M[k][j]);
    const pairs = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { let c = 0; for (let k = 0; k < 4; k++) c += h[k] * Math.min(M[k][i], M[k][j]); pairs.push({ p: N[i] + ', ' + N[j], c }); }
    const best = pairs.reduce((a, b) => (b.c < a.c ? b : a));
    if (pairs.filter(p => p.c === best.c).length > 1) return this.f();
    const ask = coin();
    const q = { q: ask ? 'P = 2 facilities are opened. Which pair minimizes the total demand-weighted distance?' : 'P = 2 facilities are opened. What is the optimal objective value (minimum total demand-weighted distance)?',
      qk: ask ? 'P = 2개의 시설을 열 때, 수요 가중 거리의 총합이 최소가 되는 시설 쌍은?' : 'P = 2개의 시설을 열 때 최적 목적함수 값(수요 가중 거리의 최솟값)은?',
      tbl: { h: ['Node', 'Demand h', 'to A', 'to B', 'to C', 'to D'], r: N.map((n, i) => [n, h[i], ...M[i]]) },
      x: `각 고객은 열린 두 시설 중 가까운 곳으로 배정: Σ hᵢ·min(dᵢⱼ)<br>${pairs.map(p => `{${p.p}} → ${p.c}`).join(' · ')}<br>정답 <b>{${best.p}} = ${best.c}</b>` };
    if (ask) { q.t = 'mc'; const o = shuffle([best, ...shuffle(pairs.filter(p => p !== best)).slice(0, 3)]); q.o = o.map(p => '{' + p.p + '}'); q.a = o.indexOf(best); return q; }
    return num(q, best.c);
  } },
  // ---------------- L10 ----------------
  { u: 'L10', p: 128, s: '총괄생산계획 비용 (평준화 계획)', ps: [126, 127, 128, 130, 131, 132], f() {
    const F = draw(() => Array.from({ length: 6 }, () => ri(2, 5) * 100), F => sum(F) % 300 === 0);
    const out = sum(F) / 6, rc = pick([2, 3]), ic = 1, bc = pick([4, 5]);
    let cum = 0, beg = 0; const rows = [], inv = [], bl = [];
    F.forEach((fc, i) => { cum += out - fc; const end = Math.max(cum, 0), b = Math.max(-cum, 0), avg = (beg + end) / 2; rows.push([i + 1, fc, out, out - fc, beg, end, avg, b]); inv.push(avg); bl.push(b); beg = end; });
    const IC = sum(inv) * ic, BC = sum(bl) * bc, RC = out * 6 * rc, TC = IC + BC + RC, ask = pick(['tc', 'ic', 'bc']);
    const ans = { tc: TC, ic: IC, bc: BC }[ask], nm = { tc: '총비용', ic: '재고 비용 합계', bc: '백로그 비용 합계' }[ask];
    return num({ q: `Output is held at ${out} units per period with regular time (no overtime or subcontracting; zero inventory on hand at the start). Regular time $${rc}/unit · inventory $${ic}/unit per period on average inventory · backlog $${bc}/unit per period. What is the <b>${({ tc: 'total cost', ic: 'total inventory cost', bc: 'total backlog cost' })[ask]}</b> over the six periods?`,
      qk: `정규 시간으로 매 기간 ${out}개씩 일정하게 생산한다(초과근무·하도급 없음, 기초 재고 0). 정규 시간 $${rc}/개, 재고 $${ic}/개·기간(평균 재고 기준), 백로그 $${bc}/개·기간일 때 6개 기간의 <b>${nm}</b>은?`,
      tbl: { h: ['Period', '1', '2', '3', '4', '5', '6'], r: [['Forecast', ...F], ['Regular time', ...F.map(() => out)]] },
      x: `<div class="scroll"><table class="mini"><tr><th>기간</th><th>산출−예측</th><th>기초</th><th>기말</th><th>평균</th><th>백로그</th></tr>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td>${r[6]}</td><td>${r[7]}</td></tr>`).join('')}</table></div>정규 비용 = ${out * 6} × $${rc} = $${f(RC)}, 재고 비용 = ${sum(inv)} × $${ic} = $${f(IC)}, 백로그 비용 = ${sum(bl)} × $${bc} = $${f(BC)}<br>정답 <b>${nm} = $${f(ans)}</b>` }, ans, '$');
  } },
  { u: 'L10', p: 142, s: '기준생산일정(MPS)과 ATP', ps: [138, 139, 140, 141, 142], f() {
    const beg = ri(4, 7) * 10, L = pick([60, 70, 80]), Fc = [...Array(4).fill(ri(25, 35)), ...Array(4).fill(ri(35, 45))];
    const Or = [ri(28, 40), ri(15, 25), ri(8, 15), ri(2, 8), ri(0, 4), 0, 0, 0];
    const poh = [], mps = []; let prev = beg;
    for (let t = 0; t < 8; t++) { const req = Math.max(Fc[t], Or[t]); const m = prev - req < 0 ? L : 0; const p = prev + m - req; poh.push(p); mps.push(m); prev = p; }
    const mw = mps.map((m, i) => (m ? i : -1)).filter(i => i >= 0);
    const nextM = i => { const n = mw.find(j => j > i); return n === undefined ? 8 : n; };
    const atp1 = beg + mps[0] - sum(Or.slice(0, nextM(0)));
    const ask = pick(['poh', 'atp1', 'atpk']);
    const tbl = { h: ['Week', 1, 2, 3, 4, 5, 6, 7, 8], r: [['Forecast', ...Fc], ['Customer orders (committed)', ...Or]] };
    const base = `예상 보유량 = 직전 재고 + MPS − max(예측, 주문), 0 아래로 내려가면 ${L}개 로트를 생산<br>예상 보유: ${poh.join(', ')}<br>MPS: ${mps.map(m => m || '−').join(', ')}<br>`;
    const lead = `Beginning inventory ${beg}. Production is scheduled whenever projected on hand would fall below zero, in lots of <b>${L}</b>.`, leadK = `기초 재고 ${beg}, 예상 보유량이 음수가 될 때마다 <b>${L}개</b> 로트로 생산한다.`;
    if (ask === 'poh') { const k = ri(3, 8); return num({ q: `${lead} What is the projected on-hand inventory in <b>week ${k}</b>?`, qk: `${leadK} <b>${k}주차</b>의 예상 보유 재고는?`, tbl, x: base + `정답 <b>${k}주차 = ${poh[k - 1]}</b>` }, poh[k - 1]); }
    if (ask === 'atp1') return num({ q: `${lead} What is the <b>ATP in week 1</b>?`, qk: `${leadK} <b>1주차의 ATP</b>는?`, tbl, x: base + `ATP(1) = 기초 재고 + MPS(1) − (다음 MPS 전까지의 주문) = ${beg} + ${mps[0]} − (${Or.slice(0, nextM(0)).join(' + ')}) = <b>${atp1}</b>` }, atp1);
    if (!mw.length) return this.f();
    const j = pick(mw), atp = mps[j] - sum(Or.slice(j, nextM(j)));
    return num({ q: `${lead} What is the <b>ATP in week ${j + 1}</b> (a week with an MPS)?`, qk: `${leadK} MPS가 계획된 <b>${j + 1}주차의 ATP</b>는?`, tbl, x: base + `ATP = MPS − (다음 MPS 전까지의 주문), 누적하지 않는다: ${mps[j]} − (${Or.slice(j, nextM(j)).join(' + ') || 0}) = <b>${atp}</b>` }, atp);
  } },
  { u: 'L10', p: 144, s: '누적 ATP (ATP-C·ATP-CL)', f() {
    // MPS row is given (kept as is); a later MPS week is over-promised, so its discrete ATP is negative
    const d = draw(() => {
      const beg = pick([50, 60, 70]), L = pick([60, 70, 80]), mw = pick([[2, 4, 6, 7], [2, 4, 6], [1, 4, 6, 7], [2, 5, 7]]);
      const o = Array(8).fill(0);
      for (let i = 0; i < mw[0]; i++) o[i] = i === 0 ? ri(3, 7) * 5 : ri(2, 4) * 5;
      const nx = j => { const n = mw.find(k => k > j); return n === undefined ? 8 : n; };
      mw.forEach((j, t) => { if (t === 1) return; o[j] = ri(1, 3) * 5; if (j + 1 < nx(j)) o[j + 1] = ri(0, 2) * 5; });
      const sh = pick([10, 15, 20, 25, 30]); o[mw[1]] = L + sh;
      const mps = Array(8).fill(0); mw.forEach(j => mps[j] = L);
      const dis = Array(8).fill(null); dis[0] = beg - sum(o.slice(0, mw[0])); mw.forEach(j => dis[j] = L - sum(o.slice(j, nx(j))));
      const cum = a => { let r = 0; return a.map(v => (r += v || 0)); };
      const cl = dis.slice();
      for (let j = 7; j >= 0; j--) if (cl[j] !== null && cl[j] < 0) { let need = -cl[j]; cl[j] = 0; for (let i = j - 1; i >= 0 && need > 0; i--) if (cl[i] > 0) { const t = Math.min(cl[i], need); cl[i] -= t; need -= t; } }
      return { beg, L, mw, o, mps, dis, sh, C: cum(dis), CL: cum(cl), cl };
    }, d => d.dis[0] > 0 && d.dis[d.mw[0]] >= d.sh);
    const { beg, mw, o, mps, dis, C, CL, sh } = d, w2 = mw[1];
    const tbl = { h: ['Week', 1, 2, 3, 4, 5, 6, 7, 8], r: [['Customer orders (committed)', ...o.map(v => v || '')], ['MPS', ...mps.map(v => v || '')]] };
    const disTxt = dis.map((v, i) => v === null ? null : `${i + 1}주 ${v}`).filter(Boolean).join(', ');
    const base = `개별 ATP: 1주차 = 기초 + MPS − (다음 MPS 전까지 주문), MPS 주 = MPS − (다음 MPS 전까지 주문)<br>→ ${disTxt}<br>`;
    const lead = `Beginning inventory ${beg}. The MPS is kept as is.`, leadK = `기초 재고 ${beg}, MPS는 그대로 유지한다.`;
    const ask = pick(['dis', 'atpc', 'atpcl', 'atpcl']);
    if (ask === 'dis') return num({ q: `${lead} What is the <b>discrete ATP in week ${w2 + 1}</b>?`, qk: `${leadK} <b>${w2 + 1}주차의 개별 ATP</b>는?`, tbl,
      x: base + `${w2 + 1}주차 = ${mps[w2]} − ${sum(o.slice(w2, mw[2] === undefined ? 8 : mw[2]))} = <b>${dis[w2]}</b> (이미 약속한 주문이 생산량보다 많음)` }, dis[w2]);
    if (ask === 'atpc') { const k = pick([w2, w2 + 1, 7].filter(k => k < 8)); return num({ q: `${lead} What is <b>ATP-C (cumulative ATP)</b> in <b>week ${k + 1}</b>?`, qk: `${leadK} <b>${k + 1}주차의 ATP-C(누적 ATP)</b>는?`, tbl,
      x: base + `ATP-C = 개별 ATP를 1주차부터 누적: ${C.join(', ')}<br>정답 <b>${k + 1}주차 = ${C[k]}</b>` }, C[k]); }
    const k = ri(mw[0], w2 - 1);
    return num({ q: `${lead} What is <b>ATP-CL (cumulative ATP with look ahead)</b> in <b>week ${k + 1}</b>?`, qk: `${leadK} <b>${k + 1}주차의 ATP-CL(미리 보기 누적 ATP)</b>는?`, tbl,
      x: base + `${w2 + 1}주차가 ${-dis[w2]} 부족 → ${mw[0] + 1}주차 ATP ${dis[mw[0]]}에서 ${sh}만큼 남겨둔다 (${dis[mw[0]]} − ${sh} = ${dis[mw[0]] - sh})<br>ATP-C: ${C.join(', ')}<br>ATP-CL: ${CL.join(', ')}<br>정답 <b>${k + 1}주차 = ${CL[k]}</b> (ATP-C로는 ${C[k]})` }, CL[k]);
  } },
  ];
  G.GEN = GEN;
})(typeof window !== 'undefined' ? window : globalThis);
