import { useTheme } from "@react-navigation/native";
import React from "react";
import { ActivityIndicator, Modal, StyleSheet, Text, View } from "react-native";

type Props = {
  visible: boolean;
  message?: string;
};

const LoadingModal = ({ visible, message = "Loading..." }: Props) => {
  const { colors } = useTheme();
  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View style={styles.overlay}>
        <View
          style={[styles.container, { backgroundColor: colors.background }]}
        >
          <ActivityIndicator size="large" color={colors.text} />
          <Text style={[styles.text, { color: colors.text }]}>{message}</Text>
        </View>
      </View>
    </Modal>
  );
};

export default LoadingModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: 150,
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  text: {
    marginTop: 10,
    fontSize: 14,
  },
});
