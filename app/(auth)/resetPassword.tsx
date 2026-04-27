import { AppFooter } from "@/components/app-footer";
import { ThemedView } from "@/components/themed-view";
import { useAppTheme } from "@/context/ThemeContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTheme } from "@react-navigation/native";
import { router } from "expo-router";
import { LockKeyholeIcon } from "lucide-react-native";
import { useState } from "react";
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

const resetPasswordSchema = z.object({
  newPassword: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
  confirmPassword: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
});

type resetPasswordFormInputs = z.infer<typeof resetPasswordSchema>;

export default function ResetPasswordScreen() {
  const { colors } = useTheme();
  const { isDarkMode } = useAppTheme();
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    control,
    formState: { errors },
    watch,
  } = useForm<resetPasswordFormInputs>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const handlePasswordUpdate = () => {
    console.log(
      "Submitting with:",
      watch("newPassword"),
      watch("confirmPassword"),
    );
    router.replace("/resetPasswordSuccess");
  };

  const handleForgotPassword = () => {
    console.log("Forgot password");
    router.replace("/forgotPassword");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{ flex: 1, backgroundColor: colors.background }}>
          <ScrollView
            contentContainerStyle={[
              styles.scrollContainer,
              { backgroundColor: colors.background },
            ]}
            keyboardShouldPersistTaps="handled"
          >
            <ThemedView style={styles.formWrapper}>
              <LockKeyholeIcon
                size={100}
                color={colors.text}
                style={{ alignSelf: "center" }}
              />
              <Text style={[styles.title, isDarkMode && { color: "#fff" }]}>
                Reset Password
              </Text>

              {/* New Password Field */}
              <Controller
                control={control}
                name="newPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <>
                    <View style={styles.inputContainer}>
                      <TextInput
                        placeholder="New Password"
                        placeholderTextColor={isDarkMode ? "#888" : "#aaa"}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        secureTextEntry={!showNewPassword} // Toggle secure entry
                        style={[
                          styles.input,
                          {
                            borderColor: errors.newPassword ? "red" : "#ccc",
                            color: colors.text, // Use theme colors
                            backgroundColor: isDarkMode ? "#222" : "#fff",
                            paddingRight: 50, // Space for the button
                          },
                        ]}
                      />
                      <TouchableOpacity
                        style={styles.eyeButton}
                        onPress={() => setShowNewPassword(!showNewPassword)}
                      >
                        <Text
                          style={{
                            color: isDarkMode ? "#888" : "#666",
                            fontWeight: "600",
                          }}
                        >
                          {showNewPassword ? "Hide" : "Show"}
                        </Text>
                      </TouchableOpacity>
                    </View>
                    {errors.newPassword && (
                      <Text style={styles.errorText}>
                        {errors.newPassword.message}
                      </Text>
                    )}
                  </>
                )}
              />

              {/* Confirm Password Field */}
              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <>
                    <View style={styles.inputContainer}>
                      <TextInput
                        placeholder="Confirm Password"
                        placeholderTextColor={isDarkMode ? "#888" : "#aaa"}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        secureTextEntry={!showConfirmPassword} // Toggle secure entry
                        style={[
                          styles.input,
                          {
                            borderColor: errors.confirmPassword
                              ? "red"
                              : "#ccc",
                            color: colors.text, // Use theme colors
                            backgroundColor: isDarkMode ? "#222" : "#fff",
                            paddingRight: 50, // Space for the button
                          },
                        ]}
                      />
                      <TouchableOpacity
                        style={styles.eyeButton}
                        onPress={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                      >
                        <Text
                          style={{
                            color: isDarkMode ? "#888" : "#666",
                            fontWeight: "600",
                          }}
                        >
                          {showConfirmPassword ? "Hide" : "Show"}
                        </Text>
                      </TouchableOpacity>
                    </View>
                    {errors.confirmPassword && (
                      <Text style={styles.errorText}>
                        {errors.confirmPassword.message}
                      </Text>
                    )}
                  </>
                )}
              />

              <TouchableOpacity
                style={styles.button}
                onPress={handlePasswordUpdate}
              >
                <Text style={styles.buttonText}>Update</Text>
              </TouchableOpacity>
            </ThemedView>

            <View style={styles.accountLinksContainer}>
              <TouchableOpacity
                onPress={() => console.log("Create New Account pressed")}
              >
                <Text
                  style={[styles.forgotText, isDarkMode && styles.titleDark]}
                >
                  Create New Account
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

          <AppFooter companyName="My Company" version="1.0.0" />
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "flex-start",
    paddingHorizontal: 5,
    paddingTop: 200,
    paddingBottom: 40,
  },
  formWrapper: {
    marginTop: 0,
    padding: 20,
    backgroundColor: "transparent",
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    marginTop: 20,
  },
  inputContainer: {
    position: "relative",
    width: "100%",
    justifyContent: "center",
  },
  input: {
    borderWidth: 1,
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  eyeButton: {
    position: "absolute",
    right: 15,
    top: 15, // Align vertically with your input padding
    height: 30,
    justifyContent: "center",
  },
  errorText: {
    color: "red",
    marginBottom: 4,
  },
  button: {
    backgroundColor: "#E0241C",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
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
  forgotText: {
    marginTop: 5,
    textAlign: "center",
    marginVertical: 10,
    textDecorationLine: "none",
    fontSize: 14,
    color: "black",
  },
  titleDark: {
    color: "#fff",
  },
});
