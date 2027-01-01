import type { VariantProps } from 'cva'
import type { LucideIcon } from 'lucide-react-native'

import { cn } from 'cn'
import { cva } from 'cva'
import { View } from 'react-native'

import { Icon } from '@/components/ui/icon'
import { TypographyContext } from '@/components/ui/typography'

const badgeVariants = cva({
  base: 'inline-flex h-8 w-fit shrink-0 flex-row items-center justify-center gap-1 overflow-hidden rounded-lg border border-transparent px-4 py-2 focus:border-ring focus:ring-3 focus:ring-ring/50',
  variants: {
    variant: {
      elevated: 'bg-accent shadow-sm',
      outlined: 'border-border bg-transparent',
    },
  },
  defaultVariants: {
    variant: 'elevated',
  },
})

const badgeTextVariants = cva({
  base: 'text-xs font-medium whitespace-nowrap',
  variants: {
    variant: {
      elevated: 'text-accent-foreground',
      outlined: 'text-foreground',
    },
  },
  defaultVariants: {
    variant: 'elevated',
  },
})

interface BadgeProps
  extends
    React.ComponentProps<typeof View>,
    VariantProps<typeof badgeVariants> {
  startIcon?: LucideIcon
  endIcon?: LucideIcon
}

export function Badge({
  variant = 'elevated',
  className,

  startIcon,
  endIcon,

  children,
  ...props
}: BadgeProps) {
  return (
    <TypographyContext value={badgeTextVariants({ variant })}>
      <View
        data-slot='badge'
        className={cn(
          badgeVariants({ variant }),
          startIcon && 'pl-2',
          endIcon && 'pr-2',
          className
        )}
        {...props}
      >
        {startIcon && <Icon as={startIcon} size={13} />}
        {children}
        {endIcon && <Icon as={endIcon} size={13} />}
      </View>
    </TypographyContext>
  )
}
