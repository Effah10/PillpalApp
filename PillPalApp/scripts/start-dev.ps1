# PillPal Development Server Startup Script (PowerShell)
# This script helps start the Expo development server with helpful options

Write-Host "🚀 Starting PillPal Development Server..." -ForegroundColor Green
Write-Host ""

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installing dependencies first..." -ForegroundColor Yellow
    npm install
    Write-Host ""
}

# Check if Expo CLI is installed
$expoCmd = "npx expo"
if (Get-Command expo -ErrorAction SilentlyContinue) {
    $expoCmd = "expo"
}

Write-Host "Choose a startup option:"
Write-Host "1) Standard start (recommended)"
Write-Host "2) Clear cache and start"
Write-Host "3) Tunnel mode (for different networks)"
Write-Host "4) Clear cache + Tunnel mode"
Write-Host ""
$option = Read-Host "Enter option (1-4) [default: 1]"

switch ($option) {
    "2" {
        Write-Host "🧹 Starting with cleared cache..." -ForegroundColor Yellow
        Invoke-Expression "$expoCmd start --clear"
    }
    "3" {
        Write-Host "🌐 Starting in tunnel mode..." -ForegroundColor Cyan
        Invoke-Expression "$expoCmd start --tunnel"
    }
    "4" {
        Write-Host "🧹🌐 Starting with cleared cache in tunnel mode..." -ForegroundColor Yellow
        Invoke-Expression "$expoCmd start --clear --tunnel"
    }
    default {
        Write-Host "🚀 Starting development server..." -ForegroundColor Green
        Invoke-Expression "$expoCmd start"
    }
}



