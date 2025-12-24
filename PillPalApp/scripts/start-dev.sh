#!/bin/bash

# PillPal Development Server Startup Script
# This script helps start the Expo development server with helpful options

echo "🚀 Starting PillPal Development Server..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies first..."
    npm install
    echo ""
fi

# Check if Expo CLI is installed
if ! command -v expo &> /dev/null; then
    echo "⚠️  Expo CLI not found globally. Using npx..."
    EXPO_CMD="npx expo"
else
    EXPO_CMD="expo"
fi

echo "Choose a startup option:"
echo "1) Standard start (recommended)"
echo "2) Clear cache and start"
echo "3) Tunnel mode (for different networks)"
echo "4) Clear cache + Tunnel mode"
echo ""
read -p "Enter option (1-4) [default: 1]: " option

case $option in
    2)
        echo "🧹 Starting with cleared cache..."
        $EXPO_CMD start --clear
        ;;
    3)
        echo "🌐 Starting in tunnel mode..."
        $EXPO_CMD start --tunnel
        ;;
    4)
        echo "🧹🌐 Starting with cleared cache in tunnel mode..."
        $EXPO_CMD start --clear --tunnel
        ;;
    1|*)
        echo "🚀 Starting development server..."
        $EXPO_CMD start
        ;;
esac








