# ADR-003: Tag-Based Versioned Releases and Controlled Adoption

- **Status:** Accepted
- **Date:** 2026-09-02

## Context
With multiple consumer frontends deploying on independent schedules, unversioned library updates risked breaking screens for teams in the middle of a release.

## Decision
- Every library release is published as a semantic Git tag (`vX.Y.Z`) paired with release notes categorized into **Added / Changed / Fixed**.
- Every consumer frontend pins an explicit tag in its `package.json` and upgrades in its own pull request once its screens are validated.

## Alternatives Considered
- **Pin consumers to `main` / `latest`:** Rejected due to silent visual regressions and lack of clean rollback.

## Consequences
- No release affects a consumer frontend without an explicit opt-in PR.
- Rollback is a one-line tag revert.
- Large upgrades (such as migrating web from MUI 4 to MUI 7) can be verified screen-by-screen with QA before bumping.
