# Ben Base Desktop App

This is the lightweight desktop application starter for the **Ben Base** collection. It includes Electron, React, Vite, TypeScript, Tailwind CSS v4, shadcn/ui, oxlint, and oxfmt without selecting an application router, data client, localization library, or release provider.

## Getting Started

Install dependencies and start the app:

```bash
pnpm install
pnpm start
```

## Adding components

Add shadcn/ui components with:

```bash
pnpm dlx shadcn@latest add input
```

## Available Scripts

- `pnpm start`: Starts the application in development mode.
- `pnpm package`: Bundles the application.
- `pnpm make`: Generates distributables for your target platform.
- `pnpm lint`: Lints the source code with oxlint.
- `pnpm format`: Formats the project with oxfmt.
- `pnpm typecheck`: Checks TypeScript types.

## Project Structure

- `src/main.ts`: Main process entry point.
- `src/preload.ts`: Secure, typed bridge between Electron and the renderer.
- `src/renderer.tsx`: Renderer process entry point.
- `src/app.tsx`: React application component.
- `src/components/ui`: shadcn/ui components owned by the project.

The preload bridge exposes one small app-version example. Add only the IPC methods your application needs, and keep Node integration disabled in the renderer.
