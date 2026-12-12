## ⚡ ملخص Ch4: Data Mining

- **Commercial:** بيانات كتير (web, e-commerce, سوبرماركت، بنوك) · كمبيوترات أرخص وأقوى · منافسة قوية (**CRM**).
- **Scientific:** بيانات بسرعة **GB/hour** (sensors, telescopes, microarrays, simulations) · الطرق التقليدية مش عملية · بيساعد في **classifying و segmenting**.
- **Data Gap:** معلومات مستخبية · المحللين ياخدوا أسابيع · بيانات كتير **مابتتحللش خالص**.
- **التعريف:** non-trivial extraction of **implicit, previously unknown, potentially useful** info · exploration **automatic/semi-automatic** لـ **meaningful patterns**.
- **المراحل:** **Selection ← Preprocessing ← Transformation ← Data Mining ← Interpretation** ← Knowledge.
- ❌ lookup تليفون / query لـ search engine · ✅ أسماء منتشرة في أماكن / تجميع نتايج البحث حسب السياق.
- **الأصول:** ML/AI · pattern recognition · statistics · DB systems · مشاكل التقليدي: **enormity · high dimensionality · heterogeneous/distributed**.

| المهمة | النوع | الفكرة | تطبيقات |
|---|---|---|---|
| **Classification** | Predictive | training set فيه **class** ← model ← test set للدقة | direct marketing · fraud · churn · sky survey |
| **Clustering** | Descriptive | intra **min** / inter **max** (Euclidean) | market segmentation · document clustering · S&P 500 |
| **Association rules** | Descriptive | {Diaper, Milk} → {Beer} | sales promotion · shelf management · inventory |
| **Sequential patterns** | Descriptive | (A B) (C) → (D E) بـ **timing constraints** | alarm logs · bookstore · sports store |
| **Regression** | Predictive | قيمة **continuous** (linear/nonlinear) | مبيعات ← إعلان · سرعة الرياح · البورصة |
| **Deviation detection** | Predictive | انحراف عن الطبيعي | credit card fraud · network intrusion |

- **Consequent** (Potato chips) ← نزوّد مبيعاته · **Antecedent** (Bagels) ← مين يتأثر لو وقفناه.
- **Challenges:** scalability · dimensionality · complex & heterogeneous · data quality · ownership & distribution · **privacy** · streaming.
- **Architecture:** sources (DB, DW, WWW, other) ← cleaning/integration/selection ← DB/DW server ← **mining engine** ← **pattern evaluation** ← GUI · + **knowledge base**.
