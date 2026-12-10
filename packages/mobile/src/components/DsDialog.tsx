import React from "react";
import { Modal, StyleSheet, Text, View } from "react-native";
import { useDsMobileTokens } from "../theme/DsMobileThemeProvider.js";
import { DsButton } from "./DsButton.js";

export interface DsMobileDialogProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "default" | "danger";
  onConfirm?: () => void;
}

export function DsDialog({
  visible,
  onClose,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "default",
  onConfirm,
}: DsMobileDialogProps) {
  const tokens = useDsMobileTokens();
  const dlg = tokens.components.dialog;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={[styles.backdrop, { backgroundColor: dlg.overlay }]}>
        <View
          style={[
            styles.sheet,
            {
              backgroundColor: dlg.bg,
              borderColor: dlg.border,
              borderRadius: dlg.radius,
              padding: dlg.padding,
            },
          ]}
        >
          <Text
            style={[
              styles.title,
              { color: tokens.text.primary, fontSize: tokens.typography.size.lg },
            ]}
          >
            {title}
          </Text>
          {description && (
            <Text
              style={[
                styles.description,
                { color: tokens.text.secondary, fontSize: tokens.typography.size.sm },
              ]}
            >
              {description}
            </Text>
          )}
          <View style={styles.actions}>
            <DsButton label={cancelLabel} variant="outlined" size="sm" onPress={onClose} />
            {onConfirm && (
              <DsButton
                label={confirmLabel}
                variant={tone === "danger" ? "danger" : "contained"}
                size="sm"
                onPress={onConfirm}
              />
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  sheet: {
    borderWidth: 1,
    gap: 10,
  },
  title: {
    fontWeight: "600",
  },
  description: {
    lineHeight: 20,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 12,
  },
});
