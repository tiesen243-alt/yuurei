import type { VariantProps } from 'cva'
import type { LucideIcon } from 'lucide-react-native'

import { cn } from 'cn'
import { cva } from 'cva'
import {
  CircleCheckIcon,
  CircleExclamationPointIcon,
  CircleXIcon,
  InfoIcon,
} from 'lucide-react-native'
import * as React from 'react'
import {
  Animated,
  PanResponder,
  useAnimatedValue,
  useAnimatedValueXY,
  useWindowDimensions,
  View,
} from 'react-native'

import { Icon } from '@/components/ui/icon'
import { Portal } from '@/components/ui/portal'
import { Typography, TypographyContext } from '@/components/ui/typography'

type ToastType = 'default' | 'info' | 'warning' | 'success' | 'error'

interface ToastOptions {
  type?: ToastType
  description?: React.ReactNode
  timeout?: number
}

interface ToastData {
  id: number
  title: React.ReactNode
  type: ToastType
  description?: React.ReactNode
}

interface ToastTimer {
  timer?: ReturnType<typeof setTimeout>
  remaining: number
  startedAt: number
}

const MAX_TOASTS = 3
const DEFAULT_TIMEOUT = 3000
const SWIPE_THRESHOLD = 80
const SWIPE_VELOCITY = 0.5

let nextId = 0
let state = { toasts: [] as ToastData[] }

const listeners = new Set<() => void>()
const timers = new Map<number, ToastTimer>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return state
}

function updateToasts(toasts: ToastData[]) {
  state = { toasts }
  for (const listener of listeners) listener()
}

function clearToastTimer(id: number) {
  const entry = timers.get(id)
  if (entry?.timer) clearTimeout(entry.timer)
  timers.delete(id)
}

function dismissToast(id: number) {
  clearToastTimer(id)
  if (!state.toasts.some((item) => item.id === id)) return
  updateToasts(state.toasts.filter((item) => item.id !== id))
}

function scheduleToast(id: number, remaining: number) {
  const entry = timers.get(id)
  if (!entry) timers.set(id, { remaining, startedAt: Date.now() })

  const current = timers.get(id)
  if (!current) return

  if (current.timer) clearTimeout(current.timer)

  current.remaining = remaining
  current.startedAt = Date.now()

  if (remaining <= 0) return dismissToast(id)
  current.timer = setTimeout(() => dismissToast(id), remaining)
}

function pauseToast(id: number) {
  const entry = timers.get(id)
  if (!entry?.timer) return

  clearTimeout(entry.timer)

  entry.remaining = Math.max(
    0,
    entry.remaining - (Date.now() - entry.startedAt)
  )
  entry.timer = undefined
}

function resumeToast(id: number) {
  const entry = timers.get(id)
  if (!entry || entry.timer) return

  scheduleToast(id, entry.remaining)
}

function showToast(title: React.ReactNode, options: ToastOptions = {}) {
  const id = ++nextId

  const item: ToastData = {
    id,
    title,
    type: options.type ?? 'default',
    description: options.description,
  }

  const toasts = [...state.toasts, item]

  while (toasts.length > MAX_TOASTS) {
    const removed = toasts.shift()
    if (removed) clearToastTimer(removed.id)
  }

  updateToasts(toasts)

  const timeout = options.timeout ?? DEFAULT_TIMEOUT
  if (timeout > 0) scheduleToast(id, timeout)

  return id
}

const toastVariants = cva({
  base: 'text-sm',
  variants: {
    variant: {
      default: 'text-popover-foreground',
      info: 'text-blue-600 dark:text-blue-400',
      warning: 'text-yellow-600 dark:text-yellow-400',
      success: 'text-green-600 dark:text-green-400',
      error: 'text-red-600 dark:text-red-400',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

type ToastVariant = NonNullable<VariantProps<typeof toastVariants>['variant']>

const icons: Partial<Record<ToastVariant, LucideIcon>> = {
  info: InfoIcon,
  warning: CircleExclamationPointIcon,
  success: CircleCheckIcon,
  error: CircleXIcon,
}

const springConfig = {
  damping: 18,
  stiffness: 180,
  useNativeDriver: true,
} as const

function ToastItem({
  toast: item,
  position,
  onDismiss,
}: Readonly<{
  toast: ToastData
  position: 'top' | 'bottom'
  onDismiss: (id: number) => void
}>) {
  const { width } = useWindowDimensions()

  const initialY = position === 'top' ? -32 : 32

  const translateY = useAnimatedValue(initialY)
  const opacity = useAnimatedValue(0)
  const drag = useAnimatedValueXY({ x: 0, y: 0 })

  const isDismissing = React.useRef(false)

  React.useEffect(() => {
    const animation = Animated.parallel([
      Animated.spring(translateY, { toValue: 0, ...springConfig }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }),
    ])

    animation.start()

    return () => animation.stop()
  }, [opacity, translateY])

  const dismiss = React.useCallback(
    (direction: 'left' | 'right') => {
      if (isDismissing.current) return

      isDismissing.current = true

      pauseToast(item.id)

      Animated.parallel([
        Animated.timing(drag.x, {
          toValue: direction === 'left' ? -width : width,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) onDismiss(item.id)
      })
    },
    [drag.x, item.id, onDismiss, opacity, width]
  )

  const panResponder = React.useMemo(
    () =>
      // oxlint-disable-next-line react/refs
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,

        onMoveShouldSetPanResponder: (_, gesture) =>
          Math.abs(gesture.dx) > 8 &&
          Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.2,

        onPanResponderMove: (_, gesture) => {
          if (isDismissing.current) return
          drag.x.setValue(gesture.dx)
        },

        onPanResponderRelease: (_, gesture) => {
          if (isDismissing.current) return

          const shouldDismiss =
            Math.abs(gesture.dx) > SWIPE_THRESHOLD ||
            (Math.abs(gesture.dx) > 30 && Math.abs(gesture.vx) > SWIPE_VELOCITY)

          if (shouldDismiss) return dismiss(gesture.dx > 0 ? 'right' : 'left')
          Animated.spring(drag.x, { toValue: 0, ...springConfig }).start()
        },

        onPanResponderTerminate: () => {
          if (isDismissing.current) return
          Animated.spring(drag.x, { toValue: 0, ...springConfig }).start()
        },

        onPanResponderTerminationRequest: () => false,
      }),
    [dismiss, drag.x]
  )

  const icon = icons[item.type]

  return (
    <Animated.View
      {...panResponder.panHandlers}
      data-slot='toast-item'
      onTouchStart={() => pauseToast(item.id)}
      onTouchEnd={() => resumeToast(item.id)}
      onTouchCancel={() => resumeToast(item.id)}
      style={{
        opacity,
        transform: [{ translateX: drag.x }, { translateY }],
      }}
      className='w-full flex-row items-start gap-2 rounded-xl border border-border bg-popover p-4'
      accessible
      accessibilityRole='alert'
      accessibilityLiveRegion='assertive'
    >
      <TypographyContext value={toastVariants({ variant: item.type })}>
        {icon && <Icon as={icon} data-slot='toast-item-icon' />}

        <View data-slot='toast-item-content' className='min-w-0 flex-1'>
          <Typography data-slot='toast-item-title' variant='labelLarge'>
            {item.title}
          </Typography>

          {item.description != null && (
            <Typography
              data-slot='toast-item-description'
              variant='labelSmall'
              className='mt-1 text-muted-foreground dark:text-muted-foreground'
            >
              {item.description}
            </Typography>
          )}
        </View>
      </TypographyContext>
    </Animated.View>
  )
}

function Toaster({
  position = 'bottom',
  className,
  ...props
}: React.ComponentProps<typeof View> & { position?: 'top' | 'bottom' }) {
  const { toasts } = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getSnapshot
  )

  return (
    <Portal name='toast'>
      <View
        data-slot='toast'
        pointerEvents='box-none'
        className={cn(
          'absolute right-4 left-4 z-50 gap-2',
          position === 'top' ? 'top-4' : 'bottom-4',
          className
        )}
        {...props}
      >
        {toasts.map((item) => (
          <ToastItem
            key={item.id}
            toast={item}
            position={position}
            onDismiss={dismissToast}
          />
        ))}
      </View>
    </Portal>
  )
}

const toast = {
  show: showToast,

  info: (title: React.ReactNode, options: ToastOptions = {}) =>
    showToast(title, { ...options, type: 'info' }),

  warn: (title: React.ReactNode, options: ToastOptions = {}) =>
    showToast(title, { ...options, type: 'warning' }),

  success: (title: React.ReactNode, options: ToastOptions = {}) =>
    showToast(title, { ...options, type: 'success' }),

  error: (title: React.ReactNode, options: ToastOptions = {}) =>
    showToast(title, { ...options, type: 'error' }),

  dismiss: dismissToast,

  dismissAll: () => {
    for (const id of timers.keys()) clearToastTimer(id)
    updateToasts([])
  },
}

export { Toaster, toast }
