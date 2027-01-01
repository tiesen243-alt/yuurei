import type { LucideIcon } from 'lucide-react-native'

import { cn } from 'cn'
import { PlusIcon, XIcon } from 'lucide-react-native'
import * as React from 'react'
import { TouchableOpacity, View } from 'react-native'

import { Fab } from '@/components/ui/fab'
import { Icon } from '@/components/ui/icon'
import { Typography } from '@/components/ui/typography'

interface FabMenuContextValue {
  open: boolean
  setOpen: (open: boolean) => void
}

const FabMenuContext = React.createContext<FabMenuContextValue | null>(null)

function useFabMenu() {
  const context = React.useContext(FabMenuContext)

  if (!context) {
    throw new Error('FabMenu compound components must be used inside FabMenu')
  }

  return context
}

interface FabMenuProps extends React.ComponentProps<typeof View> {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

function FabMenu({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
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

  const contextValue = React.useMemo(
    () => ({ open, setOpen }),
    [open, setOpen]
  )

  return (
    <FabMenuContext value={contextValue}>
      <View
        data-slot='fab-menu'
        className={cn('items-end gap-3', className)}
        {...props}
      >
        {children}
      </View>
    </FabMenuContext>
  )
}

interface FabMenuTriggerProps
  extends Omit<React.ComponentProps<typeof Fab>, 'icon'> {
  icon?: LucideIcon
  closeIcon?: LucideIcon
  closeAccessibilityLabel?: string
}

function FabMenuTrigger({
  icon = PlusIcon,
  closeIcon = XIcon,
  accessibilityLabel = 'Open actions menu',
  closeAccessibilityLabel = 'Close actions menu',
  accessibilityState,
  onPress,
  ...props
}: FabMenuTriggerProps) {
  const { open, setOpen } = useFabMenu()

  return (
    <Fab
      {...props}
      icon={open ? closeIcon : icon}
      accessibilityLabel={
        open ? closeAccessibilityLabel : accessibilityLabel
      }
      accessibilityState={{ ...accessibilityState, expanded: open }}
      onPress={(event) => {
        onPress?.(event)
        setOpen(!open)
      }}
    />
  )
}

function FabMenuContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof View>) {
  const { open } = useFabMenu()

  if (!open) return null

  return (
    <View
      data-slot='fab-menu-content'
      className={cn('items-end gap-3', className)}
      {...props}
    >
      {children}
    </View>
  )
}

interface FabMenuItemProps
  extends Omit<React.ComponentProps<typeof TouchableOpacity>, 'children'> {
  icon: LucideIcon
  children: React.ReactNode
}

function FabMenuItem({
  icon,
  className,
  children,
  onPress,
  disabled,
  accessibilityLabel,
  accessibilityState,
  ...props
}: FabMenuItemProps) {
  const { setOpen } = useFabMenu()

  return (
    <TouchableOpacity
      {...props}
      data-slot='fab-menu-item'
      activeOpacity={0.8}
      className={cn('flex-row items-center gap-3', className)}
      disabled={disabled}
      accessibilityRole='button'
      accessibilityLabel={
        accessibilityLabel ??
        (typeof children === 'string' ? children : undefined)
      }
      accessibilityState={{ ...accessibilityState, disabled }}
      onPress={(event) => {
        if (disabled) return
        setOpen(false)
        onPress?.(event)
      }}
    >
      {typeof children === 'string' ? (
        <View className='rounded-xl border border-border bg-card px-3 py-2 shadow-sm'>
          <Typography variant='labelLarge'>{children}</Typography>
        </View>
      ) : (
        <View className='rounded-xl border border-border bg-card px-3 py-2 shadow-sm'>
          {children}
        </View>
      )}

      <View className='size-12 items-center justify-center rounded-2xl bg-secondary shadow-md'>
        <Icon as={icon} size={22} className='text-secondary-foreground' />
      </View>
    </TouchableOpacity>
  )
}

export { FabMenu, FabMenuContent, FabMenuItem, FabMenuTrigger }
