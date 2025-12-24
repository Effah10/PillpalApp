@echo off
REM PillPal Development Server Startup Script (Windows Batch)
REM This script helps start the Expo development server with helpful options

echo.
echo 🚀 Starting PillPal Development Server...
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies first...
    call npm install
    echo.
)

echo Choose a startup option:
echo 1) Standard start (recommended)
echo 2) Clear cache and start
echo 3) Tunnel mode (for different networks)
echo 4) Clear cache + Tunnel mode
echo.
set /p option="Enter option (1-4) [default: 1]: "

if "%option%"=="2" (
    echo 🧹 Starting with cleared cache...
    npx expo start --clear
) else if "%option%"=="3" (
    echo 🌐 Starting in tunnel mode...
    npx expo start --tunnel
) else if "%option%"=="4" (
    echo 🧹🌐 Starting with cleared cache in tunnel mode...
    npx expo start --clear --tunnel
) else (
    echo 🚀 Starting development server...
    npx expo start
)


