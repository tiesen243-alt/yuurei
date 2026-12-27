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
import { Uniwind } from 'uniwind'

import AppTabs from '@/components/app-tabs'
import { useAppTheme } from '@/hooks/use-app-theme'
import { getTheme } from '@/lib/secure-store'

void SplashScreen.preventAutoHideAsync()

export default function Root() {
  const theme = useAppTheme()
  const [fontLoaded, fontError] = useFonts({
    Geist_400Regular,
    Geist_500Medium,
    Geist_700Bold,
    Geist_900Black,
  })

  useEffect(() => {
    void (async () => {
      if (!fontLoaded && fontError) return
      const colorscheme = await getTheme()
      Uniwind.setTheme(colorscheme)

      await SplashScreen.hideAsync()
    })()
  }, [fontError, fontLoaded])
  if (!fontLoaded && !fontError) return null

  return (
    <ThemeProvider value={theme}>
      <LucideProvider color={theme.colors.text} size={16}>
        <AppTabs />

        <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />
      </LucideProvider>
    </ThemeProvider>
  )
}
