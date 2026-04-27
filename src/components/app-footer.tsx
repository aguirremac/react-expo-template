import { useAppTheme } from "@/context/ThemeContext";
import { useTheme } from "@react-navigation/native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type AppFooterProps = {
  companyName?: string;
  showVersion?: boolean;
  version?: string;
};

export const AppFooter: React.FC<AppFooterProps> = ({
  companyName = "iService M&E",
  showVersion = true,
  version = "1.0.0",
}) => {
  const { colors } = useTheme();
  const { isDarkMode } = useAppTheme();

  return (
    <View
      style={[
        styles.container,
        { borderTopColor: isDarkMode ? "#333" : "#e5e5e5" },
      ]}
    >
      <Text style={[styles.text, { color: colors.text }]}>
        © {new Date().getFullYear()} {" Powered by"} {companyName}{" "}
        {showVersion && `v${version}`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: "center",
    marginTop: 10,
    paddingBottom: 30,
  },
  text: {
    fontSize: 13,
    marginBottom: 6,
  },
  versionText: {
    fontSize: 12,
    opacity: 0.6,
  },
});
