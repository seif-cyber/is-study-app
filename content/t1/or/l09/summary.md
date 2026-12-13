## ⚡ ملخص OR: Lecture 9 — Assignment Problem

- **Assignment:** حالة خاصة من LP (ومن النقل) · توزيع **one-to-one**: كل عامل وظيفة واحدة وكل وظيفة عامل واحد.
- الهدف: Min cost/time أو Max profit/effectiveness · **cᵢⱼ** = تكلفة/وقت العامل i في الوظيفة j · الجدول **بدائل** مش تخصيصات.
- **vs Transportation:** xᵢⱼ ∈ {0, 1} (binary) بدل كميات ≥ 0 · supply/demand = 1 · الحل بـ **Hungarian** بدل NWC/LCM/VAM + MODI.
- **Hungarian:** Kuhn 1955، طوّرها Munkres · محتاجة **مصفوفة مربعة** ← dummy row (وظايف أكتر) أو dummy column (عمال أكتر) بتكلفة 0 (إلا لو فيه penalty).
- **الخطوات:** row reduction ← column reduction ← independent zeros ← لو n أصفار مستقلة = optimal ← غير كده غطّي الأصفار بأقل خطوط ← اطرح أصغر قيمة مش متغطية وضيفها عند التقاطعات ← كرر.
- **Independent zeros** = أصفار في صفوف وأعمدة مختلفة.
- **مثال 5×5:** row minima 24, 23, 18, 24, 28 · column minima 0, 1, 0, 0, 3 · 4 خطوط < 5 ← uncovered min = **5** ← W1-J3، W2-J2، W3-J1، W4-J4، W5-J5 ← **126 ساعة**.
- **Exam tip:** احسب الإجمالي من **المصفوفة الأصلية**.
