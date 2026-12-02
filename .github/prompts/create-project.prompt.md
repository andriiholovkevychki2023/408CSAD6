---
agent: build-engineer
description: Викликає skill project-scaffold і створює початковий Hello World-проєкт на TypeScript.
---

# /create-project

**Передумови:** виконано `/git-init` (є `.gitignore`).

**Дії:** застосувати skill [project-scaffold](../skills/project-scaffold/SKILL.md)
з параметрами `language=typescript`, `projectName=hello-ts`, `author="Головкевич Андрій, КІ-408"`.
Існуючі файли не перезаписувати без підтвердження.

**Очікувані файли:** `src/main.ts`, `README.md`, `.gitignore`, каталоги `tests/`, `docs/`, `scripts/`.

**Перевірка:** `test -f src/main.ts && grep -q "Hello, World!" src/main.ts`.

**Повідомлення про помилку:** `create-project: FAILED — <файл>: <причина>`.
