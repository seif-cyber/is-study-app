## ⚡ ملخص Ch5: CPU Scheduling

- **Multiprogramming** ← max CPU utilization · التنفيذ دورة **CPU burst ↔ I/O burst** (معظم الـ bursts قصيرة).
- **CPU scheduler** يختار من الـ **ready queue** · الحالات: running→waiting (1) و terminate (4) = **nonpreemptive**، و running→ready و waiting→ready = **preemptive**.
- **Dispatcher**: context switch · user mode · jump · **Dispatch latency** = وقت إيقاف process وتشغيل التانية.
- **Max**: CPU utilization · throughput — **Min**: turnaround · waiting · response.
- **Turnaround = Completion − Arrival** · **Waiting = Turnaround − Burst**.

| الخوارزمية | Preemptive؟ | أهم نقطة |
|---|---|---|
| **FCFS** | لأ | **Convoy effect** (مثال 24,3,3 ← avg 17 أو 3 حسب الترتيب) |
| **SJF** | الاتنين | **Optimal** · الـ preemptive = **SRTF** (مثال: 4 nonpreemptive، 3 preemptive) |
| **Priority** | الاتنين | أصغر رقم = أعلى · **Starvation ← Aging** |
| **RR** | آه | q = 10–100 ms · max wait **(n−1)q** · q كبير = FIFO · q صغير = overhead |
| **Multilevel Queue** | — | foreground **RR** / background **FCFS** · fixed priority أو time slice (80/20) |
| **Multilevel Feedback** | — | الـ process **تتنقل** · Q0 = 8ms ← Q1 = 16ms ← Q2 = FCFS |

- **Exponential averaging**: τₙ₊₁ = α·tₙ + (1−α)·τₙ · α = 0 ← التاريخ القريب مش بيتحسب · α = 1 ← آخر burst بس.
- **Multiprocessor**: homogeneous · load sharing · **asymmetric** (processor واحد يوصل للـ system data structures).
- **Hard real-time**: وقت مضمون · **Soft real-time**: priority أعلى بس.
- **Local scheduling**: المكتبة ← LWP · **Global**: الـ kernel ← kernel thread.
- **Linux**: time-sharing **credit-based** (recrediting لما الكل = 0) + real-time (POSIX.1b: FCFS و RR).
- **JVM**: preemptive priority-based · نفس الـ priority ← FIFO · `Thread.yield()`.
- **التقييم**: deterministic modeling · queueing models · implementation.
