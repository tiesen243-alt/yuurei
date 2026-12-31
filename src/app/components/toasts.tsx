import { View } from 'react-native'

import { Button } from '@/components/ui/button'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { toast } from '@/components/ui/toast'
import { Typography } from '@/components/ui/typography'

const TOAST_TYPES = [
  {
    type: 'default',
    title: 'Default',
    description: 'A general notification message.',
    handleShow: () => toast.show('Default notification'),
  },
  {
    type: 'info',
    title: 'Information',
    description: 'Something you should know.',
    handleShow: () => toast.info('New update available.'),
  },
  {
    type: 'success',
    title: 'Success',
    description: 'The operation completed successfully.',
    handleShow: () => toast.success('Changes saved successfully.'),
  },
  {
    type: 'warning',
    title: 'Warning',
    description: 'Something requires your attention.',
    handleShow: () => toast.warn('Your storage is almost full.'),
  },
  {
    type: 'error',
    title: 'Error',
    description: 'Something went wrong.',
    handleShow: () => toast.error('Failed to save changes.'),
  },
] as const

export default function ToastsScreen() {
  return (
    <Showcase
      title='Toasts'
      description='Share brief feedback after an action, without taking people away from their current task.'
    >
      <ShowcaseSection
        title='Notification types'
        description='Choose a status that matches the outcome.'
      >
        <View className='gap-3'>
          {TOAST_TYPES.map((item) => (
            <View
              key={item.type}
              className='flex-row items-center gap-3'
            >
              <View className='min-w-0 flex-1 gap-1'>
                <Typography variant='labelLarge'>{item.title}</Typography>
                <Typography
                  variant='bodySmall'
                  className='text-muted-foreground'
                >
                  {item.description}
                </Typography>
              </View>
              <Button size='sm' variant='tonal' onPress={item.handleShow}>
                Show
              </Button>
            </View>
          ))}
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='With description'
        description='Add a second line when a result needs extra context.'
      >
        <View className='flex-row flex-wrap gap-2'>
          <Button
            variant='outlined'
            onPress={() =>
              toast.success('Profile updated', {
                description:
                  'Your profile information has been saved successfully.',
              })
            }
          >
            Success
          </Button>
          <Button
            variant='outlined'
            onPress={() =>
              toast.error('Upload failed', {
                description: 'Unable to upload your file. Please try again.',
              })
            }
          >
            Error
          </Button>
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Duration'
        description='Set a timeout based on how long the message needs to remain visible.'
      >
        <View className='flex-row flex-wrap gap-2'>
          <Button
            size='sm'
            variant='outlined'
            onPress={() => toast.info('Short notification', { timeout: 1000 })}
          >
            1 second
          </Button>
          <Button
            size='sm'
            variant='outlined'
            onPress={() =>
              toast.info('Default notification', { timeout: 3000 })
            }
          >
            3 seconds
          </Button>
          <Button
            size='sm'
            variant='outlined'
            onPress={() =>
              toast.info('Long notification', { timeout: 10000 })
            }
          >
            10 seconds
          </Button>
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Persistent and stacked'
        description='Persistent messages stay until dismissed; multiple messages remain stacked.'
      >
        <View className='gap-2'>
          <Button
            variant='tonal'
            onPress={() =>
              toast.info('Persistent notification', {
                description: 'This message will not disappear automatically.',
                timeout: 0,
              })
            }
          >
            Show persistent toast
          </Button>
          <Button
            variant='outlined'
            onPress={() => {
              toast.success('Task completed', { timeout: 0 })
              toast.info('Changes synced', { timeout: 0 })
            }}
          >
            Show multiple
          </Button>
          <Button variant='text' onPress={() => toast.dismissAll()}>
            Dismiss all
          </Button>
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Gestures'
        description='Swipe a notification horizontally to dismiss it. Touch and hold to pause its timeout.'
      >
        <Button
          variant='tonal'
          onPress={() =>
            toast.success('Try swiping me', {
              description: 'Swipe left or right to dismiss this message.',
              timeout: 10000,
            })
          }
        >
          Show interactive toast
        </Button>
      </ShowcaseSection>
    </Showcase>
  )
}
