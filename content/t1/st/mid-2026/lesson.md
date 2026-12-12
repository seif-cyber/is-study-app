# امتحان ميدترم Storage 2026/2027 بالحل

> [!NOTE]
> **Midterm Exam, First Term 2026/2027** · Storage Technologies (NTE316A) · أ.م.د. جيرمين جرجس · **20 درجة · ساعة واحدة** · سؤالين: **MCQ (8 درجات، 16 سؤال)** و **مقالي (12 درجة)**.

> [!TIP]
> **معظم أسئلة الـ MCQ جاية حرفيًا من الأسايمنتات** (1 و 2 و 3 و 4 و 5). حلّ الأسايمنتات كويس قبل الامتحان.

---

## Question 1: Choose the Correct Answer [8 Marks]

| # | السؤال (مختصر) | الإجابة ✅ | المصدر |
|---|---|---|---|
| 1 | **Monitoring** activity in the data center means… | **A) Continuous tracking of security and performance** | Assignment 1 |
| 2 | NOT a key challenge in managing information | **B) High-quality and free internet access** | Assignment 1 |
| 3 | A typical USB flash drive does **NOT** include… | **D) Magnetic platter** | Assignment 2 |
| 4 | …acts as a **bridge between applications and storage** | **B) Database management system** | Assignment 2 |
| 5 | A **circular disk** in an HDD coated with magnetic material on both sides | **A) Platter** | Assignment 2 |
| 6 | Technology in **SATA** drives that **reorders commands** | **C) Native Command Queuing** | Assignment 2 |
| 7 | A predefined number of **contiguously addressable disk blocks in each disk** | **C) Strips** | Assignment 3 |
| 8 | A redundancy check giving full protection **without a full duplicate copy** | **C) Parity** | Assignment 3 |
| 9 | Known as **"Mirrored Stripes"**, the gold standard for high-performance databases | **B) RAID 10** | Ch3 |
| 10 | **Block-level striping with distributed parity** | **B) RAID 5** | Assignment 3 |
| 11 | In an ISS, …execute transport protocols: SCSI, FC, iSCSI | **A) Front-End Ports** | Assignment 4 |
| 12 | Data **found in cache** (via tag RAM) | **A) Read Hit** | Assignment 4 |
| 13 | A logical volume presented to the host **as if it were a physical disk** | **C) LUN** | Assignment 4 |
| 14 | Storage provisioning helps organizations… | **A) Improve resource utilization** | Assignment 4 |
| 15 | Component that **connects a server to a Fibre Channel SAN** | **A) HBA** (Host Bus Adapter) | Ch5 |
| 16 | In FC SAN, …used for **short distances in back-end connections** | **A) Copper cables** | Assignment 5 |

---

## Question 2: Answer the Following [12 Marks]

### 1) What is DAS? List its advantages and disadvantages. (3 Marks)

**Direct-attached storage (DAS)** is storage connected **directly to a computer without a network**, either internal (HDD/SSD inside the server) or external (USB or external enclosure).

| Advantages | Disadvantages |
|---|---|
| Simple and low cost | Not easily shared between hosts |
| Fast access for a single system | Limited scalability compared with SAN and NAS |
| Suitable for PCs and entry-level servers | Data management and backup depend on each host |

### 2) Two identical disks storing identical copies of the same data

**a) RAID level and performance (1 Mark):** this is **RAID 1 (mirroring)**. Reads are fast (they can be served from either disk), while writes are slightly slower because every write goes to both disks.

**b) Advantages and limitations (2 Marks):**

| Advantages | Limitations |
|---|---|
| High data protection: survives the failure of one disk | Only **50% usable capacity** (double the disks) |
| Fast and simple recovery (copy from the surviving mirror) | Higher cost per usable GB |
| Good read performance; no parity calculation | Write penalty: each write is done twice |

### 3) Intelligent Storage System for a large organization

**a) Definition (1 Mark):** an **ISS** is an advanced storage array that uses sophisticated software, **cache management** and **virtualization** to provide high performance, scalability, availability and automated data management. It adds intelligence at the controller level beyond plain RAID.

**b) Key functions (2 Marks):**
- **High performance** through caching (read/write cache) and command queuing.
- **Data protection** with RAID, cache mirroring and vaulting.
- **Storage provisioning** (thick and thin LUNs) for efficient utilization.
- **High availability** through redundant front-end/back-end components and multiple paths.
- **Scalability** and **automated data management** from one platform.

Components: **front end → cache → back end → physical disks**.

### 4) Define SAN and the key capabilities of SAN management software (3 Marks)

A **Storage Area Network (SAN)** is a **dedicated high-speed network** that connects servers to shared storage devices at the **block level** (usually Fibre Channel or IP-based), separate from the LAN.

**SAN management software capabilities:**
1. **Centralized view** of the whole SAN from one console.
2. **Resource management** of storage devices, switches, servers and HBAs.
3. **Device mapping** of how arrays, servers and switches connect.
4. **Monitoring and alerts** for faults and performance problems.
5. **Zoning** (logical partitioning) to control which hosts reach which storage.

---

## ✅ الخلاصة

- الـ MCQ من الأسايمنتات 1–5 تقريبًا بالحرف: Monitoring · Platter · NCQ · Strips · Parity · RAID 10 · RAID 5 · Front-end ports · Read hit · LUN · HBA · Copper.
- **DAS:** بسيط ورخيص وسريع لنظام واحد، لكن مش بيتشارك ومحدود التوسع.
- **ديسكين بنفس البيانات = RAID 1:** حماية عالية وقراءة سريعة، لكن 50% سعة بس.
- **ISS:** cache + virtualization + RAID ← أداء وتوافر وتوسع وإدارة أوتوماتيك.
- **SAN management:** centralized view · resource management · device mapping · monitoring & alerts · zoning.
