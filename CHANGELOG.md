# Changelog

All notable changes to this design system are documented here using `Added / Changed / Fixed` sections and published as semantic Git tags.

## [v1.1.0] - 2026-11-18

### Added
- Multi-brand support in `@ds/tokens` with swappable Tier 1 brand scales (`indigo`, `emerald`, `amber`).
- `DsTable` in `@ds/web` with `comfortable` and `compact` densities, paired with mobile touch counterpart `DsListItem` in `@ds/mobile`.
- `DsDialog` destructive `danger` tone and dedicated `tokens.bg.overlay` semantic token.

### Changed
- Aligned `DsButton` loading and disabled styles across `@ds/web` and `@ds/mobile` using `tokens.action.primaryDisabled`.
- Tuned dark mode foreground contrast across all three brand scales to meet WCAG 2.2 AA.

### Fixed
- Restored visible 2px focus ring (`:focus-visible`) on ghost `DsButton` and `DsAlert` dismiss button.
- Fixed helper text vertical alignment in `DsInput` when toggling between helper and error states.

## [v1.0.0] - 2026-10-01

### Added
- Initial release of `@ds/tokens` with 3-tier token architecture (Primitives → Semantics → Components) and Light/Dark pairs.
- `@ds/web` library built on MUI 7 with core components: `DsButton`, `DsInput`, `DsSelect`, `DsBadge`, `DsAlert`, `DsCard`, `DsSwitch`, and `DsTabs`.
- `@ds/mobile` pure React Native library consuming the identical `@ds/tokens` contract.
- Architecture Decision Records (`docs/adr/001` through `003`) and live catalog (`apps/docs`).

### Changed
- Deprecated static Figma libraries as source of truth; versioned code and live docs are now the single source of truth.

### Fixed
- Normalized border radii and 44px minimum touch targets across mobile interactive controls.
