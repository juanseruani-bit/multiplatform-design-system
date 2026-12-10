import React from "react";
import Button, { type ButtonProps } from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { useDsTokens } from "../theme/DsThemeProvider.js";

export type DsButtonVariant = "contained" | "outlined" | "ghost" | "danger";
export type DsButtonSize = "sm" | "md" | "lg";

export interface DsButtonProps
  extends Omit<ButtonProps, "variant" | "size" | "color"> {
  variant?: DsButtonVariant;
  size?: DsButtonSize;
  loading?: boolean;
}

export function DsButton({
  variant = "contained",
  size = "md",
  loading = false,
  disabled = false,
  children,
  sx,
  ...rest
}: DsButtonProps) {
  const tokens = useDsTokens();
  const btn = tokens.components.button;
  const isDisabled = disabled || loading;

  const variantStyles: Record<DsButtonVariant, Record<string, unknown>> = {
    contained: {
      backgroundColor: btn.containedBg,
      color: btn.containedText,
      border: "1px solid transparent",
      "&:hover": { backgroundColor: btn.containedBgHover },
      "&:active": { backgroundColor: btn.containedBgActive },
      "&.Mui-disabled": {
        backgroundColor: btn.disabledBg,
        color: btn.disabledText,
      },
    },
    outlined: {
      backgroundColor: "transparent",
      color: btn.outlinedText,
      border: `1px solid ${btn.outlinedBorder}`,
      "&:hover": {
        backgroundColor: btn.outlinedBgHover,
        borderColor: btn.outlinedBorder,
      },
      "&.Mui-disabled": {
        borderColor: tokens.border.subtle,
        color: btn.disabledText,
      },
    },
    ghost: {
      backgroundColor: "transparent",
      color: btn.ghostText,
      border: "1px solid transparent",
      "&:hover": { backgroundColor: btn.ghostBgHover },
      "&.Mui-disabled": { color: btn.disabledText },
    },
    danger: {
      backgroundColor: btn.dangerBg,
      color: btn.dangerText,
      border: "1px solid transparent",
      "&:hover": { opacity: 0.9, backgroundColor: btn.dangerBg },
      "&.Mui-disabled": {
        backgroundColor: btn.disabledBg,
        color: btn.disabledText,
      },
    },
  };

  return (
    <Button
      disableElevation
      disabled={isDisabled}
      aria-busy={loading || undefined}
      sx={{
        minHeight: btn.minHeightWeb[size],
        px: `${btn.paddingX[size]}px`,
        borderRadius: `${btn.radius}px`,
        fontSize:
          size === "sm"
            ? tokens.typography.size.xs
            : size === "lg"
              ? tokens.typography.size.md
              : tokens.typography.size.sm,
        fontWeight: 600,
        lineHeight: 1.2,
        textTransform: "none",
        gap: "8px",
        transition: "background-color 140ms ease, border-color 140ms ease",
        "&:focus-visible": {
          outline: `2px solid ${tokens.border.focus}`,
          outlineOffset: "2px",
        },
        ...variantStyles[variant],
        ...sx,
      }}
      {...rest}
    >
      {loading && (
        <CircularProgress
          size={size === "sm" ? 14 : 16}
          sx={{ color: "currentColor" }}
        />
      )}
      {children}
    </Button>
  );
}
