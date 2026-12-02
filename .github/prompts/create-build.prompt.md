---
agent: build-engineer
description: Викликає skill build-and-test — створює конфігурацію складання (npm scripts + tsc), функцію add(), тест BasicAddition (Vitest) та скрипти ci.sh / ci.bat.
---

# /create-build

**Передумови:** існує `src/main.ts` (виконано `/create-project`); встановлено Node.js ≥ 20 і npm.

**Дії:** застосувати skill [build-and-test](../skills/build-and-test/SKILL.md) — підкоманди
`build-config`, `test-code`, `ci-scripts`. Потім виконати `./ci.sh` (Linux/macOS)
або `ci.bat` (Windows) один раз для перевірки. Якщо після `npm install` з'явився
`package-lock.json` — залишити його для коміту.

**Очікувані файли:** `package.json`, `tsconfig.json`, `vitest.config.ts`, `src/math.ts`,
`tests/math.test.ts`, `ci.sh`, `ci.bat`; після запуску — `build/hello.js`.

**Перевірка:** код виходу `ci.sh` = 0; у виводі `BasicAddition` і `CI OK`.

**Повідомлення про помилку:** `create-build: FAILED at <крок> (exit <код>)` + останні 20 рядків виводу.
