import * as React from 'react'

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Typography } from '@/components/ui/typography'

export default function RadioGroupsScreen() {
  const [delivery, setDelivery] = React.useState('standard')

  return (
    <Showcase
      title='Radio groups'
      description='Present a small set of mutually exclusive options with clear labels and supporting details.'
    >
      <ShowcaseSection
        title='Delivery method'
        description='Only one option can be selected at a time.'
      >
        <RadioGroup
          accessibilityLabel='Delivery method'
          className='gap-1'
          value={delivery}
          onValueChange={setDelivery}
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
        <Typography variant='labelSmall' className='text-muted-foreground'>
          Selected: {delivery}
        </Typography>
      </ShowcaseSection>

      <ShowcaseSection
        title='Compact options'
        description='Short labels work well for simple preferences.'
      >
        <RadioGroup accessibilityLabel='Appearance' defaultValue='system'>
          <RadioGroupItem value='light' label='Light' />
          <RadioGroupItem value='dark' label='Dark' />
          <RadioGroupItem value='system' label='System default' />
        </RadioGroup>
      </ShowcaseSection>

      <ShowcaseSection
        title='Disabled group'
        description='A disabled group communicates a read-only selection.'
      >
        <RadioGroup
          accessibilityLabel='Saved notification preference'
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
