import React, { createContext, useContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";

// ── Design Tokens ─────────────────────────────────────────────────────────────
// Change colors here once → updates every component in the app.

const LIGHT_TOKENS = {
  inputBg: "#F9FAFB",
  inputBorder: "#E5E7EB",
  placeholderColor: "#9CA3AF",
  sectionTitle: "#111827",
  cardBg: "#FFFFFF",
  divider: "#F3F4F6",
  subtitleColor: "#6B7280",
  labelColor: "#374151",
};

const DARK_TOKENS = {
  inputBg: "#1E293B",
  inputBorder: "#334155",
  placeholderColor: "#64748B",
  sectionTitle: "#F1F5F9",
  cardBg: "#0F172A",
  divider: "#1E293B",
  subtitleColor: "#94A3B8",
  labelColor: "#CBD5E1",
};

export type ThemeTokens = typeof LIGHT_TOKENS;

// ── Context ───────────────────────────────────────────────────────────────────
const ThemeContext = createContext({
  isDarkMode: false,
  toggleTheme: () => {},
  themeColors: LIGHT_TOKENS as ThemeTokens,
});

// ── Provider ──────────────────────────────────────────────────────────────────
export const ThemeProviderWrapper = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const systemScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemScheme === "dark");

  useEffect(() => {
    setIsDarkMode(systemScheme === "dark");
  }, [systemScheme]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  const themeColors: ThemeTokens = isDarkMode ? DARK_TOKENS : LIGHT_TOKENS;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, themeColors }}>
      {children}
    </ThemeContext.Provider>
  );
};

// ── Hook ──────────────────────────────────────────────────────────────────────
export const useAppTheme = () => useContext(ThemeContext);
