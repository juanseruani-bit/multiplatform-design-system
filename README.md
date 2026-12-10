# Multiplatform Design System

A clean, NDA-free **reference architecture** demonstrating how to structure, theme, document, and govern a multi-platform design system across Web and Mobile without forcing a single UI runtime.

> **Live catalog:** [multiplatform-design-system.vercel.app](https://multiplatform-design-system.vercel.app)  
> **Case study:** [Read the full design system case study](https://portfolio-plum-delta-el2gvdcqib.vercel.app/proyectos/design-system)

## Core Principles

1. **Three-tier semantic tokens (`@ds/tokens`):** Primitives → Semantics (`bg`, `text`, `border`, `action`, `feedback`) → Component tokens. Components never know raw hex colors—only functional intent. Dark mode and multi-brand theming work with zero component edits.
2. **Unify what shares a platform, separate what does not (`ADR-002`):**
   - `@ds/web` wraps **MUI 7** for data-dense backoffice micro-frontends (tables, filters, dialogs, keyboard navigation).
   - `@ds/mobile` provides pure **React Native** components with native touch ergonomics (`minHeight >= 44dp`, `Pressable`, `accessibilityRole`), consolidating divergent mobile libraries into one.
   - Both libraries consume the identical `@ds/tokens` contract.
3. **Code as single source of truth:** Interactive live documentation (`apps/docs`) renders real components, tokens, Web vs. Mobile parity, ADRs, and release notes in one place.
4. **Governance & safe adoption (`ADR-003`):** Every change goes through a reviewed PR, structural choices live in `docs/adr/`, and releases ship as semantic Git tags (`Added / Changed / Fixed`) so consumer frontends opt in on their own schedule.

## Repository Structure

```text
multiplatform-design-system/
├── packages/
│   ├── tokens/           # 3-tier tokens (TS objects + CSS custom properties + JSON export)
│   ├── web/              # 10 Ds* components built on MUI 7 + @ds/tokens
│   └── mobile/           # 9 Ds* components built on React Native + @ds/tokens
├── apps/
│   └── docs/             # Interactive catalog (Light/Dark, multi-brand, Web vs Mobile, ADRs)
├── docs/adr/             # Architecture Decision Records (ADR-001..003)
├── scripts/              # Token JSON exporter & release notes extractor
├── .github/              # Pull Request governance checklist
└── CHANGELOG.md          # Versioned release notes (Added / Changed / Fixed)
```

## Components Included

| Component | `@ds/web` (MUI 7) | `@ds/mobile` (React Native) | Key platform adaptation |
| --- | --- | --- | --- |
| `DsButton` | Contained, outlined, ghost, danger | Same variants via `Pressable` | 40px web vs. 44dp mobile touch height |
| `DsInput` | Label, helper, error, `aria-*` | Native `TextInput`, 44dp height | Shared focus/error semantic borders |
| `DsSelect` | MUI 7 Select + keyboard nav | Bottom-sheet / `DsListItem` pattern | Avoids tiny floating dropdowns on touch |
| `DsBadge` | Soft, solid, outlined + status dot | Same contract | WCAG 2.2 AA contrast in light & dark |
| `DsAlert` | `role="status"` contextual banner | `accessibilityRole="alert"` | Expanded `hitSlop` on mobile dismiss |
| `DsCard` | Outlined, elevated, subtle + slots | Outlined, subtle | Crisp border separation in dark mode |
| `DsSwitch` | Accessible toggle + description | Native `Switch` inside 44dp row | Full-row tap target on mobile |
| `DsTabs` | Arrow-key `tablist` + badges | `accessibilityRole="tab"` | 44dp minimum tab touch target |
| `DsDialog` | Focus-trapped modal + Escape | Native `Modal` + Android back | Dedicated `tokens.bg.overlay` |
| `DsTable` / `DsListItem` | Dense table (`comfortable`/`compact`) | 56dp stacked touch rows | Platform-native data layout (`ADR-002`) |

## Architecture Decision Records

- [ADR-001: Three-Tier Semantic Token Model](docs/adr/001-three-tier-semantic-tokens.md)
- [ADR-002: Separate Web and Mobile Component Libraries](docs/adr/002-separate-web-and-mobile-libraries.md)
- [ADR-003: Tag-Based Versioned Releases and Controlled Adoption](docs/adr/003-tag-based-versioned-releases.md)

## Local Development

```bash
npm install
npm run build        # Builds @ds/tokens, @ds/web, and apps/docs
npm run typecheck    # Type-checks all 4 workspaces including @ds/mobile
npm run dev          # Starts the interactive catalog at http://localhost:5175
npm run tokens:export # Exports W3C-style JSON token snapshots per brand & mode
```

---

Designed & built by **Juan Sebastián Ruani** · Product Designer & UX Engineer · [Portfolio](https://portfolio-plum-delta-el2gvdcqib.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/jsruani)
