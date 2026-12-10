import React from "react";
import Box from "@mui/material/Box";
import { useDsTokens } from "../theme/DsThemeProvider.js";

export type DsAlertTone = "info" | "success" | "warning" | "danger";

export interface DsAlertProps {
  tone?: DsAlertTone;
  title: string;
  description?: string;
  action?: React.ReactNode;
  onDismiss?: () => void;
}

export function DsAlert({
  tone = "info",
  title,
  description,
  action,
  onDismiss,
}: DsAlertProps) {
  const tokens = useDsTokens();
  const fb = tokens.feedback[tone];

  return (
    <Box
      role="status"
      sx={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: "12px",
        padding: "14px 16px",
        borderRadius: `${tokens.radii.md}px`,
        backgroundColor: fb.surface,
        border: `1px solid ${fb.border}`,
        color: fb.text,
      }}
    >
      <Box sx={{ display: "flex", gap: "10px", alignItems: "flex-start", flex: 1 }}>
        <Box
          aria-hidden="true"
          sx={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: fb.solid,
            mt: "6px",
            flexShrink: 0,
          }}
        />
        <Box sx={{ flex: 1 }}>
          <Box
            sx={{
              fontSize: tokens.typography.size.sm,
              fontWeight: 600,
              color: fb.text,
              lineHeight: 1.4,
            }}
          >
            {title}
          </Box>
          {description && (
            <Box
              sx={{
                fontSize: tokens.typography.size.xs,
                color: tokens.text.secondary,
                mt: "4px",
                lineHeight: 1.5,
              }}
            >
              {description}
            </Box>
          )}
          {action && <Box sx={{ mt: "10px" }}>{action}</Box>}
        </Box>
      </Box>

      {onDismiss && (
        <Box
          component="button"
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss alert"
          sx={{
            border: "none",
            background: "transparent",
            color: fb.text,
            cursor: "pointer",
            fontSize: 16,
            lineHeight: 1,
            px: "4px",
            borderRadius: `${tokens.radii.sm}px`,
            "&:focus-visible": {
              outline: `2px solid ${tokens.border.focus}`,
            },
          }}
        >
          ×
        </Box>
      )}
    </Box>
  );
}
