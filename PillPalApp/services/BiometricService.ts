import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuthentication from 'expo-local-authentication';

export interface BiometricAuthResult {
  success: boolean;
  error?: string;
  biometricType?: LocalAuthentication.AuthenticationType;
}

export interface BiometricAvailability {
  isAvailable: boolean;
  supportedTypes: LocalAuthentication.AuthenticationType[];
  hasHardware: boolean;
  isEnrolled: boolean;
}

class BiometricService {
  private static readonly BIOMETRIC_ENABLED_KEY = 'biometric_lock_enabled';

  /**
   * Check if biometric authentication is available on the device
   */
  async checkAvailability(): Promise<BiometricAvailability> {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
      
      return {
        isAvailable: hasHardware && isEnrolled && supportedTypes.length > 0,
        supportedTypes,
        hasHardware,
        isEnrolled,
      };
    } catch (error) {
      console.error('Error checking biometric availability:', error);
      return {
        isAvailable: false,
        supportedTypes: [],
        hasHardware: false,
        isEnrolled: false,
      };
    }
  }

  /**
   * Authenticate user with biometrics
   */
  async authenticate(reason?: string): Promise<BiometricAuthResult> {
    try {
      const availability = await this.checkAvailability();
      
      if (!availability.isAvailable) {
        return {
          success: false,
          error: 'Biometric authentication is not available on this device.',
        };
      }

      const defaultReason = 'Please authenticate to access PillPal';
      const authResult = await LocalAuthentication.authenticateAsync({
        promptMessage: reason || defaultReason,
        fallbackLabel: 'Use Passcode',
        disableDeviceFallback: false,
      });

      if (authResult.success) {
        return {
          success: true,
          biometricType: (authResult as any).authenticationType || undefined,
        };
      } else {
        return {
          success: false,
          error: (authResult as any).error || 'Authentication failed',
        };
      }
    } catch (error) {
      console.error('Biometric authentication error:', error);
      return {
        success: false,
        error: 'An unexpected error occurred during authentication',
      };
    }
  }

  /**
   * Get the current biometric lock setting from storage
   */
  async isBiometricLockEnabled(): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(BiometricService.BIOMETRIC_ENABLED_KEY);
      return value === 'true';
    } catch (error) {
      console.error('Error reading biometric lock setting:', error);
      return false;
    }
  }

  /**
   * Set the biometric lock setting in storage
   */
  async setBiometricLockEnabled(enabled: boolean): Promise<void> {
    try {
      await AsyncStorage.setItem(BiometricService.BIOMETRIC_ENABLED_KEY, enabled.toString());
    } catch (error) {
      console.error('Error saving biometric lock setting:', error);
      throw error;
    }
  }

  /**
   * Get user-friendly biometric type name
   */
  getBiometricTypeName(type: LocalAuthentication.AuthenticationType): string {
    switch (type) {
      case LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION:
        return 'Face ID';
      case LocalAuthentication.AuthenticationType.FINGERPRINT:
        return 'Fingerprint';
      case LocalAuthentication.AuthenticationType.IRIS:
        return 'Iris';
      default:
        return 'Biometric';
    }
  }

  /**
   * Get the primary biometric type available on the device
   */
  async getPrimaryBiometricType(): Promise<string> {
    const availability = await this.checkAvailability();
    
    if (!availability.isAvailable || availability.supportedTypes.length === 0) {
      return 'Biometric';
    }

    // Prioritize Face ID, then Fingerprint, then others
    if (availability.supportedTypes.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
      return 'Face ID';
    } else if (availability.supportedTypes.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
      return 'Fingerprint';
    } else {
      return this.getBiometricTypeName(availability.supportedTypes[0]);
    }
  }
}

export const biometricService = new BiometricService();