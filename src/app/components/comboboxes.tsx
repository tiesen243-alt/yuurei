import { Combobox } from '@/components/ui/combobox'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'

const NOTIFICATION_OPTIONS = [
  { label: 'All activity', value: 'all' },
  { label: 'Mentions only', value: 'mentions' },
  { label: 'Nothing', value: 'none' },
] as const

const TIMEZONE_OPTIONS = [
  { label: 'Pacific Time', value: 'pt' },
  { label: 'Central Time', value: 'ct' },
  { label: 'Eastern Time', value: 'et' },
  { label: 'Mountain Time', value: 'mt', disabled: true },
] as const

export default function ComboboxesScreen() {
  return (
    <Showcase
      title='Comboboxes'
      description='Choose one option from an exposed dropdown menu.'
    >
      <ShowcaseSection title='Selection'>
        <Combobox
          label='Notifications'
          placeholder='Choose a preference'
          options={NOTIFICATION_OPTIONS}
          defaultValue='mentions'
          supportingText='Choose which updates you want to receive.'
        />
        <Combobox
          label='Time zone'
          placeholder='Select a time zone'
          options={TIMEZONE_OPTIONS}
        />
      </ShowcaseSection>

      <ShowcaseSection title='Error and disabled states'>
        <Combobox
          label='Required selection'
          placeholder='Choose an option'
          options={NOTIFICATION_OPTIONS}
          errorMessage='Select a notification preference.'
        />
        <Combobox
          label='Account role'
          options={NOTIFICATION_OPTIONS}
          defaultValue='all'
          disabled
        />
      </ShowcaseSection>
    </Showcase>
  )
}
