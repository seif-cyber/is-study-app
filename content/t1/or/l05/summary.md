## ⚡ ملخص OR: Lecture 5 — Simplex (2): Minimization & Special Cases

- **Min ← Max مكافئ:** نفس قواعد Simplex · تغيير شكل الهدف **مابيغيرش الـ feasible region** · Min Z = Max(−Z).
- **Ex1:** Min Z = 32 − 4x₁ − 3x₂ (x₁ ≤ 5، x₂ ≤ 4، 2x₁ + x₂ ≤ 8) ← Max **W = 4x₁ + 3x₂** ← Z = 32 − W.
  - Iter 1: x₁ دخل (−4)، ratios 5 و 4 ← s₃ خرج (pivot 2) ← W = 16.
  - Iter 2: x₂ دخل (−1)، ratios 4 و 8 ← s₂ خرج (pivot 1).
  - **x₁ = 2، x₂ = 4، W = 20، Z = 12**.
- **Ex2:** Min Z = 50 − 6x₁ − 4x₂ (2x₁ + x₂ ≤ 12، x₁ + 2x₂ ≤ 12، x₂ ≤ 5) ← Max W = 6x₁ + 4x₂ ← s₁ خرج (W = 36) ← s₂ خرج ← **x₁ = 4، x₂ = 4، W = 40، Z = 10**.
- **Multiple optimum:** final tableau optimal و **non-basic بـ 0 في الـ Z-row** ← ركن تاني بنفس Z.
- **Unbounded:** entering موجود بس **كل عموده ≤ 0** ← مفيش ratio ← مفيش leaving.
- **Infeasible:** artificial variables (≥ أو =) · **Phase I خلصت بـ W > 0** (a₁ = 2) ← القيود متعارضة.
- **Degeneracy:** basic variable = **0** (RHS = 0) · ratio = 0 أو تعادل · ممكن Z مايتحسنش · **مش** infeasible ولا unbounded.
- **Redundancy:** القيد بيتحول لـ **صف أصفار (0 = 0)** · بتخص القيد مش الهدف.
- **ماتحفظش الأسامي بس:** اربط كل حالة باللي بيفشل في الـ tableau.
