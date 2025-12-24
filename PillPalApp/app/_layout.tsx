import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BiometricProvider } from '@/context/BiometricContext';
import { DataProvider } from '@/context/DataContext';
import { DateProvider } from '@/context/DateContext';
import { FontSizeProvider } from '@/context/FontSizeContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { NotificationProvider } from '@/context/NotificationContext';
import { TutorialProvider } from '@/context/TutorialContext';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <BiometricProvider>
          <DataProvider>
            <NotificationProvider>
              <DateProvider>
                <LanguageProvider>
                  <FontSizeProvider>
                    <TutorialProvider>
                      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
                      <Stack>
                        <Stack.Screen name="index" options={{ headerShown: false }} />
                        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                        <Stack.Screen name="activity" options={{ headerShown: false }} />
                        <Stack.Screen name="add" options={{ headerShown: false }} />
                        <Stack.Screen name="add-medication" options={{ headerShown: false }} />
                        <Stack.Screen name="add-appointment" options={{ headerShown: false }} />
                        <Stack.Screen name="profile-edit" options={{ headerShown: false }} />
                        <Stack.Screen name="+not-found" />
                      </Stack>
                      <StatusBar style="dark" backgroundColor="#FFF8F0" />
                      </ThemeProvider>
                    </TutorialProvider>
                  </FontSizeProvider>
                </LanguageProvider>
              </DateProvider>
            </NotificationProvider>
          </DataProvider>
        </BiometricProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
