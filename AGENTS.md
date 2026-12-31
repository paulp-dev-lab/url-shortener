# AGENTS.md

## Project Overview

URL Shortener with Analytics. The project aims to provide URL shortening,
HTTP redirection, and click analytics through a REST API and a React frontend.

Prioritize correctness, maintainability, testability, security, and explicit
architectural boundaries.

## Technology Stack

Implemented backend tooling: Node.js 26, TypeScript, Express, Vitest with V8
coverage, ESLint, and Prettier.

Approved stack for planned work:

- Backend validation: Zod.
- Database: PostgreSQL, Drizzle ORM.
- Frontend: React, Vite, TypeScript, React Router, Tailwind CSS.
- Quality analysis: SonarCloud.
- API documentation: OpenAPI / Swagger.
- Infrastructure: Docker, Docker Compose, Nginx.
- CI/CD: GitHub Actions and GHCR.
- Deployment architecture: `linux/arm64`.

The short code generation strategy is pending. Do not resolve pending
decisions without human approval.

## Repository Structure

- `backend/`: Backend application.
- `frontend/`: Frontend application directory.
- `.github/workflows/`: Location reserved for planned CI/CD workflows.

Current backend layout:

- `src/app.ts` creates and configures the Express application.
- `src/index.ts` starts the HTTP server.
- `tests/` contains HTTP integration tests.
- `tsconfig.json` controls the source-only production build.
- `tsconfig.typecheck.json` checks source, tests, and Vitest configuration
  without emitting files.
- `coverage/` and `dist/` are generated backend artifacts ignored by Git.

Do not introduce additional architectural layers or directories without approval.

## Backend Development

The verified local baseline is Fedora x86_64, Zsh, Node.js 26.13.1,
npm 11.20.0, and TypeScript 6.0.3 with ESM and NodeNext. These are local
baseline versions, not minimum supported versions.

Run these commands from the repository root:

| Command | Behavior |
| --- | --- |
| `npm --prefix backend ci` | Reinstalls `backend/node_modules/` from the lockfile; preferred for reproducible installs. |
| `npm --prefix backend run dev` | Starts the development server in persistent watch mode. |
| `npm --prefix backend run build` | Compiles production source into `backend/dist/`. |
| `npm --prefix backend start` | Runs the compiled HTTP server as a persistent process; build first. |
| `npm --prefix backend run typecheck` | Checks source, tests, and Vitest configuration without emitting files. |
| `npm --prefix backend run lint` | Checks lint rules without fixing files; warnings fail the check. |
| `npm --prefix backend run lint:fix` | Applies ESLint fixes and may modify files. |
| `npm --prefix backend run format` | Applies Prettier formatting and may modify files. |
| `npm --prefix backend run format:check` | Checks formatting without rewriting files. |
| `npm --prefix backend test` | Runs the test suite once without rewriting project files. |
| `npm --prefix backend run test:watch` | Runs Vitest in persistent watch mode. |
| `npm --prefix backend run test:coverage` | Runs tests once and writes V8 reports to `backend/coverage/`. |

Documenting a command does not authorize its execution. File-modifying
commands such as `lint:fix` and `format` require human authorization and
must stay within the approved modification scope. Do not start persistent
servers or watch processes without human authorization.

For `npm exec` commands that depend on relative paths, use `backend/` as
the working directory. Do not create a root-level npm project.

### Current HTTP Contract

The local server listens on `127.0.0.1:3000`. `GET /health` returns HTTP 200
with JSON `{"status":"ok"}`. This is a basic liveness check, not a database
readiness check. Unknown routes use Express's default HTTP 404 response.

## Architecture

Follow Hexagonal Architecture (Ports and Adapters).

- Keep domain logic independent of frameworks, databases, and infrastructure.
- Define ports for external dependencies and implement infrastructure through adapters.
- Use the Repository pattern for persistence.
- Use the Strategy pattern for short code generation.
- Dependencies must point toward the application core.
- Avoid unnecessary abstractions and overengineering.

## Implementation Workflow

- The human owns architectural and technical decisions.
- Implement only explicitly authorized files or modules.
- Use Plan mode before multi-file changes. Enter Build mode only after human approval.
- Do not introduce dependencies without approval. Before adding or changing a
  dependency, verify its `engines` and `peerDependencies` and preserve all
  approved exact direct dependency versions outside the authorized change.
- Do not refactor unrelated code or invent API contracts, endpoints,
  configurations, versions, or requirements.
- Ask for clarification when a decision is missing.

## Git Rules

Never execute Git operations that modify repository state. This includes
staging, committing, pushing, creating or deleting branches, merging,
rebasing, resetting, stashing, and creating pull requests.

Read-only inspection with `git status`, `git diff`, and `git log` is allowed.
All Git changes are performed manually by the human.

## Testing and Validation

- Generate tests only for explicitly approved scenarios. Cover agreed happy
  paths, failure paths, and edge cases.
- Never weaken assertions to make tests pass or hide integration failures behind mocks.
- Use explicit Vitest imports. HTTP integration tests use native `fetch` and
  `createApp()` without importing the persistent `src/index.ts` entry point.
  Bind to loopback on an OS-assigned port and await readiness and cleanup.
- V8 coverage generates text, HTML, and LCOV reports. HTML and LCOV are written
  under `backend/coverage/`. LCOV is intended for future SonarCloud integration.
  No coverage threshold is configured.
- Report actual validation results and identify checks that were not run.

## Security

- Never read or expose real secrets, tokens, private keys, or sensitive environment files.
- Use environment variables for sensitive configuration. Keep credentials out of
  source code and Docker images. Use sanitized examples in `.env.example` files.
- Do not perform destructive operations or deployments without explicit human authorization.
- Never bypass npm lifecycle-script policies. Do not approve or deny scripts
  without authorization. An uncovered `esbuild@0.28.2` install-script warning was
  observed locally without functional failures in the validated workflow.
  Reevaluate dependency lifecycle-script behavior in CI and in the target
  `linux/arm64` environment.
- Avoid assignments to special Zsh variables such as `status`.
- Stop only server processes created for validation, and verify that no
  background validation processes remain.

## Infrastructure and CI/CD

- Production images must support `linux/arm64`.
- Use multi-stage Docker builds and prefer non-root container users.
- Keep environment-specific configuration externalized.
- Do not bypass quality gates or security checks.
- Never execute untrusted pull request code on self-hosted deployment runners.

## Task Completion

After each implementation task, report files created or modified, technical
decisions, validation commands and actual results, and pending issues or
limitations. Stop after completing the authorized scope and wait for human review.
