import type { TextInputInstance, ViewInstance } from 'react-native'

import { cn } from 'cn'
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react-native'
import * as React from 'react'
import {
  Animated,
  Keyboard,
  Modal,
  Pressable,
  ScrollView,
  TouchableOpacity,
  useAnimatedValue,
  useWindowDimensions,
  View,
} from 'react-native'

import { Icon } from '@/components/ui/icon'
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
const MENU_FILTER_HEIGHT = 72
const SCREEN_GUTTER = 16

interface ComboboxMenuOptionProps {
  onSelect: (value: string) => void
  option: ComboboxOption
  selected: boolean
}

function ComboboxMenuOption({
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
        <Icon as={CheckIcon} className='text-muted-foreground' />
      ) : null}
    </TouchableOpacity>
  )
}

interface ComboboxMenuProps {
  anchor: AnchorLayout
  label: string
  onClose: () => void
  onSelect: (value: string) => void
  open: boolean
  openSession: number
  optionCount: number
  options: readonly ComboboxOption[]
  selectedLabel?: string
  selectedValue?: string
}

function ComboboxMenu({
  anchor,
  label,
  onClose,
  onSelect,
  open,
  openSession,
  optionCount,
  options,
  selectedLabel,
  selectedValue,
}: ComboboxMenuProps) {
  const menuOpacity = useAnimatedValue(0)
  const { height: windowHeight } = useWindowDimensions()
  const filterRef = React.useRef<TextInputInstance>(null)
  const [queryState, setQueryState] = React.useState({
    session: openSession,
    value: '',
    dirty: false,
  })
  const isCurrentSession = queryState.session === openSession
  let query = ''
  if (open && isCurrentSession) query = queryState.value
  else if (open) query = selectedLabel ?? ''
  const shouldFilter = open && isCurrentSession && queryState.dirty

  const filteredOptions = React.useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()

    if (!shouldFilter || !normalizedQuery) return options

    return options.filter((option) =>
      option.label.toLocaleLowerCase().includes(normalizedQuery)
    )
  }, [options, query, shouldFilter])
  const handleQueryChange = React.useCallback(
    (nextQuery: string) => {
      setQueryState({ session: openSession, value: nextQuery, dirty: true })
    },
    [openSession]
  )

  const maxMenuHeight = Math.min(
    MENU_FILTER_HEIGHT + Math.max(optionCount, 1) * MENU_ITEM_HEIGHT,
    windowHeight - SCREEN_GUTTER * 2
  )

  const belowTop = anchor.top + anchor.height - 6
  const menuTop =
    belowTop + maxMenuHeight <= windowHeight - SCREEN_GUTTER
      ? belowTop
      : Math.max(SCREEN_GUTTER, anchor.top - maxMenuHeight - 8)

  React.useEffect(() => {
    menuOpacity.stopAnimation()
    if (!open) return menuOpacity.setValue(0)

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
      onShow={() => filterRef.current?.focus()}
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
          className='absolute gap-1 overflow-hidden'
          style={{
            left: anchor.left,
            maxHeight: maxMenuHeight,
            top: menuTop,
            width: anchor.width,
            opacity: menuOpacity,
          }}
        >
          <Input
            ref={filterRef}
            variant='outlined'
            label={label}
            value={query}
            onChangeText={handleQueryChange}
            returnKeyType='search'
            selectTextOnFocus
            accessibilityLabel='Filter options'
            containerClassName='bg-background'
            trailing={
              <Icon as={ChevronUpIcon} className='text-muted-foreground' />
            }
          />

          <ScrollView
            keyboardShouldPersistTaps='always'
            className='rounded-md border border-border'
            contentContainerClassName='bg-popover rounded-md'
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <ComboboxMenuOption
                  key={option.value}
                  onSelect={onSelect}
                  option={option}
                  selected={option.value === selectedValue}
                />
              ))
            ) : (
              <View className='items-center justify-center px-4 py-6'>
                <Typography
                  variant='bodyMedium'
                  className='text-muted-foreground'
                >
                  No results found.
                </Typography>
              </View>
            )}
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
  const triggerRef = React.useRef<ViewInstance>(null)

  const [open, setOpen] = React.useState(false)
  const [openSession, setOpenSession] = React.useState(0)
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

  const invalid = Boolean(errorMessage)

  const openMenu = React.useCallback(() => {
    if (disabled || open) return

    triggerRef.current?.measureInWindow((left, top, width, height) => {
      setAnchor({ left, top, width, height })
      setOpenSession((session) => session + 1)
      setOpen(true)
    })
  }, [disabled, open])

  const closeMenu = React.useCallback(() => {
    setOpen(false)
  }, [])

  const chooseOption = React.useCallback(
    (optionValue: string) => {
      Keyboard.dismiss()
      if (value === undefined) setUncontrolledValue(optionValue)

      onValueChange?.(optionValue)
      closeMenu()
    },
    [closeMenu, onValueChange, value]
  )

  return (
    <View className='w-full gap-1'>
      <Pressable
        ref={triggerRef}
        collapsable={false}
        className={className}
        onPress={openMenu}
        disabled={disabled}
        accessibilityRole='combobox'
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityHint={accessibilityHint ?? errorMessage ?? supportingText}
        accessibilityState={{ disabled: Boolean(disabled), expanded: open }}
      >
        <Input
          variant='outlined'
          label={label}
          value={selectedOption?.label ?? ''}
          placeholder={placeholder}
          pointerEvents='none'
          editable={false}
          trailing={
            <Icon
              as={ChevronDownIcon}
              className={cn(
                invalid ? 'text-destructive' : 'text-muted-foreground',
                open && 'text-primary'
              )}
            />
          }
        />
      </Pressable>

      {errorMessage || supportingText ? (
        <Typography
          variant='bodySmall'
          className={cn('px-4', errorMessage && 'text-destructive')}
        >
          {errorMessage ?? supportingText}
        </Typography>
      ) : null}

      <ComboboxMenu
        anchor={anchor}
        label={label}
        onClose={closeMenu}
        onSelect={chooseOption}
        open={open}
        openSession={openSession}
        optionCount={options.length}
        options={options}
        selectedLabel={selectedOption?.label}
        selectedValue={selectedValue}
      />
    </View>
  )
}

export { Combobox }
