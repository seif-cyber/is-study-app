# أسايمنت 8 بالحل — Assignment 8: Business Continuity

> [!NOTE]
> أسايمنت مادة **Storage Technologies** (د. جيرمين جرجس) على **Ch8**. فيه **7 أسئلة مقالي** بإجابات نموذجية (بالإنجليزي زي ما بتتكتب في الامتحان) و**12 سؤال MCQ** بالإجابة. التفاصيل الكاملة في شرح **Ch8**.

---

## الأسئلة المقالي — Written Questions

### 1) What is Business Continuity (BC)?

BC is the discipline of ensuring an organization can **continue operating with minimal disruption** during and after unexpected events. It covers preparing for, responding to and recovering from outages, addressing both service unavailability and degraded performance: **BC = proactive planning + reactive recovery**.

### 2) Why do we need business continuity?

To keep the business running during crises and recover quickly; **minimize downtime and financial loss**; protect **customer trust**; ensure availability of critical services; meet **regulatory compliance**; and increase organizational resilience.

### 3) What is Information Availability (IA)?

IA is the ability of the infrastructure to **function according to business expectations** during its specified time of operation. It is defined by **reliability**, **accessibility** and **timeliness**, and is calculated as **IA = system uptime / (system uptime + system downtime)**, or **MTBF / (MTBF + MTTR)**.

### 4) Compare and contrast disaster recovery, disaster restart, RTO and RPO.

- **Disaster recovery:** coordinated restoration of systems and data after a disaster by **restoring a backup copy and applying logs** to a known point of consistency (backup technology).
- **Disaster restart:** restarting operations using **mirrored, consistent copies** of data and applications (replication technology); faster than recovery.
- **RPO (Recovery Point Objective):** the point in time to which data must be recovered; the **maximum tolerable data loss**. It drives **backup frequency** (RPO = 1 hour means backups at least every hour).
- **RTO (Recovery Time Objective):** the **maximum tolerable downtime** within which systems must be restored. It drives how fast IT must respond (RTO = 4 hours means critical systems back within 4 hours).

### 5) Describe the various methods for implementing fault tolerance in IT infrastructure.

Eliminate **single points of failure** by redundancy: **multiple HBAs** (HBA failure), **multiple fabrics/switches** (switch failure), **multiple storage array ports**, **RAID** (disk failure), a **storage array at a remote site** (site failure) and **server clustering** (server failure). **Multipathing software** adds path failover and load sharing, and **backup and replication** keep extra copies of data.

### 6) What are the main objectives of BIA?

The **Business Impact Analysis** identifies and evaluates the financial, operational and service impact of disruptions. Its tasks: identify critical business processes; identify their attributes (applications, databases, hardware, software); estimate the cost of failure for each; calculate the **maximum tolerable outage** and define **RTO and RPO**; establish the minimum resources needed; determine recovery strategies and their cost; optimize backup and recovery strategy by priority; and analyze current BC readiness to improve future planning.

### 7) What are the solutions and supporting technologies that enable business continuity and uninterrupted data availability?

**Backup and recovery** (to disk or tape, frequency based on RPO/RTO); **local storage array replication**; **remote storage array replication**; **host-based replication** (applications or LVMs). Supporting these: **fault-tolerant configurations** (no SPOF), **multipathing software** and **server clustering**.

---

## Choose the Correct Answer

| # | السؤال | الإجابة ✅ |
|---|---|---|
| 1 | What is the main goal of Business Continuity (BC)? | **B) To ensure business operations continue during disruptions** |
| 2 | Which of the following is NOT a key parameter of Information Availability? | **D) Profitability** |
| 3 | Which of the following is considered an unplanned outage? | **C) Database corruption** |
| 4 | How is Information Availability (IA) calculated in terms of uptime and downtime? | **B) IA = system uptime / (system uptime + system downtime)** |
| 5 | What does MTBF stand for? | **B) Mean Time Between Failures** |
| 6 | What does MTTR measure? | **B) Time to repair a failed component** |
| 7 | What is the difference between Disaster Recovery and Disaster Restart? | **A) DR restores from backups, DRR uses replicated copies** |
| 8 | If the RPO is 1 hour, it means: | **B) Data loss cannot exceed 1 hour** |
| 9 | Recovery-Time Objective (RTO) defines: | **A) Maximum acceptable downtime** |
| 10 | What is a Single Point of Failure (SPOF)? | **B) A component whose failure can terminate the availability of the entire system** |
| 11 | Which of the following is a fault-tolerance mechanism? | **A) Server clustering** |
| 12 | Multipathing software primarily improves: | **B) Data availability and I/O performance** |

---

## ✅ الخلاصة

- **BC** = proactive planning + reactive recovery.
- **IA:** reliability · accessibility · timeliness · IA = uptime ÷ (uptime + downtime) = MTBF ÷ (MTBF + MTTR).
- **DR** = backup + logs · **Disaster restart** = replication · **RPO** = أقصى فقد بيانات · **RTO** = أقصى downtime.
- **Fault tolerance:** HBAs · fabrics · array ports · RAID · remote site · clustering · multipathing.
- **Solutions:** backup/recovery · local & remote replication · host-based replication.
