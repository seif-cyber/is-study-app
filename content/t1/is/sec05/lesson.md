# سكشن 5: مثال عملي على Weka — Breast Cancer Classification

> [!NOTE]
> في السكشن ده بنطبّق **classification** على dataset **breast-cancer.arff**: **الهدف** إننا نتنبأ هل السرطان **هيرجع (recurrence)** ولا **لأ (no-recurrence)**، ونقيّم **classifiers** (J48 و Naive Bayes)، ونعمل **visualization**، ونشوف **شجرة القرار**.

---

## 1. الهدف — Goal

- نتنبأ بحالة سرطان الثدي: **No-Recurrence / Recurrence** من الـ features المتاحة.
- **نقيّم الـ classifiers**، **نعرض النتايج**، و**نصدّر الـ predictions**.

---

## 2. تحميل الـ Dataset

- **Open Weka → Explorer → Preprocess → Open file** ← روح لفولدر التسطيب ← **data/** ← اختار **breast-cancer.arff**.

### Breast Cancer Attributes

- الـ dataset **متنظفة جاهزة (already cleaned)** و**جاهزة للـ classification**.
- الـ features **Nominal** ← **ممتازة لـ Naive Bayes و Decision Trees**.
- الـ class = **recurrence-events / no-recurrence-events**.

---

## 3. استكشاف البيانات — Explore Data

اختار أي attribute وشوف:
- **Unique values** (القيم المختلفة).
- **Frequency** (التكرار).
- **Histograms**.

---

## 4. الـ Preprocessing

| # | الخطوة | إزاي |
|---|---|---|
| 1 | **شيل الـ attributes الـ irrelevant** | لو فيه **ID** ← **Filter → Remove** |
| 2 | **عالج الـ missing values** | **Preprocess → Filters → Unsupervised → Attribute → ReplaceMissingValues** (شوف تأثيرها على الأعمدة اللي فيها **"?"**) |
| 3 | **حوّل Nominal → Numeric** (اختياري) | لو هتستخدم **kNN أو SVM** ← **Filter → NominalToBinary** |

> [!TIP]
> في ملفات الـ **.arff** القيمة الناقصة بتتكتب **"?"**.

---

## 5. بناء الـ Classification Models

هنتنبأ بـ **Class = recurrence أو no-recurrence**.

| الـ Model | المسار في Weka |
|---|---|
| **Model 1 — J48 Decision Tree** | **Classify → Choose → trees → J48** ← **Start** |
| **Model 2 — Naive Bayes** | **Classify → Choose → bayes → NaiveBayes** ← **Start** |

> [!NOTE]
> بعد **Start** هيطلع في الـ **Classifier output**: نسبة **Correctly Classified Instances (accuracy)**، و **Confusion Matrix**، وغيرهم. **قارن** الـ accuracy بين J48 و Naive Bayes عشان تختار الأحسن.

---

## 6. الـ Visualization

- **View class separation:** **Visualize → scatter plot** ← اختار **Tumor-Size vs Node-Caps** ← **Color by Class**.
- **View histograms:** شوف توزيع **age vs recurrence**.
- **Tree visualization:** في الـ Result list، **Right-click** على نتيجة J48 ← **Visualize Tree**.

---

## ✅ الخلاصة

1. الهدف: تنبؤ **Recurrence / No-Recurrence** من **breast-cancer.arff** (من فولدر **data** في تسطيب Weka).
2. الـ features **nominal** ← مناسبة لـ **Naive Bayes و Trees**.
3. Preprocessing: **Remove (ID)** · **ReplaceMissingValues** ("?") · **NominalToBinary** (اختياري لـ kNN/SVM).
4. Models: **J48** (trees) و **NaiveBayes** (bayes) ← **Start** وقارن الـ accuracy.
5. Visualization: scatter **Tumor-Size vs Node-Caps** ملوّن بالـ class · histogram **age vs recurrence** · **Right-click → Visualize Tree**.
