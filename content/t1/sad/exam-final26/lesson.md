# امتحان فاينل SAD 2025/2026 بالحل

> [!NOTE]
> **Final Exam, Fall 2025/2026** · ISM 314 · د. نجوى ياسين · **40 درجة · ساعتين** · 4 أسئلة:
> **MCQ (14)** · **Activity diagram (8)** · **Class diagram + Unary ERD (6)** · **Requirements + Use case (12)**.

> [!TIP]
> لاحظ إن **أسئلة كتير متكررة** من فاينل 2025 (Prototyping، Business rules، Encapsulation، Abstraction، Waterfall، Polymorphism، Prerequisite ERD، ATM use case). وفي أسئلة جديدة على **Sequence / Communication diagrams**.

---

## Question 1: Choose the Correct Answer [14 Marks]

| # | السؤال (مختصر) | الإجابة ✅ |
|---|---|---|
| 1 | Special kind of association where an **aggregate object contains constituent parts**, a **"has-a"** relationship | **c) Aggregation** |
| 2 | Prototyping is helpful when… | **b) Developers are not clear about the user requirements** |
| 3 | A class that **cannot be instantiated** and is used as a base class | **c) Abstract class** |
| 4 | Library: a **limit on books** and a **two-week loan period** | **b) Business rules** |
| 5 | **Separates the external aspects** of an object from its hidden internal details | **c) Encapsulation** |
| 6 | **Isolates the important aspects** and suppresses the unimportant | **b) Abstraction** |
| 7 | Modelling a negotiation protocol where the **precise timing and sequence of messages** is vital | **c) Sequence Diagram** |
| 8 | A **plan-driven** model with **separate and distinct phases** | **b) Waterfall model** |
| 9 | The **same operation behaves differently** for different classes | **d) Polymorphism** |
| 10 | When is a **communication diagram** more suitable than a sequence diagram? | **b) When a high-level overview of which objects communicate with whom is needed (system topology)** |
| 11 | "The system shall allow students to **add and drop courses**" | **b) Functional Requirement** |
| 12 | "The system shall be **available in English, German and French**" | **d) External Requirement** |
| 13 | The **vertical dashed line** below an object's rectangle in a sequence diagram | **c) The object's lifeline, showing its existence over time** |
| 14 | A **dashed line arrowhead** on a message line indicates… | **c) A reply (return) message** |

> [!NOTE]
> **سؤال 12:** دعم اللغات **مش وظيفة** (مش functional/behavioral) ولا business rule؛ هو **non-functional**، ومن بين الاختيارات المتاحة الأقرب هو **External Requirement**.
> **Sequence vs Communication:** الـ **sequence** بيركّز على **الترتيب الزمني** للرسايل · الـ **communication** بيركّز على **مين بيكلّم مين** (الروابط بين الـ objects).
> **في الـ sequence diagram:** سهم **مصمت** بـ رأس مليان = **synchronous message** · خط **منقّط** = **reply** · الخط الرأسي المنقّط = **lifeline** · المستطيل الرفيع عليه = **activation box**.

---

## Question 2: Activity Diagram with Swim Lanes [8 Marks]

> **السيناريو (Online shopping):** العميل **بيعمل order** وبعدين **يدّي رقم الكريدت كارد**. الـ **Order Clerk** بيستلم ويسجّل الـ order ويجمع بيانات الكارت. الـ **Accounting** بيعالج الـ order ويتحقق من الكارت، وبعد الدفع يبعت التفاصيل للـ **Shipping**. الـ Shipping **يغلّف ويوصّل** للعميل، وبعد التوصيل **يبعت إشعار** للـ Accounting. الـ Accounting **يسجّل بيانات الشحن ويطلع invoice**. وفي الآخر العميل **يستلم تأكيد** إن الأوردر خلص.

```mermaid
flowchart TB
    subgraph Customer
        S((Start)) --> A1[Place order]
        A2[Provide credit card number]
        A9[Receive order completion confirmation]
    end
    subgraph Order_Clerk["Order Clerk"]
        B1[Receive and record order details]
        B2[Collect credit card information]
    end
    subgraph Accounting["Accounting Department"]
        C1[Process order]
        C2[Verify credit card]
        C3[Record shipping information]
        C4[Issue invoice]
    end
    subgraph Shipping["Shipping Department"]
        D1[Pack ordered items]
        D2[Deliver to customer]
        D3[Send shipment confirmation]
    end
    A1 --> A2 --> B1 --> B2 --> C1 --> C2 --> D1 --> D2 --> D3 --> C3 --> C4 --> A9 --> E((End))
```

> [!TIP]
> **4 swim lanes** بأسماء الـ participants · كل activity **فعل + مفعول** · الأسهم بتعدّي بين الـ lanes حسب **مين بيعمل الخطوة**. ممكن تزوّد **decision** بعد Verify credit card: `[valid]` ← Shipping و `[invalid]` ← reject (إضافة منطقية مش مطلوبة في النص).

---

## Question 3

### A) Class Diagram [4 Marks]

> الـ **user** ممكن يكون **authorized على workstations كتير**. كل **authorization** ليها **priority** و **access privileges**. الـ user ليه **home directory لكل workstation** متصرّح عليها، لكن **كذا workstation وكذا user ممكن يشاركوا نفس الـ home directory**.

```mermaid
classDiagram
    class User {
        -userID: String
        -name: String
    }
    class Workstation {
        -name: String
    }
    class Authorization {
        -priority: int
        -accessPrivileges: String
    }
    class Directory {
        -name: String
    }
    User "*" -- "*" Workstation : authorized on
    User .. Authorization : association class
    Workstation .. Authorization : association class
    Authorization "*" --> "1" Directory : home directory
```

| العنصر | ليه |
|---|---|
| **User *..* Workstation** | user على workstations كتير، والـ workstation عليها users كتير |
| **Authorization = association class** (priority، privileges) | الـ priority والصلاحيات **خاصة بكل (user, workstation)** |
| **Authorization * → 1 Directory** | كل authorization ليها **home directory واحد**، والـ directory ممكن **يتشارك** بين authorizations كتير |

### B) Unary ERD [2 Marks]

```mermaid
erDiagram
    SUBJECT }o--o{ SUBJECT : "is prerequisite for"
    SUBJECT {
        string Subject_Code PK
        string Subject_Name
    }
```

- **Degree: Unary (recursive)** · **Cardinality: Many-to-Many (M:N)** · optional في الناحيتين.

---

## Question 4: ATM Use Case Diagram [12 Marks]

> العميل **بيدخّل الكارت والـ PIN** (GUI) فيبدأ **session**، وبعد **PIN authentication** بس يقدر: **يسحب** (يختار account ومبلغ)، **يشوف الرصيد**، **يودع** (يختار account ويدخّل كاش)، **يحوّل** لحساب تاني. لو دخّل **PIN غلط كذا مرة** ← **card retention أو session termination**. الـ **operator**: **startup** (يشغّل الماكينة، يدخّل الكاش المتاح، يتوصّل بالبنك) و **shutdown** (يقفل ويقطع الاتصال بالبنك).

### 1) Functional vs Non-functional [4 Marks]

| Functional ✅ | Non-functional ⚙️ |
|---|---|
| Start a session by inserting the card and entering the PIN | **Security:** transactions only after successful **PIN verification** |
| Withdraw cash (select account + amount) | **Usability:** interaction through a **graphical user interface (GUI)** |
| Check account balance | **Reliability/Security:** retain the card or end the session after repeated wrong PINs |
| Deposit money (select account + insert cash) | **Availability:** ATM stays operational, with shutdown only when not in use or under maintenance |
| Transfer funds to another account | **Interoperability:** communication link with the **bank's system** |
| Operator: system startup (power on, enter cash amount, connect to bank) | |
| Operator: system shutdown (power off, disconnect from bank) | |

### 2) Use Case Diagram [8 Marks]

```mermaid
flowchart LR
    C["🧍 Customer"]
    O["🧍 Operator"]
    B["🏦 Bank System"]
    subgraph ATM["ATM System"]
        S([Start session / Insert card])
        V([Validate PIN])
        W([Withdraw cash])
        BAL([Check balance])
        D([Deposit money])
        T([Transfer funds])
        R([Retain card / Terminate session])
        SU([System startup])
        SD([System shutdown])
    end
    C --- S
    C --- W
    C --- BAL
    C --- D
    C --- T
    S -. "include" .-> V
    W -. "include" .-> V
    BAL -. "include" .-> V
    D -. "include" .-> V
    T -. "include" .-> V
    R -. "extend (wrong PIN many times)" .-> V
    O --- SU
    O --- SD
    W --- B
    BAL --- B
    D --- B
    T --- B
    SU --- B
    SD --- B
```

| العنصر | التفصيل |
|---|---|
| **Actors** | **Customer** (primary) · **Operator** (primary) · **Bank System** (secondary) |
| **«include»** | كل معاملة **لازم** تعدّي على **Validate PIN** (valid session إجباري) |
| **«extend»** | **Retain card / Terminate session** بيحصل **بشرط** (PIN غلط كذا مرة) = alternative flow |
| **Operator** | **Startup** (إدخال الكاش + الاتصال بالبنك) · **Shutdown** (قطع الاتصال) |

> [!IMPORTANT]
> **اتجاه الأسهم:** «include» من الـ use case الأساسي **للـ use case المضمّن** (Withdraw ⇢ Validate PIN) · «extend» من **الـ use case الإضافي للأساسي** (Retain card ⇢ Validate PIN).

---

## ✅ الخلاصة

- **MCQ:** Aggregation · not clear · Abstract class · Business rules · Encapsulation · Abstraction · **Sequence** · Waterfall · Polymorphism · **Communication = topology** · Functional · External · **Lifeline** · **Reply message**.
- **Activity:** 4 swim lanes (Customer / Order Clerk / Accounting / Shipping).
- **Class:** User *..* Workstation + **Authorization association class** + **home Directory (shared)**.
- **Unary ERD:** Subject prerequisite **M:N recursive**.
- **Use case:** Customer + Operator + Bank · **include Validate PIN** · **extend Retain card**.
