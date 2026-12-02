# Архітектура AI-агента build-engineer

## Яку проблему вирішує агент
Ручне створення навіть мінімального проєкту з тестами і CI для трьох ОС — це десятки
повторюваних дій (структура, конфіги, скрипти, YAML), у яких легко помилитися.
Агент формалізує ці дії у skills, дає користувачу короткі commands і оркестратор `/init`,
який виконує все в правильному порядку та **не оголошує успіх без перевірки** (`/check`).

## Платформа і відповідність файлів
Використано GitHub Copilot у VS Code (custom agents, prompt files, agent skills).

| Роль (за методичкою) | Файл у репозиторії |
|---|---|
| Agent manifest | `.github/agents/build-engineer.agent.md` |
| Skill: створення проєкту | `.github/skills/project-scaffold/SKILL.md` |
| Skill: складання і тестування | `.github/skills/build-and-test/SKILL.md` |
| Skill: GitHub Actions | `.github/skills/github-actions/SKILL.md` |
| Commands | `.github/prompts/{git-init,create-project,create-build,create-actions,check}.prompt.md` |
| Orchestrator | `.github/prompts/init.prompt.md` |
| Система складання (замість `CMakeLists.txt`) | `package.json` + `tsconfig.json` + `vitest.config.ts` |
| Скрипти збірки для CI | `ci.sh`, `ci.bat` |
| Статична перевірка | `scripts/check.mjs` |
| CI workflow | `.github/workflows/ci.yml` |

## Взаємодія компонентів
```
                 ┌──────────────────────────────┐
                 │ build-engineer.agent.md      │  роль, правила, заборони,
                 │ (manifest)                   │  критерії завершення
                 └──────────────┬───────────────┘
                                │
                         /init (orchestrator)
   ┌───────────┬────────────────┼────────────────┬──────────────┐
   ▼           ▼                ▼                ▼              ▼
/git-init  /create-project  /create-build   /create-actions   /check
   │           │                │                │              │
   │     skill project-   skill build-and-  skill github-   scripts/check.mjs
   │       scaffold            test           actions        + ci.sh / ci.bat
   ▼           ▼                ▼                ▼              ▼
.gitignore  src/main.ts     package.json     ci.yml        CHECK PASSED /
.gitattr.   README.md       tsconfig, tests  (3 ОС)        CHECK FAILED
                            ci.sh, ci.bat
```

## Дані між етапами
| Етап | Вхід | Вихід → наступному етапу |
|---|---|---|
| git-init | корінь репозиторію | ініціалізований Git, `.gitignore` |
| create-project | мова, назва проєкту | `src/main.ts`, README |
| create-build | `src/main.ts` | `package.json`, `src/math.ts`, тест, `ci.sh/ci.bat`, `build/hello.js` |
| create-actions | робочі `ci.sh/ci.bat` | `.github/workflows/ci.yml` |
| check | усі файли | звіт PASS/FAIL, код виходу |

## Обробка помилок оркестратором
- Перед стартом перевіряються `git`, `node ≥ 20`, `npm`.
- Кожна command повертає OK / FAILED; при FAILED `/init` зупиняється
  (`init: STOPPED at step N`) і не запускає наступні кроки.
- Успіх фіксується тільки після `CHECK PASSED`.
- Повторний запуск ідемпотентний: наявні правильні файли не перезаписуються, рядки
  `.gitignore` і кроки workflow не дублюються.
