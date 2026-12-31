import * as React from 'react'
import { View } from 'react-native'

import { Showcase, ShowcaseSection } from '@/components/showcase'
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetFooter,
  BottomSheetHeader,
  BottomSheetTitle,
  BottomSheetTrigger,
} from '@/components/ui/bottom-sheet'
import { Button } from '@/components/ui/button'
import { Typography } from '@/components/ui/typography'

export default function BottomSheetsScreen() {
  const [visible, setVisible] = React.useState(false)
  const [detailsVisible, setDetailsVisible] = React.useState(false)

  return (
    <Showcase
      title='Bottom sheets'
      description='Present focused actions and supporting details in a modal surface anchored to the bottom edge.'
    >
      <ShowcaseSection
        title='Action sheet'
        description='Use a sheet when an action needs a little more context.'
      >
        <View className='gap-3'>
          <Typography variant='bodyMedium' className='text-muted-foreground'>
            Share a project update with collaborators or copy a link to send it
            somewhere else.
          </Typography>
          <BottomSheet open={visible} onOpenChange={setVisible}>
            <BottomSheetTrigger variant='filled' size='md'>
              Share project
            </BottomSheetTrigger>
            <BottomSheetContent snapPoints={[0.5, 0.8]}>
              <BottomSheetHeader>
                <BottomSheetTitle>Share Project Aurora</BottomSheetTitle>
                <BottomSheetDescription>
                  Choose how you want to share this workspace.
                </BottomSheetDescription>
              </BottomSheetHeader>

              <View className='gap-2 rounded-2xl bg-secondary p-4'>
                <Typography variant='titleSmall'>Project link</Typography>
                <Typography
                  variant='bodySmall'
                  className='text-muted-foreground'
                >
                  yuurei.app/projects/aurora
                </Typography>
              </View>

              <BottomSheetFooter>
                <Button variant='outlined' onPress={() => setVisible(false)}>
                  Cancel
                </Button>
                <Button
                  variant='filled'
                  onPress={() => {
                    setVisible(false)
                  }}
                >
                  Copy link
                </Button>
              </BottomSheetFooter>
            </BottomSheetContent>
          </BottomSheet>
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Information sheet'
        description='A sheet can also hold a short overview and a clear acknowledgement.'
      >
        <BottomSheet open={detailsVisible} onOpenChange={setDetailsVisible}>
          <BottomSheetTrigger variant='tonal' size='md'>
            View project details
          </BottomSheetTrigger>
          <BottomSheetContent snapPoints={[0.45, 0.75]}>
            <BottomSheetHeader>
              <BottomSheetTitle>Project details</BottomSheetTitle>
              <BottomSheetDescription>
                A shared space for planning, reviewing, and shipping work.
              </BottomSheetDescription>
            </BottomSheetHeader>
            <View className='gap-1'>
              <Typography
                variant='labelMedium'
                className='text-muted-foreground'
              >
                MEMBERS
              </Typography>
              <Typography variant='bodyLarge'>6 collaborators</Typography>
            </View>
            <View className='gap-1'>
              <Typography
                variant='labelMedium'
                className='text-muted-foreground'
              >
                CREATED
              </Typography>
              <Typography variant='bodyLarge'>January 2027</Typography>
            </View>
            <BottomSheetFooter>
              <Button
                variant='filled'
                size='md'
                onPress={() => setDetailsVisible(false)}
              >
                Done
              </Button>
            </BottomSheetFooter>
          </BottomSheetContent>
        </BottomSheet>
      </ShowcaseSection>
    </Showcase>
  )
}
