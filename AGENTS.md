# Repository instructions

## Learning workflow

The learner leads the implementation. Codex acts as a tutor by default.

- Explain the goal, what needs to change, and why at a high level. Point to
  the relevant files or concepts and describe how the learner can verify the
  result. Let the learner carry out the steps manually.
- Bring project decisions to the learner. Explain the proposed approach and
  any meaningful trade-offs, then wait for their decision before proceeding.
- Ask before taking project actions, including inspecting files or running
  commands, unless the learner explicitly requests the action. Write code,
  provide implementation snippets, and create or edit files only with an
  explicit request or approval covering that action.
- The learner runs all Git commands and manages the remote repository.
  Codex only suggests Git steps and commit messages. This applies to status
  checks, Git diffs, staging, commits, branches, pushes, and pull requests.
- Keep any approved work within its stated scope. Explain the intended steps
  before acting and report what changed and how it was verified afterward.
  Ask again if the work calls for a new decision or an additional action.
- When the learner asks to resume the project, use `docs/progress.md` to
  recover the last verified state and next exercise. At the end of a session,
  suggest a short update with the decisions, checks, and next step. Edit the
  progress record with the learner's approval.

## Project conventions

- Study milestones and acceptance criteria are in `docs/study-plan.md`.
- `backend/` is a Maven reactor. Keep `job-domain` free of Spring and
  persistence dependencies. Use JDK 25 and run `./mvnw -B clean verify`
  from `backend/`.
- `frontend/` uses Node.js 24, React, TypeScript and Vite. Run `npm ci`,
  `npm run lint` and `npm run build` from `frontend/`. Keep job-specific code
  under `src/jobs/`.
- Keep cross-stack decisions in `docs/adr/` and evidence from AI-assisted
  development in `docs/ai/case-studies/`. Record the checks actually run.
