import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useDsMobileTokens } from "../theme/DsMobileThemeProvider.js";

export type DsMobileAlertTone = "info" | "success" | "warning" | "danger";

export interface DsMobileAlertProps {
  tone?: DsMobileAlertTone;
  title: string;
  description?: string;
  onDismiss?: () => void;
}

export function DsAlert({
  tone = "info",
  title,
  description,
  onDismiss,
}: DsMobileAlertProps) {
  const tokens = useDsMobileTokens();
  const fb = tokens.feedback[tone];

  return (
    <View
      accessibilityRole="alert"
      style={[
        styles.container,
        {
          borderRadius: tokens.radii.md,
          backgroundColor: fb.surface,
          borderColor: fb.border,
        },
      ]}
    >
      <View style={[styles.dot, { backgroundColor: fb.solid }]} />
      <View style={styles.body}>
        <Text style={[styles.title, { color: fb.text, fontSize: tokens.typography.size.sm }]}>
          {title}
        </Text>
        {description && (
          <Text
            style={[
              styles.description,
              { color: tokens.text.secondary, fontSize: tokens.typography.size.xs },
            ]}
          >
            {description}
          </Text>
        )}
      </View>
      {onDismiss && (
        <Pressable
          onPress={onDismiss}
          accessibilityRole="button"
          accessibilityLabel="Dismiss alert"
          hitSlop={8}
        >
          <Text style={[styles.close, { color: fb.text }]}>×</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    padding: 14,
    borderWidth: 1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 5,
  },
  body: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontWeight: "600",
  },
  description: {
    lineHeight: 18,
  },
  close: {
    fontSize: 18,
    lineHeight: 18,
    paddingHorizontal: 4,
  },
});
