## ⚡ ملخص Ch8: Memory Management

- الذاكرة تتخصص عشان يبقى فيه **ready processes كفاية** · الذاكرة عمرها ما بتكفي · **memory I/O بطيء** ← قلّل الـ swapping.
- **Compiling** (HLL ← machine code) ← **Linking** (modules ← executable واحد) ← **Loading** (main memory + resolving addresses).
- الـ process image: **PCB · Program · Data · Stack**.

| المتطلب | الفكرة |
|---|---|
| **Relocation** | المبرمج مايعرفش المكان · ممكن يرجع من الـ swap في مكان تاني ← ترجمة للـ physical |
| **Protection** | مفيش وصول لذاكرة غيرك · التشييك **وقت التشغيل** |
| **Sharing** | نسخة واحدة مشتركة أحسن |
| **Logical** | modules · read-only / execute-only · **Segmentation** |
| **Physical** | **Overlaying** (وقت برمجة طويل) · المبرمج مايعرفش المساحة |

- **Partitioning**: قديمة، **قبل الـ VM** · Fixed و Dynamic.
- **Fixed equal**: حجم ≤ partition · swap out لو مش ready/running · مشاكل: **overlays** و **internal fragmentation**.
- **Fixed unequal**: بيقلل المشكلتين (لحد 16M) · placement: **أصغر partition تكفي** (queue لكل partition أو single queue) · equal = trivial.
- عيوب باقية: **عدد processes محدود** · processes صغيرة كتير.
- **Dynamic**: الحجم بالظبط ← **external fragmentation** ← **compaction** (بياخد وقت CPU).

| الخوارزمية | الفكرة | ملاحظة |
|---|---|---|
| **Best-fit** | الأقرب في الحجم | **أسوأ أداء** · compaction أكتر |
| **First-fit** | أول block كفاية من الأول | **الأسرع** |
| **Next-fit** | من آخر placement | بيكسّر الـ block الكبير في الآخر |
| **Worst-fit** | الأكبر | أكبر hole متبقي |

- مثال 16M (22, 18, …, 36): First ← **22M** · Best ← **18M** · Next/Worst ← **36M**.
- **Buddy**: block = 2ᵁ · لو 2ᵁ⁻¹ < s ≤ 2ᵁ خصّصه كله · غير كده قسّم لـ buddies · 100K ← **128K** · buddies leaves ← واحد على الأقل allocated وإلا يتدمجوا.
