# Yuurei

Yuurei is a source-first collection of reusable React Native UI components inspired by **Material 3 Expressive (M3E)**. It pairs expressive shapes, clear typography, and semantic theme colors with practical interactions such as bottom sheets, selection controls, date pickers, and contextual feedback.

The repository also includes an Expo application where the components can be explored individually and previewed together in an interactive workspace.

## Features

- **Material 3 Expressive:** Consistent shape, typography, spacing, and surface treatments.
- **Composable components:** Build interfaces from small components with focused responsibilities.
- **Interactive controls:** Controlled and uncontrolled values, selection states, disabled states, and validation messages.
- **Light and dark themes:** Semantic color tokens are shared through Uniwind.
- **Expo showcase:** Browse component examples or explore how the components work together.
- **React Native first:** Components are implemented with React Native primitives and can be adapted to an existing Expo or React Native app.

## Component library

| Category | Components |
| --- | --- |
| Foundations | Accordion, Avatar, Badge, Card, Separator, Typography |
| Actions and surfaces | Button, Floating Action Button, Bottom Sheet |
| Inputs and selection | Input, Checkbox, Radio Group, Select, Date Picker, Switch |
| Feedback and utilities | Toast, Icon, Portal |

The controls support common application states such as selected, disabled, and invalid. `Input`, `Select`, and `DatePicker` expose an `errorMessage` prop for inline validation feedback. The Date Picker supports date, time, date-time, and date-range modes; Select supports single and multiple selection.

## Preview app

The Expo app has three main areas:

- **Home:** An interactive workspace example combining the components in a realistic task-management flow.
- **Components:** A categorized gallery with individual examples for each showcased component.
- **Settings:** A theme preference screen for light, dark, or system appearance.

The Home screen is intentionally an integration preview: task creation, filtering, completion, milestone selection, settings, and toast feedback all share state across the same screen.

## Getting started

### Requirements

- [Bun](https://bun.sh/)
- [Expo development environment](https://docs.expo.dev/get-started/set-up-your-environment/) for the platform you want to run
- Android Studio for Android local builds
- Xcode for iOS local builds (macOS)

### Install dependencies

```sh
git clone https://github.com/tiesen243-alt/yuurei.git
cd yuurei
bun install
```

### Start the Expo development server

```sh
bun run start
```

### Run on a native platform

```sh
# Android
bun run start:android

# iOS
bun run start:ios
```

The native run commands use Expo's local native build workflow and require the corresponding Android or iOS toolchain.

## Using the components

Yuurei is maintained as a **source-first component collection**. The repository does not currently provide a component installation CLI or a published npm package. To use a component in another project, copy its source from `src/components/ui/` and include the supporting components, utilities, and dependencies it imports.

For example, a component can be imported directly in this repository:

```tsx
import { Button } from '@/components/ui/button'

export function SaveButton() {
  return <Button variant='filled'>Save changes</Button>
}
```

When copying source into another app, keep these points in mind:

1. **Path aliases:** Yuurei uses the `@/*` alias for files under `src/*`. Configure an equivalent alias or update the imports.
2. **Styling:** Components use `className` with [Uniwind](https://uniwind.dev/) and Tailwind CSS v4. Set up Uniwind in the destination app before using the components.
3. **Theme tokens:** The semantic color tokens and light/dark values are defined in `src/globals.css`. Bring over the tokens your selected components use, or map them to your own theme.
4. **Supporting packages:** Depending on the component, you may need `cn`, `cva`, `lucide-react-native`, and `react-native-safe-area-context`, along with the relevant Expo or React Native modules.
5. **Providers:** If you use Toast or Portal, mount `PortalProvider`, `Toaster`, and `PortalHost` once near the application root:

```tsx
import {
  PortalHost,
  PortalProvider,
} from '@/components/ui/portal'
import { Toaster } from '@/components/ui/toast'

export function AppProviders({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <PortalProvider>
      <>
        {children}
        <Toaster />
        <PortalHost />
      </>
    </PortalProvider>
  )
}
```

The components are intended to be adapted. You can copy only the pieces your app needs and change the theme tokens, component variants, and behavior to fit your product.

## Project structure

```
.
├── assets/                  # App icons and navigation assets
├── src/
│   ├── app/                 # Expo Router screens
│   │   └── components/      # Component gallery and examples
│   ├── components/
│   │   ├── ui/              # Reusable UI component source
│   │   ├── showcase.tsx     # Shared showcase layout
│   │   └── theme-switcher.tsx
│   ├── hooks/               # Shared React hooks
│   ├── lib/                 # Calendar, theme storage, and utilities
│   └── globals.css          # Uniwind theme tokens and global styles
├── app.config.ts
├── package.json
└── tsconfig.json
```

## Development commands

| Command | Description |
| --- | --- |
| `bun run start` | Start the Expo development server |
| `bun run start:android` | Build and run the Android app locally |
| `bun run start:ios` | Build and run the iOS app locally |
| `bun run lint` | Run Oxlint |
| `bun run lint:fix` | Apply automatic Oxlint fixes |
| `bun run format` | Check formatting with Oxfmt |
| `bun run format:fix` | Format the project with Oxfmt |

## Design and implementation

The component source is organized around a shared visual language:

- Use semantic theme colors such as `background`, `foreground`, `primary`, `secondary`, `muted`, `accent`, `destructive`, and `border`.
- Prefer composable subcomponents for compound patterns, such as `CardHeader`, `CardContent`, and `CardFooter`.
- Keep interaction state accessible through React Native accessibility roles, labels, hints, and state properties.
- Keep showcase examples consistent by using the shared `Showcase` and `ShowcaseSection` components.

The implementation is built with Expo, React Native, TypeScript, Uniwind, Tailwind CSS v4, and Lucide icons. The source in this repository is the reference for the supported component APIs and dependencies.

## License

This project is open source and available under the [MIT License](./LICENSE).
