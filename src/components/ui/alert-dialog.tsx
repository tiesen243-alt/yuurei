import { cn } from 'cn'
import * as React from 'react'
import { Modal, View } from 'react-native'

import { Button } from '@/components/ui/button'
import { Typography, TypographyContext } from '@/components/ui/typography'

interface AlertDialogContextValue {
  open: boolean
  onOpenChange: (open: boolean) => void
  titleID: string
}

const AlertDialogContext = React.createContext<AlertDialogContextValue | null>(
  null
)

function useAlertDialog() {
  const context = React.use(AlertDialogContext)
  if (!context)
    throw new Error('useAlertDialog must be used inside AlertDialog')
  return context
}

function AlertDialog({
  open: openProp,
  onOpenChange,
  children,
}: Partial<Pick<AlertDialogContextValue, 'open' | 'onOpenChange'>> & {
  children: React.ReactNode
}) {
  const [internalOpen, setInternalOpen] = React.useState(false)
  const open = openProp ?? internalOpen
  const titleID = React.useId()

  const handleOpenChange = React.useCallback(
    (nextOpen: boolean) => {
      if (openProp === undefined) setInternalOpen(nextOpen)
      onOpenChange?.(nextOpen)
    },
    [openProp, onOpenChange]
  )

  const memoizedValue = React.useMemo(
    () => ({ open, onOpenChange: handleOpenChange, titleID }),
    [open, handleOpenChange, titleID]
  )

  return (
    <AlertDialogContext value={memoizedValue} data-slot='alert-dialog'>
      {children}
    </AlertDialogContext>
  )
}

function AlertDialogTrigger({
  onPress,
  accessibilityState,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { open, onOpenChange } = useAlertDialog()

  return (
    <Button
      data-slot='alert-dialog-trigger'
      accessibilityState={{ ...accessibilityState, expanded: open }}
      onPress={(event) => {
        onOpenChange(true)
        onPress?.(event)
      }}
      {...props}
    />
  )
}

function AlertDialogContent({
  className,
  accessibilityRole = 'alert',
  accessibilityLabelledBy,
  ...props
}: React.ComponentProps<typeof View>) {
  const { open, onOpenChange, titleID } = useAlertDialog()

  return (
    <Modal
      data-slot='alert-dialog-portal'
      visible={open}
      animationType='fade'
      onRequestClose={() => onOpenChange(false)}
      accessibilityViewIsModal
      transparent
    >
      <View
        data-slot='alert-dialog-backdrop'
        className='absolute inset-0 flex-1 bg-black/10'
      />

      <View
        className='absolute inset-0 flex-1 items-center justify-center px-4'
        accessibilityViewIsModal
      >
        <TypographyContext value='text-popover-foreground'>
          <View
            data-slot='alert-dialog-content'
            className={cn(
              'gap-4 rounded-xl bg-popover p-4 ring-1 ring-foreground/10 outline-none',
              className
            )}
            accessibilityRole={accessibilityRole}
            accessibilityLabelledBy={accessibilityLabelledBy ?? titleID}
            {...props}
          />
        </TypographyContext>
      </View>
    </Modal>
  )
}

function AlertDialogHeader({
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  return (
    <View
      data-slot='alert-dialog-header'
      className={cn('gap-1.5', className)}
      {...props}
    />
  )
}

function AlertDialogFooter({
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  return (
    <View
      data-slot='alert-dialog-footer'
      className={cn('flex-row items-center justify-end', className)}
      {...props}
    />
  )
}

function AlertDialogTitle({
  variant = 'titleMedium',
  accessibilityRole = 'header',
  accessibilityLiveRegion = 'assertive',
  ...props
}: React.ComponentProps<typeof Typography>) {
  const { titleID } = useAlertDialog()

  return (
    <Typography
      data-slot='alert-dialog-title'
      variant={variant}
      accessibilityRole={accessibilityRole}
      accessibilityLiveRegion={accessibilityLiveRegion}
      {...props}
      nativeID={titleID}
    />
  )
}

function AlertDialogDescription({
  variant = 'bodyMedium',
  className,
  ...props
}: React.ComponentProps<typeof Typography>) {
  return (
    <Typography
      data-slot='alert-dialog-description'
      variant={variant}
      className={cn('text-muted-foreground', className)}
      {...props}
    />
  )
}

function AlertDialogAction({
  variant = 'filled',
  onPress,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { onOpenChange } = useAlertDialog()

  return (
    <Button
      data-slot='alert-dialog-action'
      variant={variant}
      onPress={(event) => {
        onOpenChange(false)
        onPress?.(event)
      }}
      {...props}
    />
  )
}

function AlertDialogClose({
  variant = 'text',
  onPress,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { onOpenChange } = useAlertDialog()

  return (
    <Button
      data-slot='alert-dialog-close'
      variant={variant}
      onPress={(event) => {
        onOpenChange(false)
        onPress?.(event)
      }}
      {...props}
    />
  )
}

export {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogClose,
}
