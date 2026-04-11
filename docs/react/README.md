# React Guide

## Purpose

This guide defines preferred React patterns for RunTrip.

## Principles

- Keep route-level files thin.
- Use page containers to prepare data.
- Use page components to compose sections.
- Use section components to render meaningful slices of UI.
- Use shared components for repeated UI primitives.

## Recommended Structure

```text
web/src/
  components/
    layout/
    home/
    common/
  pages/
  types/
  lib/
  mocks/
```

## What Good Code Looks Like

- Types are explicit and local to the feature or shared intentionally.
- UI copy comes from props or a view model when the screen is content-heavy.
- Mappers isolate API response shape from screen shape.
- Presentational components avoid fetch logic.
- Components do one job well.

## What To Avoid

- API-shaped objects passed through many layers unchanged
- Hardcoded labels duplicated across page and section components
- One component owning layout, data loading, mapping, and interaction logic together
- Large files with many unrelated responsibilities
- Reusable components that secretly depend on one page's assumptions

## Recommended Patterns

### 1. Container + Presentational split

- Container prepares data and event handlers.
- Presentational component focuses on layout and rendering.

### 2. View model mapping

- Convert server response into UI-ready fields before rendering.
- Keep formatting and fallbacks close to mapping logic.

### 3. State boundaries

- Global or route state at page/container level
- Section state inside sections
- Primitive interaction state inside leaf components only when needed

## Accessibility Baseline

- Buttons should be real `button` elements for click actions.
- Inputs need meaningful placeholder or labels.
- Do not rely on color alone for status.
- Interactive elements should not be fake if they do nothing.

## Notes For This Repo

- Korean copy should be kept UTF-8 safe.
- If a file contains broken text encoding, fix that before building more UI on top.
- If a new screen is scaffolded, mention whether it is:
  - docs-only
  - mock-data only
  - production-wired
