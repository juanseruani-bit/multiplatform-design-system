import React from "react";
import Box from "@mui/material/Box";
import Switch from "@mui/material/Switch";
import { useDsTokens } from "../theme/DsThemeProvider.js";

export interface DsSwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export function DsSwitch({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: DsSwitchProps) {
  const tokens = useDsTokens();

  return (
    <Box
      component="label"
      sx={{
        display: "inline-flex",
        alignItems: "flex-start",
        gap: "12px",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
      }}
    >
      <Switch
        checked={checked}
        disabled={disabled}
        onChange={(_, next) => onChange(next)}
        sx={{
          p: 0,
          width: 40,
          height: 22,
          mt: "1px",
          "& .MuiSwitch-switchBase": {
            p: "2px",
            "&.Mui-checked": {
              transform: "translateX(18px)",
              color: tokens.action.primaryText,
              "& + .MuiSwitch-track": {
                backgroundColor: tokens.action.primary,
                opacity: 1,
              },
            },
          },
          "& .MuiSwitch-thumb": {
            width: 18,
            height: 18,
            boxShadow: "none",
          },
          "& .MuiSwitch-track": {
            borderRadius: 999,
            backgroundColor: tokens.border.strong,
            opacity: 1,
          },
        }}
      />
      <Box>
        <Box
          sx={{
            fontSize: tokens.typography.size.sm,
            fontWeight: 500,
            color: tokens.text.primary,
            lineHeight: 1.4,
          }}
        >
          {label}
        </Box>
        {description && (
          <Box
            sx={{
              fontSize: tokens.typography.size.xs,
              color: tokens.text.muted,
              mt: "2px",
            }}
          >
            {description}
          </Box>
        )}
      </Box>
    </Box>
  );
}
