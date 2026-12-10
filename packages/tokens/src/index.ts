import { createComponentTokens, type ComponentTokens } from "./components.js";
import {
  brandScales,
  elevation,
  feedbackPrimitives,
  neutralScale,
  radii,
  spacing,
  typography,
  type BrandId,
  type ThemeMode,
} from "./primitives.js";
import { createSemanticTokens, type SemanticTokens } from "./semantics.js";

export * from "./primitives.js";
export * from "./semantics.js";
export * from "./components.js";

export interface DsTokens {
  mode: ThemeMode;
  brand: BrandId;
  semantic: SemanticTokens;
  components: ComponentTokens;
  spacing: typeof spacing;
  radii: typeof radii;
  typography: typeof typography;
  elevation: (typeof elevation)[ThemeMode];
  /** Convenience shortcuts mirroring the 5 semantic groups directly */
  bg: SemanticTokens["bg"];
  text: SemanticTokens["text"];
  border: SemanticTokens["border"];
  action: SemanticTokens["action"];
  feedback: SemanticTokens["feedback"];
}

export function createTokens(options?: {
  mode?: ThemeMode;
  brand?: BrandId;
}): DsTokens {
  const mode = options?.mode ?? "light";
  const brand = options?.brand ?? "indigo";
  const semantic = createSemanticTokens(mode, brand);
  const components = createComponentTokens(semantic);

  return {
    mode,
    brand,
    semantic,
    components,
    spacing,
    radii,
    typography,
    elevation: elevation[mode],
    bg: semantic.bg,
    text: semantic.text,
    border: semantic.border,
    action: semantic.action,
    feedback: semantic.feedback,
  };
}

/**
 * Flatten semantic tokens into CSS custom properties (`--ds-*`)
 * so web apps can consume the exact same token contract in CSS or MUI themes.
 */
export function toCssVariables(tokens: DsTokens): Record<string, string> {
  const { bg, text, border, action, feedback } = tokens.semantic;
  return {
    "--ds-bg-canvas": bg.canvas,
    "--ds-bg-surface": bg.surface,
    "--ds-bg-subtle": bg.subtle,
    "--ds-bg-elevated": bg.elevated,
    "--ds-bg-overlay": bg.overlay,

    "--ds-text-primary": text.primary,
    "--ds-text-secondary": text.secondary,
    "--ds-text-muted": text.muted,
    "--ds-text-inverse": text.inverse,
    "--ds-text-brand": text.brand,

    "--ds-border-default": border.default,
    "--ds-border-subtle": border.subtle,
    "--ds-border-strong": border.strong,
    "--ds-border-focus": border.focus,
    "--ds-border-error": border.error,

    "--ds-action-primary": action.primary,
    "--ds-action-primary-hover": action.primaryHover,
    "--ds-action-primary-active": action.primaryActive,
    "--ds-action-primary-text": action.primaryText,
    "--ds-action-primary-disabled": action.primaryDisabled,
    "--ds-action-primary-disabled-text": action.primaryDisabledText,
    "--ds-action-secondary-bg": action.secondaryBg,
    "--ds-action-secondary-hover": action.secondaryHover,
    "--ds-action-secondary-text": action.secondaryText,
    "--ds-action-ghost-hover": action.ghostHover,
    "--ds-action-link": action.link,
    "--ds-action-link-hover": action.linkHover,

    "--ds-feedback-success-surface": feedback.success.surface,
    "--ds-feedback-success-border": feedback.success.border,
    "--ds-feedback-success-text": feedback.success.text,
    "--ds-feedback-success-solid": feedback.success.solid,

    "--ds-feedback-warning-surface": feedback.warning.surface,
    "--ds-feedback-warning-border": feedback.warning.border,
    "--ds-feedback-warning-text": feedback.warning.text,
    "--ds-feedback-warning-solid": feedback.warning.solid,

    "--ds-feedback-danger-surface": feedback.danger.surface,
    "--ds-feedback-danger-border": feedback.danger.border,
    "--ds-feedback-danger-text": feedback.danger.text,
    "--ds-feedback-danger-solid": feedback.danger.solid,

    "--ds-feedback-info-surface": feedback.info.surface,
    "--ds-feedback-info-border": feedback.info.border,
    "--ds-feedback-info-text": feedback.info.text,
    "--ds-feedback-info-solid": feedback.info.solid,

    "--ds-radius-sm": `${tokens.radii.sm}px`,
    "--ds-radius-md": `${tokens.radii.md}px`,
    "--ds-radius-lg": `${tokens.radii.lg}px`,
    "--ds-radius-xl": `${tokens.radii.xl}px`,
    "--ds-shadow-sm": tokens.elevation.sm,
    "--ds-shadow-md": tokens.elevation.md,
    "--ds-shadow-lg": tokens.elevation.lg,
  };
}

export const primitives = {
  neutral: neutralScale,
  brands: brandScales,
  feedback: feedbackPrimitives,
  spacing,
  radii,
  typography,
  elevation,
} as const;
