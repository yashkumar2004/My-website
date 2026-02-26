@echo off
REM Rakesh Petha House - Windows Startup Script

echo.
echo ================================================
echo    🍬 Rakesh Petha House - Full Stack Website
echo ================================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed!
    echo Please download and install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js found: 
node --version

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is not installed!
    pause
    exit /b 1
)

echo ✅ npm found: 
npm --version

REM Check if node_modules exists
if not exist "node_modules" (
    echo.
    echo 📦 Installing dependencies (first time only)...
    call npm install
    if errorlevel 1 (
        echo ❌ Failed to install dependencies!
        pause
        exit /b 1
    )
)

echo.
echo ================================================
echo    🚀 Starting Server...
echo ================================================
echo.
echo 📍 Website: http://localhost:5000/
echo 📊 Admin Dashboard: http://localhost:5000/admin.html
echo.
echo Press Ctrl+C to stop the server
echo.

call npm start
pause
