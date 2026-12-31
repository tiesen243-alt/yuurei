import * as React from 'react'
import { View } from 'react-native'

import type { DateRange } from '@/lib/calendar'

import { Button } from '@/components/ui/button'
import {
  DatePicker,
  DatePickerContent,
  DatePickerDate,
  DatePickerDateRange,
  DatePickerTime,
  DatePickerTrigger,
} from '@/components/ui/date-picker'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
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
      <Typography variant='labelMedium' className='text-muted-foreground'>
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

  if (!value.to) {
    return `${value.from.toLocaleDateString()} – ...`
  }

  return `${value.from.toLocaleDateString()} – ${value.to.toLocaleDateString()}`
}

export default function DatePickersScreen() {
  // oxlint-disable-next-line react/hook-use-state
  const [today] = React.useState(() => new Date())

  const [date, setDate] = React.useState<Date>()
  const [time, setTime] = React.useState<Date>()
  const [datetime, setDatetime] = React.useState<Date>()
  const [range, setRange] = React.useState<DateRange>()

  const [controlledDate, setControlledDate] = React.useState(today)

  const minDate = React.useMemo(() => {
    const _date = today
    _date.setDate(_date.getDate() - 7)
    return _date
  }, [today])

  const maxDate = React.useMemo(() => {
    const _date = today
    _date.setDate(_date.getDate() + 30)
    return _date
  }, [today])

  return (
    <Showcase
      title='Date Picker'
      description='Select dates, times, date and time combinations, or date ranges.'
    >
      <ShowcaseSection title='Date'>
        <View className='gap-3'>
          <DatePicker
            mode='date'
            value={date}
            onValueChange={(value) =>
              setDate(value instanceof Date ? value : undefined)
            }
          >
            <DatePickerTrigger placeholder='Select a date' />
            <DatePickerContent>
              <DatePickerDate title='Choose a date' />
            </DatePickerContent>
          </DatePicker>

          <ValueDisplay label='Selected date' value={formatValue(date)} />
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Time'>
        <View className='gap-3'>
          <DatePicker
            mode='time'
            value={time}
            onValueChange={(value) =>
              setTime(value instanceof Date ? value : undefined)
            }
          >
            <DatePickerTrigger placeholder='Select a time' />
            <DatePickerContent>
              <DatePickerTime title='Choose a time' />
            </DatePickerContent>
          </DatePicker>

          <ValueDisplay
            label='Selected time'
            value={
              time
                ? time.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : 'Not selected'
            }
          />
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Date and time'>
        <View className='gap-3'>
          <DatePicker
            mode='datetime'
            value={datetime}
            onValueChange={(value) =>
              setDatetime(value instanceof Date ? value : undefined)
            }
          >
            <DatePickerTrigger placeholder='Select date and time' />
            <DatePickerContent>
              <DatePickerDate title='Choose a date' />
              <DatePickerTime title='Choose a time' />
            </DatePickerContent>
          </DatePicker>

          <ValueDisplay
            label='Selected date and time'
            value={formatValue(datetime)}
          />
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Date range'>
        <View className='gap-3'>
          <DatePicker
            mode='date-range'
            value={range}
            onValueChange={(value) =>
              setRange(value && !(value instanceof Date) ? value : undefined)
            }
          >
            <DatePickerTrigger placeholder='Select date range' />
            <DatePickerContent>
              <DatePickerDateRange title='Choose a date range' />
            </DatePickerContent>
          </DatePicker>

          <ValueDisplay label='Selected range' value={formatRange(range)} />
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Default value'>
        <View className='gap-3'>
          <DatePicker mode='date' defaultValue={today}>
            <DatePickerTrigger />
            <DatePickerContent>
              <DatePickerDate />
            </DatePickerContent>
          </DatePicker>

          <Typography variant='bodySmall' className='text-muted-foreground'>
            Initializes with the current date and manages its own value.
          </Typography>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Controlled value'>
        <View className='gap-3'>
          <DatePicker
            mode='date'
            value={controlledDate}
            onValueChange={(value) => {
              if (value instanceof Date) {
                setControlledDate(value)
              }
            }}
          >
            <DatePickerTrigger />
            <DatePickerContent>
              <DatePickerDate title='Controlled date' />
            </DatePickerContent>
          </DatePicker>

          <ValueDisplay
            label='Current value'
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

      <ShowcaseSection title='Min and max dates'>
        <View className='gap-3'>
          <DatePicker mode='date' min={minDate} max={maxDate}>
            <DatePickerTrigger placeholder='Select within 30 days' />
            <DatePickerContent>
              <DatePickerDate title='Available dates' />
            </DatePickerContent>
          </DatePicker>

          <Typography variant='bodySmall' className='text-muted-foreground'>
            Dates outside the allowed range are disabled.
          </Typography>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Locale'>
        <View className='gap-3'>
          <Typography variant='labelMedium'>English (US)</Typography>

          <DatePicker mode='date' locale='en-US'>
            <DatePickerTrigger />
            <DatePickerContent>
              <DatePickerDate />
            </DatePickerContent>
          </DatePicker>

          <Typography variant='labelMedium'>Vietnamese</Typography>

          <DatePicker mode='date' locale='vi-VN'>
            <DatePickerTrigger />
            <DatePickerContent>
              <DatePickerDate />
            </DatePickerContent>
          </DatePicker>
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Disabled'>
        <View className='gap-3'>
          <DatePicker mode='date' disabled>
            <DatePickerTrigger placeholder='Disabled date picker' />
            <DatePickerContent>
              <DatePickerDate />
            </DatePickerContent>
          </DatePicker>

          <DatePicker mode='date-range' disabled>
            <DatePickerTrigger placeholder='Disabled date range' />
            <DatePickerContent>
              <DatePickerDateRange />
            </DatePickerContent>
          </DatePicker>
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
