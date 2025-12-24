import { BiometricAvailability, biometricService } from '@/services/BiometricService';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface BiometricContextType {
  isBiometricLockEnabled: boolean;
  biometricAvailability: BiometricAvailability | null;
  isLoading: boolean;
  enableBiometricLock: () => Promise<boolean>;
  disableBiometricLock: () => Promise<void>;
  checkBiometricAvailability: () => Promise<void>;
  authenticate: (reason?: string) => Promise<boolean>;
}

const BiometricContext = createContext<BiometricContextType | undefined>(undefined);

interface BiometricProviderProps {
  children: ReactNode;
}

export function BiometricProvider({ children }: BiometricProviderProps) {
  const [isBiometricLockEnabled, setIsBiometricLockEnabled] = useState(false);
  const [biometricAvailability, setBiometricAvailability] = useState<BiometricAvailability | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load initial state
  useEffect(() => {
    loadInitialState();
  }, []);

  const loadInitialState = async () => {
    try {
      setIsLoading(true);
      
      // Check if biometric lock is enabled
      if (biometricService && typeof biometricService.isBiometricLockEnabled === 'function') {
        const isEnabled = await biometricService.isBiometricLockEnabled();
        setIsBiometricLockEnabled(isEnabled);
      } else {
        console.warn('BiometricService not properly initialized');
        setIsBiometricLockEnabled(false);
      }
      
      // Check biometric availability
      if (biometricService && typeof biometricService.checkAvailability === 'function') {
        const availability = await biometricService.checkAvailability();
        setBiometricAvailability(availability);
      } else {
        console.warn('BiometricService not properly initialized');
        setBiometricAvailability({
          isAvailable: false,
          supportedTypes: [],
          hasHardware: false,
          isEnrolled: false,
        });
      }
    } catch (error) {
      console.error('Error loading biometric state:', error);
      // Set safe defaults on error
      setIsBiometricLockEnabled(false);
      setBiometricAvailability({
        isAvailable: false,
        supportedTypes: [],
        hasHardware: false,
        isEnrolled: false,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const checkBiometricAvailability = async () => {
    try {
      if (biometricService && typeof biometricService.checkAvailability === 'function') {
        const availability = await biometricService.checkAvailability();
        setBiometricAvailability(availability);
      }
    } catch (error) {
      console.error('Error checking biometric availability:', error);
    }
  };

  const enableBiometricLock = async (): Promise<boolean> => {
    try {
      if (!biometricService) {
        console.error('BiometricService not available');
        return false;
      }

      // First check if biometrics are available
      const availability = await biometricService.checkAvailability();
      
      if (!availability.isAvailable) {
        return false;
      }

      // Test authentication before enabling
      const authResult = await biometricService.authenticate(
        'Enable biometric lock for PillPal'
      );

      if (authResult.success) {
        await biometricService.setBiometricLockEnabled(true);
        setIsBiometricLockEnabled(true);
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error('Error enabling biometric lock:', error);
      return false;
    }
  };

  const disableBiometricLock = async () => {
    try {
      if (!biometricService) {
        console.error('BiometricService not available');
        return;
      }
      await biometricService.setBiometricLockEnabled(false);
      setIsBiometricLockEnabled(false);
    } catch (error) {
      console.error('Error disabling biometric lock:', error);
      throw error;
    }
  };

  const authenticate = async (reason?: string): Promise<boolean> => {
    try {
      if (!biometricService) {
        console.error('BiometricService not available');
        return false;
      }
      const result = await biometricService.authenticate(reason);
      return result.success;
    } catch (error) {
      console.error('Error during authentication:', error);
      return false;
    }
  };

  const value: BiometricContextType = {
    isBiometricLockEnabled,
    biometricAvailability,
    isLoading,
    enableBiometricLock,
    disableBiometricLock,
    checkBiometricAvailability,
    authenticate,
  };

  return (
    <BiometricContext.Provider value={value}>
      {children}
    </BiometricContext.Provider>
  );
}

export function useBiometric(): BiometricContextType {
  const context = useContext(BiometricContext);
  if (context === undefined) {
    throw new Error('useBiometric must be used within a BiometricProvider');
  }
  return context;
}
