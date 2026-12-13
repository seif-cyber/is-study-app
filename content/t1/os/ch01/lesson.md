# مقدمة عن نظم التشغيل — Chapter 1: Introduction

> [!NOTE]
> الفصل ده (سلايدات Silberschatz, Galvin & Gagne) هو الأساس: هنعرف يعني إيه **Operating System** وأهدافه، **مكونات نظام الكمبيوتر**، وبعدين نلف على **أنواع الأنظمة** بالترتيب التاريخي: **Mainframe** (Batch ← Multiprogrammed ← Time-sharing)، **Desktop**، **Multiprocessor (Parallel)**، **Distributed**، **Clustered**، **Real-Time**، **Handheld**، وأخيرًا **Computing Environments**.

**خريطة الفصل:**
1. What is an Operating System?
2. Computer System Components
3. Mainframe Systems (Batch · Multiprogrammed · Time-sharing)
4. Desktop Systems
5. Multiprocessor (Parallel) Systems
6. Distributed Systems
7. Clustered Systems
8. Real-Time Systems
9. Handheld Systems
10. Computing Environments

---

## 1. يعني إيه Operating System؟

> **برنامج بيعمل كـ وسيط (intermediary) بين مستخدم الكمبيوتر وبين الـ hardware.**

### أهداف نظام التشغيل (Operating System Goals)
1. **ينفّذ برامج المستخدم** ويخلّي حل مشاكل المستخدم **أسهل**.
2. يخلّي نظام الكمبيوتر **مريح في الاستخدام (convenient)**.
3. يستخدم الـ hardware **بكفاءة (efficient)**.

> [!TIP]
> افتكرها كده: **Execute · Convenient · Efficient**.

### تعريفات نظام التشغيل (Operating System Definitions)

| التعريف | المعنى |
|---|---|
| **Resource allocator** | بيدير ويوزّع الموارد (CPU، memory، I/O) |
| **Control program** | بيتحكم في تنفيذ برامج المستخدمين وتشغيل أجهزة الـ I/O |
| **Kernel** | **البرنامج الوحيد اللي شغال طول الوقت**؛ أي حاجة تانية تعتبر application programs |

---

## 2. مكونات نظام الكمبيوتر (Computer System Components)

| # | المكوّن | دوره |
|---|---|---|
| 1 | **Hardware** | بيوفر موارد الحوسبة الأساسية: **CPU، memory، I/O devices** |
| 2 | **Operating system** | **بيتحكم وينسّق** استخدام الـ hardware بين البرامج المختلفة للمستخدمين المختلفين |
| 3 | **Application programs** | بتحدد **طرق استخدام موارد النظام** لحل مشاكل المستخدمين (compilers، database systems، video games، business programs) |
| 4 | **Users** | ناس، أجهزة، أو كمبيوترات تانية |

**Abstract view:** Users ← Application programs ← **Operating System** ← Hardware. الـ OS قاعد في النص بين البرامج والـ hardware.

---

## 3. Mainframe Systems

### A. Batch Systems
- **بتقلل الـ setup time** عن طريق **تجميع (batching) الشغلانات المتشابهة** مع بعض.
- **Automatic job sequencing:** بينقل التحكم **أوتوماتيك** من job للتانية ← ده **أول نظام تشغيل بدائي (first rudimentary OS)**.
- **Resident monitor:**
  - التحكم في الأول عند الـ **monitor**.
  - التحكم بيتنقل للـ **job**.
  - لما الـ job تخلص، التحكم **يرجع للـ monitor**.

**Memory layout لنظام Batch بسيط:** الذاكرة متقسمة لجزئين: **Operating system (resident monitor)** + **منطقة برنامج المستخدم (user program area)**.

### B. Multi-programmed Systems
> **كذا job بيتحفظوا في الـ main memory في نفس الوقت، والـ CPU بيتقسّم (multiplexed) بينهم.**

لما job تستنى I/O، الـ CPU مايقعدش فاضي، يروح لـ job تانية ← **استغلال أحسن للـ CPU**.

**مميزات الـ OS المطلوبة للـ Multiprogramming:**
1. **I/O routine** بيوفرها النظام.
2. **Memory management** — النظام لازم يوزّع الذاكرة على كذا job.
3. **CPU scheduling** — النظام لازم يختار بين كذا job جاهزين للتشغيل.
4. **Allocation of devices** — توزيع الأجهزة.

### C. Time-Sharing Systems — Interactive Computing
- الـ CPU **بيتقسّم** بين كذا job محفوظين **في الذاكرة وعلى الـ disk** (الـ CPU بيتدّي للـ job **بس لو هي في الذاكرة**).
- التبديل بين الـ jobs بيحصل **بسرعة جدًا** لدرجة إن **المستخدمين يقدروا يتفاعلوا** مع كل برنامج وهو شغال.
- الـ job بتتعمل لها **swap in/out** بين الذاكرة والـ disk.
- فيه **تواصل on-line** بين المستخدم والنظام: لما الـ OS يخلص تنفيذ أمر، بيدوّر على الـ **"control statement"** الجاي من **كيبورد المستخدم**.
- لازم يكون فيه **on-line system** متاح للمستخدمين يوصلوا للبيانات والكود.

| | **Batch** | **Multiprogrammed** | **Time-sharing** |
|---|---|---|---|
| الفكرة | تجميع jobs متشابهة | كذا job في الذاكرة والـ CPU بيتقسم بينهم | تبديل سريع جدًا ← تفاعل |
| التفاعل مع المستخدم | ❌ | ❌ | ✅ (interactive) |
| الهدف | تقليل setup time | استغلال الـ CPU | response time سريع |

---

## 4. Desktop Systems

- **Personal computers:** نظام كمبيوتر **مخصص لمستخدم واحد**.
- **I/O devices:** keyboards، mice، display screens، small printers.
- الأولوية لـ **راحة المستخدم (user convenience)** و **سرعة الاستجابة (responsiveness)**.
- ممكن ياخد تكنولوجيا اتطورت لأنظمة تشغيل أكبر؛ وغالبًا المستخدم **لوحده** على الجهاز فمش محتاج **CPU utilization متقدم ولا protection features**.
- ممكن يشغّل أنواع OS مختلفة: **Windows، Mac OS، UNIX، Linux**.

---

## 5. Parallel Systems / Multiprocessor Systems

- أنظمة فيها **أكتر من CPU** في **تواصل قريب (close communication)**.
- **Tightly coupled system:** المعالجات **بتشارك الذاكرة، والـ clock، والـ bus، والأجهزة الطرفية**. التواصل غالبًا عن طريق **الذاكرة المشتركة**.

### مميزات الـ Parallel Systems
1. **Increased throughput** — عدد العمليات اللي بتخلص في وحدة الزمن بيزيد.
2. **Economical** — أوفر (بيشاركوا الأجهزة والتخزين).
3. **Increased reliability:**
   - **Graceful degradation:** فشل معالج واحد **مابيوقفش النظام**، بس **بيبطّأه**.
   - **Fail-soft systems:** الاستمرار في التشغيل مع وجود فشل software محتاج **ميكانيزم يكتشف الفشل ويشخّصه ويصلّحه** لو ممكن.

### نوعين

| **Symmetric multiprocessing (SMP)** | **Asymmetric multiprocessing** |
|---|---|
| **كل معالج بيشغّل نسخة مطابقة** من الـ OS | **كل معالج ليه مهمة محددة** |
| عمليات كتير تشتغل مع بعض **من غير ما الأداء يقل** | **Master processor** بيجدول ويوزّع الشغل على **slave processors** |
| **أغلب الأنظمة الحديثة** بتدعمه | أشهر في **الأنظمة الكبيرة جدًا** |

---

## 6. Distributed Systems

- **بتوزّع الحسابات** على كذا معالج **فيزيائي**.
- **Loosely coupled system:** **كل معالج ليه ذاكرته المحلية الخاصة**؛ المعالجات بتتواصل عن طريق **خطوط اتصال** زي high-speed buses أو خطوط تليفون.

### مميزات الـ Distributed Systems
1. **Resource sharing** — مشاركة الموارد.
2. **Computation speed up** — تسريع الحساب (**load sharing**).
3. **Reliability** — الاعتمادية.
4. **Communications** — الاتصالات.

- محتاجة **بنية شبكة (networking infrastructure)**:
  - **LAN (Local Area Network):** جوه أوضة، دور، أو مبنى.
  - **WAN (Wide Area Network):** بين مباني، مدن، أو دول.
- ممكن تكون **client-server** أو **peer-to-peer**.

> **General structure of client-server:** كذا **client** متوصلين بـ **network** بـ **server** بيقدملهم الخدمة.

| | **Tightly coupled (Parallel)** | **Loosely coupled (Distributed)** |
|---|---|---|
| الذاكرة | **مشتركة** | **محلية لكل معالج** |
| الـ clock | مشترك | منفصل |
| التواصل | عن طريق الذاكرة المشتركة | **خطوط اتصال / شبكة** |

---

## 7. Clustered Systems

- **Clustering** بيسمح لنظامين أو أكتر **يشاركوا التخزين (share storage)**.
- بيوفر **high reliability** و **high availability**.

| **Asymmetric clustering** | **Symmetric clustering** |
|---|---|
| **server واحد بيشغّل التطبيق** والباقي **standby** | **كل الـ N hosts بيشغّلوا التطبيق** |
| لو الـ server وقع، الـ standby **يبقى هو الـ active** | |

---

## 8. Real-Time Systems

- غالبًا بتتستخدم كـ **جهاز تحكم في تطبيق مخصص (dedicated application)**: التحكم في تجارب علمية، **أنظمة التصوير الطبي**، **أنظمة التحكم الصناعي**، وبعض أنظمة العرض.
- ليها **قيود زمنية ثابتة ومحددة (well-defined fixed-time constraints)**.
- نوعين: **hard** أو **soft** real-time.

| **Hard real-time** | **Soft real-time** |
|---|---|
| الـ **secondary storage محدود أو مش موجود**؛ البيانات في **short-term memory** أو **ROM** | مهمة الـ real-time **بتاخد أولوية** على باقي المهام وتحتفظ بيها لحد ما تخلص |
| **بيتعارض مع time-sharing**، ومش مدعوم من الـ general-purpose OS | **فايدته محدودة** في التحكم الصناعي والروبوتات |
| | مفيد في **multimedia، virtual reality** اللي محتاجة مميزات OS متقدمة |

---

## 9. Handheld Systems

- **Personal Digital Assistants (PDAs)** و **Cellular telephones**.
- **التحديات (Issues):**
  1. **Limited memory** — ذاكرة محدودة.
  2. **Slow processors** — معالجات بطيئة.
  3. **Small display screens** — شاشات صغيرة.

> **Migration of OS concepts:** مفاهيم ومميزات اتعملت الأول للـ **mainframes** بتنتقل مع الوقت للـ **minicomputers** ثم الـ **desktops** ثم الـ **handhelds**.

---

## 10. Computing Environments

1. **Traditional computing** — الحوسبة التقليدية.
2. **Web-based computing** — الحوسبة عبر الويب.
3. **Embedded computing:**
   - بيشغّل **embedded real-time operating systems**.
   - الـ OS بيوفر **مميزات محدودة**.
   - غالبًا **مفيش user interface** أو فيه حاجة بسيطة جدًا.

---

## 11. Interrupt و Trap (ملحوظة)

- **Interrupt:** إشارة من الـ **hardware** للـ CPU إن فيه حدث محتاج اهتمام (مثلًا جهاز I/O خلص).
- **Trap:** **software-generated interrupt** بيحصل بسبب **error** (زي القسمة على صفر) أو **طلب من برنامج المستخدم** لخدمة من الـ OS.

> *(السلايد الأخير "Interrupt Trap" عنوان بس؛ التعريفات دي من نفس الكتاب.)*

---

## مراجعة سريعة

| النظام | الكلمة المفتاحية |
|---|---|
| Batch | تجميع jobs متشابهة · resident monitor |
| Multiprogrammed | كذا job في الذاكرة · CPU multiplexed |
| Time-sharing | تبديل سريع · interactive |
| Desktop | مستخدم واحد · convenience |
| Parallel | tightly coupled · shared memory · SMP/Asymmetric |
| Distributed | loosely coupled · local memory · LAN/WAN |
| Clustered | share storage · high availability |
| Real-time | fixed-time constraints · hard/soft |
| Handheld | limited memory · slow CPU · small screen |
