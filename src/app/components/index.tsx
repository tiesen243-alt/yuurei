import { Link } from 'expo-router'
import { ScrollView } from 'react-native'

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const COMPONENTS = [
  {
    name: 'Accordions',
    description: 'Expandable groups for related information',
    href: '/components/accordions',
  },
  {
    name: 'Avatars',
    description: 'Material 3 Expressive images and fallback initials',
    href: '/components/avatars',
  },
  {
    name: 'Badges',
    description:
      'Material 3 Expressive badges for displaying compact status and metadata',
    href: '/components/badges',
  },
  {
    name: 'Bottom sheets',
    description: 'Material 3 Expressive modal surfaces',
    href: '/components/bottom-sheets',
  },
  {
    name: 'Buttons',
    description: 'Material 3 Expressive button styles',
    href: '/components/buttons',
  },
  {
    name: 'Cards',
    description: 'Material 3 Expressive surface styles',
    href: '/components/cards',
  },
  {
    name: 'Checkboxes',
    description: 'Material 3 selection and mixed states',
    href: '/components/checkboxes',
  },
  {
    name: 'Date pickers',
    description:
      'Select dates, times, date and time combinations, or date ranges',
    href: '/components/date-pickers',
  },
  {
    name: 'Floating action buttons',
    description: 'Material 3 Expressive primary actions',
    href: '/components/fabs',
  },
  {
    name: 'Radio groups',
    description: 'Material 3 single-choice selection controls',
    href: '/components/radio-groups',
  },
  {
    name: 'Selects',
    description: 'Selection controls for choosing one or multiple options',
    href: '/components/selects',
  },
  {
    name: 'Separators',
    description:
      'Visual dividers for separating content and organizing layouts',
    href: '/components/separators',
  },
  {
    name: 'Switches',
    description: 'Material 3 Expressive on and off controls',
    href: '/components/switches',
  },
  {
    name: 'Text fields',
    description: 'Material 3 Expressive input styles and states',
    href: '/components/inputs',
  },
  {
    name: 'Toasts',
    description: 'Material 3 Expressive brief notifications',
    href: '/components/toasts',
  },
  {
    name: 'Typography',
    description: 'Material 3 Expressive type scale',
    href: '/components/typography',
  },
] as const

export default function ComponentsIndexScreen() {
  return (
    <ScrollView contentContainerClassName='container gap-6 py-4'>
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
    </ScrollView>
  )
}
