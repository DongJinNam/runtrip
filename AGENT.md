# RunTrip Agent Guide

## Purpose

This file defines how Codex and other coding agents should work in this repository.
The goal is to keep planning, documentation, React implementation, and review style consistent.

## Repository Intent

- `web/` contains product specs, wireframes, and frontend implementation work.
- `server/` contains backend/API design and implementation work.
- This repository is currently in an early product setup phase.
- Prefer improving clarity, maintainability, and delivery speed over premature abstraction.

## Working Rules

- Read nearby files before changing code.
- Preserve user-written changes unless explicitly asked to replace them.
- Prefer small, reviewable commits grouped by intent.
- When making frontend changes, keep docs and code aligned.
- If a request affects product behavior, check the related files in:
  - `web/FEATURE_SPEC.md`
  - `web/WIREFRAME.md`
  - `web/HOME_LOFI.md`
  - `web/HOME_PROPS.md`

## Documentation Contract

When adding or changing a major screen or flow:

1. Update the relevant spec or wireframe doc first if behavior changed.
2. Update props/types documentation if component contracts changed.
3. Then implement code changes.

If behavior is unclear, prefer documenting assumptions in the relevant markdown file.

## Frontend Standards

- Use TypeScript for React code.
- Prefer functional components.
- Prefer explicit props types over implicit `any`.
- Keep container and presentational responsibilities separated.
- Prefer composition over large monolithic components.
- Reuse shared UI patterns before creating new variants.
- Avoid deep prop drilling when a page-level view model can simplify wiring.
- Keep copy and labels close to container/view-model data when possible.

## React Patterns For This Repo

- Page container:
  - fetches or prepares data
  - maps data into a screen-friendly view model
  - passes only needed props downward

- Page component:
  - composes sections
  - should not own data-fetching logic by default

- Section component:
  - renders one meaningful UI block
  - handles local presentation states only

- Primitive/shared component:
  - should be reusable
  - should avoid business-specific assumptions when possible

## Preferred Directory Shape

- `web/src/types`
  - shared screen and domain types
- `web/src/pages`
  - page containers or route-level entry components
- `web/src/components/layout`
  - app shell and navigation
- `web/src/components/<feature>`
  - feature-specific UI
- `web/src/lib`
  - pure helpers, formatting, mappers
- `web/src/mocks`
  - mock view models and local fixture data

## Styling Guidance

- Prefer readable, consistent styling over premature design-system complexity.
- If no styling solution is established yet, keep examples simple and easily replaceable.
- Avoid mixing many styling approaches in the same feature.
- Use inline styles only for temporary scaffolding or docs/demo examples.
- For production implementation, prefer one chosen styling strategy consistently.

## Review Priorities

When reviewing code, focus on:

1. Runtime correctness
2. Broken build risk
3. Data contract drift between docs, types, and UI
4. Accessibility basics
5. Long-term maintainability

Findings should be concrete and reference files when possible.

## Common Pitfalls To Catch

- Text or comments copied from docs but not wired through props
- Hardcoded UI copy inside reusable components
- View model defined but ignored by page implementation
- Components that look interactive but have no real behavior
- Encoding issues in Korean text
- New frontend files added without runnable app setup

## Related Guides

- `docs/agent/README.md`
- `docs/react/README.md`
- `docs/react/examples/container-presentational-example.tsx`
- `docs/react/examples/view-model-mapper-example.ts`
