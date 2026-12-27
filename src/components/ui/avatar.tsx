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

interface AvatarProps extends React.ComponentProps<typeof View> {
  size?: AvatarSize
}

function Avatar({
  accessibilityLabel,
  accessibilityRole,
  children,
  className,
  size = 'md',
  ...props
}: AvatarProps) {
  const [imageLoaded, setImageLoaded] = React.useState(false)
  const context = React.useMemo(
    () => ({ imageLoaded, setImageLoaded, size }),
    [imageLoaded, size]
  )

  return (
    <AvatarContext value={context}>
      <View
        {...props}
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
      >
        {children}
      </View>
    </AvatarContext>
  )
}

type AvatarImageProps = React.ComponentProps<typeof Image>

function AvatarImage({
  className,
  onError,
  onLoad,
  source,
  ...props
}: AvatarImageProps) {
  const avatar = React.use(AvatarContext)
  if (!avatar) {
    throw new Error('AvatarImage must be rendered inside Avatar.')
  }
  const { imageLoaded, setImageLoaded } = avatar

  return (
    <Image
      {...props}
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
    />
  )
}

interface AvatarFallbackProps extends React.ComponentProps<typeof View> {
  children: React.ReactNode
}

function AvatarFallback({
  children,
  className,
  ...props
}: AvatarFallbackProps) {
  const avatar = React.use(AvatarContext)
  if (!avatar) {
    throw new Error('AvatarFallback must be rendered inside Avatar.')
  }
  if (avatar.imageLoaded) return null

  return (
    <View
      {...props}
      data-slot='avatar-fallback'
      className={cn('absolute inset-0 items-center justify-center', className)}
    >
      <Typography
        variant={avatar.size === 'sm' ? 'labelMedium' : 'titleSmall'}
        className='text-secondary-foreground'
      >
        {children}
      </Typography>
    </View>
  )
}

export { Avatar, AvatarFallback, AvatarImage }
export type { AvatarFallbackProps, AvatarImageProps, AvatarProps, AvatarSize }
