# GitHub Copilot Instructions: TODO

## Project Overview

TODO is a bilingual task manager and a React learning project. It teaches array operations, state management, and component decomposition through a small usable application.

Primary users are people managing work or personal tasks and beginner React developers. See `AGENTS.md` for scope and non-goals.

## Architecture

- `src/features/todos/`: todo components, state, domain functions, types, and tests
- `src/components/`: shared presentational components
- `src/i18n/`: Japanese and English messages

## Stack

- Vite, React, TypeScript strict mode
- Tailwind CSS and Radix UI
- `ts-pattern` where exhaustive matching improves clarity
- Vitest and Testing Library

## Coding Standards

- Keep immutable array operations explicit and easy to study.
- Avoid `any`; use precise types.
- Prefer small components, pure functions, semantic HTML, and visible focus states.
- Keep persistence browser-local with `localStorage`; do not add external services without approval.
- See `docs/development-guidelines.md` for full standards.

## Verification Commands

- Install: `pnpm install`
- Dev server: `pnpm dev`
- Build: `pnpm build`
- Test: `pnpm test`
- Lint: `pnpm lint`
- Type check: `pnpm typecheck`
- Format check: `pnpm format:check`

## Safety Gates

Ask before deployment, destructive operations, major dependency changes, or adding external services. Never commit `.env` files or credentials.
