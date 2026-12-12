# أسايمنت 9 بالحل — Assignment 9: Backup and Recovery

> [!NOTE]
> أسايمنت مادة **Storage Technologies** (د. جيرمين جرجس) على **Ch9**. فيه **5 أسئلة مقالي** بإجابات نموذجية (بالإنجليزي زي ما بتتكتب في الامتحان) و**6 سؤال MCQ** بالإجابة. التفاصيل الكاملة في شرح **Ch9**.

---

## الأسئلة المقالي — Written Questions

### 1) What is backup and why do we need it?

A **backup** is a **copy of production data** retained to **recover deleted or corrupted information**. We need it for: (1) **disaster recovery** when the primary site is unavailable; (2) **operational backup** against routine loss (accidental deletion, corruption, e.g. before a bulk database update); (3) **archival** for long-term retention and compliance.

### 2) Define RPO and RTO, and explain how they influence backup strategy selection.

**RPO** is the maximum acceptable **data loss** (how far back in time data is recovered); **RTO** is the maximum acceptable **downtime** before systems are restored. They are the **most important factors** in choosing a backup strategy: a small RPO requires **frequent backups** (or replication), and a small RTO requires **fast restore** media and methods (disk instead of tape, replication, fewer incremental sets to restore).

### 3) Compare between full, incremental and cumulative (differential) backup.

| | **Full** | **Incremental** | **Cumulative (differential)** |
|---|---|---|---|
| What is copied | All data | Data changed since the **last backup of any type** | Data changed since the **last full backup** |
| Backup time and space | Longest, largest | **Fastest, smallest** | Grows each day until the next full |
| Restore | **Fastest**: one set | **Slowest**: last full + **every** incremental | Last full + **latest** cumulative only |

### 4) Compare hot backup and cold backup methods, including advantages and limitations.

| | **Hot backup** | **Cold backup** |
|---|---|---|
| Application state | Running; users can access data | Stopped; users cannot access data |
| Needs | Open-file / database agents for consistency | — |
| Advantage | **No downtime** | **Consistent, reliable backup** |
| Limitation | Performance impact, consistency is harder | **Downtime** |

A **point-in-time (PIT) copy** (snapshot) combines both: the application pauses briefly and the backup runs in the background.

### 5) Compare between direct-attached, LAN-based and SAN-based backup topologies.

| | **Direct-attached** | **LAN-based** | **SAN-based (LAN-free)** |
|---|---|---|---|
| Setup | Backup device attached directly to the client | Clients and storage node on the LAN | Backup device and clients on the SAN |
| Data path | Directly to the device | **Over the LAN** (can congest the network) | **Over the SAN**, freeing the LAN |
| Metadata | Over the LAN | Over the LAN | Over the LAN |
| Notes | Simple; device not shared | Good when one device is shared by many clients | Better backup performance; needs SAN infrastructure |

A **mixed topology** combines LAN-based and SAN-based backup.

---

## Choose the Correct Answer

| # | السؤال | الإجابة ✅ |
|---|---|---|
| 1 | Which of the following best describes a backup? | **B) A copy of production data used for recovery** |
| 2 | Which backup type copies only the data changed since the last full or incremental backup? | **B) Incremental backup** |
| 3 | What is the main advantage of hot backups? | **B) No downtime for users** |
| 4 | Which backup method requires stopping the application to ensure consistency? | **B) Cold backup** |
| 5 | Which topology offloads backup traffic from the LAN using SAN? | **C) SAN-based backup** |
| 6 | An end-to-end backup solution ensures: | **B) Protection from data collection to recovery for all systems** |

---

## ✅ الخلاصة

- **Backup purposes:** disaster recovery · operational backup · archival.
- **RPO/RTO** أهم عوامل اختيار الاستراتيجية.
- **Full** (restore أسرع) · **Incremental** (backup أسرع، restore أبطأ) · **Cumulative** (من آخر full).
- **Hot** = مفيش downtime · **Cold** = متسق بس فيه downtime · **PIT** snapshot.
- **Topologies:** direct-attached · LAN-based · SAN-based (LAN-free) · mixed.
