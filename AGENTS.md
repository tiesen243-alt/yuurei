# Repository Guidelines

## Project Structure & Module Organization

Yuurei is a shadcn-style registry of React Native UI source, with selected components built around Material 3 Expressive (M3E) design. It also includes an Expo app for component previews and an integrated notes-workspace example. Reusable components live in `src/components/ui/`; Expo Router screens and the component gallery live in `src/app/` and `src/app/components/`. Shared hooks are in `src/hooks/`, supporting code in `src/lib/`, and images and platform assets in `assets/`.

## Coding Style & Naming Conventions

Follow Oxfmt: two-space indentation, single quotes, no semicolons, trailing commas where supported, and an 80-character print width. Use PascalCase for components, kebab-case for component filenames, and `use-*.ts` for hooks. Write fixed module-level constants in `UPPER_CASE`. Prefer the `@/` alias and follow existing import ordering and platform suffixes. Use Tailwind-style classes through Uniwind for component styling; preserve shared theme tokens and avoid changing `src/globals.css` for component-specific work. Keep M3E styling and accessibility behavior consistent with the component being changed. Build galleries with `Showcase` and `ShowcaseSection` from `src/components/ui/showcase.tsx`.

## Testing Guidelines

There is no configured test framework. If adding tests, establish a runner and package script first, then use descriptive names for the behavior under test. Until then, validate code changes with the commands above.

## Commit & Pull Request Guidelines

No repository-specific commit convention is documented. Use concise imperative subjects, such as `Add combobox showcase`. Pull requests should summarize user-visible changes, list validation results, include screenshots for visual changes, and link related issues when applicable.

## Configuration & Secrets

Keep credentials and local environment values out of version control. Store Expo configuration in `app.config.ts` and never add secrets to tracked files.
