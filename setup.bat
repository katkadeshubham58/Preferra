@echo off
echo ========================================
echo   Preferra E-Commerce Setup
echo ========================================
echo.

echo Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies
    pause
    exit /b 1
)

cd ..

echo.
echo ========================================
echo Setup complete!
echo ========================================
echo.
echo To start the application:
echo.
echo 1. Start Backend (Terminal 1):
echo    cd backend
echo    npm start
echo.
echo 2. Start Frontend (Terminal 2):
echo    cd frontend
echo    python -m http.server 3000
echo.
echo 3. Open http://localhost:3000 in your browser
echo.
pause
