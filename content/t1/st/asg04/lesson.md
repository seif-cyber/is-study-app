# أسايمنت 4 بالحل — Assignment 4: Intelligent Storage System

> [!NOTE]
> أسايمنت مادة **Storage Technologies** (د. جيرمين جرجس) على **Ch4**. فيه **7 أسئلة مقالي** بإجابات نموذجية (بالإنجليزي زي ما بتتكتب في الامتحان) و**15 سؤال MCQ** بالإجابة. التفاصيل الكاملة في شرح **Ch4**.

---

## الأسئلة المقالي — Written Questions

### 1) Define an Intelligent Storage System (ISS) and list its functions.

An **ISS** is an **advanced storage array** that uses sophisticated software, **cache management** and **virtualization** techniques, adding intelligence at the controller level beyond plain RAID.

**Functions / benefits:** high performance, scalability, high availability and automated data management. Its four components are **front end → cache → back end → physical disks**.

### 2) List briefly the functions of front-end ports and front-end controllers in an ISS.

**Front-end ports:** provide the physical and logical connections to hosts; execute the transport protocols (**SCSI, Fibre Channel, iSCSI**); support redundancy for high availability.
**Front-end controllers:** route data between the hosts and the **cache** over the internal data bus; on writes, send an **acknowledgment** to the host once data is in cache; use **command queuing** algorithms (FIFO, seek-time optimization, access-time optimization) to order commands.

### 3) Explain briefly the cache and its two important types in an ISS.

The **cache** is **semiconductor memory** where data is placed temporarily to reduce the time needed to service I/O requests. It hides the mechanical delays of disks (seek time and rotational latency): disk access takes milliseconds, cache access less than a millisecond.

**Read cache:** holds data likely to be read again (read hit = data found in cache via tag RAM; read miss = the back end fetches it from disk; prefetch/read-ahead helps sequential reads).
**Write cache:** holds data being written so the host gets a fast acknowledgment (write-back or write-through).

### 4) Compare between the techniques of write operations with cache.

| | **Write-back** | **Write-through** | **Write-around (cache bypass)** |
|---|---|---|---|
| How | Data written to cache, **acknowledged immediately**, de-staged to disk later | Data written to cache **and** disk, **then** acknowledged | Writes larger than a threshold (**write-aside size**) bypass the cache and go to disk |
| Pros | Fastest response | Safe, low risk of data loss | Large sequential writes do not flood the cache |
| Cons | Risk of data loss if the cache fails before de-staging (needs battery or mirroring) | Slower (waits for disk) | — |

### 5) Discuss briefly the Logical Unit Number (LUN).

A **LUN** is a **logical volume** created from physical drives or RAID-protected drive groups and **presented to the host as if it were a physical disk**. LUNs allow better disk utilization: a host that needs 200 GB gets a 200 GB LUN from a 1 TB disk, leaving the rest for other hosts. With RAID, LUNs are slices spread across all disks of the RAID group, and a **meta-LUN** combines several LUNs to expand capacity without disrupting host access.

### 6) Compare between traditional (thick) provisioning and virtual (thin) provisioning.

| | **Thick (traditional)** | **Thin (virtual)** |
|---|---|---|
| Allocation | Entire requested capacity allocated **upfront** | Capacity allocated **just-in-time** as data is written |
| Example | Host asks 500 GB → 500 GB reserved | Host asks 500 GB, uses 100 GB → 100 GB used from the shared pool |
| Pros | Simple, predictable performance | Better utilization, less waste |
| Cons | Underutilization | Risk of over-provisioning if not monitored |

### 7) Why is storage provisioning important?

It allocates storage to hosts according to their **capacity, availability and performance** needs. Good provisioning **improves resource utilization**, avoids wasting unused capacity, reduces cost, supports growth (capacity planning) and ensures applications get the storage they need when they need it.

---

## Choose the Correct Answer

| # | السؤال | الإجابة ✅ |
|---|---|---|
| 1 | ………… is an advanced storage array that uses sophisticated software, cache management, and virtualization techniques. | **C) Intelligent Storage System** |
| 2 | The Intelligent Storage System provides ………… | **D) All of them** |
| 3 | ………… connects the storage system to the host servers. | **A) Front end** |
| 4 | ………… execute appropriate transport protocols: SCSI, Fibre Channel, iSCSI. | **A) Front-End Ports** |
| 5 | ………… determines the execution order of received commands and can reduce unnecessary drive head movements and improve disk performance. | **B) Front-End Command Queuing** |
| 6 | ………… executes commands in received order. | **C) FIFO** |
| 7 | ………… reorders commands to minimize head movement. | **A) Seek Time Optimization** |
| 8 | ………… considers both seek time and rotational latency and provides the best performance. | **B) Access Time Optimization** |
| 9 | ………… is semiconductor memory where data is placed temporarily to reduce the time required to service I/O requests. | **B) Cache** |
| 10 | In …………, data is found in cache (via tag RAM). | **A) Read Hit** |
| 11 | In …………, data is not in cache and the back-end controller fetches data from disk. | **C) Read Miss** |
| 12 | ………… provides an interface between cache and the physical disks. | **C) Back end** |
| 13 | ………… is a logical volume created from physical drives or RAID-protected drive groups, presented to the host as if it were a physical disk. | **C) LUN** |
| 14 | ………… allocates the entire requested storage capacity upfront. | **A) Traditional (Thick) Provisioning** |
| 15 | ………… allocates storage on a just-in-time basis. | **B) Virtual (Thin) Provisioning** |

---

## ✅ الخلاصة

- **ISS:** Front end → Cache → Back end → Physical disks.
- **Command queuing:** FIFO · Seek-time optimization · Access-time optimization (الأحسن).
- **Cache:** read hit / read miss · **Write-back** سريع وفيه خطر · **Write-through** آمن وأبطأ · **Write-around** للكتابات الكبيرة.
- **LUN** = logical volume بيظهر للـ host كديسك · **Thick** = upfront · **Thin** = just-in-time.
