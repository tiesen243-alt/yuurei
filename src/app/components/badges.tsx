import { CheckIcon, InfoIcon, XIcon } from 'lucide-react-native'
import { View } from 'react-native'

import { Badge } from '@/components/ui/badge'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Typography } from '@/components/ui/typography'

const BADGE_VARIANTS = ['elevated', 'outlined'] as const

export default function BadgesScreen() {
  return (
    <Showcase
      title='Badges'
      description='Material 3 Expressive badges for displaying compact status and metadata.'
    >
      <ShowcaseSection title='Variants'>
        <View className='gap-3'>
          {BADGE_VARIANTS.map((variant) => (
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

              <Badge variant={variant}>
                <Typography>{variant}</Typography>
              </Badge>
            </View>
          ))}
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='With icons'>
        <View className='flex-row flex-wrap items-center gap-3'>
          <Badge startIcon={CheckIcon}>
            <Typography>Completed</Typography>
          </Badge>

          <Badge variant='outlined' startIcon={InfoIcon}>
            <Typography>Information</Typography>
          </Badge>

          <Badge endIcon={XIcon}>
            <Typography>Failed</Typography>
          </Badge>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Custom content'>
        <View className='flex-row flex-wrap items-center gap-3'>
          <Badge>
            <Typography>New</Typography>
          </Badge>

          <Badge variant='outlined'>
            <Typography>v1.0.0</Typography>
          </Badge>

          <Badge>
            <Typography>12 items</Typography>
          </Badge>

          <Badge variant='outlined'>
            <Typography>Premium</Typography>
          </Badge>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Status'>
        <View className='flex-row flex-wrap items-center gap-3'>
          <Badge>
            <View className='-ml-2 size-2 rounded-full bg-green-500' />
            <Typography>Active</Typography>
          </Badge>

          <Badge variant='outlined'>
            <View className='-ml-2 size-2 rounded-full bg-yellow-500' />
            <Typography>Pending</Typography>
          </Badge>

          <Badge>
            <View className='-ml-2 size-2 rounded-full bg-red-500' />
            <Typography>Inactive</Typography>
          </Badge>
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
