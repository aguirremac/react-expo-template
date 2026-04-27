import { ThemedView } from "@/components/themed-view";
import { useAppTheme } from "@/context/ThemeContext";
import { useTheme } from "@react-navigation/native";
import { router } from "expo-router";
import { MailIcon } from "lucide-react-native";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function ForgotPasswordSuccessScreen() {
  const { colors } = useTheme();
  const { isDarkMode } = useAppTheme();

  const onHandleOk = () => {
    // router.replace("/resetPassword");
    router.replace("/");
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
              <MailIcon
                size={100}
                color={colors.text}
                style={{ alignSelf: "center" }}
              />
              <Text style={[styles.title, isDarkMode && { color: "#fff" }]}>
                Email Sent
              </Text>
              <Text style={[styles.subTitle, isDarkMode && { color: "grey" }]}>
                A message is sent to your email address for confirmation of
                password reset
              </Text>

              <TouchableOpacity style={styles.buttonOk} onPress={onHandleOk}>
                <Text style={styles.buttonOkText}>Ok</Text>
              </TouchableOpacity>
            </ThemedView>
          </ScrollView>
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
    paddingTop: 210,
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
  buttonOk: {
    backgroundColor: "#E0241C",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonOkText: {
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
