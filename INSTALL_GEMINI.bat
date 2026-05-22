@echo off
REM Installation script for Gemini AI integration in Preferra E-Commerce

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║   PREFERRA - Gemini AI Integration Setup                   ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

echo [1/3] Installing Gemini API dependencies...
echo.
cd backend
call npm install @google/generative-ai
echo ✓ Gemini SDK installed successfully!
echo.

echo [2/3] Checking existing dependencies...
call npm list express cors body-parser
echo.

echo [3/3] Setup complete!
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║   Ready to use Gemini AI features!                         ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo Next steps:
echo - Start backend: npm start
echo - Open frontend: http://localhost:5173 or open index.html
echo.
echo Available Gemini Features:
echo   1. Generate Product Descriptions
echo   2. Create Product Reviews
echo   3. Generate Image Prompts
echo   4. Get AI Recommendations
echo   5. Product Assistant Chat
echo   6. Analyze Product Quality
echo.
echo API Key: AIzaSyBBb_1idy264rIWN9tUkqBUHUvpZg-3ZIQ
echo.
pause
