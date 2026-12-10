import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { useDsMobileTokens } from "../theme/DsMobileThemeProvider.js";

export interface DsMobileInputProps {
  label?: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  secureTextEntry?: boolean;
  testID?: string;
}

export function DsInput({
  label,
  value,
  onChangeText,
  placeholder,
  helperText,
  error,
  disabled = false,
  secureTextEntry = false,
  testID,
}: DsMobileInputProps) {
  const tokens = useDsMobileTokens();
  const inp = tokens.components.input;
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? inp.borderError
    : focused
      ? inp.borderFocus
      : inp.border;

  return (
    <View style={styles.wrapper}>
      {label && (
        <Text
          style={[
            styles.label,
            {
              color: disabled ? tokens.text.muted : inp.label,
              fontSize: tokens.typography.size.sm,
            },
          ]}
        >
          {label}
        </Text>
      )}
      <TextInput
        testID={testID}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={inp.placeholder}
        editable={!disabled}
        secureTextEntry={secureTextEntry}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        accessibilityLabel={label}
        style={[
          styles.input,
          {
            minHeight: 44,
            borderRadius: inp.radius,
            backgroundColor: disabled ? inp.disabledBg : inp.bg,
            borderColor,
            borderWidth: focused ? 2 : 1,
            color: inp.text,
            fontSize: tokens.typography.size.sm,
          },
        ]}
      />
      {(error || helperText) && (
        <Text
          style={{
            fontSize: tokens.typography.size.xs,
            color: error ? inp.errorText : inp.helperText,
          }}
        >
          {error ?? helperText}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
    width: "100%",
  },
  label: {
    fontWeight: "500",
  },
  input: {
    paddingHorizontal: 12,
  },
});
