import { Link } from 'expo-router'
import {
  AlertTriangleIcon,
  BadgeCheckIcon,
  BellRingIcon,
  CalendarDaysIcon,
  CheckSquareIcon,
  CircleDotIcon,
  Columns3Icon,
  CreditCardIcon,
  LayersIcon,
  MousePointerClickIcon,
  PanelBottomIcon,
  PlusIcon,
  SeparatorHorizontalIcon,
  ToggleRightIcon,
  TypeIcon,
  UserRoundIcon,
  WholeWordIcon,
} from 'lucide-react-native'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Icon } from '@/components/ui/icon'
import { Typography } from '@/components/ui/typography'

const GROUPS = [
  {
    title: 'Foundations',
    description: 'Build hierarchy and organize information.',
    items: [
      {
        name: 'Typography',
        description: 'Type scale and text hierarchy',
        href: '/components/typography',
        icon: TypeIcon,
      },
      {
        name: 'Avatars',
        description: 'People, teams, and identities',
        href: '/components/avatars',
        icon: UserRoundIcon,
      },
      {
        name: 'Badges',
        description: 'Compact status and metadata',
        href: '/components/badges',
        icon: BadgeCheckIcon,
      },
      {
        name: 'Cards',
        description: 'Grouped content surfaces',
        href: '/components/cards',
        icon: CreditCardIcon,
      },
      {
        name: 'Separators',
        description: 'Visual rhythm and grouping',
        href: '/components/separators',
        icon: SeparatorHorizontalIcon,
      },
    ],
  },
  {
    title: 'Actions',
    description: 'Make the next step easy to recognize.',
    items: [
      {
        name: 'Buttons',
        description: 'Expressive action styles',
        href: '/components/buttons',
        icon: MousePointerClickIcon,
      },
      {
        name: 'Floating action buttons',
        description: 'Prominent screen-level actions',
        href: '/components/fabs',
        icon: PlusIcon,
      },
      {
        name: 'FAB menus',
        description: 'Expandable groups of quick actions',
        href: '/components/fab-menus',
        icon: PlusIcon,
      },
      {
        name: 'Bottom sheets',
        description: 'Focused modal surfaces',
        href: '/components/bottom-sheets',
        icon: PanelBottomIcon,
      },
      {
        name: 'Accordions',
        description: 'Progressive disclosure',
        href: '/components/accordions',
        icon: Columns3Icon,
      },
    ],
  },
  {
    title: 'Inputs and selection',
    description: 'Collect values and preferences.',
    items: [
      {
        name: 'Text fields',
        description: 'Single-line and multiline input',
        href: '/components/inputs',
        icon: WholeWordIcon,
      },
      {
        name: 'Checkboxes',
        description: 'Multiple selection and tasks',
        href: '/components/checkboxes',
        icon: CheckSquareIcon,
      },
      {
        name: 'Radio groups',
        description: 'Single-choice controls',
        href: '/components/radio-groups',
        icon: CircleDotIcon,
      },
      {
        name: 'Selects',
        description: 'Compact option selection',
        href: '/components/selects',
        icon: LayersIcon,
      },
      {
        name: 'Date pickers',
        description: 'Dates, times, and ranges',
        href: '/components/date-pickers',
        icon: CalendarDaysIcon,
      },
      {
        name: 'Switches',
        description: 'Immediate on and off settings',
        href: '/components/switches',
        icon: ToggleRightIcon,
      },
    ],
  },
  {
    title: 'Feedback',
    description: 'Acknowledge actions and surface updates.',
    items: [
      {
        name: 'Alert dialogs',
        description: 'Important action confirmations',
        href: '/components/alert-dialogs',
        icon: AlertTriangleIcon,
      },
      {
        name: 'Toasts',
        description: 'Brief contextual notifications',
        href: '/components/toasts',
        icon: BellRingIcon,
      },
    ],
  },
] as const

const COMPONENT_COUNT = GROUPS.reduce(
  (total, group) => total + group.items.length,
  0
)

export default function ComponentsIndexScreen() {
  const { top } = useSafeAreaInsets()

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className='flex-1'
      contentContainerStyle={{ paddingTop: top }}
      contentContainerClassName='container gap-6 pb-4'
    >
      <View className='gap-3 rounded-4xl border border-border bg-secondary p-5'>
        <View className='self-start rounded-full bg-background/80 px-3 py-1.5'>
          <Typography
            variant='labelSmall'
            className='tracking-widest text-primary'
          >
            COMPONENT LIBRARY
          </Typography>
        </View>
        <View className='gap-2'>
          <Typography variant='headlineLarge'>Build with intention.</Typography>
          <Typography variant='bodyMedium' className='text-muted-foreground'>
            A collection of {COMPONENT_COUNT} reusable React Native components,
            following Material 3 Expressive patterns.
          </Typography>
        </View>
        <View className='flex-row flex-wrap gap-2 pt-1'>
          <Badge>
            <Typography>M3 Expressive</Typography>
          </Badge>
          <Badge variant='outlined'>
            <Typography>React Native</Typography>
          </Badge>
          <Badge variant='outlined'>
            <Typography>Interactive previews</Typography>
          </Badge>
        </View>
      </View>

      {GROUPS.map((group) => (
        <View key={group.title} className='gap-3'>
          <View className='gap-1'>
            <View className='flex-row items-center justify-between'>
              <Typography variant='titleLarge'>{group.title}</Typography>
              <Typography
                variant='labelSmall'
                className='text-muted-foreground'
              >
                {group.items.length} components
              </Typography>
            </View>
            <Typography variant='bodySmall' className='text-muted-foreground'>
              {group.description}
            </Typography>
          </View>

          <View className='flex-row flex-wrap justify-between gap-y-3'>
            {group.items.map((component) => (
              <Link key={component.name} href={component.href} asChild>
                <Card
                  variant='outlined'
                  className='min-h-32 w-[48%] justify-between py-0'
                  pressable
                >
                  <View className='flex-1 gap-3 p-4'>
                    <View className='size-10 items-center justify-center rounded-2xl bg-secondary'>
                      <Icon
                        as={component.icon}
                        size={20}
                        className='text-primary'
                      />
                    </View>
                    <View className='gap-1'>
                      <Typography variant='titleSmall'>
                        {component.name}
                      </Typography>
                      <Typography
                        variant='bodySmall'
                        className='text-muted-foreground'
                      >
                        {component.description}
                      </Typography>
                    </View>
                  </View>
                </Card>
              </Link>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  )
}
