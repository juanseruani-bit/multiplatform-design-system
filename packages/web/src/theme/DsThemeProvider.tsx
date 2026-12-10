import React, { createContext, useContext, useMemo } from "react";
import { createTheme, ThemeProvider, type Theme } from "@mui/material/styles";
import {
  createTokens,
  toCssVariables,
  type BrandId,
  type DsTokens,
  type ThemeMode,
} from "@ds/tokens";

const DsTokensContext = createContext<DsTokens>(createTokens());

export function useDsTokens(): DsTokens {
  return useContext(DsTokensContext);
}

export function createMuiThemeFromTokens(tokens: DsTokens): Theme {
  return createTheme({
    palette: {
      mode: tokens.mode,
      primary: {
        main: tokens.action.primary,
        dark: tokens.action.primaryHover,
        contrastText: tokens.action.primaryText,
      },
      error: {
        main: tokens.feedback.danger.solid,
      },
      warning: {
        main: tokens.feedback.warning.solid,
      },
      success: {
        main: tokens.feedback.success.solid,
      },
      info: {
        main: tokens.feedback.info.solid,
      },
      background: {
        default: tokens.bg.canvas,
        paper: tokens.bg.elevated,
      },
      text: {
        primary: tokens.text.primary,
        secondary: tokens.text.secondary,
        disabled: tokens.text.muted,
      },
      divider: tokens.border.default,
    },
    shape: {
      borderRadius: tokens.radii.md,
    },
    typography: {
      fontFamily: tokens.typography.fontFamily.sans,
      button: {
        textTransform: "none",
        fontWeight: 600,
      },
    },
  });
}

export interface DsThemeProviderProps {
  mode?: ThemeMode;
  brand?: BrandId;
  /** When true, scopes CSS variables to a wrapper div instead of :root */
  scoped?: boolean;
  children: React.ReactNode;
}

export function DsThemeProvider({
  mode = "light",
  brand = "indigo",
  scoped = false,
  children,
}: DsThemeProviderProps) {
  const tokens = useMemo(() => createTokens({ mode, brand }), [mode, brand]);
  const muiTheme = useMemo(() => createMuiThemeFromTokens(tokens), [tokens]);
  const cssVars = useMemo(
    () => toCssVariables(tokens) as React.CSSProperties,
    [tokens]
  );

  return (
    <DsTokensContext.Provider value={tokens}>
      <ThemeProvider theme={muiTheme}>
        {scoped ? (
          <div
            style={{
              ...cssVars,
              backgroundColor: tokens.bg.canvas,
              color: tokens.text.primary,
              fontFamily: tokens.typography.fontFamily.sans,
            }}
          >
            {children}
          </div>
        ) : (
          children
        )}
      </ThemeProvider>
    </DsTokensContext.Provider>
  );
}
