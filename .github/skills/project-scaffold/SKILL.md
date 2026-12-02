---
name: project-scaffold
description: Створює мінімальний Hello World-проєкт на TypeScript: структуру каталогів, src/main.ts, README.md і початковий .gitignore. Використовувати на етапі create-project.
---

# Skill: project-scaffold

## Коли застосовувати
Коли в репозиторії ще немає вихідного коду застосунку або бракує базової структури.
Викликається командою `/create-project`.

## Вхід
| Параметр | За замовчуванням | Опис |
|---|---|---|
| `language` | `typescript` | мова проєкту (варіант 6) |
| `projectName` | `hello-ts` | назва пакета |
| `author` | `Головкевич Андрій, КІ-408` | автор для README |

## Дії
1. Створити каталоги `src/`, `tests/`, `docs/`, `scripts/` (якщо відсутні).
2. Створити `src/main.ts`:
   ```ts
   import { add } from "./math.js";

   export function greeting(): string {
     return "Hello, World!";
   }

   console.log(greeting());
   console.log(`2 + 3 = ${add(2, 3)}`);
   ```
   (`src/math.ts` створює skill build-and-test; до того часу main.ts не складається — це очікувано.)
3. Створити/доповнити `.gitignore` рядками (без дублювання):
   `node_modules/`, `build/`, `coverage/`, `*.log`, `.env`, `.env.*`, `*.tgz`, `.vscode/*`, `!.vscode/extensions.json`.
4. Створити `README.md`: ПІП, група, варіант, опис, як запустити агента (`/init`) і проєкт.

## Вихід
`src/main.ts`, `.gitignore`, `README.md`, порожні каталоги `tests/`, `docs/`, `scripts/`.

## Перевірки
- `src/main.ts` існує і містить `Hello, World!`;
- у README є команда запуску: `./ci.sh` / `ci.bat` і `node build/hello.js`;
- `grep -c "^build/$" .gitignore` = 1 (немає дублікатів).

## Приклад
Вхід: `language=typescript, projectName=hello-ts`.
Очікуваний результат: файли вище; повторний запуск — «без змін».

## Типовий сценарій помилки
`src/main.ts` уже існує з іншим вмістом (наприклад, студент змінив привітання).
Дія: **не перезаписувати**; показати різницю та попросити підтвердження.
