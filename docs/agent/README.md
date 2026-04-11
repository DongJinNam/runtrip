# Agent Working Notes

## Goal

This directory exists to help Codex and human contributors work with the repository in a consistent way.

## Contents

- `../react/README.md`
  - React conventions for this repository
- `../react/examples/`
  - reference examples for preferred code structure

## Expected Workflow

1. Read product docs before changing user-facing behavior.
2. Update docs when contracts or flows change.
3. Implement code with clear types and small components.
4. Review for build risk and contract drift.

## Current Repo Phase

- Product definition and frontend scaffolding
- Not all source files are guaranteed to be wired to a runnable app yet
- Agents should be careful to distinguish:
  - documentation work
  - scaffolding work
  - production-ready implementation
