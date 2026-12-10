import React from "react";
import Box from "@mui/material/Box";
import { useDsTokens } from "../theme/DsThemeProvider.js";

export interface DsTableColumn<T> {
  key: string;
  header: string;
  align?: "left" | "right";
  render: (row: T) => React.ReactNode;
}

export interface DsTableProps<T> {
  columns: DsTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  density?: "comfortable" | "compact";
  emptyMessage?: string;
}

export function DsTable<T>({
  columns,
  rows,
  rowKey,
  density = "comfortable",
  emptyMessage = "No records found.",
}: DsTableProps<T>) {
  const tokens = useDsTokens();
  const tbl = tokens.components.table;
  const cellPad = density === "compact" ? "8px 12px" : "12px 16px";

  return (
    <Box
      sx={{
        width: "100%",
        overflowX: "auto",
        borderRadius: `${tokens.radii.lg}px`,
        border: `1px solid ${tbl.border}`,
        backgroundColor: tbl.rowBg,
      }}
    >
      <Box
        component="table"
        sx={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: tokens.typography.size.sm,
        }}
      >
        <Box component="thead" sx={{ backgroundColor: tbl.headerBg }}>
          <Box component="tr">
            {columns.map((col) => (
              <Box
                key={col.key}
                component="th"
                sx={{
                  textAlign: col.align ?? "left",
                  padding: cellPad,
                  fontSize: tokens.typography.size.xs,
                  fontWeight: 600,
                  color: tbl.headerText,
                  borderBottom: `1px solid ${tbl.border}`,
                  whiteSpace: "nowrap",
                }}
              >
                {col.header}
              </Box>
            ))}
          </Box>
        </Box>

        <Box component="tbody">
          {rows.length === 0 ? (
            <Box component="tr">
              <Box
                component="td"
                colSpan={columns.length}
                sx={{
                  padding: "28px 16px",
                  textAlign: "center",
                  color: tokens.text.muted,
                }}
              >
                {emptyMessage}
              </Box>
            </Box>
          ) : (
            rows.map((row) => (
              <Box
                key={rowKey(row)}
                component="tr"
                sx={{
                  backgroundColor: tbl.rowBg,
                  "&:hover": { backgroundColor: tbl.rowHoverBg },
                  "&:not(:last-child) td": {
                    borderBottom: `1px solid ${tbl.border}`,
                  },
                }}
              >
                {columns.map((col) => (
                  <Box
                    key={col.key}
                    component="td"
                    sx={{
                      textAlign: col.align ?? "left",
                      padding: cellPad,
                      color: tokens.text.primary,
                    }}
                  >
                    {col.render(row)}
                  </Box>
                ))}
              </Box>
            ))
          )}
        </Box>
      </Box>
    </Box>
  );
}
