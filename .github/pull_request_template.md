## Summary
Describe what token, component, or governance change this PR introduces and why.

## Scope
- [ ] `@ds/tokens`
- [ ] `@ds/web`
- [ ] `@ds/mobile`
- [ ] `apps/docs`
- [ ] `docs/adr`

## Design System Governance Checklist
- [ ] Zero hardcoded hex or `rgb()` colors inside `packages/web` or `packages/mobile`
- [ ] Verified in both **Light** and **Dark** modes
- [ ] Verified across at least two brand scales (`indigo`, `emerald`, `amber`)
- [ ] Interactive states covered (`default`, `hover`/`pressed`, `focus-visible`, `disabled`, `error`)
- [ ] Accessibility verified (WCAG 2.2 AA contrast, keyboard navigation on web, `>= 44px` touch targets on mobile)
- [ ] Updated `CHANGELOG.md` under `Added` / `Changed` / `Fixed`
- [ ] Added or updated ADR in `docs/adr/` if this changes architecture
