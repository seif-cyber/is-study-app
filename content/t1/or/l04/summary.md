## ⚡ ملخص OR: Lecture 4 — Simplex Method

- **Big idea:** حسّن ركن واحد في المرة · Simplex = فكرة الـ corner points **جبريًا** ولأي عدد متغيرات.
- **الفكرة:** feasible corner ← ركن مجاور أحسن ← وقّف لما مفيش تحسين · **iterative** لأننا بنكرر الـ pivot لحد الـ optimality.
- **Standard form:** كل قيد ≤ بياخد **slack** خاص بيه: 3x₁ + 2x₂ + s₁ = 18 · **s = المورد غير المستخدم** · s = 0 ← المورد مستخدم بالكامل.
- **Basic** = جوه الـ basis، قيمته من RHS · **Non-basic = 0** · basic = 0 ← degenerate · البداية: الـ slacks هم الـ basis.
- **BFS** = basic solution وكل القيم ≥ 0 = **corner point**.
- **Tableau:** Basic column · RHS (القيم الحالية) · **Z-row** (Z − c₁x₁ − c₂x₂ = 0).
- **Entering:** أكتر coefficient **سالب** في الـ Z-row (Max).
- **Leaving:** **أصغر ratio** RHS ÷ معامل **موجب** (تجاهل الأصفار والسالب).
- **Pivot element** = تقاطع العمود والصف.
- **Row ops:** اقسم **الصف كله** على الـ pivot ← صفّر باقي العمود ← **حدّث الـ Z-row**.
- **Optimal:** مفيش coefficient سالب في الـ Z-row.
- **Ex1:** Max 3x₁ + 5x₂ ← x₂ دخل/s₂ خرج (pivot 2) ← x₁ دخل/s₃ خرج (pivot 3) ← **x₁ = 2، x₂ = 6، Z = 36، s₁ = 2**.
- **Ex2:** Max 80x₁ + 50x₂ ← x₁ دخل/s₂ خرج (pivot 2، Z = 2000) ← x₂ دخل/s₁ خرج ← **x₁ = 15، x₂ = 20، Z = 2200**.
- **Exit ticket:** Z-row (−4, −6)، صفوف (2 1 | 8) و (1 3 | 9) ← x₂ دخل، s₂ خرج، pivot = 3.
