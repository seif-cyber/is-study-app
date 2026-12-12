# سكشن 6: مقدمة عن Data Mining و K-Means

> [!NOTE]
> السكشن ده بيربط **Ch4 (Data Mining)** بالتطبيق: يعني إيه **Data Mining** و **Machine Learning** والفرق بينهم، ونوعين التعلم **Supervised** (زي الـ **Classification**) و **Unsupervised** (زي الـ **Clustering**)، وبعدين خوارزمية **K-Means** خطوة بخطوة بـ **مثال رقمي محلول** و**تمرين**، وإزاي نشغّلها في **Weka (SimpleKMeans)**.

---

## 1. ليه محتاجين Data Mining؟

> تخيل جامعة عندها **آلاف** من سجلات الطلبة. إزاي تعرف **مين محتاج دعم**؟

**Many raw records ← Analyze patterns ← Useful knowledge** (نلاقي الطلبة اللي محتاجين مساعدة).

> الـ Data Mining بيكتشف **أنماط مفيدة مش واضحة** في البيانات الخام.

---

## 2. يعني إيه Data Mining؟

> **Data Mining** = عملية **اكتشاف أنماط وعلاقات ومعرفة مفيدة** من **كميات كبيرة من البيانات**.

| INPUT | PROCESS | OUTPUT |
|---|---|---|
| **Raw data** | **Analyze and discover** | **Useful patterns** |

### عملية Data Mining بسيطة (5 خطوات)

1. **Collect data** (جمع البيانات).
2. **Prepare data** (تجهيز).
3. **Apply an algorithm** (تطبيق خوارزمية).
4. **Evaluate results** (تقييم).
5. **Use the knowledge** (استخدام المعرفة).

> [!EXAMPLE]
> نجمع سجلات الطلبة ← ننضّف الـ missing values ← نكتشف أنماط ← نقيّم ← ندعم القرارات.

### استخداماته

| المجال | الاستخدام |
|---|---|
| **Education** | نعرف الطلبة اللي **محتاجين دعم** |
| **Healthcare** | نكتشف أنماط في **سجلات المرضى** |
| **Banking** | نكتشف **معاملات غير عادية** (fraud) |
| **Shopping** | نفهم **مجموعات العملاء** وتفضيلاتهم |

---

## 3. يعني إيه Machine Learning؟

> **Machine Learning (ML)** = مجال من الـ **AI** بيخلي الكمبيوتر **يتعلم أنماط من البيانات** ويعمل **predictions أو decisions**.

**Training data** (أمثلة من الماضي) ← **ML model** (بيتعلم الأنماط) ← **Prediction** (حالة/قرار جديد).

### Data Mining vs Machine Learning

| **Data Mining** | **Machine Learning** |
|---|---|
| **عملية أوسع (broader process)** | **مجموعة تقنيات (techniques)** |
| يكتشف أنماط | يتعلم من أمثلة |
| يستكشف ويفهم البيانات | يبني predictive models |
| يدعم القرارات | يعمل predictions أو decisions |

> [!NOTE]
> **بيتداخلوا**: خوارزميات الـ ML غالبًا **بتتستخدم كأدوات جوه الـ Data Mining**.

---

## 4. نوعين التعلم — Two Main Learning Approaches

> **السؤال المفتاح:** هل **إحنا عارفين الـ class الصح** لكل مثال في الـ training؟

| | **Supervised Learning** | **Unsupervised Learning** |
|---|---|---|
| البيانات | **Labeled** (فيها الإجابة الصح) | **Unlabeled** (مفيش إجابات) |
| الهدف | **نتعلم نتنبأ** بالإجابة لبيانات جديدة | **نكتشف مجموعات** أو أنماط مخفية |
| أثناء التدريب | **عارف** الإجابات الصح | **مش عارف** المجموعات الصح |
| الناتج | **Predefined classes** | **Structure** في البيانات |
| مثال | **Pass / Fail classification** | **Customer clustering** |
| المهمة | **Classification** (غالبًا) | **Clustering** |

### Supervised: بيانات labeled

| Study Hours (**Feature**) | Result (**Label**) |
|---|---|
| 1 | Fail |
| 2 | Fail |
| 5 | Pass |
| 6 | Pass |

الـ model بيتعلم **العلاقة بين ساعات المذاكرة والنتيجة المعروفة**.

**إزاي بيشتغل:** Known examples (features + correct labels) ← **Training** (الخوارزمية تتعلم model) ← **Prediction** (label لبيانات جديدة).

### Classification

> **Classification** = مهمة **supervised** بتحط الـ item في **واحدة من classes متحددة مسبقًا**.

- **مثال:** Email message ← Classifier (اتعلم من emails عليها labels) ← **Spam / Not Spam**.
- أمثلة تانية: **Pass / Fail** · **Fraud / Normal** · **Disease / No disease**.

### Unsupervised: من غير labels

| Study Hours |
|---|
| 1 |
| 2 |
| 5 |
| 6 |

**مفيش عمود Result!** الخوارزمية **بتشوف القيم بس** وبتحاول **تكتشف مجموعات طبيعية** بنفسها.

### Clustering

> **Clustering** = مهمة **unsupervised** بتجمّع **النقط المتشابهة مع بعض**. الخوارزمية **بتكتشف المجموعات بنفسها**، وإحنا **مابندّيهاش أسامي المجموعات مسبقًا**.

---

## 5. K-Means Clustering

> **K-Means** بتقسّم البيانات لـ **K clusters** على أساس **التشابه (المسافة)**.

| الجزء | المعنى |
|---|---|
| **K** | **عدد الـ clusters** اللي عايزينه |
| **Means** | **مركز الـ cluster (centroid)** = **متوسط** النقط |
| **Goal** | نحط النقط **القريبة من بعض في نفس المجموعة** |

### خطوات الخوارزمية

| # | الخطوة | اللي بيحصل |
|---|---|---|
| 1 | **Choose K** | نحدد عدد الـ clusters |
| 2 | **Initialize** | نختار **K centroids** في الأول (غالبًا **عشوائي**) |
| 3 | **Assign points** | نحسب **مسافة كل نقطة لكل centroid** ونحطها في **الأقرب** |
| 4 | **Update centroids** | لكل cluster نحسب **متوسط (mean)** نقطه = centroid جديد |
| 5 | **Check convergence** | لو الـ assignments أو الـ centroids **اتغيرت** ← نكرر 3 و 4 · لو **مااتغيرتش** (أو وصلنا max iterations) ← **نقف** |

**المعادلات:**

> **Euclidean distance:** d(x, Cⱼ) = √ Σ (xᵣ − cⱼᵣ)²
> وفي بُعدين: **d = √[(x₂ − x₁)² + (y₂ − y₁)²]**
>
> **Update centroid:** cⱼ = (1 / |Cⱼ|) Σ x ← **متوسط كل feature** لكل النقط في الـ cluster.

---

## 6. مثال رقمي محلول

**6 عملاء** كل واحد بقيمتين (X, Y):

| A | B | C | D | E | F |
|---|---|---|---|---|---|
| (2, 3) | (3, 3) | (3, 4) | (8, 7) | (9, 8) | (8, 9) |

- **K = 2**
- **Initial centroids:** C1 = A = **(2, 3)** · C2 = D = **(8, 7)**

### Step 1: حساب المسافات

| Point | To C1 (2,3) | To C2 (8,7) | Assigned |
|---|---|---|---|
| A (2,3) | **0.00** | 7.21 | **C1** |
| B (3,3) | **1.00** | 6.40 | **C1** |
| C (3,4) | **1.41** | 5.66 | **C1** |
| D (8,7) | 7.21 | **0.00** | **C2** |
| E (9,8) | 8.60 | **1.41** | **C2** |
| F (8,9) | 8.49 | **2.00** | **C2** |

> [!EXAMPLE]
> **B إلى C2:** √[(8 − 3)² + (7 − 3)²] = √(25 + 16) = √41 = **6.40**
> **E إلى C1:** √[(9 − 2)² + (8 − 3)²] = √(49 + 25) = √74 = **8.60**

### Step 2: تكوين الـ clusters وتحديث المراكز

- **Cluster 1:** A, B, C · **Cluster 2:** D, E, F

> **New C1** = ((2 + 3 + 3) / 3 , (3 + 3 + 4) / 3) = **(2.67, 3.33)**
> **New C2** = ((8 + 9 + 8) / 3 , (7 + 8 + 9) / 3) = **(8.33, 8.00)**

**نكرر:** assign ← new centers ← ونقف لما الـ assignments **ماتتغيرش**. (هنا لو حسبنا تاني هتفضل نفس المجموعات ← **converged**.)

---

## 7. تمرين + الحل

> **التمرين:** P1 = (1,2)، P2 = (2,2)، P3 = (2,3)، P4 = (8,8)، P5 = (9,8)، P6 = (8,9)
> **K = 2** · Initial **C1 = P1 = (1,2)** · **C2 = P4 = (8,8)**
> **المطلوب:** حط كل نقطة في أقرب centroid، واحسب الـ centroids الجديدة.

**الحل:**

| Point | To C1 (1,2) | To C2 (8,8) | Assigned |
|---|---|---|---|
| P1 (1,2) | **0.00** | 9.22 | C1 |
| P2 (2,2) | **1.00** | 8.49 | C1 |
| P3 (2,3) | **1.41** | 7.81 | C1 |
| P4 (8,8) | 9.22 | **0.00** | C2 |
| P5 (9,8) | 10.00 | **1.00** | C2 |
| P6 (8,9) | 9.90 | **1.00** | C2 |

- **New C1** = ((1 + 2 + 2) / 3 , (2 + 2 + 3) / 3) = **(1.67, 2.33)**
- **New C2** = ((8 + 9 + 8) / 3 , (8 + 8 + 9) / 3) = **(8.33, 8.33)**

---

## 8. K-Means في Weka — SimpleKMeans

1. افتح **WEKA → Explorer**.
2. **Preprocess → Open file**.
3. **Cluster → Choose → SimpleKMeans**.
4. اضبط **numClusters = 2**.
5. اضغط **Start**.
6. شوف **cluster assignments** و **centroids**.

---

## 9. Quick Check

| السؤال | الإجابة |
|---|---|
| الـ **Pass/Fail classification** supervised ولا unsupervised؟ | **Supervised** (فيه labels) |
| الـ **K-Means** محتاجة class labels؟ | **لأ** (unsupervised) |
| الـ **K** بيمثل إيه؟ | **عدد الـ clusters** |

---

## ✅ الخلاصة

1. **Data Mining** = اكتشاف أنماط ومعرفة مفيدة من بيانات كتير · خطوات: **collect ← prepare ← apply algorithm ← evaluate ← use**.
2. **ML** = فرع من الـ AI بيتعلم من البيانات · الـ DM **عملية أوسع** والـ ML **تقنيات** جواها.
3. **Supervised**: labeled data ← **Classification** (Spam/Not spam، Pass/Fail) · **Unsupervised**: unlabeled ← **Clustering**.
4. **K-Means**: Choose K ← init centroids ← assign للأقرب (Euclidean) ← update (mean) ← كرر لحد ما مايتغيرش.
5. المثال: C1 = (2.67, 3.33) و C2 = (8.33, 8.00) · التمرين: C1 = (1.67, 2.33) و C2 = (8.33, 8.33) · Weka: **Cluster → SimpleKMeans → numClusters**.
