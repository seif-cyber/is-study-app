## ⚡ ملخص OR: Lecture 10 — Integer Programming

- **ILP:** هدف خطي + قيود خطية + **بعض/كل المتغيرات integer** · integrality = كميات مابتتقسمش أو قرارات yes/no.
- **امتى؟** Indivisible units (عمال، مكن، عربيات) · Yes/No decisions (نفتح مصنع؟) · Logical restrictions (If-Then، Either-Or، Mutually exclusive).
- **الأنواع:** **Pure** (كلها integer) · **Mixed / MILP** (بعضها integer وبعضها continuous) · **Binary 0-1** · Binary حالة خاصة من Pure.
- **بناء النموذج:** variables ← objective ← constraints ← domain (ℤ أو {0,1}) ← interpretation.
- **Binary patterns:** اختيار xⱼ = 1 · at most one Σ ≤ 1 · exactly one Σ = 1 · **B only if A: x_B ≤ x_A** · no more than K: Σ ≤ K.
- **LP Relaxation:** نشيل شروط الـ integer ونسيب الباقي · أسهل · بتدّي bound · **Max: upper (Z_LP ≥ Z_IP)** · **Min: lower (Z_LP ≤ Z_IP)**.
- **التقريب مش حل:** ممكن يكسر القيود، ومفيش ضمان optimality.
- **Branch and Bound:** Branch (x ≤ 2 / x ≥ 3) ← Bound (LP لكل عقدة) ← Prune · **Incumbent** = أحسن حل صحيح لحد دلوقتي.
- **Prune لـ 3 أسباب:** Infeasibility · Integrality · Bound dominance.
- **Cutting Planes:** نضيف **valid inequality** تشيل النقطة الكسرية **من غير ما تشيل أي حل صحيح** ← re-optimize ← كرر.
- **B&B:** شجرة، تقسيم · **Cuts:** سلسلة LPs أضيق · **Branch-and-Cut** = الاتنين مع بعض.
- **تطبيقات:** facility location، production planning، workforce scheduling، network design، project selection · **صعوبات:** search space ضخم، relaxation ضعيفة، scaling، صياغة صعبة.
