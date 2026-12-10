# ADR-002: Separate Web and Mobile Component Libraries Sharing One Token Contract

- **Status:** Accepted
- **Date:** 2026-08-19

## Context
The product spans data-dense web micro-frontends (tables, filters, keyboard-heavy forms) and three mobile apps that previously maintained three independent UI libraries with diverging components and states.

## Decision
Unify what shares a platform and separate what does not:

- **Mobile (`@ds/mobile`):** Consolidate the three divergent mobile libraries into a single custom React Native component library with native touch ergonomics (`minHeight >= 44dp`, `Pressable`, `hitSlop`, `accessibilityRole`).
- **Web (`@ds/web`):** Build a dedicated web library wrapping **MUI 7** for mature accessibility, focus management, dialogs, and dense data tables.
- **Shared layer (`@ds/tokens`):** Both libraries consume the identical semantic token contract and follow shared usage guidelines.

## Alternatives Considered
- **One universal library via `react-native-web`:** Rejected because dense desktop tables, keyboard navigation, and complex backoffice inputs degrade when forced through mobile abstractions.
- **One library per mobile app:** Rejected because bugs, states, and visual fixes had to be applied three times.

## Consequences
- Mobile went from 3 divergent libraries to 1 shared library.
- Platform-specific patterns stay honest (e.g., `DsTable` on web maps to `DsListItem` on mobile).
- Design and engineering share one vocabulary (`tokens.action.primary`, `tokens.bg.surface`) across all frontends.
