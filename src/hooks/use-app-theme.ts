import type { Theme } from 'expo-router'

import { DefaultTheme } from 'expo-router'
import { useCSSVariable, useUniwind } from 'uniwind'

export function useAppTheme() {
  const { theme } = useUniwind()
  const [background, text, primary, card, notification, border] =
    useCSSVariable([
      '--color-background',
      '--color-foreground',
      '--color-primary',
      '--color-card',
      '--color-popover',
      '--color-border',
    ]) as [string, string, string, string, string, string]

  return {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background,
      text,
      primary,
      card,
      notification,
      border,
    },
    fonts: {
      ...DefaultTheme.fonts,
    },
    dark: theme === 'dark',
  } satisfies Theme
}
