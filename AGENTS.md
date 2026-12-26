# Repository Guidelines

## Project Structure & Module Organization

This is an Expo Router application built with React Native and TypeScript. Routes and layouts live in `src/app/`; the component catalog and component showcases are in `src/app/components/`. Reusable UI primitives, including the shared showcase shell, live in `src/components/ui/`. Shared hooks are in `src/hooks/`, global styles and Uniwind declarations are in `src/globals.css` and `src/uniwind-types.d.ts`, and static files belong in `assets/`.

## Build, Test, and Development Commands

Use Bun for dependencies and scripts. Update `bun.lock` when dependencies change.

- `bun install` installs dependencies.
- `bun run start` launches the Expo development server.
- `bun run ios`, `bun run android`, or `bun run web` starts the app for that platform.
- `bun run typecheck` runs the configured TypeScript check.
- `bun run lint` checks source with Oxlint; `bun run lint:fix` applies available fixes.
- `bun run format` checks formatting; `bun run format:fix` formats files with Oxfmt.

No test runner is configured. Before submitting changes, run typecheck, lint, and formatting checks.

## Coding Style & Naming Conventions

Follow Oxfmt: two spaces, single quotes, no semicolons, trailing commas where supported, and an 80-character print width. Use PascalCase for component names, kebab-case for component directories, and `use-*.ts` for hooks. Name fixed module-level constants in UPPER_CASE; keep local variables and React component or context names in their normal casing. Keep platform-specific files suffixed with `.web.tsx` or the appropriate platform suffix. Prefer the existing `@/` aliases and follow the configured import sorting.

For component galleries, use the shared `Showcase` and `ShowcaseSection` layout so page padding, heading, and section spacing stay consistent. Keep each component's examples in its corresponding route under `src/app/components/`.

## Testing Guidelines

When adding tests, first establish a suitable test runner and package script. Use descriptive test names that state the behavior checked. Until then, validate changes with `bun run typecheck`, `bun run lint`, and `bun run format`.

## Commit & Pull Request Guidelines

Git history is unavailable in this checkout, so no repository-specific commit convention could be confirmed. Use concise subjects such as `Add settings route`. Pull requests should explain user-visible changes, list validation commands and results, include screenshots for visual changes, and link related issues when applicable.

## Configuration & Secrets

Keep local environment files and credentials out of version control; `.env*` files are ignored. Add only non-secret configuration to tracked project files and use `app.config.ts` for Expo configuration.
