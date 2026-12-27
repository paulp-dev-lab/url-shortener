# AGENTS.md

## Project Overview

URL Shortener with Analytics.

The project provides URL shortening, HTTP redirection,
and click analytics through a REST API and a React frontend.

Prioritize correctness, maintainability, testability,
security, and explicit architectural boundaries.

## Technology Stack

- Backend: Node.js 26, TypeScript, Zod.
- Database: PostgreSQL.
- Frontend: React, Vite, TypeScript, React Router, Tailwind CSS.
- Testing: Vitest.
- Quality: ESLint, Prettier, SonarCloud.
- API documentation: OpenAPI / Swagger.
- Infrastructure: Docker, Docker Compose, Nginx.
- CI/CD: GitHub Actions and GHCR.
- Deployment architecture: linux/arm64.

Pending decisions:
- HTTP framework: Fastify or Express.
- ORM: Prisma or Drizzle.
- Short code generation strategy.

Do not resolve pending decisions without human approval.

## Repository Structure

- `backend/`: Backend application.
- `frontend/`: Frontend application.
- `.github/workflows/`: CI/CD workflows.

Do not introduce additional architectural layers or
directories without approval.

## Architecture

Follow Hexagonal Architecture (Ports and Adapters).

- Domain logic must remain independent of frameworks,
  databases, and infrastructure.
- Define ports for external dependencies.
- Implement infrastructure through adapters.
- Use the Repository pattern for persistence.
- Use the Strategy pattern for short code generation.
- Dependencies must point toward the application core.
- Avoid unnecessary abstractions and overengineering.

## Implementation Workflow

- The human owns architectural and technical decisions.
- Implement only explicitly authorized files or modules.
- Use Plan mode before multi-file changes.
- Enter Build mode only after human approval.
- Do not introduce dependencies without approval.
- Do not refactor unrelated code.
- Do not invent API contracts, endpoints, configurations,
  versions, or requirements.
- Ask for clarification when a decision is missing.

## Git Rules

Never execute Git operations that modify repository state.

Forbidden operations include:

- git add
- git commit
- git push
- Branch creation or deletion
- Merge, rebase, reset, and stash
- Pull request creation

Read-only inspection with git status, git diff,
and git log is allowed.

All Git changes are performed manually by the human.

## Testing and Validation

- Generate tests only for explicitly approved scenarios.
- Cover agreed happy paths, failure paths, and edge cases.
- Never weaken assertions to make tests pass.
- Do not hide integration failures behind mocks.
- Report actual validation results.
- Clearly identify checks that were not executed.

Development, lint, build, and test commands will be
documented here once they are configured and verified.

## Security

- Never read or expose real secrets, tokens, private keys,
  or sensitive environment files.
- Use environment variables for sensitive configuration.
- Keep credentials out of source code and Docker images.
- Use sanitized examples in .env.example files.
- Do not perform destructive operations or deployments
  without explicit human authorization.

## Infrastructure and CI/CD

- Production images must support linux/arm64.
- Use multi-stage Docker builds.
- Prefer non-root container users.
- Keep environment-specific configuration externalized.
- Do not bypass quality gates or security checks.
- Never execute untrusted pull request code on
  self-hosted deployment runners.

## Task Completion

After each implementation task, report:

1. Files created or modified.
2. Technical decisions made.
3. Validation commands executed.
4. Actual validation results.
5. Pending issues or limitations.

Stop after completing the authorized scope.
Wait for human review before continuing.
