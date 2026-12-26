import type { TabListProps, TabTriggerSlotProps } from 'expo-router/ui'

import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui'
import { ComponentIcon, HomeIcon } from 'lucide-react-native'
import { View } from 'react-native'

import { Button } from '@/components/ui/button'
import { Typography } from '@/components/ui/typography'

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot className='h-full' />

      <TabList asChild>
        <AppTabList>
          <TabTrigger name='index' href='/' asChild>
            <TabButton>
              <HomeIcon />
              <Typography>Home</Typography>
            </TabButton>
          </TabTrigger>
          <TabTrigger name='components' href='/components' asChild>
            <TabButton>
              <ComponentIcon />
              <Typography>Components</Typography>
            </TabButton>
          </TabTrigger>
        </AppTabList>
      </TabList>
    </Tabs>
  )
}

function TabButton({
  children,
  isFocused,
  ...props
}: Omit<TabTriggerSlotProps, 'ref' | 'style'>) {
  return (
    <Button {...props} variant={isFocused ? 'tonal' : 'text'}>
      {children}
    </Button>
  )
}

function AppTabList({ children, ...props }: TabListProps) {
  return (
    <View
      {...props}
      className='flex w-full flex-row items-center justify-center border-t bg-popover p-4'
    >
      <View className='flex flex-row items-center gap-4'>{children}</View>
    </View>
  )
}
