import Constants from 'expo-constants'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { ThemeSwitcher } from '@/components/theme-switcher'
import { Typography } from '@/components/ui/typography'

export default function SettingsScreen() {
  const insets = useSafeAreaInsets()

  return (
    <ScrollView
      className='flex-1'
      contentContainerClassName='container gap-6 py-4'
      contentContainerStyle={{ paddingTop: insets.top }}
    >
      <View className='gap-3'>
        <Typography variant='headlineSmall'>Dark Mode</Typography>
        <ThemeSwitcher />
      </View>

      <View className='gap-3'>
        <Typography variant='headlineSmall'>Version</Typography>
        <Typography>{Constants.expoConfig?.version}</Typography>
      </View>
    </ScrollView>
  )
}
