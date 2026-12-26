import type { VariantProps } from 'cva'
import type React from 'react'

import { cn } from 'cn'
import { cva } from 'cva'
import { LucideProvider } from 'lucide-react-native'
import { TouchableOpacity } from 'react-native'
import { useResolveClassNames } from 'uniwind'

const fabVariants = cva({
  base: 'items-center justify-center shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50',
  variants: {
    variant: {
      primary: 'bg-primary',
      secondary: 'bg-secondary',
      tertiary: 'bg-accent',
    },
    size: {
      default: 'size-14 rounded-2xl',
      medium: 'size-20 rounded-4xl',
      large: 'size-24 rounded-6xl',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'default',
  },
})

const FAB_ICON_SIZES = {
  default: 24,
  medium: 28,
  large: 36,
} as const

const FAB_ICON_VARIANTS = {
  primary: 'text-primary-foreground',
  secondary: 'text-secondary-foreground',
  tertiary: 'text-accent-foreground',
} as const

interface FabProps
  extends
    React.ComponentProps<typeof TouchableOpacity>,
    VariantProps<typeof fabVariants> {
  accessibilityLabel: string
  children: React.ReactNode
}

function Fab({
  variant = 'primary',
  size = 'default',
  className,

  accessibilityRole = 'button',
  accessibilityState,
  disabled,

  ...props
}: FabProps) {
  const iconClassName = FAB_ICON_VARIANTS[variant]
  const { color } = useResolveClassNames(iconClassName) as { color: string }

  return (
    <LucideProvider color={color} size={FAB_ICON_SIZES[size]}>
      <TouchableOpacity
        {...props}
        data-slot='fab'
        activeOpacity={0.8}
        className={cn(fabVariants({ variant, size }), className)}

        accessibilityRole={accessibilityRole}
        accessibilityState={{
          ...accessibilityState,
          ...(disabled === undefined ? {} : { disabled }),
        }}
        disabled={disabled}
      />
    </LucideProvider>
  )
}

export { Fab, fabVariants }
