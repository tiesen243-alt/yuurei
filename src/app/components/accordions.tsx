import * as React from 'react'
import { View } from 'react-native'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Separator } from '@/components/ui/separator'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Switch } from '@/components/ui/switch'
import { Typography } from '@/components/ui/typography'

export default function AccordionsScreen() {
  const [expandedItems, setExpandedItems] = React.useState<string[]>([
    'updates',
  ])
  const [weeklySummary, setWeeklySummary] = React.useState(true)

  return (
    <Showcase
      title='Accordions'
      description='Reveal supporting information progressively, keeping related settings together.'
    >
      <ShowcaseSection
        title='Single expansion'
        description='Only one section can stay open at a time.'
      >
        <Accordion defaultValue='overview'>
          <AccordionItem value='overview'>
            <AccordionTrigger>Project overview</AccordionTrigger>
            <AccordionContent>
              Yuurei is a collection of React Native components built around
              expressive shapes, clear hierarchy, and reusable theme tokens.
            </AccordionContent>
          </AccordionItem>

          <Separator />

          <AccordionItem value='accessibility'>
            <AccordionTrigger>Accessibility</AccordionTrigger>
            <AccordionContent>
              Controls expose their selected, expanded, and disabled states to
              assistive technologies.
            </AccordionContent>
          </AccordionItem>

          <Separator />

          <AccordionItem value='customization'>
            <AccordionTrigger>Customization</AccordionTrigger>
            <AccordionContent>
              Copy the source into your project and adapt the shared theme
              tokens to match your product.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ShowcaseSection>

      <ShowcaseSection
        title='Multiple expansion'
        description='Independent sections can be expanded together.'
      >
        <Accordion
          type='multiple'
          value={expandedItems}
          onValueChange={(value) =>
            setExpandedItems(Array.isArray(value) ? value : [value])
          }
        >
          <AccordionItem value='updates'>
            <AccordionTrigger>Product updates</AccordionTrigger>
            <AccordionContent>
              <View className='gap-3'>
                <Typography variant='bodyMedium'>
                  Release notes and improvements from the Yuurei team.
                </Typography>
                <Switch
                  label='Weekly summary'
                  value={weeklySummary}
                  onValueChange={setWeeklySummary}
                />
              </View>
            </AccordionContent>
          </AccordionItem>

          <Separator />

          <AccordionItem value='privacy'>
            <AccordionTrigger>Privacy settings</AccordionTrigger>
            <AccordionContent>
              Control profile visibility and the information shared with
              collaborators.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ShowcaseSection>

      <ShowcaseSection
        title='Disabled item'
        description='Unavailable content remains visible but cannot be opened.'
      >
        <Accordion>
          <AccordionItem value='unavailable' disabled>
            <AccordionTrigger>Unavailable setting</AccordionTrigger>
            <AccordionContent>
              This content is currently unavailable.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ShowcaseSection>
    </Showcase>
  )
}
