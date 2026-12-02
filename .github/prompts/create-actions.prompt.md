---
agent: build-engineer
description: Викликає skill github-actions і створює CI workflow для Windows, Linux і macOS.
---

# /create-actions

**Передумови:** існують робочі `ci.sh` і `ci.bat` (виконано `/create-build`).

**Дії:** застосувати skill [github-actions](../skills/github-actions/SKILL.md).
Якщо `.github/workflows/ci.yml` вже існує — порівняти з вимогами skill і змінити лише відмінності,
не створювати другий workflow.

**Очікувані файли:** `.github/workflows/ci.yml`.

**Перевірка:** YAML валідний; містить `ubuntu-latest`, `windows-latest`, `macos-latest`,
`ci.sh`, `ci.bat`; не містить `secrets.`.

**Повідомлення про помилку:** `create-actions: FAILED — <причина>`.
