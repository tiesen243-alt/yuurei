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
  isPressable?: boolean
}

interface CardTextProps extends Omit<
  React.ComponentProps<typeof Typography>,
  'variant'
> {}

function Card({
  variant = 'elevated',
  className,
  isPressable,
  ...props
}: CardProps) {
  const Comp = isPressable ? TouchableOpacity : View

  return (
    <TypographyContext value='text-sm text-card-foreground'>
      <Comp
        {...props}
        data-slot='card'
        activeOpacity={0.8}
        accessibilityRole={isPressable ? 'button' : undefined}
        className={cn(cardVariants({ variant }), className)}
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
      {...props}
      data-slot='card-header'
      className={cn(
        'group/card-header @container/card-header gap-1 rounded-t-xl px-4',
        className
      )}
    />
  )
}

function CardTitle({ className, ...props }: CardTextProps) {
  return (
    <Typography
      {...props}
      data-slot='card-title'
      variant='titleMedium'
      className={cn('text-base leading-snug font-medium', className)}
    />
  )
}

function CardDescription({ className, ...props }: CardTextProps) {
  return (
    <Typography
      {...props}
      data-slot='card-description'
      variant='bodySmall'
      className={cn('text-sm text-muted-foreground', className)}
    />
  )
}

function CardContent({
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  return (
    <View
      {...props}
      data-slot='card-content'
      className={cn('px-4', className)}
    />
  )
}

function CardFooter({
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  return (
    <View
      {...props}
      data-slot='card-footer'
      className={cn('flex flex-row items-center rounded-b-xl px-4', className)}
    />
  )
}

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle }
