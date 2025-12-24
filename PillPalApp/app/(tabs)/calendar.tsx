import { SwipeNavigationWrapper } from '@/components/SwipeNavigationWrapper';
import { CalendarScreen } from '@/screens';
import React from 'react';

export default function CalendarTab() {
  return (
    <SwipeNavigationWrapper currentScreen="calendar">
      <CalendarScreen />
    </SwipeNavigationWrapper>
  );
}
