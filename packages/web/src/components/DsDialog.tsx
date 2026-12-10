import React from "react";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import { useDsTokens } from "../theme/DsThemeProvider.js";
import { DsButton } from "./DsButton.js";

export interface DsDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "default" | "danger";
  onConfirm?: () => void;
  children?: React.ReactNode;
}

export function DsDialog({
  open,
  onClose,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "default",
  onConfirm,
  children,
}: DsDialogProps) {
  const tokens = useDsTokens();
  const dlg = tokens.components.dialog;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      slotProps={{
        backdrop: {
          sx: { backgroundColor: dlg.overlay },
        },
        paper: {
          sx: {
            borderRadius: `${dlg.radius}px`,
            backgroundColor: dlg.bg,
            border: `1px solid ${dlg.border}`,
            boxShadow: tokens.elevation.lg,
            backgroundImage: "none",
            p: `${dlg.padding}px`,
          },
        },
      }}
    >
      <Box
        sx={{
          fontSize: tokens.typography.size.lg,
          fontWeight: 600,
          color: tokens.text.primary,
          lineHeight: 1.3,
        }}
      >
        {title}
      </Box>

      {description && (
        <Box
          sx={{
            mt: "8px",
            fontSize: tokens.typography.size.sm,
            color: tokens.text.secondary,
            lineHeight: 1.5,
          }}
        >
          {description}
        </Box>
      )}

      {children && <Box sx={{ mt: "16px" }}>{children}</Box>}

      <Box
        sx={{
          mt: "24px",
          display: "flex",
          justifyContent: "flex-end",
          gap: "10px",
        }}
      >
        <DsButton variant="outlined" size="sm" onClick={onClose}>
          {cancelLabel}
        </DsButton>
        {onConfirm && (
          <DsButton
            variant={tone === "danger" ? "danger" : "contained"}
            size="sm"
            onClick={onConfirm}
          >
            {confirmLabel}
          </DsButton>
        )}
      </Box>
    </Dialog>
  );
}
