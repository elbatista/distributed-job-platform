# Full-stack study plan

Work through one product over 12 weeks. Start with roughly 12–15 hours per
week and adjust after week 2. Keep time for implementation, review, and
verification in each milestone.

- [Java and Spring Boot](backend-study-plan.md)
- [TypeScript, React, and frontend architecture](frontend-study-plan.md)
- [AI-assisted development](ai/study-plan.md)

| Week | Shared checkpoint |
| --- | --- |
| 1 | Review the immutable job model and render a typed fixture in React. |
| 2 | Verify domain transitions and navigate from the job list to a detail view. |
| 3 | Run jobs in memory and exercise the submission form with a fake gateway. |
| 4 | Demonstrate the mock dashboard, domain tests, and build checks from a clone. |
| 5 | Agree on the HTTP contract and exercise request validation against the API. |
| 6 | Persist jobs and connect submission and status queries in the dashboard. |
| 7 | Claim jobs concurrently and display progress and execution failures. |
| 8 | Run one end-to-end test covering real submission through completion. |
| 9 | Verify retry scheduling, terminal failures, and interrupted execution. |
| 10 | Reclaim a job after a worker crash and verify one external effect. |
| 11 | Diagnose a job through logs and metrics and verify the UI failure states. |
| 12 | Rehearse the reproducible demo and publish two evidence-backed case studies in the repo. |

**Month 1** ends with a verified backend domain and a usable mock dashboard.
**Month 2** ends with the first publishable MVP using Spring Boot, PostgreSQL,
and React. **Month 3** adds evidence of reliability, maintainability, and
effective AI-assisted engineering.

If time is tight, keep the submission-to-result flow and recovery scenario.
Treat extra job types and dashboard views as optional.
