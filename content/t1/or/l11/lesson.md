# البرمجة الديناميكية — Dynamic Programming

> [!NOTE]
> Lecture 11 (د. آية عادل). **Dynamic Programming (DP)** = طريقة لحل القرارات المعقدة بإننا **نكسرها لمسائل فرعية مترابطة (linked subproblems)** ونستخدم **قيمها المثلى** عشان نبني **سياسة مثلى كلية (optimal overall policy)**. هنفهم **مكونات نموذج DP**، الفرق بين **الـ model والـ computation**، **Backward vs Forward**، **Memoization vs Tabulation**، ونحل **أقصر مسار (Shortest Path)** بالاتجاهين، ونشوف يعني إيه **"LP by DP"**.

**Learning outcomes:**
1. نحدد **مكونات** نموذج DP كامل.
2. نفرّق بين **صياغة النموذج (formulation)** و **خوارزمية الحل الحسابية**.
3. نصيغ مسألة **resource-allocation LP** كـ DP.
4. نبني **جداول قيم مرحلة بمرحلة** ونستخرج **السياسة المثلى**.
5. نشرح امتى جدول DP المنفصل يبقى **دقيق (exact)** وامتى الـ discretization يبقى **تقريبي (approximate)**.

---

## 1. يعني إيه Dynamic Programming؟

**Definition:** الـ DP بيحل القرارات المعقدة المناسبة بإنه **يكسرها لـ subproblems مترابطة** ويستخدم **قيمها المثلى** عشان يبني **optimal overall policy**.

```
                 ┌─ Subproblem 1 ─┐
Complex Problem ─┼─ Subproblem 2 ─┼─→ Optimal Overall Solution
                 └─ Subproblem k ─┘
```

**مثال — Fibonacci:** F(n) = F(n − 1) + F(n − 2)

| n | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| F(n) | 0 | 1 | 1 | 2 | 3 |

### بيشتغل إزاي؟ (3 خطوات)
1. **Decompose** — مثّل مسألة القرار بـ **stages و states**.
2. **Recur** — وصّف أحسن اختيار بـ **Bellman recurrence**.
3. **Reuse** — خزّن واستخدم تاني القيم المثلى اللي اتحسبت (**memoization / tabulation**).

---

## 2. DP Model vs DP Computation

| **DP Model (Problem formulation)** | **DP Computation (Solution evaluation)** |
|---|---|
| بيعرّف **stages, states, decisions, transitions, objective** | بيستخدم **Bellman recursion** عشان يقيّم النموذج |
| بيحدد المعلومات اللي بتتحفظ في كل **state** | بيحسب الـ **value functions** بـ **backward أو forward recursion** |
| بيوصف الـ actions الممكنة والـ cost/reward الفوري | بيطبّق **tabulation أو memoization** لتخزين النتايج |
| بيجاوب: **"إحنا بنحل أنهي مسألة؟"** | بيجاوب: **"نحسب السياسة المثلى إزاي؟"** |
| مثال (Shortest Path): State = العقدة الحالية · Decision = العقدة الجاية | Recurrence: **V(i) = minⱼ {cᵢⱼ + V(j)}** · Output: المسار الأمثل والتكلفة الكلية |

> [!IMPORTANT]
> **Model first ← Computation next.** **Model = نعرّف المسألة** · **Computation = نحل المسألة**.

---

## 3. امتى الـ DP يبقى مناسب؟

| الخاصية | المعنى |
|---|---|
| **1. Sequential stages / subproblems** | المسألة تتنظم في **مراحل متتالية** أو subproblems أصغر (Stage 1 ← Stage 2 ← Stage 3) |
| **2. Well-defined state** | الـ **state** فيها معلومات كفاية تحدد القرارات الممكنة في المستقبل ونتايجها |
| **3. Optimal substructure** | الاستكمال الأمثل يتكتب باستخدام **subproblems أصغر مثلى**: Fᵢ(s) = maxₓ { rᵢ(x) + Fᵢ₋₁(s − x) } |
| **4. Overlapping subproblems** | نفس الـ states بتتكرر كذا مرة، فالنتايج **بتتخزن وتتستخدم تاني** (مثلًا F(2) بتتحسب مرة واحدة) |

> في Fᵢ(s) = maxₓ { rᵢ(x) + Fᵢ₋₁(s − x) }: **rᵢ(x)** = قيمة القرار الحالي · **Fᵢ₋₁(s − x)** = أحسن قيمة لمسألة فرعية أصغر.

---

## 4. المكونات الستة لنموذج DP

كل نموذج DP لازم يحدد بوضوح **إيه اللي بنقرره، إيه اللي بنفتكره، والنظام بيتطور إزاي**.

| # | المكوّن | المعنى | مثال |
|---|---|---|---|
| 1 | **Stage** | الخطوة/الفترة/العنصر اللي بناخد عنده القرار · **إمتى بناخد القرار؟** | الشهر t، العنصر i، طبقة المسار |
| 2 | **State** | المعلومات اللي لازم نعرفها دلوقتي عشان نقرر صح في المستقبل · **إيه المهم من الماضي؟** | السعة المتبقية، العقدة الحالية، مستوى المخزون |
| 3 | **Decision** | الـ action اللي بنختاره في الـ state الحالية · **نقدر نختار إيه؟** | take/skip، كمية الطلب، العقدة الجاية |
| 4 | **Transition** | قاعدة **تغيّر الـ state** بعد القرار · **لو اخترنا ده، الـ state الجاية إيه؟** | next stock = current stock + order − demand |
| 5 | **Immediate reward / cost** | المكسب أو التكلفة من القرار الحالي · **هنكسب/ندفع كام في المرحلة دي؟** | ربح، تكلفة سفر، holding cost |
| 6 | **Boundary (terminal) condition** | القيمة المعروفة في **آخر مرحلة** · **بنحط قيمة إيه في الآخر؟** | V(final state) = 0 |

### Mini Example — 0-1 Knapsack
| Stage | State | Decision | Transition | Reward | Boundary |
|---|---|---|---|---|---|
| رقم العنصر | السعة المتبقية | take أو leave | تحديث السعة | قيمة العنصر | القيمة = 0 لما مايفضلش عناصر |

---

## 5. اختيارات النمذجة الشائعة

| الاختيار | النوع الأول | النوع التاني |
|---|---|---|
| **Deterministic vs Stochastic** (الـ state الجاية أكيدة؟) | **Deterministic:** الـ state الجاية معروفة بالتأكيد · مصنع عارف إن الطلب الشهر الجاي 100 وحدة بالظبط | **Stochastic:** الـ state الجاية غير مؤكدة (احتمالات) · الطلب 80 أو 100 أو 120 باحتمالات 0.3، 0.5، 0.2 |
| **Discrete vs Continuous** (القيم معدودة؟) | **Discrete:** قيم معدودة/صحيحة (0, 1, 2, …) · توزيع 5 كمبيوترات متطابقة على أقسام | **Continuous:** أي قيمة حقيقية في مدى (0 ≤ x ≤ 100) · توزيع 100 لتر وقود (x₁ + x₂ = 100) |
| **Finite vs Infinite horizon** (فيه نهاية معروفة؟) | **Finite:** مرحلة نهائية معروفة · خطة إنتاج 6 شهور (stages 1…6) | **Infinite:** عملية مستمرة من غير نهاية ثابتة · سياسة مخزون طويلة المدى بتكرر نفس القرار |
| **Single vs Multiple resources** | **Single:** مورد واحد بيحدد القرارات · توزيع 1,000 جنيه على مشاريع، State: s = الميزانية المتبقية | **Multiple:** مواردين أو أكتر · ميزانية + عمال، State: s = (الميزانية المتبقية، العمال المتاحين) |

> [!TIP]
> **امتى الجدول المنفصل exact؟** لما الـ states والقرارات **معدودة فعلًا** (discrete). لو المتغيرات **continuous** وقسمناها لخطوات (discretization)، الجدول بيبقى **تقريبي**.

---

## 6. خطوات الـ DP العامة

| # | الخطوة | إيه اللي بيحصل |
|---|---|---|
| 1 | **Divide** | حدد الـ **stages** (فترات، مهام، طبقات شبكة…) |
| 2 | **Define state** | حدد المعلومات الكافية اللي بتتنقل للمراحل الجاية |
| 3 | **List actions** | وصّف القرارات الممكنة لكل state |
| 4 | **Build transition** | اكتب تغيرات الـ state وتكاليف/مكاسب المرحلة |
| 5 | **Write recursion** | عرّف **Bellman equation** والـ **terminal/boundary condition** |
| 6 | **Compute + recover** | احسب الـ value functions؛ وتتبّع الـ actions المثلى |

---

## 7. طرق حساب حلول الـ DP

| **Backward Recursion** | **Forward Recursion** | **Memoization / Tabulation** |
|---|---|---|
| ابدأ من **الشروط النهائية** وقيّم المراحل الأقدم باستخدام قيم المستقبل | انشر أحسن القيم الجزئية المعروفة من **مرحلة ابتدائية** | **Memoization (Top-down):** احسب الـ subproblems عند الطلب وخزّنها · **Tabulation (Bottom-up):** املأ جدول مرتب |
| **Direction: End → Start** | **Direction: Start → End** | دول بيوصفوا **استراتيجية التخزين/الحساب** |
| شائع في **finite-horizon DP** | بيبني الحل **تدريجيًا** | |

> [!IMPORTANT]
> **Backward/Forward** بيوصفوا **اتجاه التقييم**؛ **Memoization/Tabulation** بيوصفوا **استراتيجية التخزين**.

### Backward Recursion vs Forward Computation

| **Backward Recursion** | **Forward Computation** |
|---|---|
| ابدأ بقيم **المرحلة الأخيرة** واحسب **cost-to-go** للمراحل الأقدم | ابدأ بـ **الـ state الابتدائية** وحدّث أحسن قيمة ممكنة في المراحل اللي بعدها |
| مفيد لما **القيمة النهائية معروفة** والانتقالات واضحة | مفيد لما تسلسل الـ states **بيكبر طبيعيًا من البداية** |
| **Last → First:** F₁ ← F₂ ← F₃ ← **F₄** (start: known value) | **First → Last:** **F₁** → F₂ → F₃ → F₄ (start: base value) |

### Tabulation vs Memoization

| | **Tabulation (Bottom-up)** | **Memoization (Top-down)** |
|---|---|---|
| البداية | **أصغر subproblems** | **المسألة الرئيسية** |
| الطريقة | املأ الجدول خطوة بخطوة، كل state مرة واحدة **بترتيب ثابت** | recursion يزور الـ subproblems المطلوبة بس، وخزّن كل إجابة (**cache**) عشان ماتتحلش تاني |
| Order | **Fixed order** | **On demand** |
| Main idea | **Fill a table** | **Save recursive calls** |
| كويس لما | **ترتيب الـ states معروف** | **بعض الـ states بس مطلوبة** |

---

## 8. Example 1 — Shortest Path

**المسألة:** نلاقي **أقل تكلفة مسار** من العقدة **A** للعقدة **F**.

**الشبكة (Directed):**

| Arc | A→B | A→C | B→D | B→E | C→D | C→E | D→F | E→F |
|---|---|---|---|---|---|---|---|---|
| Cost | 2 | 6 | 4 | 7 | 1 | 6 | 3 | 2 |

### Forward DP — G(i) = أحسن تكلفة للوصول لـ i

| Node | الحساب | G |
|---|---|---|
| G(A) | Source | **0** |
| G(B) | G(A) + 2 | **2** |
| G(C) | G(A) + 6 | **6** |
| G(D) | min(G(B) + 4, G(C) + 1) = min(6, 7) | **6** |
| G(E) | min(G(B) + 7, G(C) + 6) = min(9, 12) | **9** |
| G(F) | min(G(D) + 3, G(E) + 2) = min(9, 11) | **9** (Destination) |

### Backward DP — V(i) = أقل تكلفة من i للنهاية

| Node | الحساب | V |
|---|---|---|
| V(F) | Destination | **0** |
| V(D) | 3 + V(F) | **3** |
| V(E) | 2 + V(F) | **2** |
| V(B) | min(4 + V(D), 7 + V(E)) = min(7, 9) | **7** |
| V(C) | min(1 + V(D), 6 + V(E)) = min(4, 8) | **4** |
| V(A) | min(2 + V(B), 6 + V(C)) = min(9, 10) | **9** |

> [!IMPORTANT]
> **Optimal path: A → B → D → F · Minimum cost = 9** (نفس النتيجة بالاتجاهين).
> **Take-away:** Stage = طبقة الشبكة · State = العقدة الحالية · Decision = العقدة الجاية.

**Recover the policy:** في الـ backward بنمشي من A ونختار في كل عقدة الفرع اللي حقق الـ min: A → B (9 = 2 + 7) ← B → D (7 = 4 + 3) ← D → F.

---

## 9. نقاط القوة والتحديات

| **Strengths** | **Challenges** |
|---|---|
| بيستغل **البنية متعددة المراحل** (S₀ → S₁ → … → S_T) | **State-space explosion** (انفجار عدد الحالات) |
| **بيعيد استخدام** قيم الـ subproblems | **تصميم الـ state صعب** |
| بيتعامل مع **عدم التأكد المتتابع (sequential uncertainty)** | **حسابات أو ذاكرة عالية** |
| يقدر **يستخرج سياسات مثلى** | ممكن يحتاج **تقريبات (approximations)** |

---

## 10. يعني إيه "LP by DP"؟

استخدام الـ DP **كطريقة لحل** بعض مسائل الـ LP.

| Aspect | **Linear Programming (LP)** | **Dynamic Programming (DP)** |
|---|---|---|
| What it is | **نموذج رياضي** للـ optimization | **طريقة حل** (algorithmic approach) |
| Main components | Objective، constraints، decision variables | **Stages، states، decisions، Bellman recurrence** |
| Common solution | **Simplex / Interior-Point** | **DP table** (recursion + optimal subproblems) |
| Role | بيعرّف المسألة (**what to solve**) | بيدّي طريقة لحلها (**how to solve**) |

- **LP:** دالة هدف خطية + قيود خطية + (عادةً) متغيرات continuous. مثال: **Max Z = 5x₁ + 3x₂** s.t. **x₁ + x₂ ≤ 10**، x₁, x₂ ≥ 0.
- **DP:** Stage (activity) ← State (المورد المتبقي) ← Decision (الكمية اللي نوزّعها).
- **مثال Resource allocation:** نوزّع **10 ساعات** بين نشاطين بعوائد **5** و **3** للساعة ← بالـ DP: **x₁ = 10، x₂ = 0، Z = 50**.

> **Bounded resource-allocation كـ DP:** Stage i = النشاط i · State s = الساعات المتبقية · Decision x = ساعات النشاط i · Recursion: **Fᵢ(s) = max₀≤ₓ≤ₛ { rᵢ(x) + Fᵢ₋₁(s − x) }** · Boundary: F₀(s) = 0.
> هنا F₁(s) = 3s (النشاط 2 لوحده)، و F₂(10) = maxₓ {5x + 3(10 − x)} = max {30 + 2x} ← أكبر قيمة عند **x = 10** ← **50**.

**Key insight:**
- ✅ الـ DP **يقدر يحل بعض مسائل الـ LP** — خصوصًا اللي تتقسم لمراحل (زي resource allocation).
- ❌ الـ DP **مش بديل عام** للـ Simplex أو interior-point.

> **In short:** الـ **LP بيعرّف** مسألة الـ optimization، والـ **DP طريقة ممكنة** لحلها لما يكون ليها بنية مناسبة.
