import { SwipeNavigationWrapper } from '@/components/SwipeNavigationWrapper';
import { SettingsScreen } from '@/screens';
import React from 'react';

export default function SettingsTab() {
  return (
    <SwipeNavigationWrapper currentScreen="settings">
      <SettingsScreen />
    </SwipeNavigationWrapper>
  );
}
