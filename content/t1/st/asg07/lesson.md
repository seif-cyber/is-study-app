# أسايمنت 7 بالحل — Assignment 7: Object-Based & Unified Storage

> [!NOTE]
> أسايمنت مادة **Storage Technologies** (د. جيرمين جرجس) على **Ch7**. فيه **7 أسئلة مقالي** بإجابات نموذجية (بالإنجليزي زي ما بتتكتب في الامتحان) و**14 سؤال MCQ** بالإجابة. التفاصيل الكاملة في شرح **Ch7**.

---

## الأسئلة المقالي — Written Questions

### 1) What is an Object-Based Storage Device (OSD)? What are its advantages and disadvantages?

An **OSD** stores data as **objects** in a **flat address space** based on content and attributes, rather than by block location or file name. Each object holds **data + metadata + a unique object ID**, and objects are accessed through APIs (REST/HTTP, S3).

**Advantages:** security and reliability (unique object ID, device-level authentication); platform independence (objects can be shared across platforms and the cloud); massive scalability (OSD nodes and storage scale independently); manageability (self-healing, policy-based management); rich metadata.
**Disadvantages:** higher access latency than block storage; not suitable for frequently changing transactional data such as databases or OS volumes (objects are usually rewritten as a whole); needs applications that use object APIs instead of mounting a file system.

### 2) Compare between the traditional storage model and the object-based storage model.

| | **Traditional** | **Object-based** |
|---|---|---|
| Organization | Blocks (SAN) or files in folders (NAS) | Objects = data + metadata + ID |
| Access protocols | File (NFS, SMB), block (iSCSI, FC) | RESTful APIs (HTTP/HTTPS) |
| Metadata | Limited and separate | Rich and stored with the object |
| Scalability | Limited (hierarchical) | Very high (flat namespace) |
| Management | More complex (manual tiering and mapping) | Simpler, policy-driven |
| Best for | Databases, OS storage, structured data | Cloud, big data, backup, media, unstructured data |

### 3) Describe the key components of an object-based storage device.

1. **OSD nodes:** the servers that actually store objects; each manages a set of disks, handles storage and retrieval, and is responsible for **replication, recovery and data distribution**. Each node runs a **metadata service** (stores metadata and object IDs) and a **storage service** (stores the actual data).
2. **Internal network:** connects clients, metadata servers and OSD nodes (Ethernet or InfiniBand) for data exchange, **synchronization, replication and coordination**.
3. **Storage:** the physical HDDs/SSDs forming the **storage pool** managed by the OSD nodes.

### 4) What are the key features of cloud-based storage?

Data is uploaded and stored as **objects** in a distributed object storage pool; each object gets a **unique object ID** in a flat address space; applications access objects with **REST APIs** (PUT, GET, DELETE) over HTTP/HTTPS; **metadata-based policies** manage data (retention, tiering, replication). Features: flat address space for billions of objects, global access, scalability and reliability through replication. Providers: Amazon S3, Microsoft Azure Blob Storage, Google Cloud Storage.

### 5) What are the key features of Content Address Storage (CAS)?

CAS stores **fixed (unchanging) content** such as medical images, legal documents, e-mails and backups, and addresses data by its **content address (CA)**: a cryptographic hash (MD5, SHA-1) of the data. Features: **content authenticity and integrity** (any change alters the hash); **location independence**; **single-instance storage (deduplication)**; data protection (replication, integrity checks); fast record retrieval through hash indexing; load balancing across CAS nodes; scalability; **self-diagnosis and repair**.

### 6) What is unified storage?

**Unified (multiprotocol) storage** is one storage system that supports **file-level and block-level** (and object) access from the **same platform**, using multiple protocols and a single management interface. It consolidates SAN and NAS needs into one device, reducing complexity, cost and overhead, with a single shared storage pool.

### 7) Describe the key components of unified storage.

1. **Storage controller:** the core control unit that manages all data operations and communication with the physical disks; handles block-level I/O and provides virtualization, caching and RAID.
2. **NAS head:** handles file-level access for clients over **CIFS (Windows) or NFS (Linux/UNIX)** and converts file requests into block I/O.
3. **OSD node:** handles object-based access through REST, SOAP or APIs and converts object operations into block I/O.
4. **Storage:** the shared pool of physical disks.

---

## Choose the Correct Answer

| # | السؤال | الإجابة ✅ |
|---|---|---|
| 1 | The cloud vendor of file storage is ………… | **A) Amazon EFS** |
| 2 | The cloud vendor of block storage is ………… | **B) AWS EBS** |
| 3 | The cloud vendor of object storage is ………… | **C) Amazon S3** |
| 4 | A hierarchical file system organizes data in the form of files and directories. | **True** |
| 5 | Cloud-based storage is offered by public and private cloud providers such as ………… | **D) All of them** |
| 6 | In OSD, the metadata is the actual content. | **False** |
| 7 | The access protocol of OSD is ………… | **C) RESTful APIs** |
| 8 | The object-based storage model is best for ………… | **B) Unstructured data** |
| 9 | OSD nodes are responsible for ………… across the system to ensure reliability. | **D) All of them** |
| 10 | In OSD, ………… is responsible for synchronization, replication, and maintaining system coordination. | **A) Internal Network** |
| 11 | CAS is a specialized storage system for fixed or unchanging content, such as medical images, legal documents, e-mails or backups. | **True** |
| 12 | In CAS, each piece of data is assigned …………, typically generated using a cryptographic hash function (like MD5 or SHA-1) from the data's binary content. | **D) All of them** |
| 13 | ………… is a storage system that supports both file-level and block-level access from the same platform. | **C) A & B** |
| 14 | In unified storage, ………… is the core control unit that manages all data operations and communication with the physical disks. | **A) Storage Controller** |

---

## ✅ الخلاصة

- **OSD:** objects = data + metadata + ID في flat address space · access بـ REST APIs · best for unstructured data.
- **OSD components:** OSD nodes (replication، recovery، distribution) · internal network (sync، coordination) · storage pool.
- **Cloud:** S3 (object) · EBS (block) · EFS (file).
- **CAS:** fixed content · content address = hash (MD5/SHA-1) · integrity + dedup.
- **Unified storage** = block + file (+ object) من منصة واحدة: storage controller · NAS head · OSD node.
