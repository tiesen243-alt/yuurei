import '@/globals.css'

import {
  Geist_400Regular,
  Geist_500Medium,
  Geist_700Bold,
  Geist_900Black,
  useFonts,
} from '@expo-google-fonts/geist'
import { ThemeProvider, SplashScreen } from 'expo-router'
import { LucideProvider } from 'lucide-react-native'
import { useEffect } from 'react'
import { StatusBar } from 'react-native'

import AppTabs from '@/components/app-tabs'
import { useAppTheme } from '@/hooks/use-app-theme'

void SplashScreen.preventAutoHideAsync()

export default function Root() {
  const theme = useAppTheme()
  const [loaded, error] = useFonts({
    Geist_400Regular,
    Geist_500Medium,
    Geist_700Bold,
    Geist_900Black,
  })

  useEffect(() => {
    if (loaded || error) void SplashScreen.hideAsync()
  }, [error, loaded])
  if (!loaded && !error) return null

  return (
    <ThemeProvider value={theme}>
      <LucideProvider color={theme.colors.text} size={16}>
        <AppTabs />

        <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />
      </LucideProvider>
    </ThemeProvider>
  )
}
