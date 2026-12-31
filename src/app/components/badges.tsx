import {
  AlertCircleIcon,
  CheckIcon,
  Clock3Icon,
  InfoIcon,
  XIcon,
} from 'lucide-react-native'
import { View } from 'react-native'

import { Badge } from '@/components/ui/badge'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Typography } from '@/components/ui/typography'

export default function BadgesScreen() {
  return (
    <Showcase
      title='Badges'
      description='Communicate compact status, counts, and metadata without interrupting the surrounding content.'
    >
      <ShowcaseSection
        title='Variants'
        description='Elevated badges use a filled surface; outlined badges use a quieter treatment.'
      >
        <View className='flex-row flex-wrap items-center gap-3'>
          <Badge variant='elevated'>
            <Typography>Elevated</Typography>
          </Badge>
          <Badge variant='outlined'>
            <Typography>Outlined</Typography>
          </Badge>
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Status'
        description='Pair a short label with a familiar icon for quick scanning.'
      >
        <View className='flex-row flex-wrap items-center gap-2'>
          <Badge startIcon={CheckIcon}>
            <Typography>Completed</Typography>
          </Badge>
          <Badge variant='outlined' startIcon={Clock3Icon}>
            <Typography>In progress</Typography>
          </Badge>
          <Badge startIcon={AlertCircleIcon}>
            <Typography>Needs review</Typography>
          </Badge>
          <Badge variant='outlined' startIcon={XIcon}>
            <Typography>Blocked</Typography>
          </Badge>
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Supporting information'
        description='Use badges for counts, version labels, and small pieces of metadata.'
      >
        <View className='flex-row flex-wrap items-center gap-2'>
          <Badge>
            <Typography>New</Typography>
          </Badge>
          <Badge variant='outlined' startIcon={InfoIcon}>
            <Typography>v1.2.0</Typography>
          </Badge>
          <Badge>
            <Typography>12 items</Typography>
          </Badge>
          <Badge variant='outlined'>
            <Typography>Design system</Typography>
          </Badge>
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
