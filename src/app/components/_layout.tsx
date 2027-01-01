import { Stack } from 'expo-router'

export default function ComponentsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }} activityEnabled>
      <Stack.Screen name='index' options={{ title: 'Components' }} />
      <Stack.Screen name='accordions' options={{ title: 'Accordions' }} />
      <Stack.Screen name='alert-dialogs' options={{ title: 'Alert dialogs' }} />
      <Stack.Screen name='avatars' options={{ title: 'Avatars' }} />
      <Stack.Screen name='badges' options={{ title: 'Badges' }} />
      <Stack.Screen name='bottom-sheets' options={{ title: 'Bottom sheets' }} />
      <Stack.Screen name='buttons' options={{ title: 'Buttons' }} />
      <Stack.Screen name='cards' options={{ title: 'Cards' }} />
      <Stack.Screen name='checkboxes' options={{ title: 'Checkboxes' }} />
      <Stack.Screen name='date-pickers' options={{ title: 'Date pickers' }} />
      <Stack.Screen
        name='fabs'
        options={{ title: 'Floating action buttons' }}
      />
      <Stack.Screen name='fab-menus' options={{ title: 'FAB menus' }} />
      <Stack.Screen name='radio-groups' options={{ title: 'Radio groups' }} />
      <Stack.Screen name='selects' options={{ title: 'Selects' }} />
      <Stack.Screen name='separators' options={{ title: 'Separators' }} />
      <Stack.Screen name='switches' options={{ title: 'Switches' }} />
      <Stack.Screen name='inputs' options={{ title: 'Text fields' }} />
      <Stack.Screen name='toasts' options={{ title: 'Toasts' }} />
      <Stack.Screen name='typography' options={{ title: 'Typography' }} />
    </Stack>
  )
}
