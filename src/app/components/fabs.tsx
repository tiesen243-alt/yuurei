import { MessageCircleIcon, PencilIcon, PlusIcon } from 'lucide-react-native'
import { View } from 'react-native'

import { Showcase, ShowcaseSection } from '@/components/showcase'
import { Fab } from '@/components/ui/fab'
import { Icon } from '@/components/ui/icon'
import { Typography } from '@/components/ui/typography'

const FAB_SIZES = [
  { size: 'default', label: 'Standard · 56 dp', icon: PlusIcon },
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
      description='Keep the most important action easy to reach with a distinct, elevated control.'
    >
      <ShowcaseSection
        title='Sizes'
        description='Choose a size that matches the prominence of the action.'
      >
        <View className='gap-4'>
          {FAB_SIZES.map(({ size, label, icon }) => (
            <View
              key={size}
              className='flex-row items-center justify-between gap-4'
            >
              <Typography
                variant='labelMedium'
                className='text-muted-foreground'
              >
                {label}
              </Typography>
              <Fab size={size} accessibilityLabel={`Create · ${  label}`}>
                <Icon as={icon} />
              </Fab>
            </View>
          ))}
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Color styles'
        description='Use tonal emphasis to distinguish primary, secondary, and tertiary actions.'
      >
        <View className='flex-row flex-wrap justify-around gap-4'>
          {FAB_VARIANTS.map(({ variant, label }) => (
            <View key={variant} className='items-center gap-2'>
              <Fab
                variant={variant}
                accessibilityLabel={`Create · ${  label.toLowerCase()}`}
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
