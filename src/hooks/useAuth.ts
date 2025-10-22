import { useState } from "react";
import { useMockLogin, useMockSignup, useMockVerify2FA } from "./useMockApi";

export type AuthScreen = "login" | "signup" | "2fa";

export const useAuth = () => {
  const [currentScreen, setCurrentScreen] = useState<AuthScreen>("login");
  const [email, setEmail] = useState("");

  const loginMutation = useMockLogin();
  const signupMutation = useMockSignup();
  const verify2FAMutation = useMockVerify2FA();

  const handleLogin = async (credentials: {
    email: string;
    password: string;
  }) => {
    setEmail(credentials.email);
    const result = await loginMutation.mutateAsync(credentials);
    if (result.requires2FA) {
      setCurrentScreen("2fa");
    }
    return result;
  };

  const handleSignup = async (credentials: {
    email: string;
    password: string;
    confirmPassword: string;
  }) => {
    setEmail(credentials.email);
    return await signupMutation.mutateAsync(credentials);
  };

  const handle2FA = async (code: string) => {
    return await verify2FAMutation.mutateAsync({ code });
  };

  return {
    currentScreen,
    setCurrentScreen,
    email,
    login: {
      execute: handleLogin,
      isLoading: loginMutation.isPending,
      error: loginMutation.error,
    },
    signup: {
      execute: handleSignup,
      isLoading: signupMutation.isPending,
      error: signupMutation.error,
    },
    verify2FA: {
      execute: handle2FA,
      isLoading: verify2FAMutation.isPending,
      error: verify2FAMutation.error,
    },
  };
};
