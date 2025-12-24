import { Theme } from '@/constants/Theme';
import { useFontSize } from '@/context/FontSizeContext';
import { BiometricAuthResult, biometricService } from '@/services/BiometricService';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface BiometricLockScreenProps {
  onAuthenticationSuccess: () => void;
  onSkip?: () => void; // Optional skip button for development/testing
}

export default function BiometricLockScreen({ 
  onAuthenticationSuccess, 
  onSkip 
}: BiometricLockScreenProps) {
  const { getFontSize } = useFontSize();
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [biometricType, setBiometricType] = useState<string>('Biometric');

  React.useEffect(() => {
    // Get the primary biometric type when component mounts
    biometricService.getPrimaryBiometricType().then(setBiometricType);
  }, []);

  const handleAuthenticate = async () => {
    if (isAuthenticating) return;

    setIsAuthenticating(true);
    
    try {
      const result: BiometricAuthResult = await biometricService.authenticate(
        `Unlock PillPal with ${biometricType}`
      );

      if (result.success) {
        onAuthenticationSuccess();
      } else {
        // Show error message for failed authentication
        Alert.alert(
          'Authentication Failed',
          result.error || 'Please try again',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Authentication error:', error);
      Alert.alert(
        'Error',
        'An unexpected error occurred. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsAuthenticating(false);
    }
  };

  const getBiometricIcon = () => {
    if (biometricType.toLowerCase().includes('face')) {
      return 'scan';
    } else if (biometricType.toLowerCase().includes('finger')) {
      return 'finger-print';
    } else {
      return 'shield-checkmark';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* App Logo/Icon */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Ionicons 
              name="medical" 
              size={48} 
              color={Theme.colors.primary} 
            />
          </View>
        </View>

        {/* Title */}
        <Text style={[styles.title, { fontSize: getFontSize(28) }]}>
          PillPal
        </Text>

        {/* Subtitle */}
        <Text style={[styles.subtitle, { fontSize: getFontSize(18) }]}>
          Secure your health data
        </Text>

        {/* Biometric Icon */}
        <View style={styles.biometricIconContainer}>
          <View style={styles.biometricIconCircle}>
            <Ionicons 
              name={getBiometricIcon()} 
              size={32} 
              color={Theme.colors.primary} 
            />
          </View>
        </View>

        {/* Authentication Button */}
        <TouchableOpacity
          style={[
            styles.authButton,
            isAuthenticating && styles.authButtonDisabled
          ]}
          onPress={handleAuthenticate}
          disabled={isAuthenticating}
          accessibilityLabel={`Unlock with ${biometricType}`}
          accessibilityHint="Tap to authenticate and unlock the app"
        >
          <Ionicons 
            name={getBiometricIcon()} 
            size={24} 
            color={Theme.colors.white} 
            style={styles.authButtonIcon}
          />
          <Text style={[styles.authButtonText, { fontSize: getFontSize(18) }]}>
            {isAuthenticating ? 'Authenticating...' : `Unlock with ${biometricType}`}
          </Text>
        </TouchableOpacity>

        {/* Skip Button (for development/testing) */}
        {onSkip && (
          <TouchableOpacity
            style={styles.skipButton}
            onPress={onSkip}
            accessibilityLabel="Skip authentication"
            accessibilityHint="Skip biometric authentication (development only)"
          >
            <Text style={[styles.skipButtonText, { fontSize: getFontSize(16) }]}>
              Skip (Dev Only)
            </Text>
          </TouchableOpacity>
        )}

        {/* Security Note */}
        <View style={styles.securityNote}>
          <Ionicons 
            name="shield-checkmark" 
            size={16} 
            color={Theme.colors.textSecondary} 
          />
          <Text style={[styles.securityNoteText, { fontSize: getFontSize(14) }]}>
            Your data is protected with {biometricType}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.xl,
  },
  logoContainer: {
    marginBottom: Theme.spacing.lg,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Theme.colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Theme.colors.primary,
    ...Theme.shadows.medium,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: Theme.colors.textSecondary,
    marginBottom: Theme.spacing.xl,
    textAlign: 'center',
  },
  biometricIconContainer: {
    marginBottom: Theme.spacing.xl,
  },
  biometricIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Theme.colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.borderLight,
  },
  authButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Theme.colors.primary,
    paddingHorizontal: Theme.spacing.xl,
    paddingVertical: Theme.spacing.lg,
    borderRadius: Theme.borderRadius.lg,
    marginBottom: Theme.spacing.lg,
    minWidth: 280,
    ...Theme.shadows.medium,
  },
  authButtonDisabled: {
    opacity: 0.6,
  },
  authButtonIcon: {
    marginRight: Theme.spacing.sm,
  },
  authButtonText: {
    color: Theme.colors.white,
    fontWeight: '600',
    textAlign: 'center',
  },
  skipButton: {
    paddingVertical: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.md,
    marginBottom: Theme.spacing.xl,
  },
  skipButtonText: {
    color: Theme.colors.textSecondary,
    fontSize: 16,
    textAlign: 'center',
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Theme.spacing.lg,
  },
  securityNoteText: {
    color: Theme.colors.textSecondary,
    fontSize: 14,
    marginLeft: Theme.spacing.xs,
    textAlign: 'center',
  },
});
