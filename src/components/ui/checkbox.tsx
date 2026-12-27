import type { GestureResponderEvent } from 'react-native'

import { cn } from 'cn'
import { CheckIcon, LucideProvider, MinusIcon } from 'lucide-react-native'
import * as React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { useCSSVariable } from 'uniwind'

import { Typography } from '@/components/ui/typography'

interface CheckboxProps extends React.ComponentProps<typeof TouchableOpacity> {
  defaultValue?: boolean
  description?: string
  disabled?: boolean
  indeterminate?: boolean
  label?: string
  onValueChange?: (value: boolean) => void
  value?: boolean
}

function Checkbox({
  accessibilityHint,
  accessibilityLabel,
  accessibilityState,
  className,
  defaultValue = false,
  description,
  disabled,
  indeterminate = false,
  label,
  onPress,
  onValueChange,
  value,
  ...props
}: CheckboxProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const checked = value ?? uncontrolledValue
  const primaryForeground = useCSSVariable(
    '--color-primary-foreground'
  ) as string

  const handlePress = React.useCallback(
    (event: GestureResponderEvent) => {
      const nextValue = !checked
      if (value === undefined) setUncontrolledValue(nextValue)
      onValueChange?.(nextValue)
      onPress?.(event)
    },
    [checked, onPress, onValueChange, value]
  )

  return (
    <TouchableOpacity
      {...props}
      data-slot='checkbox'
      activeOpacity={0.8}
      className={cn(
        'min-h-12 flex-row items-center gap-2',
        disabled && 'opacity-40',
        className
      )}
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole='checkbox'
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint ?? description}
      accessibilityState={{
        ...accessibilityState,
        checked: indeterminate ? 'mixed' : checked,
        ...(disabled === undefined ? {} : { disabled }),
      }}
    >
      <View className='size-10 items-center justify-center rounded-full'>
        <View
          className={cn(
            'size-4.5 items-center justify-center rounded-xs border-2',
            checked || indeterminate
              ? 'border-primary bg-primary'
              : 'border-muted-foreground bg-transparent'
          )}
        >
          {checked || indeterminate ? (
            <LucideProvider color={primaryForeground} size={14}>
              {indeterminate ? <MinusIcon /> : <CheckIcon />}
            </LucideProvider>
          ) : null}
        </View>
      </View>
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
    </TouchableOpacity>
  )
}

export { Checkbox }
export type { CheckboxProps }
