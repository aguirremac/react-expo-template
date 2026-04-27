import { useTheme } from "@react-navigation/native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";

interface ThemeToggleProps {
  isShowLogo?: boolean;
  isDark: boolean;
  onToggle: (value: boolean) => void;
}

export function ThemeToggle({
  isShowLogo = true,
  isDark,
  onToggle,
}: ThemeToggleProps) {
  const { dark, colors } = useTheme();
  const router = useRouter();

  return (
    <View
      style={[
        styles.container,
        isShowLogo && styles.showBorderBottomLine,
        dark && { borderBottomColor: "#333" },
      ]}
    >
      {isShowLogo && (
        <View style={styles.logoRow}>
          <Image
            source={
              dark
                ? require("@/logo-dark.svg")
                : require("@/logo-light.svg")
            }
            style={styles.logo}
            contentFit="contain"
            transition={300}
          />
          <TouchableOpacity
            style={[styles.pill, { borderColor: colors.text }]}
            activeOpacity={0.8}
            onPress={() => router.push("/(user)/sites" as never)}
          >
            <Text style={[styles.pillText, { color: colors.text }]}>
              {/* Royal Palms */}
              {/* {site?.name} */}
            </Text>
          </TouchableOpacity>
        </View>
      )}
      <Switch
        value={isDark}
        onValueChange={onToggle}
        trackColor={{ false: "#ccc", true: "#E0241C" }}
        thumbColor="#fff"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    width: "100%",
  },
  showBorderBottomLine: {
    borderBottomColor: "#ccc",
    borderBottomWidth: 0.1,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 120,
    height: 30,
    marginRight: 8,
  },
  pill: {
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: "transparent",
  },
  pillText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});
