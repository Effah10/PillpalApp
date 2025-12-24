import { Theme } from '@/constants/Theme';
import { useFontSize } from '@/context/FontSizeContext';
import { useTutorial } from '@/context/TutorialContext';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import OnboardingScreen1 from './OnboardingScreen1';
import OnboardingScreen2 from './OnboardingScreen2';
import OnboardingScreen3 from './OnboardingScreen3';
import OnboardingScreen4 from './OnboardingScreen4';

export default function OnboardingFlow() {
  const router = useRouter();
  const { getFontSize } = useFontSize();
  const { startTutorial } = useTutorial();
  const [currentScreen, setCurrentScreen] = useState(0);

  const totalScreens = 4;

  // Hide status bar when component mounts
  useEffect(() => {
    StatusBar.setHidden(true, 'fade');
    
    // Cleanup: show status bar when component unmounts
    return () => {
      StatusBar.setHidden(false, 'fade');
    };
  }, []);

  const handleNext = () => {
    if (currentScreen < totalScreens - 1) {
      setCurrentScreen(currentScreen + 1);
    }
  };

  const handleFinish = async (userName: string) => {
    try {
      // Mark onboarding as completed
      await AsyncStorage.setItem('hasCompletedOnboarding', 'true');
      
      // Save username to AsyncStorage
      await AsyncStorage.setItem('username', userName);
      
      // Start tutorial for new users
      startTutorial();
      
      // Navigate to home screen
      router.replace('/(tabs)/home');
    } catch (error) {
      console.error('Error saving onboarding completion:', error);
      // Still navigate even if there's an error
      router.replace('/(tabs)/home');
    }
  };

  const handleSkip = async () => {
    try {
      // Mark onboarding as completed
      await AsyncStorage.setItem('hasCompletedOnboarding', 'true');
      
      // Navigate to home screen
      router.replace('/(tabs)/home');
    } catch (error) {
      console.error('Error saving onboarding completion:', error);
      // Still navigate even if there's an error
      router.replace('/(tabs)/home');
    }
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 0:
        return <OnboardingScreen1 onNext={handleNext} />;
      case 1:
        return <OnboardingScreen2 onNext={handleNext} />;
      case 2:
        return <OnboardingScreen3 onNext={handleNext} />;
      case 3:
        return <OnboardingScreen4 onFinish={handleFinish} />;
      default:
        return <OnboardingScreen1 onNext={handleNext} />;
    }
  };

  const renderDots = () => {
    return (
      <View style={styles.dotsContainer}>
        {Array.from({ length: totalScreens }, (_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor: index === currentScreen 
                  ? Theme.colors.primary 
                  : Theme.colors.borderLight,
                width: index === currentScreen ? 24 : 8,
              }
            ]}
          />
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Skip Button */}
      {currentScreen < totalScreens - 1 && (
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={[styles.skipButtonText, { fontSize: getFontSize(16) }]}>
            Skip
          </Text>
        </TouchableOpacity>
      )}

      {/* Current Screen */}
      <View style={styles.screenContainer}>
        {renderCurrentScreen()}
      </View>

      {/* Navigation Controls */}
      <View style={styles.navigationContainer}>
        {/* Dots Indicator */}
        {renderDots()}

        {/* Next Button */}
        {currentScreen < totalScreens - 1 && (
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Ionicons name="arrow-forward" size={24} color={Theme.colors.white} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  skipButton: {
    position: 'absolute',
    top: 40,
    right: Theme.spacing.lg,
    zIndex: 1,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
  },
  skipButtonText: {
    color: Theme.colors.textSecondary,
    fontWeight: '600',
  },
  screenContainer: {
    flex: 1,
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.xl,
    paddingVertical: Theme.spacing.lg,
    backgroundColor: Theme.colors.background,
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
    transition: 'all 0.3s ease',
  },
  nextButton: {
    backgroundColor: Theme.colors.primary,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    ...Theme.shadows.medium,
  },
});
