import type { VariantProps } from 'cva'
import type React from 'react'

import { cn } from 'cn'
import { cva } from 'cva'
import { TouchableOpacity, View } from 'react-native'

import { Typography, TypographyContext } from '@/components/ui/typography'

const cardVariants = cva({
  base: 'group/card flex flex-col gap-4 overflow-hidden rounded-xl py-4',
  variants: {
    variant: {
      elevated: 'border border-transparent bg-muted shadow-sm',
      filled: 'border border-transparent bg-secondary',
      outlined: 'border border-border bg-card',
    },
  },
  defaultVariants: {
    variant: 'elevated',
  },
})

interface CardProps
  extends React.ComponentProps<typeof View>, VariantProps<typeof cardVariants> {
  pressable?: boolean
  onPress?: React.ComponentProps<typeof TouchableOpacity>['onPress']
}

function Card({
  variant = 'elevated',
  className,
  pressable,
  ...props
}: CardProps) {
  const Comp = pressable ? TouchableOpacity : View

  return (
    <TypographyContext value='text-sm text-card-foreground'>
      <Comp
        data-slot='card'
        activeOpacity={0.8}
        accessibilityRole={pressable ? 'button' : undefined}
        className={cn(cardVariants({ variant }), className)}
        {...props}
      />
    </TypographyContext>
  )
}

function CardHeader({
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  return (
    <View
      data-slot='card-header'
      className={cn(
        'group/card-header @container/card-header gap-1 rounded-t-xl px-4',
        className
      )}
      {...props}
    />
  )
}

function CardTitle({
  variant = 'titleMedium',
  className,
  ...props
}: React.ComponentProps<typeof Typography>) {
  return (
    <Typography
      data-slot='card-title'
      variant={variant}
      className={cn('text-base leading-snug font-medium', className)}
      {...props}
    />
  )
}

function CardDescription({
  variant = 'bodySmall',
  className,
  ...props
}: React.ComponentProps<typeof Typography>) {
  return (
    <Typography
      data-slot='card-description'
      variant={variant}
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  )
}

function CardContent({
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  return (
    <View
      data-slot='card-content'
      className={cn('px-4', className)}
      {...props}
    />
  )
}

function CardFooter({
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  return (
    <View
      data-slot='card-footer'
      className={cn('flex flex-row items-center rounded-b-xl px-4', className)}
      {...props}
    />
  )
}

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle }
