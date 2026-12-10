/**
 * Tier 2 — Semantic tokens.
 * Tokens express intent/function rather than raw colors.
 * Grouped into 5 categories: bg, text, border, action, feedback.
 */

import {
  brandScales,
  feedbackPrimitives,
  neutralScale,
  type BrandId,
  type ThemeMode,
} from "./primitives.js";

export interface FeedbackToneTokens {
  surface: string;
  border: string;
  text: string;
  solid: string;
  onSolid: string;
}

export interface SemanticTokens {
  bg: {
    canvas: string;
    surface: string;
    subtle: string;
    elevated: string;
    overlay: string;
  };
  text: {
    primary: string;
    secondary: string;
    muted: string;
    inverse: string;
    brand: string;
  };
  border: {
    default: string;
    subtle: string;
    strong: string;
    focus: string;
    error: string;
  };
  action: {
    primary: string;
    primaryHover: string;
    primaryActive: string;
    primaryText: string;
    primaryDisabled: string;
    primaryDisabledText: string;
    secondaryBg: string;
    secondaryHover: string;
    secondaryText: string;
    ghostHover: string;
    link: string;
    linkHover: string;
  };
  feedback: {
    success: FeedbackToneTokens;
    warning: FeedbackToneTokens;
    danger: FeedbackToneTokens;
    info: FeedbackToneTokens;
  };
}

export function createSemanticTokens(
  mode: ThemeMode,
  brand: BrandId = "indigo"
): SemanticTokens {
  const b = brandScales[brand];
  const primaryLight = brand === "indigo" ? b[600] : b[700];
  const primaryLightHover = brand === "indigo" ? b[700] : b[800];
  const primaryLightActive = brand === "indigo" ? b[800] : b[900];

  if (mode === "light") {
    return {
      bg: {
        canvas: neutralScale[0],
        surface: neutralScale[50],
        subtle: neutralScale[100],
        elevated: neutralScale[0],
        overlay: "rgba(11, 13, 18, 0.48)",
      },
      text: {
        primary: neutralScale[900],
        secondary: neutralScale[600],
        muted: neutralScale[500],
        inverse: neutralScale[0],
        brand: primaryLight,
      },
      border: {
        default: neutralScale[200],
        subtle: neutralScale[100],
        strong: neutralScale[300],
        focus: primaryLight,
        error: feedbackPrimitives.danger[600],
      },
      action: {
        primary: primaryLight,
        primaryHover: primaryLightHover,
        primaryActive: primaryLightActive,
        primaryText: neutralScale[0],
        primaryDisabled: neutralScale[200],
        primaryDisabledText: neutralScale[500],
        secondaryBg: b[50],
        secondaryHover: b[100],
        secondaryText: primaryLight,
        ghostHover: neutralScale[100],
        link: primaryLight,
        linkHover: primaryLightHover,
      },
      feedback: {
        success: {
          surface: feedbackPrimitives.success[50],
          border: feedbackPrimitives.success[200],
          text: feedbackPrimitives.success[700],
          solid: feedbackPrimitives.success[600],
          onSolid: neutralScale[0],
        },
        warning: {
          surface: feedbackPrimitives.warning[50],
          border: feedbackPrimitives.warning[200],
          text: feedbackPrimitives.warning[700],
          solid: feedbackPrimitives.warning[600],
          onSolid: neutralScale[0],
        },
        danger: {
          surface: feedbackPrimitives.danger[50],
          border: feedbackPrimitives.danger[200],
          text: feedbackPrimitives.danger[700],
          solid: feedbackPrimitives.danger[600],
          onSolid: neutralScale[0],
        },
        info: {
          surface: feedbackPrimitives.info[50],
          border: feedbackPrimitives.info[200],
          text: feedbackPrimitives.info[700],
          solid: feedbackPrimitives.info[600],
          onSolid: neutralScale[0],
        },
      },
    };
  }

  return {
    bg: {
      canvas: neutralScale[950],
      surface: neutralScale[900],
      subtle: "#1B1F2E",
      elevated: "#181C28",
      overlay: "rgba(0, 0, 0, 0.72)",
    },
    text: {
      primary: "#F8FAFC",
      secondary: "#CBD5E1",
      muted: "#94A3B8",
      inverse: neutralScale[950],
      brand: b[300],
    },
    border: {
      default: "#272D3D",
      subtle: "#1D2230",
      strong: "#3B4358",
      focus: b[400],
      error: feedbackPrimitives.danger[400],
    },
    action: {
      primary: b[400],
      primaryHover: b[300],
      primaryActive: b[500],
      primaryText: neutralScale[950],
      primaryDisabled: "#232838",
      primaryDisabledText: "#64748B",
      secondaryBg: "#1F2438",
      secondaryHover: "#2A304A",
      secondaryText: b[300],
      ghostHover: "#1D2230",
      link: b[300],
      linkHover: b[200],
    },
    feedback: {
      success: {
        surface: feedbackPrimitives.success[950],
        border: feedbackPrimitives.success[900],
        text: feedbackPrimitives.success[400],
        solid: feedbackPrimitives.success[400],
        onSolid: neutralScale[950],
      },
      warning: {
        surface: feedbackPrimitives.warning[950],
        border: feedbackPrimitives.warning[900],
        text: feedbackPrimitives.warning[400],
        solid: feedbackPrimitives.warning[400],
        onSolid: neutralScale[950],
      },
      danger: {
        surface: feedbackPrimitives.danger[950],
        border: feedbackPrimitives.danger[900],
        text: feedbackPrimitives.danger[400],
        solid: feedbackPrimitives.danger[400],
        onSolid: neutralScale[950],
      },
      info: {
        surface: feedbackPrimitives.info[950],
        border: feedbackPrimitives.info[900],
        text: feedbackPrimitives.info[400],
        solid: feedbackPrimitives.info[400],
        onSolid: neutralScale[950],
      },
    },
  };
}
