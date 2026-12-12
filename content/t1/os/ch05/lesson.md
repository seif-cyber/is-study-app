# جدولة المعالج — Chapter 5: CPU Scheduling

> [!NOTE]
> الشابتر ده بيجاوب على سؤال واحد: **لما يكون فيه كذا process جاهزين، مين ياخد الـ CPU الأول؟** هنشوف الـ **CPU–I/O burst cycle**، والـ **CPU scheduler** والـ **dispatcher**، ومعايير المقارنة (**scheduling criteria**)، والخوارزميات: **FCFS، SJF/SRTF، Priority، Round Robin، Multilevel Queue، Multilevel Feedback Queue**، وبعدين **multiprocessor** و **real-time** و **thread scheduling**، وأمثلة من **Solaris و Windows XP و Linux و Java**، وطرق **تقييم الخوارزميات**.

---

## 1. مفاهيم أساسية — Basic Concepts

- الهدف: **Maximum CPU utilization**، وده بيتحقق بالـ **multiprogramming** (لما process تستنى I/O، نشغّل غيرها بدل ما الـ CPU يقعد فاضي).
- **CPU–I/O Burst Cycle**: تنفيذ أي process عبارة عن **دورة**: شوية تنفيذ على الـ CPU (**CPU burst**)، وبعدين انتظار I/O (**I/O burst**)، وهكذا.

![شكل 1: Alternating sequence: CPU burst (load, add, read) ← I/O burst (wait for I/O) ← CPU burst ← I/O burst ...](img/os/ch05/bursts.webp)

- **CPU burst distribution**: لو رسمنا histogram لأطوال الـ CPU bursts، هنلاقي إن معظمها **قصيرة** وعدد قليل بس **طويل**.

![شكل 2: Histogram of CPU-burst times: عدد كبير جدًا من الـ bursts القصيرة، وعدد قليل من الطويلة](img/os/ch05/histogram.webp)

> [!TIP]
> process معظم شغلها I/O اسمها **I/O-bound** (bursts قصيرة كتير)، و process معظم شغلها حسابات اسمها **CPU-bound** (bursts طويلة قليلة).

---

## 2. الـ CPU Scheduler

> **CPU Scheduler (short-term scheduler)** = بيختار process من الـ processes اللي **في الميموري وجاهزة للتنفيذ (ready queue)**، ويدّيها الـ CPU.

قرارات الـ scheduling ممكن تحصل لما الـ process:

| # | الحالة | النوع |
|---|---|---|
| 1 | تتحول من **running → waiting** (مثلًا طلبت I/O) | **nonpreemptive** |
| 2 | تتحول من **running → ready** (مثلًا جه interrupt) | preemptive |
| 3 | تتحول من **waiting → ready** (خلّصت I/O) | preemptive |
| 4 | **Terminates** | **nonpreemptive** |

- الـ scheduling في الحالتين **1 و 4** بس = **nonpreemptive** (الـ process هي اللي بتسيب الـ CPU بمزاجها).
- أي scheduling تاني = **preemptive** (الـ OS ممكن ياخد منها الـ CPU غصب عنها).

---

## 3. الـ Dispatcher

> **Dispatcher** = الـ module اللي **بيدّي التحكم في الـ CPU** للـ process اللي الـ short-term scheduler اختارها.

وده بيشمل:
1. **Switching context** (تبديل الـ context).
2. **Switching to user mode**.
3. **Jumping** للمكان الصح في برنامج المستخدم عشان يكمّل منه.

> **Dispatch latency** = الوقت اللي الـ dispatcher بياخده عشان **يوقف process ويشغّل process تانية**. لازم يكون **أقل ما يمكن**.

![شكل 3: Dispatch latency: من الـ event لحد الـ response فيه interrupt processing ← dispatch latency (conflicts + dispatch) ← تنفيذ الـ real-time process](img/os/ch05/dispatch-latency.webp)

---

## 4. معايير الجدولة — Scheduling Criteria

| المعيار | المعنى | عايزينه |
|---|---|---|
| **CPU utilization** | نخلي الـ CPU **مشغول** أكتر وقت ممكن | **Max** |
| **Throughput** | **عدد الـ processes اللي بتخلص** في وحدة الزمن | **Max** |
| **Turnaround time** | الوقت الكلي لتنفيذ process معينة (من وصولها لحد ما تخلص) | **Min** |
| **Waiting time** | الوقت اللي الـ process قعدته **مستنية في الـ ready queue** | **Min** |
| **Response time** | من لحظة ما الطلب اتبعت لحد **أول response** (مش الـ output كله) — مهم في الـ **time-sharing** | **Min** |

> [!IMPORTANT]
> **Optimization criteria**: Max CPU utilization · Max throughput · Min turnaround · Min waiting · Min response.
> قوانين مهمة للمسائل:
> - **Turnaround = Completion time − Arrival time**
> - **Waiting = Turnaround − Burst time**

---

## 5. First-Come, First-Served (FCFS)

> اللي ييجي الأول **يتخدم الأول**. **Nonpreemptive**. أبسط خوارزمية (FIFO queue).

**مثال:** P1 = 24، P2 = 3، P3 = 3 (كلهم وصلوا عند 0).

**الحالة 1 — الترتيب P1, P2, P3:**

```
| P1                      | P2 | P3 |
0                         24   27   30
```

- Waiting: P1 = 0، P2 = 24، P3 = 27
- **Average waiting = (0 + 24 + 27) / 3 = 17**

**الحالة 2 — الترتيب P2, P3, P1:**

```
| P2 | P3 | P1                      |
0    3    6                         30
```

- Waiting: P1 = 6، P2 = 0، P3 = 3
- **Average waiting = (6 + 0 + 3) / 3 = 3** ← أحسن بكتير!

> [!WARNING]
> **Convoy effect**: لما process **قصيرة** تقعد ورا process **طويلة**، كل الـ processes الصغيرة بتستنى كتير. وده عيب الـ FCFS الأساسي.

---

## 6. Shortest-Job-First (SJF)

> بنربط كل process بـ **طول الـ CPU burst الجاي بتاعها**، ونشغّل **الأقصر الأول**.

نوعين:
- **Nonpreemptive**: لما الـ CPU يتدّى لـ process، **مايتاخدش منها** لحد ما تخلص الـ burst بتاعها.
- **Preemptive**: لو وصلت process جديدة الـ burst بتاعها **أقل من الوقت المتبقي** للـ process الشغالة، نوقف الشغالة. اسمه **Shortest-Remaining-Time-First (SRTF)**.

> [!IMPORTANT]
> **SJF is optimal**: بيدّي **أقل average waiting time** لأي مجموعة processes.

### مثال — Non-Preemptive SJF

| Process | Arrival | Burst |
|---|---|---|
| P1 | 0 | 7 |
| P2 | 2 | 4 |
| P3 | 4 | 1 |
| P4 | 5 | 4 |

```
| P1          | P3 | P2      | P4      |
0             7    8         12        16
```

- عند 0 مفيش غير P1، فتشتغل لحد 7 (nonpreemptive).
- عند 7: الجاهزين P2(4)، P3(1)، P4(4) ← P3 الأقصر، وبعدها P2 (وصلت قبل P4).
- Waiting: P1 = 0، P2 = 8 − 2 = 6، P3 = 7 − 4 = 3، P4 = 12 − 5 = 7
- **Average waiting = (0 + 6 + 3 + 7) / 4 = 4**

### مثال — Preemptive SJF (SRTF)

```
| P1 | P2 | P3 | P2 | P4      | P1        |
0    2    4    5    7         11          16
```

- عند 2: P2 (4) أقل من المتبقي لـ P1 (5) ← preempt.
- عند 4: P3 (1) أقل من المتبقي لـ P2 (2) ← preempt.
- عند 5: P3 خلصت، P2 متبقي 2 (الأقل) ← تكمّل لحد 7، وبعدها P4 (4) وبعدها P1 (5).
- Waiting: P1 = 16 − 0 − 7 = **9**، P2 = 7 − 2 − 4 = **1**، P3 = **0**، P4 = 11 − 5 − 4 = **2**
- **Average waiting = (9 + 1 + 0 + 2) / 4 = 3**

### تقدير طول الـ CPU burst الجاي

المشكلة إننا **مش عارفين** طول الـ burst الجاي، فلازم **نقدّره** من الـ bursts اللي فاتت باستخدام **exponential averaging**:

> **τₙ₊₁ = α·tₙ + (1 − α)·τₙ**
> - **tₙ** = الطول **الفعلي** للـ burst رقم n
> - **τₙ₊₁** = القيمة **المتوقعة** للـ burst الجاي
> - **0 ≤ α ≤ 1** (غالبًا α = ½)

![شكل 4: Prediction of the next CPU burst بـ α = ½ و τ₀ = 10: الـ bursts الفعلية 6, 4, 6, 4, 13, 13, 13 والتوقعات 10, 8, 6, 6, 5, 9, 11, 12](img/os/ch05/prediction.webp)

| α | المعنى |
|---|---|
| **α = 0** | τₙ₊₁ = τₙ ← **التاريخ القريب مالوش أي تأثير** |
| **α = 1** | τₙ₊₁ = tₙ ← **آخر burst فعلي بس هو اللي بيتحسب** |

لو فكّينا المعادلة: τₙ₊₁ = α·tₙ + (1−α)·α·tₙ₋₁ + … + (1−α)ʲ·α·tₙ₋ⱼ + … + (1−α)ⁿ⁺¹·τ₀
وبما إن α و (1−α) أقل من أو يساوي 1، **كل حد وزنه أقل من اللي قبله** (الماضي البعيد تأثيره بيقل).

---

## 7. Priority Scheduling

- كل process ليها **priority number (integer)**، والـ CPU بيروح للـ process اللي **أعلى priority**.
- عادةً **أصغر رقم = أعلى priority**.
- ممكن تكون **preemptive** أو **nonpreemptive**.
- **SJF هي نوع من الـ priority scheduling** والـ priority فيها = **طول الـ CPU burst المتوقع**.

> [!WARNING]
> **Problem: Starvation** — process الـ priority بتاعها قليلة **ممكن ماتتنفذش أبدًا**.
> **Solution: Aging** — مع مرور الوقت **نزوّد الـ priority** بتاعة الـ process اللي مستنية.

---

## 8. Round Robin (RR)

- كل process بتاخد وحدة صغيرة من وقت الـ CPU اسمها **time quantum (q)**، عادةً **10–100 milliseconds**.
- بعد ما الـ q يخلص، الـ process **بتتوقف (preempted)** وتروح **آخر الـ ready queue**.
- لو فيه **n** processes والـ quantum = **q**: كل process بتاخد **1/n** من وقت الـ CPU على دفعات كل دفعة **q على الأكثر**، و**مفيش process بتستنى أكتر من (n − 1)·q**.

**الأداء:**
- **q كبير** ← بيبقى زي **FIFO (FCFS)**.
- **q صغير** ← لازم q يكون **كبير بالنسبة لوقت الـ context switch**، وإلا الـ **overhead** يبقى عالي جدًا.

![شكل 5: Time quantum و context switch: process وقتها 10؛ بـ q = 12 مفيش switch، بـ q = 6 فيه switch واحد، بـ q = 1 فيه 9 switches](img/os/ch05/quantum.webp)

### مثال — RR بـ q = 20

| Process | Burst |
|---|---|
| P1 | 53 |
| P2 | 17 |
| P3 | 68 |
| P4 | 24 |

```
| P1 | P2 | P3 | P4 | P1 | P3 | P4 | P1 | P3 | P3 |
0    20   37   57   77   97   117  121  134  154  162
```

| Process | Completion | Turnaround | Waiting |
|---|---|---|---|
| P1 | 134 | 134 | 134 − 53 = 81 |
| P2 | 37 | 37 | 37 − 17 = 20 |
| P3 | 162 | 162 | 162 − 68 = 94 |
| P4 | 121 | 121 | 121 − 24 = 97 |

- Average waiting = 292 / 4 = **73**

> [!NOTE]
> الـ RR عادةً **average turnaround أعلى من SJF**، لكن **response أحسن**.

![شكل 6: Turnaround time بيتغير مع الـ time quantum: average turnaround مش بيتحسن دايمًا لما q يكبر](img/os/ch05/turnaround.webp)

---

## 9. Multilevel Queue

- الـ ready queue **بتتقسم لكذا queue منفصلة**، مثلًا:
  - **foreground (interactive)**
  - **background (batch)**
- **كل queue ليها خوارزمية خاصة بيها**: foreground ← **RR**، background ← **FCFS**.
- ولازم يبقى فيه **scheduling بين الـ queues نفسها**:
  - **Fixed priority scheduling**: نخدم كل اللي في الـ foreground الأول وبعدين الـ background ← **احتمال starvation**.
  - **Time slice**: كل queue تاخد نسبة من وقت الـ CPU، مثلًا **80% للـ foreground بـ RR** و **20% للـ background بـ FCFS**.

![شكل 7: Multilevel queue scheduling: من highest priority لـ lowest: system ← interactive ← interactive editing ← batch ← student processes](img/os/ch05/mlq.webp)

---

## 10. Multilevel Feedback Queue

> زي الـ multilevel queue، لكن **الـ process تقدر تتنقل بين الـ queues**، وبكده نقدر نطبّق الـ **aging**.

الـ scheduler بيتعرّف بالـ **parameters** دي:
1. **عدد الـ queues**.
2. **خوارزمية الـ scheduling** لكل queue.
3. طريقة تحديد إمتى **نرقّي (upgrade)** process.
4. طريقة تحديد إمتى **ننزّل (demote)** process.
5. طريقة تحديد **أنهي queue** الـ process تدخلها لما تحتاج خدمة.

### مثال — 3 queues

- **Q0** – RR بـ quantum **8 ms**
- **Q1** – RR بـ quantum **16 ms**
- **Q2** – **FCFS**

**الجدولة:**
- أي job جديد بيدخل **Q0** (بتتخدم FCFS). لما تاخد الـ CPU بتاخد **8 ms**؛ لو **ماخلصتش** تتنقل لـ **Q1**.
- في **Q1** بتاخد **16 ms** زيادة؛ لو لسه **ماخلصتش** تتوقف وتتنقل لـ **Q2**.

![شكل 8: Multilevel feedback queues: quantum = 8 ← لو ماخلصتش quantum = 16 ← لو ماخلصتش FCFS](img/os/ch05/mlfq.webp)

---

## 11. Multiple-Processor Scheduling

- الـ CPU scheduling بيبقى **أعقد** لما يكون فيه **كذا CPU**.
- **Homogeneous processors**: الـ processors جوه الـ multiprocessor **متشابهة**.
- **Load sharing**: توزيع الحِمل على الـ processors.
- **Asymmetric multiprocessing**: **processor واحد بس** هو اللي بيوصل للـ system data structures، وده بيقلل الحاجة لـ **data sharing**.

---

## 12. Real-Time Scheduling

| النوع | المعنى |
|---|---|
| **Hard real-time** | لازم المهمة الحرجة **تخلص في وقت مضمون (guaranteed)** |
| **Soft real-time** | الـ processes الحرجة بتاخد **priority أعلى** من غيرها (من غير ضمان وقت) |

---

## 13. Thread Scheduling

| النوع | مين بيقرر |
|---|---|
| **Local scheduling** | **مكتبة الـ threads** بتقرر أنهي thread تتحط على **LWP** متاح |
| **Global scheduling** | **الـ kernel** بيقرر أنهي **kernel thread** يشتغل بعد كده |

### Pthread Scheduling API

```c
pthread_attr_init(&attr);                              /* default attributes */
pthread_attr_setscope(&attr, PTHREAD_SCOPE_SYSTEM);    /* PROCESS or SYSTEM */
pthread_attr_setschedpolicy(&attr, SCHED_OTHER);       /* FIFO, RT, or OTHER */
for (i = 0; i < NUM_THREADS; i++)
    pthread_create(&tid[i], &attr, runner, NULL);
for (i = 0; i < NUM_THREADS; i++)
    pthread_join(tid[i], NULL);
```

- **setscope**: `PTHREAD_SCOPE_PROCESS` (local) أو `PTHREAD_SCOPE_SYSTEM` (global).
- **setschedpolicy**: `SCHED_FIFO` أو `SCHED_RR` أو `SCHED_OTHER`.

---

## 14. أمثلة من أنظمة التشغيل

**Solaris 2** و **Windows XP**: priority-based، بجداول priorities و dispatch tables.

### Linux Scheduling

فيه خوارزميتين: **time-sharing** و **real-time**.

**Time-sharing:**
- **Prioritized credit-based**: الـ process اللي معاها **أكتر credits** تشتغل الأول.
- الـ credit **بيتخصم** مع كل **timer interrupt**.
- لما الـ credit = 0، نختار process تانية.
- لما **كل** الـ processes يبقى الـ credit بتاعها 0 ← **recrediting** (على أساس الـ priority والتاريخ).

**Real-time:**
- **Soft real-time**.
- **POSIX.1b compliant** – فيه class اتنين: **FCFS** و **RR**.
- الـ process اللي **أعلى priority دايمًا بتشتغل الأول**.

---

## 15. Java Thread Scheduling

- الـ **JVM** بتستخدم خوارزمية **preemptive, priority-based**.
- لو فيه كذا thread بنفس الـ priority ← **FIFO queue**.
- الـ JVM بتشغّل thread لما:
  1. الـ thread الشغال **يخرج من الـ Runnable state**.
  2. thread **أعلى priority** يدخل الـ Runnable state.
- **ملحوظة:** الـ JVM **مش بتحدد** إذا كانت الـ threads بتتقسم time-slices ولا لأ، فممكن نستخدم **`Thread.yield()`** عشان نسيب التحكم لـ thread تاني **بنفس الـ priority**.

| Priority | المعنى |
|---|---|
| `Thread.MIN_PRIORITY` | أقل priority |
| `Thread.MAX_PRIORITY` | أعلى priority |
| `Thread.NORM_PRIORITY` | الـ default |

ونغيّرها بـ `setPriority(Thread.NORM_PRIORITY + 2);`

---

## 16. تقييم الخوارزميات — Algorithm Evaluation

| الطريقة | الفكرة |
|---|---|
| **Deterministic modeling** | ناخد **workload محدد مسبقًا** ونحسب أداء كل خوارزمية عليه (زي الأمثلة اللي فوق) |
| **Queueing models** | نماذج رياضية للـ queues والتوزيعات |
| **Implementation** | نطبّق الخوارزمية فعلًا ونقيس |

---

## ✅ خلاصة المحاضرة في 10 نقط

1. الهدف **max CPU utilization** بالـ multiprogramming، والتنفيذ دورة **CPU burst ↔ I/O burst**.
2. الـ **CPU scheduler** بيختار من الـ ready queue؛ الحالات **1 (running→waiting) و 4 (terminate)** = **nonpreemptive**، والباقي **preemptive**.
3. الـ **Dispatcher**: context switch + user mode + jump؛ و **dispatch latency** = وقت إيقاف process وتشغيل التانية.
4. المعايير: **Max** CPU utilization و throughput · **Min** turnaround و waiting و response.
5. **FCFS**: بسيطة و nonpreemptive، وعيبها **convoy effect**.
6. **SJF** = **optimal** (أقل average waiting)؛ preemptive منها اسمها **SRTF**؛ وطول الـ burst بيتقدّر بـ **exponential averaging** τₙ₊₁ = α·tₙ + (1−α)·τₙ.
7. **Priority**: أصغر رقم = أعلى priority، والمشكلة **starvation** والحل **aging**.
8. **RR**: time quantum (10–100 ms)، مفيش process تستنى أكتر من **(n−1)q**؛ q كبير = FIFO، q صغير = overhead عالي.
9. **Multilevel queue**: queues ثابتة (foreground RR / background FCFS)؛ **Multilevel feedback queue**: الـ process **تتنقل** بين الـ queues (Q0 = 8ms، Q1 = 16ms، Q2 = FCFS).
10. **Hard vs Soft real-time** · **Local (LWP) vs Global (kernel)** thread scheduling · Linux **credit-based** · JVM **preemptive priority-based** · التقييم: **deterministic، queueing، implementation**.
