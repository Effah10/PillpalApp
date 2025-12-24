export const Theme = {
  colors: {
    primary: '#2E7D32', // Green accent color from reference design
    secondary: '#5856D6',
    background: '#FFFFFF',
    backgroundWarm: '#FFF8F0', // Warm background for home screen
    surface: '#F2F2F7', // Light ash background
    surfaceLight: '#F5F5F5', // Lighter ash for cards
    text: '#000000',
    textSecondary: '#8E8E93',
    border: '#C6C6C8',
    borderLight: '#E0E0E0',
    success: '#2E7D32', // Green for success states
    warning: '#FF9500',
    error: '#FF3B30',
    accent: '#2E7D32', // Green accent for highlights
    white: '#FFFFFF',
    // Calendar specific colors
    calendarToday: '#2E7D32',
    calendarSelected: '#4CAF50',
    calendarMissed: '#FF3B30',
    calendarCompleted: '#2E7D32',
    calendarUpcoming: '#FFB74D',
  },
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: 'bold',
      lineHeight: 40,
    },
    h2: {
      fontSize: 28,
      fontWeight: '600',
      lineHeight: 36,
    },
    h3: {
      fontSize: 24,
      fontWeight: '600',
      lineHeight: 32,
    },
    h4: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 28,
    },
    body: {
      fontSize: 18,
      fontWeight: 'normal',
      lineHeight: 24,
    },
    bodyLarge: {
      fontSize: 20,
      fontWeight: 'normal',
      lineHeight: 28,
    },
    caption: {
      fontSize: 16,
      fontWeight: 'normal',
      lineHeight: 20,
    },
    captionLarge: {
      fontSize: 18,
      fontWeight: 'normal',
      lineHeight: 24,
    },
    button: {
      fontSize: 18,
      fontWeight: '600',
      lineHeight: 24,
    },
    buttonLarge: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 28,
    },
    // Large fonts for elderly users
    large: {
      fontSize: 22,
      fontWeight: 'normal',
      lineHeight: 30,
    },
    largeBold: {
      fontSize: 22,
      fontWeight: 'bold',
      lineHeight: 30,
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 28, // For pill-like cards
    round: 50,
  },
  shadows: {
    small: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.18,
      shadowRadius: 1.0,
      elevation: 1,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
    large: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.30,
      shadowRadius: 4.65,
      elevation: 8,
    },
  },
};
