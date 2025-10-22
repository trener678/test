import React from "react";
import { useAuth } from "../../hooks/useAuth";
import { LoginForm } from "./LoginForm";
import { SignupForm } from "./SignupForm";
import { TwoFactorForm } from "./TwoFactorForm";

export const AuthContainer: React.FC = () => {
  const { currentScreen, setCurrentScreen, email, login, signup, verify2FA } =
    useAuth();

  const renderScreen = () => {
    switch (currentScreen) {
      case "login":
        return (
          <LoginForm
            onSubmit={login.execute}
            isLoading={login.isLoading}
            error={login.error}
            onSwitchToSignup={() => setCurrentScreen("signup")}
          />
        );
      case "signup":
        return (
          <SignupForm
            onSubmit={signup.execute}
            isLoading={signup.isLoading}
            error={signup.error}
            onSwitchToLogin={() => setCurrentScreen("login")}
          />
        );
      case "2fa":
        return (
          <TwoFactorForm
            onSubmit={verify2FA.execute}
            isLoading={verify2FA.isLoading}
            error={verify2FA.error}
            email={email}
            onBack={() => setCurrentScreen("login")}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-logo">
        <h1>figma.com</h1>
        <h2>Test</h2>
      </div>
      {renderScreen()}
    </div>
  );
};
