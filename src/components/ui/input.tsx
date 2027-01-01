import type { VariantProps } from 'cva'
import type { FocusEvent } from 'react-native'

import { cn } from 'cn'
import { cva } from 'cva'
import * as React from 'react'
import { TextInput, View } from 'react-native'

import { Typography, TypographyContext } from '@/components/ui/typography'

const inputVariants = cva({
  base: 'min-h-14 flex-row items-center rounded-md',
  variants: {
    variant: {
      filled: 'bg-secondary',
      outlined: 'border border-input bg-transparent',
    },
    focused: { true: '', false: '' },
    invalid: { true: '', false: '' },
    disabled: { true: 'opacity-50', false: '' },
  },
  compoundVariants: [
    { variant: 'outlined', focused: true, className: 'border-primary' },
    { variant: 'filled', focused: true, className: '' },
    { variant: 'outlined', invalid: true, className: 'border-destructive' },
    { variant: 'filled', invalid: true, className: 'bg-destructive/20' },
  ],
})

interface InputProps extends React.ComponentProps<typeof TextInput> {
  label?: string
  errorMessage?: string
  disabled?: boolean
  supportingText?: string
  leading?: React.ReactNode
  trailing?: React.ReactNode
  variant?: VariantProps<typeof inputVariants>['variant']
  containerClassName?: string
}

interface InputAdornmentProps {
  children?: React.ReactNode
  className: string
  iconClassName: string
}

function InputAdornment({
  variant = 'filled',
  className,
  containerClassName,

  label,
  errorMessage,
  supportingText,

  leading,
  trailing,
  placeholder,

  value,
  defaultValue,
  disabled,

  onBlur,
  onChangeText,
  onFocus,

  accessibilityHint,
  accessibilityLabel,
  accessibilityState,

  placeholderTextColor: _,
  placeholderTextColorClassName: __,
  ref,
  multiline,

  ...props
}: InputAdornmentProps) {
  if (!children) return null

  return (
    <View className={className}>
      <TypographyContext value={iconClassName}>{children}</TypographyContext>
    </View>
  )
}

function InputSupportingText({
  errorMessage,
  supportingText,
}: Readonly<{ errorMessage?: string; supportingText?: string }>) {
  const text = errorMessage ?? supportingText
  if (!text) return null

  return (
    <Typography
      variant='bodySmall'
      className={errorMessage ? 'text-destructive' : ''}
    >
      {text}
    </Typography>
  )
}

function InputFloatingLabel({
  label,
  visible,
  invalid,
}: Readonly<{ label?: string; invalid: boolean; visible: boolean }>) {
  if (!visible || !label) return null

  return (
    <Typography
      variant='labelSmall'
      className={cn(
        'absolute top-1.5 left-4',
        invalid ? 'text-destructive' : 'text-muted-foreground'
      )}
    >
      {label}
    </Typography>
  )
}

function Input({
  variant = 'filled',
  className,
  containerClassName,

  label,
  errorMessage,

  leading,
  trailing,
  placeholder,
  supportingText,

  value,
  defaultValue,
  disabled,

  onBlur,
  onChangeText,
  onFocus,

  accessibilityHint,
  accessibilityLabel,
  accessibilityState,

  placeholderTextColor: _,
  placeholderTextColorClassName: __,

  ref,
  multiline,
  ...props
}: InputProps) {
  const [focused, setFocused] = React.useState(false)
  const [uncontrolledValue, setUncontrolledValue] = React.useState(
    defaultValue ?? ''
  )
  const invalid = Boolean(errorMessage)
  const hasValue = (value ?? uncontrolledValue).length > 0
  const hasFloatingLabel = Boolean(label && (focused || hasValue))

  const handleChangeText = React.useCallback(
    (text: string) => {
      if (value === undefined) setUncontrolledValue(text)
      onChangeText?.(text)
    },
    [onChangeText, value]
  )
  const handleFocus = React.useCallback(
    (event: FocusEvent) => {
      setFocused(true)
      onFocus?.(event)
    },
    [onFocus]
  )
  const handleBlur = React.useCallback(
    (event: FocusEvent) => {
      setFocused(false)
      onBlur?.(event)
    },
    [onBlur]
  )

  const iconClasName = invalid ? 'text-destructive' : 'text-muted-foreground'

  return (
    <View ref={ref} className='w-full gap-1'>
      <View
        className={cn(
          inputVariants({ variant, focused, invalid, disabled }),
          containerClassName
        )}
      >
        <InputAdornment className='pl-4' iconClassName={iconClasName}>
          {leading}
        </InputAdornment>

        <View className={cn('min-h-14 flex-1 justify-center gap-1')}>
          <InputFloatingLabel
            invalid={invalid}
            label={label}
            visible={hasFloatingLabel}
          />
          <TextInput
            data-slot='input'
            multiline={multiline}
            className={cn(
              'min-w-0 flex-1 px-4 text-base leading-6 text-foreground outline-none',
              hasFloatingLabel ? 'h-6 min-h-6 pt-5' : 'min-h-14',
              multiline && 'mt-3',
              className
            )}
            value={value ?? uncontrolledValue}
            onChangeText={handleChangeText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            textAlignVertical={multiline ? 'top' : 'center'}
            placeholder={hasFloatingLabel ? undefined : (placeholder ?? label)}
            placeholderTextColorClassName='accent-muted-foreground'
            accessibilityLabel={accessibilityLabel ?? label ?? placeholder}
            accessibilityHint={
              accessibilityHint ?? errorMessage ?? supportingText
            }
            accessibilityState={{
              ...accessibilityState,
              ...(disabled === undefined ? {} : { disabled }),
              ...(invalid ? { invalid: true } : {}),
            }}
            editable={props.editable ?? !disabled}
            {...props}
          />
        </View>

        <InputAdornment className='pr-4' iconClassName={iconClasName}>
          {trailing}
        </InputAdornment>
      </View>

      <InputSupportingText
        errorMessage={errorMessage}
        supportingText={supportingText}
      />
    </View>
  )
}

export { Input }
