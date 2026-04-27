import { forgotPassword } from "@/actions/auth";
import { AppFooter } from "@/components/app-footer";
import { ThemedView } from "@/components/themed-view";
import { useAppTheme } from "@/context/ThemeContext";
import { useTheme } from "@react-navigation/native";
import { router } from "expo-router";
import { ChevronLeftIcon, LockKeyholeIcon } from "lucide-react-native";
import { useState } from "react";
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
import { SafeAreaView } from "react-native-safe-area-context";

export default function ForgotPasswordScreen() {
  const { colors } = useTheme();
  const { isDarkMode } = useAppTheme();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const onHandleForgotPasswordSent = async () => {
    Keyboard.dismiss();
    setIsLoading(true);

    try {
      const forgetting = await forgotPassword(email);
      if (
        forgetting.message ===
        "Check your email to verify it before resetting your password."
      ) {
        router.replace("/forgotPasswordSuccess");
        setEmail("");
      }
    } catch (error) {
      console.log("error", error);
      alert(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Navigation */}
      <View
        style={[
          styles.navigationContainer,
          { backgroundColor: colors.background },
        ]}
      >
        <TouchableOpacity
          style={{ flexDirection: "row", alignItems: "center" }}
          onPress={() => router.replace("/")}
        >
          <ChevronLeftIcon size={25} color={"red"} />
          <Text
            style={{
              marginLeft: 8,
              fontSize: 18,
              color: colors.text,
              fontWeight: "bold",
            }}
          >
            Login
          </Text>
        </TouchableOpacity>
      </View>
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
                  Forgot Password?
                </Text>
                <Text
                  style={[styles.subTitle, isDarkMode && { color: "grey" }]}
                >
                  Please enter your email address below.
                </Text>

                <TextInput
                  placeholder="Email"
                  placeholderTextColor={isDarkMode ? "#888" : "#aaa"}
                  onChangeText={(value) => setEmail(value)}
                  value={email}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  style={[
                    styles.input,
                    {
                      borderColor: "#ccc",
                      color: isDarkMode ? "#fff" : "#000",
                      backgroundColor: isDarkMode ? "#222" : "#fff",
                    },
                  ]}
                />

                <TouchableOpacity
                  style={[styles.buttonLogin, isLoading && { opacity: 0.5 }]}
                  onPress={onHandleForgotPasswordSent}
                  disabled={isLoading}
                >
                  <Text style={styles.buttonLoginText}>
                    {isLoading ? "Sending..." : "Send"}
                  </Text>
                </TouchableOpacity>
              </ThemedView>

              <Text style={styles.footerText}>Need Help?</Text>
            </ScrollView>

            <AppFooter companyName="My Company" version="1.0.0" />
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  navigationContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    width: "100%",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "flex-start",
    paddingHorizontal: 5,
    paddingTop: 110,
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
  subTitle: {
    fontSize: 15,
    marginBottom: 15,
    textAlign: "center",
  },
  input: {
    borderWidth: 0.7,
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  buttonLogin: {
    backgroundColor: "#E0241C",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonLoginText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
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
