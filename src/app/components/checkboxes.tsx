import * as React from 'react'
import { View } from 'react-native'

import { Checkbox } from '@/components/ui/checkbox'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Typography } from '@/components/ui/typography'

export default function CheckboxesScreen() {
  const [selected, setSelected] = React.useState(true)
  const [reviewed, setReviewed] = React.useState(false)

  return (
    <Showcase
      title='Checkboxes'
      description='Allow people to select multiple options or track completion within a group.'
    >
      <ShowcaseSection
        title='Task list'
        description='A checkbox can represent a completed step with supporting context.'
      >
        <View className='gap-1'>
          <Checkbox
            label='Review onboarding flow'
            description='Check the final copy and transitions.'
            value={selected}
            onValueChange={setSelected}
          />
          <Checkbox
            label='Prepare release notes'
            description='Summarize the latest product changes.'
            value={reviewed}
            onValueChange={setReviewed}
          />
        </View>
        <Typography variant='labelSmall' className='text-muted-foreground'>
          {Number(selected) + Number(reviewed)} of 2 tasks completed
        </Typography>
      </ShowcaseSection>

      <ShowcaseSection
        title='Indeterminate'
        description='Use a mixed state when a parent group contains a partial selection.'
      >
        <Checkbox
          label='Select all files'
          description='Some files in this folder are selected.'
          indeterminate
        />
      </ShowcaseSection>

      <ShowcaseSection
        title='Disabled'
        description='Disabled controls remain visible while communicating that they cannot be changed.'
      >
        <Checkbox label='Unavailable option' disabled />
        <Checkbox label='Required policy' defaultValue disabled />
      </ShowcaseSection>
    </Showcase>
  )
}
