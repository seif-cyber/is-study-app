# مقدمة في بحوث العمليات — Introduction to Operations Research

> [!NOTE]
> أول محاضرة (Lecture 01، د. آية عادل). هنعرف يعني إيه **Operations Research (OR)**، ليه بنحتاجه، أنواع الـ **models** (Deterministic و Stochastic)، يعني إيه **feasible** و **optimal solution**، وخطوات حل المشكلة واتخاذ القرار لحد ما نبني **mathematical model**.

---

## 1. نظرة على المادة (ISM 312)

المادة بتعلّمك المفاهيم والأساليب الأساسية في بحوث العمليات، وإزاي تطبّقها على مشاكل حقيقية فيها **موارد محدودة (limited resources)** و**بدائل بتتنافس (competing alternatives)** و**هدف عايزين نحسّنه (optimization objective)**.

**المواضيع الأساسية:**
- مقدمة OR و Mathematical Modeling
- Linear Programming و Model Formulation
- Graphical Solution
- Simplex Method
- Big-M و Two-Phase Methods
- Duality و Dual Simplex
- Sensitivity Analysis
- Transportation و Assignment Problems
- Integer Programming (Cutting Plane و Branch and Bound)
- Dynamic Programming

**توزيع الدرجات:**

| Assessment | Weight |
|---|---|
| Attendance | 5% |
| Assignments | 5% |
| Lab Work | 10% |
| Midterm Exam | 20% |
| Final Practical | 20% |
| Final Written Exam | 40% |

---

## 2. يعني إيه Operations Research؟

- **OR** هو أسلوب **منهجي وتحليلي (systematic and analytical)** لاتخاذ القرار وحل المشاكل.
- فرع من **الرياضيات التطبيقية (applied mathematics)** بيستخدم أساليب وإحصاء عشان يوصل لـ **optimal solutions** لمشاكل معقدة.
- بيهتم إنه يلاقي:
  - **Maximum** لحاجة زي: profit، sales، output، efficiency.
  - **Minimum** لحاجة زي: loss، risk، cost، time.

### الاسم نفسه فيه فكرتين

| **Operations** | **Research** |
|---|---|
| الأنشطة والعمليات اللي بتحصل جوه منظمة أو نظام | دراسة الأنشطة دي بشكل منهجي بأساليب علمية وتحليلية |

> [!IMPORTANT]
> **Operations Research = بحث منهجي في العمليات عشان نحسّن القرارات** (systematic research into operations in order to improve decisions).

### التعريف الكامل
OR هو **منهج علمي لاتخاذ القرار** بيستخدم **mathematical models** و**quantitative analysis** و**computational techniques** عشان يدرس المشاكل المعقدة ويحدد حلول فعّالة أو optimal.

**ببساطة:** OR بيساعدنا نقرر **نعمل إيه** لما يكون قدامنا **بدائل كتير** و**موارد محدودة**.

الكلمات المفتاحية في الرسمة: **Decision Making ← Modeling ← Analysis ← Optimization**.

---

## 3. ليه محتاجين OR؟

عدد البدائل الممكنة ممكن يبقى **كبير جدًا**، فمحتاجين طريقة منهجية نحلل بيها البدائل ونختار القرار المناسب.

أمثلة على أسئلة OR بيجاوب عليها:
- ننتج **أنهي منتجات**؟ و**كمية قد إيه**؟
- العربية تمشي في **أنهي طريق (route)**؟
- نعمل **جدول الموظفين (scheduling)** إزاي؟
- إزاي **نقلل التكلفة**؟ وإزاي **نزوّد الربح**؟

---

## 4. أنواع نماذج OR (OR Models)

### أ) Deterministic Models — كل المعلومات معروفة وثابتة، **مفيش uncertainty**

| Model | بيستخدم في إيه |
|---|---|
| **Linear Programming** | أحسن حل لما العلاقات كلها **خطية (linear)** |
| **Integer Programming** | لما المتغيرات لازم تكون **أعداد صحيحة (whole numbers)** |
| **Network Optimization** | أحسن **path** أو **route** أو **flow** في شبكة |
| **Nonlinear Programming** | لما فيه علاقات **غير خطية** |
| **Inventory Models** | نطلب **قد إيه وإمتى** لما الطلب **معروف** |

### ب) Stochastic Models — فيه معلومات **مش مؤكدة** وبتتوصف بـ **احتمالات (probabilities)**

| Model | بيستخدم في إيه |
|---|---|
| **Markov Models** | النظام بيتنقل من **state** لـ state تانية مع الوقت إزاي |
| **Queuing Models** | تحليل **طوابير الانتظار (waiting lines)** وأنظمة الخدمة |
| **Decision Analysis** | قرارات نتيجتها **بتعتمد على تصرفات ناس تانية** |
| **Stochastic Inventory Models** | قرارات المخزون لما **الطلب أو التوريد مش مؤكد** |
| **Simulation** | **بيقلّد** نظام حقيقي عشان ندرس سلوكه في مواقف مختلفة |

> [!TIP]
> فرّق بسرعة: **Inventory Models** (الطلب معروف) ← **Deterministic**. **Stochastic Inventory** (الطلب مش مؤكد) ← **Stochastic**.

---

## 5. تاريخ OR

- مفيش تاريخ واضح لميلاد OR، بس المتفق عليه إنه **بدأ في إنجلترا خلال الحرب العالمية التانية**.
- الـ OR الحديث بدأ في **Bawdsey Research Station** في بريطانيا سنة **1937** عشان يحلل ويحسّن شغل **نظام الرادار للإنذار المبكر (Early Warning Radar System)**.

---

## 6. Feasible vs Optimal Solution

| **Feasible Solution** | **Optimal Solution** |
|---|---|
| حل **بيحقق كل القيود (constraints)** | حل **feasible** ودالة الهدف عنده بتوصل **لأكبر (أو أصغر) قيمة**: أكتر ربح أو أقل تكلفة |

> [!IMPORTANT]
> **"Every optimal solution must be feasible, but not every feasible solution is optimal."**
> كل حل optimal لازم يكون feasible، بس مش كل حل feasible يبقى optimal.

---

## 7. خطوات حل المشكلة واتخاذ القرار

1. **Identify and define the problem** — حدد المشكلة وعرّفها.
2. **Determine the set of alternative solutions** — حدد البدائل.
3. **Determine the criteria** for evaluating the alternatives — حدد معايير التقييم.
4. **Evaluate the alternatives** — قيّم البدائل.
5. **Choose an alternative** — اختار بديل.
6. **Implement the chosen alternative** — نفّذه.
7. **Evaluate the results** — قيّم النتائج.

> أول 5 خطوات هي **Decision Making** (اتخاذ القرار)، والسبعة كلهم مع بعض **Problem Solving**.

---

## 8. Quantitative Approach

OR بيستخدم **معلومات كمية (quantitative)** كل ما ينفع: Cost، Profit، Time، Capacity، Distance، Demand، Resources، Probability.

بدل ما نقول: "المنتج A **غالبًا** مربح أكتر"، نكتب الربح كمعادلة:

```
Profit = 40x₁ + 30x₂
```

وكده نقدر نحلل القرار **رياضيًا**.

**إمتى نستخدم الـ Quantitative Approach؟** لما المشكلة:
- **Complex** — معقدة.
- **Very important** — مهمة جدًا.
- **New** — جديدة.
- **Repetitive** — بتتكرر.

---

## 9. Problem Solving Process (دورة حل المشكلة)

```
Situation + Data
   ↓ Formulate the Problem
Problem Statement
   ↓ Construct a Model
Model
   ↓ Find a Solution (Tools)
Solution
   ↓ Test the Model and the Solution
   ↓ Establish a Procedure
   ↓ Implement the Solution
```

### Problem Formulation — صياغة المشكلة
- **Define variables** — عرّف المتغيرات.
- **Define constraints** — عرّف القيود.
- **Data requirements** — البيانات المطلوبة.
- **Describe system** — وصف النظام.
- **Define boundaries** — حدود النظام.
- **State assumptions** — الافتراضات.
- **Select performance measures** — مقاييس الأداء.

### Constructing a Model — بناء النموذج
- المشكلة لازم **تتترجم من كلام وصفي (verbal, qualitative)** لـ **شروط منطقية وكمية (logical, quantitative)**.
- **Logical model**: مجموعة **قواعد (rules)**، غالبًا بتتحط في **برنامج كمبيوتر**.
- **Mathematical model**: مجموعة **علاقات دالية (functional relationships)** بتحدد الأفعال المسموحة وبتقيّمها.

---

## 10. Model Development — أنواع النماذج

النماذج هي **تمثيل (representations)** لأشياء أو مواقف حقيقية، وليها 3 أشكال:

| النوع | المعنى | مثال |
|---|---|---|
| **Iconic** | **نسخة طبق الأصل مصغّرة/مكبّرة (scalar replica)** من الحاجة الحقيقية | ماكيت عربية أو مبنى |
| **Analog** | شكلها **فيزيائي بس مش شبه** الحاجة الحقيقية؛ **بتتصرف زيها** أو بتمثل خاصية مهمة فيها | ترمومتر (عمود زئبق بيمثل الحرارة)، عدّاد السرعة |
| **Mathematical** | بتمثل المشكلة بـ **معادلات وتعبيرات رياضية** مبنية على افتراضات وتقديرات وتحليل إحصائي | `Profit = 40x₁ + 30x₂` |

---

## 11. تحويل المدخلات لمخرجات

```
          Uncontrollable Inputs
         (Environmental Factors)
                   ↓
Controllable  →  Mathematical  →  Output
  Inputs            Model        (Projected
(Decision                         Results)
 Variables)
```

| العنصر | المعنى |
|---|---|
| **Controllable inputs** | الـ **decision variables**: حاجات **إحنا بنقررها** (زي كمية الإنتاج) |
| **Uncontrollable inputs** | **عوامل البيئة**: حاجات **مش في إيدنا** (زي الأسعار، الطلب، تكلفة الخامات) |
| **Output** | **النتائج المتوقعة (projected results)** زي الربح أو التكلفة |

> [!TIP]
> سؤال امتحان متكرر: **"الـ decision variables هي controllable ولا uncontrollable inputs؟"** ← **Controllable**.
