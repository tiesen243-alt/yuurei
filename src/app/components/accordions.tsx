import * as React from 'react'
import { View } from 'react-native'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'
import { Typography } from '@/components/ui/typography'

export default function AccordionsScreen() {
  const [expandedItems, setExpandedItems] = React.useState<string[]>([
    'notifications',
  ])

  return (
    <Showcase
      title='Accordions'
      description='Expandable sections for grouped details and settings.'
    >
      <ShowcaseSection title='Single section'>
        <Accordion defaultValue='basics'>
          <AccordionItem value='basics'>
            <AccordionTrigger>What is Yuurei?</AccordionTrigger>
            <AccordionContent>
              Yuurei is a React Native component registry with a live Expo
              showcase. Its components are designed to be adapted in your app.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='install'>
            <AccordionTrigger>How do I use the components?</AccordionTrigger>
            <AccordionContent>
              Copy or adapt the component source and its dependencies into your
              project, then customize it with your theme tokens.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='design'>
            <AccordionTrigger>Which design system is used?</AccordionTrigger>
            <AccordionContent>
              Selected components follow Material 3 Expressive patterns and use
              the shared Uniwind theme classes.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ShowcaseSection>

      <ShowcaseSection title='Multiple sections'>
        <Accordion
          type='multiple'
          value={expandedItems}
          onValueChange={(value) =>
            setExpandedItems(Array.isArray(value) ? value : [value])
          }
        >
          <AccordionItem value='notifications'>
            <AccordionTrigger>Notifications</AccordionTrigger>
            <AccordionContent>
              <View className='gap-1'>
                <Typography variant='bodyMedium'>Email updates</Typography>
                <Typography
                  variant='bodySmall'
                  className='text-muted-foreground'
                >
                  Product news and release notes.
                </Typography>
              </View>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='privacy'>
            <AccordionTrigger>Privacy</AccordionTrigger>
            <AccordionContent>
              Manage what profile details are visible to other people.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ShowcaseSection>

      <ShowcaseSection title='Disabled section'>
        <Accordion>
          <AccordionItem value='unavailable' disabled>
            <AccordionTrigger>Unavailable setting</AccordionTrigger>
            <AccordionContent>This content stays collapsed.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </ShowcaseSection>
    </Showcase>
  )
}
