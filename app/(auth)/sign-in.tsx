import { AuthView } from "@clerk/expo/native";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { BackHandler } from "react-native";

export default function SignInScreen() {
  // Block the Android back button on the sign-in screen.
  // This prevents navigating back to stale UserProfileView sub-screens
  // (e.g. Support, Security) that remain in the back-stack after sign-out.
  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener("hardwareBackPress", () => true);
      return () => sub.remove();
    }, []),
  );

  return <AuthView mode="signIn" isDismissable />;
}
