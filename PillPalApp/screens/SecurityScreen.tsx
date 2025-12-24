import { Theme } from '@/constants/Theme';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SecurityScreen() {
  const router = useRouter();
  const [appLockEnabled, setAppLockEnabled] = useState(false);
  const [biometricSupported, setBiometricSupported] = useState(false);

  useEffect(() => {
    loadSecuritySettings();
    checkBiometricSupport();
  }, []);

  const loadSecuritySettings = async () => {
    try {
      const savedAppLock = await AsyncStorage.getItem('appLockEnabled');
      if (savedAppLock !== null) {
        setAppLockEnabled(JSON.parse(savedAppLock));
      }
    } catch (error) {
      console.error('Error loading security settings:', error);
    }
  };

  const checkBiometricSupport = () => {
    // Placeholder for biometric support check
    // In a real implementation, you would use expo-local-authentication
    setBiometricSupported(true); // Assume supported for now
  };

  const handleAppLockToggle = async (value: boolean) => {
    if (value && !biometricSupported) {
      Alert.alert(
        'Biometric Not Supported',
        'Face ID or Fingerprint authentication is not available on this device.',
        [{ text: 'OK' }]
      );
      return;
    }

    try {
      await AsyncStorage.setItem('appLockEnabled', JSON.stringify(value));
      setAppLockEnabled(value);
      
      if (value) {
        Alert.alert(
          'App Lock Enabled',
          'Your app is now protected with biometric authentication.',
          [{ text: 'OK' }]
        );
      } else {
        Alert.alert(
          'App Lock Disabled',
          'Your app is no longer protected with biometric authentication.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Error saving security settings:', error);
      Alert.alert('Error', 'Failed to save security settings. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Security</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Protection</Text>
          
          <View style={styles.settingsCard}>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="lock-closed-outline" size={20} color={Theme.colors.primary} />
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingTitle}>App Lock (Face ID / Fingerprint)</Text>
                  <Text style={styles.settingSubtitle}>
                    {biometricSupported 
                      ? 'Protect your app with biometric authentication'
                      : 'Biometric authentication not available on this device'
                    }
                  </Text>
                </View>
              </View>
              <View style={styles.toggleContainer}>
                <Text style={[styles.toggleLabel, appLockEnabled && styles.toggleLabelActive]}>
                  {appLockEnabled ? 'ON' : 'OFF'}
                </Text>
                <Switch
                  value={appLockEnabled}
                  onValueChange={handleAppLockToggle}
                  trackColor={{ false: Theme.colors.borderLight, true: Theme.colors.primary }}
                  thumbColor={Theme.colors.white}
                  disabled={!biometricSupported}
                />
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy Information</Text>
          
          <View style={styles.infoCard}>
            <View style={styles.infoItem}>
              <View style={styles.infoIconContainer}>
                <Ionicons name="shield-checkmark-outline" size={20} color={Theme.colors.primary} />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoTitle}>Local Data Storage</Text>
                <Text style={styles.infoDescription}>
                  All your data is stored locally on your device. No information is uploaded to external servers.
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoItem}>
              <View style={styles.infoIconContainer}>
                <Ionicons name="lock-closed-outline" size={20} color={Theme.colors.primary} />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoTitle}>Secure Access</Text>
                <Text style={styles.infoDescription}>
                  When enabled, app lock requires biometric authentication to access your medication and appointment data.
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoItem}>
              <View style={styles.infoIconContainer}>
                <Ionicons name="eye-off-outline" size={20} color={Theme.colors.primary} />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoTitle}>No Data Collection</Text>
                <Text style={styles.infoDescription}>
                  We do not collect, track, or share any personal information. Your privacy is our priority.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    backgroundColor: Theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
  },
  backButton: {
    padding: Theme.spacing.sm,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: Theme.spacing.lg,
  },
  section: {
    marginTop: Theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.md,
  },
  settingsCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.sm,
    ...Theme.shadows.small,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Theme.spacing.md,
    minHeight: 44,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 18,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.textSecondary,
    marginRight: Theme.spacing.sm,
  },
  toggleLabelActive: {
    color: Theme.colors.primary,
  },
  infoCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.sm,
    ...Theme.shadows.small,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: Theme.spacing.md,
  },
  infoIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
    marginTop: 2,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 4,
  },
  infoDescription: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: Theme.colors.borderLight,
    marginLeft: 52,
  },
});
