import { signUp } from "@/actions/auth";
import { AppFooter } from "@/components/app-footer";
import { ThemedView } from "@/components/themed-view";
import { useAppTheme } from "@/context/ThemeContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigation, useTheme } from "@react-navigation/native";
import { router } from "expo-router";
import { ChevronLeftIcon, CircleUserRoundIcon } from "lucide-react-native";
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
import { SafeAreaView } from "react-native-safe-area-context";
import * as z from "zod";

const createUserSchema = z.object({
  // firstName: z.string().min(1, {
  //   message: "First name is required.",
  // }),
  // lastName: z.string().min(1, {
  //   message: "Last name is required.",
  // }),
  // companyName: z.string().min(1, {
  //   message: "Company name is required.",
  // }),
  // countryCode: z.string().min(1, {
  //   message: "Country code is required.",
  // }),
  // phoneNumber: z.string().min(1, {
  //   message: "Phone number is required.",
  // }),
  email: z.string().min(1, {
    message: "Email is required.",
  }),
});

type CreateUserFormInputs = z.infer<typeof createUserSchema>;

export default function CreateUserScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const { isDarkMode } = useAppTheme();
  const [isLoading, setIsLoading] = useState(false);
  const {
    control,
    formState: { errors },
    watch,
    reset,
  } = useForm<CreateUserFormInputs>({
    resolver: zodResolver(createUserSchema),
  });

  const handleCreateAccount = async () => {
    Keyboard.dismiss();
    setIsLoading(true);

    try {
      const email = watch("email");
      const referralCode = "";
      const signup = await signUp(email, referralCode);
      console.log("signup", signup);

      if (signup.message) {
        router.replace("/createUserSuccess");
        reset();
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
          onPress={() => navigation.goBack()}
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
            Personal Information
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
                <CircleUserRoundIcon
                  size={120}
                  color={colors.text}
                  style={[
                    styles.mainIcon,
                    { shadowColor: isDarkMode ? "#fff" : "#000" },
                  ]}
                />

                <Text style={[styles.title, isDarkMode && styles.titleDark]}>
                  Personal Information
                </Text>

                <Controller
                  control={control}
                  name="email"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <>
                      <Text
                        style={[
                          styles.label,
                          { color: isDarkMode ? "#ccc" : "#444" },
                        ]}
                      >
                        Email
                        <Text style={{ color: "red" }}> *</Text>:
                      </Text>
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
                            backgroundColor: colors.background,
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
              </ThemedView>

              <TouchableOpacity
                style={[
                  styles.buttonCreateAccount,
                  isLoading && { opacity: 0.5 },
                ]}
                onPress={handleCreateAccount}
                disabled={isLoading}
              >
                <Text style={styles.buttonTextCreateAccount}>
                  {isLoading ? "Signing up..." : "Sign Up"}
                  {/* {isLoading ? "Creating Account..." : "Create Account"} */}
                </Text>
              </TouchableOpacity>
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
    justifyContent: "center",
    paddingHorizontal: 5,
    paddingTop: 10,
    paddingBottom: 100,
  },
  formWrapper: {
    marginTop: 0,
    padding: 20,
    backgroundColor: "transparent",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "left",
    marginTop: 20,
  },
  titleDark: {
    color: "#fff",
  },
  input: {
    borderWidth: 1,
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  errorText: {
    color: "red",
    marginBottom: 6,
    fontSize: 14,
  },
  buttonCreateAccount: {
    backgroundColor: "#E0241C",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 40,
    marginHorizontal: 20,
  },
  buttonTextCreateAccount: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  mainIcon: {
    alignSelf: "center",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    elevation: 8,
  },
  label: {
    fontSize: 18,
    marginBottom: 8,
    fontWeight: "500",
    marginHorizontal: 5,
  },
});
