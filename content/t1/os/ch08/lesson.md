# إدارة الذاكرة — Chapter 8: Memory Management

> [!NOTE]
> الشابتر ده (Stallings، Chapter 7 في الكتاب) بيشرح **ليه محتاجين memory management**، ومراحل تحويل البرنامج من **source لـ executable**، و**المتطلبات الخمسة** لإدارة الذاكرة (**Relocation, Protection, Sharing, Logical & Physical organization**)، وبعدين **Partitioning**: **Fixed** (equal و unequal) و **Dynamic** بخوارزمياتها (**Best-fit, First-fit, Next-fit, Worst-fit**)، وفي الآخر **Buddy System**.

---

## 1. ليه محتاجين Memory Management؟

- الذاكرة لازم **تتخصص** بحيث يبقى فيه **عدد كافي من الـ ready processes** يستهلكوا وقت المعالج المتاح.
- **الذاكرة رخيصة** النهارده وبترخص أكتر، **لكن** البرامج بتطلب ذاكرة أكتر وأكتر، **عمرها ما بتكفي**.
- الـ Memory management بيشمل **swapping** لبلوكات بيانات من وإلى الـ **secondary storage**.
- الـ **Memory I/O بطيء** مقارنةً بالـ CPU ← الـ OS لازم **يقلل الـ swapping بذكاء** عشان يزوّد كفاءة الـ CPU.

---

## 2. من Source لـ Executable

| المرحلة | اللي بيحصل |
|---|---|
| **Compiling** | تحويل اللغة العالية (HLL) لـ **machine code**، وعمل **executable object** |
| **Linking** | **دمج الـ modules** المختلفة اللي البرنامج بيستخدمها في **وحدة executable واحدة** |
| **Loading** | **وضع الوحدة الـ executable في الـ main memory** و**حل العناوين (resolving addresses)** |

![شكل 1: foo.c ← Compiler ← foo.o (object module) + static library libc.a ← Linkage Editor ← a.out (load module) ← Loader ← machine memory (فيها kernel وبرامج تانية)](img/os/ch08/source-exec.webp)

### Addressing Requirements

الـ **process image** في الذاكرة فيه: **Process Control Block**، و **Program** (فيه branch instructions)، و **Data** (فيه references to data)، و **Stack** (بيكبر لتحت مع current top of stack).

![شكل 2: Addressing requirements for a process: PCB ← Program ← Data ← Stack، والـ branch instruction و reference to data لازم عناوينهم تتحل](img/os/ch08/addressing.webp)

---

## 3. متطلبات الـ Memory Management

> احفظهم: **R-P-S-L-P** = **Relocation · Protection · Sharing · Logical organization · Physical organization**.

### 3.1 Relocation

- المبرمج **مايعرفش البرنامج هيتحط فين** في الذاكرة لما يتنفذ.
- ممكن البرنامج **يتعمله swap للـ disk** ويرجع للـ main memory في **مكان مختلف** (**relocated**).
- لازم **الـ memory references تتترجم** لعنوان الذاكرة **الفعلي (physical)**.

### 3.2 Protection

- الـ processes **مايقدروش يوصلوا لأماكن ذاكرة process تانية** من غير إذن.
- **مستحيل نشيّك على العناوين المطلقة وقت الـ compile** (لأن البرنامج ممكن يتنقل).
- لازم **تتشيّك وقت التشغيل (run time)**.

### 3.3 Sharing

- نسمح لـ **كذا process يوصلوا لنفس الجزء** من الذاكرة.
- **أحسن** إن كل process توصل **لنفس النسخة** من البرنامج **بدل** ما كل واحدة يبقى ليها نسخة منفصلة.

### 3.4 Logical Organization

- الذاكرة متنظمة **خطيًا (linearly)** عادةً.
- البرامج **مكتوبة كـ modules**:
  - الـ modules ممكن **تتكتب وتتعمل compile لوحدها**.
  - **درجات حماية مختلفة** للـ modules (**read-only، execute-only**).
  - **مشاركة الـ modules** بين الـ processes.
- الـ **Segmentation** بتساعد هنا.

### 3.5 Physical Organization

- **مانقدرش نسيب المبرمج مسؤول** عن إدارة الذاكرة.
- الذاكرة المتاحة للبرنامج وبياناته **ممكن ماتكفيش**:
  - الـ **Overlaying** بيسمح لـ modules مختلفة **تاخد نفس المنطقة** من الذاكرة، لكن **برمجته بتاخد وقت**.
- المبرمج **مايعرفش المساحة المتاحة** قد إيه.

---

## 4. الـ Partitioning

- طريقة **قديمة** لإدارة الذاكرة:
  - **قبل الـ virtual memory**.
  - **مش مستخدمة كتير** دلوقتي.
  - الـ **virtual memory اتطورت** من طرق الـ partitioning.
- الأنواع المقررة: **Fixed Partitioning** و **Dynamic Partitioning**.

---

## 5. Fixed Partitioning

### 5.1 Equal-size Partitions

- الذاكرة مقسومة لـ partitions **بنفس الحجم** (مثلًا OS = 8M وبعدين partitions كل واحدة **8M**).
- أي process **حجمها ≤ حجم الـ partition** ممكن تتحمّل في أي partition فاضية.
- الـ OS ممكن **يعمل swap out** لـ process من partition لو هي **مش في حالة ready أو running**.

**مشاكل الـ Fixed Partitioning:**

| المشكلة | التفاصيل |
|---|---|
| **البرنامج ممكن مايدخلش** في الـ partition | المبرمج لازم يصمم البرنامج بـ **overlay modules** |
| **استخدام الذاكرة غير كفء** | أي برنامج **مهما كان صغير** بياخد **partition كاملة** ← **Internal fragmentation** |

> **Internal fragmentation** = مساحة **مهدرة جوه الـ partition** لأن الـ process أصغر منها.

### 5.2 الحل: Unequal-size Fixed Partitions

- partitions **بأحجام مختلفة** (مثلًا: OS 8M، 2M، 4M، 6M، 8M، 8M، 12M، 16M).
- **بتقلل المشكلتين** لكن **مابتحلّهمش بالكامل**:
  - برامج لحد **16M** تتحمّل **من غير overlay**.
  - البرامج الصغيرة تتحط في **partitions صغيرة** ← **internal fragmentation أقل**.

### 5.3 Placement Algorithm

| النوع | الـ Placement |
|---|---|
| **Equal-size** | **سهل جدًا (trivial)** – مفيش اختيارات |
| **Unequal-size** | كل process تتحط في **أصغر partition تكفيها** · **queue لكل partition** · الهدف **تقليل الذاكرة المهدرة** جوه الـ partition |

![شكل 3: Memory assignment for fixed partitioning: (a) queue لكل partition، (b) single queue لكل الـ partitions](img/os/ch08/placement.webp)

> [!TIP]
> - **(a) One process queue per partition**: كل process تروح لأصغر partition تكفيها، لكن ممكن partition كبيرة تفضل **فاضية** وفي نفس الوقت processes **مستنية** في queue partition صغيرة.
> - **(b) Single queue**: process تاخد **أصغر partition متاحة** تكفيها.

### 5.4 المشاكل الباقية في الـ Fixed Partitions

- **عدد الـ processes النشطة محدود** بعدد الـ partitions المتحدد مسبقًا.
- **عدد كبير من الـ processes الصغيرة جدًا** مش هيستخدم المساحة بكفاءة.

---

## 6. Dynamic Partitioning

- الـ partitions **طولها وعددها متغير (variable)**.
- الـ process بتاخد **بالظبط قد ما محتاجة** من الذاكرة.

### مثال

ذاكرة 64M فيها OS = 8M. بعد تحميل وخروج processes (P1 = 20M، P2 = 14M، P3 = 18M، P4 = 8M) ممكن الذاكرة تبقى كده:

| المنطقة | الحجم |
|---|---|
| OS | 8M |
| P2 | 14M |
| **Empty** | **6M** |
| P4 | 8M |
| **Empty** | **6M** |
| P3 | 18M |
| **Empty** | **4M** |

> [!WARNING]
> **External Fragmentation**: الذاكرة **برا كل الـ processes** بقت **متقطعة**. عندنا 6 + 6 + 4 = **16M فاضية**، لكن **مفيش process حجمها 10M تدخل** لأن مفيش مساحة متصلة بالحجم ده.

**الحل: Compaction**
- الـ OS **بيحرك الـ processes** بحيث تبقى **contiguous (ورا بعض)** والمساحات الفاضية تتجمع.
- **بياخد وقت ويضيّع وقت CPU**.

| | **Internal Fragmentation** | **External Fragmentation** |
|---|---|---|
| فين | **جوه** الـ partition | **برا** الـ processes (بينهم) |
| بيحصل في | **Fixed** partitioning | **Dynamic** partitioning |
| الحل | partitions أصغر / unequal | **Compaction** |

### خوارزميات الـ Placement في الـ Dynamic Partitioning

الـ OS لازم يقرر **أنهي free block** يدّيه للـ process:

| الخوارزمية | الفكرة | ملاحظات |
|---|---|---|
| **Best-fit** | يختار الـ block **الأقرب في الحجم** للطلب | **أسوأ أداء عمومًا** · بيسيب **أصغر fragments** (صغيرة لدرجة إنها مش مفيدة) ← الـ **compaction** لازم يتعمل **أكتر** |
| **First-fit** | يدوّر **من أول الذاكرة** ويختار **أول block كبير كفاية** | **الأسرع** · ممكن processes كتير تتحمّل في **أول الذاكرة** ولازم يعدّي عليها كل مرة يدوّر |
| **Next-fit** | يدوّر **من مكان آخر placement** | غالبًا بيخصص من **آخر الذاكرة** حيث الـ block الأكبر ← **الـ block الكبير بيتكسر** لبلوكات صغيرة ← محتاج **compaction** عشان نجيب block كبير في الآخر |
| **Worst-fit** | يختار **أكبر block** | بيسيب **أكبر hole متبقي** |
| **Buddy System** | (تحت) | |

![شكل 4: تخصيص block حجمه 16M: First-fit ياخد أول block كفاية (22M ← يفضل 6M)، Best-fit ياخد الأقرب (18M ← يفضل 2M)، Next-fit يكمّل من بعد آخر تخصيص (14M) فياخد الـ 36M ← يفضل 20M](img/os/ch08/allocation.webp)

> [!EXAMPLE]
> طلب **16M** والـ free blocks من فوق لتحت: 8M، 12M، **22M**، **18M**، 8M، 6M، 14M، **36M** (وآخر block اتخصص كان بعد الـ 14M):
> - **First-fit** ← أول واحد ≥ 16 = **22M** ← يفضل **6M**.
> - **Best-fit** ← الأقرب = **18M** ← يفضل **2M**.
> - **Next-fit** ← من بعد آخر placement = **36M** ← يفضل **20M**.
> - **Worst-fit** ← الأكبر = **36M** ← يفضل **20M**.

---

## 7. Buddy System

- المساحة المتاحة كلها بتتعامل كـ **block واحد بحجم 2ᵁ**.
- لو جه طلب بحجم **s** و **2ᵁ⁻¹ < s ≤ 2ᵁ** ← **الـ block كله يتخصص**.
- غير كده ← الـ block **يتقسم لاتنين buddies متساويين** (كل واحد 2ᵁ⁻¹).
  - العملية **بتتكرر** لحد ما نوصل **لأصغر block ≥ s**.

### مثال — 1M block

| الحدث | حالة الذاكرة |
|---|---|
| البداية | 1M |
| **Request 100K** | **A = 128K** · 128K · 256K · 512K |
| **Request 240K** | A = 128K · 128K · **B = 256K** · 512K |
| **Request 64K** | A = 128K · **C = 64K** · 64K · B = 256K · 512K |
| **Request 256K** | A = 128K · C = 64K · 64K · B = 256K · **D = 256K** · 256K |
| **Release B** | A = 128K · C = 64K · 64K · 256K · D = 256K · 256K |
| **Release A** | 128K · C = 64K · 64K · 256K · D = 256K · 256K |
| **Request 75K** | **E = 128K** · C = 64K · 64K · 256K · D = 256K · 256K |
| **Release C** | E = 128K · 128K · 256K · D = 256K · 256K |
| **Release E** | 512K · D = 256K · 256K |
| **Release D** | 1M |

> [!EXAMPLE]
> **Request 100K**: 1M ← نقسم 512K + 512K ← نقسم الأولى 256K + 256K ← نقسم الأولى 128K + 128K. الـ 100K بين 64K و 128K ← تاخد **128K** (A). والمهدر 28K (internal fragmentation).

![شكل 5: Example of buddy system (Figure 7.6): الطلبات والـ releases على block حجمه 1M](img/os/ch08/buddy.webp)

### Tree Representation

![شكل 6: Tree representation: 1M ← 512K ← 256K ← 128K ← 64K، والأوراق المظللة هي المخصصة (A = 128K، C = 64K، D = 256K)](img/os/ch08/buddy-tree.webp)

> [!IMPORTANT]
> لو **اتنين buddies** بقوا **leaf nodes**، لازم **واحد منهم على الأقل يكون مخصص (allocated)**، وإلا كانوا **اتدمجوا (merged)** في block أكبر.

---

## ✅ خلاصة المحاضرة في 10 نقط

1. الذاكرة لازم تتخصص عشان يبقى فيه **ready processes كفاية** للمعالج · الذاكرة عمرها ما بتكفي · الـ **swapping بطيء** فالـ OS لازم يقلله.
2. **Compiling** (HLL ← machine code) ← **Linking** (دمج الـ modules في executable) ← **Loading** (للـ main memory + resolving addresses).
3. **Relocation**: المبرمج مايعرفش مكان البرنامج، والـ references لازم تتترجم للـ physical.
4. **Protection**: مفيش process توصل لذاكرة غيرها، والتشييك **وقت التشغيل** (مستحيل وقت الـ compile).
5. **Sharing**: نسخة واحدة مشتركة · **Logical**: modules بحماية مختلفة (read-only, execute-only) والـ **segmentation** بتساعد · **Physical**: **overlaying** وقته طويل والمبرمج مايعرفش المساحة.
6. **Partitioning**: طريقة قديمة قبل الـ virtual memory · **Fixed** و **Dynamic**.
7. **Fixed equal-size**: البرنامج ممكن مايدخلش (overlays) و**internal fragmentation** · **Unequal** بيقللهم (لحد 16M) · placement: أصغر partition تكفي (queue لكل partition أو single queue).
8. عيوب الـ fixed الباقية: **عدد الـ processes محدود** و processes صغيرة كتير مش بتستغل المساحة.
9. **Dynamic**: partition بالحجم بالظبط ← **external fragmentation** ← **compaction** (بياخد وقت CPU) · **Best-fit** (أسوأ أداء، compaction أكتر) · **First-fit** (الأسرع) · **Next-fit** (بيكسّر الـ block الكبير في الآخر) · **Worst-fit** (أكبر hole).
10. **Buddy system**: block = 2ᵁ؛ لو 2ᵁ⁻¹ < s ≤ 2ᵁ خصصه كله، غير كده قسّمه لـ buddies · في الـ tree لو اتنين buddies leaves لازم واحد على الأقل يبقى allocated وإلا يتدمجوا.
