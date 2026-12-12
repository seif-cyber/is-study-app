# التنقيب في البيانات — Ch4: Data Mining

> [!NOTE]
> المحاضرة دي مقدمة عن **Data Mining** (من كتاب Tan, Steinbach & Kumar): **ليه** بننقّب في البيانات (تجاريًا وعلميًا)، **تعريفه** و**مراحله** (KDD process)، إيه اللي **يعتبر** و**مايعتبرش** data mining، **أصوله** من العلوم التانية، و**مهامه الست**: **Classification، Clustering، Association Rules، Sequential Patterns، Regression، Deviation Detection** بأمثلة وتطبيقات، وفي الآخر **التحديات** و**معمارية النظام**.

---

## 0. أهداف الكورس

- مقدمة عن المواضيع الأساسية في **data mining** و **knowledge discovery**.
- بعد الكورس الطالب يقدر:
  - **يوصف** المهام الأساسية: **pattern mining، classification، clustering**.
  - **يحلل** الخوارزميات الأساسية للمهام دي.
  - **يطبّق** التقنيات على **datasets حقيقية**.
- الكتاب: **"Introduction to Data Mining"** – Tan, Steinbach, and Kumar (2006).

---

## 1. ليه بننقّب في البيانات؟ — Why Mine Data?

### من وجهة نظر تجارية (Commercial Viewpoint)

- فيه **بيانات كتير جدًا بتتجمع وبتتخزن (warehoused)**:
  - بيانات الـ **Web** و الـ **e-commerce**.
  - **المشتريات** في المحلات والسوبرماركت.
  - معاملات **البنوك** و **الكريدت كارد**.
- **الكمبيوترات بقت أرخص وأقوى**.
- **المنافسة قوية**: لازم نقدّم **خدمات أحسن ومخصصة** عشان نتميز (مثلًا في **CRM – Customer Relationship Management**).

### من وجهة نظر علمية (Scientific Viewpoint)

- البيانات بتتجمع بـ **سرعات هائلة (GB/hour)**:
  - **remote sensors** على الأقمار الصناعية.
  - **telescopes** بتمسح السما.
  - **microarrays** بتطلع بيانات gene expression.
  - **scientific simulations** بتطلع **terabytes**.
- **الطرق التقليدية مش عملية** مع البيانات الخام دي.
- الـ Data mining بيساعد العلماء في **تصنيف (classifying)** و**تقسيم (segmenting)** البيانات.

### الدافع: Mining Large Data Sets

- فيه غالبًا **معلومات "مستخبية"** في البيانات **مش واضحة**.
- **المحللين البشر** ممكن ياخدوا **أسابيع** عشان يلاقوا معلومة مفيدة.
- **جزء كبير من البيانات مابيتحللش خالص**.

![شكل 1: The Data Gap: إجمالي مساحة الديسكات الجديدة (TB) من 1995 بيزيد بسرعة رهيبة، وعدد المحللين ثابت تقريبًا](img/is/ch04/data-gap.webp)

---

## 2. يعني إيه Data Mining؟

تعريفات كتير، أشهرها:

> 1. **Non-trivial extraction** of **implicit, previously unknown and potentially useful** information from data.
> (استخراج **غير بديهي** لمعلومات **ضمنية**، **مش معروفة قبل كده**، و**ممكن تكون مفيدة** من البيانات.)
>
> 2. **Exploration & analysis**, by **automatic or semi-automatic** means, of **large quantities of data** in order to discover **meaningful patterns**.
> (استكشاف وتحليل **أوتوماتيك أو نص أوتوماتيك** لكميات **ضخمة** من البيانات عشان نلاقي **أنماط ذات معنى**.)

### مراحل الـ Data Mining Process (KDD)

![شكل 2: Original Data ← (Selection) ← Target Data ← (Preprocessing) ← Preprocessed Data ← (Transformation) ← Transformed Data ← (Data Mining) ← Patterns ← (Interpretation) ← Knowledge](img/is/ch04/process.webp)

| # | المرحلة | الناتج |
|---|---|---|
| 1 | **Selection** | من الـ Original Data ← **Target Data** |
| 2 | **Preprocessing** | ← **Preprocessed Data** (تنظيف) |
| 3 | **Transformation** | ← **Transformed Data** |
| 4 | **Data Mining** | ← **Patterns** |
| 5 | **Interpretation** | ← **Knowledge** |

> [!TIP]
> احفظ الترتيب: **S-P-T-D-I** = **Selection ← Preprocessing ← Transformation ← Data mining ← Interpretation**. الـ data mining نفسه **خطوة واحدة** من العملية.

---

## 3. إيه اللي يعتبر (ومايعتبرش) Data Mining؟

| ❌ **مش Data Mining** | ✅ **Data Mining** |
|---|---|
| تدوّر على **رقم تليفون** في دليل التليفونات | تكتشف إن **أسماء معينة منتشرة أكتر في أماكن معينة** في أمريكا (O'Brien, O'Rurke, O'Reilly… في منطقة Boston) |
| تسأل **search engine** عن معلومات عن "Amazon" | **تجمّع المستندات المتشابهة** اللي رجعت من الـ search engine حسب **السياق** (Amazon rainforest vs Amazon.com) |

> [!NOTE]
> الفرق: الـ **lookup / query** العادي بيجيب حاجة **إنت عارف إنك بتدوّر عليها**. الـ data mining بيكتشف **نمط جديد مكنتش تعرفه**.

---

## 4. أصول الـ Data Mining — Origins

- بياخد أفكار من: **Machine learning / AI**، **Pattern recognition**، **Statistics**، و **Database systems**.
- **الطرق التقليدية ممكن ماتنفعش** بسبب:
  - **ضخامة البيانات (Enormity)**.
  - **High dimensionality** (عدد attributes كبير جدًا).
  - طبيعة البيانات **Heterogeneous و distributed**.

![شكل 3: Data Mining: confluence of multiple disciplines: Database Technology، Statistics، Machine Learning، Visualization، Pattern Recognition، Algorithm، Other Disciplines](img/is/ch04/disciplines.webp)

---

## 5. مهام الـ Data Mining — Data Mining Tasks

نوعين كبار:
- **Prediction Methods** ← نستخدم شوية variables عشان **نتنبأ بقيم مجهولة أو مستقبلية** لـ variables تانية.
- **Description Methods** ← نلاقي **أنماط مفهومة للإنسان** بتوصف البيانات.

| المهمة | النوع |
|---|---|
| **Classification** | **Predictive** |
| **Clustering** | **Descriptive** |
| **Association Rule Discovery** | **Descriptive** |
| **Sequential Pattern Discovery** | **Descriptive** |
| **Regression** | **Predictive** |
| **Deviation Detection** | **Predictive** |

> [!TIP]
> الـ **Predictive** تلاتة: **Classification، Regression، Deviation detection**. والـ **Descriptive** تلاتة: **Clustering، Association rules، Sequential patterns**.

---

## 6. Classification (تصنيف) — Predictive

### التعريف

- عندنا مجموعة records اسمها **training set**:
  - كل record فيه **attributes**، **واحد منهم هو الـ class**.
- نلاقي **model** للـ class attribute **كدالة في قيم الـ attributes التانية**.
- **الهدف:** الـ records **الجديدة (unseen)** تاخد class **بأعلى دقة ممكنة**.
  - بنستخدم **test set** عشان نحدد **دقة الـ model**. عادةً الـ data set بتتقسم لـ **training set** (نبني بيه الـ model) و **test set** (نـ validate بيه).

### مثال

**Training Set:**

| Tid | Refund | Marital Status | Taxable Income | **Cheat** |
|---|---|---|---|---|
| 1 | Yes | Single | 125K | No |
| 2 | No | Married | 100K | No |
| 3 | No | Single | 70K | No |
| 4 | Yes | Married | 120K | No |
| 5 | No | Divorced | 95K | **Yes** |
| 6 | No | Married | 60K | No |
| 7 | Yes | Divorced | 220K | No |
| 8 | No | Single | 85K | **Yes** |
| 9 | No | Married | 75K | No |
| 10 | No | Single | 90K | **Yes** |

← **Learn Classifier** ← **Model** ← نطبقه على الـ **Test Set** (records الـ Cheat بتاعها **؟**):

| Refund | Marital Status | Taxable Income | Cheat |
|---|---|---|---|
| No | Single | 75K | ? |
| Yes | Married | 50K | ? |
| No | Married | 150K | ? |
| Yes | Divorced | 90K | ? |
| No | Single | 40K | ? |
| No | Married | 80K | ? |

### تطبيقات الـ Classification

| التطبيق | الهدف | الـ Class attribute |
|---|---|---|
| **1. Direct Marketing** | **نقلل تكلفة البريد** باستهداف العملاء اللي **غالبًا هيشتروا** موبايل جديد | **{buy, don't buy}** من بيانات منتج مشابه اتطرح قبل كده + بيانات ديموغرافية و lifestyle |
| **2. Fraud Detection** | **نتنبأ بالمعاملات المزورة** في الكريدت كارد | **fraud / fair** (من بيانات المعاملات وصاحب الحساب: إمتى بيشتري، بيشتري إيه، بيدفع في الميعاد ولا لأ) |
| **3. Customer Attrition / Churn** | نتنبأ إذا كان العميل **هيروح لمنافس** | **loyal / disloyal** (بيتصل قد إيه، فين، أنهي وقت، حالته المادية والاجتماعية) |
| **4. Sky Survey Cataloging** | نتنبأ بنوع الأجسام في السما (**star أو galaxy**) خصوصًا الباهتة | **star / galaxy** · 3000 صورة × 23,040 × 23,040 pixel · **40 feature** لكل object |

> [!EXAMPLE]
> **Sky survey – قصة نجاح:** لقوا **16 quasar جديد** بـ high red-shift، من أبعد الأجسام اللي صعب تتلاقى!
> **Classifying Galaxies:** الـ classes = **مراحل التكوين** (Early، Intermediate، Late) · الـ attributes = image features وخصائص موجات الضوء · حجم البيانات: **72 مليون نجم و 20 مليون مجرة**، Object catalog **9 GB**، Image database **150 GB**.

---

## 7. Clustering (تجميع) — Descriptive

### التعريف

- عندنا مجموعة **data points**، كل واحدة ليها **attributes**، و**similarity measure** بينهم.
- نلاقي **clusters** بحيث:
  - النقط **في نفس الـ cluster** تبقى **متشابهة أكتر** مع بعض.
  - النقط **في clusters مختلفة** تبقى **أقل تشابه**.
- **Similarity measures:**
  - **Euclidean Distance** لو الـ attributes **continuous**.
  - مقاييس تانية حسب المشكلة.

![شكل 4: Euclidean distance based clustering في 3-D: الـ intracluster distances أقل ما يمكن، والـ intercluster distances أكبر ما يمكن](img/is/ch04/clustering.webp)

> [!IMPORTANT]
> **Intracluster distances are minimized** (جوه الـ cluster قريبين) و **Intercluster distances are maximized** (بين الـ clusters بعاد).

### تطبيقات الـ Clustering

| التطبيق | الهدف | الطريقة |
|---|---|---|
| **1. Market Segmentation** | نقسّم السوق لـ **مجموعات عملاء مميزة**، كل مجموعة ممكن نستهدفها بـ **marketing mix** مختلف | نجمع attributes جغرافية و lifestyle ← نلاقي clusters ← نقيس الجودة بمقارنة أنماط الشراء جوه الـ cluster وبرّاه |
| **2. Document Clustering** | نلاقي **مجموعات مستندات متشابهة** حسب **الكلمات المهمة** فيها | نحدد الكلمات المتكررة ← similarity measure على أساس تكرار الكلمات ← cluster · **المكسب:** الـ **Information Retrieval** يربط مستند أو بحث جديد بالـ clusters |

**مثال Document Clustering:** **3204 مقالة** من Los Angeles Times، والـ similarity = **عدد الكلمات المشتركة** (بعد فلترة):

| Category | Total Articles | Correctly Placed |
|---|---|---|
| Financial | 555 | 364 |
| Foreign | 341 | 260 |
| National | 273 | 36 |
| Metro | 943 | 746 |
| Sports | 738 | 573 |
| Entertainment | 354 | 278 |

**مثال S&P 500 Stock Data:**
- بنراقب حركة الأسهم كل يوم، والـ clustering points = **Stock-{UP/DOWN}**.
- الـ similarity: نقطتين **متشابهين أكتر** لو الأحداث اللي بيوصفوها **بتحصل مع بعض كتير في نفس اليوم** (استخدموا **association rules** لقياس التشابه).
- الـ clusters المكتشفة طلعت مطابقة لمجموعات صناعية: **Technology1-DOWN، Technology2-DOWN، Financial-DOWN، Oil-UP**.

---

## 8. Association Rule Discovery — Descriptive

### التعريف

- عندنا records، كل واحد فيه **items** من مجموعة معينة.
- نطلّع **dependency rules** **بتتنبأ بظهور item** على أساس **ظهور items تانية**.

| TID | Items |
|---|---|
| 1 | Bread, Coke, Milk |
| 2 | Beer, Bread |
| 3 | Beer, Coke, Diaper, Milk |
| 4 | Beer, Bread, Diaper, Milk |
| 5 | Coke, Diaper, Milk |

**Rules Discovered:**
- **{Milk} → {Coke}**
- **{Diaper, Milk} → {Beer}**

### تطبيقات

**1. Marketing and Sales Promotion** – لو الـ rule = **{Bagels, …} → {Potato Chips}**:

| الحالة | الاستخدام |
|---|---|
| **Potato Chips** في الـ **consequent** (النتيجة) | نعرف **نعمل إيه عشان نزوّد مبيعاتها** |
| **Bagels** في الـ **antecedent** (الشرط) | نعرف **أنهي منتجات هتتأثر** لو المحل **بطّل يبيع bagels** |
| **Bagels** في الـ antecedent و **Potato chips** في الـ consequent | نعرف **إيه اللي لازم يتباع مع الـ Bagels** عشان نزوّد مبيعات الـ chips |

**2. Supermarket Shelf Management:**
- **الهدف:** نعرف الـ items اللي **عملاء كتير بيشتروها مع بعض**.
- **الطريقة:** نعالج بيانات **point-of-sale** من الـ **barcode scanners** ونلاقي العلاقات.
- **الـ rule الكلاسيكية:** لو العميل اشترى **diaper و milk** ← غالبًا هيشتري **beer** ← فماتستغربش لو لقيت **الـ beer جنب الـ diapers**!

**3. Inventory Management:**
- **الهدف:** شركة صيانة أجهزة عايزة **تتوقع نوع الأعطال** وتجهّز عربيات الصيانة **بقطع الغيار الصح** عشان **تقلل عدد الزيارات**.
- **الطريقة:** تعالج بيانات **الأدوات والقطع** اللي اتطلبت في صيانات قبل كده وتلاقي **co-occurrence patterns**.

---

## 9. Sequential Pattern Discovery — Descriptive

### التعريف

- عندنا مجموعة **objects**، كل واحد ليه **timeline من الأحداث**.
- نلاقي **rules** بتتنبأ بـ **علاقات تسلسلية قوية** بين الأحداث المختلفة: مثلًا **(A B) (C) → (D E)**.
- الـ rules بتتكوّن **باكتشاف الأنماط الأول**، وظهور الأحداث محكوم بـ **timing constraints**.

![شكل 5: (A B) (C) → (D E) مع timing constraints: xg (max gap)، ng (min gap)، ws (window size)، ms (max span)](img/is/ch04/sequential.webp)

### أمثلة

- **Telecommunications alarm logs:** (Inverter_Problem, Excessive_Line_Current) (Rectifier_Alarm) → **(Fire_Alarm)**
- **Point-of-sale – Computer Bookstore:** (Intro_To_Visual_C) (C++_Primer) → **(Perl_for_dummies, Tcl_Tk)**
- **Athletic Apparel Store:** (Shoes) (Racket, Racketball) → **(Sports_Jacket)**

> [!NOTE]
> الفرق عن الـ **association rules**: هنا **الترتيب الزمني مهم** (حاجة حصلت **بعد** حاجة)، أما الـ association فبتقول إيه **بيتشتري مع بعض** في نفس المرة.

---

## 10. Regression — Predictive

- نتنبأ **بقيمة متغير continuous** على أساس قيم متغيرات تانية، بافتراض **model خطي أو غير خطي** للاعتمادية.
- اتدرس كتير في **الإحصاء** و **الـ neural networks**.
- **أمثلة:**
  - التنبؤ بـ **مبيعات منتج جديد** على أساس **مصاريف الإعلان**.
  - التنبؤ بـ **سرعة الرياح** كدالة في الحرارة والرطوبة وضغط الهوا.
  - **Time series prediction** لمؤشرات **البورصة**.

> [!TIP]
> **Classification** بتتنبأ بـ **class (قيمة discrete)** زي Yes/No، و **Regression** بتتنبأ بـ **قيمة continuous** زي رقم مبيعات.

---

## 11. Deviation / Anomaly Detection — Predictive

- **اكتشاف الانحرافات الكبيرة** عن **السلوك الطبيعي**.
- **تطبيقات:**
  - **Credit Card Fraud Detection**.
  - **Network Intrusion Detection** (الـ traffic في جامعة ممكن يوصل **100 مليون connection في اليوم**).

---

## 12. تحديات الـ Data Mining — Challenges

1. **Scalability** (حجم البيانات).
2. **Dimensionality** (عدد الـ attributes).
3. **Complex and Heterogeneous Data**.
4. **Data Quality**.
5. **Data Ownership and Distribution**.
6. **Privacy Preservation**.
7. **Streaming Data**.

---

## 13. معمارية نظام Data Mining — Typical Architecture

![شكل 6: من تحت لفوق: Database و Data Warehouse و World-Wide Web و Other Info Repositories ← data cleaning, integration, and selection ← Database or Data Warehouse Server ← Data Mining Engine ← Pattern Evaluation ← Graphical User Interface، والـ Knowledge-Base متوصلة بالـ engine والـ pattern evaluation](img/is/ch04/architecture.webp)

| الطبقة (من تحت لفوق) | الدور |
|---|---|
| **Data sources** | Database · Data Warehouse · World-Wide Web · Other Info Repositories |
| **Data cleaning, integration, and selection** | تجهيز البيانات |
| **Database or Data Warehouse Server** | بيجيب البيانات المطلوبة |
| **Data Mining Engine** | بينفذ مهام الـ mining (classification, clustering, …) |
| **Pattern Evaluation** | بيقيّم الأنماط ويختار المفيد |
| **Graphical User Interface** | تواصل المستخدم مع النظام |
| **Knowledge-Base** | معرفة الـ domain اللي بتوجّه البحث والتقييم |

---

## ✅ خلاصة المحاضرة في 10 نقط

1. **ليه:** بيانات ضخمة بتتجمع (web, e-commerce, بنوك، أقمار صناعية، telescopes) والكمبيوترات أرخص والمنافسة قوية (CRM) · فيه **Data Gap** بين حجم البيانات وعدد المحللين.
2. **التعريف:** non-trivial extraction of **implicit, previously unknown, potentially useful** information · أو exploration بوسائل **automatic/semi-automatic** لاكتشاف **meaningful patterns**.
3. **المراحل:** **Selection ← Preprocessing ← Transformation ← Data Mining ← Interpretation** ← Knowledge.
4. **مش data mining:** lookup رقم تليفون أو query لـ search engine · **data mining:** أسماء منتشرة في أماكن معينة أو تجميع نتايج البحث حسب السياق.
5. **الأصول:** ML/AI · pattern recognition · statistics · database systems · والطرق التقليدية مش بتنفع بسبب **enormity، high dimensionality، heterogeneous/distributed data**.
6. **Predictive:** Classification · Regression · Deviation detection — **Descriptive:** Clustering · Association rules · Sequential patterns.
7. **Classification:** training set فيه class attribute ← model ← test set للدقة · تطبيقات: **direct marketing، fraud detection، churn، sky survey**.
8. **Clustering:** intracluster distances **min** و intercluster **max** (Euclidean) · تطبيقات: **market segmentation، document clustering، S&P 500**.
9. **Association rules:** {Diaper, Milk} → {Beer} · تطبيقات: **sales promotion، shelf management، inventory** · **Sequential patterns:** ترتيب زمني بـ timing constraints · **Regression:** قيمة continuous · **Anomaly:** fraud و network intrusion.
10. **التحديات:** scalability · dimensionality · complex data · data quality · ownership · **privacy** · streaming · **المعمارية:** sources ← cleaning ← DB/DW server ← mining engine ← pattern evaluation ← GUI + knowledge base.
