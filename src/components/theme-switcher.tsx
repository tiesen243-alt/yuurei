import type { ThemeName } from 'uniwind'

import { Uniwind, useUniwind } from 'uniwind'

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { setTheme } from '@/lib/secure-store'

export function ThemeSwitcher() {
  const { theme, hasAdaptiveThemes } = useUniwind()

  return (
    <RadioGroup
      value={hasAdaptiveThemes ? 'system' : theme}
      onValueChange={async (value) => {
        await setTheme(value as ThemeName)
        Uniwind.setTheme(value as ThemeName)
      }}
    >
      <RadioGroupItem label='On' value='dark' />
      <RadioGroupItem label='Off' value='light' />
      <RadioGroupItem label='Use device settings' value='system' />
    </RadioGroup>
  )
}
