# طريقة السمبلكس — Simplex Method

> [!NOTE]
> Lecture 04 (د. آية عادل). **The big idea: حسّن ركن واحد في المرة (Improve one corner at a time).** هنحوّل النموذج لـ **standard form**، نفهم **basic** و **non-basic** و **BFS**، نقرا الـ **Simplex tableau**، ونطبّق الـ iteration كاملة: **entering ← ratio test ← leaving ← pivot ← row operations ← check Z-row**.

**بنهاية المحاضرة:**
1. **Prepare** — نحوّل لـ standard form ونضيف slack variables.
2. **Read** — نعرف basic/non-basic و BFS.
3. **Pivot** — نختار entering و leaving والـ pivot.
4. **Iterate** — row operations ونختبر الـ optimality.
5. **Interpret** — نقرا القرار الأمثل وقيم الـ slack.

> [!TIP]
> **Less memorization, more logic:** كل خطوة بتجاوب سؤال واحد: **"أنهي حركة بتحسّن Z من غير ما نخسر الـ feasibility؟"**

---

## 1. ليه محتاجين Simplex؟

| **Graphical Method** | **Simplex Method** |
|---|---|
| ممتاز لـ **متغيرين** | **نفس المنطق بس جبريًا** |
| بتشوف الـ feasible region والأركان بعينك | بيتنقل **منهجيًا** من ركن feasible لركن تاني وبيحسّن Z خطوة خطوة |
| طب لو عندنا x₁, x₂, …, xₙ؟ مانقدرش نرسم! | **Simplex مش فكرة جديدة**: هو فكرة الـ corner points مكتوبة كـ **algorithm** |

### الفكرة في جملة واحدة
**ابدأ من ركن feasible ← اتنقل لركن مجاور أحسن ← وقّف لما مايبقاش فيه تحسين.**

```
Feasible corner → Better corner → Better corner → Optimal corner
```

**ليه iterative؟** لأننا بنكرر نفس دورة القرار والـ pivot لحد ما شرط الـ optimality يتحقق.

---

## 2. Standard Form و Slack Variables

قبل السمبلكس، **كل قيد ≤ لازم يبقى معادلة**:

```
Before:  3x₁ + 2x₂ ≤ 18
After:   3x₁ + 2x₂ + s₁ = 18 ,   s₁ ≥ 0
```

- **s₁ = الكمية غير المستخدمة (unused amount)** من المورد 1.
- **Key rule:** كل قيد **≤** بياخد **slack variable خاص بيه**.

### Quick check: الـ slack بيقول إيه؟
```
x₁ + 2x₂ + s₁ = 10 ,  x₁ = 4 , x₂ = 2
→ 4 + 2(2) + s₁ = 10  →  s₁ = 2
```
يعني **وحدتين من المورد لسه مش مستخدمين**. ولو **s₁ = 0** يبقى المورد **مستخدم بالكامل**.

---

## 3. Basic vs Non-basic Variables

| **Basic variables** | **Non-basic variables** |
|---|---|
| **جوه الـ basis** حاليًا | **برّه الـ basis** حاليًا |
| قيمتهم بتتقري من **عمود RHS** | قيمتهم **= صفر** في الحل الحالي |
| ممكن تتغير بعد pivot | ممكن يدخلوا الـ basis بعدين |
| ممكن basic variable يساوي صفر (**degenerate solution**) | دخولهم الـ basis **بيغيّر الركن الحالي** |

> [!IMPORTANT]
> **البداية:** عند x₁ = x₂ = 0 الـ **slack variables هم الـ basic variables الأولانيين** (في قيود ≤).

### Basic Solution vs Basic Feasible Solution (BFS)

1. **Choose:** من m معادلة مستقلة، اختار **m متغير** يبقوا basic.
2. **Set zero:** خلّي **باقي المتغيرات = صفر**.
3. **Solve:** حل للـ basic variables.

| **Basic solution** | **Basic Feasible Solution (BFS)** |
|---|---|
| ناتج من basis مختارة | **Basic solution + كل القيم ≥ 0** |

> **هندسيًا: الـ BFS = corner point من الـ feasible region.**

---

## 4. تشريح الـ Simplex Tableau

مثال: `Max Z = 3x₁ + 5x₂` ← نكتب **Z − 3x₁ − 5x₂ = 0**

| Basic | x₁ | x₂ | s₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|
| s₁ | 1 | 0 | 1 | 0 | 0 | 4 |
| s₂ | 0 | 2 | 0 | 1 | 0 | 12 |
| s₃ | 3 | 2 | 0 | 0 | 1 | 18 |
| **Z** | **−3** | **−5** | 0 | 0 | 0 | 0 |

| الجزء | بيقولك إيه |
|---|---|
| **عمود Basic** | أنهي متغيرات **في الـ basis** دلوقتي |
| **RHS** | **القيم الحالية** للـ basic variables |
| **Z-row** | هل الهدف **لسه ممكن يتحسن**؟ |

**القراءة دلوقتي:** x₁ = 0، x₂ = 0، s₁ = 4، s₂ = 12، s₃ = 18، Z = 0.

---

## 5. خطوات الـ Iteration

### Step 1 — اختار الـ Entering Variable
- بالـ convention بتاعتنا (Z − c₁x₁ − c₂x₂ = 0): بص على **Z-row**.
- **Rule (Max): اختار أكتر coefficient سالب (most negative).**
- −3 و −5 ← **−5 الأسلب ← x₂ يدخل**. (منطقي: كل وحدة x₂ بتزوّد Z بـ 5 وده أكبر من 3.)

### Step 2 — اختار الـ Leaving Variable (Minimum Ratio Test)

| Basic | x₂ (pivot column) | RHS | Ratio |
|---|---|---|---|
| s₁ | 0 | 4 | **مش بنحسبه** |
| s₂ | 2 | 12 | 12/2 = **6** ✅ |
| s₃ | 2 | 18 | 18/2 = 9 |

- **Ratio = RHS ÷ معامل موجب في عمود الـ pivot.**
- **تجاهل الأصفار والقيم السالبة** في عمود الـ pivot.
- **أصغر ratio صالح = 6 ← s₂ يخرج.**

> [!TIP]
> **ليه أصغر ratio؟** عشان نحافظ على الـ **feasibility**: أصغر نسبة هي أقصى قيمة يقدر الـ entering يوصلها قبل ما أي basic variable يبقى سالب.

### Step 3 — حدد الـ Pivot
- **Pivot column** = عمود الـ entering (x₂).
- **Pivot row** = صف الـ leaving (s₂).
- **Pivot element** = التقاطع = **2**.
- بعد الـ pivot: **x₂ بيبقى basic و s₂ بيبقى non-basic**.

### Step 4 — Row Operations
- **A — Make 1:** اقسم **صف الـ pivot كله** على الـ pivot element.
- **B — Make 0s:** استخدم صف الـ pivot الجديد عشان تخلّي **كل عنصر تاني** في عمود الـ pivot = **صفر**.
- **C — Update Z:** الـ **Z-row لازم يدخل** في نفس العمليات.

> [!WARNING]
> **Don't:** ماتقسمش الـ pivot element لوحده؛ **الصف كله** بيتغير.
> **Goal:** عمود الـ entering variable يبقى **identity column** (1 في صفه وصفر في الباقي).

> **Pivoting = تغيير الـ basis مع الحفاظ على نظام معادلات مكافئ.**

### الدورة كاملة

```
1 Choose entering → 2 Ratio test → 3 Choose leaving → 4 Pivot → 5 New tableau → 6 Check Z-row
```

| Z-row | المعنى |
|---|---|
| **فيه coefficient سالب** | ممكن iteration كمان |
| **مفيش أي coefficient سالب** | **الحل الحالي optimal** ✅ |

(القاعدة دي للـ **maximization** بالـ convention المستخدم في المحاضرة.)

---

## 6. المصطلحات

| المصطلح | المعنى |
|---|---|
| **Slack variable** | المورد غير المستخدم |
| **Basic variable** | جوه الـ basis حاليًا |
| **RHS** | القيمة الحالية للـ basic variable |
| **Entering variable** | بيدخل الـ basis |
| **Leaving variable** | بيخرج من الـ basis |
| **Pivot element** | تقاطع صف الـ pivot مع عموده |

---

## 7. Example 1 — حل كامل

```
Max Z = 3x₁ + 5x₂
s.t.  x₁ ≤ 4
      2x₂ ≤ 12
      3x₁ + 2x₂ ≤ 18
      x₁, x₂ ≥ 0
```

**Step 1:** نضيف s₁ و s₂ و s₃ ونكتب **Z − 3x₁ − 5x₂ = 0**. الـ basis الأولى: s₁, s₂, s₃ (x₁ = x₂ = 0).

### Initial tableau

| Basic | x₁ | x₂ | s₁ | s₂ | s₃ | RHS | Ratio |
|---|---|---|---|---|---|---|---|
| s₁ | 1 | 0 | 1 | 0 | 0 | 4 | — |
| s₂ | 0 | **2** | 0 | 1 | 0 | 12 | **6** |
| s₃ | 3 | 2 | 0 | 0 | 1 | 18 | 9 |
| Z | −3 | **−5** | 0 | 0 | 0 | 0 | |

← **x₂ enters، s₂ leaves، pivot = 2.** (الصف الأول مش داخل في الـ ratio test لأن معامل x₂ فيه = 0.)

### بعد الـ pivot الأول
- صف x₂ الجديد = صف s₂ ÷ 2 = (0, 1, 0, ½, 0 | 6)
- s₃ الجديد = s₃ − 2 × (صف x₂) = (3, 0, 0, −1, 1 | 6)
- Z الجديد = Z + 5 × (صف x₂) = (−3, 0, 0, 5/2, 0 | 30)

| Basic | x₁ | x₂ | s₁ | s₂ | s₃ | RHS | Ratio |
|---|---|---|---|---|---|---|---|
| s₁ | 1 | 0 | 1 | 0 | 0 | 4 | 4 |
| x₂ | 0 | 1 | 0 | 1/2 | 0 | 6 | — |
| s₃ | **3** | 0 | 0 | −1 | 1 | 6 | **2** |
| Z | **−3** | 0 | 0 | 5/2 | 0 | 30 | |

**الـ BFS الحالي:** x₁ = 0، x₂ = 6، Z = 30. لسه فيه **−3 تحت x₁** ← **x₁ لازم يدخل**.
أصغر ratio صالح = 2 ← **s₃ leaves، pivot = 3**.

### بعد الـ pivot التاني (Final tableau)
- صف x₁ = s₃ ÷ 3 = (1, 0, 0, −1/3, 1/3 | 2)
- s₁ = s₁ − 1 × (صف x₁) = (0, 0, 1, 1/3, −1/3 | 2)
- Z = Z + 3 × (صف x₁) = (0, 0, 0, 3/2, 1 | 36)

| Basic | x₁ | x₂ | s₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|
| s₁ | 0 | 0 | 1 | 1/3 | −1/3 | 2 |
| x₂ | 0 | 1 | 0 | 1/2 | 0 | 6 |
| x₁ | 1 | 0 | 0 | −1/3 | 1/3 | 2 |
| Z | 0 | 0 | 0 | 3/2 | 1 | **36** |

**Optimality:** مفيش أي coefficient سالب في الـ Z-row ← ✅ **optimal**.

### التفسير (Interpret, don't just calculate)

| القيمة | المعنى |
|---|---|
| **x₁ = 2** | ننتج **2 وحدة** من النشاط 1 |
| **x₂ = 6** | ننتج **6 وحدات** من النشاط 2 |
| **Z = 36** | أكبر قيمة للهدف |
| **s₁ = 2** | **وحدتين من المورد 1 مش مستخدمين** |

**Slack interpretation:** s₁ = 2، s₂ = 0، s₃ = 0. ليه s₂ و s₃ = صفر؟ لأنهم **non-basic** ← المواردين دول **مستخدمين بالكامل (binding)**.

---

## 8. Example 2 — Challenge problem

```
Max Z = 80x₁ + 50x₂
s.t.  4x₁ + 3x₂ ≤ 120
      2x₁ + x₂ ≤ 50
      x₁, x₂ ≥ 0
```
**Z-row:** Z − 80x₁ − 50x₂ = 0.

### First pivot

| Basic | x₁ | x₂ | s₁ | s₂ | RHS | Ratio |
|---|---|---|---|---|---|---|
| s₁ | 4 | 3 | 1 | 0 | 120 | 30 |
| s₂ | **2** | 1 | 0 | 1 | 50 | **25** |
| Z | **−80** | −50 | 0 | 0 | 0 | |

- **Entering:** x₁ (−80 الأسلب).
- **Leaving:** s₂ (25 أصغر ratio صالح).
- **Pivot = 2.**

### بعد الـ pivot الأول

| Basic | x₁ | x₂ | s₁ | s₂ | RHS | Ratio |
|---|---|---|---|---|---|---|
| s₁ | 0 | **1** | 1 | −2 | 20 | **20** |
| x₁ | 1 | 1/2 | 0 | 1/2 | 25 | 50 |
| Z | 0 | **−10** | 0 | 40 | 2000 | |

لسه **−10 تحت x₂ ← x₂ يدخل**. Ratios: 20/1 = 20 و 25/(½) = 50 ← **s₁ يخرج، pivot = 1**.

### Final tableau

| Basic | x₁ | x₂ | s₁ | s₂ | RHS |
|---|---|---|---|---|---|
| x₂ | 0 | 1 | 1 | −2 | 20 |
| x₁ | 1 | 0 | −1/2 | 3/2 | 15 |
| Z | 0 | 0 | 10 | 20 | **2200** |

✅ **Optimal: x₁ = 15، x₂ = 20، Z = 2200.**

---

## 9. أخطاء شائعة وتصليحها

| ❌ الغلط | ✅ الصح |
|---|---|
| تستخدم أصفار أو قيم سالبة في الـ ratio test | استخدم **المعاملات الموجبة بس** في عمود الـ pivot |
| تختار **أكبر** ratio | اختار **أصغر** ratio صالح |
| تقسم الـ pivot element لوحده | **اقسم صف الـ pivot كله** |
| تنسى الـ Z-row | طبّق الـ row operations على **الـ Z-row كمان** |
| تقرا الـ non-basic variables من RHS | الـ **non-basic = صفر** |

---

## 10. Exit ticket

| Basic | x₁ | x₂ | s₁ | s₂ | RHS |
|---|---|---|---|---|---|
| s₁ | 2 | 1 | 1 | 0 | 8 |
| s₂ | 1 | 3 | 0 | 1 | 9 |
| Z | −4 | −6 | 0 | 0 | 0 |

- **مين يدخل؟** x₂ (−6 الأسلب).
- **مين يخرج؟** Ratios: 8/1 = 8 و 9/3 = **3** ← **s₂**.
- **الـ pivot؟** **3**.
