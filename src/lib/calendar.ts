export interface DateRange {
  from?: Date
  to?: Date
}

export function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function addMonths(date: Date, amount: number) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1)
}

export function isSameDay(a?: Date, b?: Date) {
  if (!a || !b) return false

  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function isBeforeDay(a: Date, b: Date) {
  return (
    new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime() <
    new Date(b.getFullYear(), b.getMonth(), b.getDate()).getTime()
  )
}

export function isAfterDay(a: Date, b: Date) {
  return isBeforeDay(b, a)
}

export function isBetweenDays(date: Date, from?: Date, to?: Date) {
  if (!from || !to) return false

  return !isBeforeDay(date, from) && !isAfterDay(date, to)
}

export function getCalendarDays(month: Date, weekStartsOn = 1) {
  const first = startOfMonth(month)
  const offset = (first.getDay() - weekStartsOn + 7) % 7

  const start = new Date(first.getFullYear(), first.getMonth(), 1 - offset)

  return Array.from(
    { length: 42 },
    (_, index) =>
      new Date(start.getFullYear(), start.getMonth(), start.getDate() + index)
  )
}

export function setTime(date: Date, hours: number, minutes: number) {
  const result = new Date(date)
  result.setHours(hours, minutes, 0, 0)
  return result
}

export function formatDate(date: Date, locale = 'vi-VN') {
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}

export function formatTime(
  date: Date,
  locale = 'vi-VN',
  includeSeconds = false
) {
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    ...(includeSeconds ? { second: '2-digit' as const } : {}),
    hourCycle: 'h23',
  }).format(date)
}

export function formatDateTime(date: Date, locale = 'vi-VN') {
  return `${formatDate(date, locale)} ${formatTime(date, locale)}`
}
