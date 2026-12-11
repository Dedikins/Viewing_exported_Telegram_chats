@echo off
setlocal
cd /d "%~dp0"

if exist "%ProgramFiles%\nodejs\npm.cmd" set "PATH=%ProgramFiles%\nodejs;%PATH%"
for /d %%D in ("%LOCALAPPDATA%\Programs\nodejs*") do if exist "%%~fD\npm.cmd" set "PATH=%%~fD;%PATH%"

where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js and npm were not found.
  echo Install Node.js 20 or newer and try again.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing dependencies. This is needed only once...
  call npm ci
  if errorlevel 1 (
    pause
    exit /b 1
  )
)

echo Starting development mode with automatic reload...
call npm run dev
if errorlevel 1 pause
