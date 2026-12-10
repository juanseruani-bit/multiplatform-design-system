import React from "react";
import Box from "@mui/material/Box";
import { useDsTokens } from "../theme/DsThemeProvider.js";

export type DsCardVariant = "outlined" | "elevated" | "subtle";

export interface DsCardProps {
  variant?: DsCardVariant;
  title?: string;
  subtitle?: string;
  headerAction?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export function DsCard({
  variant = "outlined",
  title,
  subtitle,
  headerAction,
  footer,
  children,
}: DsCardProps) {
  const tokens = useDsTokens();
  const card = tokens.components.card;

  return (
    <Box
      sx={{
        borderRadius: `${card.radius}px`,
        backgroundColor: variant === "subtle" ? card.subtleBg : card.bg,
        border: `1px solid ${card.border}`,
        boxShadow: variant === "elevated" ? tokens.elevation.md : "none",
        overflow: "hidden",
      }}
    >
      {(title || subtitle || headerAction) && (
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "12px",
            px: `${card.padding}px`,
            pt: `${card.padding}px`,
            pb: "12px",
          }}
        >
          <Box>
            {title && (
              <Box
                sx={{
                  fontSize: tokens.typography.size.md,
                  fontWeight: 600,
                  color: tokens.text.primary,
                  lineHeight: 1.35,
                }}
              >
                {title}
              </Box>
            )}
            {subtitle && (
              <Box
                sx={{
                  fontSize: tokens.typography.size.xs,
                  color: tokens.text.muted,
                  mt: "2px",
                }}
              >
                {subtitle}
              </Box>
            )}
          </Box>
          {headerAction}
        </Box>
      )}

      <Box
        sx={{
          px: `${card.padding}px`,
          pb: `${card.padding}px`,
          pt: title || subtitle || headerAction ? 0 : `${card.padding}px`,
          color: tokens.text.secondary,
          fontSize: tokens.typography.size.sm,
        }}
      >
        {children}
      </Box>

      {footer && (
        <Box
          sx={{
            px: `${card.padding}px`,
            py: "12px",
            borderTop: `1px solid ${tokens.border.subtle}`,
            backgroundColor: tokens.bg.surface,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "8px",
          }}
        >
          {footer}
        </Box>
      )}
    </Box>
  );
}
