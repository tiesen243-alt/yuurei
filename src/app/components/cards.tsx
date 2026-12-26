import { View } from 'react-native'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Typography } from '@/components/ui/typography'

const CARD_VARIANTS = ['elevated', 'filled', 'outlined'] as const

export default function CardsScreen() {
  return (
    <Showcase
      title='Cards'
      description='M3 surface styles with composable card sections.'
    >
      <ShowcaseSection title='Variants'>
        <View className='gap-2'>
          {CARD_VARIANTS.map((variant) => (
            <Card key={variant} variant={variant}>
              <CardHeader>
                <CardDescription>{variant}</CardDescription>
                <CardTitle>A little room to think</CardTitle>
                <CardDescription>Make space for what matters.</CardDescription>
              </CardHeader>

              <CardContent>
                <Typography>
                  Related details can sit together in a clear, contained
                  surface.
                </Typography>
              </CardContent>

              <CardFooter className='justify-between'>
                <Typography
                  variant='labelSmall'
                  className='text-muted-foreground'
                >
                  Updated today
                </Typography>

                <Button variant='text' size='xs'>
                  Open
                </Button>
              </CardFooter>
            </Card>
          ))}
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
