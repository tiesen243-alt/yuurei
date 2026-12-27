import { cn } from 'cn'
import * as React from 'react'
import { TouchableOpacity, View } from 'react-native'

import { Typography } from '@/components/ui/typography'

interface RadioGroupContextValue {
  disabled?: boolean
  onValueChange: (value: string) => void
  value?: string
}

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(
  null
)

interface RadioGroupProps extends React.ComponentProps<typeof View> {
  defaultValue?: string
  disabled?: boolean
  onValueChange?: (value: string) => void | Promise<void>
  value?: string
}

function RadioGroup({
  defaultValue,
  disabled,
  onValueChange,
  value,
  ...props
}: RadioGroupProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const selectedValue = value ?? uncontrolledValue
  const handleValueChange = React.useCallback(
    async (nextValue: string) => {
      if (value === undefined) setUncontrolledValue(nextValue)
      await onValueChange?.(nextValue)
    },
    [onValueChange, value]
  )
  const contextValue = React.useMemo(
    () => ({
      value: selectedValue,
      disabled,
      onValueChange: handleValueChange,
    }),
    [disabled, handleValueChange, selectedValue]
  )

  return (
    <RadioGroupContext value={contextValue}>
      <View {...props} data-slot='radio-group' accessibilityRole='radiogroup' />
    </RadioGroupContext>
  )
}

interface RadioGroupItemProps extends React.ComponentProps<
  typeof TouchableOpacity
> {
  description?: string
  disabled?: boolean
  label: string
  value: string
}

function RadioGroupItem({
  accessibilityHint,
  accessibilityLabel,
  accessibilityState,
  className,
  description,
  disabled,
  label,
  value,
  ...props
}: RadioGroupItemProps) {
  const group = React.use(RadioGroupContext)
  if (!group) {
    throw new Error('RadioGroupItem must be rendered inside RadioGroup.')
  }

  const selected = group.value === value
  const isDisabled = group.disabled === true ? true : disabled === true

  return (
    <TouchableOpacity
      {...props}
      data-slot='radio-group-item'
      activeOpacity={0.8}
      className={cn(
        'min-h-12 flex-row items-center gap-2',
        isDisabled && 'opacity-40',
        className
      )}
      onPress={() => group.onValueChange(value)}
      disabled={isDisabled}
      accessibilityRole='radio'
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint ?? description}
      accessibilityState={{
        ...accessibilityState,
        checked: selected,
        disabled: isDisabled,
      }}
    >
      <View className='size-10 items-center justify-center rounded-full'>
        <View
          className={cn(
            'size-5 items-center justify-center rounded-full border-2',
            selected ? 'border-primary' : 'border-muted-foreground'
          )}
        >
          {selected ? (
            <View className='size-2.5 rounded-full bg-primary' />
          ) : null}
        </View>
      </View>
      <View className='flex-1 gap-0.5'>
        <Typography variant='bodyLarge'>{label}</Typography>
        {description ? (
          <Typography variant='bodySmall' className='text-muted-foreground'>
            {description}
          </Typography>
        ) : null}
      </View>
    </TouchableOpacity>
  )
}

export { RadioGroup, RadioGroupItem }
export type { RadioGroupItemProps, RadioGroupProps }
