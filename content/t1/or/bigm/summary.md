## ⚡ ملخص OR: Big-M & Two-Phase Methods

- **المشكلة:** قيود **≥** أو **=** مابتدّيش initial feasible basis بالـ slack ← نحتاج **artificial variables**.
- **الإضافات:** ≤ ← **+s** · ≥ ← **−u + a** · = ← **+a**.
- **Surplus (u):** الزيادة فوق الحد الأدنى · **Artificial (a):** مؤقت ولازم **= 0** في الحل الـ feasible.
- **Big-M:** Max Z = original **− MΣa** · Min Z = original **+ MΣa** · M = **ثابت رمزي كبير**.
- **Canonical Z-row:** صفر تحت كل basic ← Rz ← Rz − M·R (للـ max).
- **Two-Phase:** Phase I = **Max P = −Σa** (أو **Min W = Σa**) لحد **P\* = 0** ← Phase II: نرجّع الهدف الأصلي، نعمله canonical، ونشيل أعمدة الـ artificial.
- **المثال:** Max Z = 3x₁ + 2x₂ · x₁ + x₂ ≥ 4 · x₁ + 2x₂ ≤ 8 · x₁ ≤ 5 ← الخطوات: x₁ دخل/a₁ خرج (Z = 12) ← u₁ دخل/s₃ خرج (15) ← x₂ دخل/s₂ خرج ← **x₁ = 5، x₂ = 1.5، Z = 18** (u₁ = 2.5).
- **Infeasible:** Big-M ← artificial basic **RHS > 0** · Two-Phase ← **Phase I optimum > 0** (A\* > 0).
- **artificial basic = 0** ← feasible degenerate (مش infeasible).
- **Big-M** = setup واحد · **Two-Phase** = مفيش M رقمية.
- **Max:** ادخل بالأسلب، وقّف لما الكل ≥ 0 · **Min:** ادخل بالأكبر موجب، وقّف لما الكل ≤ 0.
- **Ratio test:** RHS ÷ العنصر **الموجب** بس في عمود الـ pivot.
- **Practice:** Min Z = 2x₁ + 5x₂ · x₁ + 2x₂ ≥ 6 · 2x₁ + x₂ = 8 ← 2 artificials · Phase I: Min A = a₁ + a₂ · الحل: x₁ = 10/3، x₂ = 4/3، Z = 40/3.
