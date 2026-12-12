# تزامن العمليات — Chapter 6: Process Synchronization

> [!NOTE]
> لما كذا process (أو thread) **بيشتغلوا على نفس البيانات المشتركة**، ممكن النتيجة تبوظ. الشابتر ده بيشرح المشكلة (**race condition** و **critical-section problem**) وحلولها: **Peterson's solution**، و **synchronization hardware** (TestAndSet و Swap)، و **semaphores**، و **monitors**، والمشاكل الكلاسيكية (**bounded-buffer، readers-writers، dining philosophers**)، وأمثلة من **Solaris و Windows XP و Linux و Pthreads**، وفي الآخر **atomic transactions**.

---

## 1. الخلفية — Background

- **Concurrent access to shared data** ممكن يسبب **data inconsistency** (بيانات مش متسقة).
- عشان نحافظ على الـ **data consistency** محتاجين آليات تضمن **التنفيذ المنظم** للـ **cooperating processes**.

### مثال الـ Producer–Consumer

عندنا buffer مشترك، ومتغير **`count`** بيبدأ بـ **0**: الـ producer **يزوّده** بعد ما ينتج item، والـ consumer **ينقّصه** بعد ما يستهلك item.

```c
/* Producer */
while (true) {
    /* produce an item in nextProduced */
    while (count == BUFFER_SIZE) ;   // do nothing (buffer full)
    buffer[in] = nextProduced;
    in = (in + 1) % BUFFER_SIZE;
    count++;
}
```

```c
/* Consumer */
while (true) {
    while (count == 0) ;             // do nothing (buffer empty)
    nextConsumed = buffer[out];
    out = (out + 1) % BUFFER_SIZE;
    count--;
    /* consume the item in nextConsumed */
}
```

---

## 2. الـ Race Condition

الجملة `count++` في لغة الآلة بتبقى **3 تعليمات**، وكذلك `count--`:

| `count++` | `count--` |
|---|---|
| register1 = count | register2 = count |
| register1 = register1 + 1 | register2 = register2 − 1 |
| count = register1 | count = register2 |

لو **count = 5** في الأول والتعليمات اتداخلت كده:

| الخطوة | مين | التعليمة | النتيجة |
|---|---|---|---|
| S0 | producer | register1 = count | register1 = 5 |
| S1 | producer | register1 = register1 + 1 | register1 = 6 |
| S2 | consumer | register2 = count | register2 = 5 |
| S3 | consumer | register2 = register2 − 1 | register2 = 4 |
| S4 | producer | count = register1 | **count = 6** |
| S5 | consumer | count = register2 | **count = 4** ❌ |

> [!WARNING]
> القيمة الصح **5** (واحد اتنتج وواحد اتستهلك)، لكن طلعت **4**. السبب إننا سمحنا للـ two processes **يعدّلوا نفس المتغير في نفس الوقت**. ده اسمه **race condition**: النتيجة بتعتمد على **ترتيب التنفيذ**.

---

## 3. حل مشكلة الـ Critical Section

> **Critical section** = الجزء من الكود اللي الـ process **بتغيّر فيه متغيرات مشتركة**.

أي حل لازم يحقق **3 شروط**:

| الشرط | المعنى |
|---|---|
| **1. Mutual Exclusion** | لو Pᵢ جوه الـ critical section بتاعها، **مفيش أي process تانية** تكون جوه الـ critical section بتاعتها |
| **2. Progress** | لو **مفيش حد جوه** الـ critical section وفيه processes عايزة تدخل، اختيار مين يدخل **مايتأجلش للأبد** |
| **3. Bounded Waiting** | لازم يبقى فيه **حد أقصى** لعدد المرات اللي processes تانية تدخل فيها الـ critical section **بعد ما process طلبت تدخل وقبل ما طلبها يتنفذ** |

- بنفترض إن كل process بتتنفذ **بسرعة أكبر من صفر**.
- **مفيش أي افتراض** عن السرعة النسبية للـ N processes.

> [!TIP]
> احفظهم: **M-P-B** = **Mutual exclusion · Progress · Bounded waiting**.

---

## 4. Peterson's Solution

- حل لـ **process اتنين بس** (two-process solution).
- بنفترض إن تعليمات **LOAD و STORE atomic** (مش ممكن تتقاطع).
- الـ two processes بيشاركوا متغيرين:
  - **`int turn`** ← **دور مين** يدخل الـ critical section.
  - **`boolean flag[2]`** ← بيوضح إذا كانت الـ process **جاهزة تدخل**: `flag[i] = true` معناها Pᵢ جاهزة.

```c
/* Algorithm for Process Pi */
do {
    flag[i] = TRUE;               // أنا عايز أدخل
    turn = j;                     // بس هدّي الدور للتاني الأول
    while (flag[j] && turn == j); // استنى لو التاني عايز ودوره
        CRITICAL SECTION
    flag[i] = FALSE;              // خلصت
        REMAINDER SECTION
} while (true);
```

> [!EXAMPLE]
> الفكرة زي اتنين قدام باب: كل واحد يقول "أنا عايز أدخل" (**flag**) وبعدين يقول بأدب "اتفضل إنت" (**turn = j**). اللي آخر واحد قال "اتفضل" هو اللي هيستنى.

---

## 5. Synchronization Hardware

- أنظمة كتير بتوفر **دعم hardware** لكود الـ critical section.
- **Uniprocessors**: ممكن **نقفل الـ interrupts** ← الكود الشغال يتنفذ من غير preemption.
  - لكن ده **غير كفء على الـ multiprocessor**، والأنظمة اللي بتستخدمه **مش scalable**.
- الأجهزة الحديثة بتوفر **تعليمات hardware atomic** خاصة (**Atomic = non-interruptable**):
  - إما **test memory word and set value** ← **TestAndSet**
  - أو **swap contents of two memory words** ← **Swap**

### TestAndSet

```c
boolean TestAndSet(boolean *target) {
    boolean rv = *target;   // رجّع القيمة القديمة
    *target = TRUE;         // وخليها TRUE
    return rv;
}
```

**الحل:** متغير مشترك **`lock` = FALSE** في الأول:

```c
while (true) {
    while (TestAndSet(&lock)) ;   // do nothing
        // critical section
    lock = FALSE;
        // remainder section
}
```

### Swap

```c
void Swap(boolean *a, boolean *b) {
    boolean temp = *a;
    *a = *b;
    *b = temp;
}
```

**الحل:** **`lock` مشترك = FALSE**، وكل process عندها متغير **محلي `key`**:

```c
while (true) {
    key = TRUE;
    while (key == TRUE)
        Swap(&lock, &key);
        // critical section
    lock = FALSE;
        // remainder section
}
```

---

## 6. الـ Semaphores

> **Semaphore** = أداة synchronization **مش محتاجة busy waiting** (في تطبيقها المتطور). عبارة عن **متغير integer (S)** بيتغيّر بعمليتين بس **atomic (indivisible)**: **`wait()`** و **`signal()`** (أصلهم اسمهم **P()** و **V()**). وهي **أبسط** من حلول الـ hardware.

```c
wait(S) {
    while (S <= 0) ;   // no-op
    S--;
}

signal(S) {
    S++;
}
```

### أنواع الـ Semaphore

| النوع | القيم | ملاحظات |
|---|---|---|
| **Counting semaphore** | أي integer (unrestricted domain) | لعدد موارد |
| **Binary semaphore** | **0 أو 1** بس | أبسط في التطبيق، واسمها كمان **mutex locks** |

- ممكن نطبّق **counting semaphore باستخدام binary semaphore**.
- **Mutual exclusion** بالـ semaphore:

```c
Semaphore S;    // initialized to 1
wait(S);
    // Critical Section
signal(S);
```

### تطبيق الـ Semaphore

- لازم نضمن إن **مفيش process اتنين** ينفذوا `wait()` و `signal()` على **نفس الـ semaphore في نفس الوقت**.
- يعني التطبيق نفسه بقى **critical-section problem**، وممكن يبقى فيه **busy waiting** في التطبيق:
  - بس كود التطبيق **قصير**، والـ busy waiting **قليل** لو الـ critical section نادرًا ما بيبقى مشغول.
  - لكن التطبيقات ممكن تقضي **وقت طويل** جوه الـ critical sections، فده **مش حل كويس**.

### تطبيق من غير Busy Waiting

- كل semaphore ليه **waiting queue**. كل عنصر فيها فيه: **value (integer)** و **pointer للعنصر اللي بعده**.
- عمليتين:
  - **block** ← حط الـ process اللي نادت العملية في الـ **waiting queue**.
  - **wakeup** ← شيل process من الـ waiting queue وحطها في الـ **ready queue**.

```c
wait(S) {
    value--;
    if (value < 0) {
        add this process to waiting queue
        block();
    }
}

signal(S) {
    value++;
    if (value <= 0) {
        remove a process P from the waiting queue
        wakeup(P);
    }
}
```

> [!TIP]
> لو **value سالبة**، قيمتها المطلقة = **عدد الـ processes المستنية** على الـ semaphore.

---

## 7. Deadlock و Starvation

> **Deadlock** = process اتنين أو أكتر **مستنيين للأبد** event **مايقدرش يعمله غير واحد من المستنيين نفسهم**.

**مثال:** S و Q اتنين semaphores = 1:

| P0 | P1 |
|---|---|
| wait(S); | wait(Q); |
| wait(Q); ⏳ | wait(S); ⏳ |
| ... | ... |
| signal(S); | signal(Q); |
| signal(Q); | signal(S); |

P0 مسك S ومستني Q، و P1 مسك Q ومستني S ← **deadlock**.

> **Starvation** = **indefinite blocking**: process **ممكن ماتتشالش أبدًا** من الـ semaphore queue اللي متعلقة فيها.

---

## 8. المشاكل الكلاسيكية للـ Synchronization

### 8.1 Bounded-Buffer Problem

- **N buffers**، كل واحد يشيل **item واحد**.
- **`mutex` = 1** (للـ mutual exclusion على الـ buffer).
- **`full` = 0** (عدد الأماكن المليانة).
- **`empty` = N** (عدد الأماكن الفاضية).

| Producer | Consumer |
|---|---|
| // produce an item | wait(full); |
| wait(empty); | wait(mutex); |
| wait(mutex); | // remove an item from buffer |
| // add the item to the buffer | signal(mutex); |
| signal(mutex); | signal(empty); |
| signal(full); | // consume the removed item |

### 8.2 Readers-Writers Problem

- **Data set** مشترك بين processes:
  - **Readers** ← بيقروا بس، **مش بيعدّلوا**.
  - **Writers** ← بيقروا **ويكتبوا**.
- **المشكلة:** نسمح لـ **كذا reader يقروا في نفس الوقت**، لكن **writer واحد بس** يوصل للبيانات في المرة.
- **Shared data:** الـ data set · **`mutex` = 1** · **`wrt` = 1** · **`readcount` = 0**.

```c
/* Writer */
while (true) {
    wait(wrt);
        // writing is performed
    signal(wrt);
}
```

```c
/* Reader */
while (true) {
    wait(mutex);
    readcount++;
    if (readcount == 1) wait(wrt);    // أول reader يقفل على الـ writers
    signal(mutex);
        // reading is performed
    wait(mutex);
    readcount--;
    if (readcount == 0) signal(wrt);  // آخر reader يفتح للـ writers
    signal(mutex);
}
```

> [!NOTE]
> الـ **`mutex`** بيحمي **`readcount`** نفسه، والـ **`wrt`** بيمنع الـ writers طول ما فيه readers.

### 8.3 Dining-Philosophers Problem

![شكل 1: Dining philosophers: 5 فلاسفة حوالين ترابيزة، بينهم 5 chopsticks، وفي النص bowl of rice](img/os/ch06/philosophers.webp)

- **Shared data:** bowl of rice (data set) · **`semaphore chopstick[5]` = 1**.

```c
/* Philosopher i */
while (true) {
    wait(chopstick[i]);
    wait(chopstick[(i + 1) % 5]);
        // eat
    signal(chopstick[i]);
    signal(chopstick[(i + 1) % 5]);
        // think
}
```

> [!WARNING]
> لو **الخمسة جاعوا في نفس اللحظة** وكل واحد مسك الـ chopstick الشمال بتاعه، **محدش هيلاقي اليمين** ← **deadlock**.

---

## 9. مشاكل الـ Semaphores

الاستخدام **الغلط** لعمليات الـ semaphore:
- `signal(mutex) … wait(mutex)` ← بالعكس (يكسر الـ mutual exclusion).
- `wait(mutex) … wait(mutex)` ← (يعمل deadlock).
- **نسيان** `wait(mutex)` أو `signal(mutex)` (أو الاتنين).

وعشان كده ظهرت الـ **monitors**.

---

## 10. الـ Monitors

> **Monitor** = **high-level abstraction** بيوفر طريقة **سهلة وفعالة** للـ synchronization. **Process واحدة بس** ممكن تكون **active جوه الـ monitor** في نفس الوقت.

```
monitor monitor-name {
    // shared variable declarations
    procedure P1 (…) { … }
    …
    procedure Pn (…) { … }
    Initialization code (…) { … }
}
```

![شكل 2: Schematic view of a monitor: entry queue ← shared data + operations + initialization code](img/os/ch06/monitor.webp)

### Condition Variables

```
condition x, y;
```

| العملية | المعنى |
|---|---|
| **`x.wait()`** | الـ process اللي نادتها **تتعلق (suspended)** |
| **`x.signal()`** | **تكمّل process واحدة** (لو فيه) من اللي نادوا `x.wait()` |

![شكل 3: Monitor with condition variables: لكل condition (x, y) queue خاصة بالـ processes المستنية](img/os/ch06/monitor-cv.webp)

### حل الـ Dining Philosophers بالـ Monitor

```c
monitor DP {
    enum { THINKING, HUNGRY, EATING } state[5];
    condition self[5];

    void pickup(int i) {
        state[i] = HUNGRY;
        test(i);
        if (state[i] != EATING) self[i].wait;
    }

    void putdown(int i) {
        state[i] = THINKING;
        test((i + 4) % 5);   // test left neighbor
        test((i + 1) % 5);   // test right neighbor
    }

    void test(int i) {
        if ((state[(i + 4) % 5] != EATING) &&
            (state[i] == HUNGRY) &&
            (state[(i + 1) % 5] != EATING)) {
            state[i] = EATING;
            self[i].signal();
        }
    }

    initialization_code() {
        for (int i = 0; i < 5; i++) state[i] = THINKING;
    }
}
```

كل فيلسوف i بينادي: **`dp.pickup(i)` ← EAT ← `dp.putdown(i)`**.

> [!TIP]
> الفيلسوف **مش بياكل غير لو الجارين (الشمال واليمين) مش بياكلوا**، فبياخد الـ chopsticks الاتنين مع بعض، وده **بيمنع الـ deadlock**.

### تطبيق الـ Monitor بالـ Semaphores

**المتغيرات:** `semaphore mutex` (= 1) · `semaphore next` (= 0) · `int next-count = 0`.

كل procedure F بتتبدل بـ:

```c
wait(mutex);
    … body of F …
if (next-count > 0) signal(next);
else signal(mutex);
```

← وكده الـ **mutual exclusion جوه الـ monitor مضمون**.

**لكل condition variable x:** `semaphore x-sem` (= 0) · `int x-count = 0`.

```c
/* x.wait */
x-count++;
if (next-count > 0) signal(next);
else signal(mutex);
wait(x-sem);
x-count--;
```

```c
/* x.signal */
if (x-count > 0) {
    next-count++;
    signal(x-sem);
    wait(next);
    next-count--;
}
```

---

## 11. أمثلة من أنظمة التشغيل

| النظام | آليات الـ Synchronization |
|---|---|
| **Solaris** | locks متنوعة (multitasking, multithreading بما فيها real-time, multiprocessing) · **adaptive mutexes** للأكواد **القصيرة** · **condition variables** و **readers-writers locks** للأكواد **الطويلة** · **turnstiles** لترتيب الـ threads المستنية |
| **Windows XP** | **interrupt masks** على الـ **uniprocessor** · **spinlocks** على الـ **multiprocessor** · **dispatcher objects** (تشتغل كـ mutexes أو semaphores، وكمان **events** زي الـ condition variable) |
| **Linux** | **بيقفل الـ interrupts** للـ critical sections القصيرة · بيوفر **semaphores** و **spin locks** |
| **Pthreads** | API **OS-independent**: **mutex locks** و **condition variables** · امتدادات non-portable: **read-write locks** و **spin locks** |

---

## 12. الـ Atomic Transactions

### System Model

- بتضمن إن العمليات تحصل **كوحدة منطقية واحدة**: **كلها أو ولا حاجة**.
- مرتبطة بمجال **قواعد البيانات**.
- التحدي: ضمان الـ **atomicity** رغم **أعطال النظام**.
- **Transaction** = مجموعة تعليمات بتعمل **وظيفة منطقية واحدة**:
  - سلسلة عمليات **read و write** (على الـ stable storage – disk).
  - بتنتهي بـ **commit** (نجحت) أو **abort** (فشلت).
  - الـ **aborted transaction** لازم يحصلها **rollback** عشان نلغي أي تغيير عملته.

### أنواع وسائط التخزين

| النوع | المعنى | مثال |
|---|---|---|
| **Volatile** | المعلومات **مش بتعيش** بعد الـ crash | main memory, cache |
| **Nonvolatile** | المعلومات **غالبًا بتعيش** بعد الـ crash | disk, tape |
| **Stable** | المعلومات **عمرها ما بتضيع** | مش ممكن فعليًا، فبنقرّبها بالـ **replication** أو **RAID** |

### Log-Based Recovery

- بنسجّل على الـ **stable storage** معلومات عن **كل تعديل** عملته الـ transaction.
- الأشهر: **write-ahead logging**. كل log record بيوصف عملية write واحدة وفيه:
  - **Transaction name · Data item name · Old value · New value**
- **`<Ti starts>`** بيتكتب لما Tᵢ تبدأ، و **`<Ti commits>`** لما تعمل commit.
- الـ **log entry لازم يوصل للـ stable storage قبل** ما العملية على البيانات تحصل.

**الـ Recovery Algorithm:**
- **Undo(Tᵢ)** ← يرجّع **القيم القديمة** لكل البيانات اللي Tᵢ عدّلتها.
- **Redo(Tᵢ)** ← يحط **القيم الجديدة** لكل بيانات Tᵢ.
- الاتنين لازم يكونوا **idempotent** (تنفيذهم كذا مرة = تنفيذهم مرة واحدة).

| اللي في الـ log | الإجراء |
|---|---|
| `<Ti starts>` **من غير** `<Ti commits>` | **undo(Tᵢ)** |
| `<Ti starts>` **و** `<Ti commits>` | **redo(Tᵢ)** |

### Checkpoints

الـ log ممكن يطول والـ recovery ياخد وقت، فالـ **checkpoints بتقصّر الـ log ووقت الـ recovery**:
1. اكتب **كل الـ log records** اللي في الـ volatile storage على الـ stable storage.
2. اكتب **كل البيانات المعدّلة** من الـ volatile للـ stable storage.
3. اكتب record **`<checkpoint>`** في الـ log.

← الـ recovery بقى بيشمل بس الـ Tᵢ اللي **بدأت قبل آخر checkpoint** وكل الـ transactions اللي بعدها.

### Concurrent Transactions و Serializability

- التنفيذ المتزامن لازم يكون **مكافئ للتنفيذ المتسلسل** ← **serializability**.
- ممكن ننفذ كل الـ transactions جوه critical section، بس ده **غير كفء ومقيِّد جدًا**.
- **Concurrency-control algorithms** بتوفر الـ serializability.
- **Schedule** = تسلسل التنفيذ · **Serial schedule** = الـ transactions بتتنفذ ورا بعض atomically.
- لـ **N transactions** فيه **N! serial schedules** صحيحة.

![شكل 4: Schedule 1 (serial): T0 يعمل read/write على A و B كلهم، وبعدين T1](img/os/ch06/schedule1.webp)

- **Nonserial schedule** بيسمح بتداخل التنفيذ (ومش لازم يبقى غلط).
- عمليتين Oᵢ و Oⱼ **يتعارضوا (conflict)** لو بيوصلوا **لنفس الـ data item** و **واحدة منهم على الأقل write**.
- لو Oᵢ و Oⱼ ورا بعض ومن transactions مختلفة و **مش متعارضين** ← نقدر **نبدّلهم** والـ schedule يفضل مكافئ.
- لو S ممكن يتحول لـ serial schedule بتبديل عمليات مش متعارضة ← S **conflict serializable**.

![شكل 5: Schedule 2 (concurrent serializable): T0 على A ← T1 على A ← T0 على B ← T1 على B](img/os/ch06/schedule2.webp)

### Locking Protocol

- نربط **lock بكل data item**:
  - **Shared (S)** ← Tᵢ **تقرا** Q بس **ماتكتبش**.
  - **Exclusive (X)** ← Tᵢ **تقرا وتكتب** Q.
- كل transaction لازم تاخد الـ lock المناسب؛ لو الـ lock مع حد تاني ممكن **تستنى** (زي الـ readers-writers).

**Two-Phase Locking Protocol (2PL):**
- بيضمن **conflict serializability** بشكل عام.
- كل transaction بتطلب الـ locks على **مرحلتين**:
  - **Growing** ← بتاخد locks بس.
  - **Shrinking** ← بتسيب locks بس.
- **مش بيمنع الـ deadlock**.

### Timestamp-based Protocols

- بنحدد **ترتيب الـ transactions مقدمًا** (timestamp-ordering).
- كل Tᵢ بتاخد **TS(Tᵢ)** قبل ما تبدأ: **TS(Tᵢ) < TS(Tⱼ)** لو Tᵢ دخلت قبل Tⱼ (من الـ system clock أو logical counter).
- لكل data item Q:
  - **W-timestamp(Q)** = أكبر timestamp لـ transaction عملت **write(Q)** بنجاح.
  - **R-timestamp(Q)** = أكبر timestamp لـ **read(Q)** ناجحة.

| العملية | الشرط | النتيجة |
|---|---|---|
| **read(Q)** | TS(Tᵢ) **<** W-timestamp(Q) | **rejected و rollback** (عايزة تقرا قيمة اتكتب فوقها) |
| **read(Q)** | TS(Tᵢ) **≥** W-timestamp(Q) | تتنفذ، و R-timestamp(Q) = max(R-timestamp(Q), TS(Tᵢ)) |
| **write(Q)** | TS(Tᵢ) **<** R-timestamp(Q) | **rejected و rollback** (القيمة كانت مطلوبة قبل كده) |
| **write(Q)** | TS(Tᵢ) **<** W-timestamp(Q) | **rejected و rollback** (بتكتب قيمة قديمة obsolete) |
| **write(Q)** | غير كده | تتنفذ |

- أي transaction بيحصلها rollback بتاخد **timestamp جديد** وتبدأ من الأول.
- الخوارزمية بتضمن **conflict serializability** و **freedom from deadlock**.

![شكل 6: Schedule possible under timestamp protocol: T2 يقرا B ← T3 يقرا ويكتب B ← T2 يقرا A ← T3 يقرا ويكتب A](img/os/ch06/ts-schedule.webp)

---

## ✅ خلاصة المحاضرة في 10 نقط

1. **Concurrent access** للبيانات المشتركة ← **data inconsistency**؛ ومثال `count++`/`count--` بيوضح الـ **race condition** (5 بقت 4 أو 6).
2. حل الـ critical section لازم يحقق: **Mutual exclusion · Progress · Bounded waiting**.
3. **Peterson's solution**: لـ process اتنين، بمتغيرين **`turn`** و **`flag[2]`**، وبيفترض إن LOAD/STORE atomic.
4. الـ **hardware**: قفل الـ interrupts (uniprocessor بس) أو تعليمات **atomic**: **TestAndSet** و **Swap**.
5. **Semaphore**: integer بعمليتين atomic **wait (P)** و **signal (V)** · **counting** vs **binary (mutex lock)** · التطبيق من غير busy waiting بـ **waiting queue + block/wakeup**.
6. **Deadlock**: كل واحد مستني event من التاني · **Starvation**: indefinite blocking.
7. المشاكل الكلاسيكية: **Bounded-buffer** (mutex = 1، full = 0، empty = N) · **Readers-writers** (mutex = 1، wrt = 1، readcount = 0) · **Dining philosophers** (chopstick[5] = 1).
8. **Monitor**: high-level abstraction، **process واحدة active جواه** · **condition variables** بـ `x.wait()` و `x.signal()`.
9. **Solaris**: adaptive mutexes و turnstiles · **Windows XP**: interrupt masks و spinlocks و dispatcher objects · **Linux**: disable interrupts و semaphores و spin locks · **Pthreads**: mutex locks و condition variables.
10. **Atomic transactions**: commit/abort/rollback · **write-ahead logging** (undo/redo idempotent) · **checkpoints** · **serializability** · **2PL** (growing/shrinking، مش بيمنع deadlock) · **timestamp ordering** (بيمنع deadlock).
