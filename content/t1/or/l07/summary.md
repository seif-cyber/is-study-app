## ⚡ ملخص OR: Lecture 7 — Transportation Problems

- **Transportation:** تطبيق LP لتوزيع بضاعة من **origins** (supply sᵢ) لـ **destinations** (demand dⱼ) بأقل تكلفة · xᵢⱼ = الكمية، cᵢⱼ = تكلفة الوحدة · Min Z = ΣΣ cᵢⱼxᵢⱼ.
- **Balanced:** total supply = total demand · **Unbalanced:** supply > demand ← **dummy column**؛ demand > supply ← **dummy row** · تكلفة الـ dummy = 0 إلا لو فيه penalty.
- **خطوتين:** IBFS (NWC / LCM / VAM) ← optimal بـ **MODI**.
- **عدد الخلايا المشغولة = m + n − 1** ← non-degenerate.
- **NWC:** ابدأ فوق شمال، خصص min(supply, demand)، اتحرك يمين/تحت · **مابيستخدمش التكلفة**.
- **LCM:** أرخص خلية متاحة الأول وأكبر كمية ممكنة.
- **VAM:** penalty = الفرق بين أصغر تكلفتين لكل صف وعمود ← أكبر penalty ← أرخص خلية فيه ← كرر.
- **Ex1** (S1: 5 6 1 | 70، S2: 6 2 5 | 30، S3: 7 5 4 | 50؛ demand 65 42 43): **NWC = 622 · LCM = 564 · VAM = 564** (5 خلايا = 3 + 3 − 1).
- **Ex2** (3×4، 1200 وحدة): **NWC = 4,400 · LCM = 2,850 · VAM = 2,850** (6 خلايا).
- **Class practice:** supply 90 > demand 70 ← dummy 20 · NWC = 340 · LCM = 270.
- الحلول دي **ابتدائية بس** مش optimal.
