# NX E-Commerce Lab — Full-Stack to AI Agents

Lab repository for the **E-Commerce Engineering: Full-Stack to AI Agents** programme (Sprint 1: Prerequisites & Development Environment Setup).

## Monorepo Layout

- `frontend/` — customer-facing web app (UI, components, client-side state)
- `backend/` — API services, business logic and integrations
- `cms/` — content management service for products, categories and pages

## Branch Workflow

- `main` is the protected, always-deployable branch; direct pushes are not allowed.
- All feature work happens on short-lived branches and lands in `main` only through a pull request with review.
- Branch prefixes: `feature/`, `fix/`, `chore/`, `docs/` (e.g. `feature/nx-105-product-api`).

## Getting Started

1. `git clone <this repo>` and open the repo root as the VS Code workspace.
2. Verify environment: `git --version`, `git config --global --list`.
3. Work on a prefixed branch, commit with conventional messages, push and open a PR into `main`.
