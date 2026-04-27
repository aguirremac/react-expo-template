import { User } from "@/stores/useAuth";
import { fetchWithAuth } from "@/utils/fetchWithAuth";
import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";

const apiUrl = Constants.expoConfig?.extra?.API_BASE_URL;

type loginResponse = {
  sid: string;
  user: string;
};

type forgotPasswordResponse = {
  message: string;
};

type signUpMessage = {
  message: string;
};

const loginUser = async (data: Record<string, string>) => {
  const response = await fetchWithAuth<loginResponse>(
    `${apiUrl}/api/auth`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    },
    { ignore401: true },
  );
  console.log("response", response);

  if (!response.sid) {
    return null;
  }

  // Save tokens
  await SecureStore.setItemAsync("accessToken", response.sid);
  await SecureStore.setItemAsync("userId", response.user);

  // fetch user info after login
  const user = await getMe();
  return user;
};

const logoutRequest = async () => {
  const userId = await SecureStore.getItemAsync("userId");
  const response = await fetchWithAuth(`${apiUrl}/api/auth/${userId}`, {
    method: "DELETE",
  });
  return response;
};

const getMe = async (clearAuthCallback?: () => void, ignore401 = false) => {
  const userId = await SecureStore.getItemAsync("userId");
  const response = await fetchWithAuth<User>(
    `${apiUrl}/api/users/id/${userId}`,
    { method: "GET" },
    { clearAuthCallback, ignore401 },
  );
  return response;
};

const forgotPassword = async (
  email: string,
): Promise<forgotPasswordResponse> => {
  if (email.trim() === "") {
    return { message: "Email is required for password reset request." };
  }
  const response = await fetchWithAuth<forgotPasswordResponse>(
    `${apiUrl}/api/auth/forget-password`,
    {
      method: "POST",
      body: JSON.stringify({ email }),
    },
    { ignore401: true },
  );
  return response;
};

const signUp = async (
  email: string,
  referralCode: string,
): Promise<signUpMessage> => {
  if (email.trim() === "") {
    return { message: "Email is required." };
  }
  const response = await fetchWithAuth<signUpMessage>(
    `${apiUrl}/api/auth/sign-up`,
    {
      method: "POST",
      body: JSON.stringify({ email, referralCode }),
    },
    { ignore401: true },
  );
  return response;
};

export { forgotPassword, getMe, loginUser, logoutRequest, signUp };
