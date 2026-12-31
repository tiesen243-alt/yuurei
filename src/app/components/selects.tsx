import * as React from 'react'
import { View } from 'react-native'

import { Showcase, ShowcaseSection } from '@/components/showcase'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Typography } from '@/components/ui/typography'

const FRUITS = {
  apple: 'Apple',
  banana: 'Banana',
  orange: 'Orange',
  grape: 'Grape',
  mango: 'Mango',
}

const FRAMEWORKS = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'angular', label: 'Angular' },
]

export default function SelectsScreen() {
  const [singleValue, setSingleValue] = React.useState('apple')
  const [multipleValue, setMultipleValue] = React.useState<string[]>([
    'apple',
    'orange',
  ])
  const [controlledValue, setControlledValue] = React.useState('react')
  const [requiredValue, setRequiredValue] = React.useState('')

  return (
    <Showcase
      title='Selects'
      description='Save space with a selection surface that opens only when someone needs to make a choice.'
    >
      <ShowcaseSection
        title='Single selection'
        description='Choose one value from a predefined set.'
      >
        <Select
          value={singleValue}
          onValueChange={setSingleValue}
          options={FRUITS}
        >
          <SelectTrigger>
            <SelectValue placeholder='Choose a fruit' />
          </SelectTrigger>
          <SelectContent title='Choose a fruit'>
            {Object.entries(FRUITS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                <Typography>{label}</Typography>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Typography variant='labelSmall' className='text-muted-foreground'>
          Selected: {singleValue}
        </Typography>
      </ShowcaseSection>

      <ShowcaseSection
        title='Multiple selection'
        description='Select more than one value and review the result in the trigger.'
      >
        <Select
          type='multiple'
          value={multipleValue}
          onValueChange={setMultipleValue}
          options={FRUITS}
        >
          <SelectTrigger>
            <SelectValue placeholder='Choose fruits' />
          </SelectTrigger>
          <SelectContent title='Choose fruits'>
            {Object.entries(FRUITS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                <Typography>{label}</Typography>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </ShowcaseSection>

      <ShowcaseSection
        title='Grouped options'
        description='Use labels and separators to organize longer option lists.'
      >
        <Select options={FRUITS}>
          <SelectTrigger>
            <SelectValue placeholder='Choose a category' />
          </SelectTrigger>
          <SelectContent title='Choose a category'>
            <SelectGroup className='gap-1'>
              <SelectLabel variant='labelMedium'>Fruits</SelectLabel>
              <SelectItem value='apple'>
                <Typography>Apple</Typography>
              </SelectItem>
              <SelectItem value='banana'>
                <Typography>Banana</Typography>
              </SelectItem>
              <SelectItem value='orange'>
                <Typography>Orange</Typography>
              </SelectItem>
            </SelectGroup>

            <SelectSeparator />

            <SelectGroup className='gap-1'>
              <SelectLabel variant='labelMedium'>Vegetables</SelectLabel>
              <SelectItem value='carrot'>
                <Typography>Carrot</Typography>
              </SelectItem>
              <SelectItem value='broccoli'>
                <Typography>Broccoli</Typography>
              </SelectItem>
              <SelectItem value='spinach'>
                <Typography>Spinach</Typography>
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </ShowcaseSection>

      <ShowcaseSection
        title='Controlled value'
        description='The selected option can be managed by the parent screen.'
      >
        <View className='gap-2'>
          <Select
            value={controlledValue}
            onValueChange={setControlledValue}
            options={FRAMEWORKS}
          >
            <SelectTrigger>
              <SelectValue placeholder='Choose a framework' />
            </SelectTrigger>
            <SelectContent title='Choose a framework'>
              {FRAMEWORKS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <Typography>{option.label}</Typography>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Typography variant='labelSmall' className='text-muted-foreground'>
            Value: {controlledValue}
          </Typography>
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Default value'
        description='Initialize the component without controlling it from the parent.'
      >
        <Select defaultValue='banana' options={FRUITS}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent title='Choose a fruit'>
            {Object.entries(FRUITS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                <Typography>{label}</Typography>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </ShowcaseSection>
      <ShowcaseSection
        title='Supporting text'
        description='Add a short hint below the trigger without marking the field as invalid.'
      >
        <Select
          options={FRUITS}
          supportingText='Choose the fruit you would like to add.'
        >
          <SelectTrigger>
            <SelectValue placeholder='Choose a fruit' />
          </SelectTrigger>
          <SelectContent title='Choose a fruit'>
            {Object.entries(FRUITS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                <Typography>{label}</Typography>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </ShowcaseSection>

      <ShowcaseSection
        title='Validation state'
        description='The error message and trigger styling are controlled by the errorMessage prop.'
      >
        <Select
          value={requiredValue}
          onValueChange={setRequiredValue}
          options={FRUITS}
          errorMessage={
            requiredValue ? undefined : 'Choose a fruit to continue.'
          }
        >
          <SelectTrigger>
            <SelectValue placeholder='Choose a fruit' />
          </SelectTrigger>
          <SelectContent title='Choose a fruit'>
            {Object.entries(FRUITS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                <Typography>{label}</Typography>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </ShowcaseSection>
    </Showcase>
  )
}
