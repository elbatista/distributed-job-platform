# TypeScript, React, and frontend architecture study plan

Build an operations console for submitting jobs, tracking execution,
investigating failures, and taking action on individual jobs.

The **week 8 MVP** includes submission, a job list, and a job detail view
connected to Spring Boot. Prove the submission-to-result flow in a browser.
The **final demo** adds shareable search, filters and pagination, two job types
with different payloads, attempt history, cancellation, and manual reruns.

Organize the UI by feature. The URL owns list search, filters, and page. The
form owns its draft and validation state. The query cache owns server data
and refreshes it after mutations. Keep DTO parsing at the API boundary.

| Week | Study | Practice and evidence |
| --- | --- | --- |
| 1 | Strict TypeScript, discriminated unions, narrowing and generics | Model job states and render typed fixtures. Use exhaustiveness to catch an omitted status. |
| 2 | React composition, routing and typed URL state | Build list and detail views. Prototype search, filters, and pagination with fixtures. Verify that a copied URL restores the view and that back navigation preserves it. |
| 3 | Discriminated unions, forms and accessible validation | Submit the first job type against a fake gateway. Model a second type with a distinct payload and test that changing types clears fields that no longer apply. |
| 4 | Feature boundaries and testable UI states | Keep job code together and rehearse the mock dashboard with loading, empty and error cases. |
| 5 | HTTP contracts and runtime validation | Map API DTOs at the boundary and test an unexpected or invalid payload. |
| 6 | Server state, query keys, mutations and cache invalidation | Submit through Spring Boot and refresh the list when the API accepts a job. |
| 7 | Polling, stale data and attempt history | Poll active jobs, stop on terminal states, and test a temporary request failure. |
| 8 | End-to-end testing | In a real browser, submit a job, find it in the list, open its details, and observe completion against the real API. |
| 9 | Query keys, pagination and submission recovery | Connect URL-backed list controls to API queries and reset the page when search or filters change. Connect the second job type, preserve the draft on failure, and verify that retrying a submission with the same key creates only one job. |
| 10 | Attempt history and recovery UX | Show attempt outcomes separately from job status. Verify what the user sees while a job is reclaimed and that polling stops on terminal states. |
| 11 | Operational mutations, accessibility and performance | Add cancellation and manual reruns using the API's allowed actions. Refresh the detail and list after a mutation. Test a cancellation that races with completion and audit keyboard focus and status announcements. Profile one measured interaction. |
| 12 | Demo and architecture review | With the integrated system, find a failed job via the list filters, inspect attempts, and request a new execution. Document the URL, form, cache, and API boundaries. |

Agree on the API contract for list queries, the second job type, attempt
history, and allowed operational actions as the backend work reaches each
feature. Use fixtures to exercise the UI while those endpoints are pending.
