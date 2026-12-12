# سكشن 2: البداية مع البيانات — Getting Started with Data

> [!NOTE]
> السكشن ده عن **ليه تجهيز البيانات مهم**، و**أنواع البيانات (Data types)**، وإزاي **نستورد البيانات في Weka**، وخطوات الـ **Preprocessing** الأربعة: **Remove attributes، ReplaceMissingValues، Normalize/Standardize، Discretize**، وبعدين **Visualize**.

---

## 1. ليه تجهيز البيانات مهم؟ — Why Data Preparation Matters

- البيانات هي **المكوّن الأساسي** لأي Information System، و**جودة التحليل بتعتمد على جودة البيانات**.
- البيانات الخام (**raw data**) غالبًا فيها **أخطاء**، **قيم ناقصة (missing values)**، أو **عدم اتساق (inconsistencies)**.
- الـ **Data preparation** بتضمن **الدقة (accuracy)**، و**الاتساق (consistency)**، و**الاكتمال (completeness)** قبل التحليل.
- بتخلي الـ models في **Weka** والـ dashboards في **Power BI** تطلع نتايج **موثوقة ومفيدة**.

> [!TIP]
> القاعدة المشهورة: **Garbage in → Garbage out**. لو البيانات وحشة، النتيجة هتبقى وحشة مهما كانت الخوارزمية.

---

## 2. أنواع البيانات — Data Types

![شكل 1: Data ← Numerical (أرقام: Continuous و Discrete) و Categorical (كلمات: Ordinal و Nominal)](img/is/sec02/datatypes.webp)

| النوع | الفرع | المعنى | أمثلة |
|---|---|---|---|
| **Numerical** (أرقام) | **Continuous** | **اختيارات لا نهائية** (أي قيمة في مدى) | العمر، الوزن، ضغط الدم |
| | **Discrete** | **اختيارات محدودة** (أعداد صحيحة) | مقاس الجزمة، عدد الأولاد |
| **Categorical** (كلمات) | **Ordinal** | البيانات **ليها ترتيب (hierarchy)** | شدة الألم، درجة الرضا، التقييم، المزاج |
| | **Nominal** | البيانات **مالهاش ترتيب** | لون العين، سلالة الكلب، فصيلة الدم |

**مثال dataset للطلبة:**

| Gender | Age | StudyHours | Attendance | TestScore | Result |
|---|---|---|---|---|---|
| Male | 18 | 2 | Good | 65 | Pass |
| Female | 19 | 3 | Good | 78 | Pass |
| Male | 20 | 1 | Poor | 45 | Fail |
| Female | 18 | 4 | Good | 88 | Pass |
| Male | 21 | 2 | Poor | 55 | Fail |

> [!EXAMPLE]
> - **Gender** ← Categorical **Nominal** (مفيش ترتيب).
> - **Age** و **TestScore** ← **Numerical**.
> - **StudyHours** ← Numerical **Discrete** (في المثال أعداد صحيحة).
> - **Attendance** (Good/Poor) ← Categorical **Ordinal** (Good أحسن من Poor).
> - **Result** (Pass/Fail) ← Categorical، وده غالبًا الـ **class** اللي هنتنبأ بيه.

---

## 3. استيراد البيانات في Weka

- **صيغ الملفات المدعومة:** **.arff، .csv، .xrff**.
- من **Preprocess** ← **Open file…** ← اختار الملف.
- بعد الفتح هتشوف: **Relation** (اسم الـ dataset)، **Instances** (عدد الصفوف، مثلًا 150 في iris)، **Attributes** (عدد الأعمدة، مثلًا 5)، وإحصائيات الـ attribute المختار (**Minimum، Maximum، Mean، StdDev**، وعدد الـ **Missing** والـ **Distinct**).

![شكل 2: Weka Explorer بعد فتح iris: Preprocess ← Open file، والـ Relation: iris، Instances: 150، Attributes: 5 (sepallength, sepalwidth, petallength, petalwidth, class)، وإحصائيات sepallength](img/is/sec02/weka-import.webp)

---

## 4. Data Preprocessing في Weka

| # | الخطوة | الـ Filter | الهدف |
|---|---|---|---|
| 1 | **Remove** | زرار **Remove** | **نشيل attributes مش محتاجينها** |
| 2 | **Handle missing values** | **ReplaceMissingValues** | **نصلّح البيانات الناقصة** |
| 3 | **Normalize / Standardize** | **Normalize** أو **Standardize** | **نعيد تحجيم (rescale)** البيانات الرقمية |
| 4 | **Discretize** | **Discretize** | نحوّل **continuous ← categorical** |

### 4.1 Remove or Keep Specific Attributes

- اختار الـ attribute واضغط **Remove**.
- **مثال:** اختار **SepalWidth** واضغط Remove ← الـ dataset بقى فيه **4 attributes**.

> [!NOTE]
> استخدمها لما الـ attributes تكون **مش مرتبطة بالمشكلة (irrelevant)** أو **متكررة (redundant)**.

### 4.2 Handle Missing Values

- **Filter → unsupervised → attribute → ReplaceMissingValues** ← **Apply**.
- الـ filter ده بيبدّل كل القيم الناقصة بـ:
  - **Mean** (المتوسط) لو الـ attribute **numeric**.
  - **Mode** (الأكثر تكرارًا) لو الـ attribute **nominal**.

> [!IMPORTANT]
> في البيانات الحقيقية الخطوة دي **مهمة جدًا قبل تدريب أي model**.

### 4.3 Normalize or Standardize Data

| الـ Filter | اللي بيعمله |
|---|---|
| **Normalize** | يحجّم كل القيم الرقمية **بين 0 و 1** |
| **Standardize** | يحجّم القيم بحيث **mean = 0** و **std = 1** |

- المسار: **Filter → unsupervised → attribute → Normalize** (أو Standardize) ← **Apply**.
- **تأكد:** إحصائيات الـ attribute هتظهر بالقيم الجديدة.

### 4.4 Discretize Continuous Features

- نحوّل **numeric ← categorical**: **Filter → unsupervised → attribute → Discretize** ← **Apply**.
- **مثال:** **PetalLength** تتحول لـ **bins** (مثلًا small، medium، large).

> [!NOTE]
> مفيدة للخوارزميات اللي **بتفضّل البيانات الـ categorical**.

---

## 5. Visualize the Results

- روح لتاب **Visualize** ← اختار الـ attributes ← شوف **scatter plots** أو **histograms**.

---

## ✅ الخلاصة

1. **جودة التحليل = جودة البيانات** · الـ preparation بيضمن **accuracy، consistency، completeness**.
2. **Numerical**: Continuous (لا نهائي: عمر، وزن) و Discrete (محدود: مقاس جزمة) · **Categorical**: Ordinal (بترتيب: رضا، ألم) و Nominal (من غير ترتيب: لون، فصيلة دم).
3. Weka بيفتح **.arff، .csv، .xrff**.
4. **Remove** (irrelevant/redundant) ← **ReplaceMissingValues** (mean للـ numeric و mode للـ nominal) ← **Normalize** (0–1) أو **Standardize** (mean 0، std 1) ← **Discretize** (numeric ← categorical).
5. **Visualize**: scatter plots و histograms.
