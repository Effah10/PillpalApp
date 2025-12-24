import { useBiometric } from '@/context/BiometricContext';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import BiometricLockScreen from './BiometricLockScreen';

interface BiometricAuthWrapperProps {
  children: React.ReactNode;
}

export default function BiometricAuthWrapper({ children }: BiometricAuthWrapperProps) {
  const { isBiometricLockEnabled, isLoading, authenticate } = useBiometric();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLockScreen, setShowLockScreen] = useState(false);

  useEffect(() => {
    checkAuthentication();
  }, [isBiometricLockEnabled, isLoading]);

  const checkAuthentication = async () => {
    // Wait for biometric context to load
    if (isLoading) {
      return;
    }

    // If biometric lock is not enabled, allow access
    if (!isBiometricLockEnabled) {
      setIsAuthenticated(true);
      setShowLockScreen(false);
      return;
    }

    // If biometric lock is enabled, show lock screen
    setShowLockScreen(true);
    setIsAuthenticated(false);
  };

  const handleAuthenticationSuccess = () => {
    setIsAuthenticated(true);
    setShowLockScreen(false);
  };

  const handleSkip = () => {
    // Only allow skip in development mode
    if (__DEV__) {
      setIsAuthenticated(true);
      setShowLockScreen(false);
    }
  };

  // Show loading state while checking biometric settings
  if (isLoading) {
    return (
      <View style={styles.container}>
        {children}
      </View>
    );
  }

  // Show lock screen if biometric lock is enabled and user hasn't authenticated
  if (showLockScreen && !isAuthenticated) {
    return (
      <BiometricLockScreen
        onAuthenticationSuccess={handleAuthenticationSuccess}
        onSkip={__DEV__ ? handleSkip : undefined}
      />
    );
  }

  // Show main app content
  return (
    <View style={styles.container}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
