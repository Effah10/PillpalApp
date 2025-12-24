# PillPal Testing Guide 📱

This guide will help you run and test your PillPal app on your mobile device or emulator.

## Quick Start

### Option 1: Using Expo Go (Fastest - Recommended for Testing)

1. **Install Expo Go on your phone:**
   - **iOS**: [Download from App Store](https://apps.apple.com/app/expo-go/id982107779)
   - **Android**: [Download from Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. **Navigate to project directory:**
   ```bash
   cd PillPalApp
   ```

3. **Install dependencies (if not already done):**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```
   or
   ```bash
   npx expo start
   ```

5. **Connect your device:**
   - **For iOS**: Open the Camera app and scan the QR code shown in terminal
   - **For Android**: Open the Expo Go app and scan the QR code
   - **Alternative**: Make sure your phone and computer are on the same Wi-Fi network, then press `a` for Android or `i` for iOS

### Option 2: Development Build (For Full Native Features)

If you need to test features that require a development build (like some native modules):

1. **Build and install development client:**
   ```bash
   # For Android
   npm run android

   # For iOS (macOS only)
   npm run ios
   ```

## Testing Checklist ✅

### Basic Functionality
- [ ] App launches without errors
- [ ] Onboarding screens display correctly (first launch only)
- [ ] Navigation between tabs works
- [ ] Home screen displays correctly
- [ ] Calendar view works
- [ ] Add medication screen is accessible
- [ ] Add appointment screen is accessible
- [ ] Settings screen loads

### Medication Management
- [ ] Add a new medication
- [ ] Set medication schedule/times
- [ ] View medication in home screen
- [ ] Mark medication as taken
- [ ] Edit medication details
- [ ] Delete medication
- [ ] Medication reminders work

### Appointment Management
- [ ] Add a new appointment
- [ ] View appointments in calendar
- [ ] Edit appointment details
- [ ] Delete appointment
- [ ] Appointment reminders work

### Notifications
- [ ] Notification permissions are requested
- [ ] Medication reminder notifications fire
- [ ] Appointment reminder notifications fire
- [ ] Notification sounds play correctly
- [ ] Notifications work when app is in background
- [ ] Notifications work when app is closed

### Settings & Preferences
- [ ] Change language
- [ ] Adjust font size
- [ ] Toggle dark/light mode
- [ ] Enable/disable biometric lock
- [ ] Change notification preferences
- [ ] Select notification sound

### Security Features
- [ ] Biometric authentication works (Face ID/Fingerprint)
- [ ] App lock activates when enabled
- [ ] App unlock with biometrics works

### Accessibility
- [ ] Large font sizes are readable
- [ ] UI elements are properly sized
- [ ] Text contrast is good in both themes
- [ ] Navigation is intuitive

## Testing on Physical Device

### Prerequisites
- Your computer and phone must be on the **same Wi-Fi network**
- Make sure your firewall allows connections on the Expo port (usually 8081)

### Connection Methods

#### Method 1: QR Code (Easiest)
1. Run `npm start` in your terminal
2. A QR code will appear in the terminal
3. Scan with:
   - **iOS**: Camera app (iOS 11+)
   - **Android**: Expo Go app

#### Method 2: Manual URL Entry
1. When you run `npm start`, you'll see URLs like:
   - `exp://192.168.1.x:8081`
2. Open Expo Go app
3. Tap "Enter URL manually"
4. Enter the URL from terminal

#### Method 3: Tunnel Mode (If same Wi-Fi doesn't work)
```bash
npx expo start --tunnel
```
Note: This is slower but works across different networks.

## Testing on Emulator/Simulator

### Android Emulator
1. **Start Android Studio**
2. **Open AVD Manager** and start an emulator
3. **Run:**
   ```bash
   npm run android
   ```
   or
   ```bash
   npx expo start
   # Then press 'a' in the terminal
   ```

### iOS Simulator (macOS only)
1. **Make sure Xcode is installed**
2. **Run:**
   ```bash
   npm run ios
   ```
   or
   ```bash
   npx expo start
   # Then press 'i' in the terminal
   ```

## Common Issues & Solutions

### Issue: "Unable to connect to Expo"
**Solution:**
- Ensure phone and computer are on same Wi-Fi
- Try tunnel mode: `npx expo start --tunnel`
- Check firewall settings
- Restart Expo server

### Issue: "Module not found" or Build errors
**Solution:**
```bash
# Clear cache and reinstall
npm start -- --clear
# or
npx expo start -c
```

### Issue: App crashes on launch
**Solution:**
1. Check terminal for error messages
2. Clear app data/cache on device
3. Reinstall Expo Go or rebuild development client
4. Check console logs: Press `j` in Expo CLI to open debugger

### Issue: Notifications not working
**Solution:**
1. Check notification permissions in device settings
2. Ensure app has notification permissions enabled
3. Test on a physical device (emulators may have limitations)
4. Check `NotificationsService.ts` for configuration

### Issue: Database errors
**Solution:**
```bash
# Clear app data to reset database
# On device: Settings > Apps > PillPal > Clear Data
# Or uninstall and reinstall app
```

## Debugging Tips

### View Logs
- Press `j` in Expo CLI to open debugger
- Check terminal for console.log outputs
- Use React Native Debugger for advanced debugging

### Enable Debug Mode
1. Shake your device (or Cmd+D / Ctrl+M on emulator)
2. Select "Debug Remote JS"
3. Open Chrome DevTools at `chrome://inspect`

### Reload App
- Press `r` in Expo CLI to reload
- Shake device and select "Reload"
- Swipe down in Expo Go app

### Clear Cache
```bash
npm start -- --clear
# or
npx expo start -c
```

## Performance Testing

### Test on Different Devices
- Test on older/slower devices
- Test on different screen sizes
- Test on both iOS and Android

### Monitor Performance
- Use React DevTools Profiler
- Check memory usage
- Monitor bundle size

## Testing Notifications

Notifications work best on physical devices. To test:

1. **Enable notifications in app settings**
2. **Set a test medication with reminder in 1-2 minutes**
3. **Close the app completely**
4. **Wait for notification**
5. **Test different notification sounds**

## Testing Biometric Authentication

1. **Enable biometric lock in settings**
2. **Close the app**
3. **Reopen the app**
4. **Verify biometric prompt appears**
5. **Test with both Face ID and Touch ID (if available)**

## Automated Testing

Run linting to check for code issues:
```bash
npm run lint
```

## Testing Checklist by Feature

### Medication Features
- [ ] Add medication with all fields
- [ ] Multiple daily doses
- [ ] Different meal timing options
- [ ] Refill tracking
- [ ] Medication history/activity log

### Appointment Features
- [ ] Add appointment with date/time
- [ ] View in calendar
- [ ] Edit appointment
- [ ] Delete appointment
- [ ] Appointment reminders

### Activity Tracking
- [ ] Activity log shows all actions
- [ ] Filter activities by type
- [ ] View activity details

## Getting Help

If you encounter issues:
1. Check the terminal for error messages
2. Review the console logs (press `j` in Expo CLI)
3. Check Expo documentation: https://docs.expo.dev
4. Check React Native documentation: https://reactnative.dev

## Next Steps

Once testing is complete:
- Fix any bugs found
- Optimize performance
- Prepare for production build
- See `README.md` for build instructions

---

Happy Testing! 🚀








