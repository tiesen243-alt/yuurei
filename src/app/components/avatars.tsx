import { View } from 'react-native'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Typography } from '@/components/ui/typography'

export default function AvatarsScreen() {
  return (
    <Showcase
      title='Avatars'
      description='Circular images and initials for people and entities.'
    >
      <ShowcaseSection title='Image and fallback'>
        <View className='flex-row items-center gap-4'>
          <Avatar accessibilityLabel='Avery Lane' size='lg'>
            <AvatarImage
              source={{
                uri: 'https://2.gravatar.com/avatar/f281d67bbfadb56753d7a8dcc6370d8b79c65e225219880371928ddccabb9c13?size=256&d=initials',
              }}
            />
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
          <View className='gap-1'>
            <Typography variant='titleMedium'>Tiesen</Typography>
            <Typography variant='bodySmall' className='text-muted-foreground'>
              Profile image with initials fallback
            </Typography>
          </View>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Sizes'>
        <View className='flex-row items-end gap-4'>
          <Avatar size='sm' accessibilityLabel='Small avatar'>
            <AvatarFallback>SM</AvatarFallback>
          </Avatar>
          <Avatar size='md' accessibilityLabel='Medium avatar'>
            <AvatarFallback>MD</AvatarFallback>
          </Avatar>
          <Avatar size='lg' accessibilityLabel='Large avatar'>
            <AvatarFallback>LG</AvatarFallback>
          </Avatar>
          <Avatar size='xl' accessibilityLabel='Extra large avatar'>
            <AvatarFallback>XL</AvatarFallback>
          </Avatar>
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
