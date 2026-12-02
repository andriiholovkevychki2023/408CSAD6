---
name: build-and-test
description: Налаштовує складання TypeScript через npm scripts і tsc, додає тестову функцію add() та юніт-тест BasicAddition на Vitest, створює кросплатформні скрипти ci.sh і ci.bat. Використовувати на етапі create-build.
---

# Skill: build-and-test

## Коли застосовувати
Після `project-scaffold`, коли є `src/main.ts`, але немає системи складання або тестів.
Викликається командою `/create-build`. Підкоманди: **build-config**, **test-code**, **ci-scripts**.

## Вхід
| Параметр | За замовчуванням |
|---|---|
| `projectName` | `hello-ts` |
| `nodeVersion` | `>=20` |
| `testFramework` | `vitest` |
| `outDir` | `build` |

## Дії
### build-config
1. `package.json`: `"type": "module"`, `engines.node >=20`, scripts:
   - `build` → `tsc -p tsconfig.json`
   - `test` → `vitest run`
   - `start` → `node build/hello.js`
   - `check` → `node scripts/check.mjs`
   devDependencies: `typescript`, `vitest`, `@types/node`.
2. `tsconfig.json`: `target ES2022`, `module/moduleResolution NodeNext`, `rootDir src`,
   `outDir build`, `strict: true`, `include: ["src"]` (тести не компілюються в build).
3. `vitest.config.ts`: `include: ["tests/**/*.test.ts"]`, `environment: "node"`.

### test-code
4. `src/math.ts`: `export function add(a: number, b: number): number { return a + b; }`
5. `tests/math.test.ts`: `describe("MathTests")` → `it("BasicAddition")`: `add(2, 3) === 5`
   плюс від'ємні числа та нуль.

### ci-scripts
6. `ci.sh` (Linux/macOS) і `ci.bat` (Windows) виконують однакові кроки:
   1) перевірка `node`/`npm`; 2) встановлення залежностей (`npm ci`, якщо є lock-файл,
   інакше `npm install`); 3) `npm run build`; 4) копіювання `build/main.js` → `build/hello.js`
   і створення лаунчерів `build/hello` + `build/hello.cmd`; 5) `npm test`;
   6) smoke-тест: вивід `node build/hello.js` містить `Hello, World!`.
   Будь-яка помилка → вихід з ненульовим кодом.

## Вихід
`package.json`, `tsconfig.json`, `vitest.config.ts`, `src/math.ts`, `tests/math.test.ts`, `ci.sh`, `ci.bat`.

## Перевірки
- `./ci.sh` (або `ci.bat`) → код 0;
- у виводі Vitest є `✓ ... BasicAddition` і `Tests  N passed`;
- існує `build/hello.js`, `node build/hello.js` друкує `Hello, World!`.

## Приклад
Вхід: `projectName=hello-ts`. Результат: `./ci.sh` → `CI OK`, `build/hello.js`, тести зелені.

## Типовий сценарій помилки
`tsc` повідомляє `TS2835: Relative import paths need explicit file extensions` — в імпорті
`./math` бракує `.js` при `moduleResolution: NodeNext`. Виправлення: `import { add } from "./math.js"`.
Інший випадок: `vitest: not found` — не встановлено залежності; запустити `npm install`.
