/* 2026 기말 범위 수정 반영 (모든 문항·해설 파일 다음에 읽힌다).
   - 6.4 Complex Numbers 전체 제외
   - 6.5 중 Rayleigh Quotient Iteration 제외
   - 6.3 Application 3 (미분방정식·탱크 혼합) 제외
   - 9장은 9.5 그래디언트만: 9.1–9.4 벡터함수(곡률·호길이 포함) 제외, 9.5 안의 등위곡면 접평면(곡면) 제외
   문항 데이터는 지우지 않고 여기서 빼므로, 범위가 다시 바뀌면 아래 목록만 고치면 된다. */
(function () {
  const OUT_CH = new Set(["6.4", "9.1-4"]);
  const OUT_ID = new Set([
    // 6.3 Application 3 (미분방정식)
    "c62-08", "p62-03",
    // 6.5 Rayleigh quotient iteration
    "c65-04", "p65-01",
    // 9.5 등위곡면의 접평면 (곡면)
    "c95-03", "p95-04", "p95-05", "f21-09", "f22-20", "f23-09", "f24-10", "f24-20", "v-tangent"
  ]);
  const before = window.BANK.length;
  window.BANK = window.BANK.filter((q) => !OUT_CH.has(q.ch) && !OUT_ID.has(q.id));
  window.SCOPE_REMOVED = before - window.BANK.length;

  /* 2021 기말 3번: 원래 정답이 RQI 보기라서, RQI 보기 두 개를 범위 안의 반복법 보기로 바꾼다. */
  const q = window.BANK.find((x) => x.id === "f21-03");
  if (q) {
    q.src = "2021 기말 3번 (RQI 보기 제외 변형)";
    q.o = [
      R`Power method는 절댓값이 가장 큰 고유값과 두 번째로 큰 고유값의 절댓값이 같아도 항상 수렴한다.`,
      R`특성다항식의 해를 구하는 방법은 $n$이 커질수록 해를 구하기 힘들어진다.`,
      R`Inverse power method는 절댓값이 가장 작은 고유값을 구하는 알고리즘이다.`,
      R`Shifted inverse power method는 추정값 $\alpha$에 가장 가까운 고유값을 구할 수 있다.`
    ];
    q.a = 0;
    q.h = R`power method가 수렴하려면 $\lambda_1$이 어떤 조건을 만족해야 했는지 떠올려 보자.`;
    q.e = R`[무엇을 묻나]
고유값을 수치적으로 구하는 방법들에 대한 설명 중 틀린 것. (원래 2021 기말 3번은 RQI 보기가 정답이었는데, RQI가 범위에서 빠져서 그 보기를 범위 안 내용으로 바꿨다.)
[쓰는 개념]
6.5 노트 p.1: 거듭제곱법(power method)은 $|\lambda_1|>|\lambda_2|\ge\cdots$ 처럼 절댓값이 가장 큰 고유값이 **엄격히 지배적**(strictly dominant)일 때 수렴한다.
[보기별 판단]
· 특성다항식 풀기: 차수가 $n$이라 $n$이 크면 어렵다 → 맞는 설명 (6.5를 배우는 이유)
· inverse power method: $A^{-1}$의 가장 큰 고유값 $1/\lambda_n$ → $A$의 절댓값이 가장 작은 고유값 → 맞는 설명 (p.6)
· shifted inverse power: $(A-\alpha I)^{-1}$ → $\alpha$에 가장 가까운 고유값 → 맞는 설명 (p.6–7)
· "절댓값이 같아도 항상 수렴" → **틀림**. $|\lambda_1|=|\lambda_2|$이면 수렴이 보장되지 않는다 (p.5 단점, 예: 고유값 $1,-1$이면 방향이 번갈아 바뀐다)
[헷갈리기 쉬운 점]
세 방법의 짝: power ↔ 가장 큰 $|\lambda|$, inverse power ↔ 가장 작은 $|\lambda|$, shifted inverse power ↔ 추정값 $\alpha$에 가장 가까운 $\lambda$.`;
    q.r = "6.5 노트 p.1 The Power Method, p.5, p.6 The Inverse Power Method";
  }
})();
