# Java and Spring Boot study plan

Use the [original Java notes](java-study-notes.md) for detailed exercises.
Paths in those notes describe the original layout. Run Maven commands from
`backend/` and keep ADRs and GitHub workflows at the repository root.

| Week | Study | Practice and evidence |
| --- | --- | --- |
| 1 | Equality, immutability, records, Maven inheritance and scopes | Implement `JobId` and immutable `Job`. Test equality and defensive copies. Use `dependency:tree` and `help:effective-pom` to explain dependency versions and classpaths. |
| 2 | Generics, sealed types, pattern matching, collections, Streams, time and I/O | Model typed job outcomes and transitions. Compare imperative and Stream implementations of a job summary. |
| 3 | Java Memory Model, executors, cancellation and virtual threads | Execute jobs in memory with a conventional executor and virtual threads. Verify interruption and bound concurrency. |
| 4 | JVM diagnostics and modular boundaries | Inspect a thread dump or JFR recording and document one observation. Run the domain verification in CI. |
| 5 | Spring dependency injection, autoconfiguration, MVC and validation | Implement submission and status endpoints, with tests for invalid submissions and unknown job IDs. |
| 6 | PostgreSQL, Flyway, persistence and transaction boundaries | Persist jobs using a migration and verify submitted jobs survive restart with PostgreSQL integration tests. |
| 7 | Transactional job claiming and worker concurrency | Run competing workers and verify that both cannot claim the same job simultaneously. |
| 8 | HTTP integration and error handling | Verify the deployed-together submission-to-result path against a real database. |
| 9 | Retry policy, timeouts and cancellation | Test backoff, retry exhaustion, permanent failures and interruption. |
| 10 | Leases and idempotency | Crash the worker after a downstream effect and before persisting success. Reclaim on lease expiry and assert one downstream effect and a successful job. |
| 11 | Actuator, metrics and structured logging | Trace a job by ID and use metrics to diagnose an injected failure. |
| 12 | Refactoring and reproducibility | Document the execution guarantees and reproduce the demo from a clean checkout. |
