import { Checkbox } from '@/components/ui/checkbox'
import { Showcase, ShowcaseSection } from '@/components/ui/showcase'

export default function CheckboxesScreen() {
  return (
    <Showcase
      title='Checkboxes'
      description='Select one or more related options.'
    >
      <ShowcaseSection title='Selection'>
        <Checkbox
          label='Email updates'
          description='Get product news and release notes.'
          defaultValue
        />
        <Checkbox
          label='Usage reports'
          description='Receive a monthly summary of activity.'
        />
      </ShowcaseSection>

      <ShowcaseSection title='Indeterminate'>
        <Checkbox
          label='Select all files'
          description='Some files in this folder are selected.'
          indeterminate
        />
      </ShowcaseSection>

      <ShowcaseSection title='Disabled'>
        <Checkbox label='Unavailable option' disabled />
        <Checkbox label='Required policy' defaultValue disabled />
      </ShowcaseSection>
    </Showcase>
  )
}
