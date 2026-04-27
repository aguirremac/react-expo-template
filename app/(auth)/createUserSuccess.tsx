import { AppFooter } from "@/components/app-footer";
import { ThemedView } from "@/components/themed-view";
import { useAppTheme } from "@/context/ThemeContext";
import { useTheme } from "@react-navigation/native";
import { router } from "expo-router";
import { CircleCheckIcon } from "lucide-react-native";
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

export default function CreateUserSuccessScreen() {
  const { colors } = useTheme();
  const { isDarkMode } = useAppTheme();

  const onHandleOk = () => {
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
              <CircleCheckIcon
                size={120}
                color={colors.text}
                style={{ alignSelf: "center" }}
              />
              <Text style={[styles.title, isDarkMode && { color: "#fff" }]}>
                Account Created
              </Text>
              <Text style={[styles.subTitle, isDarkMode && { color: "white" }]}>
                Your account is successfully created
              </Text>

              <View
                style={[
                  styles.cardContent,
                  isDarkMode && styles.cardContentDarkBorder,
                ]}
              >
                <Text
                  style={[
                    { fontSize: 18, textAlign: "center", lineHeight: 26 }, // ⬆️ update here
                    isDarkMode && { color: "white" },
                  ]}
                >
                  We will verify your information and you will receive on your
                  email if your account is `Approved` or `Rejected`
                </Text>
              </View>

              <Text style={[styles.subTitle, isDarkMode && { color: "white" }]}>
                Your account is subject to restriction until your identity is
                verified
              </Text>

              <TouchableOpacity style={styles.buttonOk} onPress={onHandleOk}>
                <Text style={styles.buttonOkText}>Ok</Text>
              </TouchableOpacity>
            </ThemedView>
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
    paddingHorizontal: 10, // slightly more breathing space
    paddingTop: 140, // reduce a bit to balance larger text
    paddingBottom: 40,
  },
  formWrapper: {
    marginTop: 0,
    padding: 24, // slightly bigger padding
    backgroundColor: "transparent",
  },
  title: {
    fontSize: 32, // ⬆️ from 25
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    marginTop: 24,
  },
  subTitle: {
    fontSize: 18, // ⬆️ from 15
    marginBottom: 18,
    textAlign: "center",
    lineHeight: 26, // improves readability
  },
  buttonOk: {
    backgroundColor: "#E0241C",
    padding: 18, // ⬆️ bigger touch area
    borderRadius: 10,
    alignItems: "center",
    marginTop: 24,
  },
  buttonOkText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18, // ⬆️ from 16
  },
  cardContent: {
    borderWidth: 0.2,
    borderRadius: 6,
    borderColor: "grey",
    padding: 24, // ⬆️ more spacing
    marginTop: 18,
    marginBottom: 18,
  },
  cardContentDarkBorder: {
    borderColor: "#fff",
    shadowColor: "#fff",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 3,
  },
});
