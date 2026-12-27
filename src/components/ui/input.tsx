import type { VariantProps } from 'cva'
import type { FocusEvent } from 'react-native'

import { cn } from 'cn'
import { cva } from 'cva'
import * as React from 'react'
import { TextInput, View } from 'react-native'
import { useCSSVariable } from 'uniwind'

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
  children,
  className,
  iconClassName,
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
      className={cn('px-4', errorMessage && 'text-destructive')}
    >
      {text}
    </Typography>
  )
}

function InputFloatingLabel({
  invalid,
  label,
  visible,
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

  placeholderTextColor,
  ...props
}: InputProps) {
  const [focused, setFocused] = React.useState(false)
  const [uncontrolledValue, setUncontrolledValue] = React.useState(
    defaultValue ?? ''
  )
  const mutedForeground = useCSSVariable('--color-muted-foreground') as string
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

  return (
    <View className='w-full gap-1'>
      <View
        className={cn(
          inputVariants({ variant, focused, invalid, disabled }),
          containerClassName
        )}
      >
        <InputAdornment
          className='pl-4'
          iconClassName={invalid ? 'text-destructive' : 'text-muted-foreground'}
        >
          {leading}
        </InputAdornment>

        <View className='min-h-14 flex-1 justify-center gap-1'>
          <InputFloatingLabel
            invalid={invalid}
            label={label}
            visible={hasFloatingLabel}
          />
          <TextInput
            {...props}
            data-slot='input'
            className={cn(
              'min-w-0 flex-1 px-4 text-base leading-6 text-foreground outline-none',
              hasFloatingLabel ? 'mt-4 h-6 min-h-6' : 'min-h-14',
              className
            )}
            value={value ?? uncontrolledValue}
            onChangeText={handleChangeText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={hasFloatingLabel ? undefined : (placeholder ?? label)}
            placeholderTextColor={placeholderTextColor ?? mutedForeground}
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
          />
        </View>

        <InputAdornment
          className='pr-4'
          iconClassName={invalid ? 'text-destructive' : 'text-muted-foreground'}
        >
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
