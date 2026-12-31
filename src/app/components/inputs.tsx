import { CircleHelpIcon, MailIcon, SearchIcon } from 'lucide-react-native'
import { View } from 'react-native'

import { Input } from '@/components/ui/input'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'

export default function InputsScreen() {
  return (
    <Showcase
      title='Text fields'
      description='Capture short or long-form input with clear labels, supportive guidance, and expressive field surfaces.'
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps='handled'
      scrollsChildToFocus
    >
      <ShowcaseSection
        title='Single-line fields'
        description='Filled fields sit comfortably in forms; outlined fields create stronger separation.'
      >
        <View className='gap-4'>
          <Input variant='filled' label='Name' placeholder='Enter your name' />
          <Input
            variant='outlined'
            label='Email address'
            placeholder='name@example.com'
            supportingText='We will only use this for account updates.'
            keyboardType='email-address'
          />
          <Input
            variant='filled'
            placeholder='Search without a label'
            leading={<SearchIcon />}
          />
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Leading and trailing icons'
        description='Use adornments to provide context or a related action.'
      >
        <View className='gap-4'>
          <Input
            variant='filled'
            label='Email address'
            placeholder='name@example.com'
            leading={<MailIcon />}
            trailing={<CircleHelpIcon />}
            keyboardType='email-address'
          />
          <Input
            variant='outlined'
            label='Search notes'
            placeholder='Search'
            leading={<SearchIcon />}
            trailing={<CircleHelpIcon />}
          />
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Multiline'
        description='Give longer notes and descriptions enough room to breathe.'
      >
        <View className='gap-4'>
          <Input
            label='Note'
            placeholder='Write a note'
            multiline
            numberOfLines={3}
            className='min-h-24 py-3'
          />
          <Input
            variant='outlined'
            label='Description'
            placeholder='Add more detail'
            multiline
            numberOfLines={3}
            className='min-h-24 py-3'
          />
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Supporting and error states'
        description='Keep guidance close to the field it explains.'
      >
        <View className='gap-4'>
          <Input
            label='Workspace name'
            defaultValue='Studio North'
            supportingText='This name is visible to your team.'
          />
          <Input
            variant='outlined'
            label='Email address'
            placeholder='name@example.com'
            errorMessage='Enter a valid email address.'
            keyboardType='email-address'
          />
          <Input
            label='Project code'
            errorMessage='Use letters and numbers only.'
            defaultValue='orbit!'
          />
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title='Disabled'
        description='Disabled fields preserve their content while preventing edits.'
      >
        <View className='gap-4'>
          <Input label='Filled field' defaultValue='Unavailable' disabled />
          <Input
            variant='outlined'
            label='Outlined field'
            defaultValue='Unavailable'
            disabled
          />
        </View>
      </ShowcaseSection>
    </Showcase>
  )
}
