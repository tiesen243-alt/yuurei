import { View } from 'react-native'

import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Typography } from '@/components/ui/typography'

const TYPOGRAPHY_ROLES = [
  'displayLarge',
  'displayMedium',
  'displaySmall',
  'headlineLarge',
  'headlineMedium',
  'headlineSmall',
  'titleLarge',
  'titleMedium',
  'titleSmall',
  'bodyLarge',
  'bodyMedium',
  'bodySmall',
  'labelLarge',
  'labelMedium',
  'labelSmall',
] as const

export default function TypographyScreen() {
  return (
    <Showcase
      title='Typography'
      description='Material 3 Expressive type scale.'
    >
      <ShowcaseSection title='Type scale'>
        <View className='gap-4'>
          {TYPOGRAPHY_ROLES.map((variant) => (
            <View key={variant} className='gap-2'>
              <Typography
                variant='labelSmall'
                className='text-muted-foreground'
              >
                {variant}
              </Typography>
              <Typography variant={variant}>The quick brown fox</Typography>
            </View>
          ))}
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
