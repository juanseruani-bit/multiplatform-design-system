import React from "react";
import Box from "@mui/material/Box";
import { useDsTokens } from "../theme/DsThemeProvider.js";

export type DsBadgeTone =
  | "neutral"
  | "brand"
  | "success"
  | "warning"
  | "danger"
  | "info";
export type DsBadgeVariant = "soft" | "solid" | "outlined";

export interface DsBadgeProps {
  children: React.ReactNode;
  tone?: DsBadgeTone;
  variant?: DsBadgeVariant;
  dot?: boolean;
}

export function DsBadge({
  children,
  tone = "neutral",
  variant = "soft",
  dot = false,
}: DsBadgeProps) {
  const tokens = useDsTokens();

  const toneMap: Record<
    DsBadgeTone,
    { surface: string; border: string; text: string; solid: string; onSolid: string }
  > = {
    neutral: {
      surface: tokens.bg.subtle,
      border: tokens.border.strong,
      text: tokens.text.secondary,
      solid: tokens.text.primary,
      onSolid: tokens.text.inverse,
    },
    brand: {
      surface: tokens.action.secondaryBg,
      border: tokens.action.primary,
      text: tokens.action.secondaryText,
      solid: tokens.action.primary,
      onSolid: tokens.action.primaryText,
    },
    success: tokens.feedback.success,
    warning: tokens.feedback.warning,
    danger: tokens.feedback.danger,
    info: tokens.feedback.info,
  };

  const palette = toneMap[tone];

  const bgColor =
    variant === "solid"
      ? palette.solid
      : variant === "soft"
        ? palette.surface
        : "transparent";

  const textColor = variant === "solid" ? palette.onSolid : palette.text;
  const borderColor =
    variant === "outlined"
      ? palette.border
      : variant === "soft"
        ? palette.border
        : "transparent";

  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        px: `${tokens.components.badge.paddingX}px`,
        py: `${tokens.components.badge.paddingY}px`,
        borderRadius: `${tokens.components.badge.radius}px`,
        backgroundColor: bgColor,
        color: textColor,
        border: `1px solid ${borderColor}`,
        fontSize: tokens.typography.size.xs,
        fontWeight: 600,
        lineHeight: 1.4,
        whiteSpace: "nowrap",
      }}
    >
      {dot && (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: variant === "solid" ? palette.onSolid : palette.solid,
          }}
        />
      )}
      {children}
    </Box>
  );
}
