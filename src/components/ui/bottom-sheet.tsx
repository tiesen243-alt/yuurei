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
import { Typography, TypographyContext } from '@/components/ui/typography'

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

function BottomSheet({
  open: openProp,
  onOpenChange,
  children,
}: Partial<BottomSheetContextValue> & { children: React.ReactNode }) {
  const [internalOpen, setInternalOpen] = React.useState(false)
  const open = openProp ?? internalOpen

  const handleOpenChange = React.useCallback(
    (nextOpen: boolean) => {
      if (openProp === undefined) setInternalOpen(nextOpen)
      onOpenChange?.(nextOpen)
    },
    [openProp, onOpenChange]
  )

  const memoizedValue = React.useMemo(
    () => ({ open, onOpenChange: handleOpenChange }),
    [open, handleOpenChange]
  )

  return (
    <BottomSheetContext value={memoizedValue} data-slot='bottom-sheet'>
      {children}
    </BottomSheetContext>
  )
}

function BottomSheetTrigger({
  onPress,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { onOpenChange } = useBottomSheet()

  return (
    <Button
      data-slot='bottom-sheet-trigger'
      onPress={(event) => {
        onOpenChange(true)
        onPress?.(event)
      }}
      {...props}
    />
  )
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
  snapPoints = DEFAULT_BOTTOM_SHEET_SNAP_POINTS,
  className,
  style,

  children,
  ...props
}: React.ComponentProps<typeof View> & { snapPoints?: readonly number[] }) {
  const { open, onOpenChange } = useBottomSheet()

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

  const [rendered, setRendered] = React.useState(open)

  const renderedRef = React.useRef(open)
  const longPressRef = React.useRef(false)
  const startHeightRef = React.useRef(0)

  React.useEffect(() => {
    if (open) {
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
  }, [open, initialHeight, animatedHeight, overlayOpacity])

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
          if (closeAtMaximum) onOpenChange(false)
          return
        }

        animateToHeight(nextHeight)
      })
    },
    [animatedHeight, animateToHeight, onOpenChange, snapHeights]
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
          const draggedHeight = startHeightRef.current - gesture.dy
          const nextHeight = Math.max(
            minimumHeight - 144,
            Math.min(maximumHeight, draggedHeight)
          )

          animatedHeight.setValue(nextHeight)
        },

        onPanResponderRelease: (_, gesture) => {
          const minimumHeight = snapHeights[0] ?? initialHeight
          const projectedHeight =
            startHeightRef.current - gesture.dy - gesture.vy * 120
          const isAtLowestSnap = startHeightRef.current <= minimumHeight + 24
          const shouldClose =
            projectedHeight < minimumHeight - 56 ||
            (isAtLowestSnap && (gesture.dy > 112 || gesture.vy > 1.1))

          if (shouldClose) {
            onOpenChange(false)
            return
          }

          const nearestIndex = findNearestSnapIndex(
            snapHeights,
            Math.max(minimumHeight, projectedHeight)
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
      onRequestClose={() => onOpenChange(false)}
      accessibilityViewIsModal
      statusBarTranslucent
      transparent
    >
      <View
        data-slot='bottom-sheet-backdrop'
        className='flex-1 items-center justify-end'
      >
        <Animated.View
          className='absolute inset-0 bg-black/10'
          style={{ opacity: overlayOpacity }}
        >
          <Pressable
            className='flex-1'
            onPress={() => onOpenChange(false)}
            accessible={false}
          />
        </Animated.View>

        <Animated.View
          data-slot='bottom-sheet-content'
          className='absolute bottom-0 w-full max-w-160 overflow-hidden rounded-t-6xl border border-b-0 border-border bg-popover pt-2 shadow-xl'
          style={[
            {
              height: animatedHeight,
              width: windowWidth - (wideWindow ? 112 : 0),
              paddingBottom: Math.max(insets.bottom, 16),
            },
            style,
          ]}
          accessibilityViewIsModal
          {...props}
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
            contentContainerClassName={cn('gap-4 px-6 pb-4', className)}
            keyboardShouldPersistTaps='handled'
          >
            <TypographyContext value='text-popover-foreground'>
              {children}
            </TypographyContext>
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  )
}

function BottomSheetHeader({
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  return (
    <View
      data-slot='bottom-sheet-header'
      className={cn('gap-1 pb-2', className)}
      {...props}
    />
  )
}

function BottomSheetTitle({
  variant = 'titleLarge',
  ...props
}: React.ComponentProps<typeof Typography>) {
  return (
    <Typography data-slot='bottom-sheet-title' variant={variant} {...props} />
  )
}

function BottomSheetDescription({
  variant = 'bodyMedium',
  className,
  ...props
}: React.ComponentProps<typeof Typography>) {
  return (
    <Typography
      data-slot='bottom-sheet-description'
      variant={variant}
      className={cn('text-muted-foreground', className)}
      {...props}
    />
  )
}

function BottomSheetFooter({
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  return (
    <View
      data-slot='bottom-sheet-footer'
      className={cn('flex-row justify-end gap-2 pt-2', className)}
      {...props}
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
