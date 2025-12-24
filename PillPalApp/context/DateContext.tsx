import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

// Types
export interface DateState {
  selectedDate: Date;
  currentDate: Date;
  viewMode: 'day' | 'week' | 'month';
}

interface DateContextType {
  dateState: DateState;
  setSelectedDate: (date: Date) => void;
  setViewMode: (mode: 'day' | 'week' | 'month') => void;
  goToToday: () => void;
  goToPreviousDay: () => void;
  goToNextDay: () => void;
  goToPreviousWeek: () => void;
  goToNextWeek: () => void;
  goToPreviousMonth: () => void;
  goToNextMonth: () => void;
  isToday: (date: Date) => boolean;
  formatDate: (date: Date, format?: 'short' | 'long' | 'iso') => string;
  getDateString: (date: Date) => string; // Returns YYYY-MM-DD format
}

// Initial state
const initialState: DateState = {
  selectedDate: new Date(),
  currentDate: new Date(),
  viewMode: 'day',
};

// Context
const DateContext = createContext<DateContextType | undefined>(undefined);

// Provider component
export function DateProvider({ children }: { children: ReactNode }) {
  const [dateState, setDateState] = useState<DateState>(initialState);

  // Update current date every minute to keep it accurate
  useEffect(() => {
    const interval = setInterval(() => {
      setDateState(prev => ({
        ...prev,
        currentDate: new Date(),
      }));
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const setSelectedDate = (date: Date) => {
    setDateState(prev => ({
      ...prev,
      selectedDate: date,
    }));
  };

  const setViewMode = (mode: 'day' | 'week' | 'month') => {
    setDateState(prev => ({
      ...prev,
      viewMode: mode,
    }));
  };

  const goToToday = () => {
    const today = new Date();
    setDateState(prev => ({
      ...prev,
      selectedDate: today,
      currentDate: today,
    }));
  };

  const goToPreviousDay = () => {
    const newDate = new Date(dateState.selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    setSelectedDate(newDate);
  };

  const goToNextDay = () => {
    const newDate = new Date(dateState.selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    setSelectedDate(newDate);
  };

  const goToPreviousWeek = () => {
    const newDate = new Date(dateState.selectedDate);
    newDate.setDate(newDate.getDate() - 7);
    setSelectedDate(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(dateState.selectedDate);
    newDate.setDate(newDate.getDate() + 7);
    setSelectedDate(newDate);
  };

  const goToPreviousMonth = () => {
    const newDate = new Date(dateState.selectedDate);
    newDate.setMonth(newDate.getMonth() - 1);
    setSelectedDate(newDate);
  };

  const goToNextMonth = () => {
    const newDate = new Date(dateState.selectedDate);
    newDate.setMonth(newDate.getMonth() + 1);
    setSelectedDate(newDate);
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const formatDate = (date: Date, format: 'short' | 'long' | 'iso' = 'short') => {
    switch (format) {
      case 'short':
        return date.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        });
      case 'long':
        return date.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        });
      case 'iso':
        return date.toISOString();
      default:
        return date.toLocaleDateString();
    }
  };

  const getDateString = (date: Date) => {
    return date.toISOString().split('T')[0]; // Returns YYYY-MM-DD format
  };

  const value: DateContextType = {
    dateState,
    setSelectedDate,
    setViewMode,
    goToToday,
    goToPreviousDay,
    goToNextDay,
    goToPreviousWeek,
    goToNextWeek,
    goToPreviousMonth,
    goToNextMonth,
    isToday,
    formatDate,
    getDateString,
  };

  return <DateContext.Provider value={value}>{children}</DateContext.Provider>;
}

// Hook to use the context
export function useDate() {
  const context = useContext(DateContext);
  if (context === undefined) {
    throw new Error('useDate must be used within a DateProvider');
  }
  return context;
}
