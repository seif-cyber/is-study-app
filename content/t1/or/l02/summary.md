## ⚡ ملخص OR: Lecture 2 — Linear Programming & Formulation

- **LP** بدأت أواخر الثلاثينات/الأربعينات (تخطيط عسكري واقتصادي) · أشهر أسلوب في management science · **توزيع موارد نادرة** لتحقيق هدف.
- **مكونات النموذج:** Decision variables (x₁…xₙ) · Linear constraints (aᵢ₁x₁ + … (≤,≥,=) bᵢ) · Linear objective (Max/Min z = Σcᵢxᵢ).
- **Feasible region** = المشترك بين كل القيود + non-negativity · **Feasible solution** = جوه أو على الحدود · **Infeasible** = برّه · **Optimal** = أحسن قيمة جوه الـ feasible region.
- **خطوات الصياغة:** variables ← constraints ← objective.
- **at most / budget / capacity ← ≤** · **at least / minimum requirement ← ≥** · **exactly ← =**.
- **Ex1 (TVs):** Max 525x₁ + 675x₂ · x₁ + x₂ ≤ 200 · 2700x₁ + 3600x₂ ≤ 648000.
- **Ex2 (Diet):** Min 4x₁ + 3x₂ + 2x₃ · 2x₁ + 4x₂ + x₃ ≥ 16 · 3x₁ + 2x₂ + x₃ ≥ 12.
- **Ex3 (Steel):** Max 100x₁ + 200x₂ · 2x₁ + 3x₂ ≤ 2000 · x₁ ≥ 60 · x₂ ≤ 720.
- **Ex4 (Refrigerators):** 9 متغيرات xᵢⱼ · 3 قيود supply + 3 قيود demand كلها **=** (العرض = الطلب = 650) · Min Σcᵢⱼxᵢⱼ.
- **Ex5 (2 plants):** 4 متغيرات · طاقة + ميزانية لكل مصنع + حد مبيعات لكل منتج · Max 80(x₁A + x₂A) + 70(x₁B + x₂B).
- **Assumptions:** Proportionality · Additivity · Divisibility · Certainty · Non-negativity.
