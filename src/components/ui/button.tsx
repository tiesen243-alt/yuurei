import type { VariantProps } from 'cva'
import type { LucideIcon } from 'lucide-react-native'
import type { GestureResponderEvent } from 'react-native'

import { cn } from 'cn'
import { cva } from 'cva'
import * as React from 'react'
import { Animated, TouchableOpacity, useAnimatedValue } from 'react-native'

import { Icon } from '@/components/ui/icon'
import { Typography, TypographyContext } from '@/components/ui/typography'

const buttonVariants = cva({
  base: 'group/button inline-flex shrink-0 flex-row items-center justify-center gap-2 border border-transparent outline-none select-none focus:border-ring focus:ring-3 focus:ring-ring/50 disabled:pointer-events-none disabled:opacity-50',
  variants: {
    variant: {
      elevated: 'bg-card shadow-sm active:bg-primary/10',
      filled: 'bg-primary',
      tonal: 'bg-secondary',
      outlined: 'border-border bg-transparent',
      text: 'border-transparent bg-transparent active:bg-primary/10',
    },
    size: {
      xs: 'h-8 px-3',
      sm: 'h-10 px-4',
      md: 'h-14 px-6',
      lg: 'h-24 px-12',
      xl: 'h-34 px-16',
    },
    shape: {
      round: '',
      square: '',
    },
    startIcon: { true: '', false: '' },
    endIcon: { true: '', false: '' },
  },
  compoundVariants: [
    { size: 'xs', startIcon: true, className: 'pl-2' },
    { size: 'sm', startIcon: true, className: 'pl-3' },
    { size: 'md', startIcon: true, className: 'pl-4' },
    { size: 'lg', startIcon: true, className: 'pl-8' },
    { size: 'xl', startIcon: true, className: 'pl-10' },

    { size: 'xs', endIcon: true, className: 'pr-2' },
    { size: 'sm', endIcon: true, className: 'pr-3' },
    { size: 'md', endIcon: true, className: 'pr-4' },
    { size: 'lg', endIcon: true, className: 'pr-8' },
    { size: 'xl', endIcon: true, className: 'pr-10' },
  ],
  defaultVariants: {
    variant: 'filled',
    size: 'sm',
    shape: 'round',
  },
})

const buttonTextVariants = cva({
  base: 'font-medium whitespace-nowrap',
  variants: {
    variant: {
      elevated: 'text-primary',
      filled: 'text-primary-foreground',
      tonal: 'text-secondary-foreground',
      outlined: 'text-foreground',
      text: 'text-primary',
    },
    size: {
      xs: 'text-sm leading-5',
      sm: 'text-sm leading-5',
      md: 'text-base leading-6',
      lg: 'text-2xl leading-8',
      xl: 'text-3xl leading-10',
    },
  },
  defaultVariants: {
    variant: 'filled',
    size: 'sm',
  },
})

const BUTTON_HEIGHTS = {
  xs: 32,
  sm: 40,
  md: 56,
  lg: 96,
  xl: 136,
} as const

const BUTTON_SQUARE_RADII = {
  xs: 12,
  sm: 12,
  md: 16,
  lg: 28,
  xl: 28,
} as const

const BUTTON_PRESSED_RADII = {
  xs: 8,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 16,
} as const

const BUTTON_ICON_SIZES = {
  xs: 20,
  sm: 20,
  md: 24,
  lg: 32,
  xl: 40,
} as const satisfies Record<string, number>

interface ButtonProps
  extends
    React.ComponentProps<typeof TouchableOpacity>,
    Omit<VariantProps<typeof buttonVariants>, 'startIcon' | 'endIcon'> {
  textClassName?: string
  startIcon?: LucideIcon
  endIcon?: LucideIcon
}

function Button({
  variant = 'filled',
  size = 'sm',
  shape = 'round',
  className,
  textClassName,
  style,

  onPressIn,
  onPressOut,

  accessibilityRole = 'button',
  accessibilityState,
  accessibilityLabel,
  disabled,

  startIcon,
  endIcon,
  children,

  ...props
}: ButtonProps) {
  const restingRadius =
    shape === 'round' ? BUTTON_HEIGHTS[size] / 2 : BUTTON_SQUARE_RADII[size]
  const animatedBorderRadius = useAnimatedValue(restingRadius)

  React.useEffect(() => {
    animatedBorderRadius.setValue(restingRadius)
  }, [animatedBorderRadius, restingRadius])

  const animateRadius = React.useCallback(
    (toValue: number) => {
      if (disabled) return

      animatedBorderRadius.stopAnimation()
      Animated.spring(animatedBorderRadius, {
        toValue,
        speed: 24,
        bounciness: 3,
        useNativeDriver: true,
      }).start()
    },
    [animatedBorderRadius, disabled]
  )

  const handlePressIn = React.useCallback(
    (event: GestureResponderEvent) => {
      animateRadius(BUTTON_PRESSED_RADII[size])
      onPressIn?.(event)
    },
    [animateRadius, onPressIn, size]
  )

  const handlePressOut = React.useCallback(
    (event: GestureResponderEvent) => {
      animateRadius(restingRadius)
      onPressOut?.(event)
    },
    [animateRadius, onPressOut, restingRadius]
  )

  return (
    <TypographyContext
      value={cn(buttonTextVariants({ variant, size }), textClassName)}
    >
      <TouchableOpacity
        data-slot='button'
        activeOpacity={0.8}
        className={cn(
          buttonVariants({
            variant,
            size,
            shape,
            startIcon: !!startIcon,
            endIcon: !!endIcon,
          }),
          className
        )}
        style={[{ borderRadius: animatedBorderRadius }, style]}

        onPressIn={handlePressIn}
        onPressOut={handlePressOut}

        accessibilityRole={accessibilityRole}
        accessibilityLabel={
          accessibilityLabel ??
          (typeof children === 'string' ? children : undefined)
        }
        accessibilityState={{
          ...accessibilityState,
          ...(disabled === undefined ? {} : { disabled }),
        }}
        disabled={disabled}
        {...props}
      >
        {startIcon && <Icon as={startIcon} size={BUTTON_ICON_SIZES[size]} />}

        {typeof children === 'string' ? (
          <Typography>{children}</Typography>
        ) : (
          children
        )}

        {endIcon && <Icon as={endIcon} size={BUTTON_ICON_SIZES[size]} />}
      </TouchableOpacity>
    </TypographyContext>
  )
}

export { Button, buttonVariants, buttonTextVariants }
