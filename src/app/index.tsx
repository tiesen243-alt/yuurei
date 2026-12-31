import { PlusIcon } from 'lucide-react-native'
import * as React from 'react'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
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
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Combobox,
  ComboboxContent,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxTrigger,
} from '@/components/ui/combobox'
import { Fab } from '@/components/ui/fab'
import { Icon } from '@/components/ui/icon'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'
import { Typography } from '@/components/ui/typography'

interface NoteItem {
  category: 'project' | 'personal'
  date: string
  description: string
  pinned?: boolean
  title: string
}

const INITIAL_NOTES: NoteItem[] = [
  {
    title: 'Ideas for the next review',
    description: 'Keep the demo focused on the new onboarding flow.',
    date: 'Today · 9:12 AM',
    category: 'project',
  },
  {
    title: 'Reading list',
    description: 'The Design of Everyday Things; Shape Up; Ruined by Design.',
    date: 'Yesterday',
    category: 'personal',
  },
  {
    title: 'Launch day checklist',
    description: 'Final copy, onboarding review, and release notes.',
    date: 'Monday',
    category: 'project',
  },
]

const PROJECT_FILTERS = [
  { label: 'All notes', value: 'all' },
  { label: 'Project Orbit', value: 'project' },
  { label: 'Personal', value: 'personal' },
] as const

const REMINDER_OPTIONS = [
  { value: 'none', label: 'No reminder', description: 'Keep it in your list' },
  { value: 'today', label: 'Later today', description: 'Remind me at 4:00 PM' },
  { value: 'tomorrow', label: 'Tomorrow', description: 'Remind me at 9:00 AM' },
] as const

export default function IndexScreen() {
  const insets = useSafeAreaInsets()
  const [notes, setNotes] = React.useState(INITIAL_NOTES)
  const [searchText, setSearchText] = React.useState('')
  const [projectFilter, setProjectFilter] = React.useState('all')
  const [draftTitle, setDraftTitle] = React.useState('')
  const [draftProject, setDraftProject] = React.useState('project')
  const [draftReminder, setDraftReminder] = React.useState('none')
  const [draftPinned, setDraftPinned] = React.useState(false)
  const [updatesEnabled, setUpdatesEnabled] = React.useState(true)
  const [createSheetOpen, setCreateSheetOpen] = React.useState(false)
  const [projectSheetOpen, setProjectSheetOpen] = React.useState(false)

  const visibleNotes = notes.filter((note) => {
    const matchesProject =
      projectFilter === 'all' || note.category === projectFilter
    const matchesSearch = `${note.title} ${note.description}`
      .toLowerCase()
      .includes(searchText.trim().toLowerCase())
    return matchesProject && matchesSearch
  })

  const createNote = () => {
    const title = draftTitle.trim() || 'Untitled note'
    setNotes((currentNotes) => [
      {
        title,
        description:
          draftReminder === 'none'
            ? 'A new note in Project Orbit.'
            : `Reminder set for ${draftReminder === 'today' ? 'later today' : 'tomorrow'}.`,
        date: 'Just now',
        category: draftProject === 'personal' ? 'personal' : 'project',
        pinned: draftPinned,
      },
      ...currentNotes,
    ])
    setDraftTitle('')
    setDraftPinned(false)
    setCreateSheetOpen(false)
  }

  return (
    <>
      <ScrollView
        className='flex-1 bg-background'
        contentContainerClassName='container gap-6 py-4'
        contentContainerStyle={{ paddingTop: insets.top }}
      >
        <View className='flex-row items-center justify-between gap-4'>
          <View className='flex-1 gap-1'>
            <Typography variant='headlineSmall'>Notes</Typography>
            <Typography variant='bodyMedium' className='text-muted-foreground'>
              Your projects, plans, and ideas.
            </Typography>
          </View>
          <Avatar size='lg' accessibilityLabel='Profile: Tiesen'>
            <AvatarImage
              source={{
                uri: 'https://2.gravatar.com/avatar/f281d67bbfadb56753d7a8dcc6370d8b79c65e225219880371928ddccabb9c13?size=256&d=initials',
              }}
            />
            <AvatarFallback>Ti</AvatarFallback>
          </Avatar>
        </View>

        <View className='gap-3'>
          <Input
            label='Search notes'
            placeholder='Search notes'
            value={searchText}
            onChangeText={setSearchText}
            accessibilityLabel='Search notes'
            returnKeyType='search'
          />

          <Combobox options={[...PROJECT_FILTERS]}>
            <ComboboxTrigger label='Show notes' placeholder='Select filter' />

            <ComboboxContent>
              <ComboboxInput />

              <ComboboxGroup>
                {PROJECT_FILTERS.map((filter) => (
                  <ComboboxItem key={filter.value}>{filter.label}</ComboboxItem>
                ))}
              </ComboboxGroup>
            </ComboboxContent>
          </Combobox>
        </View>

        <View className='gap-3'>
          <Typography variant='titleMedium'>Project Orbit</Typography>
          <Card variant='elevated'>
            <CardHeader>
              <View className='flex-row items-start justify-between gap-3'>
                <View className='flex-1 gap-1'>
                  <CardDescription>PINNED PROJECT</CardDescription>
                  <CardTitle>Launch checklist</CardTitle>
                  <CardDescription>
                    Get the onboarding release ready for review.
                  </CardDescription>
                </View>
                <Avatar size='md' accessibilityLabel='Project Orbit team'>
                  <AvatarFallback>PO</AvatarFallback>
                </Avatar>
              </View>
            </CardHeader>
            <CardContent className='gap-2'>
              <Checkbox
                label='Review onboarding flow'
                description='Check the final copy and transitions.'
                defaultValue
              />
              <Checkbox
                label='Prepare release notes'
                description='Summarize changes for the team.'
              />
              <Checkbox label='Share launch plan' />
            </CardContent>
            <CardFooter className='justify-end'>
              <BottomSheet
                open={projectSheetOpen}
                onOpenChange={setProjectSheetOpen}
              >
                <BottomSheetTrigger variant='text' size='xs'>
                  Project details
                </BottomSheetTrigger>
                <BottomSheetContent>
                  <BottomSheetHeader>
                    <BottomSheetTitle>Project Orbit</BottomSheetTitle>
                    <BottomSheetDescription>
                      Keep the team in sync as the launch plan changes.
                    </BottomSheetDescription>
                  </BottomSheetHeader>
                  <Switch
                    label='Project updates'
                    description='Notify me when teammates update this project.'
                    value={updatesEnabled}
                    onValueChange={setUpdatesEnabled}
                  />
                  <BottomSheetFooter>
                    <Button
                      variant='filled'
                      onPress={() => setProjectSheetOpen(false)}
                    >
                      Done
                    </Button>
                  </BottomSheetFooter>
                </BottomSheetContent>
              </BottomSheet>
            </CardFooter>
          </Card>
        </View>

        <View className='gap-3'>
          <View className='flex-row items-center justify-between'>
            <Typography variant='titleMedium'>Recent notes</Typography>
            <Typography variant='labelMedium' className='text-muted-foreground'>
              {visibleNotes.length} notes
            </Typography>
          </View>
          <View className='gap-2'>
            {visibleNotes.length > 0 ? (
              visibleNotes.map((note) => (
                <Card key={`${note.title}-${note.date}`} variant='outlined'>
                  <CardHeader>
                    <View className='flex-row items-start justify-between gap-3'>
                      <View className='flex-1 gap-1'>
                        {note.pinned ? (
                          <Typography
                            variant='labelSmall'
                            className='text-primary'
                          >
                            PINNED
                          </Typography>
                        ) : null}
                        <CardTitle>{note.title}</CardTitle>
                        <CardDescription>{note.description}</CardDescription>
                        <Typography
                          variant='labelSmall'
                          className='pt-1 text-muted-foreground'
                        >
                          {note.date}
                        </Typography>
                      </View>
                      <Avatar
                        size='sm'
                        accessibilityLabel='Note author Avery Lane'
                      >
                        <AvatarFallback>AL</AvatarFallback>
                      </Avatar>
                    </View>
                  </CardHeader>
                </Card>
              ))
            ) : (
              <Card variant='outlined'>
                <CardContent className='py-2'>
                  <CardDescription>
                    No notes match this search. Try another phrase or filter.
                  </CardDescription>
                </CardContent>
              </Card>
            )}
          </View>
        </View>
      </ScrollView>

      <BottomSheet open={createSheetOpen} onOpenChange={setCreateSheetOpen}>
        <BottomSheetContent>
          <BottomSheetHeader>
            <BottomSheetTitle>New note</BottomSheetTitle>
            <BottomSheetDescription>
              Capture an idea and decide where it belongs.
            </BottomSheetDescription>
          </BottomSheetHeader>
          <Input
            label='Note title'
            placeholder='What do you want to remember?'
            value={draftTitle}
            onChangeText={setDraftTitle}
            returnKeyType='done'
          />
          {/* <Combobox */}
          {/*   label='Notebook' */}
          {/*   options={PROJECT_FILTERS.slice(1)} */}
          {/*   value={draftProject} */}
          {/*   onValueChange={setDraftProject} */}
          {/* /> */}
          <View className='gap-2'>
            <Typography variant='titleSmall'>Reminder</Typography>
            <RadioGroup
              accessibilityLabel='Reminder time'
              value={draftReminder}
              onValueChange={setDraftReminder}
              className='gap-1'
            >
              {REMINDER_OPTIONS.map((option) => (
                <RadioGroupItem
                  key={option.value}
                  value={option.value}
                  label={option.label}
                  description={option.description}
                />
              ))}
            </RadioGroup>
          </View>
          <Checkbox
            label='Pin this note'
            description='Keep it at the top of your notes.'
            value={draftPinned}
            onValueChange={setDraftPinned}
          />
          <BottomSheetFooter>
            <Button
              variant='outlined'
              onPress={() => setCreateSheetOpen(false)}
            >
              Cancel
            </Button>
            <Button variant='filled' onPress={createNote}>
              Save note
            </Button>
          </BottomSheetFooter>
        </BottomSheetContent>
      </BottomSheet>

      <Fab
        className='absolute right-4 bottom-4'
        accessibilityLabel='Create a new note'
        onPress={() => setCreateSheetOpen(true)}
      >
        <Icon as={PlusIcon} />
      </Fab>
    </>
  )
}
