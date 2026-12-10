import React, { createContext, useContext, useMemo } from "react";
import {
  createTokens,
  type BrandId,
  type DsTokens,
  type ThemeMode,
} from "@ds/tokens";

const DsMobileTokensContext = createContext<DsTokens>(createTokens());

export function useDsMobileTokens(): DsTokens {
  return useContext(DsMobileTokensContext);
}

export interface DsMobileThemeProviderProps {
  mode?: ThemeMode;
  brand?: BrandId;
  children: React.ReactNode;
}

export function DsMobileThemeProvider({
  mode = "light",
  brand = "indigo",
  children,
}: DsMobileThemeProviderProps) {
  const tokens = useMemo(() => createTokens({ mode, brand }), [mode, brand]);
  return (
    <DsMobileTokensContext.Provider value={tokens}>
      {children}
    </DsMobileTokensContext.Provider>
  );
}
