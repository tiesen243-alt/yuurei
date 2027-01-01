import { cn } from 'cn'
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  MinusIcon,
  PlusIcon,
} from 'lucide-react-native'
import * as React from 'react'
import { View } from 'react-native'

import type { DateRange } from '@/lib/calendar'

import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetFooter,
  BottomSheetHeader,
  BottomSheetTitle,
  BottomSheetTrigger,
} from '@/components/ui/bottom-sheet'
import { Button } from '@/components/ui/button'
import { Icon } from '@/components/ui/icon'
import { Typography } from '@/components/ui/typography'
import {
  addMonths,
  formatDate,
  formatTime,
  isAfterDay,
  isBetweenDays,
  isBeforeDay,
  isSameDay,
} from '@/lib/calendar'

type DatePickerValue = Date | DateRange | undefined
type DatePickerMode = 'date' | 'time' | 'datetime' | 'date-range'
type RangeTarget = 'from' | 'to'

interface Selection {
  draft: DatePickerValue
  rangeTarget: RangeTarget
}

interface DatePickerContextValue {
  value: DatePickerValue
  today: Date
  draft: DatePickerValue
  setDraft: (draft: DatePickerValue) => void

  min?: Date
  max?: Date
  locale: string
  disabled: boolean
  mode: DatePickerMode
  step: number
  errorMessage?: string
  supportingText?: string

  canConfirm: boolean
  rangeTarget: RangeTarget
  month: Date

  handleMonthChange: (date: Date) => void
  setRangeTarget: (target: RangeTarget) => void
  handleDateChange: (date: Date) => void
  handleOpenChange: () => void
  handleClose: () => void
  handleConfirm: () => void
}

const DatePickerContext = React.createContext<DatePickerContextValue | null>(
  null
)

function useDatePicker() {
  const context = React.useContext(DatePickerContext)
  if (!context) throw new Error('useDatePicker must be used inside DatePicker')
  return context
}

function getInitialDate(value: DatePickerValue, fallback: Date): Date {
  if (value instanceof Date) return value
  if (value?.from) return value.from
  return fallback
}

function isDateRange(value: DatePickerValue): value is DateRange {
  return value !== undefined && !(value instanceof Date)
}

function isDateDisabled(date: Date, min?: Date, max?: Date): boolean {
  return (
    Boolean(min && isBeforeDay(date, min)) ||
    Boolean(max && isAfterDay(date, max))
  )
}

function selectDate(
  { draft, rangeTarget }: Selection,
  date: Date,
  mode: DatePickerMode,
  today: Date
): Selection {
  if (mode !== 'date-range') {
    const next = new Date(draft instanceof Date ? draft : today)
    next.setFullYear(date.getFullYear(), date.getMonth(), date.getDate())
    return { draft: next, rangeTarget }
  }

  const from = isDateRange(draft) ? draft.from : undefined
  if (rangeTarget === 'from' || !from)
    return { draft: { from: date, to: undefined }, rangeTarget: 'to' }

  return {
    draft: isBeforeDay(date, from)
      ? { from: date, to: from }
      : { from, to: date },
    rangeTarget: 'from',
  }
}

function getWeekdays(locale: string): string[] {
  const monday = new Date(2024, 0, 1)
  const formatter = new Intl.DateTimeFormat(locale, { weekday: 'short' })

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday)
    date.setDate(monday.getDate() + index)
    return formatter.format(date)
  })
}

function getCalendarWeeks(month: Date): Date[][] {
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1)
  const mondayOffset = (firstDay.getDay() + 6) % 7

  const gridStart = new Date(
    firstDay.getFullYear(),
    firstDay.getMonth(),
    firstDay.getDate() - mondayOffset
  )

  const days = Array.from(
    { length: 42 },
    (_, index) =>
      new Date(
        gridStart.getFullYear(),
        gridStart.getMonth(),
        gridStart.getDate() + index
      )
  )

  return Array.from({ length: 6 }, (_, index) =>
    days.slice(index * 7, index * 7 + 7)
  )
}

function getDayState(day: Date, value?: Date, range?: DateRange) {
  const isStart = isSameDay(day, range?.from)
  const isEnd = isSameDay(day, range?.to)
  const inRange = isBetweenDays(day, range?.from, range?.to)
  const isRangeEndpoint = isStart || isEnd

  return {
    isStart,
    isEnd,
    inRange,
    isRangeDay: isRangeEndpoint || inRange,
    isSelected: isSameDay(day, value) || isRangeEndpoint,
  }
}

interface DatePickerProps extends Partial<
  Pick<
    DatePickerContextValue,
    'mode' | 'value' | 'min' | 'max' | 'locale' | 'disabled' | 'supportingText'
  >
> {
  defaultValue?: DatePickerValue
  step?: number
  errorMessage?: string
  onValueChange?: (value: DatePickerValue) => void
  children: React.ReactNode
}

function DatePicker({
  mode = 'date',
  step = 1,
  min,
  max,
  locale = 'en-US',

  defaultValue,
  value: valueProp,
  onValueChange,

  disabled = false,
  errorMessage,
  supportingText,

  children,
}: DatePickerProps) {
  if (!Number.isInteger(step) || step < 1 || step > 3599) {
    throw new RangeError(
      'DatePicker step must be an integer between 1 and 3599 seconds.'
    )
  }

  // oxlint-disable-next-line react/hook-use-state
  const [today] = React.useState(() => new Date())
  const initialValue =
    defaultValue ?? (mode === 'date-range' ? undefined : today)

  const [internalValue, setInternalValue] =
    React.useState<DatePickerValue>(initialValue)

  const isControlled = valueProp !== undefined
  const value = isControlled ? valueProp : internalValue

  const [open, setOpen] = React.useState(false)
  const [selection, setSelection] = React.useState<Selection>(() => ({
    draft: value,
    rangeTarget: 'from',
  }))

  const [month, setMonth] = React.useState(() => {
    const date = getInitialDate(value, today)
    return new Date(date.getFullYear(), date.getMonth(), 1)
  })

  const setDraft = React.useCallback((nextDraft: DatePickerValue) => {
    setSelection((current) => ({ ...current, draft: nextDraft }))
  }, [])

  const setRangeTarget = React.useCallback((target: RangeTarget) => {
    setSelection((current) => ({ ...current, rangeTarget: target }))
  }, [])

  const handleOpenChange = React.useCallback(() => {
    const date = getInitialDate(value, today)
    setMonth(new Date(date.getFullYear(), date.getMonth(), 1))
    setSelection({
      draft: value,
      rangeTarget:
        isDateRange(value) && value.from && !value.to ? 'to' : 'from',
    })

    setOpen(true)
  }, [today, value])

  const handleClose = React.useCallback(() => setOpen(false), [])

  const handleDateChange = React.useCallback(
    (date: Date) =>
      setSelection((current) => selectDate(current, date, mode, today)),
    [mode, today]
  )

  const handleConfirm = React.useCallback(() => {
    const matchesMode =
      mode === 'date-range'
        ? isDateRange(selection.draft)
        : selection.draft instanceof Date
    const nextValue = matchesMode ? selection.draft : undefined

    if (!isControlled) setInternalValue(nextValue)
    onValueChange?.(nextValue)

    setOpen(false)
  }, [selection.draft, isControlled, mode, onValueChange])

  const canConfirm =
    mode === 'date-range'
      ? Boolean(
          isDateRange(selection.draft) &&
          selection.draft.from &&
          selection.draft.to
        )
      : selection.draft instanceof Date

  const memoizedValue = React.useMemo<DatePickerContextValue>(
    () => ({
      value,
      today,
      draft: selection.draft,
      setDraft,
      min,
      max,
      locale,
      disabled,
      mode,
      step,
      errorMessage,
      supportingText,
      canConfirm,
      rangeTarget: selection.rangeTarget,
      month,
      handleMonthChange: setMonth,
      setRangeTarget,
      handleDateChange,
      handleOpenChange,
      handleClose,
      handleConfirm,
    }),
    [
      value,
      today,
      selection.draft,
      setDraft,
      min,
      max,
      locale,
      disabled,
      mode,
      step,
      errorMessage,
      supportingText,
      canConfirm,
      selection.rangeTarget,
      month,
      setRangeTarget,
      handleDateChange,
      handleOpenChange,
      handleClose,
      handleConfirm,
    ]
  )

  return (
    <DatePickerContext value={memoizedValue}>
      <BottomSheet data-slot='date-picker' open={open} onOpenChange={setOpen}>
        {children}
      </BottomSheet>
    </DatePickerContext>
  )
}

function DatePickerTrigger({
  variant = 'outlined',
  shape = 'square',
  size = 'md',
  className,

  accessibilityHint,
  accessibilityState,

  children,
  ...props
}: React.ComponentProps<typeof BottomSheetTrigger>) {
  const { mode, disabled, errorMessage, supportingText, handleOpenChange } =
    useDatePicker()
  const invalid = Boolean(errorMessage)
  const helperText = errorMessage ?? supportingText

  const triggerIcon = mode === 'time' ? ClockIcon : CalendarIcon

  return (
    <View className='w-full gap-1'>
      <BottomSheetTrigger
        data-slot='date-picker-trigger'
        disabled={disabled}
        variant={variant}
        shape={shape}
        size={size}
        className={cn(
          'justify-between rounded-l-md rounded-r-md pr-3 pl-4',
          invalid && 'border border-destructive',
          className
        )}
        accessibilityHint={accessibilityHint ?? errorMessage ?? supportingText}
        accessibilityState={{
          ...accessibilityState,
          ...(invalid ? { invalid: true } : {}),
        }}
        onPress={handleOpenChange}
        {...props}
      >
        {children}

        <Icon
          as={triggerIcon}
          className={invalid ? 'text-destructive' : 'text-muted-foreground'}
        />
      </BottomSheetTrigger>

      {helperText ? (
        <Typography
          variant='bodySmall'
          className={errorMessage ? 'text-destructive' : ''}
        >
          {helperText}
        </Typography>
      ) : null}
    </View>
  )
}

function DatePickerValue({
  variant = 'labelSmall',
  placeholder = 'Select date',
  ...props
}: React.ComponentProps<typeof Typography> & { placeholder?: string }) {
  const { mode, value, locale, step } = useDatePicker()

  const isUnselected =
    mode === 'date-range'
      ? !isDateRange(value) || !value.from
      : !(value instanceof Date)

  const displayValue = React.useMemo(() => {
    if (value instanceof Date) {
      if (mode === 'time') return formatTime(value, locale, step < 60)
      if (mode === 'datetime')
        return `${formatDate(value, locale)} ${formatTime(value, locale, step < 60)}`
      return formatDate(value, locale)
    }

    if (isDateRange(value)) {
      const { from, to } = value
      if (from && to)
        return `${formatDate(from, locale)} – ${formatDate(to, locale)}`
      if (from) return `${formatDate(from, locale)} – ...`
    }

    return placeholder
  }, [locale, mode, step, value, placeholder])

  return (
    <Typography
      data-slot='date-picker-value'
      variant={variant}
      className={isUnselected ? 'text-muted-foreground' : ''}
      {...props}
    >
      {displayValue}
    </Typography>
  )
}

function DatePickerContent({
  children,
  ...props
}: React.ComponentProps<typeof BottomSheetContent>) {
  const { mode, handleClose, canConfirm, handleConfirm } = useDatePicker()

  return (
    <BottomSheetContent
      data-slot='date-picker-content'
      snapPoints={[...(mode === 'datetime' ? [0.8] : [0.6]), 0.9]}
      {...props}
    >
      {children}

      <BottomSheetFooter>
        <Button variant='outlined' size='md' onPress={handleClose}>
          Cancel
        </Button>

        <Button
          variant='filled'
          size='md'
          disabled={!canConfirm}
          onPress={handleConfirm}
        >
          Confirm
        </Button>
      </BottomSheetFooter>
    </BottomSheetContent>
  )
}

const CalendarDay = ({
  day,
  locale,

  isStart,
  isEnd,
  inRange,
  isRangeDay,
  isSelected,
  isToday,
  sameMonth,
  disabled,

  onSelect,
}: Readonly<
  ReturnType<typeof getDayState> & {
    day: Date
    isToday: boolean
    sameMonth: boolean
    disabled: boolean
    locale: string
    onSelect: (date: Date) => void
  }
>) => (
  <Button
    variant={isSelected ? 'filled' : 'text'}
    shape='square'
    disabled={disabled}
    accessibilityLabel={new Intl.DateTimeFormat(locale, {
      dateStyle: 'full',
    }).format(day)}
    accessibilityState={{ selected: isSelected }}
    onPress={() => onSelect(day)}
    className={cn(
      'flex-1',
      isRangeDay && 'bg-accent/70',
      isSelected && 'bg-primary',
      (isStart || (inRange && !isEnd)) && 'rounded-r-none',
      (isEnd || (inRange && !isStart)) && 'rounded-l-none',
      !isSelected && isToday && 'border border-primary'
    )}
  >
    <Typography
      variant='bodyLarge'
      className={cn(
        'text-muted-foreground',
        sameMonth && 'text-foreground',
        inRange && 'font-medium text-accent-foreground',
        isSelected && 'font-semibold text-primary-foreground'
      )}
    >
      {day.getDate()}
    </Typography>
  </Button>
)

function DatePickerCalendar({
  value,
  range,
}: Readonly<{ value?: Date; range?: DateRange }>) {
  const {
    month,
    today,
    min,
    max,
    locale,
    handleMonthChange,
    handleDateChange,
  } = useDatePicker()

  const weekdays = React.useMemo(() => getWeekdays(locale), [locale])
  const weeks = React.useMemo(() => getCalendarWeeks(month), [month])

  const monthLabel = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        month: 'long',
        year: 'numeric',
      }).format(month),
    [locale, month]
  )

  const canGoPrevious =
    !min || month > new Date(min.getFullYear(), min.getMonth(), 1)
  const canGoNext =
    !max || new Date(month.getFullYear(), month.getMonth() + 1, 1) <= max

  return (
    <View className='gap-3'>
      <View className='flex-row items-center justify-between'>
        <Button
          variant='tonal'
          shape='round'
          accessibilityLabel='Previous month'
          disabled={!canGoPrevious}
          onPress={() => handleMonthChange(addMonths(month, -1))}
        >
          <Icon as={ChevronLeftIcon} />
        </Button>

        <Typography variant='labelLarge'>{monthLabel}</Typography>

        <Button
          variant='tonal'
          shape='round'
          accessibilityLabel='Next month'
          disabled={!canGoNext}
          onPress={() => handleMonthChange(addMonths(month, 1))}
        >
          <Icon as={ChevronRightIcon} />
        </Button>
      </View>

      <View className='flex-row'>
        {weekdays.map((day, index) => (
          <View key={`${day}-${index}`} className='flex-1 items-center'>
            <Typography variant='bodyLarge' className='text-muted-foreground'>
              {day}
            </Typography>
          </View>
        ))}
      </View>

      <View className='gap-1'>
        {weeks.map((week) => (
          <View key={week[0]?.toISOString()} className='flex-row'>
            {week.map((day) => (
              <CalendarDay
                key={day.toISOString()}
                day={day}
                {...getDayState(day, value, range)}
                isToday={isSameDay(day, today)}
                sameMonth={day.getMonth() === month.getMonth()}
                disabled={isDateDisabled(day, min, max)}
                locale={locale}
                onSelect={handleDateChange}
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  )
}

function DatePickerDate({
  title = 'Select date',
}: Readonly<{ title?: string }>) {
  const { draft, today } = useDatePicker()
  const selectedDate = draft instanceof Date ? draft : today

  return (
    <>
      <BottomSheetHeader>
        <BottomSheetTitle>{title}</BottomSheetTitle>
      </BottomSheetHeader>

      <DatePickerCalendar value={selectedDate} />
    </>
  )
}

function TimeColumn({
  label,
  value,
  onStep,
}: Readonly<{
  value: number
  label: string
  onStep: (amount: number) => void
}>) {
  return (
    <View className='items-center gap-3'>
      <Button
        variant='tonal'
        shape='square'
        accessibilityLabel={`Increase ${label}`}
        onPress={() => onStep(1)}
      >
        <Icon as={PlusIcon} />
      </Button>

      <Typography variant='displayLarge' className='tabular-nums'>
        {String(value).padStart(2, '0')}
      </Typography>

      <Button
        variant='tonal'
        shape='square'
        accessibilityLabel={`Decrease ${label}`}
        onPress={() => onStep(-1)}
      >
        <Icon as={MinusIcon} />
      </Button>
    </View>
  )
}

function DatePickerTime({
  title = 'Select time',
}: Readonly<{ title?: string }>) {
  const { draft, today, step, setDraft } = useDatePicker()

  const value = draft instanceof Date ? draft : today

  const showSeconds = step < 60
  const minuteStep = Math.max(1, Math.floor(step / 60))

  const updateTime = (
    unit: 'hours' | 'minutes' | 'seconds',
    amount: number
  ) => {
    const next = new Date(value)

    switch (unit) {
      case 'hours':
        next.setHours((value.getHours() + amount + 24) % 24)
        break
      case 'minutes':
        next.setMinutes((value.getMinutes() + amount * minuteStep + 60) % 60)
        break
      case 'seconds':
        next.setSeconds((value.getSeconds() + amount * step + 60) % 60)
        break
      default:
        break
    }

    setDraft(next)
  }

  return (
    <>
      <BottomSheetHeader>
        <BottomSheetTitle>{title}</BottomSheetTitle>
      </BottomSheetHeader>

      <View className='flex-row items-center justify-center gap-6 py-4'>
        <TimeColumn
          value={value.getHours()}
          label='hour'
          onStep={(amount) => updateTime('hours', amount)}
        />

        <Typography variant='displayLarge' className='-mt-2'>
          :
        </Typography>

        <TimeColumn
          value={value.getMinutes()}
          label='minute'
          onStep={(amount) => updateTime('minutes', amount)}
        />

        {showSeconds ? (
          <>
            <Typography variant='displayLarge' className='-mt-2'>
              :
            </Typography>

            <TimeColumn
              value={value.getSeconds()}
              label='second'
              onStep={(amount) => updateTime('seconds', amount)}
            />
          </>
        ) : null}
      </View>
    </>
  )
}

function RangeField({
  label,
  target,
}: Readonly<{ target: RangeTarget; label: string }>) {
  const { draft, locale, rangeTarget, setRangeTarget } = useDatePicker()
  const date = isDateRange(draft) ? draft[target] : undefined

  return (
    <Button
      variant={rangeTarget === target ? 'tonal' : 'outlined'}
      shape='square'
      size='md'
      className='flex-1 flex-col items-start gap-0.5'
      accessibilityState={{ selected: rangeTarget === target }}
      onPress={() => setRangeTarget(target)}
    >
      <Typography variant='labelMedium' className='text-muted-foreground'>
        {label}
      </Typography>

      <Typography variant='bodyLarge' className='text-foreground'>
        {date ? formatDate(date, locale) : 'Select'}
      </Typography>
    </Button>
  )
}

function DatePickerDateRange({
  title = 'Select date range',
}: Readonly<{ title?: string }>) {
  const { draft, rangeTarget } = useDatePicker()

  const range = isDateRange(draft) ? draft : undefined
  const selectedDate = range?.[rangeTarget]

  return (
    <>
      <BottomSheetHeader>
        <BottomSheetTitle>{title}</BottomSheetTitle>
      </BottomSheetHeader>

      <DatePickerCalendar value={selectedDate} range={range} />

      <View className='flex-row gap-2'>
        <RangeField target='from' label='Start date' />
        <RangeField target='to' label='End date' />
      </View>
    </>
  )
}

export {
  DatePicker,
  DatePickerTrigger,
  DatePickerValue,
  DatePickerContent,
  DatePickerDate,
  DatePickerTime,
  DatePickerDateRange,
}
