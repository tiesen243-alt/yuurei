import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react-native'
import { View } from 'react-native'

import { Button } from '@/components/ui/button'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Typography } from '@/components/ui/typography'

const BUTTON_VARIANTS = [
  'elevated',
  'filled',
  'tonal',
  'outlined',
  'text',
] as const

const BUTTON_SIZES = [
  { size: 'xs', label: 'Extra small' },
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
  { size: 'xl', label: 'Extra large' },
] as const

export default function ButtonsScreen() {
  return (
    <Showcase
      title='Buttons'
      description='Make actions clear with expressive color, shape, and size variations.'
    >
      <ShowcaseSection
        title='Color styles'
        description='Choose the visual emphasis based on the importance of the action.'
      >
        <View className='gap-3'>
          {BUTTON_VARIANTS.map((variant) => (
            <View
              key={variant}
              className='flex-row flex-wrap items-center gap-3'
            >
              <Typography
                variant='labelMedium'
                className='w-20 text-muted-foreground'
              >
                {variant}
              </Typography>
              <Button variant={variant}>{variant}</Button>
              <Button variant={variant} disabled>
                Disabled
              </Button>
            </View>
          ))}
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Sizes'
        description='Larger actions create a stronger visual anchor.'
      >
        <View className='gap-3'>
          {BUTTON_SIZES.map(({ size, label }) => (
            <View key={size} className='flex-row items-center gap-4'>
              <Typography
                variant='labelMedium'
                className='w-24 text-muted-foreground'
              >
                {label}
              </Typography>
              <Button size={size} variant='filled'>
                Continue
              </Button>
            </View>
          ))}
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Shapes'
        description='Round shapes suit most actions; square shapes create a more compact silhouette.'
      >
        <View className='flex-row flex-wrap items-center gap-3'>
          <Button shape='round' variant='filled'>
            Round
          </Button>
          <Button shape='square' variant='filled'>
            Square
          </Button>
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='With icons'
        description='Icons help communicate direction and action at a glance.'
      >
        <View className='flex-row flex-wrap items-center gap-3'>
          <Button variant='filled' startIcon={ArrowLeftIcon}>
            Previous
          </Button>
          <Button variant='outlined' endIcon={ArrowRightIcon}>
            Continue
          </Button>
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
