import { PlusIcon } from 'lucide-react-native'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Fab } from '@/components/ui/fab'
import { Typography } from '@/components/ui/typography'

const RECENT_NOTES = [
  {
    title: 'Ideas for the next review',
    description: 'Keep the demo focused on the new onboarding flow.',
    date: 'Today · 9:12 AM',
  },
  {
    title: 'Reading list',
    description: 'The Design of Everyday Things; Shape Up; Ruined by Design.',
    date: 'Yesterday',
  },
] as const

export default function IndexScreen() {
  const insets = useSafeAreaInsets()

  return (
    <>
      <ScrollView
        className='flex-1'
        contentContainerClassName='container gap-6 py-4'
        contentContainerStyle={{ paddingTop: insets.top }}
      >
        <View className='gap-2'>
          <Typography variant='headlineSmall'>Notes</Typography>
          <Typography variant='bodyMedium' className='text-muted-foreground'>
            Keep your plans and ideas together.
          </Typography>
        </View>

        <View className='gap-3'>
          <Typography variant='titleMedium'>Pinned</Typography>
          <Card variant='elevated'>
            <CardHeader>
              <CardDescription>PROJECT ORBIT · PINNED</CardDescription>
              <CardTitle>Launch checklist</CardTitle>
              <CardDescription>
                Review onboarding, confirm final copy, and share the release
                plan.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <View className='flex-row items-center gap-2'>
                <View className='size-2 rounded-full bg-primary' />
                <Typography
                  variant='labelSmall'
                  className='text-muted-foreground'
                >
                  Updated this morning
                </Typography>
              </View>
            </CardContent>
            <CardFooter className='justify-end'>
              <Button variant='text' size='xs'>
                Open note
              </Button>
            </CardFooter>
          </Card>
        </View>

        <View className='gap-3'>
          <Typography variant='titleMedium'>Recent notes</Typography>
          <View className='gap-2'>
            {RECENT_NOTES.map((note) => (
              <Card key={note.title} variant='outlined'>
                <CardHeader>
                  <CardTitle>{note.title}</CardTitle>
                  <CardDescription>{note.description}</CardDescription>
                  <Typography
                    variant='labelSmall'
                    className='pt-1 text-muted-foreground'
                  >
                    {note.date}
                  </Typography>
                </CardHeader>
              </Card>
            ))}
          </View>
        </View>
      </ScrollView>

      <Fab
        className='absolute right-4 bottom-6'
        accessibilityLabel='Create a new note'
      >
        <PlusIcon />
      </Fab>
    </>
  )
}
