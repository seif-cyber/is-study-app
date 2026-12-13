## ⚡ ملخص OR: Lecture 11 — Dynamic Programming

- **DP:** بنكسر القرار المعقد لـ **subproblems مترابطة** ونستخدم قيمها المثلى لبناء **optimal overall policy** · مثال Fibonacci F(n) = F(n−1) + F(n−2).
- **3 خطوات:** Decompose (stages & states) ← Recur (**Bellman recurrence**) ← Reuse (memoization / tabulation).
- **Model vs Computation:** Model = نعرّف المسألة (stages, states, decisions, transitions, objective) · Computation = نحلها (Bellman، backward/forward، tabulation/memoization) · **Model first**.
- **امتى DP؟** sequential stages · well-defined state · **optimal substructure** · **overlapping subproblems**.
- **6 مكونات:** Stage · State · Decision · Transition · Immediate reward/cost · **Boundary condition** (V(final) = 0) · Knapsack: stage = item، state = remaining capacity، decision = take/leave.
- **Modeling choices:** Deterministic/Stochastic · Discrete/Continuous · Finite/Infinite horizon · Single/Multiple resources.
- **Steps:** Divide ← Define state ← List actions ← Build transition ← Write recursion ← Compute + recover.
- **Backward** (End → Start، شائع في finite-horizon) vs **Forward** (Start → End) = **اتجاه** · **Tabulation** (bottom-up، fixed order، fill a table) vs **Memoization** (top-down، on demand، cache) = **تخزين**.
- **Shortest path A→F:** forward G(F) = 9 · backward V(A) = 9 · **A → B → D → F، cost = 9** · stage = layer، state = current node، decision = next node · V(i) = minⱼ {cᵢⱼ + V(j)}.
- **Strengths:** multistage، reuse، uncertainty، policies · **Challenges:** state-space explosion، state design صعب، حسابات/ذاكرة، approximations.
- **LP by DP:** LP = model (what) · DP = method (how) · 10 ساعات بعوائد 5 و 3 ← **x₁ = 10، x₂ = 0، Z = 50** · DP **مش بديل عام** للـ Simplex.
