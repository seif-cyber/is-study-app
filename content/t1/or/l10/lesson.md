# البرمجة الصحيحة — Integer Programming

> [!NOTE]
> Lecture 10 (د. آية عادل). ساعات القرار مايبقاش ينفع يكون **كسر**: مش هتشتري 2.6 عربية ولا تفتح نص مصنع. هنا بييجي **Integer Programming (IP)**: أنواعه (**Pure / Mixed / Binary**)، إزاي نبني النموذج، **LP Relaxation**، وليه **التقريب (rounding) مش حل**، وأهم الخوارزميات: **Branch and Bound** و **Cutting Planes** (و **Branch-and-Cut** اللي بيجمعهم).

**بنهاية المحاضرة:**
1. نعرّف الـ IP ونعرف **امتى القرارات المنفصلة (discrete) ضرورية**.
2. نفرّق بين **pure integer** و **mixed-integer** و **binary**.
3. نشرح **LP Relaxation** و **Branch and Bound** و **Cutting Planes** و **Branch-and-Cut**.

---

## 1. يعني إيه Integer Programming؟

**Integer Linear Programming (ILP)** بيحسّن **دالة هدف خطية** تحت **قيود خطية**، مع شرط إن **بعض أو كل** متغيرات القرار تاخد **قيم صحيحة (integers)**.

```
min / max  cᵀx
subject to  Ax ≤ b ,  x ≥ 0 ,  selected xⱼ ∈ ℤ
```

> [!IMPORTANT]
> **Key idea:** الـ **integrality** بتمثل **كميات مابتتقسمش** أو **قرارات منطقية yes/no**.

---

## 2. امتى نستخدم IP؟

| الحالة | المعنى | أمثلة |
|---|---|---|
| **Indivisible units** | حاجات **مابتتقسمش لكسور** ولازم تتمثل بأرقام صحيحة | عمال، مكن، عربيات، مشاريع |
| **Yes / No decisions** | اختيار بين بديلين: **Yes (1)** أو **No (0)** | نفتح مصنع جديد ولا لأ؟ نختار مشروع ولا لأ؟ نعيّن موظف ولا لأ؟ |
| **Logical restrictions** | قيود بتمثل **علاقات منطقية** بين القرارات | **If-Then:** لو اخترنا A لازم نختار B · **Either-Or:** واحد على الأقل من اتنين · **Mutually exclusive:** مايتختاروش مع بعض |

---

## 3. أنواع الـ Integer Programming

| Type | قيود المتغيرات | تفسير نموذجي |
|---|---|---|
| **Pure Integer (ILP)** | **كل** المتغيرات integer | عدد العربيات، المكن، العمال |
| **Mixed-Integer (MILP)** | **بعضها** integer والباقي **continuous** | فتح مصنع (integer) + كمية شحن (continuous) |
| **Binary / 0-1 IP** | كل القرارات المحددة **0 أو 1** | نختار / نرفض مشروع أو طريق |

> [!TIP]
> **Binary IP حالة خاصة من Pure IP**، و **MILP ممكن يحتوي binary variables**.

---

## 4. بناء نموذج IP — 5 خطوات

1. **Decision variables** — عرّف xⱼ بيمثل إيه (أعداد، اختيارات، تخصيصات).
2. **Objective function** — تكلفة خطية نقللها أو منفعة نعظّمها.
3. **Constraints** — السعة المحدودة، الميزانية، الطلب، أو المنطق.
4. **Domain restrictions** — نشترط **xⱼ ∈ ℤ** أو **xⱼ ∈ {0, 1}** لما يكون ضروري.
5. **Interpretation** — نتأكد إن كل الحلول الـ feasible **منطقية في الواقع**.

---

## 5. أنماط القرارات الثنائية (Binary Patterns)

| المطلوب في البيزنس | الصياغة الثنائية |
|---|---|
| **Select an option** | xⱼ = 1 لو اتختار؛ غير كده xⱼ = 0 |
| **Choose at most one** | Σ xⱼ ≤ 1 (مثلًا x_A + x_B ≤ 1) |
| **Choose exactly one** | Σ xⱼ = 1 (مثلًا x_A + x_B = 1) |
| **Select B only if A is selected** | **x_B ≤ x_A** |
| **Allow no more than K selections** | Σ xⱼ ≤ K |

> **ليه x_B ≤ x_A؟** لو x_A = 0 ← x_B لازم = 0. لو x_A = 1 ← x_B يقدر يبقى 0 أو 1. وده بالظبط "B بس لو A".
> **"واحد على الأقل" (either-or):** x_A + x_B ≥ 1. *(تكملة منطقية للجدول)*

---

## 6. LP Relaxation

- **Definition:** نشيل **شروط الـ integer** من مسألة الـ IP، ونسيب دالة الهدف وكل القيود التانية **زي ما هي**.
- **ليه بنستخدمها؟**
  - **أسهل في الحل** من الـ IP الأصلية.
  - بتدّي **حد (bound)** للحل الصحيح الأمثل.
  - بتتستخدم في **Branch and Bound** و **Cutting Planes**.

| Problem type | LP Relaxation بتدّي |
|---|---|
| **Maximization** | **Upper bound:** Z_LP ≥ Z_IP |
| **Minimization** | **Lower bound:** Z_LP ≤ Z_IP |

> [!TIP]
> **ليه؟** الـ LP relaxation منطقتها **أوسع** (فيها كل النقط الصحيحة + الكسور)، فأحسن قيمة فيها **مستحيل تكون أوحش** من أحسن قيمة صحيحة.

### ليه مانقربش حل الـ LP وخلاص؟
1. **Constraint violation:** تقريب الكسور ممكن **يكسر القيود**.
2. **No optimality guarantee:** حتى لو الحل المقرّب feasible، **ممكن مايكونش optimal**.
3. **Exact methods:** عشان كده بنستخدم **Branch and Bound** و **Cutting Planes** عشان نلاقي ونثبت الحل الصحيح الأمثل.

> [!WARNING]
> **Key takeaway:** التقريب **مابيضمنش** حل feasible ولا optimal.

---

## 7. الخوارزميات الأساسية

| **Branch and Bound** | **Cutting Planes** |
|---|---|
| **Search + Bounds** | **Valid inequalities** |
| بنقسم النموذج لـ **subproblems** أصغر | بنضيف قيود **بتشيل حلول الـ LP الكسرية** |
| بنستبعد فروع باستخدام الـ **feasibility** و **objective bounds** | **من غير ما نستبعد أي حل صحيح feasible** |

---

## 8. Branch and Bound (B&B)

**Definition:** طريقة **بحث شجري دقيقة (exact tree-search)** بتستكشف subproblems وبتستخدم **bounds** عشان تتجنب الحصر غير الضروري.

**How it works:**
1. **Branch** — قسّم المسألة لـ subproblems بديلة (مثلًا **x ≤ 2** و **x ≥ 3**).
2. **Bound** — حل الـ LP relaxation لكل subproblem عشان تاخد **حد (upper أو lower bound)**.
3. **Prune** — استبعد العُقد اللي **مستحيل توصل لحل أحسن** (infeasible أو bound أوحش).

### مثال توضيحي
```
                LP (root): x = 2.5 , Z = 100
               /                         \
        x ≤ 2 : Z = 90               x ≥ 3 : Z = 80
        ✅ Keep (promising)           ❌ Prune (not better)
```

### المصطلحات (Key Terms)

| المصطلح | المعنى |
|---|---|
| **Node** | subproblem بيتعمل بعد إضافة قيود الـ branching |
| **LP Bound** | حد الهدف اللي بناخده من حل الـ LP relaxation عند العقدة |
| **Incumbent** | **أحسن حل صحيح feasible** لقيناه لحد دلوقتي |
| **Branching** | تقسيم حل كسري لحالات منفصلة، مثل x ≤ 2 و x ≥ 3 |
| **Pruning / Fathoming** | وقف استكشاف عقدة وكل اللي تحتها لما تكون infeasible أو integral أو مش واعدة |

**Mini example (Max):**
- **Node 0 (root):** LP relaxation: x = 2.6، Z = 40 ← x كسري ← نعمل branching على x.
- **Node 1:** نضيف **x ≤ 2** ← LP bound Z = 36 ← نوصل لـ **incumbent** (أحسن حل صحيح لحد دلوقتي، مثلًا x = 2, Z = 35).
- **Node 2:** نضيف **x ≥ 3** ← LP bound **Z = 34** ← **Prune** لأن 34 < 35 (مش هتحسّن الـ incumbent).

> **Key idea:** الـ branching بيعمل subproblems، الـ LP bounds بتقيّمها، الـ incumbent بيتابع أحسن حل صحيح، والـ pruning بيشيل العقد اللي مالهاش أمل.

### Step-by-Step

| # | الخطوة | إيه اللي بيحصل |
|---|---|---|
| 1 | **Relax** | حل الـ LP relaxation للعقدة الحالية |
| 2 | **Test** | لو **infeasible** ← prune |
| 3 | **Check integrality** | لو الحل **صحيح** ← حدّث الـ incumbent و prune |
| 4 | **Compare bounds** | لو العقدة **مش هتغلب الـ incumbent** ← prune |
| 5 | **Branch** | اختار متغير لازم يبقى صحيح وقيمته كسرية واعمل child nodes |
| 6 | **Repeat** | كمّل على العقد النشطة لحد ما تخلص أو نوصل لـ gap target |

### 3 أسباب لـ Prune عقدة
1. **Infeasibility** — الـ LP relaxation للعقدة **مالهاش حل feasible**.
2. **Integrality** — حل الـ relaxation **بيحقق كل شروط الـ integer** (خلاص لقينا حل صحيح هنا).
3. **Bound dominance** — حتى **أحسن bound** للعقدة **مش هيحسّن** الـ incumbent.

---

## 9. Cutting Planes

**Core idea:** الـ **cutting plane** = **قيد صالح (valid inequality)** بنضيفه للنموذج عشان **يستبعد حل LP كسري حالي**، مع **الحفاظ على كل حل صحيح feasible**.

```
1. Current LP relaxation   →   2. Add a valid cut         →   3. Tighter relaxation
   (فيها حلول كسرية)            (يشيل النقطة الكسرية مثلًا       (نفس الحلول الصحيحة
                                  x₁ = 1.6 , x₂ = 1.2)            بس منطقة أضيق)
```

> [!IMPORTANT]
> **Key rule:** الـ cut الصالح **مستحيل يشيل حل صحيح feasible**.

### Step-by-Step

| # | الخطوة | إيه اللي بيحصل |
|---|---|---|
| 1 | **Solve relaxation** | حل الـ LP relaxation الحالية |
| 2 | **Check solution** | لو بتحقق الـ integrality ← **وقف: IP optimum** |
| 3 | **Find valid cut** | ولّد قيد **منتهك** من الحل الحالي و**صالح لكل النقط الصحيحة** |
| 4 | **Add inequality** | ضيف الـ cut للنموذج |
| 5 | **Re-optimize** | حل الـ LP الأقوى |
| 6 | **Continue** | كرر؛ ولو الـ cuts وقفت تتحسن، ممكن نحتاج **branching** عمليًا |

---

## 10. Branch and Bound vs Cutting Planes

| Criterion | **Branch and Bound** | **Cutting Planes** |
|---|---|---|
| Main operation | **تقسيم** مناطق البحث | **إضافة** valid inequalities |
| Typical structure | **شجرة** subproblems | **سلسلة** LPs أضيق |
| Uses LP relaxation | أيوه، **لحساب الـ bounds** | أيوه، **لتحديد النقط الكسرية** |
| Proof approach | prune/exhaust للعقد النشطة | cuts + شروط توقف |
| Modern use | مدموج مع الـ cuts | مدموج مع الـ branching |

> **Branch-and-Cut** = الدمج الحديث: **Branch and Bound + Cutting Planes** مع بعض، وده اللي بتستخدمه الـ solvers الحديثة.

---

## 11. التطبيقات والحدود العملية

| **Where it is used** | **Why it can be hard** |
|---|---|
| Facility location | **فضاءات بحث combinatorial ضخمة جدًا** |
| Production planning | **LP relaxations ضعيفة** |
| Workforce scheduling | **مشاكل numerical scaling** |
| Network design | **صياغة النموذج صعبة** |
| Project selection | |
