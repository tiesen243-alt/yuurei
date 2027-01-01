import {
  CalendarPlusIcon,
  FilePlus2Icon,
  ImagePlusIcon,
  MessageSquarePlusIcon,
  PencilIcon,
} from 'lucide-react-native'
import * as React from 'react'
import { View } from 'react-native'

import { Showcase, ShowcaseSection } from '@/components/showcase'
import { FabMenu } from '@/components/ui/fab-menu'
import { toast } from '@/components/ui/toast'
import { Typography } from '@/components/ui/typography'

const QUICK_ACTIONS = [
  {
    label: 'New note',
    icon: FilePlus2Icon,
    onPress: () =>
      toast.success('New note', {
        description: 'The note action was selected.',
      }),
  },
  {
    label: 'Add image',
    icon: ImagePlusIcon,
    onPress: () =>
      toast.info('Add image', {
        description: 'The image action was selected.',
      }),
  },
  {
    label: 'New event',
    icon: CalendarPlusIcon,
    onPress: () =>
      toast.success('New event', {
        description: 'The event action was selected.',
      }),
  },
]

export default function FabMenusScreen() {
  const [open, setOpen] = React.useState(false)

  return (
    <Showcase
      title='FAB menus'
      description='Expand a floating action button into a compact set of related actions, keeping secondary choices close to the primary action.'
    >
      <ShowcaseSection
        title='Expandable menu'
        description='Tap the main FAB to reveal its actions. Selecting an action closes the menu.'
      >
        <View className='min-h-72 items-end justify-end rounded-3xl bg-secondary p-5'>
          <FabMenu
            actions={QUICK_ACTIONS}
            open={open}
            onOpenChange={setOpen}
          />
        </View>
        <Typography variant='bodySmall' className='text-muted-foreground'>
          {open ? 'Menu is expanded.' : 'Menu is collapsed.'}
        </Typography>
      </ShowcaseSection>

      <ShowcaseSection
        title='Custom trigger'
        description='Change the trigger icon, color, and size to match the main action in your screen.'
      >
        <View className='min-h-64 items-end justify-end rounded-3xl bg-secondary p-5'>
          <FabMenu
            icon={PencilIcon}
            closeIcon={MessageSquarePlusIcon}
            variant='tertiary'
            size='md'
            actions={[
              {
                label: 'Quick edit',
                icon: PencilIcon,
                onPress: () => toast.success('Quick edit selected'),
              },
              {
                label: 'Add comment',
                icon: MessageSquarePlusIcon,
                onPress: () => toast.info('Add comment selected'),
              },
            ]}
          />
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
