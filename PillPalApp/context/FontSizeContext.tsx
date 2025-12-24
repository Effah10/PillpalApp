import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export interface FontSizeOption {
  id: string;
  name: string;
  description: string;
  multiplier: number;
}

export const FONT_SIZE_OPTIONS: FontSizeOption[] = [
  { id: 'small', name: 'Small', description: 'Compact text for more content', multiplier: 0.9 },
  { id: 'medium', name: 'Medium', description: 'Standard text size (default)', multiplier: 1.0 },
  { id: 'large', name: 'Large', description: 'Larger text for better readability', multiplier: 1.2 },
];

interface FontSizeContextType {
  currentFontSize: FontSizeOption;
  setFontSize: (sizeId: string) => Promise<void>;
  getFontSize: (baseSize: number) => number;
  isLoading: boolean;
}

const FontSizeContext = createContext<FontSizeContextType | undefined>(undefined);

interface FontSizeProviderProps {
  children: ReactNode;
}

export function FontSizeProvider({ children }: FontSizeProviderProps) {
  const [currentFontSize, setCurrentFontSize] = useState<FontSizeOption>(FONT_SIZE_OPTIONS[1]); // Default to medium
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadFontSize();
  }, []);

  const loadFontSize = async () => {
    try {
      const savedFontSize = await AsyncStorage.getItem('fontSize');
      if (savedFontSize) {
        const fontSizeOption = FONT_SIZE_OPTIONS.find(option => option.id === savedFontSize);
        if (fontSizeOption) {
          setCurrentFontSize(fontSizeOption);
        }
      }
    } catch (error) {
      console.error('Error loading font size:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const setFontSize = async (sizeId: string) => {
    try {
      const fontSizeOption = FONT_SIZE_OPTIONS.find(option => option.id === sizeId);
      if (fontSizeOption) {
        setCurrentFontSize(fontSizeOption);
        await AsyncStorage.setItem('fontSize', sizeId);
      }
    } catch (error) {
      console.error('Error saving font size:', error);
    }
  };

  const getFontSize = (baseSize: number): number => {
    return Math.round(baseSize * currentFontSize.multiplier);
  };

  const value: FontSizeContextType = {
    currentFontSize,
    setFontSize,
    getFontSize,
    isLoading,
  };

  return (
    <FontSizeContext.Provider value={value}>
      {children}
    </FontSizeContext.Provider>
  );
}

export function useFontSize(): FontSizeContextType {
  const context = useContext(FontSizeContext);
  if (context === undefined) {
    // Return default values instead of throwing to prevent crashes during initialization
    console.warn('useFontSize used outside FontSizeProvider, using defaults');
    return {
      currentFontSize: FONT_SIZE_OPTIONS[1], // Default to medium
      setFontSize: async () => {},
      getFontSize: (baseSize: number) => baseSize,
      isLoading: false,
    };
  }
  return context;
}
