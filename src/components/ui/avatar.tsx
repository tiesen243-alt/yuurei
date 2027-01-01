import { cn } from 'cn'
import * as React from 'react'
import { Image, View } from 'react-native'

import { Typography } from '@/components/ui/typography'

const AVATAR_SIZES = {
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-14',
  xl: 'size-16',
} as const

type AvatarSize = keyof typeof AVATAR_SIZES

interface AvatarContextValue {
  imageLoaded: boolean
  setImageLoaded: (loaded: boolean) => void
  size: AvatarSize
}

const AvatarContext = React.createContext<AvatarContextValue | null>(null)

function useAvatar() {
  const context = React.use(AvatarContext)
  if (!context) throw new Error('useAvatar must be rendered inside Avatar')
  return context
}

function Avatar({
  size = 'md',
  className,

  accessibilityLabel,
  accessibilityRole,

  children,
  ...props
}: React.ComponentProps<typeof View> & { size?: AvatarSize }) {
  const [imageLoaded, setImageLoaded] = React.useState(false)

  const memoizedValue = React.useMemo(
    () => ({ imageLoaded, setImageLoaded, size }),
    [imageLoaded, size]
  )

  return (
    <AvatarContext value={memoizedValue}>
      <View
        data-slot='avatar'
        accessibilityLabel={accessibilityLabel}
        accessibilityRole={
          accessibilityRole ?? (accessibilityLabel ? 'image' : undefined)
        }
        className={cn(
          'relative items-center justify-center overflow-hidden rounded-full bg-secondary',
          AVATAR_SIZES[size],
          className
        )}
        {...props}
      >
        {children}
      </View>
    </AvatarContext>
  )
}

function AvatarImage({
  className,
  source,

  onLoad,
  onError,

  ...props
}: React.ComponentProps<typeof Image>) {
  const { imageLoaded, setImageLoaded } = useAvatar()

  return (
    <Image
      data-slot='avatar-image'
      accessible={false}
      className={cn(
        'absolute inset-0 size-full',
        imageLoaded ? 'opacity-100' : 'opacity-0',
        className
      )}
      source={source}
      onLoad={(event) => {
        setImageLoaded(true)
        onLoad?.(event)
      }}
      onError={(event) => {
        setImageLoaded(false)
        onError?.(event)
      }}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  children,
  ...props
}: React.ComponentProps<typeof View>) {
  const { imageLoaded, size } = useAvatar()
  if (imageLoaded) return null

  return (
    <View
      data-slot='avatar-fallback'
      className={cn('absolute inset-0 items-center justify-center', className)}
      {...props}
    >
      <Typography
        variant={size === 'sm' ? 'labelMedium' : 'titleSmall'}
        className='text-muted-foreground'
      >
        {children}
      </Typography>
    </View>
  )
}

export { Avatar, AvatarFallback, AvatarImage }
