import { Stack } from 'expo-router';
import { PaperProvider, MD3LightTheme } from 'react-native-paper';

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    // Cor principal do texto (Títulos e textos importantes)
    onSurface: '#1C1B1F', 
    // Cor de textos secundários (Subtítulos e descrições)
    onSurfaceVariant: '#313033', 
    // Cor de fundo dos inputs (para não ficarem pretos)
    surfaceVariant: '#FFFFFF',
  },
};

export default function RootLayout() {
  return (
    <PaperProvider theme={theme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </PaperProvider>
  );
}