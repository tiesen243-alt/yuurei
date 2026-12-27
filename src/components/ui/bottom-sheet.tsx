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
    [onOpenChange, open]
  )
  const contextValue = React.useMemo(
    () => ({ open: isOpen, onOpenChange: handleOpenChange }),
    [handleOpenChange, isOpen]
  )

  return (
    <BottomSheetContext value={contextValue}>{children}</BottomSheetContext>
  )
}

function BottomSheetTrigger({
  onPress,
  ...props
}: React.ComponentProps<typeof Button>) {
  const ctx = React.use(BottomSheetContext)
  if (!ctx)
    throw new Error('BottomSheetTrigger must be rendered inside BottomSheet.')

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
  showHandle?: boolean
}

const DEFAULT_BOTTOM_SHEET_SNAP_POINTS = [0.33, 0.67, 0.9] as const

function findNearestSnapIndex(snapHeights: number[], targetHeight: number) {
  let nearestIndex = 0
  for (let index = 1; index < snapHeights.length; index += 1) {
    const candidate = snapHeights[index] ?? 0
    const nearest = snapHeights[nearestIndex] ?? 0
    if (Math.abs(candidate - targetHeight) < Math.abs(nearest - targetHeight))
      nearestIndex = index
  }
  return nearestIndex
}

function BottomSheetContent({
  children,
  className,
  contentContainerClassName,
  snapPoints = DEFAULT_BOTTOM_SHEET_SNAP_POINTS,
  showHandle = true,
  ...props
}: BottomSheetContentProps) {
  const ctx = React.use(BottomSheetContext)
  if (!ctx)
    throw new Error('BottomSheetContent must be rendered inside BottomSheet.')

  const insets = useSafeAreaInsets()
  const { height: windowHeight, width: windowWidth } = useWindowDimensions()
  const wideWindow = windowWidth > 640
  const validSnapPoints = React.useMemo(
    () =>
      snapPoints
        .filter((point) => point > 0 && point <= 0.95)
        .sort((left, right) => left - right),
    [snapPoints]
  )
  const snapHeights = validSnapPoints.map((point) => windowHeight * point)
  const initialHeight = snapHeights[0] ?? windowHeight * 0.33
  const maximumHeight = snapHeights.at(-1) ?? windowHeight * 0.9
  const animatedHeight = useAnimatedValue(initialHeight)
  const longPressRef = React.useRef(false)

  const [rendered, setRendered] = React.useState(ctx.open)
  const overlayOpacity = useAnimatedValue(0)
  const translateY = useAnimatedValue(initialHeight)

  React.useEffect(() => {
    if (ctx.open) {
      setRendered(true)

      overlayOpacity.setValue(0)
      translateY.setValue(initialHeight)

      requestAnimationFrame(() => {
        Animated.parallel([
          Animated.timing(overlayOpacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.spring(translateY, {
            toValue: 0,
            speed: 24,
            bounciness: 3,
            useNativeDriver: false,
          }),
        ]).start()
      })

      return
    }

    if (!rendered) return

    Animated.parallel([
      Animated.timing(overlayOpacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: initialHeight,
        duration: 220,
        useNativeDriver: false,
      }),
    ]).start(({ finished }) => {
      if (finished) setRendered(false)
    })
  }, [ctx.open, rendered, initialHeight, overlayOpacity, translateY])

  const animateToHeight = React.useCallback(
    (height: number) => {
      animatedHeight.stopAnimation()
      Animated.spring(animatedHeight, {
        toValue: height,
        speed: 24,
        bounciness: 3,
        useNativeDriver: false,
      }).start()
    },
    [animatedHeight]
  )

  const advanceSnapPoint = React.useCallback(
    (closeAtMaximum: boolean) => {
      animatedHeight.stopAnimation((currentHeight) => {
        const nextIndex = findNearestSnapIndex(snapHeights, currentHeight) + 1
        const nextHeight = snapHeights[nextIndex]
        if (nextHeight === undefined) {
          if (closeAtMaximum) ctx.onOpenChange(false)
          return
        }
        animateToHeight(nextHeight)
      })
    },
    [animatedHeight, animateToHeight, ctx, snapHeights]
  )

  const panResponder = React.useMemo(() => {
    let startHeight = initialHeight
    return PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dy) > 4,
      onMoveShouldSetPanResponderCapture: (_, gesture) =>
        Math.abs(gesture.dy) > 4,
      onPanResponderGrant: () => {
        animatedHeight.stopAnimation((currentHeight) => {
          startHeight = currentHeight
        })
      },
      onPanResponderMove: (_, gesture) => {
        const nextHeight = Math.max(
          snapHeights[0] ?? initialHeight,
          Math.min(maximumHeight, startHeight - gesture.dy)
        )
        animatedHeight.setValue(nextHeight)
      },
      onPanResponderRelease: (_, gesture) => {
        const projectedHeight = startHeight - gesture.dy - gesture.vy * 100
        const nearestIndex = findNearestSnapIndex(snapHeights, projectedHeight)
        animateToHeight(snapHeights[nearestIndex] ?? initialHeight)
      },
      onPanResponderTerminate: () => {
        const nearestIndex = findNearestSnapIndex(snapHeights, startHeight)
        animateToHeight(snapHeights[nearestIndex] ?? initialHeight)
      },
    })
  }, [
    animateToHeight,
    animatedHeight,
    initialHeight,
    maximumHeight,
    snapHeights,
  ])

  return (
    <Modal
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
            'w-full max-w-160 rounded-t-6xl bg-card pt-2 shadow-xl',
            className
          )}
          style={[
            props.style,
            {
              transform: [{ translateY }],
              height: animatedHeight,
              width: windowWidth - (wideWindow ? 112 : 0),
              maxWidth: 640,
              paddingBottom: Math.max(insets.bottom, 16),
            },
          ]}
        >
          {showHandle ? (
            <View {...panResponder.panHandlers}>
              <Pressable
                className='-mt-4 h-12 items-center justify-center'
                onPress={() => {
                  if (longPressRef.current)
                    return (longPressRef.current = false)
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
          ) : null}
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

function BottomSheetTitle({ className, ...props }: BottomSheetTitleProps) {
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
