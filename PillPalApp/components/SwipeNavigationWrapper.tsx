import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import React, { useRef } from 'react';
import { Animated, Dimensions } from 'react-native';
import { PanGestureHandler, State } from 'react-native-gesture-handler';

interface SwipeNavigationWrapperProps {
  children: React.ReactNode;
  currentScreen: 'home' | 'calendar' | 'appointments' | 'settings';
}

const { width: screenWidth } = Dimensions.get('window');
const SWIPE_THRESHOLD = 50; // Minimum distance for swipe
const VELOCITY_THRESHOLD = 500; // Minimum velocity for swipe

export function SwipeNavigationWrapper({ children, currentScreen }: SwipeNavigationWrapperProps) {
  const router = useRouter();
  const translateX = useRef(new Animated.Value(0)).current;

  const handleSwipeGesture = (event: any) => {
    const { translationX, velocityX, state } = event.nativeEvent;
    
    if (state === State.ACTIVE) {
      // Provide visual feedback during swipe
      translateX.setValue(translationX * 0.1);
    } else if (state === State.END) {
      // Reset visual feedback
      Animated.spring(translateX, {
        toValue: 0,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();

      const isSwipeLeft = translationX < -SWIPE_THRESHOLD || velocityX < -VELOCITY_THRESHOLD;
      const isSwipeRight = translationX > SWIPE_THRESHOLD || velocityX > VELOCITY_THRESHOLD;

      if (isSwipeLeft) {
        // Swipe left - go to next screen
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        switch (currentScreen) {
          case 'home':
            router.push('/calendar');
            break;
          case 'calendar':
            router.push('/appointments');
            break;
          case 'appointments':
            router.push('/settings');
            break;
          case 'settings':
            // Already at last screen
            break;
        }
      } else if (isSwipeRight) {
        // Swipe right - go to previous screen
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        switch (currentScreen) {
          case 'home':
            // Already at first screen
            break;
          case 'calendar':
            router.push('/home');
            break;
          case 'appointments':
            router.push('/calendar');
            break;
          case 'settings':
            router.push('/appointments');
            break;
        }
      }
    }
  };

  return (
    <PanGestureHandler
      onHandlerStateChange={handleSwipeGesture}
      activeOffsetX={[-10, 10]}
      failOffsetY={[-20, 20]}
    >
      <Animated.View style={{ flex: 1, transform: [{ translateX }] }}>
        {children}
      </Animated.View>
    </PanGestureHandler>
  );
}
