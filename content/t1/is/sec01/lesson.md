# سكشن 1: مقدمة عن نظم المعلومات و Weka و Power BI

> [!NOTE]
> السكشن ده بيراجع **يعني إيه Information System** وليه محتاجينه، وبيعرّفنا على الأداتين اللي هنشتغل بيهم طول الترم: **Weka** (تحليل البيانات بالـ Machine Learning) و **Power BI** (عرض النتايج في dashboards وتقارير)، وإزاي نسطّبهم، وأهم أجزاء الواجهة في كل واحد.

---

## 1. يعني إيه Information System (IS)؟

> **Information System** = مزيج من **People + Technology + Processes + Data**.

**أمثلة:**
- **Hospital Information System** (نظام المستشفى).
- **Banking System** (نظام البنك).
- **E-Commerce System** (نظام التجارة الإلكترونية).

### ليه محتاجين Information Systems؟

الهدف إننا نحوّل البيانات لقرارات:

> **Data → Information → Knowledge → Decision**

| الفايدة | المعنى |
|---|---|
| **Efficiency** | الشغل يخلص أسرع وبأقل مجهود |
| **Decision Support** | يساعد المديرين ياخدوا قرارات أحسن |
| **Communication** | تواصل أسهل بين الأقسام والناس |
| **Predictive Analysis** | التنبؤ باللي ممكن يحصل بعد كده |

---

## 2. الربط بالأدوات

| الأداة | دورها |
|---|---|
| **Weka** | بتساعدنا **نحلل البيانات** باستخدام **Machine Learning algorithms** |
| **Power BI** | بتساعدنا **نعرض نتايج التحليل** في رسومات وتقارير |

> [!TIP]
> فكّر فيها كده: **Weka = التحليل (العقل)** و **Power BI = العرض (الواجهة)**.

---

## 3. Weka vs Power BI

| **Weka** | **Power BI** |
|---|---|
| أداة **Open-source** للـ **Machine Learning و Data Mining** | أداة **Business Intelligence** من **Microsoft** |
| سهلة الاستخدام (**GUI**) | للـ **Data Visualization و Reporting** |
| بتدعم: **Classification، Clustering، Regression، Association Rules** | بتتوصل بمصادر بيانات كتير (**Excel، SQL، CSV**…) |
| مناسبة **للتعليم والبحث العلمي** | بتعمل **dashboards و charts تفاعلية** |
| | بتساعد **صناع القرار** يفهموا البيانات بسرعة |

---

## 4. التسطيب

- **Weka:** نزّله من موقع التحميل ← سطّبه ← هيظهر الأيكون على الـ desktop.
- **Power BI:** من صفحة **Downloads | Microsoft Power BI** ← نزّل ← سطّب ← هيظهر الأيكون على الـ desktop.

---

## 5. واجهة Weka

### الأجزاء الرئيسية (Weka GUI Chooser)

| # | الجزء | الاستخدام |
|---|---|---|
| 1 | **Explorer** | تحليل بيانات بسيط وبناء models |
| 2 | **Experimenter** | **مقارنة الخوارزميات** والنتايج |
| 3 | **KnowledgeFlow** | بيئة **workflow مرئية** (سحب وإفلات) |
| 4 | **Simple CLI** | **Command Line Interface** |

### أهم الـ Tabs في الـ Explorer

| الأيكون / الـ Tab | وظيفته |
|---|---|
| **Open File** | تحميل dataset (**.arff، .csv**) |
| **Preprocess** | عرض وتنظيف البيانات (حذف أو إبقاء attributes) |
| **Classify** | تطبيق **machine learning models** |
| **Cluster** | **Clustering** (unsupervised learning) |
| **Associate** | إيجاد **association rules** |
| **Select Attributes** | **Feature selection** |
| **Visualize** | رسم توزيع البيانات والعلاقات |

---

## 6. واجهة Power BI

### الأقسام الرئيسية

| # | القسم | الاستخدام |
|---|---|---|
| 1 | **Home Tab** | استيراد البيانات، تحويلها، نشر التقارير |
| 2 | **Data View** | فحص وتعديل الـ datasets |
| 3 | **Report View** | بناء **dashboards و charts** |
| 4 | **Model View** | إدارة **العلاقات بين الجداول** |

### أهم الأدوات

| الأداة | وظيفتها |
|---|---|
| **Get Data** | استيراد من Excel أو CSV أو databases |
| **Transform Data (Power Query)** | **تنظيف وتجهيز** الـ datasets |
| **Visualizations Pane** | Bar chart، Pie chart، Map، **KPI** |
| **Filter Pane** | اختيار columns وتطبيق filters |
| **Publish** | مشاركة التقرير على **Power BI Service** |

---

## ✅ الخلاصة

1. **IS = People + Technology + Processes + Data** · أمثلة: مستشفى، بنك، e-commerce.
2. **Data → Information → Knowledge → Decision** · الفوايد: **Efficiency، Decision support، Communication، Predictive analysis**.
3. **Weka** = تحليل بالـ ML (open-source، GUI، classification/clustering/regression/association) · **Power BI** = BI من Microsoft للـ visualization والتقارير.
4. أجزاء Weka: **Explorer، Experimenter، KnowledgeFlow، Simple CLI** · tabs الـ Explorer: **Preprocess، Classify، Cluster، Associate، Select Attributes، Visualize**.
5. أقسام Power BI: **Home، Data View، Report View، Model View** · أدوات: **Get Data، Power Query، Visualizations، Filter، Publish**.
