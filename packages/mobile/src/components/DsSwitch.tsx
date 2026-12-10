import React from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { useDsMobileTokens } from "../theme/DsMobileThemeProvider.js";

export interface DsMobileSwitchProps {
  label: string;
  description?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
}

export function DsSwitch({
  label,
  description,
  value,
  onValueChange,
  disabled = false,
}: DsMobileSwitchProps) {
  const tokens = useDsMobileTokens();

  return (
    <Pressable
      disabled={disabled}
      onPress={() => onValueChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      style={[styles.row, { opacity: disabled ? 0.6 : 1 }]}
    >
      <View style={styles.copy}>
        <Text
          style={[
            styles.label,
            { color: tokens.text.primary, fontSize: tokens.typography.size.sm },
          ]}
        >
          {label}
        </Text>
        {description && (
          <Text style={{ color: tokens.text.muted, fontSize: tokens.typography.size.xs }}>
            {description}
          </Text>
        )}
      </View>
      <Switch
        value={value}
        disabled={disabled}
        onValueChange={onValueChange}
        trackColor={{
          false: tokens.border.strong,
          true: tokens.action.primary,
        }}
        thumbColor={tokens.bg.canvas}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 44,
    gap: 12,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  label: {
    fontWeight: "500",
  },
});
