import * as React from 'react'
import { View } from 'react-native'

import type { DateRange } from '@/lib/calendar'

import { Showcase, ShowcaseSection } from '@/components/showcase'
import { Button } from '@/components/ui/button'
import {
  DatePicker,
  DatePickerContent,
  DatePickerDate,
  DatePickerDateRange,
  DatePickerTime,
  DatePickerTrigger,
  DatePickerValue,
} from '@/components/ui/date-picker'
import { Typography } from '@/components/ui/typography'

function ValueDisplay({
  label,
  value,
}: Readonly<{
  label: string
  value: string
}>) {
  return (
    <View className='gap-1'>
      <Typography variant='labelSmall' className='text-muted-foreground'>
        {label}
      </Typography>
      <Typography variant='bodyMedium'>{value}</Typography>
    </View>
  )
}

function formatValue(value?: Date) {
  return value ? value.toLocaleString() : 'Not selected'
}

function formatRange(value?: DateRange) {
  if (!value?.from) return 'Not selected'
  if (!value.to) return `${value.from.toLocaleDateString()} – ...`

  return `${value.from.toLocaleDateString()} – ${value.to.toLocaleDateString()}`
}

export default function DatePickersScreen() {
  // oxlint-disable-next-line react/hook-use-state
  const [today] = React.useState(() => new Date())
  const [date, setDate] = React.useState<Date>()
  const [time, setTime] = React.useState<Date>()
  const [steppedTime, setSteppedTime] = React.useState<Date>()
  const [datetime, setDatetime] = React.useState<Date>()
  const [range, setRange] = React.useState<DateRange>()
  const [controlledDate, setControlledDate] = React.useState(today)

  const minDate = React.useMemo(() => {
    const value = new Date(today)
    value.setDate(value.getDate() - 7)
    return value
  }, [today])

  const maxDate = React.useMemo(() => {
    const value = new Date(today)
    value.setDate(value.getDate() + 30)
    return value
  }, [today])

  return (
    <Showcase
      title='Date pickers'
      description='Choose a date, time, combined date and time, or a range with the same consistent selection flow.'
    >
      <ShowcaseSection
        title='Date'
        description='Select a single calendar date.'
      >
        <View className='gap-3'>
          <DatePicker
            mode='date'
            supportingText='Choose the day you would like to schedule.'
            value={date}
            onValueChange={(value) =>
              setDate(value instanceof Date ? value : undefined)
            }
          >
            <DatePickerTrigger>
              <DatePickerValue placeholder='Select a date' />
            </DatePickerTrigger>
            <DatePickerContent>
              <DatePickerDate title='Choose a date' />
            </DatePickerContent>
          </DatePicker>
          <ValueDisplay
            label='SELECTED DATE'
            value={date ? date.toLocaleDateString() : 'Not selected'}
          />
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Time'
        description='Choose a time without leaving the current screen.'
      >
        <View className='gap-3'>
          <DatePicker
            mode='time'
            value={time}
            onValueChange={(value) =>
              setTime(value instanceof Date ? value : undefined)
            }
          >
            <DatePickerTrigger>
              <DatePickerValue placeholder='Select a time' />
            </DatePickerTrigger>
            <DatePickerContent>
              <DatePickerTime title='Choose a time' />
            </DatePickerContent>
          </DatePicker>
          <ValueDisplay
            label='SELECTED TIME'
            value={
              time
                ? time.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })
                : 'Not selected'
            }
          />
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Time intervals'
        description='Use step to control the time increment. Steps of 60 seconds or more hide the seconds column.'
      >
        <View className='gap-3'>
          <DatePicker
            mode='time'
            step={300}
            value={steppedTime}
            onValueChange={(value) =>
              setSteppedTime(value instanceof Date ? value : undefined)
            }
          >
            <DatePickerTrigger>
              <DatePickerValue placeholder='Select time in 5-minute steps' />
            </DatePickerTrigger>
            <DatePickerContent>
              <DatePickerTime title='Choose a time (5-minute steps)' />
            </DatePickerContent>
          </DatePicker>
          <ValueDisplay
            label='SELECTED TIME · 5-MINUTE STEPS'
            value={
              steppedTime
                ? steppedTime.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : 'Not selected'
            }
          />
          <Typography variant='bodySmall' className='text-muted-foreground'>
            Try step={300} for 5-minute increments, or step={30} to show seconds
            with 30-second increments.
          </Typography>
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Date and time'
        description='Combine calendar and time selection in one flow.'
      >
        <View className='gap-3'>
          <DatePicker
            mode='datetime'
            value={datetime}
            onValueChange={(value) =>
              setDatetime(value instanceof Date ? value : undefined)
            }
          >
            <DatePickerTrigger>
              <DatePickerValue placeholder='Select date and time' />
            </DatePickerTrigger>

            <DatePickerContent>
              <DatePickerDate title='Choose a date' />
              <DatePickerTime title='Choose a time' />
            </DatePickerContent>
          </DatePicker>
          <ValueDisplay
            label='SELECTED DATE AND TIME'
            value={formatValue(datetime)}
          />
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Date range'
        description='Select a start and end date for a period.'
      >
        <View className='gap-3'>
          <DatePicker
            mode='date-range'
            errorMessage={
              range?.from && range.to
                ? undefined
                : 'Choose both a start and end date.'
            }
            value={range}
            onValueChange={(value) =>
              setRange(value && !(value instanceof Date) ? value : undefined)
            }
          >
            <DatePickerTrigger>
              <DatePickerValue placeholder='Select a date range' />
            </DatePickerTrigger>
            <DatePickerContent>
              <DatePickerDateRange title='Choose a date range' />
            </DatePickerContent>
          </DatePicker>
          <ValueDisplay label='SELECTED RANGE' value={formatRange(range)} />
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Controlled value'
        description='External actions can update the selected date.'
      >
        <View className='gap-3'>
          <DatePicker
            mode='date'
            value={controlledDate}
            onValueChange={(value) => {
              if (value instanceof Date) setControlledDate(value)
            }}
          >
            <DatePickerTrigger>
              <DatePickerValue />
            </DatePickerTrigger>

            <DatePickerContent>
              <DatePickerDate title='Choose a date' />
            </DatePickerContent>
          </DatePicker>
          <ValueDisplay
            label='CURRENT VALUE'
            value={formatValue(controlledDate)}
          />
          <View className='flex-row flex-wrap gap-2'>
            <Button
              variant='outlined'
              onPress={() => setControlledDate(new Date())}
            >
              Today
            </Button>
            <Button
              variant='outlined'
              onPress={() => {
                const next = new Date()
                next.setDate(next.getDate() + 7)
                setControlledDate(next)
              }}
            >
              Next week
            </Button>
          </View>
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Date constraints'
        description='Dates before or after the allowed range cannot be selected.'
      >
        <DatePicker mode='date' min={minDate} max={maxDate}>
          <DatePickerTrigger>
            <DatePickerValue placeholder='Select within the allowed range' />
          </DatePickerTrigger>
          <DatePickerContent>
            <DatePickerDate title='Available dates' />
          </DatePickerContent>
        </DatePicker>
      </ShowcaseSection>

      <ShowcaseSection
        title='Locale and disabled state'
        description='Formatting follows the selected locale and respects disabled states.'
      >
        <View className='gap-3'>
          <Typography variant='labelMedium'>English (US)</Typography>
          <DatePicker mode='date' locale='en-US'>
            <DatePickerTrigger>
              <DatePickerValue />
            </DatePickerTrigger>
            <DatePickerContent>
              <DatePickerDate />
            </DatePickerContent>
          </DatePicker>

          <Typography variant='labelMedium'>Vietnamese</Typography>
          <DatePicker mode='date' locale='vi-VN'>
            <DatePickerTrigger>
              <DatePickerValue />
            </DatePickerTrigger>
            <DatePickerContent>
              <DatePickerDate />
            </DatePickerContent>
          </DatePicker>

          <DatePicker mode='date' disabled>
            <DatePickerTrigger>
              <DatePickerValue placeholder='Disabled date picker' />
            </DatePickerTrigger>
            <DatePickerContent>
              <DatePickerDate />
            </DatePickerContent>
          </DatePicker>
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
