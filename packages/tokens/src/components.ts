/**
 * Tier 3 — Component tokens.
 * Component-level mappings derived strictly from Tier 2 semantic tokens + scale primitives.
 */

import { radii, spacing } from "./primitives.js";
import type { SemanticTokens } from "./semantics.js";

export interface ComponentTokens {
  button: {
    radius: number;
    minHeightWeb: { sm: number; md: number; lg: number };
    minHeightMobile: { sm: number; md: number; lg: number };
    paddingX: { sm: number; md: number; lg: number };
    containedBg: string;
    containedBgHover: string;
    containedBgActive: string;
    containedText: string;
    outlinedBorder: string;
    outlinedText: string;
    outlinedBgHover: string;
    ghostText: string;
    ghostBgHover: string;
    dangerBg: string;
    dangerText: string;
    disabledBg: string;
    disabledText: string;
  };
  input: {
    radius: number;
    bg: string;
    border: string;
    borderFocus: string;
    borderError: string;
    text: string;
    placeholder: string;
    label: string;
    helperText: string;
    errorText: string;
    disabledBg: string;
  };
  badge: {
    radius: number;
    paddingX: number;
    paddingY: number;
  };
  card: {
    radius: number;
    bg: string;
    subtleBg: string;
    border: string;
    padding: number;
  };
  dialog: {
    radius: number;
    bg: string;
    border: string;
    overlay: string;
    padding: number;
  };
  table: {
    headerBg: string;
    headerText: string;
    rowBg: string;
    rowHoverBg: string;
    border: string;
  };
  tabs: {
    border: string;
    activeText: string;
    inactiveText: string;
    indicator: string;
  };
}

export function createComponentTokens(semantic: SemanticTokens): ComponentTokens {
  return {
    button: {
      radius: radii.md,
      minHeightWeb: { sm: 32, md: 40, lg: 46 },
      minHeightMobile: { sm: 40, md: 44, lg: 52 },
      paddingX: { sm: spacing[3], md: spacing[4], lg: spacing[5] },
      containedBg: semantic.action.primary,
      containedBgHover: semantic.action.primaryHover,
      containedBgActive: semantic.action.primaryActive,
      containedText: semantic.action.primaryText,
      outlinedBorder: semantic.border.strong,
      outlinedText: semantic.text.primary,
      outlinedBgHover: semantic.action.ghostHover,
      ghostText: semantic.text.primary,
      ghostBgHover: semantic.action.ghostHover,
      dangerBg: semantic.feedback.danger.solid,
      dangerText: semantic.feedback.danger.onSolid,
      disabledBg: semantic.action.primaryDisabled,
      disabledText: semantic.action.primaryDisabledText,
    },
    input: {
      radius: radii.md,
      bg: semantic.bg.canvas,
      border: semantic.border.strong,
      borderFocus: semantic.border.focus,
      borderError: semantic.border.error,
      text: semantic.text.primary,
      placeholder: semantic.text.muted,
      label: semantic.text.primary,
      helperText: semantic.text.muted,
      errorText: semantic.feedback.danger.text,
      disabledBg: semantic.bg.subtle,
    },
    badge: {
      radius: radii.full,
      paddingX: spacing[2],
      paddingY: 2,
    },
    card: {
      radius: radii.lg,
      bg: semantic.bg.elevated,
      subtleBg: semantic.bg.surface,
      border: semantic.border.default,
      padding: spacing[5],
    },
    dialog: {
      radius: radii.xl,
      bg: semantic.bg.elevated,
      border: semantic.border.default,
      overlay: semantic.bg.overlay,
      padding: spacing[6],
    },
    table: {
      headerBg: semantic.bg.surface,
      headerText: semantic.text.secondary,
      rowBg: semantic.bg.canvas,
      rowHoverBg: semantic.bg.surface,
      border: semantic.border.default,
    },
    tabs: {
      border: semantic.border.default,
      activeText: semantic.action.link,
      inactiveText: semantic.text.muted,
      indicator: semantic.action.primary,
    },
  };
}
