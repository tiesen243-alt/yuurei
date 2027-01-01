import {
  BellIcon,
  CalendarDaysIcon,
  ChevronRightIcon,
  CircleHelpIcon,
  PlusIcon,
  SearchIcon,
  SparklesIcon,
  Trash2Icon,
} from 'lucide-react-native'
import * as React from 'react'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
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

type TaskPriority = 'low' | 'normal' | 'high'
type TaskCategory = 'Design' | 'Development' | 'Planning'

interface Task {
  id: number
  title: string
  description: string
  category: TaskCategory
  priority: TaskPriority
  completed: boolean
}

const INITIAL_TASKS: Task[] = [
  {
    id: 1,
    title: 'Polish the component showcase',
    description: 'Review spacing, states, and responsive behavior.',
    category: 'Design',
    priority: 'high',
    completed: false,
  },
  {
    id: 2,
    title: 'Connect the settings flow',
    description: 'Make the preferences work across the app.',
    category: 'Development',
    priority: 'normal',
    completed: false,
  },
  {
    id: 3,
    title: 'Prepare release notes',
    description: 'Summarize the latest improvements.',
    category: 'Planning',
    priority: 'low',
    completed: true,
  },
]

const FILTER_OPTIONS = {
  all: 'All tasks',
  active: 'In progress',
  completed: 'Completed',
}

const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Low',
  normal: 'Normal',
  high: 'High',
}

const PRIORITY_STYLES: Record<TaskPriority, { dot: string; pill: string; text: string }> = {
  low: {
    dot: 'bg-muted-foreground',
    pill: 'bg-muted',
    text: 'text-muted-foreground',
  },
  normal: {
    dot: 'bg-primary',
    pill: 'bg-primary/10',
    text: 'text-primary',
  },
  high: {
    dot: 'bg-destructive',
    pill: 'bg-destructive/10',
    text: 'text-destructive',
  },
}

export default function IndexScreen() {
  const insets = useSafeAreaInsets()
  const [tasks, setTasks] = React.useState(INITIAL_TASKS)
  const [search, setSearch] = React.useState('')
  const [filter, setFilter] = React.useState('all')
  const [createOpen, setCreateOpen] = React.useState(false)
  const [deleteOpen, setDeleteOpen] = React.useState(false)
  const [taskToDelete, setTaskToDelete] = React.useState<number | null>(null)
  const [draftTitle, setDraftTitle] = React.useState('')
  const [draftPriority, setDraftPriority] =
    React.useState<TaskPriority>('normal')
  const [draftCategory, setDraftCategory] =
    React.useState<TaskCategory>('Development')
  const [draftDueDate, setDraftDueDate] = React.useState(() => {
    const date = new Date()
    date.setDate(date.getDate() + 2)
    return date
  })
  const [remindersEnabled, setRemindersEnabled] = React.useState(true)
  const [weeklyDigest, setWeeklyDigest] = React.useState(false)

  const completedCount = tasks.filter((task) => task.completed).length
  const remainingCount = tasks.length - completedCount
  const progress = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0

  const visibleTasks = tasks.filter((task) => {
    const matchesSearch = `${task.title} ${task.description}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
    const matchesFilter =
      filter === 'all' ||
      (filter === 'active' && !task.completed) ||
      (filter === 'completed' && task.completed)

    return matchesSearch && matchesFilter
  })

  const toggleTask = (id: number, completed: boolean) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, completed } : task))
    )

    toast[completed ? 'success' : 'info'](
      completed ? 'Task completed' : 'Task moved back to progress',
      {
        description: completed
          ? 'Nice work. Your project progress is updated.'
          : 'The task is back on your active list.',
      }
    )
  }

  const createTask = () => {
    const title = draftTitle.trim()
    if (!title) {
      toast.error('Give your task a name first')
      return
    }

    setTasks((current) => [
      {
        id: Date.now(),
        title,
        description: `Due ${draftDueDate.toLocaleDateString()}`,
        category: draftCategory,
        priority: draftPriority,
        completed: false,
      },
      ...current,
    ])
    setDraftTitle('')
    setDraftPriority('normal')
    setDraftCategory('Development')
    setCreateOpen(false)
    toast.success('Task added to your project')
  }

  const confirmDelete = () => {
    if (taskToDelete === null) return
    setTasks((current) => current.filter((task) => task.id !== taskToDelete))
    setTaskToDelete(null)
    setDeleteOpen(false)
    toast.success('Task deleted')
  }

  const openDeleteDialog = (id: number) => {
    setTaskToDelete(id)
    setDeleteOpen(true)
  }

  const taskBeingDeleted = tasks.find((task) => task.id === taskToDelete)

  return (
    <>
      <ScrollView
        className='flex-1 bg-background'
        contentContainerClassName='container gap-6 px-5 pt-5 pb-36'
        contentContainerStyle={{ paddingTop: insets.top + 20 }}
        showsVerticalScrollIndicator={false}
      >
        <View className='flex-row items-center justify-between gap-4'>
          <View className='flex-1 gap-1'>
            <Typography
              variant='labelSmall'
              className='tracking-widest text-primary'
            >
              MONDAY, PROJECT OVERVIEW
            </Typography>
            <Typography variant='headlineLarge'>Good morning</Typography>
            <Typography variant='bodyMedium' className='text-muted-foreground'>
              A clear plan makes room for great work.
            </Typography>
          </View>
          <View className='size-12 items-center justify-center rounded-full bg-secondary'>
            <Avatar size='lg'>
              <AvatarFallback>TI</AvatarFallback>
            </Avatar>
          </View>
        </View>

        <Card variant='filled' className='rounded-4xl py-5'>
          <CardHeader>
            <View className='flex-row items-center justify-between'>
              <Badge variant='outlined' startIcon={SparklesIcon}>
                <Typography>YOUR WORKSPACE</Typography>
              </Badge>
              <Button
                variant='text'
                size='xs'
                shape='square'
                accessibilityLabel='Show project information'
                onPress={() =>
                  toast.info('Project Aurora', {
                    description: 'Your personal space for focused work.',
                  })
                }
              >
                <Icon as={CircleHelpIcon} />
              </Button>
            </View>
            <CardTitle variant='headlineSmall'>Project Aurora</CardTitle>
            <CardDescription>
              Bring ideas to life, one thoughtful step at a time.
            </CardDescription>
          </CardHeader>
          <CardContent className='gap-3'>
            <View className='flex-row items-end justify-between'>
              <View className='gap-1'>
                <Typography variant='displaySmall' className='tabular-nums'>
                  {progress}%
                </Typography>
                <Typography
                  variant='labelSmall'
                  className='text-muted-foreground'
                >
                  Overall progress
                </Typography>
              </View>
              <View className='items-end gap-1'>
                <Typography variant='titleMedium' className='tabular-nums'>
                  {completedCount}/{tasks.length}
                </Typography>
                <Typography
                  variant='labelSmall'
                  className='text-muted-foreground'
                >
                  Tasks completed
                </Typography>
              </View>
            </View>
            <View
              className='h-3 overflow-hidden rounded-full bg-background'
              accessibilityRole='progressbar'
              accessibilityValue={{ min: 0, max: 100, now: progress }}
              accessibilityLabel='Project completion'
            >
              <View
                className='h-full rounded-full bg-primary'
                style={{ width: `${progress}%` }}
              />
            </View>
          </CardContent>
          <CardFooter className='items-center justify-between'>
            <View className='flex-row items-center gap-2'>
              <Avatar size='sm'>
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <Avatar size='sm'>
                <AvatarFallback>MR</AvatarFallback>
              </Avatar>
              <Typography
                variant='labelSmall'
                className='text-muted-foreground'
              >
                +2 collaborators
              </Typography>
            </View>
            <Badge>
              <Typography>{remainingCount} remaining</Typography>
            </Badge>
          </CardFooter>
        </Card>

        <View className='gap-3'>
          <View className='flex-row items-center justify-between gap-3'>
            <View className='flex-1 gap-1'>
              <Typography variant='titleLarge'>Your tasks</Typography>
              <Typography variant='bodySmall' className='text-muted-foreground'>
                Stay close to what matters today.
              </Typography>
            </View>
            <Button
              variant='tonal'
              size='sm'
              startIcon={PlusIcon}
              onPress={() => setCreateOpen(true)}
            >
              New task
            </Button>
          </View>

          <Input
            label='Search tasks'
            placeholder='Search your tasks'
            leading={<Icon as={SearchIcon} />}
            value={search}
            onChangeText={setSearch}
            returnKeyType='search'
          />

          <Select
            value={filter}
            onValueChange={setFilter}
            options={FILTER_OPTIONS}
          >
            <SelectTrigger>
              <SelectValue placeholder='Filter tasks' />
            </SelectTrigger>
            <SelectContent title='Filter tasks'>
              {Object.entries(FILTER_OPTIONS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  <Typography>{label}</Typography>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Card variant='outlined' className='rounded-3xl'>
            <CardContent className='gap-1 py-2'>
              {visibleTasks.length ? (
                visibleTasks.map((task, index) => (
                  <View key={task.id}>
                    <View className='flex-row items-center gap-2 py-2'>
                      <View className='min-w-0 flex-1'>
                        <Checkbox
                          label={task.title}
                          description={task.description}
                          value={task.completed}
                          onValueChange={(value) => toggleTask(task.id, value)}
                        />
                      </View>
                      <View className='items-end gap-1.5'>
                        <Badge variant='outlined' className='h-7 px-2.5'>
                          <Typography variant='labelSmall'>{task.category}</Typography>
                        </Badge>
                        <View
                          className={`flex-row items-center gap-1.5 rounded-full px-2.5 py-1 ${PRIORITY_STYLES[task.priority].pill}`}
                        >
                          <View className={`size-1.5 rounded-full ${PRIORITY_STYLES[task.priority].dot}`} />
                          <Typography
                            variant='labelSmall'
                            className={PRIORITY_STYLES[task.priority].text}
                          >
                            {PRIORITY_LABELS[task.priority]}
                          </Typography>
                        </View>
                      </View>
                      <Button
                        variant='text'
                        size='xs'
                        shape='square'
                        accessibilityLabel={`Delete ${task.title}`}
                        onPress={() => openDeleteDialog(task.id)}
                      >
                        <Icon
                          as={Trash2Icon}
                          className='text-muted-foreground'
                        />
                      </Button>
                    </View>
                    {index < visibleTasks.length - 1 ? <Separator /> : null}
                  </View>
                ))
              ) : (
                <View className='items-center gap-2 py-8'>
                  <Typography variant='titleMedium'>No tasks found</Typography>
                  <Typography
                    variant='bodySmall'
                    className='text-center text-muted-foreground'
                  >
                    Try a different search or filter.
                  </Typography>
                  <Button
                    variant='text'
                    size='sm'
                    onPress={() => {
                      setSearch('')
                      setFilter('all')
                    }}
                  >
                    Clear filters
                  </Button>
                </View>
              )}
            </CardContent>
          </Card>
        </View>

        <Card variant='elevated' className='rounded-3xl'>
          <CardHeader>
            <View className='flex-row items-center justify-between'>
              <CardDescription>NEXT MILESTONE</CardDescription>
              <Badge variant='outlined' startIcon={CalendarDaysIcon}>
                <Typography>UPCOMING</Typography>
              </Badge>
            </View>
            <CardTitle>Product review</CardTitle>
            <CardDescription>
              Pick a date for your next project checkpoint.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DatePicker
              mode='date'
              value={draftDueDate}
              onValueChange={(value) => {
                if (value instanceof Date) setDraftDueDate(value)
              }}
            >
              <DatePickerTrigger>
                <DatePickerValue placeholder='Choose a date' />
              </DatePickerTrigger>
              <DatePickerContent>
                <DatePickerDate title='Choose milestone date' />
              </DatePickerContent>
            </DatePicker>
          </CardContent>
          <CardFooter className='justify-between'>
            <Typography variant='labelSmall' className='text-muted-foreground'>
              {draftDueDate.toLocaleDateString()}
            </Typography>
            <Button
              variant='text'
              size='xs'
              onPress={() =>
                toast.success('Milestone date saved', {
                  description: 'Your project timeline has been updated.',
                })
              }
            >
              Save date
            </Button>
          </CardFooter>
        </Card>

        <View className='gap-3'>
          <View className='gap-1'>
            <Typography variant='titleLarge'>Preferences</Typography>
            <Typography variant='bodySmall' className='text-muted-foreground'>
              Make your workspace work the way you do.
            </Typography>
          </View>
          <Accordion defaultValue='notifications'>
            <AccordionItem value='notifications'>
              <AccordionTrigger>
                <View className='flex-row items-center gap-3'>
                  <Icon as={BellIcon} className='text-muted-foreground' />
                  <Typography variant='titleSmall'>Notifications</Typography>
                </View>
              </AccordionTrigger>
              <AccordionContent>
                <Switch
                  label='Task reminders'
                  description='Get notified when a task is due.'
                  value={remindersEnabled}
                  onValueChange={setRemindersEnabled}
                />
              </AccordionContent>
            </AccordionItem>
            <Separator />
            <AccordionItem value='digest'>
              <AccordionTrigger>
                <View className='flex-row items-center gap-3'>
                  <Icon
                    as={CalendarDaysIcon}
                    className='text-muted-foreground'
                  />
                  <Typography variant='titleSmall'>Weekly digest</Typography>
                </View>
              </AccordionTrigger>
              <AccordionContent>
                <Switch
                  label='Send me a weekly summary'
                  description='A quick recap of progress every Friday.'
                  value={weeklyDigest}
                  onValueChange={setWeeklyDigest}
                />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </View>

        <View className='gap-2 rounded-3xl bg-secondary p-4'>
          <Typography variant='titleMedium'>Keep the momentum</Typography>
          <Typography variant='bodySmall' className='text-muted-foreground'>
            You have {remainingCount} {remainingCount === 1 ? 'task' : 'tasks'}{' '}
            left. Every small step counts.
          </Typography>
          <Button
            variant='text'
            size='sm'
            className='self-start'
            endIcon={ChevronRightIcon}
            onPress={() =>
              toast.info('You are making progress', {
                description: `${completedCount} tasks completed in this project.`,
              })
            }
          >
            View progress
          </Button>
        </View>
      </ScrollView>

      <Fab
        className='absolute right-5'
        style={{ bottom: Math.max(insets.bottom, 16) + 16 }}
        accessibilityLabel='Create a new task'
        onPress={() => setCreateOpen(true)}
      >
        <Icon as={PlusIcon} />
      </Fab>

      <BottomSheet open={createOpen} onOpenChange={setCreateOpen}>
        <BottomSheetContent snapPoints={[0.72, 0.9]}>
          <BottomSheetHeader>
            <BottomSheetTitle>Create a task</BottomSheetTitle>
            <BottomSheetDescription>
              Add a task to Project Aurora and choose how to track it.
            </BottomSheetDescription>
          </BottomSheetHeader>

          <Input
            label='Task name'
            placeholder='What needs to get done?'
            value={draftTitle}
            onChangeText={setDraftTitle}
            returnKeyType='done'
          />

          <View className='gap-2'>
            <Typography variant='titleSmall'>Category</Typography>
            <RadioGroup
              accessibilityLabel='Task category'
              value={draftCategory}
              onValueChange={(value) => setDraftCategory(value as TaskCategory)}
            >
              <RadioGroupItem value='Design' label='Design' />
              <RadioGroupItem value='Development' label='Development' />
              <RadioGroupItem value='Planning' label='Planning' />
            </RadioGroup>
          </View>

          <View className='gap-2'>
            <Typography variant='titleSmall'>Priority</Typography>
            <RadioGroup
              accessibilityLabel='Task priority'
              value={draftPriority}
              onValueChange={(value) => setDraftPriority(value as TaskPriority)}
            >
              <RadioGroupItem value='low' label='Low' />
              <RadioGroupItem value='normal' label='Normal' />
              <RadioGroupItem value='high' label='High' />
            </RadioGroup>
          </View>

          <BottomSheetFooter>
            <Button
              variant='outlined'
              size='md'
              onPress={() => setCreateOpen(false)}
            >
              Cancel
            </Button>
            <Button
              size='md'
              disabled={!draftTitle.trim()}
              onPress={createTask}
            >
              Add task
            </Button>
          </BottomSheetFooter>
        </BottomSheetContent>
      </BottomSheet>

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this task?</AlertDialogTitle>
            <AlertDialogDescription>
              {taskBeingDeleted
                ? `“${taskBeingDeleted.title}” will be permanently removed from this project.`
                : 'This task will be permanently removed from this project.'}{' '}
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className='gap-2'>
            <AlertDialogClose>Cancel</AlertDialogClose>
            <AlertDialogAction variant='filled' onPress={confirmDelete}>
              Delete task
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
