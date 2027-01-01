import type { VariantProps } from 'cva'
import type { LucideIcon } from 'lucide-react-native'
import type React from 'react'

import { cn } from 'cn'
import { cva } from 'cva'
import { TouchableOpacity } from 'react-native'

import { Icon } from '@/components/ui/icon'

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
      md: 'size-20 rounded-4xl',
      lg: 'size-24 rounded-6xl',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'default',
  },
})

const fabIconVariants = cva({
  variants: {
    variant: {
      primary: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
      tertiary: 'text-accent-foreground',
    },
    size: {
      default: 'size-6',
      md: 'size-7',
      lg: 'size-9',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'default',
  },
})

interface FabProps
  extends
    React.ComponentProps<typeof TouchableOpacity>,
    VariantProps<typeof fabVariants> {
  icon: LucideIcon
}

function Fab({
  variant = 'primary',
  size = 'default',
  className,

  accessibilityRole = 'button',
  accessibilityState,
  disabled,

  icon,
  children: _,
  ...props
}: FabProps) {
  return (
    <TouchableOpacity
      data-slot='fab'
      activeOpacity={0.8}
      className={cn(fabVariants({ variant, size }), className)}

      accessibilityRole={accessibilityRole}
      accessibilityState={{
        ...accessibilityState,
        ...(disabled === undefined ? {} : { disabled }),
      }}
      disabled={disabled}
      {...props}
    >
      <Icon as={icon} className={cn(fabIconVariants({ variant, size }))} />
    </TouchableOpacity>
  )
}

export { Fab, fabVariants }
