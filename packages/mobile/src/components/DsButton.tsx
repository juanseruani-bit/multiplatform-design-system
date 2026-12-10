import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type ViewStyle,
} from "react-native";
import { useDsMobileTokens } from "../theme/DsMobileThemeProvider.js";

export type DsMobileButtonVariant = "contained" | "outlined" | "ghost" | "danger";
export type DsMobileButtonSize = "sm" | "md" | "lg";

export interface DsMobileButtonProps {
  label: string;
  onPress: () => void;
  variant?: DsMobileButtonVariant;
  size?: DsMobileButtonSize;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  testID?: string;
}

export function DsButton({
  label,
  onPress,
  variant = "contained",
  size = "md",
  loading = false,
  disabled = false,
  fullWidth = false,
  testID,
}: DsMobileButtonProps) {
  const tokens = useDsMobileTokens();
  const btn = tokens.components.button;
  const isDisabled = disabled || loading;

  const getContainerStyle = (pressed: boolean): ViewStyle => {
    const base: ViewStyle = {
      minHeight: btn.minHeightMobile[size],
      paddingHorizontal: btn.paddingX[size],
      borderRadius: btn.radius,
      alignSelf: fullWidth ? "stretch" : "flex-start",
      borderWidth: variant === "outlined" ? 1 : 0,
    };

    if (isDisabled) {
      return {
        ...base,
        backgroundColor: variant === "contained" || variant === "danger" ? btn.disabledBg : "transparent",
        borderColor: tokens.border.subtle,
      };
    }

    switch (variant) {
      case "contained":
        return {
          ...base,
          backgroundColor: pressed ? btn.containedBgActive : btn.containedBg,
        };
      case "outlined":
        return {
          ...base,
          backgroundColor: pressed ? btn.outlinedBgHover : "transparent",
          borderColor: btn.outlinedBorder,
        };
      case "ghost":
        return {
          ...base,
          backgroundColor: pressed ? btn.ghostBgHover : "transparent",
        };
      case "danger":
        return {
          ...base,
          backgroundColor: btn.dangerBg,
          opacity: pressed ? 0.88 : 1,
        };
    }
  };

  const textColor = isDisabled
    ? btn.disabledText
    : variant === "contained"
      ? btn.containedText
      : variant === "danger"
        ? btn.dangerText
        : btn.outlinedText;

  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      hitSlop={4}
      style={({ pressed }) => [styles.base, getContainerStyle(pressed)]}
    >
      {loading && <ActivityIndicator size="small" color={textColor} style={styles.spinner} />}
      <Text
        style={[
          styles.label,
          {
            color: textColor,
            fontSize:
              size === "sm"
                ? tokens.typography.size.xs
                : size === "lg"
                  ? tokens.typography.size.md
                  : tokens.typography.size.sm,
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  spinner: {
    marginRight: 8,
  },
  label: {
    fontWeight: "600",
  },
});
