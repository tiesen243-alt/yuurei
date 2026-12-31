import { cn } from 'cn'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { Typography } from '@/components/ui/typography'

interface ShowcaseProps extends React.ComponentProps<typeof ScrollView> {
  title: string
  description: string
}

interface ShowcaseSectionProps extends React.ComponentProps<typeof View> {
  title: string
  description?: string
}

function Showcase({
  title,
  description,
  className,
  contentContainerClassName,
  children,
  ...props
}: ShowcaseProps) {
  const { top } = useSafeAreaInsets()

  return (
    <ScrollView
      {...props}
      showsVerticalScrollIndicator={false}
      className={cn('flex-1', className)}
      contentContainerStyle={{ paddingTop: top }}
      contentContainerClassName={cn(
        'container gap-5 pb-4',
        contentContainerClassName
      )}
    >
      <View className='gap-3 rounded-4xl border border-border bg-secondary p-5'>
        <View className='self-start rounded-full bg-background/80 px-3 py-1.5'>
          <Typography
            variant='labelSmall'
            className='tracking-widest text-primary'
          >
            M3 EXPRESSIVE
          </Typography>
        </View>

        <View className='gap-2'>
          <Typography variant='headlineLarge'>{title}</Typography>
          <Typography variant='bodyMedium' className='text-muted-foreground'>
            {description}
          </Typography>
        </View>
      </View>

      {children}
    </ScrollView>
  )
}

function ShowcaseSection({
  title,
  description,
  className,
  children,
  ...props
}: ShowcaseSectionProps) {
  return (
    <View
      {...props}
      className={cn(
        'gap-4 rounded-3xl border border-border bg-card p-4',
        className
      )}
    >
      <View className='gap-1'>
        <Typography variant='titleLarge'>{title}</Typography>
        {description ? (
          <Typography variant='bodySmall' className='text-muted-foreground'>
            {description}
          </Typography>
        ) : null}
      </View>

      {children}
    </View>
  )
}

export { Showcase, ShowcaseSection }
