#!/usr/bin/env node
// Read-only static checks used by the /check command. Never modifies files.
import { existsSync, readFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const has = (p) => existsSync(join(root, p));
const results = [];
const check = (name, fn) => {
  let ok = false, note = "";
  try { const r = fn(); ok = r === true || (Array.isArray(r) && r[0]); note = Array.isArray(r) ? r[1] ?? "" : ""; }
  catch (e) { note = e.message; }
  results.push({ name, ok, note });
};
const containsAll = (text, words) => {
  const missing = words.filter((w) => !text.includes(w));
  return [missing.length === 0, missing.length ? "missing: " + missing.join(", ") : ""];
};

// --- agent ---
const agent = ".github/agents/build-engineer.agent.md";
check("agent manifest exists", () => has(agent));
check("manifest: role / forbidden / done criteria", () =>
  containsAll(read(agent), ["## Роль", "## Заборонені дії", "## Критерії успішного завершення"]));

for (const s of ["project-scaffold", "build-and-test", "github-actions"]) {
  const p = `.github/skills/${s}/SKILL.md`;
  check(`skill ${s}: purpose/input/output/checks/error`, () =>
    has(p) ? containsAll(read(p), [`name: ${s}`, "## Коли застосовувати", "## Вхід", "## Вихід", "## Перевірки", "## Типовий сценарій помилки"]) : [false, "no file"]);
}

const commands = ["git-init", "create-project", "create-build", "create-actions", "check", "init"];
for (const c of commands) {
  check(`command ${c}`, () => has(`.github/prompts/${c}.prompt.md`));
}
check("init calls commands in correct order", () => {
  const t = read(".github/prompts/init.prompt.md");
  const idx = ["/git-init", "/create-project", "/create-build", "/create-actions", "/check"].map((c) => t.indexOf(c));
  return [idx.every((v, i) => v >= 0 && (i === 0 || v > idx[i - 1])), idx.join(",")];
});

// --- project ---
for (const f of ["src/main.ts", "src/math.ts", "tests/math.test.ts", "package.json", "tsconfig.json", "ci.sh", "ci.bat", "README.md", "docs/architecture.md", "docs/usage.md"]) {
  check(`file ${f}`, () => has(f));
}
check("test BasicAddition present", () => read("tests/math.test.ts").includes('"BasicAddition"'));
check("package.json scripts build/test", () => {
  const s = JSON.parse(read("package.json")).scripts ?? {};
  return [s.build?.includes("tsc") && s.test?.includes("vitest"), JSON.stringify(s)];
});

// --- workflow ---
const wf = ".github/workflows/ci.yml";
check("workflow exists", () => has(wf));
check("workflow: 3 OS + ci scripts", () =>
  containsAll(read(wf), ["ubuntu-latest", "windows-latest", "macos-latest", "ci.sh", "ci.bat", "actions/checkout", "push:", "pull_request:"]));
check("workflow: YAML basic syntax (no tabs, keys)", () => {
  const t = read(wf);
  return [!t.includes("\t") && /^on:/m.test(t) && /^jobs:/m.test(t), "tabs or missing top-level keys"];
});
check("workflow: no secrets", () => !read(wf).includes("secrets."));
check("workflow: no direct npm/tsc/vitest calls", () => !/run:\s*(npm|npx|tsc|vitest)/.test(read(wf)));

// --- git hygiene ---
check(".gitignore has build/ and node_modules/", () => containsAll(read(".gitignore"), ["build/", "node_modules/", ".env"]));
check("no build/ or node_modules/ tracked by git", () => {
  try {
    const out = execSync("git ls-files build node_modules", { cwd: root, encoding: "utf8" }).trim();
    return [out === "", out];
  } catch { return [true, "not a git repo (skipped)"]; }
});

// --- report ---
let failed = 0;
for (const r of results) {
  if (!r.ok) failed++;
  console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.ok || !r.note ? "" : "  -> " + r.note}`);
}
console.log(`\n${results.length - failed}/${results.length} checks passed`);
console.log(failed ? "CHECK FAILED" : "CHECK PASSED");
process.exit(failed ? 1 : 0);
