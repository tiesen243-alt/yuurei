import { cn } from 'cn'
import { ScrollView, View } from 'react-native'

import { Typography } from '@/components/ui/typography'

interface ShowcaseProps extends React.ComponentProps<typeof ScrollView> {
  title: string
  description: string
}

interface ShowcaseSectionProps extends React.ComponentProps<typeof View> {
  title: string
}

function Showcase({
  title,
  description,
  className,
  contentContainerClassName,
  children,
  ...props
}: ShowcaseProps) {
  return (
    <ScrollView
      {...props}
      className={cn('flex-1 bg-background', className)}
      contentContainerClassName={cn(
        'container gap-6 py-4',
        contentContainerClassName
      )}
    >
      <View className='gap-2'>
        <Typography variant='headlineSmall'>{title}</Typography>
        <Typography variant='bodyMedium' className='text-muted-foreground'>
          {description}
        </Typography>
      </View>
      {children}
    </ScrollView>
  )
}

function ShowcaseSection({
  title,
  className,
  children,
  ...props
}: ShowcaseSectionProps) {
  return (
    <View {...props} className={cn('gap-3', className)}>
      <Typography variant='titleMedium'>{title}</Typography>
      {children}
    </View>
  )
}

export { Showcase, ShowcaseSection }
