import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useDsMobileTokens } from "../theme/DsMobileThemeProvider.js";

export interface DsMobileTabItem {
  id: string;
  label: string;
}

export interface DsMobileTabsProps {
  items: DsMobileTabItem[];
  value: string;
  onChange: (id: string) => void;
}

export function DsTabs({ items, value, onChange }: DsMobileTabsProps) {
  const tokens = useDsMobileTokens();
  const tabStyle = tokens.components.tabs;

  return (
    <View
      accessibilityRole="tablist"
      style={[styles.bar, { borderBottomColor: tabStyle.border }]}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <Pressable
            key={item.id}
            onPress={() => onChange(item.id)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            style={[
              styles.tab,
              {
                borderBottomColor: active ? tabStyle.indicator : "transparent",
              },
            ]}
          >
            <Text
              style={{
                fontSize: tokens.typography.size.sm,
                fontWeight: active ? "600" : "500",
                color: active ? tabStyle.activeText : tabStyle.inactiveText,
              }}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    borderBottomWidth: 1,
  },
  tab: {
    minHeight: 44,
    paddingHorizontal: 14,
    justifyContent: "center",
    borderBottomWidth: 2,
  },
});
