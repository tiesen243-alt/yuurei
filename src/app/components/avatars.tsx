import { View } from 'react-native'

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Typography } from '@/components/ui/typography'

export default function AvatarsScreen() {
  return (
    <Showcase
      title='Avatars'
      description='Represent people and teams with consistent image, initials, and size treatments.'
    >
      <ShowcaseSection
        title='Profile'
        description='Images fall back to initials when the source is unavailable.'
      >
        <View className='flex-row items-center gap-3'>
          <Avatar size='xl' accessibilityLabel='Tiesen profile'>
            <AvatarImage
              source={{
                uri: 'https://2.gravatar.com/avatar/f281d67bbfadb56753d7a8dcc6370d8b79c65e225219880371928ddccabb9c13?size=256&d=initials',
              }}
            />
            <AvatarFallback>TI</AvatarFallback>
          </Avatar>

          <View className='min-w-0 flex-1 gap-1'>
            <Typography variant='titleMedium'>Tiesen</Typography>
            <Typography variant='bodySmall' className='text-muted-foreground'>
              Product designer
            </Typography>
            <View className='flex-row'>
              <Badge variant='outlined'>
                <Typography>Workspace owner</Typography>
              </Badge>
            </View>
          </View>
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Sizes'
        description='Use a size that matches the visual weight of its context.'
      >
        <View className='flex-row flex-wrap items-end justify-between gap-4'>
          <View className='items-center gap-2'>
            <Avatar size='sm' accessibilityLabel='Small avatar'>
              <AvatarFallback>SM</AvatarFallback>
            </Avatar>
            <Typography variant='labelSmall' className='text-muted-foreground'>
              Small
            </Typography>
          </View>

          <View className='items-center gap-2'>
            <Avatar size='md' accessibilityLabel='Medium avatar'>
              <AvatarFallback>MD</AvatarFallback>
            </Avatar>
            <Typography variant='labelSmall' className='text-muted-foreground'>
              Medium
            </Typography>
          </View>

          <View className='items-center gap-2'>
            <Avatar size='lg' accessibilityLabel='Large avatar'>
              <AvatarFallback>LG</AvatarFallback>
            </Avatar>
            <Typography variant='labelSmall' className='text-muted-foreground'>
              Large
            </Typography>
          </View>

          <View className='items-center gap-2'>
            <Avatar size='xl' accessibilityLabel='Extra large avatar'>
              <AvatarFallback>XL</AvatarFallback>
            </Avatar>
            <Typography variant='labelSmall' className='text-muted-foreground'>
              Extra large
            </Typography>
          </View>
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Team'
        description='Initials are useful for compact collaborator lists.'
      >
        <View className='flex-row items-center gap-3'>
          <Avatar accessibilityLabel='Avery Lane'>
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
          <Avatar accessibilityLabel='Morgan Reed'>
            <AvatarFallback>MR</AvatarFallback>
          </Avatar>
          <Avatar accessibilityLabel='Jamie Park'>
            <AvatarFallback>JP</AvatarFallback>
          </Avatar>
          <View className='items-center justify-center'>
            <Typography variant='labelMedium' className='text-muted-foreground'>
              +3
            </Typography>
          </View>
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
