# سكشن 4: مثال عملي على Power BI — Financial Dashboard

> [!NOTE]
> في السكشن ده بنعمل **dashboard كامل في Power BI** على ملف **Financial Sample.xlsx**: نستورد البيانات، ننظفها في **Power Query**، نعمل **calculated columns بالـ DAX**، وبعدين نرسم **KPI cards، Bar chart، Donut chart، Line chart، Slicers**، وفي الآخر **Publish أو Export**.

---

## 1. استيراد البيانات — Import the Dataset

1. افتح **Power BI Desktop**.
2. **Home → Get Data → Excel**.
3. اختار الملف: **Financial Sample.xlsx**.
4. اختار الـ worksheet: **Financials**.
5. اضغط **Load**.

> [!NOTE]
> هتلاقي كل الأعمدة ظهرت في الـ **Fields pane** على اليمين.

---

## 2. تنظيف البيانات في Power Query

**Home → Transform Data** (بيفتح الـ **Power Query Editor**):

| الخطوة | إزاي |
|---|---|
| **شيل الأعمدة اللي مش محتاجها** | Right-click على العمود ← **Remove** |
| **صلّح أنواع البيانات (data types)** | اضغط الأيكون الصغير جنب اسم العمود واختار النوع |
| **غيّر أسماء الأعمدة** (اختياري) | Double-click: "Gross Sales" ← **"Gross_Sales"**، "Units Sold" ← **"Units_Sold"** |

**الأنواع الصح:**

| العمود | النوع |
|---|---|
| Date | **Date** |
| Country / Product | **Text** |
| Sales / Profit | **Decimal** |
| Units Sold | **Whole Number** |

---

## 3. أعمدة محسوبة بالـ DAX — Calculated Columns

اقفل الـ Power Query وارجع للـ **Report View**، وبعدين **Modeling → New Column**:

**Profit Margin:**

```
ProfitMargin = DIVIDE([Profit], [Sales], 0)
```

> [!TIP]
> الـ **`DIVIDE`** أحسن من القسمة العادية `/` لأنها بترجّع القيمة التالتة (**0**) لو المقام **صفر** بدل ما تطلع error.

**Performance Category:**

```
Performance =
IF([Profit] > 100000, "High",
   IF([Profit] > 50000, "Medium", "Low"))
```

| الربح | الـ Performance |
|---|---|
| أكبر من 100,000 | **High** |
| أكبر من 50,000 (لحد 100,000) | **Medium** |
| غير كده | **Low** |

---

## 4. الرسومات — Create Visuals

| الـ Visual | الإعداد | بيوضّح إيه |
|---|---|---|
| **KPI Card – Total Sales** | Visualizations ← **Card** ← اسحب **Sales** لـ Fields | **إجمالي المبيعات** كرقم كبير |
| **KPI Card – Total Profit** | Card جديدة ← اسحب **Profit** | **إجمالي الربح** (ممكن تغيّر اللون من الـ Format pane) |
| **Bar Chart – Sales by Country** | **Clustered Column Chart** ← **Country → Axis** · **Sales → Values** | المبيعات لكل دولة |
| **Donut Chart – Profit by Segment** | **Donut Chart** ← **Segment → Legend** · **Profit → Values** | توزيع الربح على الـ segments |
| **Line Chart – Monthly Sales Trend** | **Line Chart** ← **Month → Axis** · **Sales → Values** | اتجاه المبيعات شهريًا |

### Slicers (Filters)

- **Segment Filter:** اختار **Slicer** visual ← اسحب **Segment** لـ Field ← المستخدم يقدر يفلتر الـ dashboard بالـ segment.
- **Country Filter:** Slicer تاني ← اسحب **Country**.

> [!NOTE]
> الـ **Slicer** بيخلي الـ dashboard **تفاعلي**: لما تختار segment أو دولة، **كل الرسومات بتتحدث**.

---

## 5. النشر أو التصدير — Publish or Export

- **Publish** ← اختار **Workspace** (على Power BI Service).
- أو **Export as PDF** (مثلًا عشان تسلّمه في السكشن).

---

## ✅ الخلاصة

1. **Get Data → Excel → Financial Sample.xlsx → Financials → Load**.
2. **Transform Data (Power Query)**: remove columns · fix types (Date، Text، Decimal، Whole Number) · rename.
3. **Modeling → New Column**: `ProfitMargin = DIVIDE([Profit], [Sales], 0)` و `Performance` بـ **IF متداخلة** (High > 100K، Medium > 50K، Low).
4. Visuals: **Card** (Sales، Profit) · **Clustered Column** (Country/Sales) · **Donut** (Segment/Profit) · **Line** (Month/Sales) · **Slicers** (Segment، Country).
5. **Publish** لـ workspace أو **Export as PDF**.
