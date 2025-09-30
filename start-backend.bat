@echo off
echo 🚀 Starting Speech-to-Text Backend...
echo.

cd backend

echo 📦 Building with Maven...
call mvn clean package -DskipTests

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Build failed! Make sure Maven is installed.
    pause
    exit /b 1
)

echo.
echo 🎯 Starting Spring Boot application...
java -jar target\speech-to-text-backend-1.0.0.jar

pause



