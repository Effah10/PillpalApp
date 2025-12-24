# PillPal Testing Checklist

Use this checklist to systematically test all features of your app.

## Pre-Testing Setup

- [ ] Dependencies installed (`npm install`)
- [ ] Development server started (`npm start`)
- [ ] Device/emulator connected
- [ ] App loads without errors

## Core Navigation

- [ ] Home tab loads
- [ ] Calendar tab loads
- [ ] Add tab loads
- [ ] Appointments tab loads
- [ ] Settings tab loads
- [ ] Tab navigation is smooth
- [ ] Back button works correctly

## Onboarding (First Launch Only)

- [ ] Onboarding screen 1 displays
- [ ] Can navigate through all onboarding screens
- [ ] Onboarding only shows once
- [ ] After onboarding, redirects to home

## Home Screen

- [ ] Displays upcoming medications
- [ ] Shows medication status (Upcoming/Completed/Missed)
- [ ] Time displays correctly
- [ ] Can tap to view medication details
- [ ] Empty state shows when no medications
- [ ] Refresh works (pull to refresh if implemented)

## Medication Management

### Adding Medications
- [ ] "Add Medication" button/option is accessible
- [ ] Can enter medication name
- [ ] Can set dosage
- [ ] Can select frequency (daily, etc.)
- [ ] Can set multiple times per day
- [ ] Can select meal timing (before/after)
- [ ] Can set start date
- [ ] Can set end date (optional)
- [ ] Can set refill quantity
- [ ] Can save medication
- [ ] Validation prevents invalid entries

### Viewing Medications
- [ ] Medication appears in home screen after adding
- [ ] Medication details are correct
- [ ] Shows correct schedule
- [ ] Shows correct times
- [ ] Status is accurate

### Editing Medications
- [ ] Can edit medication name
- [ ] Can change dosage
- [ ] Can modify schedule
- [ ] Can update times
- [ ] Changes save correctly
- [ ] Updates reflect in home screen

### Marking Medications
- [ ] Can mark medication as "Taken"
- [ ] Status updates correctly
- [ ] Appears in activity log
- [ ] Timestamp is recorded

### Deleting Medications
- [ ] Can delete medication
- [ ] Confirmation dialog appears
- [ ] Medication removed from list
- [ ] Related notifications cancelled

## Appointment Management

### Adding Appointments
- [ ] "Add Appointment" button is accessible
- [ ] Can enter appointment title
- [ ] Can set date
- [ ] Can set time
- [ ] Can enter location/doctor
- [ ] Can add notes
- [ ] Can save appointment
- [ ] Validation works

### Viewing Appointments
- [ ] Appointments appear in appointments tab
- [ ] Appointments appear in calendar view
- [ ] Details are correct
- [ ] Date/time displays correctly

### Editing Appointments
- [ ] Can edit all appointment fields
- [ ] Changes save correctly
- [ ] Updates reflect in calendar

### Deleting Appointments
- [ ] Can delete appointment
- [ ] Confirmation appears
- [ ] Removed from list/calendar
- [ ] Related notifications cancelled

## Calendar View

- [ ] Calendar displays correctly
- [ ] Current date is highlighted
- [ ] Medications appear on correct dates
- [ ] Appointments appear on correct dates
- [ ] Can navigate between months
- [ ] Can tap dates to view details
- [ ] Multiple items on same day show correctly

## Notifications

### Setup
- [ ] Notification permission request appears
- [ ] Can grant notification permission
- [ ] Permission status is saved

### Medication Reminders
- [ ] Reminder notification appears at scheduled time
- [ ] Notification shows correct medication name
- [ ] Notification shows correct time/dosage
- [ ] Sound plays (if enabled)
- [ ] Works when app is open
- [ ] Works when app is in background
- [ ] Works when app is closed
- [ ] Multiple reminders work correctly

### Appointment Reminders
- [ ] Reminder notification appears before appointment
- [ ] Notification shows correct appointment details
- [ ] Sound plays (if enabled)
- [ ] Works in all app states

### Notification Settings
- [ ] Can change notification sound
- [ ] Sound preview works
- [ ] Can enable/disable sounds
- [ ] Preferences are saved

### Missed Reminders
- [ ] Missed medications are detected
- [ ] Missed alert appears
- [ ] Can mark as missed
- [ ] Status updates correctly

## Settings Screen

### Appearance
- [ ] Can toggle dark/light mode
- [ ] Theme changes immediately
- [ ] Theme persists after app restart
- [ ] UI elements look good in both themes

### Font Size
- [ ] Font size selector works
- [ ] Text size changes immediately
- [ ] All screens respect font size
- [ ] Font size persists after restart

### Language
- [ ] Language selector displays
- [ ] Can change language
- [ ] Text updates immediately
- [ ] Language persists after restart
- [ ] All languages display correctly (test each)

### Security
- [ ] Biometric lock toggle is visible
- [ ] Can enable biometric lock
- [ ] Can disable biometric lock
- [ ] Biometric prompt appears when enabled
- [ ] App locks after closing
- [ ] Can unlock with Face ID/Touch ID/Fingerprint
- [ ] Lock works correctly

### Notifications Settings
- [ ] Notification preferences accessible
- [ ] Can change reminder preferences
- [ ] Can change notification sound
- [ ] Sound preview works
- [ ] Changes are saved

### About/Support
- [ ] About Us modal/screen works
- [ ] Privacy Policy accessible
- [ ] Support information visible
- [ ] Links work (if any)

## Activity Log

- [ ] Activity screen loads
- [ ] Shows medication actions
- [ ] Shows appointment actions
- [ ] Shows correct timestamps
- [ ] Can filter by activity type
- [ ] Activity details are correct
- [ ] Empty state shows when no activity

## Data Persistence

- [ ] Medications persist after app restart
- [ ] Appointments persist after app restart
- [ ] Settings persist after app restart
- [ ] Preferences persist after app restart
- [ ] Activity log persists

## Error Handling

- [ ] Invalid inputs show error messages
- [ ] Network errors handled gracefully (if applicable)
- [ ] Database errors handled gracefully
- [ ] App doesn't crash on errors
- [ ] Error messages are user-friendly

## Performance

- [ ] App starts quickly
- [ ] Navigation is smooth
- [ ] Screens load quickly
- [ ] No lag when scrolling
- [ ] Database queries are fast
- [ ] Memory usage is reasonable

## Accessibility

- [ ] Large fonts are readable
- [ ] Text has good contrast
- [ ] UI elements are large enough to tap
- [ ] Navigation is intuitive
- [ ] Screen readers work (if tested)
- [ ] Color blind friendly (if applicable)

## Platform Specific

### iOS
- [ ] App looks good on iOS
- [ ] Status bar styling is correct
- [ ] Safe area insets work
- [ ] Face ID works
- [ ] Notifications work
- [ ] No iOS-specific crashes

### Android
- [ ] App looks good on Android
- [ ] Back button works
- [ ] Status bar styling is correct
- [ ] Fingerprint authentication works
- [ ] Notifications work
- [ ] No Android-specific crashes

## Edge Cases

- [ ] App handles no medications gracefully
- [ ] App handles no appointments gracefully
- [ ] App handles past dates correctly
- [ ] App handles timezone changes
- [ ] App handles device rotation (if supported)
- [ ] App handles low storage gracefully
- [ ] App handles permission denials gracefully

## Final Checks

- [ ] All features work as expected
- [ ] No console errors
- [ ] No crashes
- [ ] UI is polished
- [ ] Ready for production build

---

**Testing Date:** _____________  
**Tester:** _____________  
**Device:** _____________  
**OS Version:** _____________  
**Notes:** _____________


