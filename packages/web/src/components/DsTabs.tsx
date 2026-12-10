import React from "react";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { useDsTokens } from "../theme/DsThemeProvider.js";

export interface DsTabItem {
  id: string;
  label: string;
  badge?: string;
  disabled?: boolean;
}

export interface DsTabsProps {
  items: DsTabItem[];
  value: string;
  onChange: (id: string) => void;
}

export function DsTabs({ items, value, onChange }: DsTabsProps) {
  const tokens = useDsTokens();
  const tabStyle = tokens.components.tabs;

  return (
    <Tabs
      value={value}
      onChange={(_, next) => onChange(String(next))}
      sx={{
        minHeight: 40,
        borderBottom: `1px solid ${tabStyle.border}`,
        "& .MuiTabs-indicator": {
          backgroundColor: tabStyle.indicator,
          height: 2,
        },
      }}
    >
      {items.map((item) => (
        <Tab
          key={item.id}
          value={item.id}
          disabled={item.disabled}
          label={
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <span>{item.label}</span>
              {item.badge && (
                <Box
                  component="span"
                  sx={{
                    fontSize: 11,
                    fontWeight: 600,
                    px: "6px",
                    py: "1px",
                    borderRadius: "999px",
                    backgroundColor: tokens.bg.subtle,
                    color: tokens.text.secondary,
                  }}
                >
                  {item.badge}
                </Box>
              )}
            </Box>
          }
          sx={{
            minHeight: 40,
            py: "8px",
            px: "14px",
            textTransform: "none",
            fontSize: tokens.typography.size.sm,
            fontWeight: 500,
            color: tabStyle.inactiveText,
            "&.Mui-selected": {
              color: tabStyle.activeText,
              fontWeight: 600,
            },
          }}
        />
      ))}
    </Tabs>
  );
}
