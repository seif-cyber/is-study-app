# Section: Class Diagrams

> [!NOTE]
> السكشن ده عن **الـ Class Diagram** في UML: ليه بنستخدمه (**interface specification**)، **تشريح الـ class** (name، attributes، methods، responsibilities)، رموز **الـ visibility** (+ - # ~)، وأنواع **العلاقات** (Dependency، Association، Aggregation، Composition، Inheritance، Realization) مع **multiplicity**، وفي الآخر **مثال كامل** (Course / Subject / Student / Staff).

---

## 1. يعني إيه Class Diagram؟

- لازم **نحدد الـ interfaces بتاعة الـ objects** عشان الـ objects والـ components **تتصمم بالتوازي (in parallel)** من فرق مختلفة.
- الـ object ممكن يكون ليه **أكتر من interface**، وكل interface = **وجهة نظر (viewpoint)** على الـ methods اللي بيقدمها.
- الـ **Class diagrams بتُستخدم في الـ interface specification**.

> **Class** = وصف لمجموعة **objects** بتشترك في **نفس الـ attributes، والـ methods، والـ relationships، والـ semantics**.

---

## 2. تشريح الـ Class — Class Anatomy

![شكل 1: Class اسمها Window: name فوق، attributes (origin, size)، methods (open, close, move, display)، وخانة responsibilities اختيارية](img/sad/sec05/class-anatomy.webp)

| الخانة | فيها إيه |
|---|---|
| **Name** | اسم الـ class (Window) |
| **Attributes** | المتغيرات: **local، instance، class (static) variables** (origin، size) |
| **Methods** | العمليات (open()، close()، move()، display()) |
| **Responsibilities** | **نص اختياري** بيوصف مسؤولية الـ class |

### الـ Visibility

![شكل 2: رموز العلاقات (Association، Inheritance، Realization، Dependency، Aggregation، Composition) ورموز الـ Visibility (+ - # ~)](img/sad/sec05/notation.webp)

| الرمز | الـ Visibility | مين يشوفه |
|---|---|---|
| **+** | **Public** | أي حد |
| **-** | **Private** | الـ class نفسها بس |
| **#** | **Protected** | الـ class والـ subclasses |
| **~** | **Package** | أي class في نفس الـ package |

> [!TIP]
> الكتابة في الـ class: `- courseName: String` (attribute private من نوع String) · `+ getCredit(): int` (method public بترجّع int).

---

## 3. أنواع العلاقات — Relationship Types

| العلاقة | الرسم | المعنى |
|---|---|---|
| **Dependency** | **سهم منقّط** بنهاية مفتوحة (`<<use>>`) | علاقة **semantic في اتجاه واحد**: تغيير في الـ object المستقل (**independent**) ممكن يأثر على الـ object التابع (**dependent**) |
| **Association** | **خط متصل** (أو سهم مفتوح) | علاقة **structural**: مجموعة **links** كل link بيربط بين objects |
| **Aggregation** | خط بـ **معيّن (diamond) فاضي** عند الـ container | نوع من الـ association: **catalog part-whole** (الجزء **يقدر يعيش لوحده**) |
| **Composition** | خط بـ **معيّن مليان** عند الـ container | نوع من الـ aggregation: **physical part-whole** (الجزء **مايعيشش من غير الكل**) |
| **Generalization / Inheritance** | خط متصل بـ **مثلث فاضي** عند الـ parent | objects الـ **child/subclass** تقدر **تحل محل** objects الـ **parent/superclass** |
| **Realization** | **خط منقّط** بـ **مثلث فاضي** | علاقة semantic: class (**supplier**) بتحدد **behavior** والـ class التانية (**client**) **لازم تنفّذه** (زي interface) |

![شكل 3: أمثلة: Association (Passengers–Airplane)، Directed Association، Reflexive Association (Airline Staff مع نفسها 0..*)، Multiplicity (0..*)، Aggregation (Library ◇ Books 1..*)، Composition (Library ◆ Books)، Inheritance (Bank Account → Fixed Account)، Realization (Printer Setup ⇢ Printer)](img/sad/sec05/relationships.webp)

### أنواع الـ Association

| النوع | المعنى | مثال |
|---|---|---|
| **Association** | ربط عادي بين classين | Passengers — Airplane |
| **Directed association** | الربط **في اتجاه واحد** (سهم) | Airplane → Passengers |
| **Reflexive association** | الـ class **مرتبطة بنفسها** | Airline Staff (مدير وموظفين) |
| **Multiplicity** | **عدد** الـ objects في كل طرف | Airplane بيشيل **0..*** Passengers |

### Multiplicity

| الكتابة | المعنى |
|---|---|
| `1` | واحد بالظبط |
| `0..1` | صفر أو واحد |
| `0..*` أو `*` | صفر أو أكتر |
| `1..*` | واحد أو أكتر |

![شكل 4: أمثلة تانية: ParkingLot 1 — 1..* ParkingSpace (association بـ multiplicity)، Car ⇢ Wheel بـ <<use>> (dependency)، Person ← Student و Professor (inheritance)، Professor ◇ 1 — 1..* Class (aggregation)](img/sad/sec05/rel-examples.webp)

> [!EXAMPLE]
> - **Aggregation:** الـ Library فيها Books، لكن الكتاب **ممكن يتنقل لمكتبة تانية ويعيش لوحده** ← معيّن فاضي.
> - **Composition:** لو الـ Library اتمسحت، **الـ Books بتاعتها تتمسح معاها** (أو House ◆ Rooms) ← معيّن مليان.
> - **Inheritance:** Student و Professor **is-a** Person وبيورثوا name و age.
> - **Dependency:** الـ Car **بتستخدم** Wheel (`<<use>>`)، فأي تغيير في Wheel ممكن يأثر على Car.

> [!IMPORTANT]
> الفرق بين **Inheritance** و **Realization**: الاتنين **مثلث فاضي**. الـ Inheritance **خط متصل**، والـ Realization **خط منقّط**.
> والفرق بين **Aggregation** و **Composition**: المعيّن **فاضي** (الجزء يعيش لوحده) أو **مليان** (الجزء بيموت مع الكل).

---

## 4. مثال كامل — Class Diagram Example

![شكل 5: Class diagram: Course (1..*)—(1..*) Subject، Subject (1..*)—(1..*) Student، Subject (1..*)—(1..*) <<Abstract>>Staff، و Instructor و Lecturer تحت Staff](img/sad/sec05/example.webp)

| Class | Attributes | Methods |
|---|---|---|
| **Course** | `-courseId: String`، `-courseName: String` | `+Course(String courseName)`، `+setCourseName()`، `+getCourseName()`، `+getCourseId()` |
| **Subject** | `-subjectID`، `-subjectName: String`، `-numberOfCredits: int` | constructor، setters/getters، `+setCredit(int)`، `+getCredit(): int` |
| **Student** | `-studentID`، `-firstName`، `-lastName`، `-email`، `-phone`، `-address` | `+setFirstName()`، `+getFirstName(): String` |
| **<<Abstract>> Staff** | `-nic`، `-email`، `-salary: double`، `-address`، `-mobile` | `+setEmail()`، `+getEmail()`، `+setMobile()` |
| **Instructor** | `-practicalHours: int` | `+setHours()`، `+getHours(): int` |
| **Lecturer** | `-lectureHours: int` | `+setHours()`، `+getHours(): int` |

**قراءة المثال:**
- **Course ↔ Subject (1..* / 1..*)**: الكورس فيه مادة أو أكتر، والمادة ممكن تكون في كورس أو أكتر.
- **Subject ↔ Student (1..* / 1..*)**: الطالب بياخد مادة أو أكتر، والمادة فيها طالب أو أكتر.
- **Subject ↔ Staff (1..* / 1..*)**: كل مادة بيدرّسها staff واحد أو أكتر.
- **Staff** كلاس **abstract** (`<<Abstract>>`) ماينفعش ناخد منه object، و**Instructor** و **Lecturer** بيرثوه (المثلث الفاضي). كل واحد بيضيف attribute خاص بيه (practicalHours / lectureHours).
- كل الـ **attributes private (-)** وكل الـ **methods public (+)** ← **encapsulation**.

---

## ✅ الخلاصة

- **Class diagram** = بيُستخدم في **interface specification** عشان الـ objects تتصمم بالتوازي · **Class** = objects ليها نفس attributes/methods/relationships/semantics.
- **تشريح الـ class:** Name · Attributes (local/instance/static) · Methods · Responsibilities (اختياري).
- **Visibility:** `+` public · `-` private · `#` protected · `~` package.
- **Dependency** (منقّط + سهم مفتوح، `<<use>>`) · **Association** (خط متصل؛ directed، reflexive، multiplicity).
- **Aggregation** = معيّن **فاضي** (catalog part-whole) · **Composition** = معيّن **مليان** (physical part-whole).
- **Inheritance** = مثلث فاضي + **خط متصل** · **Realization** = مثلث فاضي + **خط منقّط** (supplier بيحدد behavior والـ client ينفّذه).
- **Multiplicity:** `1` · `0..1` · `0..*` · `1..*`.
