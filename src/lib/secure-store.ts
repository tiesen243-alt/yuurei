import type { ThemeName } from 'uniwind'

import * as SecureStore from 'expo-secure-store'

import { THEME_KEY } from '@/lib/constants'

const options = (group: string) => ({
  keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  accessGroup: group,
})

export const getTheme = async (): Promise<ThemeName | 'system'> => {
  try {
    const theme = await SecureStore.getItemAsync(THEME_KEY, options('config'))
    // @ts-expect-error - Duuno
    return theme ?? 'system'
  } catch {
    return 'light'
  }
}

export const setTheme = async (theme: ThemeName | 'system'): Promise<void> => {
  try {
    await SecureStore.setItemAsync(THEME_KEY, theme, options('config'))
  } catch {
    // noop
  }
}
