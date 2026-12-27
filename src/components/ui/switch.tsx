import type { GestureResponderEvent } from 'react-native'

import { cn } from 'cn'
import * as React from 'react'
import {
  Animated,
  TouchableOpacity,
  useAnimatedValue,
  View,
} from 'react-native'

import { Typography } from '@/components/ui/typography'

interface SwitchProps extends React.ComponentProps<typeof TouchableOpacity> {
  defaultValue?: boolean
  description?: string
  disabled?: boolean
  label?: string
  onValueChange?: (value: boolean) => void
  value?: boolean
}

function Switch({
  accessibilityHint,
  accessibilityLabel,
  accessibilityState,
  className,
  defaultValue = false,
  description,
  disabled,
  label,
  onPress,
  onValueChange,
  value,
  ...props
}: SwitchProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const isOn = value ?? uncontrolledValue
  const thumbPosition = useAnimatedValue(isOn ? 20 : 0)

  React.useEffect(() => {
    Animated.spring(thumbPosition, {
      toValue: isOn ? 18 : 0,
      speed: 28,
      bounciness: 2,
      useNativeDriver: true,
    }).start()
  }, [isOn, thumbPosition])

  const handlePress = React.useCallback(
    (event: GestureResponderEvent) => {
      const nextValue = !isOn
      if (value === undefined) setUncontrolledValue(nextValue)
      onValueChange?.(nextValue)
      onPress?.(event)
    },
    [isOn, onPress, onValueChange, value]
  )

  return (
    <TouchableOpacity
      {...props}
      data-slot='switch'
      activeOpacity={0.8}
      className={cn(
        'min-h-12 flex-row items-center justify-between gap-4',
        disabled && 'opacity-40',
        className
      )}
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole='switch'
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint ?? description}
      accessibilityState={{
        ...accessibilityState,
        checked: isOn,
        ...(disabled === undefined ? {} : { disabled }),
      }}
    >
      {label || description ? (
        <View className='flex-1 gap-0.5'>
          {label ? <Typography variant='bodyLarge'>{label}</Typography> : null}
          {description ? (
            <Typography variant='bodySmall' className='text-muted-foreground'>
              {description}
            </Typography>
          ) : null}
        </View>
      ) : null}
      <View
        className={cn(
          'h-8 w-13 justify-center rounded-full border px-1',
          isOn ? 'border-primary bg-primary' : 'border-input bg-secondary'
        )}
      >
        <Animated.View
          className={cn(
            'rounded-full',
            isOn ? 'size-6 bg-primary-foreground' : 'size-4 bg-muted-foreground'
          )}
          style={{ transform: [{ translateX: thumbPosition }] }}
        />
      </View>
    </TouchableOpacity>
  )
}

export { Switch }
export type { SwitchProps }
