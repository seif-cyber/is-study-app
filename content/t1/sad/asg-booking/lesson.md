# أسايمنت SAD بالحل: Online Appointment Booking System

> [!NOTE]
> **System Analysis & Design Assignment:** مركز طبي عايز سيستم **حجز مواعيد أونلاين**. المطلوب: **Task 1: Use Case Diagram** و **Task 2: ERD** (entities، attributes، relationships، cardinality).

> [!TIP]
> نفس نوع أسئلة الفاينل: **اقرأ السيناريو وطلّع الأسماء (nouns) ← entities/actors، والأفعال (verbs) ← use cases/relationships.**

## السيناريو باختصار

- **المريض (Patient):** يعمل account (الاسم، الإيميل، التليفون، الباسورد) ← يسجّل دخول ← يتصفح الدكاترة (التخصص، أيام الشغل، المواعيد المتاحة) ← **يحجز** (دكتور + تاريخ + slot) ← تأكيد. ويقدر **يشوف** مواعيده القادمة والقديمة و **يلغي** حسب الـ cancellation policy.
- **الدكتور (Doctor):** ID، اسم، تخصص، بيانات تواصل، جدول شغل. **يشوف مواعيد اليوم** و **يحدّث الـ availability**.
- **قواعد:** مفيش **مريضين يحجزوا نفس الـ slot مع نفس الدكتور**، ولما ميعاد يتلغي **الـ slot يرجع متاح**.
- **موظف الاستقبال (Receptionist):** يشوف كل الحجوزات، يحجز نيابة عن مريض، يعدّل أو يلغي.
- **الأدمن (System Administrator):** يدير الـ user accounts والبيانات الأساسية.

---

## Task 1: Use Case Diagram

### 1) الـ Actors

| Actor | النوع | ليه |
|---|---|---|
| **Patient** | Primary | المستخدم الأساسي اللي بيحجز |
| **Doctor** | Primary | بيشوف مواعيده ويحدّث الـ availability |
| **Receptionist** | Primary | بيدير الحجوزات نيابة عن المرضى |
| **System Administrator** | Primary | بيدير الحسابات وبيانات السيستم |

> [!NOTE]
> ممكن تضيف **Email/SMS Service** كـ **secondary actor** لو اعتبرت إن الـ confirmation بيتبعت بره السيستم. ده اختياري.

### 2) الـ Use cases لكل Actor

| Actor | Use cases |
|---|---|
| **Patient** | Register account · Log in · Browse doctors · View available slots · **Book appointment** · View appointments (upcoming/previous) · **Cancel appointment** |
| **Doctor** | Log in · View daily appointments · Update availability |
| **Receptionist** | Log in · View all bookings · Book appointment (on behalf of patient) · Update appointment · Cancel appointment |
| **Administrator** | Log in · Manage user accounts · Maintain system information (specializations, doctors' data) |

### 3) و 4) الـ Use Case Diagram مع العلاقات

```mermaid
flowchart LR
    P["🧍 Patient"]
    D["🧍 Doctor"]
    R["🧍 Receptionist"]
    A["🧍 System Administrator"]
    subgraph SYS["Online Appointment Booking System"]
        REG([Register account])
        LOG([Log in])
        BRW([Browse doctors])
        SLT([View available slots])
        BK([Book appointment])
        CHK([Check slot availability])
        CNF([Send booking confirmation])
        VA([View my appointments])
        CN([Cancel appointment])
        POL([Apply cancellation policy])
        UP([Update appointment])
        VALL([View all bookings])
        VD([View daily appointments])
        UA([Update availability])
        MU([Manage user accounts])
        MS([Maintain system information])
    end
    P --- REG
    P --- BRW
    P --- BK
    P --- VA
    P --- CN
    R --- VALL
    R --- BK
    R --- UP
    R --- CN
    D --- VD
    D --- UA
    A --- MU
    A --- MS
    SLT -. "extend" .-> BRW
    BK -. "include" .-> LOG
    BK -. "include" .-> CHK
    BK -. "include" .-> CNF
    CN -. "include" .-> POL
    VA -. "include" .-> LOG
    UA -. "include" .-> LOG
    MU -. "include" .-> LOG
```

| العلاقة | الشرح |
|---|---|
| **Book ⟶ «include» Check slot availability** | لازم دايمًا يتأكد إن الـ slot **فاضي** (القاعدة اللي بتمنع حجز نفس الـ slot مرتين) |
| **Book ⟶ «include» Send confirmation** | كل حجز ناجح **لازم** يتأكد للمريض |
| **Cancel ⟶ «include» Apply cancellation policy** | الإلغاء **دايمًا** بيتشيّك على السياسة، وبعده الـ slot **يرجع متاح** |
| **View available slots ⟶ «extend» Browse doctors** | اختياري: المريض ممكن يتصفح من غير ما يفتح المواعيد |
| **Log in (include)** | كل العمليات (ماعدا Register و Browse) محتاجة login |
| **Receptionist ⟶ Book / Cancel** | نفس الـ use cases بتاعة المريض، بس **نيابة عنه** |

> [!IMPORTANT]
> **include** = خطوة **إجبارية** جوه الـ use case الأساسي (السهم من الأساسي للمضمَّن). **extend** = سلوك **اختياري/مشروط** (السهم من الـ extension للأساسي). وممكن تعمل **generalization**: Patient و Doctor و Receptionist و Admin يورّثوا من **User** في الـ Log in.

---

## Task 2: Entity Relationship Diagram (ERD)

### 5) الـ Entities والـ Attributes

| Entity | Attributes (PK **مخطوط**، FK *مائل*) |
|---|---|
| **PATIENT** | **PatientID**, FullName, Email, Phone, Password |
| **DOCTOR** | **DoctorID**, Name, Phone, Email *(contact info)*, *SpecializationID* |
| **SPECIALIZATION** | **SpecializationID**, Name |
| **TIME_SLOT** (Schedule/Availability) | **SlotID**, *DoctorID*, Date, StartTime, EndTime, WorkingDay, Status (Available/Booked) |
| **APPOINTMENT** | **AppointmentID**, *PatientID*, *SlotID*, *ReceptionistID* (nullable), BookingDate, Status (Booked/Cancelled/Completed) |
| **RECEPTIONIST** | **ReceptionistID**, Name, Email, Password |
| **ADMINISTRATOR** | **AdminID**, Name, Email, Password |

> [!TIP]
> Specialization ممكن تفضل **attribute** في DOCTOR بس، وده مقبول. فصلها كـ entity أحسن لأن الأدمن "maintains basic information".

### 6) و 7) الـ Relationships والـ Cardinality

| العلاقة | Cardinality | الشرح |
|---|---|---|
| PATIENT **books** APPOINTMENT | **One-to-Many** | المريض ليه مواعيد كتير، وكل ميعاد لمريض **واحد** |
| DOCTOR **has** TIME_SLOT | **One-to-Many** | الدكتور ليه slots كتير، وكل slot لدكتور واحد |
| TIME_SLOT **is reserved by** APPOINTMENT | **One-to-Zero-or-One** (active) | الـ slot عليه **ميعاد واحد بالكتير** ← بيمنع الحجز المزدوج |
| SPECIALIZATION **classifies** DOCTOR | **One-to-Many** | التخصص فيه دكاترة كتير، والدكتور ليه تخصص واحد |
| RECEPTIONIST **manages** APPOINTMENT | **One-to-Many** (optional) | الاستقبال ممكن يحجز/يعدّل مواعيد كتير، والميعاد ممكن مايكونش ليه receptionist |
| ADMINISTRATOR **manages** user accounts | **One-to-Many** | (Patient/Doctor/Receptionist) |

> [!NOTE]
> **ليه APPOINTMENT entity لوحده؟** لأن العلاقة بين **Patient و Doctor** هي **M : N** (المريض بيروح لدكاترة كتير والدكتور عنده مرضى كتير)، فبنفكّها بـ **associative entity** هو الـ APPOINTMENT، وبيتربط بالدكتور عن طريق الـ TIME_SLOT.

```mermaid
erDiagram
    PATIENT ||--o{ APPOINTMENT : books
    DOCTOR ||--o{ TIME_SLOT : has
    TIME_SLOT ||--o| APPOINTMENT : "reserved by"
    SPECIALIZATION ||--|{ DOCTOR : classifies
    RECEPTIONIST |o--o{ APPOINTMENT : manages
    PATIENT {
        int PatientID PK
        string FullName
        string Email
        string Phone
        string Password
    }
    DOCTOR {
        int DoctorID PK
        string Name
        string Phone
        string Email
        int SpecializationID FK
    }
    SPECIALIZATION {
        int SpecializationID PK
        string Name
    }
    TIME_SLOT {
        int SlotID PK
        int DoctorID FK
        date SlotDate
        time StartTime
        time EndTime
        string Status
    }
    APPOINTMENT {
        int AppointmentID PK
        int PatientID FK
        int SlotID FK
        int ReceptionistID FK
        date BookingDate
        string Status
    }
    RECEPTIONIST {
        int ReceptionistID PK
        string Name
        string Email
    }
```

### القواعد في التصميم (Business rules)

- **منع الحجز المزدوج:** `UNIQUE(SlotID)` على المواعيد الـ active، أو `Status` في TIME_SLOT يبقى **Booked**.
- **الإلغاء:** `Appointment.Status = Cancelled` ← `TimeSlot.Status = Available` تاني.
- **Upcoming vs Previous:** بتتحسب من تاريخ الـ slot مقارنةً بالنهارده (مش محتاجة attribute).

---

## ✅ الخلاصة

- **Actors:** Patient · Doctor · Receptionist · System Administrator.
- **Use cases أساسية:** Register/Login · Browse doctors · **Book** (include: check availability + confirmation) · View · **Cancel** (include: policy) · Update availability · Manage accounts.
- **Entities:** Patient · Doctor · Specialization · Time Slot · Appointment · Receptionist · Admin.
- **Cardinality:** Patient 1:M Appointment · Doctor 1:M Slot · Slot 1:0..1 Appointment (يمنع الحجز المزدوج) · Patient–Doctor **M:N** بيتفك بالـ Appointment.
