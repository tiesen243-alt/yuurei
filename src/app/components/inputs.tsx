import { CircleHelpIcon, MailIcon, SearchIcon } from 'lucide-react-native'
import { View } from 'react-native'

import { Input } from '@/components/ui/input'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'

export default function InputsScreen() {
  return (
    <Showcase
      title='Text fields'
      description='M3 Expressive filled and outlined fields with labels and supporting text.'
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps='handled'
      scrollsChildToFocus
    >
      <ShowcaseSection title='Single-line variants'>
        <View className='gap-4'>
          <Input variant='filled' label='Name' placeholder='Enter your name' />
          <Input
            variant='outlined'
            label='Email address'
            placeholder='name@example.com'
            supportingText='We’ll only use this to send account updates.'
            keyboardType='email-address'
          />
          <Input
            variant='filled'
            placeholder='Search without a label'
            leading={<SearchIcon />}
          />
        </View>
      </ShowcaseSection>

      <ShowcaseSection title='Leading and trailing icons'>
        <View className='gap-4'>
          <Input
            variant='filled'
            label='Password'
            placeholder='Enter your password'
            leading={<MailIcon />}
            trailing={<CircleHelpIcon />}
            secureTextEntry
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

      <ShowcaseSection title='Multiline'>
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

      <ShowcaseSection title='Supporting and error states'>
        <View className='gap-4'>
          <Input
            label='Account name'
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

      <ShowcaseSection title='Disabled'>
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
