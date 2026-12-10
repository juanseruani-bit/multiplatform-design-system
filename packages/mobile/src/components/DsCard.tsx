import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useDsMobileTokens } from "../theme/DsMobileThemeProvider.js";

export interface DsMobileCardProps {
  variant?: "outlined" | "subtle";
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function DsCard({
  variant = "outlined",
  title,
  subtitle,
  children,
}: DsMobileCardProps) {
  const tokens = useDsMobileTokens();
  const card = tokens.components.card;

  return (
    <View
      style={[
        styles.container,
        {
          borderRadius: card.radius,
          backgroundColor: variant === "subtle" ? card.subtleBg : card.bg,
          borderColor: card.border,
          padding: card.padding,
        },
      ]}
    >
      {(title || subtitle) && (
        <View style={styles.header}>
          {title && (
            <Text
              style={[
                styles.title,
                { color: tokens.text.primary, fontSize: tokens.typography.size.md },
              ]}
            >
              {title}
            </Text>
          )}
          {subtitle && (
            <Text style={{ color: tokens.text.muted, fontSize: tokens.typography.size.xs }}>
              {subtitle}
            </Text>
          )}
        </View>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    gap: 12,
  },
  header: {
    gap: 2,
  },
  title: {
    fontWeight: "600",
  },
});
