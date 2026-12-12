# امتحان ميدترم SAD 2024/2025 بالحل

> [!NOTE]
> **Midterm Exam, Fall 2024/2025** · System Analysis & Design (ISM 314) · د. نجوى ياسين · **20 درجة · ساعة واحدة**.
> 3 أسئلة: **MCQ (10)** · **Conceptual ERD (5)** · **أخطاء DFD (5)**. الإجابات النموذجية دي متحلولة من المحاضرات (مش من الورقة المصورة، لأن فيها إجابات طالب غلط في كذا سؤال).

---

## Question 1: Choose the Correct Answer [10 Marks]

| # | السؤال (مختصر) | الإجابة ✅ | ليه |
|---|---|---|---|
| 1 | …is the process of understanding and specifying in detail **what the IS should accomplish** | **a) System analysis** | تعريف الـ system analysis |
| 2 | Requirements that specify the **delivered product must behave in a particular way** (execution speed, reliability) | **b) Product requirements** | نوع من الـ non-functional (product / organizational / external) |
| 3 | A statement that identifies a **capability, characteristic or constraint**… unambiguous, testable or measurable | **a) Requirements** | تعريف الـ requirement |
| 4 | "The system shall allow students to **add and drop courses**" | **a) Functional requirements** | بيوصف **وظيفة** النظام |
| 5 | SDLC includes requirement analysis, design, development, implementation and maintenance | **a) True** | |
| 6 | Software programs that **automate the drawing and analysis of system models** and translate them into programs | **d) CASE tools** | |
| 7 | …ensures **no conflicts or contradictions** in the system description | **a) Requirement consistency** | Completeness = كل الخدمات موجودة |
| 8 | "The product shall ensure that **only authorized users** gain access" | **b) Non-functional requirements** | **Security** = non-functional ⚠️ |
| 9 | …is a **plan-driven** model with **separate and distinct phases** | **b) Waterfall model** | ⚠️ مش incremental |
| 10 | An **initial version** of a system used to demonstrate concepts and try out design options | **b) Prototype** | |

> [!WARNING]
> **فخاخ السؤال ده:** الـ **security** (سؤال 8) **non-functional** حتى لو مكتوبة بـ "The product shall"، والـ **plan-driven بمراحل منفصلة** (سؤال 9) هو **Waterfall**.

---

## Question 2: Draw the Conceptual ERD [5 Marks]

> **الحالة (مختصرة):** شركة عندها **sales offices** (office number، location). كل office فيه **employee أو أكتر** (employee id، name)، والـ employee في **office واحد بس**. كل office ليه **employee واحد بيديره** (manager من نفس الـ office). الشركة بتعرض **properties** (property id، location = address، city، state، zip). كل property **listed في office واحد بالظبط**، والـ office ممكن يكون عنده **0 أو أكتر** properties. كل property ليها **owner أو أكتر** (owner id، owner name)، والـ owner ممكن يملك **property أو أكتر**. وفي attribute على العلاقة: **percent owned**.

### الكيانات والـ attributes

| Entity | Attributes |
|---|---|
| **SALES OFFICE** | **Office_Number** (PK)، Location |
| **EMPLOYEE** | **Emp_ID** (PK)، Emp_Name |
| **PROPERTY** | **Property_ID** (PK)، Location **(composite: Address, City, State, Zip)** |
| **OWNER** | **Owner_ID** (PK)، Owner_Name |

### العلاقات

| العلاقة | بين | Cardinality |
|---|---|---|
| **Assigned to** | Sales Office — Employee | Office **1..N** employees · Employee **1 (و 1 بس)** office ← **1:M** |
| **Manages** | Employee — Sales Office | Office **1 manager بالظبط** · Employee يدير **0 أو 1** ← **1:1** |
| **Lists** | Sales Office — Property | Office **0..N** properties · Property **1 بالظبط** ← **1:M** (optional عند الـ office) |
| **Owns** | Owner — Property | Property **1..N** owners · Owner **1..N** properties ← **M:N** بـ attribute **Percent_Owned** |

```mermaid
erDiagram
    SALES_OFFICE ||--|{ EMPLOYEE : "is assigned"
    EMPLOYEE |o--|| SALES_OFFICE : manages
    SALES_OFFICE ||--o{ PROPERTY : lists
    PROPERTY ||--|{ OWNERSHIP : "owned via"
    OWNER ||--|{ OWNERSHIP : holds
    SALES_OFFICE {
        string Office_Number PK
        string Location
    }
    EMPLOYEE {
        string Emp_ID PK
        string Emp_Name
    }
    PROPERTY {
        string Property_ID PK
        string Address
        string City
        string State
        string Zip
    }
    OWNER {
        string Owner_ID PK
        string Owner_Name
    }
    OWNERSHIP {
        float Percent_Owned
    }
```

> [!TIP]
> العلاقة **M:N** اللي عليها attribute (**percent owned**) بتترسم في الـ conceptual ERD **كـ associative entity** (OWNERSHIP) أو كعلاقة M:N عليها الـ attribute. والـ **Location** في PROPERTY **composite attribute**، وفي الرسم اتفكت لمكوناتها.

---

## Question 3: State Five Errors in the Following DFD [5 Marks]

![شكل 1: DFD الامتحان: Administrator و Student، والـ processes 1.1 Add Class و 2.1 Drop Class و 3.1 Check registration status و 4.1 Schedule Verification و 5.1 و 6.1 Add class to schedule، والـ data stores P2 Subject/Class و F2 Student schedule و F3 Course Schedule و Student Info](img/sad/exam-mid24/dfd.webp)

**أخطاء ممكن تكتبها (أي 5):**

| # | الخطأ | القاعدة المكسورة |
|---|---|---|
| 1 | **data flow "Class Info" من data store (P2 Subject/Class) لـ data store (F2 Student schedule) مباشرةً** | ممنوع **store → store**، لازم process في النص |
| 2 | **الـ Student (external entity) بيبعت مباشرةً للـ data store "Student Info"** | ممنوع **entity → store** مباشرةً |
| 3 | الـ data flow بين Student و Student Info **مالوش اسم** (متعلّم بدايرة) | كل data flow **لازم يكون ليه اسم** |
| 4 | الـ data store "Student Info" **مالوش رقم/ID** (زي D1) | كل data store ليه **رقم** و اسم |
| 5 | **Process 5.1 و 6.1 ليهم نفس الاسم "Add class to schedule"** | كل process **فريدة** باسم فعل بيوصف تحويل مختلف |
| 6 | **Process 1.1 Add Class**: الـ output "Class Info" **مش داخل على أي حاجة** (سهم معلّق) | كل flow لازم يوصل لعنصر (process / store / entity) |
| 7 | **ترقيم الـ processes** (1.1، 2.1، 3.1…) مش متسق في نفس المستوى | processes نفس الـ DFD تترقم بنفس النظام (1، 2، 3… أو 1.1، 1.2…) |

> [!TIP]
> اكتب كل خطأ **+ القاعدة**: مثلًا "Data cannot move directly from one data store to another; a process must be in between". كده بتاخد الدرجة كاملة.

---

## ✅ الخلاصة

- **MCQ:** System analysis · Product req · Requirements · Functional · True · CASE · Consistency · **Non-functional (security)** · **Waterfall** · Prototype.
- **ERD:** 4 entities · Assigned (1:M) · Manages (1:1) · Lists (1:M optional) · Owns (**M:N + Percent_Owned**) · Location **composite**.
- **DFD:** store↔store · entity↔store · flow بدون اسم · store بدون رقم · processes مكررة · flow معلّق.
