# ADR 0001 — Separate builds in one repository

The dashboard and API share a job lifecycle and evolve together during the
study project. Keep both in a single repository so a contract change can
update the Java and TypeScript sides in one review.

Maven runs from `backend/` and npm from `frontend/`. CI runs their
verification independently. The root holds cross-stack documentation and
automation.
