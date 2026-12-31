// oxlint-disable react/set-state-in-effect react/refs
import { cn } from 'cn'
import * as React from 'react'
import {
  Animated,
  Modal,
  PanResponder,
  Pressable,
  ScrollView,
  View,
  useAnimatedValue,
  useWindowDimensions,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { Button } from '@/components/ui/button'
import { Typography } from '@/components/ui/typography'

interface BottomSheetContextValue {
  onOpenChange: (open: boolean) => void
  open: boolean
}

const BottomSheetContext = React.createContext<BottomSheetContextValue | null>(
  null
)

function useBottomSheet() {
  const context = React.use(BottomSheetContext)
  if (!context)
    throw new Error('useBottomSheet must be used inside BottomSheet')
  return context
}

interface BottomSheetProps {
  children: React.ReactNode
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  open?: boolean
}

function BottomSheet({
  children,
  defaultOpen = false,
  onOpenChange,
  open,
}: BottomSheetProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)

  const isOpen = open ?? uncontrolledOpen

  const handleOpenChange = React.useCallback(
    (nextOpen: boolean) => {
      if (open === undefined) setUncontrolledOpen(nextOpen)
      onOpenChange?.(nextOpen)
    },
    [open, onOpenChange]
  )

  const contextValue = React.useMemo(
    () => ({ open: isOpen, onOpenChange: handleOpenChange }),
    [isOpen, handleOpenChange]
  )

  return (
    <BottomSheetContext value={contextValue}>{children}</BottomSheetContext>
  )
}

function BottomSheetTrigger({
  onPress,
  ...props
}: React.ComponentProps<typeof Button>) {
  const ctx = useBottomSheet()

  return (
    <Button
      {...props}
      data-slot='bottom-sheet-trigger'
      onPress={(event) => {
        onPress?.(event)
        ctx.onOpenChange(true)
      }}
    />
  )
}

interface BottomSheetContentProps extends React.ComponentProps<typeof View> {
  children: React.ReactNode
  contentContainerClassName?: string
  snapPoints?: readonly number[]
}

const DEFAULT_BOTTOM_SHEET_SNAP_POINTS = [0.33, 0.67, 0.9] as const

function findNearestSnapIndex(
  snapHeights: readonly number[],
  targetHeight: number
) {
  if (snapHeights.length === 0) return 0

  let nearestIndex = 0
  let nearestDistance = Infinity

  for (let index = 0; index < snapHeights.length; index += 1) {
    const height = snapHeights[index] ?? 0
    const distance = Math.abs(height - targetHeight)

    if (distance < nearestDistance) {
      nearestDistance = distance
      nearestIndex = index
    }
  }

  return nearestIndex
}

function BottomSheetContent({
  children,
  className,
  contentContainerClassName,
  snapPoints = DEFAULT_BOTTOM_SHEET_SNAP_POINTS,
  style,
  ...props
}: BottomSheetContentProps) {
  const ctx = useBottomSheet()

  const insets = useSafeAreaInsets()
  const { height: windowHeight, width: windowWidth } = useWindowDimensions()

  const wideWindow = windowWidth > 640
  const maxHeight = windowHeight - insets.top

  const validSnapPoints = React.useMemo(() => {
    const points = [
      ...new Set(
        snapPoints.filter(
          (point) => Number.isFinite(point) && point > 0 && point <= 0.95
        )
      ),
    ].sort((a, b) => a - b)

    return points.length > 0 ? points : [...DEFAULT_BOTTOM_SHEET_SNAP_POINTS]
  }, [snapPoints])

  const snapHeights = React.useMemo(
    () => validSnapPoints.map((point) => maxHeight * point),
    [validSnapPoints, maxHeight]
  )

  const initialHeight = snapHeights[0] ?? maxHeight * 0.33
  const maximumHeight = snapHeights[snapHeights.length - 1] ?? maxHeight * 0.9

  const animatedHeight = useAnimatedValue(0)
  const overlayOpacity = useAnimatedValue(0)

  const [rendered, setRendered] = React.useState(ctx.open)

  const renderedRef = React.useRef(ctx.open)
  const longPressRef = React.useRef(false)
  const startHeightRef = React.useRef(0)

  React.useEffect(() => {
    if (ctx.open) {
      renderedRef.current = true
      setRendered(true)

      animatedHeight.setValue(0)
      overlayOpacity.setValue(0)

      const frame = requestAnimationFrame(() => {
        Animated.parallel([
          Animated.timing(animatedHeight, {
            toValue: initialHeight,
            duration: 300,
            useNativeDriver: false,
          }),
          Animated.timing(overlayOpacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
        ]).start()
      })

      return () => {
        cancelAnimationFrame(frame)
        animatedHeight.stopAnimation()
        overlayOpacity.stopAnimation()
      }
    }

    if (!renderedRef.current) return

    Animated.parallel([
      Animated.timing(animatedHeight, {
        toValue: 0,
        duration: 220,
        useNativeDriver: false,
      }),
      Animated.timing(overlayOpacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (!finished) return

      renderedRef.current = false
      setRendered(false)
    })

    return () => {
      animatedHeight.stopAnimation()
      overlayOpacity.stopAnimation()
    }
  }, [ctx.open, initialHeight, animatedHeight, overlayOpacity])

  const animateToHeight = React.useCallback(
    (height: number) => {
      animatedHeight.stopAnimation()

      Animated.spring(animatedHeight, {
        toValue: height,
        speed: 24,
        bounciness: 2,
        useNativeDriver: false,
      }).start()
    },
    [animatedHeight]
  )

  const advanceSnapPoint = React.useCallback(
    (closeAtMaximum: boolean) => {
      animatedHeight.stopAnimation((currentHeight) => {
        const currentIndex = findNearestSnapIndex(snapHeights, currentHeight)

        const nextHeight = snapHeights[currentIndex + 1]

        if (nextHeight === undefined) {
          if (closeAtMaximum) ctx.onOpenChange(false)
          return
        }

        animateToHeight(nextHeight)
      })
    },
    [animatedHeight, animateToHeight, ctx, snapHeights]
  )

  const panResponder = React.useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dy) > 4,

        onMoveShouldSetPanResponderCapture: (_, gesture) =>
          Math.abs(gesture.dy) > 4,

        onPanResponderGrant: () => {
          animatedHeight.stopAnimation((currentHeight) => {
            startHeightRef.current = currentHeight
          })
        },

        onPanResponderMove: (_, gesture) => {
          const minimumHeight = snapHeights[0] ?? initialHeight

          const nextHeight = Math.max(
            minimumHeight,
            Math.min(maximumHeight, startHeightRef.current - gesture.dy)
          )

          animatedHeight.setValue(nextHeight)
        },

        onPanResponderRelease: (_, gesture) => {
          const projectedHeight =
            startHeightRef.current - gesture.dy - gesture.vy * 100

          const nearestIndex = findNearestSnapIndex(
            snapHeights,
            projectedHeight
          )

          animateToHeight(snapHeights[nearestIndex] ?? initialHeight)
        },

        onPanResponderTerminate: () => {
          const nearestIndex = findNearestSnapIndex(
            snapHeights,
            startHeightRef.current
          )

          animateToHeight(snapHeights[nearestIndex] ?? initialHeight)
        },
      }),
    [
      animatedHeight,
      animateToHeight,
      initialHeight,
      maximumHeight,
      snapHeights,
      startHeightRef,
    ]
  )

  return (
    <Modal
      data-slot='bottom-sheet-portal'
      visible={rendered}
      animationType='none'
      onRequestClose={() => ctx.onOpenChange(false)}
      accessibilityViewIsModal
      statusBarTranslucent
      transparent
    >
      <View className='flex-1 items-center justify-end'>
        <Animated.View
          className='absolute inset-0 bg-black/30'
          style={{ opacity: overlayOpacity }}
        >
          <Pressable
            className='flex-1'
            onPress={() => ctx.onOpenChange(false)}
            accessible={false}
          />
        </Animated.View>

        <Animated.View
          {...props}
          data-slot='bottom-sheet-content'
          accessibilityViewIsModal
          className={cn(
            'absolute bottom-0 w-full max-w-160 overflow-hidden rounded-t-6xl border border-b-0 border-border bg-card pt-2 shadow-xl',
            className
          )}
          style={[
            {
              height: animatedHeight,
              width: windowWidth - (wideWindow ? 112 : 0),
              maxWidth: 640,
              paddingBottom: Math.max(insets.bottom, 16),
            },
            style,
          ]}
        >
          <View {...panResponder.panHandlers}>
            <Pressable
              className='-mt-4 h-12 items-center justify-center'
              onPress={() => {
                if (longPressRef.current) {
                  longPressRef.current = false
                  return
                }

                advanceSnapPoint(true)
              }}
              onLongPress={() => {
                longPressRef.current = true
                advanceSnapPoint(false)
              }}
              accessibilityRole='button'
              accessibilityLabel='Expand or dismiss bottom sheet'
              accessibilityHint='Tap to expand through snap points or close. Drag up or down to resize.'
            >
              <View className='h-1 w-8 rounded-full bg-muted-foreground' />
            </Pressable>
          </View>

          <ScrollView
            className='shrink'
            contentContainerClassName={cn(
              'gap-4 px-6 pb-4',
              contentContainerClassName
            )}
            keyboardShouldPersistTaps='handled'
          >
            {children}
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  )
}

interface BottomSheetHeaderProps extends React.ComponentProps<typeof View> {}

function BottomSheetHeader({ className, ...props }: BottomSheetHeaderProps) {
  return (
    <View
      {...props}
      data-slot='bottom-sheet-header'
      className={cn('gap-1 pb-2', className)}
    />
  )
}

interface BottomSheetTitleProps extends Omit<
  React.ComponentProps<typeof Typography>,
  'variant'
> {}

function BottomSheetTitle({ ...props }: BottomSheetTitleProps) {
  return (
    <Typography
      {...props}
      data-slot='bottom-sheet-title'
      variant='titleLarge'
    />
  )
}

interface BottomSheetDescriptionProps extends Omit<
  React.ComponentProps<typeof Typography>,
  'variant'
> {}

function BottomSheetDescription({
  className,
  ...props
}: BottomSheetDescriptionProps) {
  return (
    <Typography
      {...props}
      data-slot='bottom-sheet-description'
      variant='bodyMedium'
      className={cn('text-muted-foreground', className)}
    />
  )
}

interface BottomSheetFooterProps extends React.ComponentProps<typeof View> {}

function BottomSheetFooter({ className, ...props }: BottomSheetFooterProps) {
  return (
    <View
      {...props}
      data-slot='bottom-sheet-footer'
      className={cn('flex-row justify-end gap-2 pt-2', className)}
    />
  )
}

export {
  BottomSheet,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetFooter,
  BottomSheetHeader,
  BottomSheetTitle,
  BottomSheetTrigger,
}
