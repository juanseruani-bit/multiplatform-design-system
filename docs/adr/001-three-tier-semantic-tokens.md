# ADR-001: Three-Tier Semantic Token Model

- **Status:** Accepted
- **Date:** 2026-08-12

## Context
Components across multiple frontends relied on hardcoded hex values and runtime helpers such as `darken(color, 15)`. Any visual refinement required touching dozens of files across separate repositories, and supporting dark mode or brand theming was not feasible.

## Decision
Establish a strict three-tier token hierarchy inside `@ds/tokens`:

1. **Tier 1 — Primitives:** Raw color scales (neutrals, brand scales, feedback palettes), spacing, radii, typography, and elevation.
2. **Tier 2 — Semantics:** Functional roles grouped into `bg`, `text`, `border`, `action`, and `feedback`, each with explicit `light` and `dark` mappings.
3. **Tier 3 — Component tokens:** Component-specific contracts derived exclusively from Tier 2 semantics and scale primitives.

**Rule:** Neither `@ds/web` nor `@ds/mobile` may import Tier 1 color primitives or write raw hex/rgb values directly.

## Alternatives Considered
- **Rely solely on MUI's default theme palette:** Rejected because React Native cannot consume MUI themes and the default palette does not enforce explicit functional naming across surfaces and borders.
- **Flat token dictionary without a semantic layer:** Rejected because dark mode would still require conditional logic inside components.

## Consequences
- Dark mode ships from the theme provider without modifying component code.
- Rebranding reduces to swapping the Tier 1 brand scale (`indigo`, `emerald`, `amber`).
- Pull request reviews enforce zero hardcoded colors in component packages.
