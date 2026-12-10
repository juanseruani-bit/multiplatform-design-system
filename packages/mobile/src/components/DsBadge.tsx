import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useDsMobileTokens } from "../theme/DsMobileThemeProvider.js";

export type DsMobileBadgeTone =
  | "neutral"
  | "brand"
  | "success"
  | "warning"
  | "danger"
  | "info";

export interface DsMobileBadgeProps {
  label: string;
  tone?: DsMobileBadgeTone;
  variant?: "soft" | "solid" | "outlined";
  dot?: boolean;
}

export function DsBadge({
  label,
  tone = "neutral",
  variant = "soft",
  dot = false,
}: DsMobileBadgeProps) {
  const tokens = useDsMobileTokens();

  const palette =
    tone === "neutral"
      ? {
          surface: tokens.bg.subtle,
          border: tokens.border.strong,
          text: tokens.text.secondary,
          solid: tokens.text.primary,
          onSolid: tokens.text.inverse,
        }
      : tone === "brand"
        ? {
            surface: tokens.action.secondaryBg,
            border: tokens.action.primary,
            text: tokens.action.secondaryText,
            solid: tokens.action.primary,
            onSolid: tokens.action.primaryText,
          }
        : tokens.feedback[tone];

  return (
    <View
      style={[
        styles.pill,
        {
          borderRadius: tokens.components.badge.radius,
          paddingHorizontal: tokens.components.badge.paddingX,
          paddingVertical: tokens.components.badge.paddingY,
          backgroundColor:
            variant === "solid"
              ? palette.solid
              : variant === "soft"
                ? palette.surface
                : "transparent",
          borderWidth: variant === "solid" ? 0 : 1,
          borderColor: palette.border,
        },
      ]}
    >
      {dot && (
        <View
          style={[
            styles.dot,
            { backgroundColor: variant === "solid" ? palette.onSolid : palette.solid },
          ]}
        />
      )}
      <Text
        style={[
          styles.text,
          {
            fontSize: tokens.typography.size.xs,
            color: variant === "solid" ? palette.onSolid : palette.text,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  text: {
    fontWeight: "600",
  },
});
