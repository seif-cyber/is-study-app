# أسايمنت Git 1 بالحل: Pull · Fetch · Pull Request · Restore

> [!NOTE]
> **OS Assignment 1 (Git):** 7 أسئلة على الفرق بين **pull / fetch / pull request** وإزاي **ترجع آخر commit**. كمّل بيه سكشن 5 (Git & GitHub).

---

## 1) `git pull` vs `git fetch`

| | `git fetch` | `git pull` |
|---|---|---|
| بيعمل إيه | بيجيب التغييرات الجديدة من الـ remote **من غير ما يلمس شغلك** | **fetch + merge** (أو rebase) في البرانش الحالي |
| الـ working directory | **ماتتغيّرش** | **بتتغيّر**: الكود الجديد بيدخل على ملفاتك |
| الأمان | آمن 100%، تشوف التغييرات الأول | ممكن يعمل **merge conflicts** |
| إمتى | عايز **تراجع** قبل ما تدمج | عايز **تحدّث** برانشك على طول |

```bash
git fetch origin                 # download only
git log HEAD..origin/main        # see what's new
git diff main origin/main        # compare
git merge origin/main            # merge when ready

git pull origin main             # = fetch + merge in one step
```

> [!TIP]
> **المعادلة:** `git pull = git fetch + git merge`

## 2) `git pull` vs Pull Request (PR)

| | `git pull` | Pull Request |
|---|---|---|
| النوع | **أمر Git** بيتنفّذ على جهازك | **ميزة في GitHub/GitLab** على الويب |
| الاتجاه | بيجيب التغييرات **من الـ remote لعندك** | بيطلب **دمج برانشك في برانش تاني** (زي `main`) |
| المراجعة | مفيش مراجعة | فيه **review + comments + approval + CI checks** |
| مين | أنت لوحدك | الفريق كله |

## 3) إمتى نستخدم كل واحد؟

- **`git pull`:** في بداية الشغل كل يوم، أو قبل ما تعمل push، عشان تجيب آخر شغل زمايلك وتفضل محدّث.
- **Pull Request:** لما تخلّص feature أو bug fix في **برانش منفصل** وعايز تدمجها في `main` **بعد ما الفريق يراجعها**.

## 4) منين بنعمل Pull Request؟

من **موقع GitHub** (أو GitLab/Bitbucket) على صفحة الـ repository:
1. اعمل push لبرانشك: `git push -u origin feature-login`
2. افتح الـ repo على GitHub ← هيظهر زرار **"Compare & pull request"** (أو تبويب **Pull requests ← New pull request**).
3. اختار **base** (مثلًا `main`) و **compare** (برانشك)، واكتب عنوان ووصف، وبعدين **Create pull request**.
4. الفريق يراجع ← **Merge pull request**.

## 5) إمتى نحتاج PR؟

- لما نكون **فريق** وعايزين **code review** قبل الدمج في `main`.
- لما الـ `main` **protected** ومينفعش نعمل push عليه مباشرة.
- لما نساهم في مشروع **open source** مش بتاعنا (fork ← PR).
- عشان تشغّل **CI/tests** أوتوماتيك قبل الدمج، ويبقى فيه **سجل ونقاش** لكل تغيير.

## 6) ينفع نعمل PR من الكوماندز؟

**أيوه**، بـ **GitHub CLI (`gh`)**:

```bash
gh auth login
git push -u origin feature-login
gh pr create --base main --head feature-login \
  --title "Add login page" --body "Implements the login form"
gh pr list            # list PRs
gh pr merge 12        # merge PR number 12
```

> [!NOTE]
> Git نفسه مفيهوش أمر "pull request" بالمعنى ده. الـ PR ميزة في GitHub، والـ `gh` بيكلم الـ API بتاعه. (فيه `git request-pull` قديم بيعمل ملخص نصي يتبعت بالإيميل بس.)

## 7) إزاي نرجّع آخر commit؟

| الموقف | الأمر | اللي بيحصل |
|---|---|---|
| ألغي الـ commit **وأحتفظ بالتغييرات staged** | `git reset --soft HEAD~1` | الـ commit يتشال والملفات تفضل في الـ staging |
| ألغي الـ commit **وأحتفظ بالتغييرات unstaged** | `git reset HEAD~1` (mixed) | التغييرات تفضل في الملفات |
| ألغي الـ commit **وأمسح التغييرات خالص** ⚠️ | `git reset --hard HEAD~1` | يرجع لآخر commit قبله ويمسح الشغل |
| الـ commit **اتعمله push** خلاص | `git revert HEAD` | يعمل **commit جديد عكسه**، آمن للتاريخ المشترك |
| أرجّع **ملف** لحالته في آخر commit | `git restore file.txt` (أو `git checkout -- file.txt`) | يلغي تعديلات الملف اللي لسه ما اتعملهاش commit |
| رجّعت حاجة بالغلط | `git reflog` ثم `git reset --hard <hash>` | ترجع لأي حالة قديمة |

> [!WARNING]
> **ماتستخدمش `reset --hard` على commits اتعملها push** وزمايلك سحبوها. استخدم **`git revert`**.

---

## ✅ الخلاصة

- `fetch` = تنزيل بس · `pull` = fetch + merge.
- `git pull` أمر على جهازك · **Pull Request** طلب دمج + مراجعة على GitHub.
- PR بيتعمل من **GitHub (Compare & pull request)** أو من الكوماند بـ **`gh pr create`**.
- ترجيع آخر commit: `reset --soft/--mixed/--hard HEAD~1` محليًا، و **`git revert HEAD`** لو اتعمله push.
