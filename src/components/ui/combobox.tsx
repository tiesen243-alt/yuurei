import { cn } from 'cn'
import { CheckIcon, ChevronDownIcon, LucideProvider } from 'lucide-react-native'
import * as React from 'react'
import {
  Animated,
  Modal,
  Pressable,
  ScrollView,
  TouchableOpacity,
  useAnimatedValue,
  useWindowDimensions,
  View,
} from 'react-native'
import { useCSSVariable } from 'uniwind'

import { Input } from '@/components/ui/input'
import { Typography } from '@/components/ui/typography'

interface ComboboxOption {
  disabled?: boolean
  label: string
  value: string
}

interface ComboboxProps {
  accessibilityHint?: string
  accessibilityLabel?: string
  className?: string
  disabled?: boolean
  errorMessage?: string
  label: string
  onValueChange?: (value: string) => void
  options: readonly ComboboxOption[]
  placeholder?: string
  supportingText?: string
  value?: string
  defaultValue?: string
}

interface AnchorLayout {
  height: number
  left: number
  top: number
  width: number
}

const MENU_ITEM_HEIGHT = 48
const MENU_FILTER_HEIGHT = 56
const SCREEN_GUTTER = 16

interface ComboboxMenuOptionProps {
  mutedForeground: string
  onSelect: (value: string) => void
  option: ComboboxOption
  selected: boolean
}

function ComboboxMenuOption({
  mutedForeground,
  onSelect,
  option,
  selected,
}: ComboboxMenuOptionProps) {
  return (
    <TouchableOpacity
      data-slot='combobox-option'
      activeOpacity={0.8}
      className={cn(
        'min-h-12 flex-row items-center justify-between gap-3 px-4',
        selected && 'bg-secondary',
        option.disabled && 'opacity-40'
      )}
      onPress={() => onSelect(option.value)}
      disabled={option.disabled}
      accessibilityRole='menuitem'
      accessibilityLabel={option.label}
      accessibilityState={{
        selected,
        ...(option.disabled === undefined ? {} : { disabled: option.disabled }),
      }}
    >
      <Typography variant='bodyLarge' className='flex-1'>
        {option.label}
      </Typography>
      {selected ? (
        <LucideProvider color={mutedForeground} size={20}>
          <CheckIcon />
        </LucideProvider>
      ) : null}
    </TouchableOpacity>
  )
}

function ComboboxNoResults() {
  return (
    <Typography
      variant='bodyMedium'
      className='px-4 py-3 text-muted-foreground'
    >
      No options found
    </Typography>
  )
}

interface ComboboxMenuProps {
  anchor: AnchorLayout
  mutedForeground: string
  onClose: () => void
  onSelect: (value: string) => void
  open: boolean
  options: readonly ComboboxOption[]
  selectedValue?: string
}

function ComboboxMenu({
  anchor,
  mutedForeground,
  onClose,
  onSelect,
  open,
  options,
  selectedValue,
}: ComboboxMenuProps) {
  const [filter, setFilter] = React.useState('')
  const menuOpacity = useAnimatedValue(0)
  const { height: windowHeight } = useWindowDimensions()
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(filter.trim().toLowerCase())
  )
  const maxMenuHeight = Math.min(
    MENU_FILTER_HEIGHT + Math.max(filteredOptions.length, 1) * MENU_ITEM_HEIGHT,
    windowHeight - SCREEN_GUTTER * 2
  )
  const belowTop = anchor.top + anchor.height + 32
  const menuTop =
    belowTop + maxMenuHeight <= windowHeight - SCREEN_GUTTER
      ? belowTop
      : Math.max(SCREEN_GUTTER, anchor.top - maxMenuHeight - 4)

  React.useEffect(() => {
    menuOpacity.stopAnimation()
    if (!open) {
      menuOpacity.setValue(0)
      return
    }

    Animated.timing(menuOpacity, {
      toValue: 1,
      duration: 100,
      useNativeDriver: true,
    }).start()
  }, [menuOpacity, open])

  return (
    <Modal
      visible={open}
      transparent
      animationType='none'
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View className='flex-1'>
        <Pressable
          className='absolute inset-0 bg-black/10'
          onPress={onClose}
          accessible={false}
        />
        <Animated.View
          data-slot='combobox-menu'
          accessibilityRole='menu'
          className='absolute overflow-hidden rounded-md border border-border bg-card py-1 shadow-lg'
          style={{
            left: anchor.left,
            maxHeight: maxMenuHeight,
            top: menuTop,
            width: anchor.width,
            opacity: menuOpacity,
          }}
        >
          <View className='border-b border-border'>
            <Input
              variant='outlined'
              placeholder='Filter options'
              value={filter}
              onChangeText={setFilter}
              accessibilityLabel='Filter options'
            />
          </View>
          <ScrollView keyboardShouldPersistTaps='handled'>
            {filteredOptions.length === 0 ? <ComboboxNoResults /> : null}
            {filteredOptions.map((option) => (
              <ComboboxMenuOption
                key={option.value}
                mutedForeground={mutedForeground}
                onSelect={onSelect}
                option={option}
                selected={option.value === selectedValue}
              />
            ))}
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  )
}

function Combobox({
  accessibilityHint,
  accessibilityLabel,
  className,
  defaultValue,
  disabled,
  errorMessage,
  label,
  onValueChange,
  options,
  placeholder = 'Select an option',
  supportingText,
  value,
}: ComboboxProps) {
  const triggerRef =
    React.useRef<React.ComponentRef<typeof TouchableOpacity>>(null)
  const [open, setOpen] = React.useState(false)
  const [anchor, setAnchor] = React.useState<AnchorLayout>({
    height: 0,
    left: 0,
    top: 0,
    width: 0,
  })
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const selectedValue = value ?? uncontrolledValue
  const selectedOption = options.find(
    (option) => option.value === selectedValue
  )
  const [mutedForeground, destructive] = useCSSVariable([
    '--color-muted-foreground',
    '--color-destructive',
  ]) as [string, string]
  const invalid = Boolean(errorMessage)

  const openMenu = React.useCallback(() => {
    if (disabled) return

    triggerRef.current?.measureInWindow((left, top, width, height) => {
      setAnchor({ left, top, width, height })
      setOpen(true)
    })
  }, [disabled])

  const closeMenu = React.useCallback(() => {
    setOpen(false)
  }, [])

  const chooseOption = React.useCallback(
    (optionValue: string) => {
      if (value === undefined) setUncontrolledValue(optionValue)
      onValueChange?.(optionValue)
      closeMenu()
    },
    [closeMenu, onValueChange, value]
  )

  return (
    <View className='w-full gap-1'>
      <TouchableOpacity
        ref={triggerRef}
        data-slot='combobox-trigger'
        activeOpacity={0.8}
        className={cn(
          'min-h-14 flex-row items-center gap-3 rounded-md px-4',
          'border border-input bg-transparent',
          open && !invalid && 'border-2 border-primary',
          invalid && 'border-destructive',
          disabled && 'opacity-50',
          className
        )}
        onPress={openMenu}
        disabled={disabled}
        accessibilityRole='combobox'
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityHint={accessibilityHint ?? errorMessage ?? supportingText}
        accessibilityState={{
          expanded: open,
          ...(disabled === undefined ? {} : { disabled }),
        }}
      >
        <View className='min-w-0 flex-1 gap-0.5'>
          <Typography variant='labelSmall' className='text-muted-foreground'>
            {label}
          </Typography>
          <Typography
            variant='bodyLarge'
            numberOfLines={1}
            className={
              selectedOption ? 'text-foreground' : 'text-muted-foreground'
            }
          >
            {selectedOption?.label ?? placeholder}
          </Typography>
        </View>
        <LucideProvider
          color={invalid ? destructive : mutedForeground}
          size={20}
        >
          <ChevronDownIcon />
        </LucideProvider>
      </TouchableOpacity>

      {errorMessage || supportingText ? (
        <Typography
          variant='bodySmall'
          className={cn('px-4', errorMessage && 'text-destructive')}
        >
          {errorMessage ?? supportingText}
        </Typography>
      ) : null}

      <ComboboxMenu
        key={open ? 'open' : 'closed'}
        anchor={anchor}
        mutedForeground={mutedForeground}
        onClose={closeMenu}
        onSelect={chooseOption}
        open={open}
        options={options}
        selectedValue={selectedValue}
      />
    </View>
  )
}

export { Combobox }
