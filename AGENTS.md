# AGENTS.md: TODO Project Context

Keep this file short. Detailed engineering rules and verification commands belong in `docs/development-guidelines.md`.

## Project Profile

- Project name: TODO
- Background: A small task manager that helps beginners learn React array operations, state management, and component decomposition through practical code.
- Business goal: Provide a usable learning project in which each core React concept is visible and easy to study.
- Primary users: People who want to manage work or personal tasks, especially beginner React developers.
- Core workflows: Add a task, review the task list and counts, and mark or delete tasks.
- Success metrics: Tasks survive a browser reload, users can complete every core workflow on desktop and mobile in Japanese or English, and beginners can identify where array operations, state, and components are implemented.
- Non-goals: Accounts, cross-device synchronization, external APIs, databases, editing, reordering, deadlines, categories, payments, analytics, deployment, and reminder notifications.

## Codex Operating Notes

- Use the project profile above as the source of truth for product and business context.
- Keep examples and implementation approachable for a React beginner.
- Ask before guessing about unclear requirements, security, deployment, data retention, or permissions.
- Keep this file concise. Put detailed conventions, commands, and workflows in `docs/` or `skills/`.

## References

- `docs/requirements.md`: product scope, functional requirements, and acceptance criteria.
- `docs/development-instructions.md`: project-specific implementation instructions.
- `docs/development-guidelines.md`: development workflow, coding standards, testing, and verification.
- `skills/project-setup/SKILL.md`: use when the project is underspecified.
- `skills/refactoring/SKILL.md`: use for behavior-preserving refactoring.
- `skills/beginner-study/SKILL.md`: use to create beginner-friendly HTML study material.
