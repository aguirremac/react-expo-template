import { useAuth } from "@/stores/useAuth";
import { Redirect, Stack } from "expo-router";

export default function AuthLayout() {
  const user = useAuth((s) => s.user);
  const isAuthLoading = useAuth((s) => s.isAuthLoading);

  if (isAuthLoading) return null;

  if (user) {
    return <Redirect href="/(user)" />;
  }
  return <Stack screenOptions={{ headerShown: false }} />;
}
