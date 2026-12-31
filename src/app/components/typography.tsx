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

const DISPLAY_ROLES = TYPOGRAPHY_ROLES.slice(0, 3)
const HEADLINE_ROLES = TYPOGRAPHY_ROLES.slice(3, 6)
const TITLE_ROLES = TYPOGRAPHY_ROLES.slice(6, 9)
const BODY_ROLES = TYPOGRAPHY_ROLES.slice(9, 12)
const LABEL_ROLES = TYPOGRAPHY_ROLES.slice(12)

function TypeSamples({ roles }: Readonly<{ roles: readonly string[] }>) {
  return (
    <View className='gap-4'>
      {roles.map((variant) => (
        <View key={variant} className='gap-1'>
          <Typography
            variant='labelSmall'
            className='tracking-widest text-muted-foreground'
          >
            {variant}
          </Typography>
          <Typography variant={variant as (typeof TYPOGRAPHY_ROLES)[number]}>
            The quick brown fox
          </Typography>
        </View>
      ))}
    </View>
  )
}

export default function TypographyScreen() {
  return (
    <Showcase
      title='Typography'
      description='Use a consistent type scale to establish hierarchy, readability, and expressive emphasis.'
    >
      <ShowcaseSection
        title='Display'
        description='Large display styles create a strong opening statement.'
      >
        <TypeSamples roles={DISPLAY_ROLES} />
      </ShowcaseSection>

      <ShowcaseSection
        title='Headlines'
        description='Headlines establish hierarchy between major sections.'
      >
        <TypeSamples roles={HEADLINE_ROLES} />
      </ShowcaseSection>

      <ShowcaseSection
        title='Titles'
        description='Title styles label cards, groups, and compact content.'
      >
        <TypeSamples roles={TITLE_ROLES} />
      </ShowcaseSection>

      <ShowcaseSection
        title='Body'
        description='Body styles carry the main information in a screen.'
      >
        <TypeSamples roles={BODY_ROLES} />
      </ShowcaseSection>

      <ShowcaseSection
        title='Labels'
        description='Labels support controls, captions, and short metadata.'
      >
        <TypeSamples roles={LABEL_ROLES} />
      </ShowcaseSection>
    </Showcase>
  )
}
