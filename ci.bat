@echo off
REM Build + test script for Windows. Used locally and by GitHub Actions.
setlocal
cd /d "%~dp0"

echo ==^> Environment
where node >nul 2>nul || (echo ERROR: node not found & exit /b 1)
where npm  >nul 2>nul || (echo ERROR: npm not found & exit /b 1)
node --version

echo ==^> Install dependencies
if exist package-lock.json (call npm ci --no-audit --no-fund) else (call npm install --no-audit --no-fund)
if errorlevel 1 exit /b 1

echo ==^> Build (tsc)
if exist build rmdir /s /q build
call npm run build
if errorlevel 1 exit /b 1

echo ==^> Create executables
copy /y build\main.js build\hello.js >nul
if errorlevel 1 exit /b 1
> build\hello.cmd echo @echo off
>> build\hello.cmd echo node "%%~dp0hello.js" %%*

echo ==^> Unit tests (vitest)
call npm test
if errorlevel 1 exit /b 1

echo ==^> Smoke test
node build\hello.js | findstr /c:"Hello, World!" >nul
if errorlevel 1 (echo ERROR: unexpected output & exit /b 1)
node build\hello.js

echo.
echo CI OK
endlocal
