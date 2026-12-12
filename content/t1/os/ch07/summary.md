## ⚡ ملخص Ch7: Deadlock

- **Deadlock**: كل process في المجموعة **blocked** ومستنية event **من process تانية blocked** في نفس المجموعة · **مفيش حل efficient**.
- مثال التقاطع: **potential** (كل عربية محتاجة ربعين) ← **actual** (كل واحدة مسكت ربع ومستنية التاني).

| النوع | التعريف | أمثلة |
|---|---|---|
| **Reusable** | واحدة في المرة ومابيخلصش | processors · I/O channels · memory · devices · files · DBs |
| **Consumable** | بيتعمل وبيتستهلك | interrupts · signals · messages · I/O buffers |

- أمثلة: **disk D + tape T** · **200 KB** (80+70 ثم 60 و 80) · **Receive blocking** (كل واحدة مستنية رسالة التانية).
- **RAG**: process = دايرة · resource = مربع (النقط = instances) · requests / held by · **cycle + instance واحد = deadlock**.
- **Possible**: Mutual exclusion · Hold-and-wait · No preemption — **Actual**: + **Circular wait**.
- التعامل: **Prevent · Avoid · Detect**.

| الشرط | المنع |
|---|---|
| Mutual exclusion | لازم الـ OS يدعمه (files: قراءة مشتركة / كتابة exclusive) |
| Hold & wait | اطلب **كل الموارد مرة واحدة** |
| No preemption | سيب واطلب تاني / الـ OS يعمل preempt (لو مفيش priorities متساوية) |
| Circular wait | **Linear ordering** لأنواع الموارد |

- **Indirect** = منع الشروط التلاتة · **Direct** = منع circular wait.
- **Avoidance**: قرار **ديناميكي** ومحتاج **الطلبات المستقبلية** · **Process initiation denial** (مش optimal: بيفترض الأسوأ) · **Resource allocation denial = Banker's**.
- **Safe** = فيه sequence واحدة على الأقل من غير deadlock · الشرط **Cᵢⱼ − Aᵢⱼ ≤ Vⱼ**.
- المثال: R = (9,3,6)، V = (0,1,1) ← **P2** ← V = (6,2,3) ← **P1** ← (7,2,3) ← **P3** ← (9,3,4) ← **P4** ← (9,3,6) = **Safe**.
- Unsafe: P1 طلبت (1,0,1) ← V = (0,1,1) والكل محتاج R1 ← **ارفض واعمل block**.
- قيود الـ avoidance: max مقدمًا · processes independent · عدد موارد ثابت · مفيش خروج وهي ماسكة موارد.
- **Detection**: وافق كل ما تقدر + شيّك دوريًا · **Recovery**: abort الكل · rollback لـ checkpoint (ممكن يتكرر) · abort واحدة واحدة · preempt الموارد واحد واحد.
