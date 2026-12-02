---
agent: build-engineer
description: Оркестратор — послідовно запускає git-init, create-project, create-build, create-actions і check та зупиняється на першій помилці.
---

# /init (orchestrator)

**Передумови (перевірити до старту):** `git --version`, `node --version` (≥ 20), `npm --version`.
Якщо щось відсутнє — зупинитись з `init: FAILED — missing <tool>`.

**Порядок виконання (суворо послідовно):**

| # | Command | Передає далі |
|---|---|---|
| 1 | [/git-init](git-init.prompt.md) | стан репозиторію, `.gitignore` |
| 2 | [/create-project](create-project.prompt.md) | шлях `src/main.ts`, назва проєкту |
| 3 | [/create-build](create-build.prompt.md) | `ci.sh`/`ci.bat`, `build/hello.js`, результат тестів |
| 4 | [/create-actions](create-actions.prompt.md) | `.github/workflows/ci.yml` |
| 5 | [/check](check.prompt.md) | `CHECK PASSED` / `CHECK FAILED` |

**Правила:**
- Кожен крок виконується лише якщо попередній завершився успішно.
- При помилці: зупинитись, вивести `init: STOPPED at step <N> (<command>)`, причину і пропозицію.
- Повторний запуск `/init` ідемпотентний: існуючі коректні файли позначаються «без змін».
- Успіх оголошується **тільки** після `CHECK PASSED`.

**Фінальний звіт:** таблиця кроків (OK/SKIPPED/FAILED), список створених/змінених файлів,
команди для запуску: `./ci.sh` або `ci.bat`, `node build/hello.js`.
