import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@react-navigation/native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  title?: string;
  message?: string;
  icon?: keyof typeof Ionicons.glyphMap;
};

const PageStatus = ({
  title = "Coming Soon",
  message = "This module is still under development.",
  icon = "construct-outline",
}: Props) => {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={70} color="#f59e0b" />

      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

export default PageStatus;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  title: {
    marginTop: 16,
    fontSize: 22,
    fontWeight: "700",
  },
  message: {
    marginTop: 8,
    fontSize: 14,
    textAlign: "center",
    color: "#666",
  },
});
