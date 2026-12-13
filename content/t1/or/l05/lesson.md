# السمبلكس (2): التقليل والحالات الخاصة — Simplex Method (2): Minimization & Special Cases

> [!NOTE]
> Lecture 05 (د. آية عادل). النهارده حاجتين: **(1)** نحل مثال **minimization** في **iterationين بالظبط**، و **(2)** نتعرف على **الحالات الخاصة** من الـ **tableau** نفسه: Multiple optimum و Unbounded و Infeasible و Degeneracy و Redundancy.

**بنهاية المحاضرة:**
1. نحوّل هدف **Min** لصيغة **Max** مكافئة.
2. نكمّل **iterationين** ونقرا الـ optimum.
3. نتعرف على علامات **multiple optimum** و **unbounded** و **infeasible** و **redundancy** و **degeneracy**.
4. نفسّر **الـ tableau بيقول إيه**، مش بس نعمل row operations.

---

## 1. من Maximization لـ Minimization

| **Lecture 4** | **Lecture 5** |
|---|---|
| tableau للـ **Max** بـ Z − c₁x₁ − c₂x₂ = 0 | **نفس الميكانيكا** |
| أكتر coefficient سالب في الـ Z-row يدخل | نكتب مسألة الـ **Min** كـ **Max مكافئة** الأول |
| minimum ratio test | وبعدين نطبّق **نفس قواعد Simplex** اللي نعرفها |
| نقف لما مفيش coefficient سالب | |

> [!IMPORTANT]
> **Key idea:** تغيير شكل دالة الهدف **مابيغيّرش الـ feasible region**.

> [!TIP]
> القاعدة العامة: **Min Z = Max (−Z)**. يعني لو عايز تقلل Z، عظّم سالبها، وفي الآخر **Z_min = −(Max W)**.

---

## 2. Worked Example 1 — Minimization

شركة عايزة **تقلل غرامة متبقية (remaining penalty)**:

```
Min Z = 32 − 4x₁ − 3x₂
s.t.  x₁ ≤ 5
      x₂ ≤ 4
      2x₁ + x₂ ≤ 8
      x₁, x₂ ≥ 0
```

**ليه الشكل ده؟**
- الثابت **32 مابيأثرش** على أنهي نقطة feasible هي الأحسن.
- تقليل **32 − 4x₁ − 3x₂** = تعظيم **W = 4x₁ + 3x₂**.
- في الآخر: **Z = 32 − W**.

### Step 1 — Equivalent Max + Standard Form

```
Max W = 4x₁ + 3x₂
x₁ + s₁ = 5
x₂ + s₂ = 4
2x₁ + x₂ + s₃ = 8
```
**الـ BFS الأولاني:** x₁ = 0، x₂ = 0 ← s₁ = 5، s₂ = 4، s₃ = 8 · **Initial basis: s₁, s₂, s₃** (أعمدتهم بتكوّن **identity matrix**).

### Initial tableau

| Basic | x₁ | x₂ | s₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|
| s₁ | 1 | 0 | 1 | 0 | 0 | 5 |
| s₂ | 0 | 1 | 0 | 1 | 0 | 4 |
| s₃ | 2 | 1 | 0 | 0 | 1 | 8 |
| W | **−4** | −3 | 0 | 0 | 0 | 0 |

**x₁ يدخل** لأن **−4** أسلب coefficient في الـ W-row.

### Iteration 1 — Minimum ratio test

| Basic | Pivot col: x₁ | RHS | Ratio |
|---|---|---|---|
| s₁ | 1 | 5 | 5 ÷ 1 = 5 |
| s₂ | 0 | 4 | Not used |
| s₃ | **2** | 8 | 8 ÷ 2 = **4** ✅ |

← أصغر ratio = 4 ← **s₃ يخرج، pivot = 2**. (الـ ratio test بيستخدم **المعاملات الموجبة بس**.)

### بعد Pivot 1 — نقف؟

| Basic | x₁ | x₂ | s₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|
| s₁ | 0 | −1/2 | 1 | 0 | −1/2 | 1 |
| s₂ | 0 | 1 | 0 | 1 | 0 | 4 |
| x₁ | 1 | 1/2 | 0 | 0 | 1/2 | 4 |
| W | 0 | **−1** | 0 | 0 | 2 | 16 |

**لأ.** لسه **−1 تحت x₂** ← x₂ لازم يدخل.

### Iteration 2 — x₂ enters

| Basic | x₂ column | RHS | Ratio |
|---|---|---|---|
| s₁ | −1/2 | 1 | Not used (سالب) |
| s₂ | **1** | 4 | 4 ÷ 1 = **4** ✅ |
| x₁ | 1/2 | 4 | 4 ÷ ½ = 8 |

← **s₂ يخرج، pivot = 1**. بعد الـ pivot ده **مفيش coefficient سالب** في الـ W-row.

### Final tableau

| Basic | x₁ | x₂ | s₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|
| s₁ | 0 | 0 | 1 | 1/2 | −1/2 | 3 |
| x₂ | 0 | 1 | 0 | 1 | 0 | 4 |
| x₁ | 1 | 0 | 0 | −1/2 | 1/2 | 2 |
| W | 0 | 0 | 0 | 1 | 2 | **20** |

| Decision variables | Equivalent max | Original minimum |
|---|---|---|
| **x₁ = 2، x₂ = 4** | **W = 20** | **Z = 32 − 20 = 12** |

### الـ iterationين عملوا إيه فعلًا؟

| Start | After Iteration 1 | After Iteration 2 |
|---|---|---|
| x₁ = 0، x₂ = 0 | x₁ = 4، x₂ = 0 | x₁ = 2، x₂ = 4 |
| W = 0 ← Z = 32 | W = 16 ← Z = 16 | W = 20 ← **Z = 12** |
| BFS الأولاني عند الأصل | الهدف اتحسن | مفيش تحسين تاني |

> Simplex لسه بيتنقل من **BFS لـ BFS أحسن**؛ اللي اتغير بس **تفسير الهدف**.

---

## 3. Worked Example 2 — Minimization

```
Min Z = 50 − 6x₁ − 4x₂
s.t.  2x₁ + x₂ ≤ 12
      x₁ + 2x₂ ≤ 12
      x₂ ≤ 5
```
**Equivalent max:** Max **W = 6x₁ + 4x₂** ← في الآخر **Z = 50 − W**.

### Initial tableau

| Basic | x₁ | x₂ | s₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|
| s₁ | **2** | 1 | 1 | 0 | 0 | 12 |
| s₂ | 1 | 2 | 0 | 1 | 0 | 12 |
| s₃ | 0 | 1 | 0 | 0 | 1 | 5 |
| W | **−6** | −4 | 0 | 0 | 0 | 0 |

x₁ يدخل (−6). Ratios: 12/2 = **6**، 12/1 = 12، صف s₃ مش بنحسبه (صفر) ← **s₁ يخرج**.

### بعد الـ pivot الأول

| Basic | x₁ | x₂ | s₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|
| x₁ | 1 | 1/2 | 1/2 | 0 | 0 | 6 |
| s₂ | 0 | **3/2** | −1/2 | 1 | 0 | 6 |
| s₃ | 0 | 1 | 0 | 0 | 1 | 5 |
| W | 0 | **−1** | 3 | 0 | 0 | 36 |

**BFS حالي:** x₁ = 6، x₂ = 0، W = 36. **مش optimal:** لسه −1 تحت x₂.
Ratios: 6/(½) = 12، 6/(3/2) = **4**، 5/1 = 5 ← **s₂ يخرج**.

### Final tableau

| Basic | x₁ | x₂ | s₁ | s₂ | s₃ | RHS |
|---|---|---|---|---|---|---|
| x₁ | 1 | 0 | 2/3 | −1/3 | 0 | 4 |
| x₂ | 0 | 1 | −1/3 | 2/3 | 0 | 4 |
| s₃ | 0 | 0 | 1/3 | −2/3 | 1 | 1 |
| W | 0 | 0 | 8/3 | 2/3 | 0 | **40** |

✅ **x₁ = 4، x₂ = 4 · W = 40 · Z = 50 − 40 = 10.**

---

## 4. الحالات الخاصة في Simplex

| الحالة | المعنى |
|---|---|
| **Multiple optimum** | أكتر من BFS/حافة optimal بيدّوا نفس أحسن قيمة |
| **Unbounded** | الـ entering variable يقدر يزيد، بس **مفيش leaving variable** نقدر نختاره |
| **Infeasible** | مفيش حل feasible؛ بيتكشف بالـ **artificial variables** في Big-M أو Phase I |
| **Degeneracy** | basic variable بيبقى **صفر**، غالبًا لأن الـ minimum ratio = 0 |
| **Redundancy** | قيد مابيضيفش قيد جديد وممكن يبقى **غير ضروري جبريًا** |

### 4.1 Multiple Optimal Solutions

**إزاي تعرفها؟** في الـ **final tableau**، لو **non-basic decision variable** عنده **zero reduced cost** (يعني **0 في الـ Z-row**)، دخوله الـ basis ممكن يدّي **optimum تاني**.

| Basic | x₁ | x₂ | s₁ | s₂ | RHS |
|---|---|---|---|---|---|
| x₁ | 1 | 1 | 1 | 0 | 4 |
| s₂ | 0 | 1 | −1 | 1 | 2 |
| Z | 0 | **0** | 3 | 0 | 20 |

← **x₂ non-basic ومعامله في الـ Z-row = 0** ← فيه optimal solution تانية. لو x₂ دخل، **Z مش هيتغير** (هيفضل 20).

**التفسير:** ركن مجاور تاني ليه **نفس Z**.

### 4.2 Unbounded Solution

**إزاي تعرفها؟** فيه **entering variable** (سالب في الـ Z-row)، بس **كل عناصر عموده في صفوف القيود ≤ 0** ← مفيش ratio صالح.

| Basic | x₁ | x₂ | s₁ | s₂ | RHS |
|---|---|---|---|---|---|
| s₁ | 1 | **−1** | 1 | 0 | 4 |
| s₂ | 0 | **−2** | 0 | 1 | 3 |
| Z | 0 | **−2** | 0 | 0 | 0 |

← x₂ لازم يدخل (−2 سالب)، بس عموده **مفيهوش ولا قيمة موجبة** ← **No valid ratio ← no leaving variable ← unbounded**.

**التفسير:** الهدف يقدر **يتحسن للأبد**.

### 4.3 Infeasible Solution

- مع القيود **≥ أو =** بنضيف **artificial variables** غالبًا.
- لو **Phase I مقدرتش تخلّي كل الـ artificial variables = صفر** ← المسألة الأصلية **مالهاش حل feasible**.
- بتتكشف **رسميًا** في **Big-M / Two-Phase**.

| Basic | x₁ | x₂ | a₁ | RHS |
|---|---|---|---|---|
| a₁ | 0 | 0 | 1 | **2** |
| W | 0 | 0 | 0 | **2** |

← **Phase I خلصت بـ W = 2 > 0** والـ artificial **a₁ = 2** ← الـ artificial مااتشالش ← **القيود الأصلية متعارضة**.

### 4.4 Degeneracy

- الـ BFS بيبقى **degenerate** لما **basic variable واحد على الأقل = صفر**.
- **علامته:** الـ minimum valid ratio = **0**، أو **ratioين متساويين** والـ pivot بيطلّع basic variable بقيمة صفر.
- الهدف **ممكن مايتحسنش** في الـ iteration دي.

| Basic | x₁ | x₂ | s₁ | s₂ | RHS |
|---|---|---|---|---|---|
| x₁ | 1 | 0 | 1 | 0 | 2 |
| s₂ | 0 | 0 | −1 | 1 | **0** |
| Z | 0 | 2 | 3 | 0 | 12 |

← **s₂ basic بس الـ RHS = 0 ← degenerate BFS.**

> [!WARNING]
> **Degeneracy مش معناها تلقائيًا infeasible أو unbounded.**

### 4.5 Redundant Constraint

- القيد **مش ضروري** لأن القيود التانية **بتضمنه** أصلًا.
- مابيغيّرش الـ feasible region ولا الـ optimum.
- **في الـ tableau:** أثناء الحذف (elimination)، القيد التابع (dependent) **بيتحوّل لصف أصفار**.

| Row | x₁ | x₂ | s₁ | s₂ | RHS |
|---|---|---|---|---|---|
| C₁ | 1 | 2 | 1 | 0 | 8 |
| C₂ | 0 | 1 | −1 | 1 | 2 |
| C₃ | **0** | **0** | **0** | **0** | **0** |

← **C₃ اتحوّل لـ 0 = 0 ← مابيضيفش أي قيد جديد.**

> **مهم:** الـ redundancy بتخص **القيد**، مش دالة الهدف.

---

## 5. Quick check — سمّي الحالة

| الموقف | الحالة |
|---|---|
| الـ final tableau optimal، بس فيه non-basic variable بـ **zero reduced cost** | **Multiple optimum** |
| اخترنا entering column، بس **كل عناصره ≤ 0** | **Unbounded** |
| **Phase I** خلصت و artificial variable **لسه موجب** | **Infeasible** |
| الـ minimum ratio = **0** و basic variable بقى صفر | **Degeneracy** |

> [!TIP]
> **ماتحفظش الأسامي بس** — اربط كل حالة **باللي بيفشل أو بيتغير في الـ tableau**.

| الحالة | علامة الـ tableau |
|---|---|
| Multiple | **0** في الـ Z-row تحت **non-basic** في الـ final tableau |
| Unbounded | عمود الـ entering **كله ≤ 0** ← مفيش ratio |
| Infeasible | **artificial > 0** في آخر Phase I (أو Big-M) |
| Degeneracy | **RHS = 0** لـ basic variable · ratio = 0 أو تعادل |
| Redundancy | **صف أصفار** بعد الحذف |
