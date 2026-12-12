## ⚡ ملخص Ch6: Process Synchronization

- **Concurrent access** لبيانات مشتركة ← **data inconsistency** · مثال `count++` و `count--` (3 تعليمات لكل واحدة) ← **race condition** (5 تبقى 4 أو 6).
- **Critical section** = الكود اللي بيعدّل متغيرات مشتركة · الشروط: **Mutual exclusion · Progress · Bounded waiting**.
- **Peterson**: لـ **process اتنين** · `turn` (دور مين) + `flag[2]` (مين جاهز) · LOAD/STORE atomic.
- **Hardware**: قفل الـ interrupts (uniprocessor بس، مش scalable) · تعليمات **atomic**: **TestAndSet** (رجّع القديم وخليه TRUE) و **Swap** (lock مشترك + key محلي).
- **Semaphore** S: integer · **wait (P)** و **signal (V)** atomic · **Counting** (أي قيمة) vs **Binary = mutex lock** (0/1) · mutual exclusion: S = 1.
- تطبيق من غير busy waiting: **waiting queue** + **block** (← waiting queue) و **wakeup** (← ready queue).
- **Deadlock**: كل واحد مستني event من التاني (wait(S) wait(Q) / wait(Q) wait(S)) · **Starvation** = indefinite blocking.

| المشكلة | الـ Semaphores |
|---|---|
| **Bounded-buffer** | mutex = 1 · full = 0 · empty = N |
| **Readers-writers** | mutex = 1 · wrt = 1 · readcount = 0 (أول reader يقفل wrt وآخر واحد يفتحه) |
| **Dining philosophers** | chopstick[5] = 1 (الكل جعان مع بعض ← deadlock) |

- مشاكل الـ semaphores: signal قبل wait · wait مرتين · نسيان واحدة منهم.
- **Monitor**: high-level · **process واحدة active جواه** · **condition** x: `x.wait()` تعلّق، `x.signal()` تكمّل واحدة.
- حل الفلاسفة بالـ monitor: state (THINKING/HUNGRY/EATING) · ياكل لو الجارين مش بياكلوا · `pickup(i)` ← EAT ← `putdown(i)`.
- **Solaris**: adaptive mutexes (قصير) · condition variables و RW locks (طويل) · turnstiles — **XP**: interrupt masks (uni) · spinlocks (multi) · dispatcher objects/events — **Linux**: disable interrupts · semaphores · spin locks — **Pthreads**: mutex + condition variables.
- **Transaction**: commit / abort ← rollback · storage: **volatile** / **nonvolatile** / **stable** (replication أو RAID).
- **Write-ahead log**: name · item · old · new · `<Ti starts>` بس ← **undo** · starts + commits ← **redo** (idempotent) · **checkpoints** تقصّر الـ recovery.
- **Serializability**: N! serial schedules · conflict = نفس الـ item وواحدة على الأقل write · **2PL**: growing/shrinking، مش بيمنع deadlock · **Timestamp ordering**: W/R-timestamp، بيمنع deadlock.
