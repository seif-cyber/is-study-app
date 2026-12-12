# الجمود — Chapter 7: Concurrency: Deadlock

> [!NOTE]
> الشابتر ده (Stallings، Chapter 6 في الكتاب) بيتكلم عن **Deadlock**: يعني إيه، وأنواع الموارد (**reusable** و **consumable**)، و **Resource Allocation Graphs**، و**الشروط الأربعة**، وبعدين الطرق التلاتة للتعامل معاه: **Prevention** و **Avoidance (Banker's algorithm)** و **Detection & Recovery**.

---

## 1. يعني إيه Deadlock؟

> مجموعة processes تبقى في **deadlock** لما **كل process فيهم تبقى blocked** ومستنية **event مايقدرش يعمله غير process تانية blocked في نفس المجموعة**.

- غالبًا بيحصل لما الـ processes **تتنافس على نفس مجموعة الموارد**.
- **مفيش حل efficient** في الحالة العامة.

### مثال تقاطع العربيات

![شكل 1: Potential deadlock: 4 عربيات في تقاطع، كل عربية محتاجة ربعين (quadrants): الأولى c و d، والتانية b و c، والتالتة a و b، والرابعة d و a](img/os/ch07/potential.webp)

- كل عربية **محتاجة ربعين** من التقاطع عشان تعدّي. ده **potential deadlock** (ممكن يحصل).

![شكل 2: Actual deadlock: كل عربية مسكت ربع ومستنية الربع اللي ماسكاه العربية اللي جنبها (HALT until D/C/B/A is free)](img/os/ch07/actual.webp)

- لو كل عربية **دخلت الربع الأول** بتاعها، هتلاقي الربع التاني **مقفول بعربية تانية** ← محدش يتحرك ← **actual deadlock**.

### Two Processes P و Q

- process اتنين P و Q، كل واحدة **محتاجة exclusive access** لموردين **A و B** لفترة.
- لو P مسكت A و Q مسكت B، وبعدين كل واحدة طلبت التانية ← **deadlock**.
- **Alternative logic:** لو P **مش محتاجة الموردين في نفس الوقت** (تمسك A وتسيبه، وبعدين تمسك B)، **الـ deadlock مش هيحصل**.

---

## 2. أنواع الموارد — Resource Categories

| النوع | التعريف | أمثلة |
|---|---|---|
| **Reusable** | مورد **process واحدة بس** تستخدمه بأمان في المرة، و**مابيخلصش** بالاستخدام | Processors · I/O channels · main & secondary memory · devices · files · databases |
| **Consumable** | مورد **بيتعمل (produced)** و **بيتدمر (consumed)** | Interrupts · signals · messages · information in I/O buffers |

### Reusable Resources — Deadlock

- الـ deadlock بيحصل لو **كل process ماسكة مورد وبتطلب التاني**.

**مثال 1:** process اتنين بيتنافسوا على **disk file D** و **tape drive T**:

![شكل 3: Process P: Request(D) ← Lock(D) ← Request(T) ← Lock(T) ← Perform ← Unlock(D) ← Unlock(T)؛ و Process Q بالعكس: T الأول وبعدين D](img/os/ch07/reusable-ex1.webp)

- لو التنفيذ اتداخل: p0 p1 q0 q1 p2 q2 ← P ماسكة D ومستنية T، و Q ماسكة T ومستنية D ← **deadlock**.

**مثال 2 — Memory Request:** فيه **200 KB** متاحة:

| P1 | P2 |
|---|---|
| Request 80 KB | Request 70 KB |
| … | … |
| Request 60 KB | Request 80 KB |

- بعد أول طلبين: 80 + 70 = 150 ← فاضل **50 KB** بس.
- لو الاتنين وصلوا **للطلب التاني** (60 و 80) ← الاتنين أكبر من 50 ← **deadlock**.

### Consumable Resources — Deadlock

- الـ deadlock ممكن يحصل لو الـ **Receive message blocking** (الـ process بتفضل blocked لحد ما الرسالة توصل).
- **مثال:** process اتنين، كل واحدة **تستقبل رسالة من التانية الأول** وبعدين تبعت:

| P1 | P2 |
|---|---|
| Receive(P2); | Receive(P1); |
| Send(P2, M1); | Send(P1, M2); |

← الاتنين مستنيين رسالة محدش هيبعتها ← **deadlock**.

---

## 3. Resource Allocation Graphs

> **Directed graph** بيوضح **حالة النظام** من موارد و processes.

- **Process** ← دايرة · **Resource** ← مربع (والنقط جواه = **عدد الـ instances**).
- **Request edge**: سهم من الـ process للـ resource ("Requests").
- **Assignment edge**: سهم من الـ resource للـ process ("Held by").

![شكل 4: (c) Circular wait: P1 طالب Ra اللي مع P2، و P2 طالب Rb اللي مع P1 ← deadlock. (d) No deadlock: نفس الشكل لكن Ra فيه 3 instances و Rb فيه 2، فالطلبات ممكن تتلبى](img/os/ch07/rag.webp)

> [!IMPORTANT]
> وجود **cycle** في الـ graph:
> - لو كل resource ليه **instance واحد** ← **deadlock أكيد**.
> - لو فيه resources بأكتر من instance ← **ممكن يبقى فيه deadlock وممكن لأ** (زي الشكل d).

![شكل 5: Resource allocation graph لـ 4 processes و 4 resources (Ra, Rb, Rc, Rd): كل process ماسكة مورد وطالبة اللي بعده ← circular wait](img/os/ch07/rag-cycle.webp)

---

## 4. شروط الـ Deadlock

### شروط الـ Deadlock **الممكن** (Possible)

| الشرط | المعنى |
|---|---|
| **1. Mutual exclusion** | **process واحدة بس** تستخدم المورد في المرة |
| **2. Hold-and-wait** | الـ process ممكن **تمسك موارد** وهي **مستنية** موارد تانية |
| **3. No preemption** | مفيش مورد **يتاخد بالعافية** من الـ process اللي ماسكاه |

### الـ Deadlock **الفعلي** (Actual) محتاج

الـ 3 شروط اللي فاتوا **+**:

| الشرط | المعنى |
|---|---|
| **4. Circular wait** | فيه **سلسلة مقفولة** من الـ processes، كل process **ماسكة مورد على الأقل** محتاجاه **الـ process اللي بعدها** في السلسلة |

> [!TIP]
> الـ 3 الأولانيين = **شروط لازمة (necessary)** بس مش كافية. لما يتحقق الرابع (**circular wait**) كمان ← **deadlock فعلي**.

---

## 5. التعامل مع الـ Deadlock

فيه **3 طرق عامة**:
1. **Prevent** deadlock (منع).
2. **Avoid** deadlock (تجنب).
3. **Detect** deadlock (اكتشاف ثم علاج).

---

## 6. Deadlock Prevention — المنع

> **الاستراتيجية:** نصمم النظام بحيث **احتمال الـ deadlock يتلغي** من الأساس.

طريقتين:
- **Indirect** ← نمنع حدوث **الشروط الضرورية التلاتة** مع بعض.
- **Direct** ← نمنع الـ **circular wait**.

| الشرط | إزاي نمنعه |
|---|---|
| **1. Mutual Exclusion** | **لازم الـ OS يدعمه** (مانقدرش نلغيه). بعض الموارد زي الـ **files** تسمح بـ **كذا قراءة** لكن **كتابة exclusive**، وحتى هنا ممكن يحصل deadlock لو **أكتر من process عايزة write** |
| **2. Hold and Wait** | نطلب من الـ process **تطلب كل الموارد اللي محتاجاها مرة واحدة**، و**نعمل block** لحد ما **كل الطلبات تتلبى مع بعض** |
| **3. No Preemption** | الـ process **تسيب المورد وتطلبه تاني** (لو طلب جديد اترفض)، أو الـ OS **يعمل preempt** لـ process عشان تسيب مواردها — وده بيمنع الـ deadlock **بس لو مفيش process اتنين بنفس الـ priority** |
| **4. Circular Wait** | نعرّف **ترتيب خطي (linear ordering)** لأنواع الموارد، والـ process تطلب بالترتيب ده بس |

> [!WARNING]
> زي منع الـ hold-and-wait، منع الـ **circular wait** ممكن يبقى **غير كفء**: **بيبطّأ الـ processes** و**بيرفض الوصول للموارد من غير داعي**.

---

## 7. Deadlock Avoidance — التجنب

> بنقرر **ديناميكيًا** إذا كان طلب المورد الحالي، **لو اتوافق عليه**، ممكن **يؤدي لـ deadlock**.

- محتاج **معرفة بطلبات الـ processes المستقبلية**.

### طريقتين للتجنب

| الطريقة | الفكرة |
|---|---|
| **Process Initiation Denial** | **ماتبدأش process** لو طلباتها ممكن توصّل لـ deadlock |
| **Resource Allocation Denial** | **ماتوافقش على طلب مورد إضافي** لـ process لو التخصيص ده ممكن يوصّل لـ deadlock |

### Process Initiation Denial

- الـ process **بتبدأ بس** لو **الـ maximum claim** لكل الـ processes الحالية **+** الـ process الجديدة **ممكن يتلبى**.
- **مش optimal**: بيفترض **الأسوأ**، إن كل الـ processes هتطلب الـ maximum بتاعها **في نفس الوقت**.

### Resource Allocation Denial — Banker's Algorithm

- اسمها **Banker's algorithm** (زي البنك: مايدّيش قروض لو مش هيقدر يلبي الكل).
- نظام فيه **عدد ثابت من الموارد**:
  - **State** = التخصيص الحالي للموارد على الـ processes.
  - **Safe state** = فيه **sequence واحدة على الأقل** للتنفيذ **مابتوصلش لـ deadlock**.
  - **Unsafe state** = حالة **مش safe**.

**المصفوفات والمتجهات:**

| الرمز | المعنى |
|---|---|
| **Claim matrix C** | Cᵢⱼ = **أقصى احتياج** للـ process i من المورد j |
| **Allocation matrix A** | Aᵢⱼ = **المخصص حاليًا** للـ process i من المورد j |
| **C − A** | **المتبقي** اللي الـ process لسه محتاجاه |
| **Resource vector R** | **إجمالي** الموارد الموجودة في النظام |
| **Available vector V** | الموارد **المتاحة** بعد التخصيص (V = R − مجموع A) |

> **الشرط:** الـ process i تقدر تكمّل لو **Cᵢⱼ − Aᵢⱼ ≤ Vⱼ لكل j**.

### مثال — تحديد Safe State

نظام فيه **4 processes و 3 resources**:

![شكل 6: الحالة الابتدائية: Claim matrix C و Allocation matrix A و C − A، و R = (9, 3, 6) و V = (0, 1, 1)](img/os/ch07/safe1.webp)

| Process | C (R1 R2 R3) | A (R1 R2 R3) | C − A (R1 R2 R3) |
|---|---|---|---|
| P1 | 3 2 2 | 1 0 0 | **2 2 2** |
| P2 | 6 1 3 | 6 1 2 | **0 0 1** |
| P3 | 3 1 4 | 2 1 1 | **1 0 3** |
| P4 | 4 2 2 | 0 0 2 | **4 2 0** |

**R = (9, 3, 6)** · **V = (0, 1, 1)**

**الحل خطوة بخطوة:**

| الخطوة | التحقق | V بعد ما تخلص |
|---|---|---|
| 1 | **P1**: محتاجة (2,2,2) > (0,1,1) ❌ · **P2**: محتاجة (0,0,1) ≤ (0,1,1) ✅ ← ندّيها وحدة R3 وتخلص وترجّع مواردها (6,1,2) + اللي اخدته | (0,1,1) + (6,1,2) = **(6, 2, 3)** |
| 2 | **P1**: (2,2,2) ≤ (6,2,3) ✅ ← تخلص وترجّع (1,0,0) + اللي اخدته | **(7, 2, 3)** |
| 3 | **P3**: (1,0,3) ≤ (7,2,3) ✅ ← ترجّع (2,1,1) | **(9, 3, 4)** |
| 4 | **P4**: (4,2,0) ≤ (9,3,4) ✅ ← ترجّع (0,0,2) | **(9, 3, 6)** = R |

> [!IMPORTANT]
> لقينا sequence: **P2 ← P1 ← P3 ← P4** كلها بتخلص ← الحالة الأصلية **Safe state** ✅.

### مثال — تحديد Unsafe State

الحالة الابتدائية هنا مختلفة شوية: **A₂ = (5, 1, 1)** و **V = (1, 1, 2)**. نفترض إن **P1 طلبت وحدة زيادة من R1 ووحدة من R3**: (1, 0, 1).

![شكل 7: (a) الحالة الابتدائية بـ V = (1, 1, 2). (b) بعد طلب P1 لوحدة من R1 و R3: A₁ = (2, 0, 1) و V = (0, 1, 1)](img/os/ch07/unsafe.webp)

بعد الموافقة على الطلب:

| Process | C − A |
|---|---|
| P1 | 1 2 1 |
| P2 | 1 0 2 |
| P3 | 1 0 3 |
| P4 | 4 2 0 |

**V = (0, 1, 1)** ← **كل process محتاجة وحدة على الأقل من R1**، و R1 المتاح = **0** ← **مفيش process تقدر تكمّل** ← **Unsafe state** ❌.

> [!NOTE]
> - الحل: **نرفض طلب P1 ونعمل block** لحد ما يبقى آمن.
> - الـ **unsafe state مش معناها deadlock أكيد**، معناها إن **الـ deadlock ممكن يحصل**، والـ avoidance بيمنعنا ندخلها أصلًا.

### خطوات الـ Deadlock Avoidance

لما process تطلب مجموعة موارد:
1. **افترض إن الطلب اتوافق عليه**.
2. **حدّث حالة النظام** على الأساس ده.
3. **شوف هل النتيجة safe state؟**
   - لو **آه** ← وافق على الطلب.
   - لو **لأ** ← **اعمل block للـ process** لحد ما يبقى آمن توافق.

### قيود الـ Deadlock Avoidance

1. **أقصى احتياج من الموارد** لازم يتحدد **مقدمًا**.
2. الـ processes لازم تكون **independent** و **من غير synchronization requirements**.
3. لازم يبقى فيه **عدد ثابت** من الموارد.
4. **مفيش process تخرج وهي ماسكة موارد**.

---

## 8. Deadlock Detection — الاكتشاف

- استراتيجيات الـ **prevention محافظة جدًا (conservative)**: بتقيّد الوصول للموارد وبتفرض قيود على الـ processes.
- استراتيجيات الـ **detection بتعمل العكس**:
  - **بتوافق على طلبات الموارد كل ما تقدر**.
  - و**بتشيّك على الـ deadlock بشكل دوري**.

| | **Prevention** | **Avoidance** | **Detection** |
|---|---|---|---|
| الفكرة | نلغي شرط من الشروط | نقرر ديناميكيًا لكل طلب | نوافق ونشيّك دوريًا |
| الموارد | مقيّدة جدًا | محتاج max claim مقدمًا | بتتدّي كل ما ينفع |
| العيب | غير كفء | قيود كتير | محتاج recovery |

### استراتيجيات الـ Recovery بعد اكتشاف الـ Deadlock

1. **Abort** كل الـ processes اللي في الـ deadlock (الأشهر).
2. **Back up** كل process لـ **checkpoint** متحدد قبل كده و**restart** كل الـ processes ← **خطر إن الـ deadlock يتكرر**.
3. **Abort** الـ processes **واحدة واحدة** لحد ما الـ deadlock **يختفي**.
4. **Preempt** الموارد **واحد واحد** لحد ما الـ deadlock **يختفي**.

---

## 9. 🧑‍🏫 إضافات من السكشن (Sec 9: Deadlock)

### طرق التعامل مع الـ Deadlock (صياغة السكشن)

1. نضمن إن النظام **عمره ما يدخل deadlock**: **Prevention** أو **Avoidance**.
2. نسمح للنظام **يدخل deadlock وبعدين نعمل recover**.
3. **نتجاهل المشكلة** ونعمل نفسنا إن الـ deadlock مش بيحصل ← **وده اللي معظم أنظمة التشغيل بتعمله** (Ostrich approach).

### كسر الشروط (Prevention) — أمثلة السكشن

| الشرط | ينفع يتكسر؟ | إزاي / ليه |
|---|---|---|
| **Mutual exclusion** | **لأ** (غالبًا) | بعض الموارد **non-sharable** (زي الطابعة). الموارد الـ **sharable** (زي **read-only files**) ممكن تتوصل في نفس الوقت |
| **Hold and wait** | **آه** | الـ process تطلب مورد **بس لو مش ماسكة أي حاجة**، أو تطلب **كل مواردها قبل ما تبدأ** · العيوب: **low resource utilization** و **starvation ممكنة** |
| **No preemption** | **آه** | لو process ماسكة موارد وطلبت مورد مش متاح ← **تسيب كل اللي ماسكاه** (مثال: Word ماسك حاجة وطلب حاجة Excel ماسكها ← يسيب) |
| **Circular wait** | **آه** | **ترتيب للموارد**، دايمًا اطلب بالترتيب R1 ← R2 ← R3 |

### أنواع موارد بأمثلة

| **Shared / Reusable** (بتفضل موجودة) | **Consumable** (بتخلص بعد الاستخدام) |
|---|---|
| CPU time · RAM · Printers · Hard disk · Network bandwidth · Database connections | Message في queue · Semaphore signal · ورق الطباعة · Tokens · نتيجة instruction في الـ pipeline |

| **Preemptable** (الـ OS ياخدها) | **Non-preemptable** (لازم تستنى لحد ما تتساب) |
|---|---|
| CPU time (context switching) · RAM pages (virtual memory) · Network bandwidth · I/O channel time-slicing | Printer in use · File lock · Semaphore lock · Database transaction lock · Memory allocated to a process |

> [!TIP]
> الموارد الـ **non-preemptable** هي اللي ممكن تعمل **deadlock**، لأن الـ OS **مضطر يستنى**.

### Prevention vs Avoidance

| | **Prevention** | **Avoidance** |
|---|---|---|
| الاستراتيجية | **نمنع شرط** من الأربعة يحصل | **نشيّك على الأمان** قبل ما نوافق |
| إمتى بيتطبق | **قبل** (قواعد التخصيص) | **أثناء** تخصيص الموارد |
| المرونة | **صارمة جدًا** | **أكتر مرونة** |
| الموارد | **ممكن تتهدر** | **استغلال أحسن** |
| الضمان | الـ deadlock **مستحيل يحصل** | الـ deadlock **مش هيحصل لو الخوارزمية اشتغلت صح** |
| العيوب | restrictive · wasteful · low efficiency | لازم **نعرف الاحتياجات مقدمًا** · **أعقد وأغلى** في المتابعة |

### تمرين: اوصف الـ Resource-Allocation Graph

> [!EXAMPLE]
> **الـ graph فيه:**
> - **3 processes**: P1، P2، P3.
> - **4 resources**: R1 (**1 instance**)، R2 (**2 instances**)، R3 (**1 instance**)، R4 (**3 instances**).
>
> **الوصف:**
> - P1 **ماسكة** instance من R2، و**طالبة** instance من R1.
> - P2 **ماسكة** instance من R2 و instance من R1، و**طالبة** instance من R3.
> - P3 **ماسكة** instance من R3.
>
> **هل فيه deadlock؟** لأ: P3 مش طالبة حاجة، فهتخلص وتسيب R3 ← P2 تاخد R3 وتخلص وتسيب R1 و R2 ← P1 تاخد R1 وتخلص. **مفيش cycle**.

### الكود في Python (Deadlock)

```python
resource_a = threading.Lock()
resource_b = threading.Lock()

def thread_function_1():
    with resource_a:                 # Thread 1 locks A first
        print("Thread 1 acquired resource A")
        time.sleep(1)
        print("Thread 1 waiting for resource B")
        with resource_b:             # ...then waits for B
            print("Thread 1 acquired resource B")

def thread_function_2():
    with resource_b:                 # Thread 2 locks B first
        print("Thread 2 acquired resource B")
        time.sleep(1)
        print("Thread 2 waiting for resource A")
        with resource_a:             # ...then waits for A → DEADLOCK
            print("Thread 2 acquired resource A")
```

**الـ output:** "Thread 1 acquired resource A" · "Thread 2 acquired resource B" · "Thread 1 waiting for resource B" · "Thread 2 waiting for resource A" ← **والبرنامج يقف للأبد** (circular wait).

> [!TIP]
> الحل (**circular wait prevention**): خلّي **الاتنين يطلبوا الـ locks بنفس الترتيب** (A الأول وبعدين B).

---

## ✅ خلاصة المحاضرة في 10 نقط

1. **Deadlock**: كل process في المجموعة blocked ومستنية event من process تانية blocked في نفس المجموعة · **مفيش حل efficient**.
2. **Reusable resources** (processors, memory, devices, files): process واحدة في المرة ومابتخلصش · **Consumable** (interrupts, signals, messages): بتتعمل وبتتستهلك.
3. أمثلة: disk D و tape T · طلبات ميموري 200 KB (80+70 ثم 60 و 80) · Receive blocking.
4. **Resource allocation graph**: process = دايرة، resource = مربع، requests و held by · الـ cycle مع instance واحد = deadlock أكيد.
5. شروط الـ possible deadlock: **Mutual exclusion · Hold-and-wait · No preemption** · والـ actual محتاج **+ Circular wait**.
6. **Prevention**: indirect (نمنع الشروط التلاتة) أو direct (نمنع circular wait بـ **linear ordering**) · hold-and-wait ← اطلب كله مرة واحدة.
7. **Avoidance**: قرار ديناميكي ومحتاج معرفة الطلبات المستقبلية · **Process initiation denial** (مش optimal) و **Resource allocation denial = Banker's algorithm**.
8. **Safe state**: فيه sequence واحدة على الأقل مابتوصلش لـ deadlock · الشرط **Cᵢⱼ − Aᵢⱼ ≤ Vⱼ** · المثال: P2 ← P1 ← P3 ← P4.
9. قيود الـ avoidance: max claim مقدمًا · processes independent · عدد موارد ثابت · مفيش خروج وهي ماسكة موارد.
10. **Detection**: وافق كل ما تقدر وشيّك دوريًا · Recovery: abort الكل · rollback لـ checkpoint · abort واحدة واحدة · preempt الموارد.
