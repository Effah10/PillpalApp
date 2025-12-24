import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LogoColors, LogoVariants, PillPalLogo } from './PillPalLogo';

// Example of how to use the logo in different contexts
export function LogoUsageExample() {
  return (
    <View style={styles.container}>
      {/* App Header */}
      <View style={styles.header}>
        <PillPalLogo {...LogoVariants.medium} />
        <Text style={styles.headerTitle}>PillPal</Text>
      </View>

      {/* Welcome Screen */}
      <View style={styles.welcomeSection}>
        <PillPalLogo {...LogoVariants.large} color={LogoColors.primary} />
        <Text style={styles.welcomeTitle}>Welcome to PillPal</Text>
        <Text style={styles.welcomeSubtitle}>
          Your trusted medication reminder companion
        </Text>
      </View>

      {/* Settings/Profile Section */}
      <View style={styles.settingsSection}>
        <View style={styles.settingItem}>
          <PillPalLogo {...LogoVariants.small} color={LogoColors.success} />
          <Text style={styles.settingText}>Medication Reminders</Text>
        </View>
        <View style={styles.settingItem}>
          <PillPalLogo {...LogoVariants.small} color={LogoColors.warning} />
          <Text style={styles.settingText}>Appointment Tracking</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 12,
    color: LogoColors.primary,
  },
  welcomeSection: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
    color: '#333',
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  settingsSection: {
    padding: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  settingText: {
    fontSize: 16,
    marginLeft: 12,
    color: '#333',
  },
});
