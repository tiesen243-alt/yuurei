// oxlint-disable typescript/no-var-requires typescript/no-require-imports node/global-require
import '@/globals.css'

import {
  Geist_400Regular,
  Geist_500Medium,
  Geist_700Bold,
  Geist_900Black,
  useFonts,
} from '@expo-google-fonts/geist'
import { ThemeProvider, SplashScreen } from 'expo-router'
import { NativeTabs } from 'expo-router/native-tabs'
import { LucideProvider } from 'lucide-react-native'
import { useEffect } from 'react'
import { StatusBar } from 'react-native'
import { Uniwind } from 'uniwind'

import { PortalHost, PortalProvider } from '@/components/ui/portal'
import { Toaster } from '@/components/ui/toast'
import { useAppTheme } from '@/hooks/use-app-theme'
import { getTheme } from '@/lib/secure-store'

void SplashScreen.preventAutoHideAsync()

function App() {
  const { colors } = useAppTheme()

  return (
    <NativeTabs
      backgroundColor={colors.card}
      iconColor={{
        default: colors.text,
        selected: colors.primary,
      }}
      labelStyle={{
        default: { color: colors.text },
        selected: { color: colors.primary },
      }}

      rippleColor={`${colors.primary}33`}
      indicatorColor={`${colors.primary}33`}
      labelVisibilityMode='unlabeled'

      activityEnabled
    >
      <NativeTabs.Trigger name='index'>
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@assets/tab-icons/house.png')}
          renderingMode='template'
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name='components'>
        <NativeTabs.Trigger.Label>Components</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@assets/tab-icons/component.png')}
          renderingMode='template'
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name='settings'>
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@assets/tab-icons/settings.png')}
          renderingMode='template'
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  )
}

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
      <PortalProvider>
        <LucideProvider color={theme.colors.text} size={16}>
          <App />

          <Toaster />
        </LucideProvider>

        <PortalHost />
      </PortalProvider>

      <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />
    </ThemeProvider>
  )
}
