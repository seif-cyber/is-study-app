# أسايمنت 6 بالحل — Assignment 6: Network-Attached Storage

> [!NOTE]
> أسايمنت مادة **Storage Technologies** (د. جيرمين جرجس) على **Ch6**. فيه **5 أسئلة مقالي** بإجابات نموذجية (بالإنجليزي زي ما بتتكتب في الامتحان) و**11 سؤال MCQ** بالإجابة. التفاصيل الكاملة في شرح **Ch6**.

---

## الأسئلة المقالي — Written Questions

### 1) What are the benefits of NAS?

1. **Efficiency:** offloads file serving from general-purpose servers.
2. **Flexibility:** serves UNIX and Windows clients with open-standard protocols.
3. **Centralized storage:** less duplication, easier management and better protection.
4. **Simplified management** from a central console.
5. **Scalability** with high performance and low latency.
6. **High availability** (redundant networking, replication, clustering).
7. **Security** and access control.
Practically: easy file sharing from anywhere on the network, saves time and money, cheap disks can be added, shared by many clients and servers, easy to set up, and data is protected by RAID.

### 2) What are the disadvantages of NAS?

- File transfer speed is **not as fast as DAS**.
- Requires **basic networking knowledge**.
- Features **depend on the NAS chip and firmware**.
- Shares the LAN, so heavy traffic can affect performance.

### 3) What are the components of NAS?

1. **NAS head** (CPU and memory): the brain that handles file requests, runs the OS and manages I/O.
2. **NICs:** connectivity between the NAS and the IP network (one or more for redundancy and throughput).
3. **Optimized operating system** for file serving, which translates file-level requests into block-level I/O.
4. **File-sharing protocols:** **NFS** for UNIX/Linux and **CIFS/SMB** for Windows (also FTP/SFTP, HTTP).
5. **Industry-standard storage protocols** to connect and manage disks: ATA, SCSI, Fibre Channel.

### 4) Compare between integrated NAS and gateway NAS.

| | **Integrated NAS** | **Gateway NAS** |
|---|---|---|
| Structure | Self-contained: NAS head, storage and OS **in one chassis** | NAS head(s) **separate** from the storage, which is usually a **SAN** |
| Storage access | Internal/direct storage | File-level over IP at the front, block-level SAN (FC/iSCSI) at the back |
| Scalability | Limited, but very easy to deploy | High; NAS heads and storage scale independently |
| Target | Small and medium workgroups/departments | Medium and large enterprises |

### 5) Compare between SAN and NAS.

| | **NAS** | **SAN** |
|---|---|---|
| Access level | **File-level** | **Block-level** |
| Who manages I/O | The NAS device (file system on NAS) | The server (file system on host) |
| Network | Standard Ethernet LAN | Dedicated network (Fibre Channel switches and cables) |
| Protocols | NFS, CIFS/SMB | FC, iSCSI |
| Cost | Much cheaper | More expensive |
| Complexity | Simpler | More complex |

---

## Choose the Correct Answer

| # | السؤال | الإجابة ✅ |
|---|---|---|
| 1 | A NAS device is optimized for file-serving tasks such as storing, retrieving, and accessing files for applications and clients. | **True** |
| 2 | NAS is dedicated solely to block services, running a real-time operating system tailored for block serving. | **False** |
| 3 | In NAS, the file transfer speed is not as fast as DAS. | **True** |
| 4 | The NAS operating system translates file I/O requests into block I/O on the storage media, retrieves the data, and converts it back to file-level I/O for clients. | **True** |
| 5 | In NAS, ………… is a structured way of storing and organizing data files. | **A) File system** |
| 6 | In NAS, ………… adds encryption for secure file transfer. | **B) SFTP** |
| 7 | In NAS, ………… provide connectivity between NAS and the IP network. | **A) NICs** |
| 8 | In NAS, the file-sharing protocol for UNIX/Linux clients is ………… | **B) NFS** |
| 9 | In NAS, the file-sharing protocol for Windows clients is ………… | **C) CIFS** |
| 10 | ………… is a self-contained system: NAS head, storage and OS all in one chassis. | **A) Integrated NAS** |
| 11 | In …………, the NAS head is connected to a SAN back end. | **B) Gateway NAS** |

---

## ✅ الخلاصة

- **NAS** = file server متخصص (file-level over IP) · أبطأ من DAS.
- **Components:** NAS head · NICs · optimized OS · NFS (UNIX) / CIFS (Windows) · storage protocols.
- **Integrated** = كله في شاسيه واحد · **Gateway** = NAS head + SAN backend.
- **NAS vs SAN:** file vs block · Ethernet vs FC · أرخص vs أغلى.
