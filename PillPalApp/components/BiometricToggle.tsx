import { Theme } from '@/constants/Theme';
import { useBiometric } from '@/context/BiometricContext';
import { useFontSize } from '@/context/FontSizeContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Switch,
    Text,
    View
} from 'react-native';

interface BiometricToggleProps {
  onToggle?: (enabled: boolean) => void;
}

export default function BiometricToggle({ onToggle }: BiometricToggleProps) {
  const { getFontSize } = useFontSize();
  const {
    isBiometricLockEnabled,
    biometricAvailability,
    isLoading,
    enableBiometricLock,
    disableBiometricLock,
    checkBiometricAvailability,
  } = useBiometric();

  const [isToggling, setIsToggling] = useState(false);

  const handleToggle = async (value: boolean) => {
    if (isToggling) return;

    setIsToggling(true);

    try {
      if (value) {
        // Enabling biometric lock
        const success = await enableBiometricLock();
        
        if (success) {
          Alert.alert(
            'Biometric Lock Enabled',
            'Your app is now protected with biometric authentication.',
            [{ text: 'OK' }]
          );
          onToggle?.(true);
        } else {
          Alert.alert(
            'Unable to Enable',
            'Biometric authentication failed or is not available. Please try again.',
            [{ text: 'OK' }]
          );
        }
      } else {
        // Disabling biometric lock
        Alert.alert(
          'Disable Biometric Lock',
          'Are you sure you want to disable biometric authentication? Your app will no longer be protected.',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Disable',
              style: 'destructive',
              onPress: async () => {
                await disableBiometricLock();
                onToggle?.(false);
              },
            },
          ]
        );
      }
    } catch (error) {
      console.error('Error toggling biometric lock:', error);
      Alert.alert(
        'Error',
        'An unexpected error occurred. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsToggling(false);
    }
  };

  const getBiometricTypeName = () => {
    if (!biometricAvailability) return 'Biometric';
    
    if (biometricAvailability.supportedTypes.includes(1)) { // FACIAL_RECOGNITION
      return 'Face ID';
    } else if (biometricAvailability.supportedTypes.includes(2)) { // FINGERPRINT
      return 'Fingerprint';
    } else {
      return 'Biometric';
    }
  };

  const getBiometricIcon = () => {
    if (!biometricAvailability) return 'shield-outline';
    
    if (biometricAvailability.supportedTypes.includes(1)) { // FACIAL_RECOGNITION
      return 'scan';
    } else if (biometricAvailability.supportedTypes.includes(2)) { // FINGERPRINT
      return 'finger-print';
    } else {
      return 'shield-checkmark';
    }
  };

  // Show loading state
  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.settingLeft}>
          <View style={styles.settingIconContainer}>
            <Ionicons name="shield-outline" size={20} color={Theme.colors.primary} />
          </View>
          <View style={styles.settingTextContainer}>
            <Text style={[styles.settingTitle, { fontSize: getFontSize(16) }]}>
              Enable Biometric Lock
            </Text>
            <Text style={[styles.settingSubtitle, { fontSize: getFontSize(14) }]}>
              Checking availability...
            </Text>
          </View>
        </View>
        <View style={styles.switchContainer}>
          <Switch
            value={false}
            disabled={true}
            trackColor={{ false: Theme.colors.borderLight, true: Theme.colors.primary }}
            thumbColor={Theme.colors.white}
          />
        </View>
      </View>
    );
  }

  // Show not available state
  if (!biometricAvailability?.isAvailable) {
    return (
      <View style={styles.container}>
        <View style={styles.settingLeft}>
          <View style={styles.settingIconContainer}>
            <Ionicons name="shield-outline" size={20} color={Theme.colors.textSecondary} />
          </View>
          <View style={styles.settingTextContainer}>
            <Text style={[styles.settingTitle, { fontSize: getFontSize(16) }]}>
              Enable Biometric Lock
            </Text>
            <Text style={[styles.settingSubtitle, { fontSize: getFontSize(14) }]}>
              Biometric lock not available on this device.
            </Text>
          </View>
        </View>
        <View style={styles.switchContainer}>
          <Switch
            value={false}
            disabled={true}
            trackColor={{ false: Theme.colors.borderLight, true: Theme.colors.primary }}
            thumbColor={Theme.colors.white}
          />
        </View>
      </View>
    );
  }

  // Show available state
  return (
    <View style={styles.container}>
      <View style={styles.settingLeft}>
        <View style={styles.settingIconContainer}>
          <Ionicons name={getBiometricIcon()} size={20} color={Theme.colors.primary} />
        </View>
        <View style={styles.settingTextContainer}>
          <Text style={[styles.settingTitle, { fontSize: getFontSize(16) }]}>
            Enable Biometric Lock
          </Text>
          <Text style={[styles.settingSubtitle, { fontSize: getFontSize(14) }]}>
            Secure app with {getBiometricTypeName()}
          </Text>
        </View>
      </View>
      <View style={styles.switchContainer}>
        <Switch
          value={isBiometricLockEnabled}
          onValueChange={handleToggle}
          disabled={isToggling}
          trackColor={{ false: Theme.colors.borderLight, true: Theme.colors.primary }}
          thumbColor={Theme.colors.white}
          accessibilityLabel={`Toggle ${getBiometricTypeName()} lock`}
          accessibilityHint={`Tap to ${isBiometricLockEnabled ? 'disable' : 'enable'} biometric authentication`}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Theme.spacing.md,
    minHeight: 44, // Ensure accessibility touch target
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
  switchContainer: {
    marginLeft: Theme.spacing.sm,
  },
});
