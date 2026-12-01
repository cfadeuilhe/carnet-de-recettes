import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';

import { ACCENT } from '@/constants/theme';
import { DatabaseGate } from '@/db/DatabaseGate';

export default function RootLayout() {
  const scheme = useColorScheme();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const theme = { ...base, colors: { ...base.colors, primary: ACCENT } };

  return (
    <ThemeProvider value={theme}>
      <DatabaseGate>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="recipe/[id]" options={{ title: '', headerBackTitle: 'Retour' }} />
        </Stack>
      </DatabaseGate>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
