# أسايمنت 3 بالحل — Assignment 3: RAID

> [!NOTE]
> أسايمنت مادة **Storage Technologies** (د. جيرمين جرجس) على **Ch3**. فيه **13 أسئلة مقالي** بإجابات نموذجية (بالإنجليزي زي ما بتتكتب في الامتحان) و**12 سؤال MCQ** بالإجابة. التفاصيل الكاملة في شرح **Ch3**.

---

## الأسئلة المقالي — Written Questions

### 1) What is RAID?

**RAID (Redundant Array of Independent Disks)** combines several physical disks into one logical unit to provide **data protection (redundancy)** and/or **better performance**. It can be implemented in **software** (OS level, uses host CPU, cheap) or **hardware** (a dedicated RAID controller with its own processor and cache).

### 2) How does RAID work?

The RAID controller (or software) presents a group of disks (**RAID set / RAID group**) to the host as one or more logical volumes. Data is distributed across the disks using **RAID techniques**: **striping** (performance), **mirroring** (identical copies) and **parity** (redundancy information used to rebuild lost data). The chosen **RAID level** determines the combination of techniques and therefore the availability, performance and usable capacity.

### 3) Explain briefly striping in the RAID technique.

Striping spreads data across all disks of the RAID set. A **strip** is a fixed number of contiguously addressable blocks on one disk; a **stripe** is the set of aligned strips across all disks. Because the controller accesses several disks **in parallel**, striping improves I/O performance, but by itself it provides **no protection**.

### 4) Explain briefly mirroring in the RAID technique.

Mirroring writes the **same data to two different disks**, giving two identical copies. If one disk fails, data is served from the surviving disk and copied to a replacement. It gives **high protection and fast recovery** and good read performance, but needs **double capacity** (50% usable) and costs more.

### 5) Explain briefly parity in the RAID technique.

Parity is a **redundancy check** computed (using **XOR**) from the data strips and stored on a disk. It protects data **without keeping a full duplicate copy**: if one disk fails, its contents are recalculated from the parity and the remaining disks. It uses less capacity than mirroring, but the parity calculation adds a **write penalty** and rebuilds are slower.

### 6) Explain briefly RAID 0.

**Striping without redundancy:** data is striped across all disks (minimum 2). It gives the **best performance and 100% capacity utilization**, but **no fault tolerance**: if any disk fails, all data is lost.

### 7) Explain briefly RAID 1.

**Mirroring:** data is mirrored across at least two disks. It gives **high availability and fast reads**; any single disk can fail without data loss. Usable capacity is **50%**, and writes go to both disks.

### 8) Explain briefly nested RAID (0+1 and 1+0).

Nested RAID combines striping and mirroring (minimum 4 disks).
- **RAID 1+0 (RAID 10, mirrored stripes):** disks are first **mirrored in pairs**, then data is **striped across the pairs**. It tolerates failures in different pairs and rebuilds only one disk, so it is the preferred choice for high-performance databases.
- **RAID 0+1 (striped mirrors):** data is first **striped across a set**, then the **whole stripe set is mirrored**. A single disk failure takes the whole stripe set offline and the rebuild copies a full set, so it is less fault-tolerant.

### 9) Explain briefly RAID 3.

**Byte-level striping with a dedicated parity disk.** Data is striped at the byte level across the data disks and parity is stored on one dedicated disk. It suits large **sequential** transfers (video, imaging), but the parity disk is a bottleneck for random small writes.

### 10) Explain briefly RAID 4.

**Block-level striping with a dedicated parity disk.** Like RAID 3 but striping at the block level, so individual disks can be read independently. The **dedicated parity disk is a write bottleneck**.

### 11) Explain briefly RAID 5.

**Block-level striping with distributed parity.** Parity is spread across all disks, removing the single parity-disk bottleneck. It tolerates **one disk failure**, offers good read performance and efficient capacity (n−1 disks usable), but has a write penalty. Minimum 3 disks.

### 12) Explain briefly RAID 6.

**Block-level striping with double distributed parity.** Two sets of parity are distributed across all disks, so it survives **two simultaneous disk failures**. It has a higher write penalty than RAID 5 and needs at least 4 disks (n−2 usable).

### 13) Explain briefly hot spares.

A **hot spare** is an idle disk in the array that **temporarily replaces a failed disk** to keep data available. Its capacity must be **equal to or larger** than the failed disk. With parity RAID the data is rebuilt from the parity and surviving disks; with mirroring it is copied from the healthy mirror. After the failed disk is replaced, either the hot spare becomes permanent or the data is copied back and the spare returns to standby. Rebuilding can be **automatic** or **user-initiated**.

---

## Choose the Correct Answer

| # | السؤال | الإجابة ✅ |
|---|---|---|
| 1 | ………… is implemented at the operating-system level and does not use a dedicated hardware controller to manage the RAID array. | **A) Software RAID** |
| 2 | ………… handles all RAID functions (striping, mirroring, parity calculations), offloading work from the host CPU. | **A) RAID Controller** |
| 3 | ………… are the methods used to organize data across disks and determine the data availability and performance characteristics of an array. | **B) RAID Techniques** |
| 4 | A predefined number of contiguously addressable disk blocks in each disk are defined as …… | **C) Strips** |
| 5 | ………… improves I/O performance by spreading data across disks. | **B) Striping** |
| 6 | ………… is a technique whereby data is stored on two different HDDs, yielding two copies of data. | **A) Mirroring** |
| 7 | ………… is a redundancy check that ensures full protection of data without maintaining a full set of duplicate data. | **C) Parity** |
| 8 | In …………, data is striped across all HDDs in the set. | **A) RAID 0** |
| 9 | In …………, data is mirrored across at least two HDDs. | **C) RAID 1** |
| 10 | ………… distributes parity across all disks, eliminating the single-disk bottleneck. | **D) RAID 5** |
| 11 | ………… uses two sets of distributed parity, allowing survival of two simultaneous disk failures. | **D) RAID 6** |
| 12 | ………… temporarily replaces the failed disk and helps maintain data availability. | **B) Hot Spares** |

---

## ✅ الخلاصة

- **Techniques:** Striping (أداء) · Mirroring (نسختين) · Parity (XOR من غير نسخة كاملة).
- **Strip** = blocks متتالية في ديسك واحد · **Stripe** = الـ strips على كل الديسكات.
- **RAID 0** striping · **1** mirroring · **10/01** nested · **3** byte + dedicated parity · **4** block + dedicated parity · **5** distributed parity · **6** double parity.
- **Hot spare:** بيحل محل الديسك الواقع مؤقتًا (≥ حجمه).
