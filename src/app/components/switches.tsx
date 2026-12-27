import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Switch } from '@/components/ui/switch'

export default function SwitchesScreen() {
  return (
    <Showcase
      title='Switches'
      description='Toggle standalone settings that take effect immediately.'
    >
      <ShowcaseSection title='On and off'>
        <Switch
          label='Wi-Fi'
          description='Connect to available networks.'
          defaultValue
        />
        <Switch
          label='Bluetooth'
          description='Allow nearby devices to connect.'
        />
      </ShowcaseSection>

      <ShowcaseSection title='Disabled'>
        <Switch label='Location services' defaultValue disabled />
        <Switch label='Airplane mode' disabled />
      </ShowcaseSection>
    </Showcase>
  )
}
