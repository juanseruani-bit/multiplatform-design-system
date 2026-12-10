import React, { useId } from "react";
import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { useDsTokens } from "../theme/DsThemeProvider.js";

export interface DsSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface DsSelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: DsSelectOption[];
  placeholder?: string;
  helperText?: string;
  error?: string | boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

export function DsSelect({
  label,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  helperText,
  error,
  disabled = false,
  fullWidth = true,
}: DsSelectProps) {
  const tokens = useDsTokens();
  const id = useId();
  const hasError = Boolean(error);
  const errorMessage = typeof error === "string" ? error : undefined;
  const inp = tokens.components.input;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        width: fullWidth ? "100%" : "auto",
      }}
    >
      {label && (
        <Box
          component="label"
          htmlFor={id}
          sx={{
            fontSize: tokens.typography.size.sm,
            fontWeight: 500,
            color: disabled ? tokens.text.muted : inp.label,
          }}
        >
          {label}
        </Box>
      )}

      <Select
        id={id}
        displayEmpty
        value={value}
        disabled={disabled}
        error={hasError}
        onChange={(e) => onChange(String(e.target.value))}
        MenuProps={{
          PaperProps: {
            sx: {
              mt: "4px",
              borderRadius: `${tokens.radii.md}px`,
              backgroundColor: tokens.bg.elevated,
              border: `1px solid ${tokens.border.default}`,
              boxShadow: tokens.elevation.md,
              backgroundImage: "none",
            },
          },
        }}
        sx={{
          height: 40,
          borderRadius: `${inp.radius}px`,
          backgroundColor: disabled ? inp.disabledBg : inp.bg,
          color: value ? inp.text : inp.placeholder,
          fontSize: tokens.typography.size.sm,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: hasError ? inp.borderError : inp.border,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: hasError ? inp.borderError : inp.borderFocus,
            borderWidth: "2px",
          },
        }}
      >
        <MenuItem value="" disabled>
          {placeholder}
        </MenuItem>
        {options.map((opt) => (
          <MenuItem
            key={opt.value}
            value={opt.value}
            disabled={opt.disabled}
            sx={{
              fontSize: tokens.typography.size.sm,
              color: tokens.text.primary,
            }}
          >
            {opt.label}
          </MenuItem>
        ))}
      </Select>

      {(errorMessage || helperText) && (
        <Box
          component="span"
          sx={{
            fontSize: tokens.typography.size.xs,
            color: hasError ? inp.errorText : inp.helperText,
          }}
        >
          {errorMessage ?? helperText}
        </Box>
      )}
    </Box>
  );
}
