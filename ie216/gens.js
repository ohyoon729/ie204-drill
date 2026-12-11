/* IE216 drill — calculation question generators. Every call returns a fresh question. */
(function (G) {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const r2 = x => Math.round(x * 100) / 100;
  const r1 = x => Math.round(x * 10) / 10;
  const f = (x, d = 2) => (Number.isInteger(x) ? x.toLocaleString('en-US') : (+x.toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: d }));
  const sum = a => a.reduce((s, x) => s + x, 0);
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // turn a numeric answer into a 4-option MC with plausible wrong values
  function mc(q, ans, wrong, fmt) {
    const seen = new Set([fmt(ans)]); const opts = [fmt(ans)];
    for (const w of wrong) { const s = fmt(w); if (!seen.has(s) && isFinite(w)) { seen.add(s); opts.push(s); } if (opts.length === 4) break; }
    let k = 1; while (opts.length < 4) { const s = fmt(ans + (Math.abs(ans) || 10) * 0.15 * Math.ceil(k / 2) * (k % 2 ? 1 : -1)); if (!seen.has(s)) { seen.add(s); opts.push(s); } k++; if (k > 60) break; }
    const order = shuffle([0, 1, 2, 3]);
    q.t = 'mc'; q.o = order.map(i => opts[i]); q.a = order.indexOf(0); return q;
  }
  function num(q, ans, tol, unit) { q.t = 'num'; q.a = ans; q.tol = tol; q.unit = unit || ''; return q; }
  const both = () => Math.random() < 0.5;

  const GEN = [
  // ---------------- L03 ----------------
  { u: 'L03', p: 7, s: '생산성 측정 지표', f() {
    const units = ri(20, 80) * 100, price = ri(2, 6) * 10, hrs = ri(3, 9) * 100, wage = ri(15, 30), mat = ri(3, 9) * 1000, kwh = ri(2, 8) * 1000, ekwh = pick([0.25, 0.5, 0.75]);
    const V = units * price, L = hrs * wage, E = kwh * ekwh;
    const kinds = [['노동 생산성', V / L, '산출 가치 ÷ 노동 비용', [V / hrs, units / L, V / (L + mat)]],
                   ['재료 생산성', V / mat, '산출 가치 ÷ 재료비', [units / mat, V / (L + mat), mat / V]],
                   ['에너지 생산성', V / E, '산출 가치 ÷ 에너지 비용', [V / kwh, units / E, E / V]],
                   ['다요소 생산성 (노동 + 재료)', V / (L + mat), '산출 가치 ÷ (노동 비용 + 재료비)', [V / (L + mat + E), V / L, units / (L + mat)]],
                   ['총 측정 생산성 (모든 투입)', V / (L + mat + E), '산출 가치 ÷ (노동 + 재료 + 에너지 비용)', [V / (L + mat), V / L, units / (L + mat + E)]]];
    const [nm, ans, form, wr] = pick(kinds); const NE = { '노동 생산성': 'Labor Productivity', '재료 생산성': 'Material Productivity', '에너지 생산성': 'Energy Productivity', '다요소 생산성 (노동 + 재료)': 'Multifactor Productivity (labor + material)', '총 측정 생산성 (모든 투입)': 'Total Measure productivity (all inputs)' };
    const q = { q: `Find the <b>${NE[nm]}</b> from the data below. (2 decimal places)`, qk: `다음 데이터로 <b>${nm}</b>을 구하시오. (소수 둘째 자리까지)`,
      tbl: { h: ['Item', 'Value'], r: [['Units produced', `${f(units)}`], ['Standard price', `$${price}/unit`], ['Labor input', `${f(hrs)} hours`], ['Cost of labor', `$${wage}/hour`], ['Cost of materials', `$${f(mat)}`], ['Energy input', `${f(kwh)} kWh`], ['Cost of energy', `$${ekwh}/kWh`]] },
      x: `산출 가치 = ${f(units)} × $${price} = $${f(V)}<br>노동 비용 = ${f(hrs)} × $${wage} = $${f(L)}, 에너지 비용 = ${f(kwh)} × $${ekwh} = $${f(E)}<br>${nm} = ${form} = <b>${f(r2(ans))}</b>` };
    return both() ? num(q, r2(ans), 0.011) : mc(q, ans, wr, x => f(r2(x)));
  } },
  { u: 'L03', p: 8, s: '생산성 증가율', f() {
    const prev = ri(18, 40), cur = prev + pick([-1, 1]) * ri(1, 6), ans = (cur - prev) / prev * 100;
    const q = { q: `Labor productivity on an assembly line was <b>${prev}</b> units per hour last year and <b>${cur}</b> units per hour this year. What was the productivity growth (%)? (1 decimal place)`, qk: `한 조립 라인의 노동 생산성이 작년 시간당 <b>${prev}</b>개, 올해 시간당 <b>${cur}</b>개였다. 생산성 증가율(%)은? (소수 첫째 자리까지)`,
      x: `생산성 증가율 = (현재 − 이전) ÷ 이전 × 100% = (${cur} − ${prev}) ÷ ${prev} × 100% = <b>${f(r1(ans), 1)}%</b>` };
    return both() ? num(q, r1(ans), 0.11, '%') : mc(q, ans, [(cur - prev) / cur * 100, (prev - cur) / prev * 100, (cur - prev)], x => f(r1(x), 1) + '%');
  } },
  // ---------------- L04 ----------------
  { u: 'L04', p: 13, s: '예측 오차 계산 (MAD·MSE·MAPE)', f() {
    const n = 6, A = [], F = [];
    for (let i = 0; i < n; i++) { const a = ri(195, 230); A.push(a); F.push(a + ri(-5, 5)); }
    const e = A.map((a, i) => a - F[i]), ab = e.map(Math.abs), sq = e.map(x => x * x), pc = ab.map((x, i) => x / A[i] * 100);
    const MAD = sum(ab) / n, MSE = sum(sq) / (n - 1), MAPE = sum(pc) / n;
    const which = pick(['MAD', 'MSE', 'MAPE']);
    const q = { q: `Six periods of actual demand against the forecast. Find <b>${which}</b>. (2 decimal places${which === 'MSE' ? '; MSE uses n − 1' : ''})`, qk: `6개 기간의 실제 수요와 예측값이다. <b>${which}</b>를 구하시오. (소수 둘째 자리까지${which === 'MSE' ? ', MSE의 분모는 n − 1' : ''})`,
      tbl: { h: ['Period (t)', 'Actual (Aₜ)', 'Forecast (Fₜ)'], r: A.map((a, i) => [i + 1, a, F[i]]) },
      x: `오차 eₜ = Aₜ − Fₜ: ${e.join(', ')}<br>Σ|e| = ${sum(ab)}, Σe² = ${sum(sq)}, Σ(|e|/A×100) = ${f(sum(pc), 3)}<br>MAD = ${sum(ab)} ÷ ${n} = ${f(r2(MAD))}, MSE = ${sum(sq)} ÷ ${n - 1} = ${f(r2(MSE))}, MAPE = ${f(sum(pc), 3)} ÷ ${n} = ${f(r2(MAPE))}%<br>정답: <b>${which} = ${f(r2({ MAD, MSE, MAPE }[which]))}${which === 'MAPE' ? '%' : ''}</b>` };
    const ans = { MAD, MSE, MAPE }[which];
    if (both()) return num(q, r2(ans), 0.011, which === 'MAPE' ? '%' : '');
    const wr = which === 'MSE' ? [sum(sq) / n, MAD, sum(sq) / (n - 2)] : which === 'MAD' ? [sum(ab) / (n - 1), sum(e) / n, MSE] : [sum(pc) / (n - 1), MAD, MAD / 2];
    return mc(q, ans, wr, x => f(r2(x)) + (which === 'MAPE' ? '%' : ''));
  } },
  { u: 'L04', p: 14, s: '나이브 예측', f() {
    const a = [ri(90, 120)]; a.push(a[0] + ri(-8, 8)); a.push(a[1] + ri(-8, 8));
    const q = { q: `The series is read as stable. What is the naive forecast for <b>period 4</b>?`, qk: `시계열을 안정적인 것으로 볼 때, 나이브 예측으로 구한 <b>4기</b>의 예측값은?`, tbl: { h: ['Period', 'Actual'], r: a.map((v, i) => [i + 1, v]).concat([[4, '?']]) },
      x: `나이브 예측은 직전 기간의 값을 그대로 사용한다: F₄ = A₃ = <b>${a[2]}</b>` };
    return mc(q, a[2], [Math.round(sum(a) / 3), a[0], a[2] + (a[2] - a[1])], x => String(x));
  } },
  { u: 'L04', p: 18, s: '이동평균 (MA)', f() {
    const a = Array.from({ length: 5 }, () => ri(95, 125) * 10), ans = (a[2] + a[3] + a[4]) / 3;
    const q = { q: `Obtain a three-period MA (MA₃) for <b>period 6</b>. (2 decimal places)`, qk: `<b>6기</b>에 대한 3기간 이동평균(MA₃) 예측값을 구하시오. (소수 둘째 자리까지)`, tbl: { h: ['Period', 'Actual'], r: a.map((v, i) => [i + 1, v]) },
      x: `가장 최근 실제값 3개만 평균한다: (${a[2]} + ${a[3]} + ${a[4]}) ÷ 3 = <b>${f(r2(ans))}</b><br>이동평균은 실제값만 사용하며 이전 예측값은 쓰지 않는다.` };
    return both() ? num(q, r2(ans), 0.011) : mc(q, ans, [sum(a) / 5, (a[0] + a[1] + a[2]) / 3, (a[3] + a[4]) / 2], x => f(r2(x)));
  } },
  { u: 'L04', p: 22, s: '가중이동평균 (WMA)', f() {
    const W = pick([[0.2, 0.3, 0.5], [0.1, 0.3, 0.6], [0.15, 0.35, 0.5], [0.2, 0.2, 0.6]]);
    const a = Array.from({ length: 4 }, () => ri(95, 115) * 10), last = a.slice(1);
    const ans = last[0] * W[0] + last[1] * W[1] + last[2] * W[2], rev = last[0] * W[2] + last[1] * W[1] + last[2] * W[0];
    const q = { q: `Suppose the weights are <b>${W.join(', ')}</b> for the recent three periods (oldest → most recent). What is the weighted moving average forecast for <b>period 5</b>? (2 decimal places)`, qk: `최근 3개 기간에 가중치 <b>${W.join(', ')}</b>(오래된 기간 → 최근 기간 순)를 줄 때, <b>5기</b>의 가중이동평균 예측값은? (소수 둘째 자리까지)`, tbl: { h: ['Period', 'Actual'], r: a.map((v, i) => [i + 1, v]) },
      x: `가장 최근 값에 가장 큰 가중치: ${last[2]} × ${W[2]} + ${last[1]} × ${W[1]} + ${last[0]} × ${W[0]} = <b>${f(r2(ans))}</b><br>가중치 합 = 1.` };
    return both() ? num(q, r2(ans), 0.011) : mc(q, ans, [rev, sum(last) / 3, a[0] * W[0] + a[1] * W[1] + a[2] * W[2]], x => f(r2(x)));
  } },
  { u: 'L04', p: 26, s: '지수평활법', f() {
    const al = pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), F1 = ri(98, 105) * 10, A = Array.from({ length: 3 }, () => ri(98, 110) * 10);
    const F = [F1]; for (let t = 1; t <= 3; t++) F.push(F[t - 1] + al * (A[t - 1] - F[t - 1]));
    const steps = [1, 2, 3].map(t => `F${t + 1} = ${f(r2(F[t - 1]))} + ${al}(${A[t - 1]} − ${f(r2(F[t - 1]))}) = ${f(r2(F[t]))}`).join('<br>');
    const q = { q: `Smoothing constant α = <b>${al}</b>, and the period 1 forecast is given as <b>${F1}</b>. What is the exponential smoothing forecast for <b>period 4</b>? (2 decimal places)`, qk: `평활상수 α = <b>${al}</b>, 1기 예측값 F₁ = <b>${F1}</b>일 때 <b>4기</b>의 지수평활 예측값은? (소수 둘째 자리까지)`, tbl: { h: ['Period', 'Actual', 'Forecast'], r: [[1, A[0], F1], [2, A[1], '−'], [3, A[2], '−'], [4, '−', '?']] },
      x: `Fₜ = Fₜ₋₁ + α(Aₜ₋₁ − Fₜ₋₁)<br>${steps}<br>정답 <b>${f(r2(F[3]))}</b> — 각 단계에서 직전 '예측값'을 사용한다.` };
    let G2 = [F1]; for (let t = 1; t <= 3; t++) G2.push(A[t - 1] + al * (G2[t - 1] - A[t - 1]));
    return both() ? num(q, r2(F[3]), 0.02) : mc(q, F[3], [G2[3], al * A[2] + (1 - al) * A[1], (A[0] + A[1] + A[2]) / 3], x => f(r2(x)));
  } },
  { u: 'L04', p: 28, s: '선형 추세 모형 (최소제곱법)', f() {
    const n = 5, a0 = ri(40, 80), b0 = ri(2, 9), t = [1, 2, 3, 4, 5], y = t.map(x => a0 + b0 * x + ri(-3, 3));
    const St = sum(t), Sy = sum(y), Sty = sum(t.map((x, i) => x * y[i])), St2 = sum(t.map(x => x * x));
    const b = (n * Sty - St * Sy) / (n * St2 - St * St), a = (Sy - b * St) / n, T = pick([6, 7]), ans = a + b * T;
    const ask = pick(['b', 'F']);
    const q = { q: ask === 'b' ? `Fit a linear trend Fₜ = a + bt to the data. What is the slope <b>b</b>? (2 decimal places)` : `Fit a linear trend Fₜ = a + bt to the data and forecast <b>t = ${T}</b>. (2 decimal places)`, qk: ask === 'b' ? `다음 데이터에 선형 추세 Fₜ = a + bt를 적합할 때 기울기 <b>b</b>는? (소수 둘째 자리까지)` : `다음 데이터에 선형 추세 Fₜ = a + bt를 적합하여 <b>t = ${T}</b>의 예측값을 구하시오. (소수 둘째 자리까지)`,
      tbl: { h: ['t', 'y'], r: t.map((x, i) => [x, y[i]]) },
      x: `n = 5, Σt = ${St}, Σy = ${Sy}, Σty = ${Sty}, Σt² = ${St2}<br>b = (nΣty − ΣtΣy) ÷ (nΣt² − (Σt)²) = (${n * Sty} − ${St * Sy}) ÷ (${n * St2} − ${St * St}) = ${f(r2(b))}<br>a = (Σy − bΣt) ÷ n = ${f(r2(a))}<br>${ask === 'b' ? `정답 <b>b = ${f(r2(b))}</b>` : `F${T} = ${f(r2(a))} + ${f(r2(b))} × ${T} = <b>${f(r2(ans))}</b>`}` };
    return ask === 'b' ? num(q, r2(b), 0.011) : num(q, r2(ans), 0.06);
  } },
  { u: 'L04', p: 30, s: '계절지수 활용', f() {
    const SR = pick([0.8, 0.85, 0.9, 1.1, 1.15, 1.2, 1.25, 1.3]), v = ri(40, 90) * 10, de = both();
    const ans = de ? v / SR : v * SR;
    const q = { q: de ? `Actual demand in a quarter is <b>${v}</b> and its seasonal relative is <b>${SR}</b>. What is the deseasonalized value? (2 decimal places)` : `The trend estimate for next quarter is <b>${v}</b> and its seasonal relative is <b>${SR}</b>. What is the seasonally adjusted forecast?`, qk: de ? `어느 분기의 실제 수요가 <b>${v}</b>, 그 분기의 계절지수가 <b>${SR}</b>이다. 계절성을 제거한(deseasonalized) 값은? (소수 둘째 자리까지)` : `다음 분기의 추세 추정치가 <b>${v}</b>, 해당 분기 계절지수가 <b>${SR}</b>이다. 계절조정 예측값은?`,
      x: de ? `계절성 제거: 데이터 ÷ 계절지수 = ${v} ÷ ${SR} = <b>${f(r2(ans))}</b>` : `계절조정 예측값 = 추세 추정치 × 계절지수 = ${v} × ${SR} = <b>${f(r2(ans))}</b>` };
    return mc(q, ans, [de ? v * SR : v / SR, v + SR * 100 - 100, v], x => f(r2(x)));
  } },
  // ---------------- L06 ----------------
  { u: 'L06', p: 40, s: '가동률과 효율', f() {
    const D = ri(40, 80), E = D - ri(4, 12), A = E - ri(2, 8), U = A / D * 100, Ef = A / E * 100, ask = pick(['가동률', '효율']);
    const ans = ask === '가동률' ? U : Ef;
    const q = { q: `Truck production line: design capacity <b>${D}</b> trucks per day, effective capacity <b>${E}</b> trucks per day, actual output <b>${A}</b> trucks per day. What is the <b>${ask === '가동률' ? 'utilization' : 'efficiency'}</b> (%)? (1 decimal place)`, qk: `한 트럭 생산 라인의 설계 생산능력은 하루 <b>${D}</b>대, 유효 생산능력은 <b>${E}</b>대, 실제 산출량은 <b>${A}</b>대이다. <b>${ask}</b>(%)은? (소수 첫째 자리까지)`,
      x: `가동률 = 실제 ÷ 설계 = ${A} ÷ ${D} = ${f(r1(U), 1)}%<br>효율 = 실제 ÷ 유효 = ${A} ÷ ${E} = ${f(r1(Ef), 1)}%<br>정답 <b>${ask} = ${f(r1(ans), 1)}%</b>` };
    return both() ? num(q, r1(ans), 0.11, '%') : mc(q, ans, [ask === '가동률' ? Ef : U, E / D * 100, D / A * 100], x => f(r1(x), 1) + '%');
  } },
  { u: 'L06', p: 42, s: '필요 기계 대수 계산', f() {
    const h = pick([8, 16]), days = pick([240, 250, 260]), T = h * days;
    const rows = [1, 2, 3].map(i => { const d = ri(2, 9) * 100, p = pick([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]); return [i, d, p, d * p]; });
    const tot = sum(rows.map(r => r[3])), ans = tot / T;
    const q = { q: `One ${h}-hour operation per day, ${days} working days per year. How many machines (N<sub>R</sub>) are required? (2 decimal places)`, qk: `하루 ${h}시간 × 연간 ${days}일 가동할 때 필요한 기계 대수 N<sub>R</sub>은? (소수 둘째 자리까지)`, tbl: { h: ['Product', 'Annual demand', 'Standard processing time per unit (hr)'], r: rows.map(r => r.slice(0, 3)) },
      x: `총 필요 처리 시간 = Σ pᵢDᵢ = ${rows.map(r => `${r[1]}×${r[2]}`).join(' + ')} = ${f(tot)}시간<br>T = ${h} × ${days} = ${f(T)}시간/대<br>N<sub>R</sub> = ${f(tot)} ÷ ${f(T)} = <b>${f(r2(ans))}</b>대 (실제로는 올림하여 ${Math.ceil(ans)}대)` };
    return both() ? num(q, r2(ans), 0.011, 'machines') : mc(q, ans, [tot / (h * 365), tot / days, Math.ceil(ans) + 1], x => f(r2(x)) + ' machines');
  } },
  { u: 'L06', p: 44, s: '손익분기점 (BEP)', f() {
    const v = ri(5, 30), R = v + ri(5, 30), Q = ri(10, 90) * 10, FC = Q * (R - v), ask = pick(['bep', 'profit']);
    if (ask === 'bep') {
      const q = { q: `Fixed cost FC = $${f(FC)}, revenue per unit R = $${R}, variable cost per unit v = $${v}. Find the break-even quantity Q<sub>BEP</sub>.`, qk: `고정비 FC = $${f(FC)}, 단위당 수익 R = $${R}, 단위당 변동비 v = $${v}일 때 손익분기 수량 Q<sub>BEP</sub>는?`, x: `Q<sub>BEP</sub> = FC ÷ (R − v) = ${f(FC)} ÷ (${R} − ${v}) = <b>${f(Q)}</b>개` };
      return both() ? num(q, Q, 0.5, 'units') : mc(q, Q, [FC / R, FC / v, FC / (R + v)], x => f(r2(x)) + ' units');
    }
    const Qs = Q + ri(1, 20) * 10, P = Qs * (R - v) - FC;
    const q = { q: `FC = $${f(FC)}, R = $${R}, v = $${v}. What is the total profit when <b>${f(Qs)}</b> units are produced and sold?`, qk: `FC = $${f(FC)}, R = $${R}, v = $${v}일 때 <b>${f(Qs)}</b>개를 생산·판매하면 총이익은?`, x: `P = Q(R − v) − FC = ${f(Qs)} × (${R} − ${v}) − ${f(FC)} = <b>$${f(P)}</b>` };
    return both() ? num(q, P, 0.5, '$') : mc(q, P, [Qs * R - FC, Qs * (R - v), Qs * (R - v) + FC], x => '$' + f(x));
  } },
  { u: 'L06', p: 46, s: '계단식 비용과 BEP', f() {
    const v = ri(5, 15), R = v + ri(15, 35), cap = ri(2, 5) * 100, k = pick([1, 2, 3]);
    const FC = [1, 2, 3].map(m => Math.round(cap * (R - v) * (m - 0.2 - Math.random() * 0.5) / 100) * 100);
    FC.sort((a, b) => a - b);
    const bep = FC[k - 1] / (R - v), lo = (k - 1) * cap + (k > 1 ? 1 : 0), hi = k * cap, inr = bep >= lo && bep <= hi;
    const q = { q: `Capacity alternatives involve step costs. Variable cost $${v}/unit, revenue $${R}/unit. What is the break-even quantity for the <b>${k}-machine</b> alternative? (2 decimal places)`, qk: `기계 대수에 따라 고정비가 계단식으로 늘어난다. 단위당 변동비 $${v}, 단위당 수익 $${R}일 때 <b>기계 ${k}대</b> 대안의 손익분기 수량은? (소수 둘째 자리까지)`,
      tbl: { h: ['# of machines', 'Total annual fixed cost ($)', 'Corresponding range of output (unit)'], r: [1, 2, 3].map(m => [m, f(FC[m - 1]), `${(m - 1) * cap + (m > 1 ? 1 : 0)} ~ ${m * cap}`]) },
      x: `Q<sub>BEP</sub> = FC ÷ (R − v) = ${f(FC[k - 1])} ÷ ${R - v} = <b>${f(r2(bep))}</b><br>이 값은 기계 ${k}대의 범위(${lo}~${hi}) ${inr ? '안에 있으므로 유효한 손익분기점이다.' : '밖에 있으므로 이 대안에는 손익분기점이 없다(범위를 벗어남).'}` };
    return num(q, r2(bep), 0.011);
  } },
  // ---------------- L07 ----------------
  { u: 'L07', p: 59, s: '사이클 타임과 산출률', f() {
    const H = pick([7, 8, 8, 10]), D = pick([120, 160, 192, 240, 280, 300, 320, 400, 480]), ask = both();
    const mins = H * 60;
    if (ask) { const ct = mins / D; const q = { q: `${H} available hours/day · target output <b>${D}</b> units/day. What cycle time (min/unit) is required? (2 decimal places)`, qk: `하루 가용 시간이 ${H}시간이고 목표 산출량이 하루 <b>${D}</b>개일 때 필요한 사이클 타임(분/개)은? (소수 둘째 자리까지)`, x: `CT = 하루 가용 시간 ÷ 목표 산출량 = ${mins}분 ÷ ${D} = <b>${f(r2(ct))}분/개</b>` };
      return both() ? num(q, r2(ct), 0.011, 'min') : mc(q, ct, [D / mins, H / D, mins / D * 60], x => f(r2(x), 3) + ' min'); }
    const ct = pick([1.5, 2, 2.4, 3, 4, 5, 6]), out = mins / ct;
    const q = { q: `${H} available hours/day · cycle time <b>${ct} min/unit</b>. What is the output per day? (1 decimal place)`, qk: `하루 가용 시간이 ${H}시간이고 사이클 타임이 <b>${ct}분/개</b>일 때 하루 산출량은? (소수 첫째 자리까지)`, x: `산출률 = 가용 시간 ÷ CT = ${mins} ÷ ${ct} = <b>${f(r1(out), 1)}개/일</b>` };
    return both() ? num(q, r1(out), 0.11, 'units') : mc(q, out, [ct * mins / 60, H / ct, mins * ct], x => f(r1(x), 1) + ' units');
  } },
  { u: 'L07', p: 61, s: '이론적 최소 작업장 수', f() {
    const ct = pick([1, 1.2, 1.5, 2, 2.5, 3, 4, 5]), n = ri(5, 8), tasks = Array.from({ length: n }, () => r1(Math.min(ct, 0.2 + Math.random() * ct)));
    const tot = r1(sum(tasks)), N = Math.ceil(tot / ct - 1e-9);
    const q = { q: `Cycle time = <b>${ct} min</b>. What is the theoretical minimum number of workstations N<sub>min</sub>?`, qk: `사이클 타임이 <b>${ct}분</b>일 때 이론적 최소 작업장 수 N<sub>min</sub>은?`, tbl: { h: ['Task', 'Time (min)'], r: tasks.map((t, i) => [String.fromCharCode(97 + i), t]) },
      x: `총 작업 시간 = ${f(tot, 1)}분<br>N<sub>min</sub> = ⌈${f(tot, 1)} ÷ ${ct}⌉ = ⌈${f(tot / ct, 3)}⌉ = <b>${N}</b><br>단, 하한일 뿐 실제 할당은 선행관계 때문에 더 필요할 수 있다.` };
    return mc(q, N, [Math.floor(tot / ct), N + 1, n], x => String(x));
  } },
  { u: 'L07', p: 68, s: '밸런스 지연과 라인 효율', f() {
    const ct = pick([1, 1.5, 2, 3, 4, 5]), N = ri(3, 5), loads = Array.from({ length: N }, () => r1(ct * (0.55 + Math.random() * 0.45)));
    loads[ri(0, N - 1)] = ct;
    const busy = r1(sum(loads)), idle = r1(N * ct - busy), eff = busy / (N * ct) * 100, bd = 100 - eff, ask = pick(['효율', '밸런스 지연']);
    const ans = ask === '효율' ? eff : bd;
    const q = { q: `Cycle time ${ct} min, ${N} workstations with the loads below. What is the line <b>${ask === '효율' ? 'efficiency' : 'balance delay'}</b> (%)? (1 decimal place)`, qk: `사이클 타임 ${ct}분, 작업장 ${N}개의 부하가 아래와 같다. 라인의 <b>${ask}</b>(%)은? (소수 첫째 자리까지)`, tbl: { h: ['Station', 'Busy time (min)', 'Idle time (min)'], r: loads.map((l, i) => [i + 1, f(l, 1), f(r1(ct - l), 1)]) },
      x: `총 작업 시간 ${f(busy, 1)}분, 총 유휴 시간 ${f(idle, 1)}분, 가용 시간 N × CT = ${N} × ${ct} = ${f(N * ct, 1)}분<br>효율 = ${f(busy, 1)} ÷ ${f(N * ct, 1)} = ${f(r1(eff), 1)}%, 밸런스 지연 = ${f(idle, 1)} ÷ ${f(N * ct, 1)} = ${f(r1(bd), 1)}%<br>정답 <b>${ask} = ${f(r1(ans), 1)}%</b>` };
    return both() ? num(q, r1(ans), 0.11, '%') : mc(q, ans, [ask === '효율' ? bd : eff, busy / (N * ct + idle) * 100, idle / busy * 100], x => f(r1(x), 1) + '%');
  } },
  // ---------------- L08 ----------------
  { u: 'L08', p: 77, s: '관찰할 사이클 수', f() {
    const z = pick([[90, 1.65], [95, 1.96], [98, 2.33], [99, 2.58]]), xb = r1(3 + Math.random() * 7), s = r1(0.5 + Math.random() * 2), byPct = both();
    let n, x;
    if (byPct) { const a = pick([0.05, 0.1]); const v = (z[1] * s / (a * xb)) ** 2; n = Math.ceil(v); x = `n = (z·s ÷ (a·x̄))² = (${z[1]} × ${s} ÷ (${a} × ${xb}))² = ${f(v, 2)} → 올림 <b>${n}</b>`;
      return num({ q: `Mean task time x̄ = ${xb} min, standard deviation s = ${s} min, desired confidence ${z[0]}% (z = ${z[1]}). How many observations are needed if the desired maximum error is <b>±${a * 100}% of the sample mean</b>?`, qk: `평균 작업 시간 x̄ = ${xb}분, 표준편차 s = ${s}분이다. 신뢰 수준 ${z[0]}%에서 최대 오차를 표본 평균의 <b>±${a * 100}%</b>로 하려면 몇 번 관찰해야 하는가?`, x }, n, 1, 'times'); }
    const e = pick([0.25, 0.5]); const v = (z[1] * s / e) ** 2; n = Math.ceil(v);
    return num({ q: `Standard deviation s = ${s} min, desired confidence ${z[0]}% (z = ${z[1]}). How many observations are needed if the desired maximum error is <b>${e} minute</b>?`, qk: `표준편차 s = ${s}분, 신뢰 수준 ${z[0]}%에서 최대 오차를 <b>${e}분</b>으로 하려면 몇 번 관찰해야 하는가?`, x: `n = (z·s ÷ e)² = (${z[1]} × ${s} ÷ ${e})² = ${f(v, 2)} → 올림 <b>${n}</b>` }, n, 1, 'times');
  } },
  { u: 'L08', p: 80, s: '관찰·정상·표준 시간', f() {
    const obs = Array.from({ length: 5 }, () => ri(4, 8)), OT = sum(obs) / 5, PR = pick([0.9, 0.95, 1.05, 1.1, 1.2]), A = pick([0.1, 0.12, 0.15]), day = both();
    const NT = OT * PR, AF = day ? 1 / (1 - A) : 1 + A, ST = NT * AF, ask = pick(['NT', 'ST', 'ST']);
    const ans = ask === 'NT' ? NT : ST;
    const q = { q: `The following are the observed times for one element of a job. Analyst gives a performance rating of ${PR}. Allowance is <b>${A * 100}% of ${day ? 'workday' : 'job time'}</b>. Compute the <b>${ask === 'NT' ? 'normal time (NT)' : 'standard time (ST)'}</b>. (2 decimal places)`, qk: `한 작업 요소의 관찰 시간(분)이 아래와 같다. 수행도 평정치 PR = ${PR}, 여유율은 <b>${day ? '근무일' : '작업 시간'} 기준 ${A * 100}%</b>이다. <b>${ask === 'NT' ? '정상 시간(NT)' : '표준 시간(ST)'}</b>은? (소수 둘째 자리까지)`, tbl: { h: ['Sample', 'Observed time (min)'], r: obs.map((o, i) => [i + 1, o]) },
      x: `OT = ${sum(obs)} ÷ 5 = ${f(OT)}분<br>NT = OT × PR = ${f(OT)} × ${PR} = ${f(r2(NT))}분<br>AF = ${day ? `1 ÷ (1 − ${A}) = ${f(AF, 4)}` : `1 + ${A} = ${f(AF)}`}<br>ST = NT × AF = ${f(r2(ST))}분<br>정답 <b>${ask} = ${f(r2(ans))}분</b>` };
    return both() ? num(q, r2(ans), 0.02, 'min') : mc(q, ans, ask === 'NT' ? [OT / PR, OT, OT * (1 + A)] : [OT * AF, NT * (day ? 1 + A : 1 / (1 - A)), NT], x => f(r2(x)) + ' min');
  } },
  { u: 'L08', p: 86, s: '워크 샘플링 표본 크기', f() {
    const z = pick([[90, 1.65], [95, 1.96], [98, 2.33], [99, 2.58]]), e = pick([0.03, 0.04, 0.05]), k = ri(2, 12), m = pick([20, 40, 50]), p = k / m;
    const v = (z[1] / e) ** 2 * p * (1 - p), n = Math.ceil(v);
    return num({ q: `Loading in <b>${k}</b> of ${m} random observations. z = ${z[1]} (${z[0]}% confidence), e = ±${e} (percentage points, not % of p). What sample size n is required?`, qk: `${m}번 무작위 관찰 중 적재 활동이 <b>${k}번</b> 관찰되었다. 신뢰 수준 ${z[0]}%, 허용 오차 e = ±${e}(%포인트)일 때 필요한 표본 크기 n은?`,
      x: `p = ${k}/${m} = ${f(p, 3)}<br>n = (z/e)² p(1 − p) = (${z[1]}/${e})² × ${f(p, 3)} × ${f(1 - p, 3)} = ${f(v, 2)} → 올림 <b>${n}</b><br>${n > m ? `이미 ${m}번 관찰했으므로 ${n - m}번 더 관찰해야 한다.` : '현재 관찰 수로 충분하다.'}` }, n, 1, 'times');
  } },
  // ---------------- L09 ----------------
  { u: 'L09', p: 97, s: '입지 비용-조업도 분석', f() {
    const L = ['A', 'B', 'C', 'D'].map(n => ({ n, fc: ri(10, 30) * 10000, v: ri(8, 40) }));
    const Q = ri(2, 14) * 1000, tc = L.map(l => l.fc + l.v * Q), best = tc.indexOf(Math.min(...tc));
    const q = { q: `Annual output is <b>${f(Q)}</b> units. Which location has the lowest total cost?`, qk: `연간 생산량이 <b>${f(Q)}</b>개일 때 총비용이 가장 낮은 입지는?`, tbl: { h: ['Location', 'Fixed cost per year', 'Variable cost per unit'], r: L.map(l => [l.n, '$' + f(l.fc), '$' + l.v]) },
      x: `총비용 = FC + v × Q<br>${L.map((l, i) => `${l.n}: ${f(l.fc)} + ${l.v} × ${f(Q)} = $${f(tc[i])}`).join('<br>')}<br>정답 <b>${L[best].n}</b>` };
    q.t = 'mc'; q.o = L.map(l => 'Location ' + l.n); q.a = best; return q;
  } },
  { u: 'L09', p: 96, s: '두 입지의 교차점', f() {
    const v1 = ri(10, 25), v2 = v1 + ri(5, 15), Q = ri(2, 12) * 1000, fc2 = ri(5, 15) * 10000, fc1 = fc2 + (v2 - v1) * Q;
    const q = { q: `Location X: fixed cost $${f(fc1)}, variable cost $${v1}/unit. Location Y: fixed cost $${f(fc2)}, variable cost $${v2}/unit. At what volume are the two total costs equal?`, qk: `입지 X는 고정비 $${f(fc1)}·변동비 $${v1}, 입지 Y는 고정비 $${f(fc2)}·변동비 $${v2}이다. 두 입지의 총비용이 같아지는 생산량은?`,
      x: `${f(fc1)} + ${v1}Q = ${f(fc2)} + ${v2}Q → ${f(fc1 - fc2)} = ${v2 - v1}Q → <b>Q = ${f(Q)}</b><br>이보다 적게 생산하면 고정비가 낮은 Y, 많이 생산하면 변동비가 낮은 X가 유리하다.` };
    return both() ? num(q, Q, 0.5, 'units') : mc(q, Q, [(fc1 + fc2) / (v1 + v2), fc1 / v1, (fc1 - fc2) / v1], x => f(Math.round(x)) + ' units');
  } },
  { u: 'L09', p: 100, s: '요인 평가법', f() {
    const fac = shuffle(['Proximity to existing source', 'Traffic volume', 'Rental costs', 'Size', 'Layout', 'Operating Cost', 'Labor availability']).slice(0, 5);
    let w = [ri(1, 6), ri(1, 6), ri(1, 6), ri(1, 6), ri(1, 6)]; const S = sum(w); w = w.map(x => Math.round(x / S * 20) / 20); w[4] = r2(1 - sum(w.slice(0, 4)));
    if (w[4] <= 0) { w = [0.1, 0.05, 0.4, 0.25, 0.2]; }
    const s1 = fac.map(() => ri(5, 10) * 10), s2 = fac.map(() => ri(5, 10) * 10), c1 = sum(w.map((x, i) => x * s1[i])), c2 = sum(w.map((x, i) => x * s2[i]));
    const ask = pick(['c1', 'c2', 'win']);
    const q = { tbl: { h: ['Factor', 'Weight', 'Alt 1 score', 'Alt 2 score'], r: fac.map((x, i) => [x, w[i].toFixed(2), s1[i], s2[i]]) },
      x: `종합 점수 = Σ(가중치 × 점수)<br>대안 1 = ${w.map((x, i) => `${x}(${s1[i]})`).join(' + ')} = ${f(r2(c1))}<br>대안 2 = ${w.map((x, i) => `${x}(${s2[i]})`).join(' + ')} = ${f(r2(c2))}` };
    if (ask === 'win') { q.q = 'Using factor rating, which alternative is better?'; q.qk = '요인 평가법으로 볼 때 더 나은 대안은?'; q.t = 'mc'; q.o = ['Alt 1', 'Alt 2', 'Both are equal']; q.a = Math.abs(c1 - c2) < 1e-9 ? 2 : c1 > c2 ? 0 : 1; q.x += `<br>정답 <b>${q.o[q.a]}</b>`; return q; }
    const ans = ask === 'c1' ? c1 : c2; q.q = `What is the composite score of <b>Alt ${ask === 'c1' ? 1 : 2}</b>? (2 decimal places)`; q.qk = `<b>대안 ${ask === 'c1' ? 1 : 2}</b>의 종합 점수는? (소수 둘째 자리까지)`; q.x += `<br>정답 <b>${f(r2(ans))}</b>`;
    return num(q, r2(ans), 0.011);
  } },
  { u: 'L09', p: 107, s: '무게중심법', f() {
    const D = [1, 2, 3, 4].map(i => ({ n: 'D' + i, x: ri(1, 9), y: ri(1, 9), q: ri(1, 9) * 100 })), w = both(), axis = pick(['x', 'y']);
    const ans = w ? sum(D.map(d => d[axis] * d.q)) / sum(D.map(d => d.q)) : sum(D.map(d => d[axis])) / 4;
    const q = { q: w ? `Non-identical quantities are shipped to each destination. Find the <b>${axis}</b> coordinate of the center of gravity. (2 decimal places)` : `Identical quantities are shipped to every destination. Find the <b>${axis}</b> coordinate of the center of gravity. (2 decimal places)`, qk: w ? `각 목적지로 보내는 주간 수량이 다르다. 무게중심의 <b>${axis} 좌표</b>는? (소수 둘째 자리까지)` : `모든 목적지에 같은 양을 보낸다. 무게중심의 <b>${axis} 좌표</b>는? (소수 둘째 자리까지)`,
      tbl: { h: w ? ['Destination', 'x', 'y', 'Weekly quantity'] : ['Destination', 'x', 'y'], r: D.map(d => w ? [d.n, d.x, d.y, d.q] : [d.n, d.x, d.y]) },
      x: w ? `${axis}̄ = Σ${axis}ᵢQᵢ ÷ ΣQᵢ = (${D.map(d => `${d[axis]}×${d.q}`).join(' + ')}) ÷ ${sum(D.map(d => d.q))} = <b>${f(r2(ans))}</b>` : `${axis}̄ = Σ${axis}ᵢ ÷ n = (${D.map(d => d[axis]).join(' + ')}) ÷ 4 = <b>${f(r2(ans))}</b>` };
    const alt = w ? sum(D.map(d => d[axis])) / 4 : sum(D.map(d => d[axis] * d.q)) / sum(D.map(d => d.q));
    return both() ? num(q, r2(ans), 0.011) : mc(q, ans, [w ? alt : alt, sum(D.map(d => d[axis === 'x' ? 'y' : 'x'])) / 4, ans + 0.5], x => f(r2(x)));
  } },
  { u: 'L09', p: 115, s: 'P-메디안 (P = 2)', f() {
    const N = ['A', 'B', 'C', 'D'], h = N.map(() => ri(3, 20)), d = [[0]];
    const M = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) M[i][j] = M[j][i] = ri(5, 35);
    for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) M[i][j] = Math.min(M[i][j], M[i][k] + M[k][j]);
    const pairs = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { let c = 0; for (let k = 0; k < 4; k++) c += h[k] * Math.min(M[k][i], M[k][j]); pairs.push({ p: N[i] + ', ' + N[j], c }); }
    const best = pairs.reduce((a, b) => (b.c < a.c ? b : a));
    const ask = both();
    const q = { q: ask ? 'P = 2 facilities are opened. Which pair minimizes the total demand-weighted distance?' : 'P = 2 facilities are opened. What is the optimal objective value (minimum total demand-weighted distance)?', qk: ask ? 'P = 2개의 시설을 열 때, 수요 가중 거리의 총합이 최소가 되는 시설 쌍은?' : 'P = 2개의 시설을 열 때 최적 목적함수 값(수요 가중 거리의 최솟값)은?',
      tbl: { h: ['Node', 'Demand h', 'to A', 'to B', 'to C', 'to D'], r: N.map((n, i) => [n, h[i], ...M[i]]) },
      x: `각 고객은 열린 두 시설 중 가까운 곳으로 배정: Σ hᵢ·min(dᵢⱼ)<br>${pairs.map(p => `{${p.p}} → ${p.c}`).join(' · ')}<br>정답 <b>{${best.p}} = ${best.c}</b>` };
    if (ask) { const ties = pairs.filter(p => p.c === best.c).length; if (ties > 1) return GEN.find(g => g.s === 'P-메디안 (P = 2)').f();
      q.t = 'mc'; const others = shuffle(pairs.filter(p => p !== best)).slice(0, 3); const o = shuffle([best, ...others]); q.o = o.map(p => '{' + p.p + '}'); q.a = o.indexOf(best); return q; }
    return num(q, best.c, 0.5);
  } },
  // ---------------- L10 ----------------
  { u: 'L10', p: 128, s: '총괄생산계획 비용 (평준화 계획)', f() {
    let F; do { F = Array.from({ length: 6 }, () => ri(2, 5) * 100); } while (sum(F) % 6 !== 0);
    const out = sum(F) / 6, rc = pick([2, 3]), ic = 1, bc = pick([4, 5]);
    let cum = 0, beg = 0; const rows = [], inv = [], bl = [];
    F.forEach((fc, i) => { cum += out - fc; const end = Math.max(cum, 0), b = Math.max(-cum, 0), avg = (beg + end) / 2; rows.push([i + 1, fc, out, out - fc, beg, end, avg, b]); inv.push(avg); bl.push(b); beg = end; });
    const IC = sum(inv) * ic, BC = sum(bl) * bc, RC = out * 6 * rc, TC = IC + BC + RC, ask = pick(['tc', 'ic', 'bc']);
    const ans = { tc: TC, ic: IC, bc: BC }[ask], nm = { tc: '총비용', ic: '재고 비용 합계', bc: '백로그 비용 합계' }[ask];
    return num({ q: `Output is held at ${out} units per period with regular time (no overtime or subcontracting; zero inventory on hand at the start). Regular time $${rc}/unit · inventory $${ic}/unit per period on average inventory · back orders $${bc}/unit per period. What is the <b>${({ tc: 'total cost', ic: 'total inventory cost', bc: 'total backlog cost' })[ask]}</b> over the six periods?`, qk: `정규 시간으로 매 기간 ${out}개씩 일정하게 생산한다(초과근무·하도급 없음, 기초 재고 0). 정규 시간 $${rc}/개, 재고 $${ic}/개·기간(평균 재고 기준), 백로그 $${bc}/개·기간일 때 6개 기간의 <b>${nm}</b>은?`,
      tbl: { h: ['Period', '1', '2', '3', '4', '5', '6'], r: [['Forecast', ...F], ['Regular time', ...F.map(() => out)]] },
      x: `<div class="scroll"><table class="mini"><tr><th>기간</th><th>산출−예측</th><th>기초</th><th>기말</th><th>평균</th><th>백로그</th></tr>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td>${r[6]}</td><td>${r[7]}</td></tr>`).join('')}</table></div>정규 비용 = ${out * 6} × $${rc} = $${f(RC)}, 재고 비용 = ${sum(inv)} × $${ic} = $${f(IC)}, 백로그 비용 = ${sum(bl)} × $${bc} = $${f(BC)}<br>정답 <b>${nm} = $${f(ans)}</b>` }, ans, 0.5, '$');
  } },
  { u: 'L10', p: 142, s: '기준생산일정(MPS)과 ATP', f() {
    const beg = ri(40, 70), L = pick([60, 70, 80]), Fc = [...Array(4).fill(ri(25, 35)), ...Array(4).fill(ri(35, 45))];
    const Or = [ri(28, 40), ri(15, 25), ri(8, 15), ri(2, 8), ri(0, 4), 0, 0, 0];
    const poh = [], mps = []; let prev = beg;
    for (let t = 0; t < 8; t++) { const req = Math.max(Fc[t], Or[t]); let m = 0; if (prev - req < 0) m = L; const p = prev + m - req; poh.push(p); mps.push(m); prev = p; }
    const mw = mps.map((m, i) => (m ? i : -1)).filter(i => i >= 0);
    const nextM = i => { const n = mw.find(j => j > i); return n === undefined ? 8 : n; };
    const atp1 = beg + mps[0] - sum(Or.slice(0, nextM(0)));
    const ask = pick(['poh', 'atp1', 'atpk']);
    const tbl = { h: ['Week', ...[1, 2, 3, 4, 5, 6, 7, 8]], r: [['Forecast', ...Fc], ['Customer orders (committed)', ...Or]] };
    const base = `예상 보유량 = 직전 재고 + MPS − max(예측, 주문), 0 아래로 내려가면 ${L}개 로트를 생산<br>예상 보유: ${poh.join(', ')}<br>MPS: ${mps.map(m => m || '−').join(', ')}<br>`;
    if (ask === 'poh') { const k = ri(3, 8); return num({ q: `Beginning inventory ${beg}. Production is scheduled whenever projected on hand would fall below zero, in lots of <b>${L}</b>. What is the projected on-hand inventory in <b>week ${k}</b>?`, qk: `기초 재고 ${beg}, 예상 보유량이 음수가 될 때마다 <b>${L}개</b> 로트로 생산한다. <b>${k}주차</b>의 예상 보유 재고는?`, tbl, x: base + `정답 <b>${k}주차 = ${poh[k - 1]}</b>` }, poh[k - 1], 0.5); }
    if (ask === 'atp1') return num({ q: `Beginning inventory ${beg}. Production is scheduled whenever projected on hand would fall below zero, in lots of <b>${L}</b>. What is the <b>ATP in week 1</b>?`, qk: `기초 재고 ${beg}, 예상 보유량이 음수가 될 때마다 <b>${L}개</b> 로트로 생산한다. <b>1주차의 ATP</b>는?`, tbl, x: base + `ATP(1) = 기초 재고 + MPS(1) − (다음 MPS 전까지의 주문) = ${beg} + ${mps[0]} − (${Or.slice(0, nextM(0)).join(' + ')}) = <b>${atp1}</b>` }, atp1, 0.5);
    if (!mw.length) return this.f();
    const j = pick(mw), atp = mps[j] - sum(Or.slice(j, nextM(j)));
    return num({ q: `Beginning inventory ${beg}. Production is scheduled whenever projected on hand would fall below zero, in lots of <b>${L}</b>. What is the <b>ATP in week ${j + 1}</b> (a week with an MPS)?`, qk: `기초 재고 ${beg}, 예상 보유량이 음수가 될 때마다 <b>${L}개</b> 로트로 생산한다. MPS가 계획된 <b>${j + 1}주차의 ATP</b>는?`, tbl, x: base + `ATP = MPS − (다음 MPS 전까지의 주문), 누적하지 않는다: ${mps[j]} − (${Or.slice(j, nextM(j)).join(' + ') || 0}) = <b>${atp}</b>` }, atp, 0.5);
  } },
  ];
  G.GEN = GEN;
})(typeof window !== 'undefined' ? window : globalThis);
