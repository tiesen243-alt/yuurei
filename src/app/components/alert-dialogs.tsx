import * as React from 'react'
import { View } from 'react-native'

import { Showcase, ShowcaseSection } from '@/components/showcase'
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/toast'
import { Typography } from '@/components/ui/typography'

export default function AlertDialogsScreen() {
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false)

  return (
    <Showcase
      title='Alert dialogs'
      description='Interrupt the current flow only when a decision needs clear context and an explicit response.'
    >
      <ShowcaseSection
        title='Basic confirmation'
        description='Use a short title, supporting explanation, and one clear way to continue.'
      >
        <AlertDialog>
          <AlertDialogTrigger variant='tonal' size='md'>
            View details
          </AlertDialogTrigger>

          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Project settings updated</AlertDialogTitle>
              <AlertDialogDescription>
                Your changes have been saved. You can continue working on the
                project.
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogClose>Got it</AlertDialogClose>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </ShowcaseSection>

      <ShowcaseSection
        title='Destructive action'
        description='Make the consequence explicit and keep the safe action easy to find.'
      >
        <View className='gap-3'>
          <View className='gap-1'>
            <Typography variant='titleMedium'>Project Aurora</Typography>
            <Typography variant='bodySmall' className='text-muted-foreground'>
              Deleting a project is permanent and cannot be undone.
            </Typography>
          </View>

          <AlertDialog
            open={deleteDialogOpen}
            onOpenChange={setDeleteDialogOpen}
          >
            <AlertDialogTrigger variant='outlined' size='md'>
              Delete project
            </AlertDialogTrigger>

            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Project Aurora?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete the project and its associated
                  data. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>

              <AlertDialogFooter className='gap-2'>
                <AlertDialogClose variant='text'>Cancel</AlertDialogClose>
                <Button
                  variant='filled'
                  onPress={() => {
                    setDeleteDialogOpen(false)
                    toast.success('Project deleted')
                  }}
                >
                  Delete
                </Button>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
