# Project progress

## Resume here

- **Current milestone:** Week 1 of the [12-week study plan](study-plan.md).
  The project bootstrap is complete.
- **Backend:** The Java 25 Maven build and wrapper are in `backend/`.
  `job-domain` has no domain classes or tests yet.
- **Frontend:** The React and TypeScript dashboard lists and filters simulated
  jobs. Its first Vitest and React Testing Library test covers the status filter.
- **CI:** The learner confirmed that GitHub Actions passed after upgrading
  `setup-java` to `v6` and `setup-node` to `v7`. The build runs on pushes to
  `master` and on pull requests.
- **Next study exercise:** Review what the parent POM and module POM each
  configure, then design `JobId` and test its equality behavior. See the
  [backend study plan](backend-study-plan.md) and [Java notes](java-study-notes.md).

## Decisions worth carrying forward

- Keep Maven and npm builds separate in one repository so contract changes can
  be reviewed together. See [ADR 0001](adr/0001-monorepo.md).
- Aim for an integrated submission-to-result flow by week 8. The final console
  adds URL-backed list controls, two job types, attempt history, cancellation,
  and manual reruns. See the [frontend study plan](frontend-study-plan.md).
- The learner leads implementation and handles Git. Codex explains choices and
  acts within the learner's authorization. The [AI study plan](ai/study-plan.md)
  tracks the planned MCP exercise and case studies.

## Session history

### 2026-11-30 — Project bootstrap

Organized the monorepo and documented the three study tracks. Added the Maven
Wrapper, mock dashboard, filter test, and separate CI jobs for backend and
frontend. Verified the Maven build, frontend test, lint, and frontend build
locally.

### 2026-12-01 — CI confirmed and handoff recorded

The learner confirmed a successful GitHub Actions run after the setup action
upgrades. The next checkpoint is the first Java domain exercise.
