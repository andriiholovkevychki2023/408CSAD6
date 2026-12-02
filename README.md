# Lab 1 — AI-агент для автоматизації розробки та CI/CD

| | |
|---|---|
| Студент | **Головкевич Андрій** |
| Група | **КІ-408** |
| Варіант | **6** — TypeScript, npm scripts, Vitest |

## Опис
Репозиторій містить AI-агента **build-engineer** (формат GitHub Copilot для VS Code) зі
skills, commands та оркестратором `/init`, який генерує, складає, тестує й перевіряє
кросплатформний проєкт **Hello World на TypeScript** і налаштовує GitHub Actions для
Windows, Linux та macOS.

## Запуск агента
1. Відкрити репозиторій у VS Code з активним GitHub Copilot (Student).
2. Copilot Chat → режим **Agent** → вибрати агента `build-engineer`.
3. Ввести `/init` (або окремі команди `/git-init`, `/create-project`, `/create-build`, `/create-actions`, `/check`).

## Запуск зібраного проєкту
```bash
./ci.sh                 # Linux / macOS: встановлення залежностей, складання, тести
node build/hello.js     # або ./build/hello
```
```bat
ci.bat                  :: Windows
build\hello.cmd
```
Очікуваний вивід:
```
Hello, World!
2 + 3 = 5
```

## Перевірка
```bash
npm run check           # статичні перевірки агента, проєкту, workflow
```

Детальніше: [docs/usage.md](docs/usage.md), [docs/architecture.md](docs/architecture.md), [docs/ai-log.md](docs/ai-log.md).
