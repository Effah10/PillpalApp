import { SwipeNavigationWrapper } from '@/components/SwipeNavigationWrapper';
import { HomeScreen } from '@/screens';
import React from 'react';

export default function HomeTab() {
  return (
    <SwipeNavigationWrapper currentScreen="home">
      <HomeScreen />
    </SwipeNavigationWrapper>
  );
}
