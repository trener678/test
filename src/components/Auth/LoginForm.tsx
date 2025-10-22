import React, { useState } from "react";
import { LoginCredentials } from "../../types/auth";
import { Input } from "../UI/Input";
import { Button } from "../UI/Button";
import { ErrorMessage } from "../UI/ErrorMessage";

interface LoginFormProps {
  onSubmit: (credentials: LoginCredentials) => void;
  isLoading: boolean;
  error: any;
  onSwitchToSignup: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  isLoading,
  error,
  onSwitchToSignup,
}) => {
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(credentials);
  };

  const handleChange = (field: keyof LoginCredentials) => (value: string) => {
    setCredentials((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="auth-container">
      <h2>Sign in to your account to continue</h2>

      <form onSubmit={handleSubmit} className="auth-form">
        <Input
          type="email"
          placeholder="Email address"
          value={credentials.email}
          onChange={handleChange("email")}
          required
          disabled={isLoading}
        />

        <Input
          type="password"
          placeholder="Password"
          value={credentials.password}
          onChange={handleChange("password")}
          required
          disabled={isLoading}
        />

        <ErrorMessage error={error} />

        <Button type="submit" disabled={isLoading} loading={isLoading}>
          Sign in
        </Button>
      </form>

      <div className="auth-switch">
        <p>
          Don't have an account?{" "}
          <button
            type="button"
            onClick={onSwitchToSignup}
            className="link-button"
          >
            Sign up
          </button>
        </p>
      </div>

      <div className="test-credentials">
        <h4>Test credentials:</h4>
        <ul>
          <li>
            <strong>2fa@example.com</strong> - любой пародь → 2FA экран
          </li>
          <li>
            <strong>error@example.com</strong> - любой пароль → Ошибка сервера
          </li>
          <li>
            <strong>invalid@example.com</strong> - любой пароль → Неверные
            данные
          </li>
          <li>
            <strong>locked@example.com</strong> - любой пароль → Аккаунт
            заблокирован
          </li>
        </ul>
      </div>
    </div>
  );
};
