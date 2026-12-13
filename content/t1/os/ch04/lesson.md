# الخيوط — Chapter 4: Threads

> [!NOTE]
> في Ch3 اتكلمنا عن الـ **process**. هنا هنقسّم الـ process لأجزاء أصغر بتشتغل مع بعض اسمها **threads**، ونعرف ليه ده مفيد، وإزاي الـ threads بتتربط بالـ kernel (Multithreading Models).

**خريطة المحاضرة:**

1. مقدمة: يعني إيه Thread؟ (Introduction)
2. الأنظمة متعددة الأنوية (Multicore Programming): Concurrency و Parallelism
3. نماذج تعدد الخيوط (Multithreading Models): One-to-One، Many-to-One، Many-to-Many، Two-level
4. فوائد الـ Threads (Benefits)
5. مكتبات الـ Threads (Thread Libraries)
6. من سلايدات الكورس: أمثلة النماذج، Threading Issues (fork/exec، cancellation، signals، pools، thread-specific data، scheduler activations)، و Pthreads و Windows XP و Linux و Java threads

---

## 1. يعني إيه Thread؟ — Introduction

### التعريف

> A **thread** is a **basic unit of CPU utilization**; it comprises a **thread ID**, a **program counter**, a **register set**, and a **stack**.

يعني الـ **Thread** هو **أصغر وحدة بتستخدم الـ CPU**، وكل thread **ليه لوحده**:

| خاص بكل Thread (Own) | مشترك بين الـ Threads في نفس الـ Process (Shared) |
|---|---|
| **Thread ID** | **Code section** |
| **Program counter** | **Data section** |
| **Register set** | **OS resources** زي **open files** و **signals** |
| **Stack** | |

> [!EXAM]
> السؤال المشهور: "أنهي حاجة **مش** مشتركة بين الـ threads؟" والإجابة: **Stack** أو **Registers** أو **Program counter**.
> والمشترك: **code، data، open files، signals**.

### ليه محتاجين Threads؟

> [!EXAMPLE]
> تخيل برنامج **مش قادر يرسم صور وهو بيقرا ضغطات الكيبورد في نفس الوقت**. البرنامج لازم يدّي **كل اهتمامه** للكيبورد، ومش هيقدر يتعامل مع **أكتر من حدث في نفس الوقت**.
>
> **الحل المثالي**: إن **جزئين أو أكتر من البرنامج يتنفذوا في نفس الوقت** بسلاسة (seamless execution)، والـ **Threads** هي اللي بتسمح بده.

### Single-threaded vs Multithreaded Process

![شكل 1: Single-threaded process (thread واحد بـ registers و stack واحد) مقابل Multithreaded process (كل thread ليه registers و stack، وكلهم بيشاركوا code و data و files)](img/os/ch04/p05.webp)

| | **Single-threaded process** | **Multithreaded process** |
|---|---|---|
| عدد الـ threads | واحد | أكتر من واحد |
| code, data, files | مرة واحدة | **مرة واحدة ومشتركة** بين كل الـ threads |
| registers, stack | مجموعة واحدة | **لكل thread مجموعته** |
| يقدر يعمل كذا حاجة مع بعض؟ | لأ | آه |

### أمثلة من الحياة

معظم البرامج على الأجهزة الحديثة **multithreaded**. البرنامج بيتعمل كـ **process واحدة فيها كذا thread**:

| البرنامج | الـ Threads |
|---|---|
| **Web browser** | thread **يعرض** الصور والنص، و thread تاني **يجيب البيانات من الشبكة** |
| **Word processor** | thread **لعرض الجرافيكس**، و thread **للرد على ضغطات الكيبورد**، و thread تالت **للتدقيق الإملائي والنحوي في الخلفية** |

### Multithreaded Server Architecture

![شكل 2: الـ client يبعت request ← الـ server يعمل thread جديد يخدم الطلب ← والـ server يرجع يسمع لطلبات تانية](img/os/ch04/p07.webp)

```mermaid
flowchart LR
    C[client] -- "(1) request" --> S[server]
    S -- "(2) create new thread<br/>to service the request" --> T[thread]
    S -- "(3) resume listening for<br/>additional client requests" --> S
```

> [!TIP]
> الفكرة: الـ server **مبيخدمش الطلب بنفسه**. بيدّيه لـ **thread جديد**، ويرجع على طول **يستقبل طلبات تانية**. كده يقدر يخدم عملاء كتير في نفس الوقت.

- **أنوية أنظمة التشغيل (kernels)** نفسها بقت **multithreaded**: فيه threads كتير شغالة في الـ kernel، وكل واحد بيعمل **مهمة معينة** زي **managing devices** أو **managing memory** أو **interrupt handling**.

---

## 2. البرمجة على الأنوية المتعددة — Multicore Programming

الـ **Multithreaded programming** بيقدّم طريقة **لاستغلال الأنظمة multicore أو multiprocessor بكفاءة أكبر**.

![شكل 3: فوق: Concurrent execution على single-core (الـ threads بتتبادل على نفس الـ core). تحت: Parallelism على multi-core (core 1 بينفذ T1 و T3، و core 2 بينفذ T2 و T4 في نفس الوقت)](img/os/ch04/p09.webp)

| | **Concurrency** (التزامن) | **Parallelism** (التوازي) |
|---|---|---|
| فين؟ | **single-core** | **multi-core** |
| إزاي؟ | الـ threads **بتتبادل** على نفس الـ core بسرعة (T1 ← T2 ← T3 ← T4 ← T1 ...) | الـ threads بتشتغل **فعلًا في نفس اللحظة** على cores مختلفة |
| في الحقيقة | **وهم** إنهم شغالين مع بعض | شغالين مع بعض **بجد** |

> [!IMPORTANT]
> **Concurrency** = أكتر من task **بيتقدموا** (making progress) في نفس الفترة، حتى لو على core واحد.
> **Parallelism** = أكتر من task **بيتنفذوا فعلًا في نفس اللحظة**، وده محتاج **أكتر من core**.
> يعني ممكن يبقى فيه concurrency من غير parallelism، لكن العكس لأ.

---

## 3. نماذج تعدد الخيوط — Multithreading Models

### User Threads و Kernel Threads

دعم الـ threads ممكن يبقى على مستويين:

| | **User threads** | **Kernel threads** |
|---|---|---|
| مدعومة فين؟ | **فوق الـ kernel** (user level) | **مباشرة من الـ OS** |
| مين بيديرها؟ | بتتدار **من غير دعم الـ kernel** (thread library في user space) | الـ **kernel** بيديرها مباشرة |

- في الآخر **لازم يكون فيه علاقة (relationship)** بين الـ user threads والـ kernel threads.
- عندنا **3 نماذج مشهورة**: **One-to-One**، **Many-to-One**، **Many-to-Many** (وكمان **Two-level**).

### 3.1 الواحد لواحد — One-to-One Model

![شكل 4: One-to-One: كل user thread متربط بـ kernel thread خاص بيه](img/os/ch04/p12.webp)

- بيربط **كل user thread بـ kernel thread** (maps each user thread to a kernel thread).
- بيسمح لـ **كذا thread يشتغلوا بالتوازي (in parallel)** على الـ **multiprocessors**.
- **العيب الوحيد (only drawback)**: إن عمل user thread **لازم يصاحبه عمل kernel thread**. ولأن الـ **overhead** بتاع عمل kernel threads ممكن **يتقّل أداء** البرنامج، فمعظم التطبيقات بتاعة النموذج ده **بتحدّد عدد الـ threads** اللي النظام يدعمها (restrict the number of threads supported by the system).
- **أمثلة**: **Linux** وعائلة **Windows**.

### 3.2 الكثير لواحد — Many-to-One Model

![شكل 5: Many-to-One: كذا user thread متربطين بـ kernel thread واحد بس](img/os/ch04/p15.webp)

- بيربط **كذا user thread بـ kernel thread واحد**.
- إدارة الـ threads بتحصل في **user space** بواسطة thread library، فبتبقى **سريعة**.
- **العيوب**:
  - لو thread واحد عمل **blocking system call**، **الـ process كلها تقف**.
  - **thread واحد بس** يقدر يوصل للـ kernel في كل مرة، فـ **مينفعش الـ threads تشتغل بالتوازي على multicore**.

### 3.3 الكثير لكثير — Many-to-Many Model

![شكل 6: Many-to-Many: كذا user thread متربطين بعدد (أقل أو مساوي) من الـ kernel threads](img/os/ch04/p16.webp)

- بيسمح إن **كذا user thread يتربطوا بكذا kernel thread** (many user-level threads mapped to many kernel threads).
- بيسمح للـ OS إنه **يعمل عدد كافي (sufficient number)** من الـ kernel threads.
- بيسمح للمطوّر **يعمل user threads قد ما هو عايز** (as many user threads as he/she wishes).

> [!WARNING]
> **ملحوظة مهمة على السلايد:** السلايد بتاع Many-to-Many كاتب إن المطوّر يقدر يعمل threads قد ما هو عايز، **"it does not result in true concurrency, because the kernel can schedule only one thread at a time"**.
> الجملة دي في الكتاب الأصلي (Silberschatz) بتوصف **Many-to-One**، مش Many-to-Many. في الـ Many-to-One المطوّر يعمل threads قد ما هو عايز، لكن **مفيش true concurrency** لأن الـ kernel بيجدول **thread واحد بس** في المرة.
> أما في الـ **Many-to-Many** فالـ kernel threads **تقدر تشتغل بالتوازي** على multiprocessor.
> **في الامتحان:** لو السؤال جاي بنص السلايد اختار زي ما هو مكتوب. ولو جاي بالمفهوم، اعرف إن **عدم وجود true concurrency = Many-to-One**.

### 3.4 النموذج ثنائي المستوى — Two-level Model

![شكل 7: Two-level: زي Many-to-Many، لكن فيه user thread متربط (bound) بـ kernel thread لوحده](img/os/ch04/p18.webp)

- **زي Many-to-Many**، **بس** بيسمح إن user thread معين يتربط (**bound**) بـ **kernel thread لوحده**.

### مقارنة النماذج

| النموذج | الربط | التوازي على multicore | Blocking call لو thread وقف | ملاحظات |
|---|---|---|---|---|
| **One-to-One** | 1 user ↔ 1 kernel | ✅ | الباقي يكمّل | overhead عالي، وعدد الـ threads محدود · Linux, Windows |
| **Many-to-One** | N user → 1 kernel | ❌ | **الكل يقف** | إدارة سريعة في user space |
| **Many-to-Many** | N user → M kernel (M ≤ N) | ✅ | الباقي يكمّل | مرن، والـ OS يعمل عدد كافي من الـ kernel threads |
| **Two-level** | Many-to-Many + **bound** | ✅ | الباقي يكمّل | thread مهم ياخد kernel thread لوحده |

```mermaid
flowchart TB
    subgraph O2O["One-to-One"]
        u1((u)) --- k1((k))
        u2((u)) --- k2((k))
        u3((u)) --- k3((k))
    end
    subgraph M2O["Many-to-One"]
        a1((u)) --- K((k))
        a2((u)) --- K
        a3((u)) --- K
    end
    subgraph M2M["Many-to-Many"]
        b1((u)) --- X((·))
        b2((u)) --- X
        b3((u)) --- X
        b4((u)) --- X
        X --- c1((k))
        X --- c2((k))
        X --- c3((k))
    end
```

---

## 4. فوائد الـ Threads — Benefits of Threads

| الفائدة | الشرح |
|---|---|
| **Responsiveness** (الاستجابة) | البرنامج **يقدر يكمّل شغل حتى لو جزء منه blocked**، وده **مهم جدًا لواجهات المستخدم** (user interfaces). مثلًا الأبلكيشن ميهنجش وهو بيحمّل حاجة |
| **Resource Sharing** (مشاركة الموارد) | الـ threads **بتشارك موارد الـ process** تلقائيًا، وده **أسهل من shared memory أو message passing** بين processes |
| **Economy** (التوفير) | **أرخص من عمل process جديدة**، والتبديل بين الـ threads (thread switching) **overhead بتاعه أقل من الـ context switching** بين processes |
| **Scalability** (قابلية التوسع) | الـ process تقدر **تستفيد من معمارية الـ multiprocessor** (كل thread على core) |

> [!TIP]
> احفظهم بـ **R-R-E-S**: **R**esponsiveness, **R**esource sharing, **E**conomy, **S**calability.

> [!EXAM]
> - "Threads share resources of process, **easier than shared memory or message passing**" ← **Resource Sharing**
> - "**Cheaper than process creation**, lower overhead than context switching" ← **Economy**
> - "Continued execution if part of process is blocked" ← **Responsiveness**
> - "Take advantage of **multiprocessor architectures**" ← **Scalability**

---

## 5. مكتبات الـ Threads — Thread Libraries

الـ **Thread library** بتوفر للمبرمج **API لعمل وإدارة الـ threads** (creating and managing threads).

**أشهر 3 مكتبات مستخدمة دلوقتي:**

| المكتبة | النظام |
|---|---|
| **POSIX Pthreads** | UNIX, Linux, Mac OS X |
| **Windows** threads | Windows |
| **Java** threads | Java (JVM) |

مثال بسيط بـ Python (زي السكاشن) يوضح فكرة الـ threads:

```python
import threading, time

def download():
    for i in range(3):
        print("downloading...", i)
        time.sleep(1)

def show_ui():
    for i in range(3):
        print("UI still responsive", i)
        time.sleep(1)

t1 = threading.Thread(target=download)
t2 = threading.Thread(target=show_ui)
t1.start(); t2.start()   # the two threads run concurrently
t1.join();  t2.join()    # wait for both to finish
```

> [!NOTE]
> الـ output هيطلع **متداخل** (downloading و UI مع بعض)، وده معناه إن الـ two threads شغالين **concurrently** جوه نفس الـ process. ودي فكرة **Responsiveness**.

---

## 6. حاجات زيادة في سلايدات الكورس (7th edition)

> [!NOTE]
> سلايدات الدرايف الأساسي فيها كمان **Threading Issues** وأمثلة **Pthreads و Windows XP و Linux و Java threads**. دي شرحها.

### 6.1 أمثلة النماذج في السلايدات

| Model | أمثلة |
|---|---|
| **Many-to-One** | **Solaris Green Threads** · **GNU Portable Threads** |
| **One-to-One** | **Windows NT/XP/2000** · **Linux** · **Solaris 9 and later** |
| **Many-to-Many** | **Solaris قبل version 9** · **Windows NT/2000 مع ThreadFiber package** |
| **Two-level** | **IRIX** · **HP-UX** · **Tru64 UNIX** · **Solaris 8 and earlier** |

- **User threads:** الإدارة بتتعمل بـ **user-level threads library**: **POSIX Pthreads** (لازم `pthread.h`)، **Win32 threads** (لازم `windows.h`)، **Java threads**.
- **Kernel threads:** مدعومة من الـ kernel، أمثلة: **Windows XP/2000، Solaris، Linux، Tru64 UNIX، Mac OS X**.

### 6.2 Threading Issues

| Issue | الشرح |
|---|---|
| **Semantics of fork() and exec()** | لو thread عملت `fork()`، **هل الـ process الجديدة تنسخ الـ thread دي بس ولا كل الـ threads؟** |
| **Thread cancellation** | إنهاء thread **قبل ما تخلص** |
| **Signal handling** | توصيل الـ signals للـ thread الصح |
| **Thread pools** | threads جاهزة مستنية شغل |
| **Thread-specific data** | كل thread ليها نسخة خاصة من بيانات معينة |
| **Scheduler activations** | تواصل بين الـ kernel ومكتبة الـ threads |

#### Thread Cancellation — نوعين

| **Asynchronous cancellation** | **Deferred cancellation** |
|---|---|
| بينهي الـ **target thread فورًا** | الـ target thread **بتشيّك بشكل دوري** هل المفروض تتلغي |

#### Signal Handling
- الـ **signals** بتتستخدم في UNIX عشان **تبلّغ الـ process إن حدث معين حصل**.
- الـ **signal handler** بيعالجها: (1) الـ signal **بيتولّد** بسبب حدث ← (2) **بيتوصّل** للـ process ← (3) **بيتعالج**.
- **الاختيارات في الـ multithreaded process:**
  1. يتوصّل للـ thread اللي الـ signal **يخصها**.
  2. يتوصّل لـ **كل** thread في الـ process.
  3. يتوصّل لـ **threads معينة**.
  4. نخصص **thread معينة تستقبل كل الـ signals** بتاعة الـ process.

#### Thread Pools
- نعمل **عدد من الـ threads في pool** مستنيين شغل.
- **المميزات:**
  - خدمة الطلب بـ thread **موجودة** عادةً **أسرع شوية** من إنشاء thread جديدة.
  - بتسمح إن **عدد الـ threads يتحدد بحجم الـ pool** (مايزيدش عن حد معين).

#### Thread-Specific Data
- بتسمح **لكل thread يبقى عندها نسخة خاصة من البيانات**.
- مفيدة لما **مايكونش عندك تحكم في عملية إنشاء الـ threads** (زي لما تستخدم **thread pool**).

#### Scheduler Activations
- نموذجي **M:M و Two-level** محتاجين **تواصل** عشان يحافظوا على **العدد المناسب من الـ kernel threads** المخصصة للتطبيق.
- الـ scheduler activations بتوفر **upcalls**: ميكانيزم تواصل **من الـ kernel لمكتبة الـ threads**.
- التواصل ده بيخلّي التطبيق **يحافظ على العدد الصح من الـ kernel threads**.

### 6.3 Pthreads
- **POSIX standard (IEEE 1003.1c)** API لـ **إنشاء الـ threads ومزامنتها**.
- الـ API بيحدد **سلوك (behavior)** مكتبة الـ threads، أما **التنفيذ (implementation)** فمتروك لمطوّر المكتبة.
- شائع في أنظمة **UNIX** (Solaris، Linux، Mac OS X).

### 6.4 Windows XP Threads
- بيطبّق **one-to-one mapping**.
- كل thread فيها: **thread id** · **register set** · **user stack و kernel stack منفصلين** · **private data storage area**.
- الـ register set والـ stacks والـ private storage area اسمهم **context الـ thread**.
- الـ data structures الأساسية:
  - **ETHREAD** (executive thread block)
  - **KTHREAD** (kernel thread block)
  - **TEB** (thread environment block)

### 6.5 Linux Threads
- Linux بيسميهم **tasks** بدل threads.
- إنشاء الـ thread بيتعمل بـ **`clone()` system call**.
- `clone()` بتسمح للـ **child task يشارك address space** الـ parent task (process).

### 6.6 Java Threads
- الـ Java threads بيديرها الـ **JVM**.
- بتتعمل بطريقتين:
  1. **Extending the Thread class**.
  2. **Implementing the Runnable interface**.
- **Java thread states:** new ← runnable ← (blocked) ← dead.

---

## ✅ خلاصة المحاضرة في 10 نقط

1. الـ **Thread** = basic unit of CPU utilization، وليه: **thread ID, program counter, register set, stack**.
2. الـ threads في نفس الـ process **بيشاركوا**: **code section, data section, OS resources (open files, signals)**.
3. أمثلة: web browser (عرض + تحميل)، و word processor (جرافيكس + كيبورد + spelling)، و multithreaded server.
4. الـ kernels نفسها multithreaded (devices, memory, interrupt handling).
5. **Concurrency** على single-core (تبادل)، و **Parallelism** على multi-core (في نفس اللحظة).
6. **User threads**: فوق الـ kernel ومن غير دعمه · **Kernel threads**: الـ OS بيديرها مباشرة.
7. **One-to-One**: parallel على multiprocessors، والعيب overhead عمل kernel thread، ومثاله Linux و Windows.
8. **Many-to-One**: كذا user ← kernel thread واحد، ومفيش parallelism.
9. **Many-to-Many**: كذا user ← كذا kernel، والـ OS يعمل sufficient kernel threads · **Two-level**: + user thread **bound** لـ kernel thread.
10. الفوائد: **Responsiveness, Resource Sharing, Economy, Scalability** · والمكتبات: **POSIX Pthreads, Windows, Java**.
11. **Threading issues:** fork()/exec() · cancellation (**asynchronous** فورًا / **deferred** بتشيّك) · signals · **thread pools** (أسرع + عدد محدود) · thread-specific data · **scheduler activations (upcalls)** · **Pthreads = IEEE 1003.1c** · **Windows XP = one-to-one** (ETHREAD، KTHREAD، TEB) · **Linux = tasks بـ clone()** · **Java = Thread class أو Runnable**.
