# Журнал взаємодії з AI

Формат: запит → важлива відповідь / дія AI → результат / рішення студента.

| # | Запит до AI | Відповідь / дія AI | Рішення |
|---|---|---|---|
| 1 | Спроєктувати агента build-engineer для варіанту 6 (TypeScript, npm scripts, Vitest) за методичкою ЛР1 | Створено manifest з роллю, правилами, забороненими діями, критеріями завершення | Прийнято після перегляду; додано заборону `npm i -g` і `sudo` |
| 2 | Створити 3 skills: project-scaffold, build-and-test, github-actions | Skills з розділами «Коли застосовувати / Вхід / Дії / Вихід / Перевірки / Приклад / Типова помилка» | Прийнято |
| 3 | Створити commands git-init, create-project, create-build, create-actions, check та оркестратор init | 6 prompt-файлів; init зупиняється на першій помилці, успіх лише після `CHECK PASSED` | Прийнято |
| 4 | Згенерувати проєкт (`/create-project`, `/create-build`) | `src/main.ts` з `import { add } from "./math"` | **Помилка** — див. нижче |
| 5 | Виправити помилку складання | Виправлено імпорт на `./math.js`, у skill build-and-test додано опис цієї помилки | Прийнято, складання проходить |
| 6 | Створити CI (`/create-actions`) | `ci.yml`: matrix 3 ОС, запускає лише `ci.sh` / `ci.bat`, artifact `hello-<os>` | Прийнято; перевірено, що немає `secrets.` |
| 7 | `/check` | `scripts/check.mjs` → `CHECK PASSED` | Прийнято |

## Помилка та її виправлення
**Симптом** (`npm run build`):
```
src/main.ts(1,21): error TS2835: Relative import paths need explicit file extensions in
ECMAScript imports when '--moduleResolution' is 'node16' or 'nodenext'. Did you mean './math.js'?
```
**Причина:** AI згенерував імпорт без розширення, але `tsconfig.json` використовує
`moduleResolution: NodeNext` і `package.json` має `"type": "module"` — у ESM Node.js
відносні імпорти мусять містити розширення `.js`.

**Виправлення:** `import { add } from "./math.js";`. Щоб помилка не повторювалась при
повторному запуску агента, приклад коду і «типовий сценарій помилки» в skill
`build-and-test` / `project-scaffold` оновлено.

## Навмисно зламана перевірка
Заміна `toBe(5)` → `toBe(6)` у `BasicAddition` дає `✗ MathTests > BasicAddition — expected 5 to be 6`,
`ci.sh` завершується з кодом 1, рядок `CI OK` не друкується, у GitHub Actions job стає червоною.
