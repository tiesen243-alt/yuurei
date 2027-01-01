import { cn } from 'cn'
import * as React from 'react'
import { TouchableOpacity, View } from 'react-native'

import { Typography } from '@/components/ui/typography'

interface RadioGroupContextValue {
  value?: string
  disabled?: boolean
  onValueChange: (value: string) => void
}

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(
  null
)

function useRadioGroup() {
  const context = React.use(RadioGroupContext)
  if (!context) throw new Error('useRadioGroup must be used inside RadioGroup')
  return context
}

function RadioGroup({
  defaultValue,
  value,
  disabled,
  onValueChange,
  className,
  ...props
}: React.ComponentProps<typeof View> &
  Partial<RadioGroupContextValue> & { defaultValue?: string }) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const selectedValue = value ?? uncontrolledValue
  const handleValueChange = React.useCallback(
    (nextValue: string) => {
      if (value === undefined) setUncontrolledValue(nextValue)
      onValueChange?.(nextValue)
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
      <View
        data-slot='radio-group'
        accessibilityRole='radiogroup'
        className={cn('gap-1', className)}
        {...props}
      />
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
  className,

  accessibilityHint,
  accessibilityLabel,
  accessibilityState,
  disabled: disabledProp,

  value: valueProp,
  label,
  description,
  ...props
}: RadioGroupItemProps) {
  const { value, disabled, onValueChange } = useRadioGroup()

  const selected = value === valueProp
  const isDisabled = disabled === true ? true : disabledProp === true

  return (
    <TouchableOpacity
      data-slot='radio-group-item'
      activeOpacity={0.8}
      className={cn(
        'flex-row items-center gap-2',
        isDisabled && 'opacity-40',
        className
      )}
      onPress={() => onValueChange(valueProp)}
      disabled={isDisabled}
      accessibilityRole='radio'
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint ?? description}
      accessibilityState={{
        ...accessibilityState,
        checked: selected,
        disabled: isDisabled,
      }}
      {...props}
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
