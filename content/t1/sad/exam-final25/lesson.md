# امتحان فاينل SAD 2024/2025 بالحل

> [!NOTE]
> **Final Exam, Fall 2024/2025** · ISM 314 · د. نجوى ياسين · **40 درجة · ساعتين** · 6 أسئلة:
> **MCQ (10)** · **Activity diagram (8)** · **Class diagram (6)** · **Requirements + Use case (8)** · **أخطاء DFD (4)** · **Unary ERD (4)**.

---

## Question 1: Choose the Correct Answer [10 Marks]

| # | السؤال (مختصر) | الإجابة ✅ |
|---|---|---|
| 1 | Relationship between a **superclass and its subclasses**; the superclass holds common attributes… | **c) Generalization relationship** |
| 2 | A **necessary attribute** in a system; a statement identifying a capability, characteristic or quality factor | **d) Requirements** |
| 3 | Library system: a **limit on the number of books** and a **two-week loan period** | **b) Business rules** |
| 4 | **Separates the external aspects** of an object from the **hidden internal implementation** | **c) Encapsulation** |
| 5 | **Isolates the important aspects** for some purpose and suppresses the unimportant ones | **b) Abstraction** |
| 6 | Prototyping is helpful when… | **b) Developers are not clear about the user requirements** |
| 7 | Software that **automates the drawing and analysis of system models** | **d) CASE tools** |
| 8 | A **plan-driven** model with **separate and distinct phases** | **b) Waterfall model** |
| 9 | The **same operation behaves differently** for different classes | **d) Polymorphism** |
| 10 | The one who **bridges the gap** between business users and computer techniques | **b) System analyst** |

> [!TIP]
> **Encapsulation** = إخفاء التفاصيل الداخلية (information hiding) · **Abstraction** = التركيز على المهم وتجاهل الباقي · **Polymorphism** = نفس العملية بسلوك مختلف · **Business rule** = قيد على إزاي الـ business بيتدار.

---

## Question 2: Activity Diagram with Swim Lanes [8 Marks]

> **السيناريو:** العميل بيدخّل **مبلغ السحب**، والبنك **بيشيّك الرصيد** (لو الرصيد **≥** المبلغ ← قبول). لو اتقبل: الـ ATM **يطلّع الفلوس** و**يعرض الرصيد الجديد**، والبنك **يحدّث الرصيد**. لو اترفض: الـ ATM **يعرض الرصيد** للعميل.

**Swim lanes:** **Customer** · **ATM** · **Bank**

```mermaid
flowchart TB
    subgraph Customer
        S((Start)) --> A[Insert withdrawal amount]
    end
    subgraph ATM
        B[Send request to bank]
        E[Eject money]
        F[Display new balance]
        R[Display balance]
        J{{Join}}
    end
    subgraph Bank
        C[Check balance]
        D{balance >= amount?}
        U[Update balance]
    end
    A --> B --> C --> D
    D -- "[accepted]" --> FK{{Fork}}
    FK --> E --> F --> J
    FK --> U --> J
    D -- "[rejected]" --> R
    J --> X((End))
    R --> X
```

> [!IMPORTANT]
> **عناصر الدرجة:** initial node · **swim lanes بالأسماء** · activities بأفعال · **decision بـ guard conditions** ([accepted] / [rejected]) · **fork/join** لإن صرف الفلوس وتحديث الرصيد بيحصلوا **في نفس الوقت** · final node.

---

## Question 3: Class Diagram [6 Marks]

> كل **person** بيشتغل في **company** وبياخد **salary**، وليه name و ID و job title. الشخص ممكن يشتغل في **أكتر من company** (ليها name و address). الـ **manager بيقيّم performance rate** لكل worker.

```mermaid
classDiagram
    class Person {
        -ID: String
        -name: String
        -jobTitle: String
    }
    class Company {
        -name: String
        -address: String
    }
    class WorksFor {
        -salary: double
    }
    class Evaluation {
        -performanceRate: int
    }
    Person "1..*" -- "1..*" Company : works for
    Person .. WorksFor : association class
    Company .. WorksFor : association class
    Person "0..1" -- "*" Person : evaluates (manager - worker)
    Person .. Evaluation : association class
```

| العنصر | ليه كده |
|---|---|
| **Person *..* Company** | الشخص ممكن يشتغل في **أكتر من شركة**، والشركة فيها **أكتر من شخص** ← **many-to-many** |
| **WorksFor (association class)** فيه **salary** | المرتب **بيعتمد على الشخص والشركة مع بعض** (الشخص ممكن ياخد مرتب مختلف في كل شركة) |
| **Reflexive association "evaluates"** على Person | الـ manager **هو نفسه Person** بيقيّم Persons تانيين |
| **performanceRate** على العلاقة | التقييم **خاص بالعلاقة** بين manager و worker |

> [!NOTE]
> حل مقبول برضه: تحط **salary** و **jobTitle** في Person (لو افترضت شركة واحدة)، لكن الأدق إن **salary على association class** لأن الشخص ممكن يشتغل في كذا شركة.

---

## Question 4: ATM Requirements & Use Case Diagram [8 Marks]

> الـ ATM بيقدّم خدمات: **سحب** و **إيداع كاش** لحاملي الكروت، و**bank customers** كمان يقدروا **يودعوا شيكات**. الـ **maintenance operator** بيملا الـ ATM فلوس، **ويسترجع الكروت المبلوعة** و**الشيكات المودعة**. كل المعاملات **آمنة** والـ **response time ثانية واحدة**.

### 1) Functional vs Non-functional

| Functional ✅ | Non-functional ⚙️ |
|---|---|
| Card holders can **withdraw money** | All transactions must be **secure** (Security) |
| Card holders can **deposit cash** | **Response time = 1 second** (Performance) |
| Bank customers can **deposit cheques** | |
| Operator can **refill the ATM with money** | |
| Operator can **retrieve swallowed cards** | |
| Operator can **retrieve deposited cheques** | |

### 2) Use Case Diagram

```mermaid
flowchart LR
    CH["🧍 Card Holder"]
    BC["🧍 Bank Customer"]
    OP["🧍 Maintenance Operator"]
    subgraph ATM_System["ATM System"]
        W([Withdraw money])
        DC([Deposit cash])
        DQ([Deposit cheque])
        RF([Refill ATM with money])
        RC([Retrieve swallowed cards])
        RQ([Retrieve deposited cheques])
    end
    BC -. "generalization (is a)" .-> CH
    CH --- W
    CH --- DC
    BC --- DQ
    OP --- RF
    OP --- RC
    OP --- RQ
```

- **Actors:** Card Holder · **Bank Customer** (specialization من Card Holder، بيورث السحب والإيداع ويزوّد إيداع الشيكات) · Maintenance Operator.
- **System boundary** = مستطيل "ATM System" والـ use cases جواه.

---

## Question 5: State the Errors in the Following DFD [4 Marks]

![شكل 1: نفس DFD المحاضرة: Customer و process 1 Open new account و process 2 Frizzing a customer account و process 3 Prepare the monthly account report و stores Customer accounts و customer data و Accountant department](img/sad/lec08/err-example.webp)

| # | الخطأ | القاعدة |
|---|---|---|
| 1 | **Process 1 "Open new account"** ليها inputs بس (New account application، Account data، customer data) | **Black hole** |
| 2 | **Process 2 "Frizzing a customer account"** ليها outputs بس | **Miracle** |
| 3 | الـ data store **"Customer accounts"** بيتكتب فيه بس ومحدش بيقرا منه، والـ **"customer data"** بيتقرا منه بس ومحدش بيكتب فيه | بيانات المخزن مالهاش مصدر/استخدام ← الـ flows **في الاتجاه الغلط** |
| 4 | الـ data stores **من غير رقم** (D1، D2) | كل store ليه ID |

---

## Question 6: Unary ERD [4 Marks]

> **CS bylaw:** أي subject ممكن يكون **prerequisite** لـ subjects تانية.

```mermaid
erDiagram
    SUBJECT }o--o{ SUBJECT : "is prerequisite for"
    SUBJECT {
        string Subject_Code PK
        string Subject_Name
        int Credit_Hours
    }
```

- **Degree:** **Unary (recursive)**: العلاقة بين الـ entity ونفسها.
- **Cardinality:** **Many-to-Many (M:N)**: الـ subject ممكن يكون ليه **كذا prerequisite**، وممكن يكون prerequisite **لكذا subject**.
- **Optionality:** **optional (0)** في الناحيتين: في مواد مالهاش prerequisite، ومواد مش prerequisite لحاجة.

> [!TIP]
> لو اتحولت لجداول: M:N unary بتعمل **جدول جديد** (PREREQUISITE: Subject_Code, Prereq_Code) والاتنين **FK لنفس الجدول**.

---

## ✅ الخلاصة

- **MCQ:** Generalization · Requirements · Business rules · Encapsulation · Abstraction · not clear · CASE · Waterfall · Polymorphism · System analyst.
- **Activity:** 3 swim lanes (Customer / ATM / Bank) + decision بـ guards + fork/join.
- **Class:** Person *..* Company + **association class (salary)** + **reflexive evaluates (performanceRate)**.
- **Use case:** Card Holder ← Bank Customer (generalization) + Operator · NFR: **security** و **1 sec response**.
- **DFD:** black hole · miracle · stores بدون مصدر/استخدام.
- **Unary ERD:** Subject prerequisite **M:N recursive**.
