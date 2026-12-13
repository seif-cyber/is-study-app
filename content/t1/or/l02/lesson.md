# البرمجة الخطية وصياغة النموذج — Linear Programming & Model Formulation

> [!NOTE]
> Lecture 02 (د. آية عادل). هنفهم يعني إيه **Linear Programming (LP)**، ومكونات النموذج العام (**decision variables** و **constraints** و **objective function**)، والمصطلحات (**feasible region** و **optimal solution**)، وبعدين نتدرب على **صياغة (formulation)** 5 مسائل حقيقية خطوة بخطوة.

**Learning outcomes:**
1. نفهم مفهوم وأهمية الـ **LP**.
2. نحدد الـ **decision variables**.
3. نكتب **objective function** ونعرف هل هي **Max** ولا **Min**.
4. نصيغ الـ **constraints** من الموارد والمتطلبات.
5. نحوّل مشكلة حقيقية لـ **LP model**.
6. نعرف **الافتراضات الأساسية** للـ LP.

---

## 1. مقدمة عن Linear Programming

- بدأت في **أواخر الثلاثينات والأربعينات** كرد على تحديات التخطيط **العسكري والاقتصادي** المعقدة.
- **أشهر** وأكتر أسلوب مستخدم في **management science**.
- **طريقة رياضية لتوزيع الموارد النادرة (allocating scarce resources)** عشان نحقق هدف.
- بتوصف موقف قرار حقيقي كـ **mathematical model** مكوّن من:
  1. **Decision Variables** — متغيرات القرار
  2. **Linear Resource Constraints** — قيود خطية على الموارد
  3. **Linear Objective Function** — دالة هدف خطية
- ليها تطبيقات كتير جدًا في **البيزنس**.

---

## 2. النموذج العام (The Generalized LP Model)

### أ) Decision Variables — متغيرات القرار
- بتمثل **مستوى نشاط** أو **كمية بننتجها**.
- ممكن تكون: money، labor، materials، capacity، time، space، technology.
- بنرمز لها: **x₁, x₂, x₃, …, xₙ**

### ب) System Constraints — قيود النظام
- بتعبّر عن **الكمية المحدودة من الموارد** في المسألة.
- بتستخدم **≥ أو ≤ أو =**.
- شكلها العام:

```
aᵢ₁x₁ + aᵢ₂x₂ + aᵢ₃x₃ + … + aᵢₙxₙ  (≥, ≤, =)  bᵢ
```

### ج) Objective Function — دالة الهدف
- **مجموع مساهمة كل متغير** في النموذج.
- **Maximization** (profit، effectiveness) أو **Minimization** (cost، time).

```
Max z = c₁x₁ + c₂x₂ + … + cₙxₙ = Σ cᵢxᵢ
Min z = c₁x₁ + c₂x₂ + … + cₙxₙ = Σ cᵢxᵢ
```

> [!TIP]
> **cᵢ** = مساهمة الوحدة الواحدة في الهدف (ربح أو تكلفة للوحدة) · **aᵢⱼ** = استهلاك الوحدة من المورد · **bᵢ** = المتاح من المورد (RHS).

---

## 3. مصطلحات LP (Terminology)

| المصطلح | المعنى |
|---|---|
| **Optimization problem** | مسألة بتعظّم أو بتقلل **دالة خطية** بشرط مجموعة **متباينات خطية** |
| **Feasible region** | المنطقة **المشتركة بين كل القيود** بما فيها **non-negativity** |
| **Infeasible region** | أي منطقة **غير** الـ feasible region |
| **Feasible solutions** | النقط **جوه وعلى حدود** الـ feasible region |
| **Infeasible solutions** | أي نقطة **برّه** الـ feasible region |
| **Optimal solution** | أي نقطة في الـ feasible region بتدّي **أكبر أو أصغر قيمة** لدالة الهدف |

---

## 4. خطوات الصياغة (Answer Steps)

> [!IMPORTANT]
> في أي مسألة "**Formulate this problem using LP**":
> 1. **Identify the decision variables** — عرّف كل متغير بالكلام (x₁ = عدد …).
> 2. **Identify the constraints** — كل جملة فيها "at most / no more than / at least / exactly" = قيد، وماتنساش **xᵢ ≥ 0**.
> 3. **Write the optimization function** — Max للربح، Min للتكلفة.

| الكلمة في المسألة | القيد |
|---|---|
| at most · no more than · لا يزيد عن · capacity · budget | **≤** |
| at least · minimum requirement · contract calling for at least | **≥** |
| exactly · all available must be shipped · demand must be met exactly | **=** |

---

## 5. Example 1 — تليفزيونات أبيض وأسود وألوان (Max)

**المسألة:** شركة بتنتج نوعين تليفزيون. أقصى إنتاج **200 جهاز/أسبوع**. تكلفة الأبيض والأسود **2700** والملون **3600**، والميزانية الأسبوعية **لا تزيد عن 648000**. الربح **525** للأبيض والأسود و **675** للملون. ننتج كام من كل نوع عشان أكبر ربح؟

1. **Variables:** x₁ = عدد التليفزيونات الأبيض والأسود · x₂ = عدد الملونة.
2. **Constraints:** طاقة الإنتاج + الميزانية.
3. **Objective:** Max الربح.

```
Max z = 525x₁ + 675x₂
Subject to:
  x₁ + x₂ ≤ 200            (طاقة الإنتاج)
  2700x₁ + 3600x₂ ≤ 648000  (الميزانية)
  x₁, x₂ ≥ 0
```

---

## 6. Example 2 — الدايت في المستشفى (Min)

**المسألة:** أخصائية تغذية عايزة فطار يحقق **الحد الأدنى** من فيتامين A و B بأقل تكلفة.

| Vitamin | Egg | Bacon | Cereal cup | Min requirement |
|---|---|---|---|---|
| A | 2 | 4 | 1 | 16 |
| B | 3 | 2 | 1 | 12 |

التكلفة: egg = **4** cent · bacon = **3** cent · cereal = **2** cent.

1. **Variables:** x₁ = عدد البيض · x₂ = كمية البيكون · x₃ = عدد أكواب السيريال.

```
Min z = 4x₁ + 3x₂ + 2x₃
Subject to:
  2x₁ + 4x₂ + x₃ ≥ 16   (Vitamin A)
  3x₁ + 2x₂ + x₃ ≥ 12   (Vitamin B)
  x₁, x₂, x₃ ≥ 0
```

> [!TIP]
> **Minimum requirement ← ≥**. مسائل الدايت (diet problems) دايمًا **Min** تكلفة مع قيود **≥**.

---

## 7. Example 3 — مصنع الحديد

**المسألة:** **2000 رطل** حديد متاح. المنتج 1 بياخد **2 رطل** والمنتج 2 بياخد **3 رطل**. الربح **100** و **200**. فيه عقد على **الأقل 60 وحدة** من المنتج 1، والمصنع يقدر ينتج **بالأكثر 720** من المنتج 2.

```
Max z = 100x₁ + 200x₂
Subject to:
  2x₁ + 3x₂ ≤ 2000   (الحديد)
  x₁ ≥ 60            (العقد: at least)
  x₂ ≤ 720           (الطاقة: at most)
  x₁, x₂ ≥ 0
```

---

## 8. Example 4 — شحن تلاجات (Transportation, Min)

**المسألة:** 3 مخازن بتشحن لـ 3 محلات. عايزين نلبّي الطلب بأقل تكلفة شحن.

| Warehouse | Capacity |
|---|---|
| 1. St. Louis | 200 |
| 2. Philadelphia | 150 |
| 3. Atlanta | 300 |
| **Total** | **650** |

| Store | Demand |
|---|---|
| A. New York | 100 |
| B. Chicago | 300 |
| C. Houston | 250 |
| **Total** | **650** |

**تكلفة الشحن للتلاجة:**

| From \ To | A | B | C |
|---|---|---|---|
| 1 | 10 | 5 | 12 |
| 2 | 4 | 9 | 15 |
| 3 | 15 | 8 | 6 |

1. **Variables:** عندنا **9 توليفات** ← 9 متغيرات: **xᵢⱼ** = عدد التلاجات من المخزن i للمحل j (x₁A, x₁B, x₁C, x₂A, …, x₃C).

```
Min z = 10x₁A + 4x₂A + 15x₃A + 5x₁B + 9x₂B + 8x₃B + 12x₁C + 15x₂C + 6x₃C
Subject to:
  x₁A + x₁B + x₁C = 200   (supply مخزن 1)
  x₂A + x₂B + x₂C = 150   (supply مخزن 2)
  x₃A + x₃B + x₃C = 300   (supply مخزن 3)
  x₁A + x₂A + x₃A = 100   (demand محل A)
  x₁B + x₂B + x₃B = 300   (demand محل B)
  x₁C + x₂C + x₃C = 250   (demand محل C)
  xᵢⱼ ≥ 0
```

> [!IMPORTANT]
> القيود هنا **=** لأن مجموع العرض (650) = مجموع الطلب (650)، فكل مخزن هيشحن كل اللي عنده وكل محل هياخد طلبه بالظبط. عدد المتغيرات = **عدد المصادر × عدد الوجهات** = 3 × 3 = 9، وعدد القيود = 3 + 3 = 6. (هنحل النوع ده بطريقة مخصوصة في محاضرة **Transportation**.)

---

## 9. Example 5 — منتجين في مصنعين (Max)

**المسألة:** منتجين A و B في مصنعين 1 و 2. مصنع 1 يقدر ينتج **500 وحدة/يوم** (من أي منتج أو خليط)، ومصنع 2 **800**.

| Product \ Plant | 1 | 2 |
|---|---|---|
| A | 50 | 60 |
| B | 45 | 30 |

ميزانية مصنع 1 = **20000** ومصنع 2 = **30000**. المبيعات **ماتزيدش** عن **600** من A و **800** من B. الربح: A = **80** و B = **70**.

1. **Variables (4):** x₁A = منتج A من مصنع 1 · x₁B = منتج B من مصنع 1 · x₂A = منتج A من مصنع 2 · x₂B = منتج B من مصنع 2.

```
Max z = 80(x₁A + x₂A) + 70(x₁B + x₂B)
      = 80x₁A + 80x₂A + 70x₁B + 70x₂B
Subject to:
  x₁A + x₁B ≤ 500            (طاقة مصنع 1)
  x₂A + x₂B ≤ 800            (طاقة مصنع 2)
  50x₁A + 45x₁B ≤ 20000      (ميزانية مصنع 1)
  60x₂A + 30x₂B ≤ 30000      (ميزانية مصنع 2)
  x₁A + x₂A ≤ 600            (مبيعات A)
  x₁B + x₂B ≤ 800            (مبيعات B)
  x₁A, x₁B, x₂A, x₂B ≥ 0
```

> [!TIP]
> لاحظ إن الربح بيتحسب على **المنتج** (A أو B) مهما كان المصنع، أما **التكلفة والطاقة** فبتتحسب **لكل مصنع لوحده**.

---

## 10. الافتراضات الأساسية للـ LP (من الكتاب)

> الـ outcomes بتقول "Understand the basic assumptions of LP". السلايدات ماشرحتهاش بالتفصيل، فدي الافتراضات المعروفة في أي كتاب OR:

| Assumption | المعنى |
|---|---|
| **Proportionality** | مساهمة كل متغير في الهدف والقيود **متناسبة** مع قيمته (ربح 2 وحدة = ضعف ربح وحدة) |
| **Additivity** | الهدف والقيود = **مجموع** مساهمات المتغيرات (مفيش تفاعل بينهم) |
| **Divisibility** | المتغيرات ممكن تاخد **قيم كسرية** (لو لازم أعداد صحيحة ← Integer Programming) |
| **Certainty** | كل المعاملات (cᵢ و aᵢⱼ و bᵢ) **معروفة وثابتة** (deterministic) |
| **Non-negativity** | **xᵢ ≥ 0** |
