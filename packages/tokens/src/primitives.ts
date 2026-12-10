/**
 * Tier 1 — Primitive tokens.
 * Raw palette values, scales, spacing, radii, typography, and elevation.
 * Components must NEVER import primitives directly; they consume Tier 2/3 tokens.
 */

export type BrandId = "indigo" | "emerald" | "amber";
export type ThemeMode = "light" | "dark";

export interface BrandScale {
  id: BrandId;
  label: string;
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
}

export const neutralScale = {
  0: "#FFFFFF",
  50: "#F8F9FB",
  100: "#F1F3F6",
  200: "#E4E7EC",
  300: "#D0D5DD",
  400: "#98A2B3",
  500: "#667085",
  600: "#475467",
  700: "#344054",
  800: "#1D2939",
  900: "#131620",
  950: "#0B0D12",
} as const;

export const brandScales: Record<BrandId, BrandScale> = {
  indigo: {
    id: "indigo",
    label: "Indigo (Default)",
    50: "#EEF2FF",
    100: "#E0E7FF",
    200: "#C7D2FE",
    300: "#A5B4FC",
    400: "#818CF8",
    500: "#6366F1",
    600: "#4F46E5",
    700: "#4338CA",
    800: "#3730A3",
    900: "#312E81",
  },
  emerald: {
    id: "emerald",
    label: "Emerald",
    50: "#ECFDF5",
    100: "#D1FAE5",
    200: "#A7F3D0",
    300: "#6EE7B7",
    400: "#34D399",
    500: "#10B981",
    600: "#059669",
    700: "#047857",
    800: "#065F46",
    900: "#064E3B",
  },
  amber: {
    id: "amber",
    label: "Amber",
    50: "#FFFBEB",
    100: "#FEF3C7",
    200: "#FDE68A",
    300: "#FCD34D",
    400: "#FBBF24",
    500: "#F59E0B",
    600: "#D97706",
    700: "#B45309",
    800: "#92400E",
    900: "#78350F",
  },
};

export const feedbackPrimitives = {
  success: {
    50: "#ECFDF3",
    200: "#ABEFC6",
    400: "#47CD89",
    600: "#079455",
    700: "#067647",
    900: "#074D31",
    950: "#052E1E",
  },
  warning: {
    50: "#FFFAEB",
    200: "#FEDF89",
    400: "#FDB022",
    600: "#DC6803",
    700: "#B54708",
    900: "#7A2E0E",
    950: "#2E1605",
  },
  danger: {
    50: "#FEF3F2",
    200: "#FECDCA",
    400: "#F97066",
    600: "#D92D20",
    700: "#B42318",
    900: "#7A271A",
    950: "#31100E",
  },
  info: {
    50: "#EFF8FF",
    200: "#B2DDFF",
    400: "#53B1FD",
    600: "#1570EF",
    700: "#175CD3",
    900: "#194185",
    950: "#0B1F3A",
  },
} as const;

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
} as const;

export const radii = {
  none: 0,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

export const typography = {
  fontFamily: {
    sans: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  },
  size: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 30,
  },
  weight: {
    regular: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.65,
  },
} as const;

export const elevation = {
  light: {
    none: "none",
    sm: "0 1px 2px rgba(16, 24, 40, 0.06)",
    md: "0 4px 12px rgba(16, 24, 40, 0.08)",
    lg: "0 12px 28px rgba(16, 24, 40, 0.12)",
  },
  dark: {
    none: "none",
    sm: "0 1px 2px rgba(0, 0, 0, 0.35)",
    md: "0 4px 14px rgba(0, 0, 0, 0.45)",
    lg: "0 14px 32px rgba(0, 0, 0, 0.6)",
  },
} as const;
