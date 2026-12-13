## ⚡ ملخص OS: Chapter 1 — Introduction

- **OS** = برنامج وسيط بين المستخدم والـ hardware · **الأهداف:** ينفّذ برامج المستخدم ويسهّل حل مشاكله · يخلّي النظام convenient · يستخدم الـ hardware بكفاءة.
- **تعريفات:** Resource allocator · Control program · **Kernel** = البرنامج الوحيد الشغال طول الوقت.
- **المكونات:** Hardware ← Operating system ← Application programs ← Users.
- **Batch:** تجميع jobs متشابهة لتقليل setup time · automatic job sequencing (أول OS بدائي) · **resident monitor**.
- **Multiprogrammed:** كذا job في الذاكرة والـ CPU multiplexed · محتاج I/O routine + memory management + CPU scheduling + device allocation.
- **Time-sharing:** تبديل سريع جدًا ← المستخدم يتفاعل · swap in/out · on-line communication.
- **Desktop:** مستخدم واحد · convenience & responsiveness · Windows/Mac/UNIX/Linux.
- **Parallel (Multiprocessor):** tightly coupled (memory + clock + bus مشتركين) · مميزات: throughput، economical، reliability (**graceful degradation**، **fail-soft**) · **SMP** (نسخة OS متطابقة لكل معالج) vs **Asymmetric** (master/slave).
- **Distributed:** loosely coupled (ذاكرة محلية لكل معالج) · resource sharing، speed up (load sharing)، reliability، communications · LAN/WAN · client-server أو P2P.
- **Clustered:** share storage · high availability · **Asymmetric** (واحد شغال والباقي standby) vs **Symmetric** (الكل شغال).
- **Real-time:** fixed-time constraints · **Hard** (storage محدود/ROM، ضد time-sharing) vs **Soft** (أولوية لحد ما تخلص، multimedia/VR).
- **Handheld:** PDAs وموبايلات · limited memory، slow processors، small screens.
- **Computing environments:** traditional · web-based · **embedded** (real-time OS، مميزات محدودة، UI بسيط أو مفيش).
