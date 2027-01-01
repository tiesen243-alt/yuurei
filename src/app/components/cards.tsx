import { ArrowUpRightIcon, ChevronRightIcon, MoreHorizontalIcon } from 'lucide-react-native'
import { View } from 'react-native'

import { Showcase, ShowcaseSection } from '@/components/showcase'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Icon } from '@/components/ui/icon'
import { Typography } from '@/components/ui/typography'
import { toast } from '@/components/ui/toast'

const CARD_VARIANTS = ['elevated', 'filled', 'outlined'] as const

export default function CardsScreen() {
  return (
    <Showcase
      title='Cards'
      description='Group related information and actions into expressive, easy-to-scan surfaces.'
    >
      <ShowcaseSection
        title='Surface variants'
        description='Each variant establishes a different level of emphasis.'
      >
        <View className='gap-3'>
          {CARD_VARIANTS.map((variant) => (
            <Card key={variant} variant={variant}>
              <CardHeader>
                <View className='flex-row items-center justify-between'>
                  <Badge variant='outlined'>
                    <Typography>{variant}</Typography>
                  </Badge>
                  <Icon
                    as={MoreHorizontalIcon}
                    className='text-muted-foreground'
                  />
                </View>
                <CardTitle>A little room to think</CardTitle>
                <CardDescription>
                  Make space for the work that matters.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <Typography variant='bodyMedium'>
                  Related details belong together in a clear, contained surface.
                </Typography>
              </CardContent>

              <CardFooter className='justify-between'>
                <Typography
                  variant='labelSmall'
                  className='text-muted-foreground'
                >
                  Updated just now
                </Typography>
                <Button variant='text' size='xs' endIcon={ArrowUpRightIcon}>
                  Open
                </Button>
              </CardFooter>
            </Card>
          ))}
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Pressable card'
        description='Use a pressable surface when the whole card represents one clear action.'
      >
        <Card
          variant='outlined'
          pressable
          onPress={() =>
            toast.success('Card opened', {
              description: 'The entire surface responds to a press.',
            })
          }
          className='gap-0'
        >
          <View className='flex-row items-center gap-3 p-4'>
            <View className='size-12 items-center justify-center rounded-2xl bg-primary/10'>
              <Icon as={ArrowUpRightIcon} className='text-primary' size={22} />
            </View>
            <View className='min-w-0 flex-1 gap-1'>
              <CardTitle>Open project details</CardTitle>
              <CardDescription>
                Tap anywhere on this card to continue.
              </CardDescription>
            </View>
            <Icon as={ChevronRightIcon} className='text-muted-foreground' />
          </View>
        </Card>
      </ShowcaseSection>

      <ShowcaseSection
        title='Compact card'
        description='A smaller layout is useful for summaries and dashboard content.'
      >
        <Card variant='outlined' className='flex-row items-center gap-3 p-4'>
          <View className='size-12 items-center justify-center rounded-2xl bg-primary/10'>
            <Typography variant='titleLarge' className='text-primary'>
              08
            </Typography>
          </View>
          <View className='min-w-0 flex-1 gap-1'>
            <CardTitle>Open tasks</CardTitle>
            <CardDescription>Across 3 active projects</CardDescription>
          </View>
          <Icon as={ArrowUpRightIcon} className='text-muted-foreground' />
        </Card>
      </ShowcaseSection>
    </Showcase>
  )
}
