import { View } from 'react-native'

import { Separator } from '@/components/ui/separator'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Typography } from '@/components/ui/typography'

export default function SeparatorsScreen() {
  return (
    <Showcase
      title='Separators'
      description='Visual dividers for separating content and organizing layouts.'
    >
      <ShowcaseSection title='Horizontal'>
        <View className='gap-3'>
          <Typography variant='bodyMedium'>Content above</Typography>
          <Separator />
          <Typography variant='bodyMedium'>Content below</Typography>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Vertical'>
        <View className='h-10 flex-row items-center gap-4'>
          <Typography variant='bodyMedium'>Home</Typography>
          <Separator orientation='vertical' />
          <Typography variant='bodyMedium'>Profile</Typography>
          <Separator orientation='vertical' />
          <Typography variant='bodyMedium'>Settings</Typography>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Custom styles'>
        <View className='gap-4'>
          <Separator className='h-0.5 bg-primary' />
          <Separator className='h-1 rounded-full bg-muted-foreground/30' />
          <View className='h-10 flex-row items-center gap-4'>
            <Typography variant='bodyMedium'>Left</Typography>
            <Separator orientation='vertical' className='w-0.5 bg-primary' />
            <Typography variant='bodyMedium'>Right</Typography>
          </View>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Inset'>
        <View className='gap-3'>
          <Typography variant='bodyMedium'>First item</Typography>
          <Separator className='ml-4 w-auto' />
          <Typography variant='bodyMedium'>Second item</Typography>
          <Separator className='ml-4 w-auto' />
          <Typography variant='bodyMedium'>Third item</Typography>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='List'>
        <View>
          {['General', 'Appearance', 'Notifications', 'Privacy'].map(
            (item, index) => (
              <View key={item}>
                <View className='py-3'>
                  <Typography variant='bodyMedium'>{item}</Typography>
                </View>

                {index !== 3 && <Separator />}
              </View>
            )
          )}
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
