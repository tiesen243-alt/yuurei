import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'

export default function RadioGroupsScreen() {
  return (
    <Showcase
      title='Radio groups'
      description='Choose one option from a short, visible set.'
    >
      <ShowcaseSection title='Delivery method'>
        <RadioGroup
          accessibilityLabel='Delivery method'
          className='gap-1'
          defaultValue='standard'
        >
          <RadioGroupItem
            value='standard'
            label='Standard delivery'
            description='Arrives in 3–5 business days'
          />
          <RadioGroupItem
            value='express'
            label='Express delivery'
            description='Arrives tomorrow'
          />
          <RadioGroupItem
            value='pickup'
            label='Pick up in store'
            description='Ready later today'
          />
          <RadioGroupItem
            value='unavailable'
            label='Courier delivery'
            description='Currently unavailable'
            disabled
          />
        </RadioGroup>
      </ShowcaseSection>

      <ShowcaseSection title='Disabled group'>
        <RadioGroup
          accessibilityLabel='Saved notification preference'
          className='gap-1'
          defaultValue='email'
          disabled
        >
          <RadioGroupItem value='email' label='Email notifications' />
          <RadioGroupItem value='push' label='Push notifications' />
        </RadioGroup>
      </ShowcaseSection>
    </Showcase>
  )
}
