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

const BUTTON_SIZES = {
  xs: 'Extra Small',
  sm: 'Small',
  md: 'Medium',
  lg: 'Large',
  xl: 'Extra Large',
} as const

export default function ButtonsScreen() {
  return (
    <Showcase
      title='Buttons'
      description='M3 Expressive button color, size, shape, and icon options.'
    >
      <ShowcaseSection title='Color styles'>
        <View className='gap-3'>
          {BUTTON_VARIANTS.map((variant) => (
            <View
              key={variant}
              className='flex-row flex-wrap items-center gap-3'
            >
              <Typography
                variant='labelMedium'
                className='w-24 text-muted-foreground'
              >
                {variant}
              </Typography>
              <Button variant={variant}>{variant}</Button>
              <Button variant={variant} disabled>
                {variant}
              </Button>
            </View>
          ))}
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Sizes'>
        <View className='gap-3'>
          {(Object.keys(BUTTON_SIZES) as (keyof typeof BUTTON_SIZES)[]).map(
            (size) => (
              <View key={size} className='flex-row items-center gap-4'>
                <Typography
                  variant='labelMedium'
                  className='w-20 text-muted-foreground'
                >
                  {BUTTON_SIZES[size]}
                </Typography>
                <Button size={size} variant='filled'>
                  {BUTTON_SIZES[size]}
                </Button>
              </View>
            )
          )}
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Shapes'>
        <View className='flex-row flex-wrap items-center gap-3'>
          <Button shape='round' variant='filled'>
            Round
          </Button>
          <Button shape='square' variant='filled'>
            Square
          </Button>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Icons'>
        <View className='flex-row flex-wrap items-center gap-3'>
          <Button variant='filled'>
            <ArrowLeftIcon />
            <Typography>Previous</Typography>
          </Button>
          <Button variant='outlined'>
            <Typography>Next</Typography>
            <ArrowRightIcon />
          </Button>
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
