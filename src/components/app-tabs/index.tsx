import { NativeTabs } from 'expo-router/native-tabs'

import { useAppTheme } from '@/hooks/use-app-theme'

export default function AppTabs() {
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
      indicatorColor={`${colors.text}33`}
      labelVisibilityMode='unlabeled'

      activityEnabled
    >
      <NativeTabs.Trigger name='index'>
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf='house' md='home' />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name='components'>
        <NativeTabs.Trigger.Label>Components</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf='square.grid.2x2' md='widgets' />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name='settings'>
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf='gear' md='settings' />
      </NativeTabs.Trigger>
    </NativeTabs>
  )
}
