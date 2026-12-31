import { cn } from 'cn'
import { ChevronDownIcon } from 'lucide-react-native'
import * as React from 'react'
import {
  Animated,
  Easing,
  Pressable,
  useAnimatedValue,
  View,
} from 'react-native'

import { Icon } from '@/components/ui/icon'
import { Typography } from '@/components/ui/typography'

type AccordionType = 'single' | 'multiple'
type AccordionValue = string | string[]

interface AccordionContextValue {
  onValueChange: (value: string) => void
  type: AccordionType
  value: AccordionValue
}

interface AccordionItemContextValue {
  disabled: boolean
  open: boolean
  value: string
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null)
const AccordionItemContext =
  React.createContext<AccordionItemContextValue | null>(null)

interface AccordionProps extends React.ComponentProps<typeof View> {
  defaultValue?: AccordionValue
  value?: AccordionValue
  onValueChange?: (value: AccordionValue) => void
  type?: AccordionType
}

function Accordion({
  children,
  defaultValue,
  onValueChange,
  type = 'single',
  value,
  ...props
}: AccordionProps) {
  const [uncontrolledValue, setUncontrolledValue] =
    React.useState<AccordionValue>(
      defaultValue ?? (type === 'multiple' ? [] : '')
    )
  const currentValue = value ?? uncontrolledValue
  const contextValue = React.useMemo(
    () => ({
      type,
      value: currentValue,
      onValueChange: (itemValue: string) => {
        let nextValue: (string | undefined) | string[] = itemValue
        if (type === 'multiple') {
          if (Array.isArray(currentValue)) {
            if (currentValue.includes(itemValue))
              nextValue = currentValue.filter((entry) => entry !== itemValue)
            else nextValue = [...currentValue, itemValue]
          } else nextValue = [itemValue]
        } else if (currentValue === itemValue) nextValue = ''

        if (value === undefined) setUncontrolledValue(nextValue)
        onValueChange?.(nextValue)
      },
    }),
    [currentValue, onValueChange, type, value]
  )

  return (
    <AccordionContext value={contextValue}>
      <View
        {...props}
        data-slot='accordion'
        className={cn(
          'overflow-hidden rounded-xl border border-border',
          props.className
        )}
      >
        {children}
      </View>
    </AccordionContext>
  )
}

function AccordionItem({
  children,
  disabled = false,
  value,
  ...props
}: React.ComponentProps<typeof View> & { value: string; disabled?: boolean }) {
  const accordion = React.use(AccordionContext)
  if (!accordion)
    throw new Error('AccordionItem must be rendered inside Accordion.')
  const open = Array.isArray(accordion.value)
    ? accordion.value.includes(value)
    : accordion.value === value

  const memoizedValue = React.useMemo(
    () => ({ value, open, disabled }),
    [value, open, disabled]
  )

  return (
    <AccordionItemContext value={memoizedValue}>
      <View
        {...props}
        data-slot='accordion-item'
        className={cn('bg-card', props.className, disabled && 'opacity-50')}
      >
        {children}
      </View>
    </AccordionItemContext>
  )
}

function AccordionTrigger({
  accessibilityHint,
  accessibilityLabel,
  children,
  className,
  disabled,
  onPress,
  ...props
}: React.ComponentProps<typeof Pressable>) {
  const accordion = React.use(AccordionContext)
  const item = React.use(AccordionItemContext)
  if (!accordion || !item)
    throw new Error('AccordionTrigger must be rendered inside AccordionItem.')
  const isDisabled = disabled ?? item.disabled

  const rotateAnimation = useAnimatedValue(0)

  React.useEffect(() => {
    const toValue = item.open ? 1 : 0
    Animated.spring(rotateAnimation, {
      toValue,
      speed: 24,
      bounciness: 3,
      useNativeDriver: true,
    }).start()
  }, [item.open, rotateAnimation])

  const rotateInterpolate = rotateAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  })

  return (
    <Pressable
      {...props}
      data-slot='accordion-trigger'
      className={cn(
        'min-h-14 flex-row items-center justify-between gap-4 px-4 py-3',
        className
      )}
      disabled={isDisabled}
      onPress={(event) => {
        onPress?.(event)
        if (!isDisabled) accordion.onValueChange(item.value)
      }}
      accessibilityRole='button'
      accessibilityLabel={
        accessibilityLabel ??
        (typeof children === 'string' ? children : undefined)
      }
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isDisabled, expanded: item.open }}
    >
      {typeof children === 'string' ? (
        <Typography variant='titleSmall' className='flex-1'>
          {children}
        </Typography>
      ) : (
        <View className='flex-1'>{children as React.ReactNode}</View>
      )}
      <Animated.View
        className='size-10 items-center justify-center rounded-full'
        style={{ transform: [{ rotate: rotateInterpolate }] }}
      >
        <Icon as={ChevronDownIcon} className='text-muted-foreground' />
      </Animated.View>
    </Pressable>
  )
}

function AccordionContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  const item = React.use(AccordionItemContext)

  if (!item)
    throw new Error('AccordionContent must be rendered inside AccordionItem.')

  const [contentHeight, setContentHeight] = React.useState(0)
  const height = useAnimatedValue(0)

  React.useEffect(() => {
    Animated.timing(height, {
      toValue: item.open ? contentHeight : 0,
      duration: 250,
      // oxlint-disable-next-line typescript/unbound-method
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start()
  }, [item.open, contentHeight, height])

  return (
    <Animated.View
      {...props}
      data-slot='accordion-content'
      style={{ height }}
      className={cn('overflow-hidden', className)}
      accessibilityElementsHidden={!item.open}
      importantForAccessibility={item.open ? 'auto' : 'no-hide-descendants'}
      accessibilityLiveRegion='polite'
    >
      <View
        className='absolute right-0 left-0 px-4 pb-4'
        onLayout={(event) => {
          const measuredHeight = event.nativeEvent.layout.height
          if (measuredHeight > 0 && measuredHeight !== contentHeight)
            setContentHeight(measuredHeight)
        }}
      >
        {typeof children === 'string' ? (
          <Typography className='text-muted-foreground'>{children}</Typography>
        ) : (
          children
        )}
      </View>
    </Animated.View>
  )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
