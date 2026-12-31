import { cn } from 'cn'
import * as React from 'react'
import { Pressable, View } from 'react-native'

import { Input } from '@/components/ui/input'
import { Typography } from '@/components/ui/typography'

interface ComboboxContextValue {
  open: boolean
  onOpenChange: (open: boolean) => void

  value: string
  onValueChange: (value: string) => void

  filter: string
  onFilterChange: (filter: string) => void

  options?: Record<string, string> | { value: string; label: string }[]
}

const ComboboxContext = React.createContext<ComboboxContextValue | null>(null)

const useCombobox = () => {
  const ctx = React.use(ComboboxContext)
  if (ctx === null) throw new Error('useCombobox must be used inside Combobox')
  return ctx
}

interface ComboboxProps
  extends
    React.ComponentProps<typeof View>,
    Partial<Omit<ComboboxContextValue, 'filter' | 'onFilterChange'>> {}

function Combobox({
  className,
  options,

  open: openProp,
  onOpenChange,

  value: valueProp,
  onValueChange,

  ...props
}: ComboboxProps) {
  const [openState, setOpenState] = React.useState<boolean>(false)
  const [valueState, setValueState] = React.useState<string>('')
  const [filter, setFilter] = React.useState<string>()

  const isOpenControlled = openProp !== undefined
  const isValueControlled = valueProp !== undefined

  const open = isOpenControlled ? openProp : openState
  const value = isValueControlled ? valueProp : valueState

  const setOpen = React.useCallback(
    (nextOpen: boolean) => {
      if (!isOpenControlled) setOpenState(nextOpen)
      onOpenChange?.(nextOpen)
    },
    [isOpenControlled, onOpenChange]
  )

  const setValue = React.useCallback(
    (nextValue: string) => {
      if (!isValueControlled) setValueState(nextValue)
      onValueChange?.(nextValue)
    },
    [isValueControlled, onValueChange]
  )

  const memoizedValue = React.useMemo(
    () => ({
      open,
      onOpenChange: setOpen,
      value,
      onValueChange: setValue,
      options,
      filter,
      onFilterChange: setFilter,
    }),
    [open, setOpen, value, setValue, options, filter, setFilter]
  )

  return (
    <ComboboxContext value={memoizedValue}>
      <View
        {...props}
        data-slot='combobox'
        className={cn('relative w-full gap-1', className)}
      />
    </ComboboxContext>
  )
}

function ComboboxTrigger({
  className,
  label,
  placeholder,
  ...props
}: React.ComponentProps<typeof Pressable> & {
  label?: string
  placeholder?: string
}) {
  const { value, options, onOpenChange } = useCombobox()

  const renderedValue = React.useMemo(() => {
    if (!value || !options) return ''
    if (Array.isArray(options))
      return options.find((option) => option.value === value)?.label ?? value
    return options[value] ?? value
  }, [value, options])

  return (
    <Pressable
      {...props}
      data-slot='combobox-trigger'
      onPress={() => onOpenChange(true)}
    >
      <Input
        label={label}
        placeholder={placeholder}
        value={renderedValue}
        editable={false}
      />
    </Pressable>
  )
}

function ComboboxContent({ ...props }: React.ComponentProps<typeof View>) {
  return <View {...props} data-slot='combobox-content' />
}

function ComboboxInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input {...props} data-slot='combobox-input' className={cn(className)} />
  )
}

function ComboboxGroup({ ...props }: React.ComponentProps<typeof View>) {
  return <View {...props} data-slot='combobox-group' />
}

function ComboboxItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Pressable>) {
  return (
    <Pressable {...props} data-slot='combobox-item' className={cn(className)}>
      {typeof children === 'string' ? (
        <Typography>{children}</Typography>
      ) : (
        children
      )}
    </Pressable>
  )
}

export {
  Combobox,
  ComboboxTrigger,
  ComboboxContent,
  ComboboxInput,
  ComboboxGroup,
  ComboboxItem,
}
