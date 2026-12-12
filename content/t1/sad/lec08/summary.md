## ⚡ ملخص SAD Lec 8: Data Flow Diagram (DFD)

- **Process modeling:** تمثيل رسومي للـ processes اللي بتجمع وتعالج وتخزن وتوزع البيانات (بين النظام وبيئته وبين مكوناته) · DFD = تقنية الـ **traditional approach**.
- **الـ DFD:** تمثيل **شبكي** (nodes + directed links) · بيوضح العلاقات والـ inputs/outputs ويقسّم النظام ويـ validate الفهم · **what مش how**.
- **الأنواع:** current physical · current logical · new logical · new physical.
- **Process:** بتحوّل inputs لـ outputs · اسمها **verb** · ليها **رقم** · (A Add · B Browse · C Change · D Delete) · Gane-Sarson = مستطيل مدوّر · DeMarco-Yourdon = **دايرة**.
- **External entity (source/sink):** برا حدود النظام · **noun** · مربع.
- **Data flow:** data **in motion** · سهم · **noun phrase**.
- **Data store:** data **at rest** · **noun** · (disk، tape، DB، filing cabinet).
- **Miracle** = outputs بس · **Black hole** = inputs بس.
- **ممنوع مباشرةً:** entity↔entity · source↔sink · store↔store · outside source→store · store→sink ← لازم process في النص.
- **للـ store = update · من الـ store = retrieve/use** · flow اتجاه واحد · **fork/join** = نفس البيانات بالظبط · مايرجعش لنفس الـ process.
- **Leveling:** نقسّم لحد ما كل process = قرار/عملية واحدة · **7 ± 2 (Miller)** = 5 لـ 9.
- **Structure:** Context → Level 0 → Level n → Primitive → structured chart / pseudo code.
- **Context diagram:** process واحدة (0) + entities + flows · **مفيش data stores** · بيوضح الـ boundary.
- **Balancing:** inputs/outputs الـ parent = الـ child · **مفيش flows جديدة**.
- **Resolved flow:** متعرّف في الـ child (solid) ويظهر جوه الـ parent **منقّط** · "…" = كذا flow.
- **استخراج العناصر:** جهات = EE · أفعال = P · حركة بيانات = DF · تسجيل = DS.
- **أمثلة:** Student Enrollment (1.0 Check · 2.0 Enrol · 3.0 Confirm · Courses/Students) · Online Registration (1 Maintain offerings · 2 Maintain enrollments · 3 Reports · D1 Fees · D2 Offerings · D3 Enrollments).
