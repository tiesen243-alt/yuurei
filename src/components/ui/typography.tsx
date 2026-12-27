import type { VariantProps } from 'cva'

import { cn } from 'cn'
import { cva } from 'cva'
import * as React from 'react'
import { Text } from 'react-native'

const TypographyContext = React.createContext('')

const typographyVariants = cva({
  base: 'font-normal text-foreground',
  variants: {
    variant: {
      displayLarge: 'text-6xl leading-none tracking-tight',
      displayMedium: 'text-5xl leading-none',
      displaySmall: 'text-4xl leading-tight',
      headlineLarge: 'text-3xl leading-snug',
      headlineMedium: 'text-2xl leading-snug',
      headlineSmall: 'text-2xl leading-snug',
      titleLarge: 'text-xl leading-tight',
      titleMedium: 'text-base leading-normal font-medium tracking-wide',
      titleSmall: 'text-sm leading-normal font-medium tracking-wide',
      bodyLarge: 'text-base leading-normal tracking-wide',
      bodyMedium: 'text-sm leading-normal tracking-wide',
      bodySmall: 'text-xs leading-normal tracking-wide',
      labelLarge: 'text-sm leading-normal font-medium tracking-wide',
      labelMedium: 'text-xs leading-normal font-medium tracking-wide',
      labelSmall: 'text-xs leading-normal font-medium tracking-wide',
    },
  },
  defaultVariants: {
    variant: 'bodyMedium',
  },
})

interface TypographyProps
  extends
    React.ComponentProps<typeof Text>,
    VariantProps<typeof typographyVariants> {}

function Typography({
  variant = 'bodyMedium',
  className,
  accessibilityRole,
  ...props
}: TypographyProps) {
  const ctxClassName = React.use(TypographyContext)

  return (
    <Text
      {...props}
      data-slot='typography'
      className={cn(typographyVariants({ variant }), ctxClassName, className)}
      accessibilityRole={
        accessibilityRole ??
        (variant.startsWith('display') || variant.startsWith('headline')
          ? 'header'
          : undefined)
      }
    />
  )
}

export { TypographyContext }
export { Typography, typographyVariants as TYPOGRAPHY_VARIANTS }
