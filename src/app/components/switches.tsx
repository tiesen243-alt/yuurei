import * as React from 'react'

import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Switch } from '@/components/ui/switch'
import { Typography } from '@/components/ui/typography'

export default function SwitchesScreen() {
  const [wifiEnabled, setWifiEnabled] = React.useState(true)
  const [bluetoothEnabled, setBluetoothEnabled] = React.useState(false)
  const [quietMode, setQuietMode] = React.useState(false)

  return (
    <Showcase
      title='Switches'
      description='Control settings that take effect immediately, with a clear visual distinction between on and off states.'
    >
      <ShowcaseSection
        title='Connectivity'
        description='Switches work well for independent settings.'
      >
        <Switch
          label='Wi-Fi'
          description='Connect to available networks.'
          value={wifiEnabled}
          onValueChange={setWifiEnabled}
        />
        <Switch
          label='Bluetooth'
          description='Allow nearby devices to connect.'
          value={bluetoothEnabled}
          onValueChange={setBluetoothEnabled}
        />
        <Typography variant='labelSmall' className='text-muted-foreground'>
          Wi-Fi {wifiEnabled ? 'enabled' : 'disabled'} · Bluetooth{' '}
          {bluetoothEnabled ? 'enabled' : 'disabled'}
        </Typography>
      </ShowcaseSection>

      <ShowcaseSection
        title='Notification preferences'
        description='Give each preference enough context to make its effect clear.'
      >
        <Switch
          label='Quiet mode'
          description='Pause non-essential notifications.'
          value={quietMode}
          onValueChange={setQuietMode}
        />
      </ShowcaseSection>

      <ShowcaseSection
        title='Disabled'
        description='A disabled switch communicates a setting that cannot currently be changed.'
      >
        <Switch label='Location services' defaultValue disabled />
        <Switch label='Airplane mode' disabled />
      </ShowcaseSection>
    </Showcase>
  )
}
