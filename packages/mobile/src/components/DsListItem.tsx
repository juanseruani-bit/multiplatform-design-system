import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useDsMobileTokens } from "../theme/DsMobileThemeProvider.js";

/**
 * Mobile counterpart to web's dense DsTable:
 * stacks primary/secondary metadata with a 44px+ touch target.
 */
export interface DsMobileListItemProps {
  title: string;
  subtitle?: string;
  trailing?: React.ReactNode;
  onPress?: () => void;
}

export function DsListItem({
  title,
  subtitle,
  trailing,
  onPress,
}: DsMobileListItemProps) {
  const tokens = useDsMobileTokens();

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? "button" : undefined}
      style={({ pressed }) => [
        styles.row,
        {
          borderBottomColor: tokens.border.default,
          backgroundColor: pressed ? tokens.bg.surface : tokens.bg.canvas,
        },
      ]}
    >
      <View style={styles.copy}>
        <Text
          style={[
            styles.title,
            { color: tokens.text.primary, fontSize: tokens.typography.size.sm },
          ]}
        >
          {title}
        </Text>
        {subtitle && (
          <Text style={{ color: tokens.text.muted, fontSize: tokens.typography.size.xs }}>
            {subtitle}
          </Text>
        )}
      </View>
      {trailing}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    gap: 12,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontWeight: "600",
  },
});
