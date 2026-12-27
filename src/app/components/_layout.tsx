import { Stack } from 'expo-router'

export default function ComponentsLayout() {
  return (
    <Stack activityEnabled>
      <Stack.Screen name='index' options={{ title: 'Components' }} />
      <Stack.Screen
        name='fabs'
        options={{ title: 'Floating action buttons' }}
      />
      <Stack.Screen name='cards' options={{ title: 'Cards' }} />
      <Stack.Screen name='buttons' options={{ title: 'Buttons' }} />
      <Stack.Screen name='typography' options={{ title: 'Typography' }} />
      <Stack.Screen name='inputs' options={{ title: 'Text fields' }} />
      <Stack.Screen name='radio-groups' options={{ title: 'Radio groups' }} />
    </Stack>
  )
}
