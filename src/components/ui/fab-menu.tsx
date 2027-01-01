import type { LucideIcon } from 'lucide-react-native'

import { cn } from 'cn'
import {
  PlusIcon,
  XIcon,
} from 'lucide-react-native'
import * as React from 'react'
import { TouchableOpacity, View } from 'react-native'

import { Fab } from '@/components/ui/fab'
import { Icon } from '@/components/ui/icon'
import { Typography } from '@/components/ui/typography'

type FabMenuVariant = 'primary' | 'secondary' | 'tertiary'
type FabMenuSize = 'default' | 'md' | 'lg'

interface FabMenuAction {
  label: string
  icon: LucideIcon
  onPress: () => void
  accessibilityLabel?: string
  disabled?: boolean
}

interface FabMenuProps extends React.ComponentProps<typeof View> {
  actions: FabMenuAction[]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  icon?: LucideIcon
  closeIcon?: LucideIcon
  variant?: FabMenuVariant
  size?: FabMenuSize
  accessibilityLabel?: string
  closeAccessibilityLabel?: string
}

function FabMenu({
  actions,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  icon = PlusIcon,
  closeIcon = XIcon,
  variant = 'primary',
  size = 'default',
  accessibilityLabel = 'Open actions menu',
  closeAccessibilityLabel = 'Close actions menu',
  className,
  ...props
}: FabMenuProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isControlled = openProp !== undefined
  const open = isControlled ? openProp : internalOpen

  const setOpen = React.useCallback(
    (nextOpen: boolean) => {
      if (!isControlled) setInternalOpen(nextOpen)
      onOpenChange?.(nextOpen)
    },
    [isControlled, onOpenChange]
  )

  return (
    <View
      data-slot='fab-menu'
      className={cn('items-end gap-3', className)}
      {...props}
    >
      {open ? (
        <View
          data-slot='fab-menu-actions'
          className='items-end gap-3'
        >
          {actions.map((action) => (
            <TouchableOpacity
              key={action.label}
              data-slot='fab-menu-item'
              activeOpacity={0.8}
              className='flex-row items-center gap-3'
              disabled={action.disabled}
              accessibilityRole='button'
              accessibilityLabel={action.accessibilityLabel ?? action.label}
              accessibilityState={{
                ...(action.disabled === undefined
                  ? {}
                  : { disabled: action.disabled }),
              }}
              onPress={() => {
                if (action.disabled) return
                setOpen(false)
                action.onPress()
              }}
            >
              <View className='rounded-xl border border-border bg-card px-3 py-2 shadow-sm'>
                <Typography variant='labelLarge'>{action.label}</Typography>
              </View>
              <View className='size-12 items-center justify-center rounded-2xl bg-secondary shadow-md'>
                <Icon
                  as={action.icon}
                  size={22}
                  className='text-secondary-foreground'
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      ) : null}

      <Fab
        variant={variant}
        size={size}
        icon={open ? closeIcon : icon}
        accessibilityLabel={
          open ? closeAccessibilityLabel : accessibilityLabel
        }
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
      />
    </View>
  )
}

export { FabMenu }
export type { FabMenuAction, FabMenuProps }
