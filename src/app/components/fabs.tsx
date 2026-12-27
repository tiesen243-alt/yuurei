import { MessageCircleIcon, PencilIcon, PlusIcon } from 'lucide-react-native'
import { View } from 'react-native'

import { Fab } from '@/components/ui/fab'
import { Icon } from '@/components/ui/icon'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Typography } from '@/components/ui/typography'

const FAB_SIZES = [
  { size: 'default', label: 'FAB · 56 dp', icon: PlusIcon },
  { size: 'md', label: 'Medium · 80 dp', icon: PencilIcon },
  { size: 'lg', label: 'Large · 96 dp', icon: MessageCircleIcon },
] as const

const FAB_VARIANTS = [
  { variant: 'primary', label: 'Primary' },
  { variant: 'secondary', label: 'Secondary' },
  { variant: 'tertiary', label: 'Tertiary' },
] as const

export default function FabsScreen() {
  return (
    <Showcase
      title='Floating action buttons'
      description='FABs highlight a screen’s primary action.'
    >
      <ShowcaseSection title='Sizes'>
        <View className='gap-4'>
          {FAB_SIZES.map(({ size, label, icon }) => (
            <View key={size} className='flex-row items-center justify-between'>
              <Typography
                variant='labelMedium'
                className='text-muted-foreground'
              >
                {label}
              </Typography>
              <Fab size={size} accessibilityLabel={`Create · ${label}`}>
                <Icon as={icon} />
              </Fab>
            </View>
          ))}
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Color styles'>
        <View className='flex-row flex-wrap items-center gap-4'>
          {FAB_VARIANTS.map(({ variant, label }) => (
            <View key={variant} className='items-center gap-2'>
              <Fab
                variant={variant}
                accessibilityLabel={`Create · ${label.toLowerCase()}`}
              >
                <Icon as={PlusIcon} />
              </Fab>
              <Typography variant='labelSmall'>{label}</Typography>
            </View>
          ))}
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
