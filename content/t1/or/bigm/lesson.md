# طريقتا Big-M و Two-Phase — Big-M & Two-Phase Methods

> [!NOTE]
> المحاضرة دي (Lecture 06، د. آية عادل) بتجاوب على سؤال: **إزاي نبدأ السمبلكس لما القيود فيها ≥ أو =؟** هنشوف إمتى الـ Simplex العادي (بالـ slack بس) **مايقدرش يبدأ**، والفرق بين **surplus** و **artificial variables**، وبعدين نحل **نفس المسألة بطريقتين**: **Big-M** و **Two-Phase**، وإزاي نكتشف إن المسألة **infeasible**.

**Learning outcomes:**
1. نشرح **إمتى الـ Simplex العادي (slack-only) مايقدرش يبدأ**.
2. نضيف **surplus** و **artificial variables** صح.
3. نحل نفس الـ LP بـ **Big-M** و **Two-Phase**.
4. نفسّر الـ **final tableau** ونكتشف الـ **infeasibility**.

---

## 1. المشكلة: ليه السمبلكس العادي مايبدأش؟

| Ordinary Simplex | التحدي الجديد |
|---|---|
| قيود **≤** و RHS **≥ 0**: الـ **slack variables** بتعمل **initial identity basis** جاهزة | قيود **≥** أو **=**: طرح **surplus variable** **مابيدّيش** initial feasible basis تلقائيًا |

> [!IMPORTANT]
> في قيد زي `x₁ + x₂ ≥ 4`، لو كتبناه `x₁ + x₂ − u₁ = 4` وبدأنا بـ x₁ = x₂ = 0 يبقى **u₁ = −4** وده **سالب ← مش feasible**. فبنحتاج متغير **مؤقت** اسمه **artificial variable** يكوّن الـ basis.

### طريقتين لنفس المشكلة

| **Big-M method** | **Two-Phase method** |
|---|---|
| نضيف artificial variables ونديهم **عقوبة (penalty) كبيرة جدًا M** في دالة الهدف | **Phase I:** نشيل الـ artificial variables · **Phase II:** نحسّن دالة الهدف الأصلية |

---

## 2. نضيف أنهي متغير؟

| القيد (RHS ≥ 0) | بنضيف | المعنى |
|---|---|---|
| **≤** | **+ slack** | مورد مش مستخدم (unused resource) |
| **≥** | **− surplus + artificial** | نحقق **حد أدنى** على الأقل |
| **=** | **+ artificial** | متطلب **بالظبط** |

> الـ artificial variables بتتضاف **لما نحتاجها بس** عشان نكوّن **feasible initial basis**.

### ماتخلطش بين Surplus و Artificial

| **Surplus variable (u)** | **Artificial variable (a)** |
|---|---|
| `x₁ + x₂ ≥ 4` ← `x₁ + x₂ − u₁ = 4` | `x₁ + x₂ − u₁ + a₁ = 4` |
| u₁ ≥ 0 وبيقيس **الزيادة فوق 4** | a₁ ≥ 0 **مؤقت** و**لازم يساوي صفر** في أي حل feasible للمسألة الأصلية |
| **Surplus:** بيقيس **قد إيه عدّينا الحد الأدنى** المطلوب | **ملوش معنى فيزيائي**، أداة حسابية بس |

---

## 3. المثال (هنحله بالطريقتين)

```
Maximize  Z = 3x₁ + 2x₂
Subject to:
  x₁ +  x₂ ≥ 4
  x₁ + 2x₂ ≤ 8
  x₁       ≤ 5
  x₁, x₂ ≥ 0
```

**ليه الـ slack-only Simplex بيفشل؟** عشان القيد الأول **≥**.

### Standard / equation form

```
x₁ +  x₂ − u₁ + a₁ = 4
x₁ + 2x₂ + s₂      = 8
x₁ + s₃            = 5
All variables ≥ 0
```

- **Initial basis = {a₁, s₂, s₃}** · **initial RHS = (4, 8, 5)**.

---

## 4. Big-M Method

### 4.1 نعاقب الـ artificial variables

| Original objective | Big-M objective |
|---|---|
| Max Z = 3x₁ + 2x₂ | **Max Z = 3x₁ + 2x₂ − M a₁** |

- **M** = عقوبة **موجبة كبيرة بما فيه الكفاية**.

> [!WARNING]
> **M ثابت رمزي كبير (symbolic large constant)، مش decision variable.**

### 4.2 نبني صف Z الابتدائي

- `Z − 3x₁ − 2x₂ + M a₁ = 0`.
- بما إن **a₁ basic في الأول**، لازم **نشيل معامله من صف Z** (صف Z لازم يكون **canonical**: **صفر تحت أي basic variable**):
  - Rz ← Rz − M·R₁.
- **صف Z:** `(−M−3, −M−2, M, 0, 0, 0 | −4M)`.

### 4.3 Initial tableau

| Basic | x₁ | x₂ | u₁ | a₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|---|
| a₁ | **1** | 1 | −1 | 1 | 0 | 0 | 4 |
| s₂ | 1 | 2 | 0 | 0 | 1 | 0 | 8 |
| s₃ | 1 | 0 | 0 | 0 | 0 | 1 | 5 |
| **Z** | **−M−3** | −M−2 | M | 0 | 0 | 0 | −4M |

- **x₁ يدخل**: −M−3 **أسلب** من −M−2.
- **Ratios:** 4/1 = **4** · 8/1 = 8 · 5/1 = 5 ← **a₁ يخرج**، pivot = 1.

### 4.4 Iteration 1 (x₁ يدخل، a₁ يخرج)

| Basic | x₁ | x₂ | u₁ | a₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|---|
| x₁ | 1 | 1 | −1 | 1 | 0 | 0 | 4 |
| s₂ | 0 | 1 | 1 | −1 | 1 | 0 | 4 |
| s₃ | 0 | −1 | **1** | −1 | 0 | 1 | 1 |
| **Z** | 0 | 1 | **−3** | M+3 | 0 | 0 | 12 |

- الـ artificial بقى **non-basic** (a₁ = 0) ← وصلنا لـ **feasible basis**.
- **u₁ يدخل** (−3 أسلب قيمة). **Ratios:** x₁ مستبعد (−1) · s₂: 4/1 = 4 · s₃: 1/1 = **1** ← **s₃ يخرج**.

> [!NOTE]
> سلايد المحاضرة كاتب في الخطوة دي "x₂ enters; s₂ leaves" وده **غلط مطبعي**. الجدول اللي بعده بيوضح إن **u₁ هو اللي دخل** و **s₃ هو اللي خرج** (زي ما Phase II بتأكد بالظبط).

### 4.5 Iteration 2 (u₁ يدخل، s₃ يخرج)

| Basic | x₁ | x₂ | u₁ | a₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|---|
| x₁ | 1 | 0 | 0 | 0 | 0 | 1 | 5 |
| s₂ | 0 | **2** | 0 | 0 | 1 | −1 | 3 |
| u₁ | 0 | −1 | 1 | −1 | 0 | 1 | 1 |
| **Z** | 0 | **−2** | 0 | M | 0 | 3 | 15 |

- **x₂ يدخل** (−2). الـ coefficient الموجب الوحيد في عمود x₂ هو **2** في صف s₂ ← **s₂ يخرج** (3/2).

### 4.6 Final tableau

| Basic | x₁ | x₂ | u₁ | a₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|---|
| x₁ | 1 | 0 | 0 | 0 | 0 | 1 | 5 |
| x₂ | 0 | 1 | 0 | 0 | 1/2 | −1/2 | 3/2 |
| u₁ | 0 | 0 | 1 | −1 | 1/2 | 1/2 | 5/2 |
| **Z** | 0 | 0 | 0 | M | 1 | 2 | **18** |

- **مفيش معاملات سالبة في صف Z** (M > 0) ← **Optimal**: **x₁ = 5، x₂ = 1.5، Z = 18**.

### 4.7 نقرا الإجابة ونتأكد

| القرار | التحقق |
|---|---|
| x₁ = 5 | x₁ + x₂ = 6.5 ≥ 4 ✓ |
| x₂ = 3/2 = 1.5 | x₁ + 2x₂ = 8 ≤ 8 ✓ |
| a₁ = 0 | x₁ = 5 ≤ 5 ✓ |
| **Max Z = 3(5) + 2(1.5) = 18** | u₁ = 5/2 = الزيادة فوق 4 (6.5 − 4) ✓ |

### 4.8 ملخص قراءة الـ final tableau في Big-M

| الحالة | المعنى |
|---|---|
| **في معاملات سالبة في صف Z** (max) | **كمّل pivoting** لحد الـ optimality |
| **artificial basic و RHS > 0** | المسألة الأصلية **infeasible** |
| **artificial basic و RHS = 0** | الحل **feasible** (degenerate basic solution) |

> [!TIP]
> الـ artificial variable **مش لازم يخرج من الـ basis**، لكن **قيمته لازم تكون صفر** في الحل النهائي الـ feasible.

---

## 5. Two-Phase Method

| **Phase I** | **Phase II** |
|---|---|
| هدف مؤقت: **Max P = −a₁** | نرجّع **Max Z = 3x₁ + 2x₂** |
| الهدف: **P = 0** (كل الـ artificials = 0) | نبدأ من الـ **feasible basis** اللي طلعت من Phase I |
| لو **P < 0 عند الأمثل ← infeasible** | نعمل pivoting لحد ما صف Z يبقى optimal |

> نفس الـ LP ونفس الـ standard form بتاعة Big-M.

### 5.1 Phase I: initial tableau

- `Max P = −a₁` ← `P + a₁ = 0` ← **Canonicalize**: Rₚ ← Rₚ − R₁.

| Basic | x₁ | x₂ | u₁ | a₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|---|
| a₁ | **1** | 1 | −1 | 1 | 0 | 0 | 4 |
| s₂ | 1 | 2 | 0 | 0 | 1 | 0 | 8 |
| s₃ | 1 | 0 | 0 | 0 | 0 | 1 | 5 |
| **P** | −1 | −1 | 1 | 0 | 0 | 0 | −4 |

- x₁ و x₂ **متعادلين (tie) عند −1** ← نختار **x₁**. Ratios: 4 · 8 · 5 ← **a₁ يخرج** (pivot 1).

### 5.2 Phase I: pivot 1 (نشيل الـ artificial)

- R₂ ← R₂ − R₁ · R₃ ← R₃ − R₁ · Rₚ ← Rₚ + R₁.

| Basic | x₁ | x₂ | u₁ | a₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|---|
| x₁ | 1 | 1 | −1 | 1 | 0 | 0 | 4 |
| s₂ | 0 | 1 | 1 | −1 | 1 | 0 | 4 |
| s₃ | 0 | −1 | 1 | −1 | 0 | 1 | 1 |
| **P** | 0 | 0 | 0 | 1 | 0 | 0 | **0** |

- **Phase I optimum: P = 0 و a₁ = 0** ← **Feasible basis = {x₁, s₂, s₃}** ← نروح Phase II.

### 5.3 Phase II: نرجّع دالة الهدف الحقيقية ونعملها canonical

- الهدف الأصلي: Max Z = 3x₁ + 2x₂ ← `Z − 3x₁ − 2x₂ = 0`.
- x₁ basic ← **Rz ← Rz + 3R₁**.
- صف Z الجديد (x₁, x₂, u₁, s₂, s₃ | RHS) = **(0, 1, −3, 0, 0 | 12)**.
- **نشيل عمود a₁ خالص**: مش جزء من الـ LP الأصلية.

| Basic | x₁ | x₂ | u₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|
| x₁ | 1 | 1 | −1 | 0 | 0 | 4 |
| s₂ | 0 | 1 | 1 | 1 | 0 | 4 |
| s₃ | 0 | −1 | **1** | 0 | 1 | 1 |
| **Z** | 0 | 1 | **−3** | 0 | 0 | 12 |

- **u₁ يدخل** (−3). Ratios: x₁ مستبعد (−1) · s₂ = 4 · s₃ = **1** ← **s₃ يخرج**، pivot = 1.

### 5.4 Phase II: pivot 1 (u₁ يدخل، s₃ يخرج)

- R₁ ← R₁ + R₃ · R₂ ← R₂ − R₃ · Rz ← Rz + 3R₃.

| Basic | x₁ | x₂ | u₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|
| x₁ | 1 | 0 | 0 | 0 | 1 | 5 |
| s₂ | 0 | **2** | 0 | 1 | −1 | 3 |
| u₁ | 0 | −1 | 1 | 0 | 1 | 1 |
| **Z** | 0 | **−2** | 0 | 0 | 3 | 15 |

- **x₂ يدخل** (−2) · الـ pivot coefficient الموجب الوحيد = 2 ← **s₂ يخرج**.

### 5.5 Phase II: pivot 2 (Optimal)

- Pivot = 2: R₂ ← R₂/2 · R₃ ← R₃ + R₂ · Rz ← Rz + 2R₂.

| Basic | x₁ | x₂ | u₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|
| x₁ | 1 | 0 | 0 | 0 | 1 | 5 |
| x₂ | 0 | 1 | 0 | 1/2 | −1/2 | 3/2 |
| u₁ | 0 | 0 | 1 | 1/2 | 1/2 | 5/2 |
| **Z** | 0 | 0 | 0 | 1 | 2 | **18** |

- كل معاملات صف Z **≥ 0** ← **OPTIMAL: x₁ = 5، x₂ = 1.5، Zmax = 18**.

> [!TIP]
> **الطريقتين بيدّوا نفس الأمثل** (x₁ = 5، x₂ = 1.5، Z = 18)، والفرق بس في **استراتيجية التعامل مع الـ artificial variables**. لاحظ إن جداول Phase II **هي نفسها** جداول Big-M من غير عمود a₁.

---

## 6. Big-M vs Two-Phase

| | **Big-M** | **Two-Phase** |
|---|---|---|
| **الغرض** | نلاقي feasible basis **ونحسّن مع بعض** | نلاقي الـ feasibility **الأول**، وبعدين نحسّن |
| **دالة الهدف** | الأصلية + **عقوبة M** | **مؤقتة** في Phase I، وبعدين الأصلية |
| **الـ Artificial vars** | العقوبة **بتجبرهم يبقوا صفر** | Phase I **بتخلّي مجموعهم صفر** |
| **الميزة** | **setup واحد موحّد** | **مفيش M كبيرة رقمية** (أدق حسابيًا) |
| **اكتشاف الـ Infeasibility** | **artificial موجب** عند الأمثل | **Phase I optimum > 0** |

### Max vs Min

| | **Maximization** | **Minimization** |
|---|---|---|
| **Big-M objective** | Max Z = original **− M Σaᵢ** | Min Z = original **+ M Σaᵢ** |
| **Two-Phase, Phase I** | Max P = −Σaᵢ (الهدف P* = 0) | Min W = Σaᵢ (الهدف W* = 0) |
| **Two-Phase, Phase II** | نرجّع الـ MAX الأصلية | نرجّع الـ MIN الأصلية |
| **قاعدة صف Z: الدخول** | **أسلب** معامل (most negative) | **أكبر موجب** (most positive) |
| **قاعدة صف Z: التوقف** | كل المعاملات **≥ 0** | كل المعاملات **≤ 0** |

> **نفس الخطوات في الحالتين:** Initial basis ← **Ratio test** (RHS ÷ العنصر **الموجب** في عمود الـ pivot) ← Pivot · وقيم الـ artificials **لازم تبقى صفر** عشان الـ feasibility.

---

## 7. اكتشاف الـ Infeasibility

| مثال رسومي | اختبار Phase I |
|---|---|
| `x₁ + x₂ ≥ 8` و `x₁ + x₂ ≤ 5` | **Minimize A = Σ artificial variables** |
| **مفيش أي نقطة** بتحقق الاتنين | لو **A\* > 0 ← المسألة الأصلية infeasible** |
| | لو **A\* = 0 ← نكمّل Phase II** |

> [!WARNING]
> **artificial variable basic بقيمة 0** **مايعنيش لوحده** إن المسألة infeasible (ده degenerate). الـ infeasibility = artificial **بقيمة موجبة**.

---

## 8. أخطاء الطلبة الشائعة

| ❌ الخطأ | ✅ الصح |
|---|---|
| إضافة **+slack** لقيد **≥** | **−surplus** (+ artificial) |
| ترك **معامل artificial مش صفر** في صف الهدف الابتدائي | نعمل الصف **canonical** (Rz ← Rz − M·R) |
| اختيار leaving row بـ pivot coefficient **سالب أو صفر** | الـ ratio test على العناصر **الموجبة** بس |
| بداية Phase II **من غير ما نرجّع ونعمل canonical** للهدف الأصلي | Rz ← Rz + cⱼ·Rⱼ لكل basic variable |
| الخلط بين **a₁ = 0** و **a₁ > 0** عند Phase I optimum | = 0 ← feasible · > 0 ← infeasible |

---

## 9. Class practice (محلولة)

```
Min Z = 2x₁ + 5x₂
  x₁ + 2x₂ ≥ 6
 2x₁ +  x₂ = 8
  x₁, x₂ ≥ 0
```

**السؤال:** كام artificial variable؟ اكتب الـ Big-M penalty والـ Phase I objective.

**الإعداد (من المحاضرة):**
```
x₁ + 2x₂ − u₁ + a₁ = 6
2x₁ + x₂       + a₂ = 8
```
- **2 artificial variables** (واحد للـ ≥ وواحد للـ =).
- **Big-M (min):** Z = 2x₁ + 5x₂ **+ M a₁ + M a₂**.
- **Phase I:** **Min A = a₁ + a₂**.
- **Initial basis: {a₁, a₂}**.

> [!EXAMPLE]
> **الحل النهائي (للتأكد):** من القيد التاني x₂ = 8 − 2x₁، ونعوّض في الأول: x₁ + 2(8 − 2x₁) ≥ 6 ← **x₁ ≤ 10/3**. ودالة الهدف Z = 2x₁ + 5(8 − 2x₁) = 40 − 8x₁ بتقل كل ما x₁ تزيد ← أحسن قيمة **x₁ = 10/3، x₂ = 4/3، Zmin = 40/3 ≈ 13.33** (والقيد الأول بيتحقق بالظبط ← u₁ = 0).

---

## ✅ خلاصة المحاضرة في 10 نقط

1. السمبلكس العادي بيبدأ بالـ **slack** لما القيود **≤** و RHS ≥ 0؛ مع **≥** أو **=** مفيش initial feasible basis جاهزة.
2. **≤ ← +slack** · **≥ ← −surplus + artificial** · **= ← +artificial**.
3. **Surplus** بيقيس الزيادة فوق الحد الأدنى · **Artificial** مؤقت ولازم **= 0** في أي حل feasible.
4. **Big-M:** Max Z = original **− M Σaᵢ** (للـ min: **+ M Σaᵢ**)، و**M ثابت رمزي** مش متغير.
5. لازم نعمل **صف Z canonical**: صفر تحت كل basic (Rz ← Rz − M·R).
6. **Two-Phase:** Phase I = **Max P = −Σaᵢ** (أو **Min W = Σaᵢ**) لحد P = 0 ← Phase II = الهدف الأصلي **canonical** ومن غير أعمدة الـ artificial.
7. المثال: Max Z = 3x₁ + 2x₂ ← **x₁ = 5، x₂ = 1.5، Z = 18** بالطريقتين.
8. **Infeasible:** Big-M ← artificial **موجب** في الحل النهائي · Two-Phase ← **Phase I optimum > 0**. artificial basic **= 0** = degenerate مش infeasible.
9. **Big-M** = setup واحد · **Two-Phase** = مفيش M رقمية (أدق).
10. **Max:** ندخّل الأسلب ونقف لما الكل ≥ 0 · **Min:** ندخّل الأكبر موجب ونقف لما الكل ≤ 0 · والـ ratio test على العناصر **الموجبة** بس.
