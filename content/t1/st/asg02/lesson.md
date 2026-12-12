# أسايمنت 2 بالحل — Assignment 2: Data Center Environment & Disks

> [!NOTE]
> أسايمنت مادة **Storage Technologies** (د. جيرمين جرجس) على **Ch2**. فيه **8 أسئلة مقالي** بإجابات نموذجية (بالإنجليزي زي ما بتتكتب في الامتحان) و**27 سؤال MCQ** بالإجابة. التفاصيل الكاملة في شرح **Ch2**.

---

## الأسئلة المقالي — Written Questions

### 1) Define the database management system (DBMS) and state its functions.

A **DBMS** provides a structured way to store data in **logically organized, interrelated tables**. Functions: it **optimizes storage and retrieval** of data; when an application requests data, the DBMS **processes the request and instructs the operating system** to read or write it from storage. It acts as a **bridge between applications and storage**.

### 2) Define the host and what are the components of the host?

The **host (compute system)** is the computer on which **applications run** and data is stored and retrieved. It can be physical (server, desktop, laptop) or a virtual machine.

**Hardware components:** CPU (ALU, control unit, registers, cache), storage (RAM, ROM, disks) and I/O devices (keyboard, mouse, monitor).
**Software components:** operating system, file system, logical volume manager (LVM) and device drivers.

### 3) Explain briefly the types of hard disk interfaces.

- **IDE/ATA (PATA):** older parallel interface, high performance at low cost; the most popular for older PCs.
- **SATA:** serial ATA, the most common interface for HDDs and SSDs in personal computers.
- **SCSI / SAS:** preferred in high-end servers; SAS (Serial-Attached SCSI) is the serial successor.
- **PCIe / NVMe:** the fastest, used by modern SSDs.
- **USB:** external and portable drives.
- **Fibre Channel:** used in enterprise storage arrays and SANs.

### 4) Write short notes about: platter, spindle, R/W heads, actuator arm assembly, controller, cylinder, sectors and tracks.

- **Platter:** a rigid circular disk coated with magnetic material on both surfaces; data is stored as 0s and 1s by polarizing magnetic areas.
- **Spindle:** connects all platters and is rotated by a motor at a constant high speed (7,200, 10,000 or 15,000 rpm).
- **R/W heads:** read and write data on each platter surface (one head per surface); they fly above the surface at the flying height and park on a landing zone.
- **Actuator arm assembly:** holds the R/W heads and moves them to the correct position; all heads move together.
- **Controller:** a circuit board at the bottom of the drive with a microprocessor, memory and firmware; controls the motor, actuator and communication with the host.
- **Tracks:** concentric rings on the platter where data is recorded.
- **Sectors:** divisions of a track; the smallest addressable unit (typically 512 bytes).
- **Cylinder:** the set of identical tracks on all platter surfaces at the same head position.

### 5) What are the factors that determine disk drive performance?

1. **Seek time:** time for the R/W head to move to the correct track (lower seek time improves random access).
2. **Rotational latency:** time for the platter to rotate the requested sector under the head; average = half a rotation; faster spindles reduce it.
3. **Data transfer rate:** average speed at which the drive delivers data to the HBA (internal and external transfer rates).

### 6) What is direct-attached storage (DAS)? What are its advantages and disadvantages?

**DAS** is storage attached **directly to a computer without a network**, either internal or external (HDD, SSD, USB drive).

**Advantages:** simple and low cost; fast access for a single system; suitable for PCs and entry-level servers.
**Disadvantages:** not easily shared between hosts; limited scalability compared with SAN and NAS; data management and backup depend on each host.

### 7) What is Native Command Queuing (NCQ) and how does it work?

**NCQ** is a technology used in **SATA** drives to improve performance by **reordering commands** for optimal execution. When several read/write requests arrive, the drive **queues them and reorders them** to minimize head movement and rotational latency instead of executing them in arrival order. Result: lower seek time and higher throughput, especially with multi-threaded workloads. Both the host and the drive must support it, and it gives little benefit for sequential access.

### 8) What are the components, characteristics, advantages and disadvantages of the flash drive?

**Components (USB flash drive):** USB connector, mass storage controller, test point, flash memory chip, crystal oscillator, LED, write-protect switch and space for a second memory chip.
**Characteristics:** no moving parts; interfaces USB, SATA or PCIe (NVMe); non-volatile NAND or NOR flash memory.
**Advantages:** faster access (low seek time, no rotational latency), lightweight, compact and portable, more reliable and energy efficient.
**Disadvantages:** higher cost per GB, limited write/erase cycles (wear-out) and more complex data recovery.

---

## Choose the Correct Answer

| # | السؤال | الإجابة ✅ |
|---|---|---|
| 1 | ………… is built with NAND flash memory, much faster performance, durability (no moving parts), and energy efficiency compared to HDDs. | **D) Solid-State Drives (SSDs)** |
| 2 | ………… are one of the most advanced storage technologies used today in data centers, enterprise systems, and personal computing. | **C) NVMe Drives** |
| 3 | ………… is small form-factor, non-volatile storage used in USB drives, smartphones, and embedded systems. | **A) Flash Memory** |
| 4 | ………… acts as a bridge between applications and storage, ensuring data is efficiently organized, retrieved, and managed. | **B) Database management system** |
| 5 | ………… is the computer where applications run and data is stored/retrieved. | **D) Host** |
| 6 | ………… is the link between hosts and peripheral devices (e.g., storage, printers). | **A) Connectivity** |
| 7 | ………… is a set of paths enabling data transfer within a computer. | **C) Bus** |
| 8 | ………… is a specialized outlet for host-to-external device connectivity. | **A) Port** |
| 9 | ………… connect hosts to devices via copper or fiber. | **B) Cables** |
| 10 | ………… is an example of logical components of connectivity. | **D) All of them** |
| 11 | ………… is a circular disk inside an HDD, coated with magnetic material on both sides to store data in binary form. | **A) Platter** |
| 12 | ………… holds and connects all platters in an HDD and is powered by a motor that spins them at constant high speeds. | **C) Spindle** |
| 13 | ………… holds the R/W heads and moves them to the correct position on the platter. | **D) The actuator arm** |
| 14 | ………… is a circuit board at the bottom of the disk drive containing a microprocessor, memory, circuitry, and firmware. | **B) Controller** |
| 15 | Each track is divided into …………, the smallest addressable storage unit. | **B) Sectors** |
| 16 | ………… is the set of aligned tracks across all platter surfaces. | **D) Cylinder** |
| 17 | ………… is the time for the R/W head to move to the correct track. | **A) Seek time** |
| 18 | ………… is the time for the platter to rotate the requested sector under the R/W head. | **B) Rotational time** |
| 19 | Faster spindle speeds reduce rotational latency. | **True** |
| 20 | Lower seek times improve random access performance. | **True** |
| 21 | ………… is the average speed at which a disk drive delivers data to the Host Bus Adapter. | **C) Data rate transfer** |
| 22 | ………… is a technology used in SATA disk drives to improve performance by reordering commands for optimal execution. | **C) Native Command Queuing** |
| 23 | ………… is a type of data storage attached directly to a computer without going through a network. | **A) DAS** |
| 24 | A typical USB flash drive includes ………… | **D) All of them** |
| 25 | The key characteristics of a flash drive are ………… | **D) All of them** |
| 26 | The advantages of a flash drive are ………… | **D) All of them** |
| 27 | The disadvantages of a flash drive are ………… | **D) All of them** |

---

## ✅ الخلاصة

- **DBMS** = جسر بين التطبيقات والتخزين · **Host** = الكمبيوتر اللي التطبيقات شغالة عليه.
- **Connectivity:** physical (bus, port, cable) و logical (PCI, IDE/ATA, SCSI).
- **Disk:** platter · spindle · R/W heads · actuator arm · controller · tracks/sectors/cylinders.
- **Performance:** seek time + rotational latency + data transfer rate.
- **DAS** بسيط ورخيص لكن مش بيتشارك · **NCQ** بيعيد ترتيب الأوامر · **Flash:** سريع لكن غالي ودورات كتابة محدودة.
