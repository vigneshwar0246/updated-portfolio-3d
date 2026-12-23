@echo off
setlocal

REM Start the portfolio from this script's folder, regardless of the current directory.
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or is not available on PATH.
    echo Install Node.js from https://nodejs.org/ and run this file again.
    pause
    exit /b 1
)

where npm >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm is not installed or is not available on PATH.
    pause
    exit /b 1
)

if not exist "frontend\package.json" (
    echo [ERROR] Could not find frontend\package.json.
    echo Make sure this file is inside the project root.
    pause
    exit /b 1
)

if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    pushd "frontend"
    call npm install
    if errorlevel 1 (
        popd
        echo [ERROR] Dependency installation failed.
        pause
        exit /b 1
    )
    popd
)

echo Starting the portfolio at http://localhost:3000 ...
start "Portfolio Dev Server" cmd /k "cd /d ""%~dp0frontend"" && npm run dev"

timeout /t 3 /nobreak >nul
start "" "http://localhost:3000"

endlocal
