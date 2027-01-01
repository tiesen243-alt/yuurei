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

const AccordionContext = React.createContext<AccordionContextValue | null>(null)

function useAccordion() {
  const context = React.use(AccordionContext)
  if (!context) throw new Error('useAccordion must be used inside Accordion')
  return context
}

interface AccordionProps extends React.ComponentProps<typeof View> {
  defaultValue?: AccordionValue
  value?: AccordionValue
  onValueChange?: (value: AccordionValue) => void
  type?: AccordionType
}

function Accordion({
  type = 'single',
  className,

  defaultValue,
  value,
  onValueChange,

  children,
  ...props
}: AccordionProps) {
  const [uncontrolledValue, setUncontrolledValue] =
    React.useState<AccordionValue>(
      defaultValue ?? (type === 'multiple' ? [] : '')
    )
  const currentValue = value ?? uncontrolledValue

  const memoizedValue = React.useMemo(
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
    <AccordionContext value={memoizedValue}>
      <View
        data-slot='accordion'
        className={cn(
          'overflow-hidden rounded-xl border border-border',
          className
        )}
        {...props}
      >
        {children}
      </View>
    </AccordionContext>
  )
}

interface AccordionItemContextValue {
  disabled: boolean
  open: boolean
  value: string
}

const AccordionItemContext =
  React.createContext<AccordionItemContextValue | null>(null)

function useAccordionItem() {
  const context = React.use(AccordionItemContext)
  if (!context)
    throw new Error('useAccordionItem must be used inside AccordionItem')
  return context
}

function AccordionItem({
  value: valueProp,
  disabled = false,
  className,
  children,
  ...props
}: React.ComponentProps<typeof View> & { value: string; disabled?: boolean }) {
  const { value } = useAccordion()

  const open = Array.isArray(value)
    ? value.includes(valueProp)
    : value === valueProp

  const memoizedValue = React.useMemo(
    () => ({ value, open, disabled }),
    [value, open, disabled]
  ) as AccordionItemContextValue

  return (
    <AccordionItemContext value={memoizedValue}>
      <View
        data-slot='accordion-item'
        className={cn('bg-card', className, disabled && 'opacity-50')}
        {...props}
      >
        {children}
      </View>
    </AccordionItemContext>
  )
}

function AccordionTrigger({
  className,
  onPress,

  accessibilityHint,
  accessibilityLabel,
  disabled: disabledProp,

  children,
  ...props
}: React.ComponentProps<typeof Pressable>) {
  const { onValueChange } = useAccordion()
  const { open, value, disabled } = useAccordionItem()

  const isDisabled = disabledProp ?? disabled

  const rotateAnimation = useAnimatedValue(0)

  React.useEffect(() => {
    const toValue = open ? 1 : 0
    Animated.spring(rotateAnimation, {
      toValue,
      speed: 24,
      bounciness: 3,
      useNativeDriver: true,
    }).start()
  }, [open, rotateAnimation])

  const rotateInterpolate = rotateAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  })

  return (
    <Pressable
      data-slot='accordion-trigger'
      className={cn(
        'min-h-14 flex-row items-center justify-between gap-4 px-4 py-3',
        className
      )}
      disabled={isDisabled}
      onPress={(event) => {
        onPress?.(event)
        if (!isDisabled) onValueChange(value)
      }}
      accessibilityRole='button'
      accessibilityLabel={
        accessibilityLabel ??
        (typeof children === 'string' ? children : undefined)
      }
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isDisabled, expanded: open }}
      {...props}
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
  className,
  children,
  ...props
}: React.ComponentProps<typeof View>) {
  const { open } = useAccordionItem()

  const [contentHeight, setContentHeight] = React.useState(0)
  const height = useAnimatedValue(0)

  React.useEffect(() => {
    Animated.timing(height, {
      toValue: open ? contentHeight : 0,
      duration: 250,
      // oxlint-disable-next-line typescript/unbound-method
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start()
  }, [open, contentHeight, height])

  return (
    <Animated.View
      data-slot='accordion-content'
      style={{ height }}
      className={cn('overflow-hidden', className)}
      accessibilityElementsHidden={!open}
      importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}
      accessibilityLiveRegion='polite'
      {...props}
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
