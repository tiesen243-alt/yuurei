import { PlusIcon, SearchIcon, SparklesIcon } from 'lucide-react-native'
import * as React from 'react'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetFooter,
  BottomSheetHeader,
  BottomSheetTitle,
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
  DatePicker,
  DatePickerContent,
  DatePickerDate,
  DatePickerTrigger,
  DatePickerValue,
} from '@/components/ui/date-picker'
import { Fab } from '@/components/ui/fab'
import { Icon } from '@/components/ui/icon'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { toast } from '@/components/ui/toast'
import { Typography } from '@/components/ui/typography'

type TaskCategory = 'design' | 'build' | 'review'
type TaskPriority = 'low' | 'normal' | 'high'

interface TaskItem {
  id: number
  title: string
  description: string
  category: TaskCategory
  completed: boolean
  pinned?: boolean
}

const INITIAL_TASKS: TaskItem[] = [
  {
    id: 1,
    title: 'Refine the component gallery',
    description: 'Polish hierarchy, spacing, and empty states.',
    category: 'design',
    completed: true,
  },
  {
    id: 2,
    title: 'Connect the settings flow',
    description: 'Review interactions across the main screens.',
    category: 'build',
    completed: false,
    pinned: true,
  },
  {
    id: 3,
    title: 'Prepare the release checklist',
    description: 'Collect final feedback before the next build.',
    category: 'review',
    completed: false,
  },
  {
    id: 4,
    title: 'Review accessibility labels',
    description: 'Check keyboard and screen reader behavior.',
    category: 'review',
    completed: false,
  },
]

const TASK_FILTERS = {
  all: 'All tasks',
  design: 'Design',
  build: 'Development',
  review: 'Review',
}

const CATEGORY_LABELS: Record<TaskCategory, string> = {
  design: 'Design',
  build: 'Build',
  review: 'Review',
}

const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Low priority',
  normal: 'Normal priority',
  high: 'High priority',
}

export default function IndexScreen() {
  const insets = useSafeAreaInsets()
  const [tasks, setTasks] = React.useState(INITIAL_TASKS)
  const [searchText, setSearchText] = React.useState('')
  const [taskFilter, setTaskFilter] = React.useState('all')
  const [showCompleted, setShowCompleted] = React.useState(true)
  const [createSheetOpen, setCreateSheetOpen] = React.useState(false)
  const [draftTitle, setDraftTitle] = React.useState('')
  const [draftPriority, setDraftPriority] =
    React.useState<TaskPriority>('normal')
  const [draftReminder, setDraftReminder] = React.useState(true)
  const [draftPinned, setDraftPinned] = React.useState(false)
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true)
  const [weeklySummary, setWeeklySummary] = React.useState(false)
  const [milestoneDate, setMilestoneDate] = React.useState(() => {
    const date = new Date()
    date.setDate(date.getDate() + 5)
    return date
  })

  // oxlint-disable-next-line react/hook-use-state
  const [dateLabel] = React.useState(() =>
    new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    })
      .format(new Date())
      .toUpperCase()
  )

  const completedCount = tasks.filter((task) => task.completed).length
  const progress = Math.round(
    (completedCount / Math.max(tasks.length, 1)) * 100
  )

  const visibleTasks = tasks.filter((task) => {
    const matchesFilter = taskFilter === 'all' || task.category === taskFilter
    const matchesSearch = `${task.title} ${task.description}`
      .toLowerCase()
      .includes(searchText.trim().toLowerCase())

    return matchesFilter && matchesSearch && (showCompleted || !task.completed)
  })

  const toggleTask = (id: number, completed: boolean) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, completed } : task))
    )

    if (completed) {
      toast.success('Task completed', {
        description: 'Your project progress has been updated.',
      })
    } else {
      toast.info('Task reopened')
    }
  }

  const createTask = () => {
    const title = draftTitle.trim()

    if (!title) {
      toast.error('Add a task title first')
      return
    }

    setTasks((current) => [
      {
        id: Date.now(),
        title,
        description:
          PRIORITY_LABELS[draftPriority] +
          (draftReminder ? ' · Reminder enabled' : ''),
        category: 'design',
        completed: false,
        pinned: draftPinned,
      },
      ...current,
    ])

    setDraftTitle('')
    setDraftPriority('normal')
    setDraftReminder(true)
    setDraftPinned(false)
    setCreateSheetOpen(false)

    toast.success('Task added', {
      description: 'Your new task is now in the weekly plan.',
    })
  }

  return (
    <>
      <ScrollView
        showsVerticalScrollIndicator={false}
        className='flex-1 bg-background'
        contentContainerClassName='container gap-6 py-5 pb-36'
        contentContainerStyle={{ paddingTop: insets.top }}
      >
        <View className='flex-row items-center justify-between gap-4'>
          <View className='min-w-0 flex-1 gap-1'>
            <Typography
              variant='labelSmall'
              className='tracking-widest text-primary'
            >
              {dateLabel}
            </Typography>
            <Typography variant='headlineLarge'>Good morning</Typography>
            <Typography variant='bodyMedium' className='text-muted-foreground'>
              Make a little room for meaningful work.
            </Typography>
          </View>

          <Avatar size='lg' accessibilityLabel='Profile: Tiesen'>
            <AvatarImage
              source={{
                uri: 'https://2.gravatar.com/avatar/f281d67bbfadb56753d7a8dcc6370d8b79c65e225219880371928ddccabb9c13?size=256&d=initials',
              }}
            />
            <AvatarFallback>TI</AvatarFallback>
          </Avatar>
        </View>

        <Card variant='filled' className='rounded-4xl py-5'>
          <CardHeader>
            <View className='flex-row items-start justify-between gap-3'>
              <View className='min-w-0 flex-1 gap-2'>
                <View className='flex-row'>
                  <Badge variant='outlined' startIcon={SparklesIcon}>
                    <Typography>ACTIVE PROJECT</Typography>
                  </Badge>
                </View>
                <CardTitle className='text-xl'>Project Aurora</CardTitle>
                <CardDescription>
                  A calmer workspace for ideas, plans, and the details that move
                  them forward.
                </CardDescription>
              </View>
              <Avatar size='lg' accessibilityLabel='Project Aurora team'>
                <AvatarFallback>PA</AvatarFallback>
              </Avatar>
            </View>
          </CardHeader>

          <CardContent className='gap-3'>
            <View className='flex-row items-end justify-between'>
              <Typography variant='displaySmall' className='tabular-nums'>
                {progress}%
              </Typography>
              <Typography
                variant='labelMedium'
                className='text-muted-foreground'
              >
                {completedCount} of {tasks.length} complete
              </Typography>
            </View>
            <View className='h-2.5 overflow-hidden rounded-full bg-background'>
              <View
                className='h-full rounded-full bg-primary'
                style={{ width: `${progress}%` }}
              />
            </View>
          </CardContent>

          <CardFooter className='items-center justify-between pt-1'>
            <View className='flex-row items-center gap-2'>
              <Avatar size='sm' accessibilityLabel='Avery Lane'>
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <Avatar size='sm' accessibilityLabel='Morgan Reed'>
                <AvatarFallback>MR</AvatarFallback>
              </Avatar>
              <Avatar size='sm' accessibilityLabel='Jamie Park'>
                <AvatarFallback>JP</AvatarFallback>
              </Avatar>
              <Typography
                variant='labelSmall'
                className='text-muted-foreground'
              >
                +3 collaborators
              </Typography>
            </View>
            <Badge>
              <Typography>{tasks.length - completedCount} open</Typography>
            </Badge>
          </CardFooter>
        </Card>

        <View className='gap-3'>
          <View className='flex-row items-end justify-between gap-3'>
            <View className='flex-1 gap-1'>
              <Typography variant='titleLarge'>This week</Typography>
              <Typography variant='bodySmall' className='text-muted-foreground'>
                Keep the next steps moving.
              </Typography>
            </View>
            <Button
              size='xs'
              variant='text'
              onPress={() => {
                setTaskFilter('all')
                setShowCompleted(true)
                setSearchText('')
              }}
            >
              View all
            </Button>
          </View>

          <Input
            label='Search tasks'
            placeholder='Search your weekly plan'
            leading={<SearchIcon />}
            value={searchText}
            onChangeText={setSearchText}
            returnKeyType='search'
          />

          <Select
            value={taskFilter}
            onValueChange={setTaskFilter}
            options={TASK_FILTERS}
          >
            <SelectTrigger>
              <SelectValue placeholder='Filter tasks' />
            </SelectTrigger>
            <SelectContent title='Show tasks from'>
              {Object.entries(TASK_FILTERS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  <Typography>{label}</Typography>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Switch
            label='Show completed tasks'
            description='Keep finished work in the list.'
            value={showCompleted}
            onValueChange={setShowCompleted}
          />

          <Card variant='outlined' className='rounded-3xl'>
            <CardContent className='gap-2 py-2'>
              {visibleTasks.length > 0 ? (
                visibleTasks.map((task, index) => (
                  <View key={task.id} className='gap-2'>
                    <View className='flex-row items-center gap-2'>
                      <View className='min-w-0 flex-1'>
                        <Checkbox
                          label={task.title}
                          description={task.description}
                          value={task.completed}
                          onValueChange={(value) => toggleTask(task.id, value)}
                        />
                      </View>
                      <Badge variant='outlined'>
                        <Typography>
                          {CATEGORY_LABELS[task.category]}
                        </Typography>
                      </Badge>
                    </View>
                    {task.pinned ? (
                      <View className='ml-12 flex-row'>
                        <Badge>
                          <Typography>PINNED</Typography>
                        </Badge>
                      </View>
                    ) : null}
                    {index < visibleTasks.length - 1 ? <Separator /> : null}
                  </View>
                ))
              ) : (
                <View className='items-center gap-2 py-8'>
                  <Typography variant='titleMedium'>
                    Nothing here yet
                  </Typography>
                  <Typography
                    variant='bodySmall'
                    className='text-center text-muted-foreground'
                  >
                    Try another search or change the task filter.
                  </Typography>
                  <Button
                    size='sm'
                    variant='tonal'
                    onPress={() => {
                      setTaskFilter('all')
                      setSearchText('')
                      setShowCompleted(true)
                    }}
                  >
                    Clear filters
                  </Button>
                </View>
              )}
            </CardContent>
          </Card>

          <Button
            variant='tonal'
            startIcon={PlusIcon}
            onPress={() => setCreateSheetOpen(true)}
          >
            Add a task
          </Button>
        </View>

        <Card variant='elevated' className='rounded-3xl'>
          <CardHeader>
            <View className='flex-row items-center justify-between'>
              <CardDescription>NEXT MILESTONE</CardDescription>
              <Badge variant='outlined'>
                <Typography>UPCOMING</Typography>
              </Badge>
            </View>
            <CardTitle>Design review</CardTitle>
            <CardDescription>
              Set a date for the next team check-in.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DatePicker
              mode='date'
              value={milestoneDate}
              onValueChange={(value) => {
                if (value instanceof Date) setMilestoneDate(value)
              }}
            >
              <DatePickerTrigger>
                <DatePickerValue placeholder='Choose a review date' />
              </DatePickerTrigger>
              <DatePickerContent>
                <DatePickerDate title='Choose review date' />
              </DatePickerContent>
            </DatePicker>
          </CardContent>
          <CardFooter className='justify-between'>
            <Typography variant='labelSmall' className='text-muted-foreground'>
              {milestoneDate.toLocaleDateString()}
            </Typography>
            <Button
              size='xs'
              variant='text'
              onPress={() =>
                toast.success('Reminder updated', {
                  description: 'The milestone date has been saved.',
                })
              }
            >
              Save reminder
            </Button>
          </CardFooter>
        </Card>

        <View className='gap-3'>
          <View className='gap-1'>
            <Typography variant='titleLarge'>Workspace settings</Typography>
            <Typography variant='bodySmall' className='text-muted-foreground'>
              Adjust how the team keeps in touch.
            </Typography>
          </View>

          <Accordion defaultValue='notifications'>
            <AccordionItem value='notifications'>
              <AccordionTrigger>Notifications</AccordionTrigger>
              <AccordionContent>
                <Switch
                  label='Project notifications'
                  description='Get updates when a teammate changes a task.'
                  value={notificationsEnabled}
                  onValueChange={setNotificationsEnabled}
                />
              </AccordionContent>
            </AccordionItem>
            <Separator />
            <AccordionItem value='summary'>
              <AccordionTrigger>Weekly summary</AccordionTrigger>
              <AccordionContent>
                <Switch
                  label='Send a weekly digest'
                  description='Receive a short summary every Friday.'
                  value={weeklySummary}
                  onValueChange={setWeeklySummary}
                />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </View>

        <View className='gap-2 rounded-3xl bg-secondary p-4'>
          <Typography variant='titleMedium'>A little more focus</Typography>
          <Typography variant='bodySmall' className='text-muted-foreground'>
            Small, consistent steps make the bigger milestones feel closer.
          </Typography>
          <Button
            variant='text'
            size='sm'
            onPress={() =>
              toast.info('You are all caught up', {
                description: 'Your workspace is ready for the next step.',
              })
            }
          >
            Check workspace
          </Button>
        </View>
      </ScrollView>

      <BottomSheet open={createSheetOpen} onOpenChange={setCreateSheetOpen}>
        <BottomSheetContent snapPoints={[0.72, 0.9]}>
          <BottomSheetHeader>
            <BottomSheetTitle>New task</BottomSheetTitle>
            <BottomSheetDescription>
              Add a step to Project Aurora and decide how you want to track it.
            </BottomSheetDescription>
          </BottomSheetHeader>

          <Input
            label='Task title'
            placeholder='What needs to get done?'
            value={draftTitle}
            onChangeText={setDraftTitle}
            returnKeyType='done'
          />

          <View className='gap-2'>
            <Typography variant='titleSmall'>Priority</Typography>
            <RadioGroup
              accessibilityLabel='Task priority'
              value={draftPriority}
              onValueChange={(value) => setDraftPriority(value as TaskPriority)}
              className='gap-1'
            >
              <RadioGroupItem
                value='low'
                label='Low'
                description='Can be picked up later.'
              />
              <RadioGroupItem
                value='normal'
                label='Normal'
                description='Part of the weekly plan.'
              />
              <RadioGroupItem
                value='high'
                label='High'
                description='Needs attention soon.'
              />
            </RadioGroup>
          </View>

          <Separator />

          <Switch
            label='Reminder'
            description='Keep this task on your radar.'
            value={draftReminder}
            onValueChange={setDraftReminder}
          />

          <Checkbox
            label='Pin this task'
            description='Keep it near the top of the list.'
            value={draftPinned}
            onValueChange={setDraftPinned}
          />

          <BottomSheetFooter>
            <Button
              variant='outlined'
              size='md'
              onPress={() => setCreateSheetOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant='filled'
              size='md'
              disabled={!draftTitle.trim()}
              onPress={createTask}
            >
              Add task
            </Button>
          </BottomSheetFooter>
        </BottomSheetContent>
      </BottomSheet>

      <Fab
        className='absolute right-5'
        style={{ bottom: Math.max(insets.bottom, 16) + 16 }}
        accessibilityLabel='Create a new task'
        onPress={() => setCreateSheetOpen(true)}
      >
        <Icon as={PlusIcon} />
      </Fab>
    </>
  )
}
