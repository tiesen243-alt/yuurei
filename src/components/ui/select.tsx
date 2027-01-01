import type { GestureResponderEvent } from 'react-native'

import { cn } from 'cn'
import { CheckIcon, ChevronDownIcon } from 'lucide-react-native'
import * as React from 'react'
import { ScrollView, View } from 'react-native'

import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetTitle,
  BottomSheetTrigger,
} from '@/components/ui/bottom-sheet'
import { Button } from '@/components/ui/button'
import { Icon } from '@/components/ui/icon'
import { Separator } from '@/components/ui/separator'
import { Typography } from '@/components/ui/typography'

type SelectType = 'single' | 'multiple'

type SelectValueType = string | string[]

interface SelectContextValue {
  type: SelectType
  value: SelectValueType
  onValueChange: (value: SelectValueType) => void
  open: boolean
  onOpenChange: (value: boolean) => void
  options?: Record<string, string> | { value: string; label: string }[]
  errorMessage?: string
  supportingText?: string
}

const SelectContext = React.createContext<SelectContextValue | null>(null)

const useSelect = () => {
  const context = React.use(SelectContext)
  if (!context) throw new Error('useSelect must be used inside Select')
  return context
}

interface SelectProps<TType extends SelectType = 'single'>
  extends
    React.ComponentProps<typeof BottomSheet>,
    Partial<
      Omit<
        SelectContextValue,
        'type' | 'value' | 'onValueChange' | 'open' | 'onOpenChange'
      >
    > {
  type?: TType
  value?: TType extends 'multiple' ? string[] : string
  defaultValue?: TType extends 'multiple' ? string[] : string
  onValueChange?: (value: TType extends 'multiple' ? string[] : string) => void
}

function Select<TType extends SelectType = 'single'>({
  type = 'single' as TType,
  options,

  defaultValue,
  value: valueProp,
  onValueChange,

  errorMessage,
  supportingText,
  ...props
}: SelectProps<TType>) {
  const [isOpen, setIsOpen] = React.useState(false)

  const [internalValue, setInternalValue] = React.useState<SelectValueType>(
    () => defaultValue ?? (type === 'multiple' ? [] : '')
  )

  const isControlled = valueProp !== undefined
  const value = isControlled ? valueProp : internalValue

  const handleChange = React.useCallback(
    (nextValue: SelectValueType) => {
      if (!isControlled) setInternalValue(nextValue)
      onValueChange?.(nextValue as never)
    },
    [isControlled, onValueChange]
  )

  const memoizedValue = React.useMemo<SelectContextValue>(
    () => ({
      type,
      value,
      onValueChange: handleChange,
      open: isOpen,
      onOpenChange: setIsOpen,
      options,
      errorMessage,
      supportingText,
    }),
    [type, value, handleChange, isOpen, options, errorMessage, supportingText]
  )

  return (
    <SelectContext value={memoizedValue}>
      <BottomSheet
        data-slot='select'
        open={isOpen}
        onOpenChange={setIsOpen}
        {...props}
      />
    </SelectContext>
  )
}

function SelectTrigger({
  variant = 'outlined',
  shape = 'square',
  size = 'md',
  className,

  accessibilityHint,
  accessibilityState,

  children,
  ...props
}: React.ComponentProps<typeof BottomSheetTrigger>) {
  const { errorMessage, supportingText } = useSelect()
  const invalid = Boolean(errorMessage)
  const helperText = errorMessage ?? supportingText

  return (
    <View className='w-full gap-1'>
      <BottomSheetTrigger
        data-slot='select-trigger'
        variant={variant}
        shape={shape}
        size={size}
        className={cn(
          'justify-between rounded-l-md rounded-r-md pr-3 pl-4',
          invalid && 'border border-destructive',
          className
        )}
        accessibilityHint={accessibilityHint ?? errorMessage ?? supportingText}
        accessibilityState={{
          ...accessibilityState,
          ...(invalid ? { invalid: true } : {}),
        }}
        {...props}
      >
        {children}

        <Icon
          as={ChevronDownIcon}
          className={invalid ? 'text-destructive' : 'text-muted-foreground'}
        />
      </BottomSheetTrigger>

      {helperText ? (
        <Typography
          variant='bodySmall'
          className={errorMessage ? 'text-destructive' : ''}
        >
          {helperText}
        </Typography>
      ) : null}
    </View>
  )
}

function SelectValue({
  variant = 'labelSmall',
  placeholder = 'Select an option',
  ...props
}: React.ComponentProps<typeof Typography> & { placeholder?: string }) {
  const { value, options } = useSelect()

  const isUnselected = !value || (Array.isArray(value) && value.length === 0)

  const displayedText = React.useMemo(() => {
    if (isUnselected) return placeholder

    const optionMap: Record<string, string> = {}

    if (Array.isArray(options))
      for (const option of options) optionMap[option.value] = option.label
    else if (options) Object.assign(optionMap, options)

    const values = Array.isArray(value) ? value : [value]
    return values.map((item) => optionMap[item] ?? item).join(', ')
  }, [isUnselected, value, options, placeholder])

  return (
    <Typography
      data-slot='select-value'
      variant={variant}
      className={isUnselected ? 'text-muted-foreground' : ''}
      {...props}
    >
      {displayedText}
    </Typography>
  )
}

function SelectContent({
  title = 'Select a option(s)',
  children,
  ...props
}: React.ComponentProps<typeof BottomSheetContent> & { title?: string }) {
  return (
    <BottomSheetContent data-slot='select-content' {...props}>
      <BottomSheetHeader>
        <BottomSheetTitle
          variant='titleSmall'
          className='text-muted-foreground'
        >
          {title}
        </BottomSheetTitle>
      </BottomSheetHeader>

      <ScrollView contentContainerClassName='overflow-x-hidden'>
        {children}
      </ScrollView>
    </BottomSheetContent>
  )
}

function SelectItem({
  value: itemValue,
  shape = 'square',
  className,
  onPress,
  children,
  ...props
}: React.ComponentProps<typeof Button> & { value: string }) {
  const { type, value, onValueChange, onOpenChange } = useSelect()

  const isSelected = Array.isArray(value)
    ? value.includes(itemValue)
    : value === itemValue

  const handlePress = (event: GestureResponderEvent) => {
    if (type === 'multiple') {
      const currentValue = Array.isArray(value) ? value : []
      const nextValue = isSelected
        ? currentValue.filter((item) => item !== itemValue)
        : [...currentValue, itemValue]

      return onValueChange(nextValue)
    }

    onValueChange(itemValue)
    onOpenChange(false)
    onPress?.(event)
  }

  return (
    <Button
      data-slot='select-item'
      variant={isSelected ? 'filled' : 'text'}
      shape={shape}
      accessibilityRole={type === 'multiple' ? 'checkbox' : 'radio'}
      accessibilityState={{ checked: isSelected, selected: isSelected }}
      className={cn('justify-between', className)}
      onPress={handlePress}
      endIcon={isSelected ? CheckIcon : undefined}
      {...props}
    >
      {children}
    </Button>
  )
}

function SelectGroup({
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  return (
    <View
      data-slot='select-group'
      className={cn('scroll-my-1 p-1', className)}
      {...props}
    />
  )
}

function SelectLabel({
  variant = 'labelSmall',
  className,
  ...props
}: React.ComponentProps<typeof Typography>) {
  return (
    <Typography
      data-slot='select-label'
      variant={variant}
      className={cn('text-muted-foreground', className)}
      {...props}
    />
  )
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot='select-separator'
      className={cn('-mx-1 my-1 h-px', className)}
      {...props}
    />
  )
}

export {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
  SelectSeparator,
}
