import React, { useId } from "react";
import Box from "@mui/material/Box";
import OutlinedInput from "@mui/material/OutlinedInput";
import { useDsTokens } from "../theme/DsThemeProvider.js";

export interface DsInputProps {
  label?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  error?: string | boolean;
  disabled?: boolean;
  required?: boolean;
  type?: string;
  fullWidth?: boolean;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  id?: string;
}

export function DsInput({
  label,
  value,
  defaultValue,
  onChange,
  placeholder,
  helperText,
  error,
  disabled = false,
  required = false,
  type = "text",
  fullWidth = true,
  startAdornment,
  endAdornment,
  id: providedId,
}: DsInputProps) {
  const tokens = useDsTokens();
  const autoId = useId();
  const id = providedId ?? autoId;
  const helperId = `${id}-helper`;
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
          {required && (
            <Box
              component="span"
              sx={{ color: tokens.feedback.danger.text, ml: "3px" }}
            >
              *
            </Box>
          )}
        </Box>
      )}

      <OutlinedInput
        id={id}
        type={type}
        value={value}
        defaultValue={defaultValue}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        error={hasError}
        startAdornment={startAdornment}
        endAdornment={endAdornment}
        inputProps={{
          "aria-describedby": helperText || errorMessage ? helperId : undefined,
          "aria-invalid": hasError || undefined,
        }}
        sx={{
          height: 40,
          borderRadius: `${inp.radius}px`,
          backgroundColor: disabled ? inp.disabledBg : inp.bg,
          color: inp.text,
          fontSize: tokens.typography.size.sm,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: hasError ? inp.borderError : inp.border,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: hasError ? inp.borderError : tokens.border.strong,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: hasError ? inp.borderError : inp.borderFocus,
            borderWidth: "2px",
          },
          "& input::placeholder": {
            color: inp.placeholder,
            opacity: 1,
          },
        }}
      />

      {(errorMessage || helperText) && (
        <Box
          id={helperId}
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
