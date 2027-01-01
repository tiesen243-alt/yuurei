import { cn } from 'cn'
import { View } from 'react-native'

function Separator({
  orientation = 'horizontal',
  className,
  ...props
}: React.ComponentProps<typeof View> & {
  orientation?: 'horizontal' | 'vertical'
}) {
  return (
    <View
      data-slot='separator'
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
      role='separator'
      aria-orientation={orientation}
      className={cn(
        'shrink-0 bg-border',
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className
      )}
      {...props}
    />
  )
}

export { Separator }
