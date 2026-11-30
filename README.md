# Distributed Job Platform

A full-stack study project for submitting jobs, tracking execution, and
inspecting failures. The Java 25 / Spring Boot backend starts with a standalone
domain module. The React / TypeScript dashboard currently lists and filters
simulated jobs.

## Run locally

Verify the backend with JDK 25. The Maven Wrapper downloads Maven on first use.

```sh
cd backend
./mvnw -B clean verify
```

Start the dashboard with Node.js 24.

```sh
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run lint`, `npm test`, and
`npm run build` from `frontend/` to verify the frontend. Vitest runs the
React Testing Library tests in jsdom without starting the dev server.

## Study roadmap

The [12-week plan](docs/study-plan.md) coordinates Java and Spring Boot,
TypeScript and React, and AI-assisted engineering. The first integrated MVP
is scheduled for week 8. The final milestone demonstrates worker recovery,
observability, and reproducible verification.

- [Architecture decisions](docs/adr/)
- [AI-assisted engineering case studies](docs/ai/case-studies/)
