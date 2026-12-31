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
      description='Temporary notification messages with different statuses, descriptions, and dismissal options.'
    >
      <ShowcaseSection title='Types'>
        <View className='gap-3'>
          {TOAST_TYPES.map((item) => (
            <View
              key={item.type}
              className='flex-row items-center justify-between gap-3'
            >
              <View className='flex-1 gap-1'>
                <Typography variant='labelMedium'>{item.title}</Typography>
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

      <ShowcaseSection title='With description'>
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

      <ShowcaseSection title='Timeout'>
        <View className='flex-row flex-wrap gap-2'>
          <Button
            size='sm'
            variant='outlined'
            onPress={() =>
              toast.info('Short notification', {
                timeout: 1000,
              })
            }
          >
            1 second
          </Button>

          <Button
            size='sm'
            variant='outlined'
            onPress={() =>
              toast.info('Default notification', {
                timeout: 3000,
              })
            }
          >
            3 seconds
          </Button>

          <Button
            size='sm'
            variant='outlined'
            onPress={() =>
              toast.info('Long notification', {
                timeout: 10000,
              })
            }
          >
            10 seconds
          </Button>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Persistent'>
        <View className='gap-2'>
          <Typography variant='bodySmall' className='text-muted-foreground'>
            Persistent toasts stay visible until manually dismissed.
          </Typography>

          <Button
            variant='tonal'
            onPress={() =>
              toast.info('Persistent notification', {
                description: 'This toast will not disappear automatically.',
                timeout: 0,
              })
            }
          >
            Show persistent toast
          </Button>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Dismiss'>
        <View className='flex-row flex-wrap gap-2'>
          <Button
            variant='outlined'
            onPress={() => {
              toast.success('Notification 1', {
                timeout: 0,
              })
              toast.info('Notification 2', {
                timeout: 0,
              })
            }}
          >
            Show multiple
          </Button>

          <Button variant='filled' onPress={() => toast.dismissAll()}>
            Dismiss all
          </Button>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Gestures'>
        <View className='gap-2'>
          <Typography variant='bodySmall' className='text-muted-foreground'>
            Swipe a toast left or right to dismiss it. Touch and hold to pause
            its timeout.
          </Typography>

          <Button
            variant='tonal'
            onPress={() =>
              toast.success('Try swiping me!', {
                description: 'Swipe left or right to dismiss this toast.',
                timeout: 10000,
              })
            }
          >
            Show interactive toast
          </Button>
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
