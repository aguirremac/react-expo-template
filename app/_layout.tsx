import { ThemeProviderWrapper, useAppTheme } from "@/context/ThemeContext";
import { useAuth } from "@/stores/useAuth";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import Constants from "expo-constants";
import { Slot, SplashScreen } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";

export const unstable_settings = {
  initialRouteName: "(auth)",
};

// Custom Dark Theme
const MyDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: "#111723",
    card: "#111723",
    text: "#FFFFFF",
    primary: "#E0241C",
  },
};

// Prevent auto-hide OUTSIDE component (important)
SplashScreen.preventAutoHideAsync();

function RootLayoutContent() {
  const { isDarkMode } = useAppTheme();
  const initAuth = useAuth((s) => s.initAuth);

  const MIN_SPLASH_DURATION = parseInt(
    Constants.expoConfig?.extra?.MIN_SPLASH_DURATION ?? "1500",
  );

  useEffect(() => {
    let isMounted = true;

    const prepareApp = async () => {
      const startTime = Date.now();

      try {
        await initAuth();
      } catch (e) {
        console.warn("Init error:", e);
      }

      const elapsed = Date.now() - startTime;
      const remaining = MIN_SPLASH_DURATION - elapsed;

      if (remaining > 0) {
        await new Promise((resolve) => setTimeout(resolve, remaining));
      }

      if (isMounted) {
        await SplashScreen.hideAsync();
      }
    };

    prepareApp();

    return () => {
      isMounted = false;
    };
  }, [initAuth, MIN_SPLASH_DURATION]);

  return (
    <ThemeProvider value={isDarkMode ? MyDarkTheme : DefaultTheme}>
      <Slot />
      <StatusBar style={isDarkMode ? "light" : "dark"} />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProviderWrapper>
        <RootLayoutContent />
    </ThemeProviderWrapper>
  );
}
