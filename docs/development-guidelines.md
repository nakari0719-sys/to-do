# Development Guidelines

## Repository Structure

- `src/features/todos`: todo UI, state hook, domain operations, types, and tests.
- `src/components`: shared presentational components.
- `src/i18n`: Japanese and English UI messages.
- `docs`: project guidance, decisions, and learning material.
- `skills`: reusable Codex workflows.

Keep React views, state transitions, types, and translations separate when doing so makes the learning goal clearer.

## Stack

- Vite, React, and TypeScript in strict mode.
- pnpm and Node.js 22 or newer.
- Tailwind CSS for styling.
- Radix UI primitives for accessible interactive controls where appropriate.
- `ts-pattern` when exhaustive pattern matching improves clarity.
- Vitest and Testing Library for tests.

Do not add a backend, server-side persistence, authentication, analytics, or deployment service without approval.

## Requirements

- A user can add a non-empty task.
- Task titles are trimmed and limited to 100 characters; duplicate titles are allowed.
- Tasks are displayed in insertion order.
- A user can toggle a task between complete and incomplete.
- A user can delete a task.
- Total, complete, and incomplete counts update immediately.
- Tasks persist in browser `localStorage`; cross-device synchronization is not required.
- The interface works on mobile and desktop in current Chrome and Safari.
- The interface starts in Japanese and can be switched to English; user-entered task titles are not translated.
- The empty list has an explanatory state; blank submissions show a validation message.
- Loading and remote-error states are not required because the first milestone has no external data source.
- Editing, reordering, deadlines, categories, and reminder notifications are out of scope.
- The application is run locally only; no deployment configuration is required.

## Development Workflow

1. Confirm behavior and acceptance criteria before changing program behavior.
2. Write or update tests for state transitions, boundary values, and user-visible behavior.
3. Implement the smallest clear change that passes the tests.
4. Run formatting, linting, type checking, tests, and the production build.
5. Review program-code changes for regressions, accessibility, and unnecessary complexity.
6. Commit only when requested.

## Coding Standards

- Prefer simple React and TypeScript that a beginner can follow.
- Keep state updates immutable; use `map`, `filter`, and spread syntax intentionally.
- Keep domain operations pure and testable.
- Prefer Arrow Functions for functions and components unless another form has a concrete benefit.
- Define runtime data contracts with Zod and derive TypeScript types from their schemas.
- Avoid `any`; use precise types or `unknown` with validation.
- Prefer semantic HTML, visible focus states, and labels for controls.
- Use guard clauses and small components.
- Use `ts-pattern` only when it is clearer than an `if` or ternary.
- Keep files around 100 lines or fewer by separating clear responsibilities.
- Follow KISS and SOLID; avoid speculative abstractions.

## Verification Commands

- Install: `pnpm install`
- Development server: `pnpm dev`
- Local production preview: `pnpm build && pnpm preview`
- Build: `pnpm build`
- Test: `pnpm test`
- Coverage: `pnpm test:coverage`
- Lint: `pnpm lint`
- Type check: `pnpm typecheck`
- Format check: `pnpm format:check`

## Safety Gates

Ask before deployment, destructive commands, major dependency or framework changes, or introducing external services. Never commit credentials or `.env` files.

## Definition of Done

- Accepted behavior is implemented.
- Statements, branches, functions, and lines have 100% test coverage.
- Tests, lint, type checking, formatting, and production build pass.
- Desktop/mobile layout, keyboard use, and Japanese/English text are checked.
- The code remains suitable as beginner learning material.
- No unrelated changes are included.
