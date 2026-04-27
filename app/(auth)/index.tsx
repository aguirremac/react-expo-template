import { AppFooter } from "@/components/app-footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { ThemedView } from "@/components/themed-view";
import { useAppTheme } from "@/context/ThemeContext";
import { useAuth } from "@/stores/useAuth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTheme } from "@react-navigation/native";
import Constants from "expo-constants";
import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";
import * as z from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
});

type LoginFormInputs = z.infer<typeof loginSchema>;

export default function LoginScreen() {
  const { colors } = useTheme();
  const { isDarkMode, toggleTheme } = useAppTheme();
  const [showPassword, setShowPassword] = useState(false);
  const {
    control,
    formState: { errors },
    watch,
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
  });
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const appName = Constants.expoConfig?.extra?.APP || "N/A";
  const appVersion = Constants.expoConfig?.extra?.APP_VERSION;

  const handleLogin = async () => {
    try {
      setIsLoading(true);
      Keyboard.dismiss();
      await login({
        email: watch("email"),
        password: watch("password"),
        isMobile: true,
        type: appName,
      });
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    console.log("Forgot password");
    router.replace("/forgotPassword");
  };

  const handleCreateAccount = () => {
    console.log("Create account");
    router.push("/createUser");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{ flex: 1, backgroundColor: colors.background }}>
          <View style={styles.toggleContainer}>
            <ThemeToggle
              isShowLogo={false}
              isDark={isDarkMode}
              onToggle={toggleTheme} // This now calls the global toggle!
            />
          </View>
          <ScrollView
            contentContainerStyle={[
              styles.scrollContainer,
              { backgroundColor: colors.background },
            ]}
            keyboardShouldPersistTaps="handled"
          >
            <ThemedView style={styles.formWrapper}>
              <Image
                source={
                  isDarkMode
                    ? require("@/assets/images/icon.png")
                    : require("@/assets/images/icon.png")
                }
                style={styles.logo}
                contentFit="contain"
              />

              <Text style={[styles.title, isDarkMode && styles.titleDark]}>
                Login with your account
              </Text>

              {/* Email Field */}
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <>
                    <TextInput
                      placeholder="Email"
                      placeholderTextColor={isDarkMode ? "#888" : "#aaa"}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      style={[
                        styles.input,
                        {
                          borderColor: errors.email ? "red" : "#ccc",
                          color: isDarkMode ? "#fff" : "#000",
                          backgroundColor: isDarkMode
                            ? colors.background
                            : "#fff",
                        },
                      ]}
                    />
                    {errors.email && (
                      <Text style={styles.errorText}>
                        {errors.email.message}
                      </Text>
                    )}
                  </>
                )}
              />

              {/* Password Field */}
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <>
                    <View style={styles.inputContainer}>
                      <TextInput
                        placeholder="Password"
                        placeholderTextColor={isDarkMode ? "#888" : "#aaa"}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        secureTextEntry={!showPassword} // Toggle secure entry
                        style={[
                          styles.input,
                          {
                            borderColor: errors.password ? "red" : "#ccc",
                            color: isDarkMode ? "#fff" : "#000",
                            backgroundColor: isDarkMode
                              ? colors.background
                              : "#fff",
                            paddingRight: 50, // Space for the button
                          },
                        ]}
                      />
                      <TouchableOpacity
                        style={styles.eyeButton}
                        onPress={() => setShowPassword(!showPassword)}
                      >
                        <Text
                          style={{
                            color: isDarkMode ? "#888" : "#666",
                            fontWeight: "600",
                          }}
                        >
                          {showPassword ? "Hide" : "Show"}
                        </Text>
                      </TouchableOpacity>
                    </View>
                    {errors.password && (
                      <Text style={styles.errorText}>
                        {errors.password.message}
                      </Text>
                    )}
                  </>
                )}
              />

              <TouchableOpacity
                style={[styles.button, isLoading && { opacity: 0.5 }]}
                onPress={handleLogin}
                disabled={isLoading}
              >
                <Text style={styles.buttonText}>
                  {isLoading ? "Logging in..." : "Login"}
                </Text>
              </TouchableOpacity>
            </ThemedView>
            <View style={styles.accountLinksContainer}>
              <TouchableOpacity onPress={handleCreateAccount}>
                <Text
                  style={[styles.forgotText, isDarkMode && styles.titleDark]}
                >
                  Sign Up
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleForgotPassword()}>
                <Text
                  style={[styles.forgotText, isDarkMode && styles.titleDark]}
                >
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.footerText}>Need Help?</Text>
          </ScrollView>

          <AppFooter companyName="My Company" version={appVersion} />
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
    marginTop: 20,
  },
  button: {
    backgroundColor: "#E0241C",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  errorText: {
    color: "red",
    marginBottom: 4,
  },
  titleDark: {
    color: "#fff",
  },
  formWrapper: {
    marginTop: 0,
    padding: 20,
    backgroundColor: "transparent",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 5,
    paddingTop: 150,
    paddingBottom: 40,
  },
  logo: {
    width: "85%",
    aspectRatio: 3.4, // remove height, use aspectRatio instead
    alignSelf: "center",
    marginBottom: 10,
  },
  forgotText: {
    marginTop: 5,
    textAlign: "center",
    marginVertical: 10,
    textDecorationLine: "none",
    fontSize: 15,
    color: "black",
    fontWeight: "500",
  },
  toggleContainer: {
    position: "absolute", // Makes it float
    top: Platform.OS === "ios" ? 50 : 20, // Adjusts for the status bar
    right: 10,
    zIndex: 10, // Ensures it stays above other elements
  },
  inputContainer: {
    position: "relative",
    width: "100%",
    justifyContent: "center",
  },
  eyeButton: {
    position: "absolute",
    right: 15,
    top: 15,
    height: 30,
    justifyContent: "center",
  },
  input: {
    borderWidth: 1,
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  accountLinksContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 20,
  },
  footerText: {
    flex: 1,
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 150,
    color: "red",
  },
});
