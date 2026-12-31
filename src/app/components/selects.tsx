import * as React from 'react'
import { View } from 'react-native'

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
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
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

export default function SelectScreen() {
  const [singleValue, setSingleValue] = React.useState('apple')
  const [multipleValue, setMultipleValue] = React.useState<string[]>([
    'apple',
    'orange',
  ])
  const [controlledValue, setControlledValue] = React.useState('react')

  return (
    <Showcase
      title='Select'
      description='Selection controls for choosing one or multiple options.'
    >
      <ShowcaseSection title='Single selection'>
        <Select
          value={singleValue}
          onValueChange={setSingleValue}
          options={FRUITS}
        >
          <SelectTrigger>
            <SelectValue placeholder='Choose a fruit' />
          </SelectTrigger>

          <SelectContent>
            {Object.entries(FRUITS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                <Typography>{label}</Typography>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </ShowcaseSection>

      <ShowcaseSection title='Multiple selection'>
        <Select
          type='multiple'
          value={multipleValue}
          onValueChange={setMultipleValue}
          options={FRUITS}
        >
          <SelectTrigger>
            <SelectValue placeholder='Choose fruits' />
          </SelectTrigger>

          <SelectContent>
            {Object.entries(FRUITS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                <Typography>{label}</Typography>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </ShowcaseSection>

      <ShowcaseSection title='Placeholder'>
        <Select options={FRUITS}>
          <SelectTrigger>
            <SelectValue placeholder='Select your favorite fruit' />
          </SelectTrigger>

          <SelectContent>
            {Object.entries(FRUITS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                <Typography>{label}</Typography>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </ShowcaseSection>

      <ShowcaseSection title='Controlled value'>
        <View className='gap-2'>
          <Select
            value={controlledValue}
            onValueChange={setControlledValue}
            options={FRAMEWORKS}
          >
            <SelectTrigger>
              <SelectValue placeholder='Choose a framework' />
            </SelectTrigger>

            <SelectContent>
              {FRAMEWORKS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <Typography>{option.label}</Typography>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Typography variant='bodySmall' className='text-muted-foreground'>
            Value: {controlledValue}
          </Typography>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Groups'>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder='Choose a category' />
          </SelectTrigger>

          <SelectContent>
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

      <ShowcaseSection title='Default value'>
        <Select defaultValue='banana' options={FRUITS}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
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
