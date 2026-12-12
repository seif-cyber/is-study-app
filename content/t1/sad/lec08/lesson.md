# مخطط تدفق البيانات — Lecture 8: Data Flow Diagram (DFD)

> [!NOTE]
> المحاضرة دي عن **Process Modeling** باستخدام **Data Flow Diagrams (DFDs)**: يعني إيه DFD وفايدته، وأنواعه الأربعة (**current/new × physical/logical**)، و**الرموز الأربعة** (Process، External Entity، Data Flow، Data Store) بطريقتين **Gane-Sarson** و **DeMarco-Yourdon**، و**قواعد الرسم والأخطاء الشائعة**، وبعدين **Leveling** و **قاعدة 7 ± 2** و **Balancing**، وأمثلة محلولة (**Student Enrollment** و **Online University Registration**).

---

## 1. يعني إيه Process Modeling و DFD؟

- **Process modeling** = تمثيل **رسومي** للـ processes اللي **بتجمع (capture)**، **تعالج (manipulate)**، **تخزن (store)**، و**توزع (distribute)** البيانات:
  - **بين النظام وبيئته (environment)**.
  - **بين مكونات النظام** نفسه.
- بيستخدم المعلومات (**functional و data requirements**) اللي اتجمعت في الـ **requirements elicitation**.
- الـ **Data flow analysis بالـ DFDs** هي التقنية المستخدمة في **الـ traditional approach** للتحليل والتصميم.
- **نتيجة الـ process modeling:**
  - مجموعة DFDs **coherent, complete, consistent, interrelated**.
  - عناصر الرسم **متعرّفة بالكامل ومتخزنة في الـ CASE repository**.

> **DFD** = تمثيل **شبكي (network)** للنظام: رسم فيه **nodes** متوصلة بـ **directed links**. بيوضح **حركة البيانات** بين عناصر النظام المختلفة.

### الـ DFD بيفيد في:

- إظهار **العلاقات بين الـ processes** المختلفة.
- توضيح **الـ inputs والـ outputs** لكل process.
- **تقسيم النظام** لـ processes واضحة ومحددة.
- **التحقق** من فهم الـ analyst للنظام (validating).

### خصائص الـ DFD

- بيمثّل الـ **functional (process) requirements** اللي اتحددت في الـ requirements analysis.
- بيوصف **النظام هيعمل إيه (what)** مش **إزاي (how)**.
- ممكن يتحوّل لـ **pseudo code، decision trees، code، forms**… إلخ.

---

## 2. أنواع الـ DFD

| النوع | المعنى |
|---|---|
| **Current physical** | النظام **الحالي** بـ **التكنولوجيا والجوانب الفيزيائية** بتاعته |
| **Current logical** | النظام الحالي **مختصر لجوهره**، **بيتجاهل التطبيق الفيزيائي** |
| **New logical** | زي الـ current logical لكن بيمثّل **النظام الجديد** (ممكن يكون نفسه) |
| **New physical** | بيمثّل **التطبيق الفيزيائي للنظام الجديد** |

> [!TIP]
> **Physical** = **إزاي/بإيه** (أجهزة، ناس، ورق) · **Logical** = **إيه** (الجوهر بس).

---

## 3. رموز الـ DFD — Gane-Sarson vs DeMarco-Yourdon

### 3.1 Process

![شكل 1: Process: في Gane-Sarson مستطيل بحواف مدورة (Process Number فوق، Description في النص، Process Place تحت)، وفي DeMarco-Yourdon دايرة (Process Number و Description)](img/sad/lec08/sym-process.webp)

- الـ processes **بتحوّل الـ data flows الداخلة لـ data flows خارجة**.
- الـ data flows **لازم تتعدل** بشكل ما جوه الـ process.
- ممكن تحدد عمليات أساسية: **A – Add · B – Browse · C – Change · D – Delete**.
- الاسم **فعل (verb)** بيوضح طبيعة التحويل.
- ليها **رقم** بيوضح مكانها في **هرمية الـ DFD**.

### 3.2 External Entity

![شكل 2: External entity: مربع (Entity Name) في الطريقتين](img/sad/lec08/sym-entity.webp)

> "**شخص أو منظمة برا نطاق النظام**، وهو **مصدر صافي أو مستقبل صافي** لبيانات النظام." — DeMarco, 1979

- بيوضح **منشأ و/أو وجهة** البيانات.
- اسمها كمان **sources and sinks**:
  - **Source** = external entity هو **مصدر (origin)** الـ data flow.
  - **Sink** = external entity هو **وجهة (destination)** الـ data flow.
- أي حاجة **داخلة للنظام لازم تنتهي** إما في **data store** أو **تطلع برا النظام لـ sink**.
- الاسم **noun (اسم)**.

### 3.3 Data Flow

![شكل 3: Data flow: سهم عليه اسم البيانات (Data Name) في الطريقتين](img/sad/lec08/sym-flow.webp)

- بتمثّل **البيانات وهي بتتحرك (data in motion)**، وبتترسم **أسهم ليها اسم واتجاه** بتوصّل الـ external entities والـ data stores والـ processes.
- معرفة **محتوى الـ packet (data items)**، و**المصدر**، و**الوجهة** أساسية لعمل الـ DFD.
- **أي عنصرين ممكن يتوصلوا بأكتر من data flow**.
- الاسم **noun phrase**.

### 3.4 Data Store

![شكل 4: Data store: مستطيل مفتوح من ناحية فيه Data Store Symbol (زي D1) و Data Store Name](img/sad/lec08/sym-store.webp)

- بتمثّل **البيانات وهي ساكنة (data at rest)**.
- **مخازن مؤقتة (temporary repositories)** للبيانات.
- أمثلة حقيقية: **disks، tapes، memory، filing cabinets، databases**.
- الأسماء **مهمة ولازم تكون nouns**.

| العنصر | Gane-Sarson | DeMarco-Yourdon | الاسم |
|---|---|---|---|
| **Process** | مستطيل بحواف مدورة | **دايرة** | **verb phrase** |
| **External entity** | مربع | مربع | **noun** |
| **Data flow** | سهم | سهم | **noun phrase** |
| **Data store** | مستطيل مفتوح + رقم | خطين متوازيين + رقم | **noun** |

---

## 4. قواعد الرسم والأخطاء الشائعة — Rules & Common Errors

### قواعد الـ Process

| القاعدة | الاسم |
|---|---|
| **مفيش process يكون ليها outputs بس** | **Miracle** (معجزة: بتطلع بيانات من العدم) |
| **مفيش process يكون ليها inputs بس** | **Black hole** (ثقب أسود: البيانات بتدخل وماتطلعش) |
| الـ process اسمها **verb phrase** | |

### قواعد الـ Entity

- البيانات **ماتتحركش مباشرةً من entity لـ entity** (لازم تعدّي على process).

![شكل 5: خطأ: سهم مباشر بين two entities (مشطوب)؛ والصح إن البيانات تعدّي على process](img/sad/lec08/err-entities.webp)

### قواعد الـ Data Store

| القاعدة | المعنى |
|---|---|
| **data flow رايح لـ data store** | معناه **update** (تحديث) |
| **data flow جاي من data store** | معناه **retrieve أو use** (قراءة) |

![شكل 6: Data flow للـ data store = update، و data flow من الـ data store = retrieve or use](img/sad/lec08/rule-store.webp)

### Common Errors

![شكل 7: خطأ: البيانات ماتتنقلش مباشرةً من source لـ sink (أو من entity لـ data store والعكس)؛ والصح يعدّوا على process](img/sad/lec08/err-source-sink.webp)

| # | الخطأ ❌ |
|---|---|
| 1 | البيانات **ماتتحركش مباشرةً من source لـ sink** |
| 2 | البيانات **ماتتنقلش مباشرةً من data store لـ data store تاني** |
| 3 | البيانات **ماتتحركش مباشرةً من outside source لـ data store** |
| 4 | البيانات **ماتتحركش مباشرةً من data store لـ data sink** |
| 5 | الـ data store اسمها **noun phrase** |

![شكل 8: خطأ: data store لـ data store مباشرةً (مشطوب)؛ لازم process في النص](img/sad/lec08/err-store.webp)

> [!IMPORTANT]
> **القاعدة الذهبية:** **أي data flow لازم يكون أحد طرفيه على الأقل process**. يعني مفيش entity↔entity، ولا store↔store، ولا entity↔store مباشرةً.

### قواعد الـ Data Flow

| # | القاعدة |
|---|---|
| A | الـ data flow ليه **اتجاه واحد بس** بين الرموز (لو البيانات رايحة جاية ← ارسم **سهمين منفصلين**) |
| B | **Fork** = **نفس البيانات بالظبط** رايحة من مكان واحد لـ **اتنين أو أكتر** (processes، stores، أو sources/sinks) |
| C | **Join** = **نفس البيانات بالظبط** جاية من **اتنين أو أكتر** لمكان واحد |
| D | الـ data flow **مايرجعش مباشرةً لنفس الـ process** اللي طلع منها |

![شكل 9: خطأ: Production Department يبعت Material requisition للـ process "Check for Material availability"، وسهم الرجوع من غير اسم (؟؟؟) فمتشطوب؛ كل data flow لازم يكون ليه اسم ومعناه واضح واتجاهه واحد](img/sad/lec08/err-flow.webp)

### مثال على أخطاء في DFD (Customer accounts)

![شكل 10: DFD فيه أخطاء متعلّمة بـ X: process 1 "Open new account" عليها inputs بس، و process 2 "Frizzing a customer account" عليها outputs بس، والـ data stores "Customer accounts" و "customer data" متعلّم عليهم](img/sad/lec08/err-example.webp)

> [!EXAMPLE]
> **حلّل الأخطاء:**
> - **Process 1 "Open new account"**: داخل لها New account application و Account data و customer data ومفيش ولا output ← **Black hole**.
> - **Process 2 "Frizzing a customer account"**: طالع منها Status و letter و account data ومفيش ولا input ← **Miracle**.
> - **الـ data stores**: "Customer accounts" بيتكتب فيها بس (مفيش process بتقرا منها)، و"customer data" بيتقرا منها بس (مفيش process بتكتب فيها)، فبياناتها مالهاش مصدر. ده **مش منطقي** في النظام.
> - **Process 3** صح: ليها input (Account number and address) و output (Monthly account report).

---

## 5. إدارة الزحمة — How Do We Manage Clutter?

### Leveling (Decomposition)

- **عملية تحويل النظام الواحد لمكونات (subsystems)**.
- الـ DFDs الكبيرة بتتقسم لـ **mini-DFDs**.
- بتتنظم **هرميًا** حسب **مستوى التفاصيل** المطلوب في كل DFD.
- **نكسّر لحد إمتى؟**
  - لحد ما **كل process تبقى قرار أو عملية واحدة**.
  - أو لحد ما **المستخدم مش محتاج تفاصيل أكتر**.

### قاعدة 7 ± 2 (Miller's Number)

- **عدد الـ chunks** من المعلومات اللي **الإنسان يقدر يفتكرها ويتعامل معاها في نفس الوقت**.
- بيتراوح **بين 5 و 9**.
- مفيدة في تحديد:
  - **عدد مستويات** الـ decomposition.
  - **عدد الـ processes** في الـ diagram الواحد.
  - **عدد الـ data flows** الداخلة والخارجة من process.

### هيكل الـ DFDs — Structure

![شكل 11: Context DFD ← Top Level DFD (ممكن يتدمجوا) ← Level n DFD ← … ← Primitive DFD ← Structured Chart و Pseudo Code](img/sad/lec08/structure.webp)

| المستوى | المعنى |
|---|---|
| **Context DFD** | **أعلى مستوى**: process واحدة للنظام كله |
| **Top Level (Level 0) DFD** | الـ processes الرئيسية (1.0, 2.0, 3.0…) |
| **Level n DFD** | تفصيل كل process (1.1, 1.2…) |
| **Primitive DFD** | مستوى مفيش بعده تفصيل ← بيتحوّل لـ **Structured chart** أو **Pseudo code** |

### Balancing

- لما نكسّر DFD، لازم **نحافظ على الـ inputs والـ outputs** للـ process في المستوى اللي بعده.
- الـ data flows اللي **داخلة وخارجة من الـ parent process** لازم تكون **مطابقة** للي **داخلة وخارجة من الـ child DFD**.
- **ماينفعش نضيف inputs أو outputs جديدة**.

### Resolved Data Flows

- **data flow متعرّف في الـ child DFD** ومرسوم بـ **خط متصل (solid)**.
- **بيظهر جوه الـ parent process بخط منقّط (dotted)**.
- بيحصل بس لما الـ data flow **بيطلع برا الـ parent process**.
- غالبًا بيمثّل **أكتر من flow في المستوى الأقل**: **التلات نقط (…)** معناها **كذا data flow**.

---

## 6. مثال محلول — Student Enrollment (Distance Education University)

> **المسألة:** الطلبة بيبعتوا **application form** فيها **بياناتهم الشخصية** و**الكورس اللي عايزينه**. الجامعة **بتشيّك** إن الكورس **متاح** وإن الطالب عنده **المؤهلات**. لو الكورس متاح، الطالب **يتسجل** والجامعة **تأكد التسجيل** بـ **confirmation letter**. لو مش متاح، يتبعت له **rejection letter**.

### إزاي نطلّع العناصر من الكلام

| في الكلام | العنصر |
|---|---|
| ناس / منظمات / حاجات **بتدّي أو بتاخد** معلومات من النظام | **External Entities (EE)** |
| **أفعال** (actions / doing words / verbs) | **Processes (P)** |
| **حركة / تبادل** بيانات بين EE و P، أو P و P | **Data Flows (DF)** |
| **تخزين / تسجيل** بيانات | **Data Stores (DS)** |

> [!EXAMPLE]
> A **student (EE)** sends in an **application form (DF)**… The university **checks (P)** that the course is available. If available the student is **enrolled (P)**, and the university **confirms (P)** by sending a **confirmation letter (DF)**. Or else a **rejection letter (DF)**.

### Context Diagram

- **أعلى مستوى DFD**.
- فيه **data flows**، و**external entities**، و**process واحدة** (النظام نفسه)، و**مفيش data stores**.
- بيوضح **حدود النظام (boundary)** وتفاعله مع الـ external entities.

![شكل 12: Context diagram: الـ Student بيبعت Application Details للـ process 0 "Student Administration System"، والنظام بيرجّع له Confirmation/Rejection Details](img/sad/lec08/context.webp)

| العنصر | في المثال |
|---|---|
| External entity | **Student** |
| Process | **Student Administration** (process application) |
| Data flows | **Application Form**، **Confirmation/Rejection Letter** |

### System / Level 0 DFD

| العنصر | في المثال |
|---|---|
| External entity | **Student** |
| Processes | **1.0 Check Available** · **2.0 Enroll Student** · **3.0 Confirm Registration** |
| Data flows | Application Form · Course Details · Course Enrolment Details · Student Details · Confirmation/Rejection Letter |
| Data stores | **Courses** · **Students** |

![شكل 13: Level 0 DFD: Application Details من Student لـ 1.0 Check Course Available (بيقرا Course Details من Courses)، وبعدين Accepted/Rejected Selections لـ 2.0 Enrol Student (بيكتب Course Enrolment Details و Student Details)، وبعدين Registration Details لـ 3.0 Confirm Registered اللي بيبعت Confirmation/Rejection Details للـ Student](img/sad/lec08/level0-enroll.webp)

> [!TIP]
> لاحظ الـ **balancing**: الـ inputs والـ outputs بتاعة الـ **Level 0** مع الـ Student (**Application Details** داخل و **Confirmation/Rejection** خارج) **نفس** اللي في الـ **Context diagram**.

---

## 7. مثال محلول — Online University Registration

> **المسألة (مختصرة):** في أول كل ترم الطلبة يطلبوا **course catalogue** فيه الـ course offerings (professor، department، prerequisites). النظام الجديد بيسمح للطالب يختار **4 course offerings** + **2 alternatives**. مفيش offering **أكتر من 10 طلبة** ولا **أقل من 3** (لو أقل من 3 بيتلغي). بعد التسجيل النظام يبعت للـ **billing system**. الـ professors يحددوا هيدرّسوا إيه ويشوفوا مين سجّل. وفيه فترة **add/drop**، والـ billing يرجّع فلوس الكورسات اللي اتشالت.

### Registration Context Diagram

| الاتجاه | الـ Data Flow |
|---|---|
| من **Department Staff** للنظام (input) | **Course information** |
| من النظام لـ **Department Staff** (output) | **Course offerings** |
| من **Students** للنظام (input) | **Enrollment information** |
| من النظام لـ **Students** (output) | **Student schedules** |

![شكل 14أ: Registration Context Diagram: Dept Staff و Students حوالين process 0 "Course Registration System"](img/sad/lec08/reg-context.webp)

### Level 0 DFD: Registration

![شكل 14: Level 0: (1) Maintain department course offerings ← D2 Course Offerings · (2) Maintain student enrollments ← D3 Enrollments و D1 Fees · (3) Course Enrollment Reports · والـ entities: Dept Staff و Students](img/sad/lec08/reg-level0.webp)

| Process | الدور | Data stores |
|---|---|---|
| **1. Maintain Course Offering List** | Dept staff يضيف/يعدل الـ offerings | **D2 Course Offerings** |
| **2. Maintain Student Enrollments** | الطالب يطلب كورسات ويستلم schedule | D2، **D3 Enrollments**، **D1 Fees** |
| **3. Course Enrollment Reports** | تقارير للـ dept staff | D2، D3 |

### Level 1 DFDs

| Level 1 لـ Process 1 | Level 1 لـ Process 2 | Level 1 لـ Process 3 |
|---|---|---|
| 1.1 Produce course offering list | 2.1 Produce course offering list | 3.1 Obtain report type |
| 1.2 Add new course | 2.2 Add course to schedule | 3.2 Generate requested report |
| 1.3 Delete course | 2.3 Delete course from schedule | |
| 1.4 Modify existing courses | 2.4 Obtain current schedule | |

![شكل 15: Level 1 DFD (1 of 3): تفصيل process 1 لـ 1.1 Produce، 1.2 Add، 1.3 Delete، 1.4 Modify، وكلهم بيتعاملوا مع D2 Course Offerings](img/sad/lec08/reg-l1-1.webp)

![شكل 16: Level 1 DFD (2 of 3): تفصيل process 2 لـ 2.1 Produce course offering list، 2.2 Add course to schedule، 2.3 Delete course from schedule، 2.4 Obtain current schedule مع D1 Fees و D2 و D3](img/sad/lec08/reg-l1-2.webp)

![شكل 17: Level 1 DFD (3 of 3): تفصيل process 3 لـ 3.1 Obtain report type و 3.2 Generate requested report من D2 و D3](img/sad/lec08/reg-l1-3.webp)

---

## 8. ملخص المفاهيم + أسئلة مراجعة

**المفاهيم الأساسية:**
- **data flows، processes، external entities، data stores**.
- **Leveling**: تقسيم DFD كبير ومعقد لـ DFDs أصغر مرتبطة.
- **Balancing**: الـ flows الداخلة والخارجة من الـ parent process **مطابقة** للـ child DFD.
- **Resolved data flows**: بتمثّل مجتمعة تدفق البيانات بين external entity و child (local) process.
- **قواعد بناء الـ DFD**.

**أسئلة للمراجعة (من المحاضرة):**
1. إزاي الـ DFDs بتساعد وتحسّن الـ software development؟ وهل ليها limitations؟
2. ليه الـ external entities اسمها **sources and sinks**؟ ادّي أمثلة.
3. إزاي عناصر الـ DFD (data flows، processes، data stores) بتساعد في بناء والتحقق من الـ **ERD**؟
4. يعني إيه DFD **balanced** و **levelled**؟
5. عرّف الـ **resolved flow** (في Oracle Designer) وإزاي بيحسّن الـ DFDs.

---

## ✅ خلاصة المحاضرة في 10 نقط

1. **Process modeling**: تمثيل رسومي للـ processes اللي بتجمع وتعالج وتخزن وتوزع البيانات · الـ **DFD** هو تقنية الـ **traditional approach**.
2. الـ DFD بيوصف **what مش how**، وبيوضح العلاقات بين الـ processes والـ inputs/outputs، وبيقسّم النظام، وبيـ validate فهم الـ analyst.
3. الأنواع: **current physical · current logical · new logical · new physical**.
4. الرموز: **Process** (Gane-Sarson مستطيل مدور / DeMarco دايرة، اسمه **verb**) · **External entity** (مربع، **noun**، source/sink) · **Data flow** (سهم، **noun phrase**، data in motion) · **Data store** (**noun**، data at rest).
5. **Miracle** = process ليها outputs بس · **Black hole** = inputs بس.
6. **أي data flow لازم يكون طرفه process**: مفيش entity↔entity، source↔sink، store↔store، entity↔store مباشرةً.
7. للـ store = **update** · من الـ store = **retrieve/use** · الـ flow اتجاه واحد · **fork/join** = نفس البيانات بالظبط · مايرجعش لنفس الـ process.
8. **Leveling**: لحد ما كل process قرار/عملية واحدة · **7 ± 2 (Miller)**: من 5 لـ 9 chunks.
9. **Context DFD** (process واحدة، **مفيش data stores**) ← **Level 0** ← **Level n** ← **Primitive** ← structured chart / pseudo code · **Balancing**: نفس الـ inputs والـ outputs ومفيش جديد.
10. استخراج العناصر من الكلام: ناس/جهات = **EE** · أفعال = **P** · حركة بيانات = **DF** · تخزين = **DS** · أمثلة: **Student Enrollment** و **Online Registration**.
