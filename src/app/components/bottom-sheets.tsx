import * as React from 'react'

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
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Typography } from '@/components/ui/typography'

export default function BottomSheetsScreen() {
  const [visible, setVisible] = React.useState(false)

  return (
    <Showcase
      title='Bottom sheets'
      description='Show secondary actions in a modal surface anchored to the bottom.'
    >
      <BottomSheet open={visible} onOpenChange={setVisible}>
        <ShowcaseSection title='Share actions'>
          <Typography variant='bodyMedium' className='text-muted-foreground'>
            Open the sheet to see a focused set of actions for a note.
          </Typography>
          <BottomSheetTrigger variant='filled'>Share note</BottomSheetTrigger>
        </ShowcaseSection>
        <BottomSheetContent>
          <BottomSheetHeader>
            <BottomSheetTitle>Share “Launch checklist”</BottomSheetTitle>
            <BottomSheetDescription>
              Choose how you want to share this note.
            </BottomSheetDescription>
          </BottomSheetHeader>
          <Typography variant='bodyMedium'>
            Collaborators can view updates as they happen.
          </Typography>
          <BottomSheetFooter>
            <Button variant='text' onPress={() => setVisible(false)}>
              Cancel
            </Button>
            <Button variant='filled' onPress={() => setVisible(false)}>
              Copy link
            </Button>
          </BottomSheetFooter>
        </BottomSheetContent>
      </BottomSheet>
    </Showcase>
  )
}
