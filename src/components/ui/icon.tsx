import type { LucideIcon, LucideProps } from 'lucide-react-native'

import { cn } from 'cn'
import * as React from 'react'
import { withUniwind } from 'uniwind'

import { TypographyContext } from '@/components/ui/typography'

type IconProps = LucideProps & {
  as: LucideIcon
} & React.RefAttributes<LucideIcon>

function IconImpl({
  as: IconComponent,
  className,
  ...props
}: IconProps) {
  return <IconComponent {...props} />
}

const StyledIcon = withUniwind(IconImpl, {
  size: {
    fromClassName: 'className',
    styleProperty: 'width',
  },
  color: {
    fromClassName: 'className',
    styleProperty: 'color',
  },
})

function Icon({ as: IconComponent, className, ...props }: IconProps) {
  const textClass = React.use(TypographyContext)

  return (
    <StyledIcon
      as={IconComponent}
      className={cn('size-5 text-foreground', textClass, className)}
      {...props}
    />
  )
}

export { Icon }
