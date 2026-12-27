import { Link } from 'expo-router'

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Showcase } from '@/components/ui/showcase'

const COMPONENTS = [
  {
    name: 'Floating action buttons',
    description: 'Material 3 Expressive primary actions',
    href: '/components/fabs' as const,
  },
  {
    name: 'Cards',
    description: 'Material 3 Expressive surface styles',
    href: '/components/cards' as const,
  },
  {
    name: 'Buttons',
    description: 'Material 3 Expressive button styles',
    href: '/components/buttons' as const,
  },
  {
    name: 'Typography',
    description: 'Material 3 Expressive type scale',
    href: '/components/typography' as const,
  },
  {
    name: 'Text fields',
    description: 'Material 3 Expressive input styles and states',
    href: '/components/inputs' as const,
  },
  {
    name: 'Radio groups',
    description: 'Material 3 single-choice selection controls',
    href: '/components/radio-groups' as const,
  },
] as const

export default function ComponentsIndexScreen() {
  return (
    <Showcase
      title='Components'
      description='Browse reusable interface components.'
    >
      {COMPONENTS.map((component) => (
        <Link key={component.name} href={component.href} asChild>
          <Card variant='outlined' isPressable>
            <CardHeader>
              <CardTitle>{component.name}</CardTitle>
              <CardDescription>{component.description}</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      ))}
    </Showcase>
  )
}
