@echo off
title Preferra Backend Server
color 0A

echo.
echo ========================================
echo   PREFERRA BACKEND SERVER
echo ========================================
echo.
echo Starting backend on http://localhost:5000
echo.

cd /d "%~dp0\backend"

if not exist "node_modules" (
    echo Installing dependencies first...
    call npm install
    if %errorlevel% neq 0 (
        echo.
        echo ERROR: Failed to install dependencies
        pause
        exit /b 1
    )
)

echo.
echo Backend starting... Please wait
echo.

npm start

pause
exit /b %errorlevel%
