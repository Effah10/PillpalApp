# Start Here - Testing Your PillPal App 📱

Welcome! This guide will help you get your PillPal app running on your mobile device for testing.

## 🎯 Quick Steps (3 Minutes)

### 1. Install Expo Go on Your Phone
- **iOS**: [App Store - Expo Go](https://apps.apple.com/app/expo-go/id982107779)
- **Android**: [Play Store - Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent)

### 2. Open Terminal in PillPalApp Folder

```bash
cd PillPalApp
```

### 3. Install Dependencies (First Time Only)

```bash
npm install
```

### 4. Start the Development Server

```bash
npm start
```

### 5. Scan QR Code with Your Phone
- **iOS**: Open Camera app → Scan QR code
- **Android**: Open Expo Go app → Tap "Scan QR code"

**Done!** Your app should now load on your phone! 🎉

---

## 📚 Detailed Guides

Choose the guide that fits your needs:

| Guide | Best For |
|-------|----------|
| **[QUICK_START.md](./QUICK_START.md)** | Quick reference and common commands |
| **[TESTING_GUIDE.md](./TESTING_GUIDE.md)** | Comprehensive testing instructions |
| **[scripts/test-checklist.md](./scripts/test-checklist.md)** | Detailed feature testing checklist |

## 🛠️ Helpful Scripts

### Easy Startup Scripts

**On Windows:**
```bash
.\scripts\start-dev.bat
```

**On Mac/Linux:**
```bash
chmod +x scripts/start-dev.sh
./scripts/start-dev.sh
```

**On PowerShell:**
```powershell
.\scripts\start-dev.ps1
```

These scripts let you choose:
1. Standard start
2. Clear cache and start
3. Tunnel mode (for different Wi-Fi networks)
4. Clear cache + Tunnel mode

### NPM Scripts

```bash
npm start              # Start development server
npm run start:clear    # Start with cleared cache
npm run start:tunnel   # Start in tunnel mode
npm run android        # Run on Android emulator
npm run ios           # Run on iOS simulator (macOS only)
npm run web           # Run in web browser
npm run lint          # Check code quality
```

## 🐛 Common Issues

### Can't Connect to Phone?

**Problem**: Phone and computer can't communicate

**Solutions**:
1. ✅ Make sure both are on **same Wi-Fi network**
2. ✅ Try tunnel mode: `npm run start:tunnel`
3. ✅ Check firewall settings (allow port 8081)
4. ✅ Restart the development server

### App Won't Load?

**Problem**: App crashes or shows errors

**Solutions**:
1. ✅ Clear cache: `npm run start:clear`
2. ✅ Check terminal for error messages
3. ✅ Reinstall Expo Go on your phone
4. ✅ Try restarting both phone and computer Wi-Fi

### Need to Start Fresh?

```bash
# 1. Clear cache
npm run start:clear

# 2. On your phone: Clear Expo Go data
# Settings > Apps > Expo Go > Clear Data/Storage

# 3. Restart the server
npm start
```

## ✅ Testing Checklist

Before you start, use this quick checklist:

- [ ] Expo Go installed on phone
- [ ] Dependencies installed (`npm install` completed)
- [ ] Development server running (`npm start`)
- [ ] Phone and computer on same Wi-Fi (or using tunnel mode)
- [ ] QR code scanned / URL entered
- [ ] App loads on phone

## 📖 What to Test

### Essential Features
- [ ] App launches without errors
- [ ] Can navigate between all tabs
- [ ] Can add a medication
- [ ] Can add an appointment
- [ ] Notifications work
- [ ] Settings and preferences work

### Full Testing
See **[scripts/test-checklist.md](./scripts/test-checklist.md)** for a complete testing checklist with all features.

## 🎓 Learning Resources

- [Expo Documentation](https://docs.expo.dev)
- [React Native Documentation](https://reactnative.dev)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)

## 🚀 Next Steps

Once your app is running:

1. **Test all features** using the testing checklist
2. **Fix any bugs** you find
3. **Optimize performance** if needed
4. **Prepare for production** - see [README.md](./README.md) for build instructions

## 💡 Pro Tips

1. **Hot Reload**: Changes to your code automatically reload on your phone
2. **Debug Mode**: Press `j` in Expo CLI to open debugger
3. **Reload**: Press `r` in Expo CLI or shake your device
4. **Clear Cache**: If something seems stuck, clear cache and restart

## 📞 Need Help?

1. Check the [TESTING_GUIDE.md](./TESTING_GUIDE.md) for detailed troubleshooting
2. Look at terminal output for error messages
3. Check Expo documentation
4. Press `j` in Expo CLI for debugging tools

---

**Ready to test?** Start with `npm start` and scan that QR code! 🎯

**Good luck!** 🍀


