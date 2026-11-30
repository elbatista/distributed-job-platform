# AI-assisted engineering study plan

Use agents during development and review. Preserve evidence that connects
a human decision, a proposed change, and the verification that followed.

| Week | Practice | Evidence |
| --- | --- | --- |
| 1 | Give an agent the acceptance criteria for `JobId` and ask it to review the tests. | Record one useful finding and any unsupported claim. |
| 2 | Refine `AGENTS.md` with commands and domain boundaries verified in the repo. | Check whether a fresh task can find and run the right command. |
| 3 | Delegate one React form error state with a tight task boundary. | Review the diff and manually check keyboard recovery. |
| 4 | Compare the same review with and without explicit acceptance criteria. | Score each review for accuracy, actionable findings and verification. |
| 5 | Ask for examples of Java–TypeScript contract mismatches. | Validate proposed examples against API fixtures. |
| 6 | Delegate a small contract change with paired backend and frontend checks. | Capture the diff, test result and your decision for the first case study. |
| 7 | Ask the agent to review concurrency and transaction boundaries. | Check the hypotheses against competing-worker tests. |
| 8 | Review the MVP verification as a fresh agent task. | Confirm the end-to-end test reaches the real backend and database. |
| 9 | Design a read-only MCP tool that queries local job status and attempts. | Define the input schema, local data scope, and outcomes for missing IDs and offline API. |
| 10 | Implement and exercise the MCP tool against the local API. | Compare agent claims with actual responses and cover missing or invalid IDs. |
| 11 | Ask an agent to review the crash-after-effect scenario. | Ground the review in the recovery test and record any incorrect assumptions. |
| 12 | Publish two case studies covering the API contract and worker recovery. | Link each decision to a diff, test, or reproducible command. |

Add `tools/` when there is a concrete MCP implementation. Use local demo
data and keep credentials out of repository files and case studies.
