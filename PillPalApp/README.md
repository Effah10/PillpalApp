# PillPal - Medication & Appointment Reminder App 💊

PillPal is a comprehensive mobile application designed to help users manage their medications and medical appointments with ease. Built with React Native and Expo, it provides a user-friendly interface with accessibility features perfect for all users, including elderly users.

## Features

### 💊 Medication Management
- Track multiple medications with detailed information
- Set custom dosages and schedules
- Multiple daily reminders per medication
- Meal timing options (before/after meals)
- Refill quantity tracking
- Medication status tracking (Upcoming, Completed, Missed)

### 📅 Appointment Tracking
- Schedule and manage medical appointments
- Set appointment reminders
- Track appointment status
- Calendar integration

### 🔔 Smart Notifications
- Customizable reminder sounds
- Daily and weekly recurring notifications
- Foreground and background notification support
- Missed medication/appointment alerts

### 🔒 Security & Privacy
- Biometric authentication (Face ID / Fingerprint)
- App lock functionality
- All data stored locally on device (no cloud storage)
- Complete privacy - no data sharing

### 🌍 Accessibility & Localization
- Multi-language support (English, Spanish, Portuguese, French, German)
- Adjustable font sizes for better readability
- Large, clear UI elements
- Theme customization (Light/Dark mode)
- Tutorial overlay for first-time users

### 📊 Activity Tracking
- Complete activity log of all medication and appointment actions
- Filter by activity type
- View history and statistics

## Tech Stack

- **Framework**: Expo SDK 53, React Native 0.79.6
- **Language**: TypeScript
- **Navigation**: Expo Router (file-based routing)
- **State Management**: React Context API
- **Database**: SQLite (expo-sqlite) for local storage
- **Notifications**: expo-notifications
- **UI Components**: React Native Paper, Custom Components
- **Authentication**: expo-local-authentication

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo Go app installed on your mobile device ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd PillPalApp
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npx expo start
   ```

4. **Run on your device**:
   - Scan the QR code with:
     - **iOS**: Camera app
     - **Android**: Expo Go app
   - Or press `a` for Android emulator, `i` for iOS simulator

## Project Structure

```
PillPalApp/
├── app/                    # Expo Router screens and navigation
│   ├── (tabs)/            # Tab navigation screens
│   └── _layout.tsx        # Root layout
├── screens/               # Screen components
│   ├── HomeScreen.tsx
│   ├── CalendarScreen.tsx
│   ├── AddScreen.tsx
│   ├── AppointmentsScreen.tsx
│   └── SettingsScreen.tsx
├── components/            # Reusable UI components
├── services/              # Business logic services
│   ├── db.ts             # SQLite database operations
│   └── NotificationsService.ts
├── context/               # React Context providers
│   ├── DataContext.tsx
│   ├── NotificationContext.tsx
│   ├── LanguageContext.tsx
│   └── ...
├── constants/             # Theme and styling constants
├── assets/                # Images, fonts, sounds
└── hooks/                 # Custom React hooks
```

## Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run web` - Run in web browser
- `npm run lint` - Run ESLint

## Building for Production

### Using EAS Build

1. **Install EAS CLI**:
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo**:
   ```bash
   eas login
   ```

3. **Configure build**:
   ```bash
   eas build:configure
   ```

4. **Build for Android**:
   ```bash
   eas build --platform android --profile production
   ```

5. **Build for iOS**:
   ```bash
   eas build --platform ios --profile production
   ```

6. **Submit to app stores**:
   ```bash
   eas submit --platform android
   eas submit --platform ios
   ```

## Configuration

### App Configuration
- Package name: `com.pillpal.app`
- App name: PillPal
- Version: 1.0.0

### Permissions
- **Android**: RECORD_AUDIO, MODIFY_AUDIO_SETTINGS (for notification sounds)
- **iOS**: Notifications, Face ID/Touch ID (for biometric authentication)

## Features in Detail

### Database
The app uses SQLite for local data storage with three main tables:
- `medications` - Stores medication information and schedules
- `appointments` - Stores appointment details
- `activity` - Logs all user activities

### Notifications
- Automatic scheduling when adding medications/appointments
- Support for daily and weekly recurring notifications
- Custom notification sounds (stored preference)
- Missed notification detection and alerts

### Accessibility
- Large font sizes (configurable)
- High contrast UI elements
- Simple navigation
- Tutorial system for new users
- Multi-language support

## Privacy & Security

- **Local Storage Only**: All data is stored locally on your device
- **No Cloud Sync**: No data is uploaded to any server
- **Biometric Lock**: Optional app lock with Face ID/Fingerprint
- **No Analytics**: No tracking or analytics services

## Contributing

This is a personal project. If you'd like to contribute or report issues, please feel free to open an issue or submit a pull request.

## License

Private project - All rights reserved

## Support

For issues or questions, please check the documentation or open an issue in the repository.

---

**Made with ❤️ for better medication management**
