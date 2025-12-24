import { SwipeNavigationWrapper } from '@/components/SwipeNavigationWrapper';
import { AppointmentsScreen } from '@/screens';
import React from 'react';

export default function AppointmentsTab() {
  return (
    <SwipeNavigationWrapper currentScreen="appointments">
      <AppointmentsScreen />
    </SwipeNavigationWrapper>
  );
}
