# Quick Start Guide - PillPal 🚀

Get your app running on your mobile device in minutes!

## Step 1: Install Expo Go on Your Phone

- **iOS**: [Download Expo Go](https://apps.apple.com/app/expo-go/id982107779)
- **Android**: [Download Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent)

## Step 2: Install Dependencies

Open your terminal in the `PillPalApp` folder and run:

```bash
cd PillPalApp
npm install
```

## Step 3: Start Development Server

Run one of these commands:

```bash
npm start
```

Or if you want to clear cache:

```bash
npm run start:clear
```

Or if you're on different Wi-Fi networks:

```bash
npm run start:tunnel
```

## Step 4: Connect Your Phone

### Option A: QR Code (Easiest)

1. After running `npm start`, a QR code will appear in your terminal
2. **For iOS**: Open Camera app and scan the QR code
3. **For Android**: Open Expo Go app and tap "Scan QR code"

### Option B: Manual Connection

1. Make sure your phone and computer are on the **same Wi-Fi network**
2. Open Expo Go app
3. Tap "Enter URL manually"
4. Enter the URL shown in terminal (e.g., `exp://192.168.1.100:8081`)

## Step 5: Test Your App!

Your app should now load on your phone. You can:
- Test all features
- See changes instantly (hot reload)
- Debug in real-time

## Quick Commands Reference

| Command | What it does |
|---------|--------------|
| `npm start` | Start development server |
| `npm run start:clear` | Start with cleared cache |
| `npm run start:tunnel` | Start in tunnel mode (different Wi-Fi) |
| `npm run android` | Run on Android emulator |
| `npm run ios` | Run on iOS simulator (macOS only) |
| `npm run web` | Run in web browser |
| `npm run lint` | Check code quality |

## Troubleshooting

### Can't connect to phone?

1. **Check Wi-Fi**: Phone and computer must be on same network
2. **Try tunnel mode**: `npm run start:tunnel`
3. **Check firewall**: Allow port 8081
4. **Restart server**: Press `Ctrl+C` and run `npm start` again

### App won't load?

1. **Clear cache**: `npm run start:clear`
2. **Check terminal**: Look for error messages
3. **Reinstall Expo Go**: Delete and reinstall on your phone

### Need to reset everything?

```bash
# Clear app data on your phone
# Settings > Apps > Expo Go > Clear Data

# Or restart fresh
npm run start:clear
```

## Testing Checklist

Use the detailed testing guide: [TESTING_GUIDE.md](./TESTING_GUIDE.md)

Quick test checklist:
- [ ] App launches
- [ ] Can navigate between tabs
- [ ] Can add a medication
- [ ] Can add an appointment
- [ ] Notifications work
- [ ] Settings work

## Next Steps

- Read the full [TESTING_GUIDE.md](./TESTING_GUIDE.md) for comprehensive testing
- Use [scripts/test-checklist.md](./scripts/test-checklist.md) for detailed feature testing
- Check [README.md](./README.md) for build instructions

## Need Help?

1. Check terminal for error messages
2. Press `j` in Expo CLI to open debugger
3. See [TESTING_GUIDE.md](./TESTING_GUIDE.md) for detailed troubleshooting

---

Happy Testing! 📱✨


