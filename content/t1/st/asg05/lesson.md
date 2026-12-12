# أسايمنت 5 بالحل — Assignment 5: Storage Area Networks

> [!NOTE]
> أسايمنت مادة **Storage Technologies** (د. جيرمين جرجس) على **Ch5**. فيه **11 أسئلة مقالي** بإجابات نموذجية (بالإنجليزي زي ما بتتكتب في الامتحان) و**11 سؤال MCQ** بالإجابة. التفاصيل الكاملة في شرح **Ch5**.

---

## الأسئلة المقالي — Written Questions

### 1) What are the components of SAN?

Three main parts: **servers, network infrastructure and storage**, detailed as: (1) **node ports** (on HBAs and storage front-end adapters, full-duplex Tx/Rx); (2) **cabling** (optical fiber for long distances / front end, copper for short back-end links) and connectors; (3) **interconnect devices** (hubs, switches, directors); (4) **storage arrays**; (5) **SAN management software**.

### 2) What are the key capabilities of SAN management software?

It is the **brain** of the SAN: (1) **centralized view** of the whole SAN from one console; (2) **resource management** of storage devices, switches, servers and HBAs; (3) **device mapping** of how arrays, servers and switches connect; (4) **monitoring and alerts** for faults and performance problems; (5) **zoning** (logical partitioning) for security and performance.

### 3) What are the key features of the Fibre Channel architecture?

- **High speed:** 1 Gb/s up to 128 Gb/s.
- **Multiple media:** optical fiber and copper.
- **Full duplex:** data in both directions at the same time.
- **Scalable:** a fabric can theoretically support about 15 million nodes.
- **Standardized** by the ANSI T11 committee.
- High bandwidth, low latency and high reliability; true channel and network integration.

### 4) Write short notes about zoning.

**Zoning** is an **FC switch function** that logically segments the nodes of a fabric into **groups (zones)** that can communicate only with each other. When devices log in to the fabric they register with the name server; zoning restricts discovery so only members of the same zone see each other. Hierarchy: **members → zones → zone set** (only one zone set active at a time). It is used together with **LUN masking** to improve security and performance.

### 5) Compare between zoning types.

| | **Port (hard) zoning** | **WWN (soft) zoning** | **Mixed zoning** |
|---|---|---|---|
| Based on | Physical switch port | Device World-Wide Name | Port + WWN |
| Pros | Most secure | Flexible: device can move ports | Security plus flexibility |
| Cons | Must reconfigure when a device moves | Less secure (WWN spoofing) | More configuration |

### 6) What are the advantages and disadvantages of iSCSI SAN?

**Advantages:** cost-effective (uses existing Ethernet, no FC hardware); flexible over LAN, WAN or internet; scalable; compatible with most operating systems and hypervisors; easier to deploy and manage.
**Disadvantages:** performance depends on Ethernet speed and is usually lower than FC; network congestion if shared with LAN traffic; higher latency; IP security risks (needs CHAP or IPsec); may need a dedicated storage network.

### 7) How does iSCSI SAN work?

The **initiator** (host, using a software initiator with a normal NIC or an iSCSI HBA) issues a SCSI command → the command is **encapsulated in TCP/IP packets** → transmitted over the IP/Ethernet network → the **target** (storage) decapsulates and executes it → the response returns. The storage appears to the host as a **locally attached disk**.

### 8) What are the advantages and disadvantages of FCIP SAN?

**Advantages:** extends SANs over long distances using IP; cheaper than dedicated fiber; supports business continuity (DR, remote replication); compatible with existing FC SANs; works over any IP WAN.
**Disadvantages:** higher latency; TCP/IP processing overhead; security risks (needs IPsec/VPN); WAN bandwidth cost; complex setup and management.

### 9) How does FCIP (Fibre Channel over IP) work?

1. **Encapsulation:** FC frames are placed inside IP (TCP/IP) packets by FCIP gateways.
2. **Transport:** packets travel over the IP network (LAN, WAN, internet) beyond fiber distance limits.
3. **De-encapsulation:** at the remote end the IP header is removed and the FC frame is delivered to the SAN switch.
4. **Communication:** the two SANs work as if directly connected (used for DR, remote backup and replication).

### 10) What are the advantages and disadvantages of FCoE SAN?

**Advantages:** fewer cables, adapters and switches (LAN and SAN on one Ethernet); lower operating cost; integrates existing FC with modern Ethernet; high bandwidth (10/25/40/100 GbE); one unified fabric simplifies the data center.
**Disadvantages:** needs lossless Ethernet (DCB), raising cost and complexity; limited distance; heavier dependence on Ethernet (congestion affects storage); needs FCoE switches and CNAs; configuration complexity.

### 11) How does FCoE work?

1. **Encapsulation:** FC frames are placed directly inside **Ethernet frames** (not IP).
2. **Transmission:** over **lossless Ethernet** using **Data Center Bridging (DCB)**.
3. **Decapsulation:** Ethernet headers are removed and FC frames reach the storage.
4. **Unified fabric:** LAN and SAN traffic share the same physical infrastructure through **converged network adapters (CNAs)**.

---

## Choose the Correct Answer

| # | السؤال | الإجابة ✅ |
|---|---|---|
| 1 | In …………, hosts and storage are connected via hubs. | **C) FC-AL** |
| 2 | In …………, FC switches replaced hubs. | **A) Switched Fabric** |
| 3 | In …………, we interconnect remote, geographically separated SANs. | **D) FCIP** |
| 4 | In FC SAN, ………… are used for short distances (up to 30 m) in back-end connections. | **A) Copper cables** |
| 5 | In FC SAN, ………… carry data as light signals and are used in front-end connections. | **B) Optical fiber cables** |
| 6 | ………… are larger, more powerful versions of FC switches used in enterprise / data center SANs. | **A) Directors** |
| 7 | ………… is a node port used in Arbitrated Loop (FC-AL) topology. | **A) NL_port** |
| 8 | ………… is a switch port that connects to an N_port. | **C) F_port** |
| 9 | ………… is a switch port that connects to NL_ports in an FC-AL loop. | **D) FL_port** |
| 10 | ………… is a port that connects two switches. | **B) E_port** |
| 11 | ………… is an FC switch function that enables nodes within the fabric to be logically segmented into groups that can communicate with each other. | **C) Zoning** |

---

## ✅ الخلاصة

- **SAN components:** node ports · cables (fiber / copper ≤ 30m) · hubs/switches/directors · storage arrays · management software.
- **Evolution:** FC-AL (hubs) → Switched fabric → IP SAN / FCIP.
- **Ports:** N · NL · F (→N) · FL (→NL) · E (switch↔switch) · G.
- **Zoning:** port (hard، آمن) · WWN (soft، مرن) · mixed.
- **iSCSI** = SCSI over IP · **FCIP** = FC over IP (مسافة) · **FCoE** = FC over Ethernet (convergence، DCB، CNA).
