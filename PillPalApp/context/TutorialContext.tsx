import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

interface TutorialContextType {
  hasSeenTutorial: boolean;
  isTutorialActive: boolean;
  currentStep: number;
  startTutorial: () => void;
  nextStep: () => void;
  skipTutorial: () => void;
  completeTutorial: () => void;
  resetTutorial: () => void;
}

const TutorialContext = createContext<TutorialContextType | undefined>(undefined);

export function TutorialProvider({ children }: { children: React.ReactNode }) {
  const [hasSeenTutorial, setHasSeenTutorial] = useState(false);
  const [isTutorialActive, setIsTutorialActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const TUTORIAL_STEPS = [
    { id: 'activity', description: 'See all your activities here.' },
    { id: 'add', description: 'Tap here to add your medication or appointment.' },
    { id: 'calendar', description: 'Check your schedule and upcoming reminders.' },
    { id: 'appointments', description: 'Quick access to your doctor\'s appointments.' },
    { id: 'settings', description: 'Manage your app preferences and security here.' },
  ];

  useEffect(() => {
    loadTutorialStatus();
  }, []);

  const loadTutorialStatus = async () => {
    try {
      const seen = await AsyncStorage.getItem('hasSeenTutorial');
      setHasSeenTutorial(seen === 'true');
    } catch (error) {
      console.error('Error loading tutorial status:', error);
    }
  };

  const startTutorial = () => {
    setIsTutorialActive(true);
    setCurrentStep(0);
  };

  const nextStep = () => {
    if (currentStep < TUTORIAL_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      completeTutorial();
    }
  };

  const skipTutorial = () => {
    setIsTutorialActive(false);
    setCurrentStep(0);
  };

  const completeTutorial = async () => {
    try {
      await AsyncStorage.setItem('hasSeenTutorial', 'true');
      setHasSeenTutorial(true);
      setIsTutorialActive(false);
      setCurrentStep(0);
    } catch (error) {
      console.error('Error completing tutorial:', error);
    }
  };

  const resetTutorial = async () => {
    try {
      await AsyncStorage.removeItem('hasSeenTutorial');
      setHasSeenTutorial(false);
      setIsTutorialActive(false);
      setCurrentStep(0);
    } catch (error) {
      console.error('Error resetting tutorial:', error);
    }
  };

  const value: TutorialContextType = {
    hasSeenTutorial,
    isTutorialActive,
    currentStep,
    startTutorial,
    nextStep,
    skipTutorial,
    completeTutorial,
    resetTutorial,
  };

  return (
    <TutorialContext.Provider value={value}>
      {children}
    </TutorialContext.Provider>
  );
}

export function useTutorial() {
  const context = useContext(TutorialContext);
  if (context === undefined) {
    throw new Error('useTutorial must be used within a TutorialProvider');
  }
  return context;
}
