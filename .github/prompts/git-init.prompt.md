---
agent: build-engineer
description: Перевіряє Git-репозиторій, створює або оновлює .gitignore, показує стан Git.
---

# /git-init

**Передумови:** встановлено `git`; поточний каталог — корінь робочого репозиторію.

**Дії:**
1. `git rev-parse --is-inside-work-tree`. Якщо не репозиторій — `git init -b master`.
   Якщо репозиторій уже є — нічого не ініціалізувати повторно.
2. Створити `.gitignore`, якщо відсутній; якщо є — дописати лише відсутні рядки:
   `node_modules/`, `build/`, `coverage/`, `*.log`, `.env`, `.env.*`, `*.tgz`.
3. Створити `.gitattributes` (якщо відсутній): `* text=auto`, `*.sh text eol=lf`, `*.bat text eol=crlf`.
4. Показати `git status --short --branch` і `git branch --list`.

**Очікувані файли:** `.gitignore`, `.gitattributes`.

**Перевірка:** `git check-ignore build/x node_modules/x` друкує обидва шляхи.

**Повідомлення про помилку:** `git-init: FAILED — <причина>` (наприклад, «git не встановлено»).
Не виконувати `git reset`, `git clean`, `push --force`.
