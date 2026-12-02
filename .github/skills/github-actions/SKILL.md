---
name: github-actions
description: Створює .github/workflows/ci.yml з однією job і matrix для ubuntu-latest, windows-latest, macos-latest, яка запускає лише ci.sh або ci.bat і зберігає зібрані файли як artifact. Використовувати на етапі create-actions.
---

# Skill: github-actions

## Коли застосовувати
Коли є робочі `ci.sh`/`ci.bat`, але немає CI. Викликається командою `/create-actions`.

## Вхід
| Параметр | За замовчуванням |
|---|---|
| `branches` | `develop`, `master`, `main` |
| `os` | `ubuntu-latest`, `windows-latest`, `macos-latest` |
| `nodeVersion` | `20` |

## Дії
Створити `.github/workflows/ci.yml`:
- тригери: `push` і `pull_request` до `develop`/`master`/`main` (+ `push` у `feature/**`, `workflow_dispatch`);
- `permissions: contents: read` (мінімальні права, без секретів);
- одна job `build-and-test`, `strategy.matrix.os` з трьома ОС, `fail-fast: false`;
- кроки: `actions/checkout@v4` → `actions/setup-node@v4` (оточення) →
  `bash ./ci.sh` (non-Windows) **або** `ci.bat` (Windows) → `actions/upload-artifact@v4`
  з `build/` під іменем `hello-<os>`;
- **жодних** `npm run`/`tsc`/`vitest` безпосередньо у YAML — тільки виклик скриптів.

## Вихід
`.github/workflows/ci.yml`.

## Перевірки
- YAML парситься без помилок (`node scripts/check.mjs` або `python -c "import yaml..."`);
- у файлі є всі три ОС і виклики `ci.sh` та `ci.bat`;
- відсутні `secrets.`; після push у GitHub → вкладка Actions: 3 зелені job.

## Приклад
Вхід: стандартні параметри. Результат: workflow «CI», job `build-and-test (ubuntu-latest)`,
`(windows-latest)`, `(macos-latest)`, кожна з artifact `hello-<os>`.

## Типовий сценарій помилки
На ubuntu/macOS: `./ci.sh: Permission denied` — файл без біта виконання.
Виправлення: викликати як `bash ./ci.sh` у workflow і/або `git update-index --chmod=+x ci.sh`.
На Windows: `ci.bat` з LF-закінченнями рядків — додати `.gitattributes` з `*.bat text eol=crlf`.
