@echo off
title Preferra Frontend Server
color 0A

echo.
echo ========================================
echo   PREFERRA FRONTEND SERVER
echo ========================================
echo.
echo Starting frontend on http://localhost:3000
echo.

cd /d "%~dp0\frontend"

REM Check if Python is available
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo Starting Python HTTP Server...
    python -m http.server 3000
    exit /b %errorlevel%
)

REM If Python not available, try http-server
echo Python not found. Trying Node.js http-server...
npx http-server . -p 3000

pause
exit /b %errorlevel%
