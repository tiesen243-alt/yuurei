import { View } from 'react-native'

import { Separator } from '@/components/ui/separator'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Typography } from '@/components/ui/typography'

const SETTINGS = ['General', 'Appearance', 'Notifications', 'Privacy']

export default function SeparatorsScreen() {
  return (
    <Showcase
      title='Separators'
      description='Create rhythm and clarify relationships between neighboring content without adding visual noise.'
    >
      <ShowcaseSection
        title='Horizontal'
        description='Separate stacked content with a subtle divider.'
      >
        <View className='gap-3'>
          <Typography variant='bodyMedium'>Content above</Typography>
          <Separator />
          <Typography variant='bodyMedium'>Content below</Typography>
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Vertical'
        description='Use a vertical divider between items on the same row.'
      >
        <View className='h-10 flex-row items-center gap-4'>
          <Typography variant='bodyMedium'>Home</Typography>
          <Separator orientation='vertical' />
          <Typography variant='bodyMedium'>Profile</Typography>
          <Separator orientation='vertical' />
          <Typography variant='bodyMedium'>Settings</Typography>
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Inset list'
        description='Inset dividers align with the text content of a list.'
      >
        <View>
          {SETTINGS.map((item, index) => (
            <View key={item}>
              <View className='min-h-12 justify-center'>
                <Typography variant='bodyLarge'>{item}</Typography>
              </View>
              {index !== SETTINGS.length - 1 ? (
                <Separator className='ml-4 w-auto' />
              ) : null}
            </View>
          ))}
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Custom emphasis'
        description='Adjust thickness and color only when the divider needs extra emphasis.'
      >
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
    </Showcase>
  )
}
