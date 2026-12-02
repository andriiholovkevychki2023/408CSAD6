# Використання

## Передумови
- Git, Node.js ≥ 20 (npm входить у комплект)
- VS Code + розширення GitHub Copilot / Copilot Chat (план Copilot Student)

## Запуск агента
```text
Copilot Chat → Agent mode → build-engineer
/init
```
Окремі операції:
```text
/git-init        перевірка репозиторію і .gitignore
/create-project  Hello World (skill project-scaffold)
/create-build    npm scripts + tsc + Vitest + ci.sh/ci.bat (skill build-and-test)
/create-actions  .github/workflows/ci.yml (skill github-actions)
/check           перевірка без змін у проєкті
```

## Локальна перевірка
```bash
# Linux / macOS
./ci.sh
node build/hello.js
npm run check
git ls-files build node_modules   # має бути порожньо
```
```bat
:: Windows
ci.bat
build\hello.cmd
npm run check
```

## Демонстрація реакції на зламану перевірку
```bash
sed -i 's/toBe(5)/toBe(6)/' tests/math.test.ts   # навмисно ламаємо BasicAddition
./ci.sh            # -> FAIL MathTests > BasicAddition, exit code 1, "CI OK" не друкується
git checkout tests/math.test.ts                  # повертаємо
```

## GitHub Actions
Workflow `CI` запускається на `push` / `pull_request` до `develop` та `master`
(а також `push` у `feature/**`). Результати: вкладка **Actions**, артефакти `hello-<os>`.
