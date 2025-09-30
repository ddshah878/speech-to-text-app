@echo off
echo 🎨 Starting Speech-to-Text Frontend...
echo.

cd frontend

echo 📦 Installing dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm install failed!
    pause
    exit /b 1
)

echo.
echo 🚀 Starting React development server...
call npm start

pause



