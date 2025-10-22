import React, { useState } from "react";
import { SignupCredentials } from "../../types/auth";
import { Input } from "../UI/Input";
import { Button } from "../UI/Button";
import { ErrorMessage } from "../UI/ErrorMessage";

interface SignupFormProps {
  onSubmit: (credentials: SignupCredentials) => void;
  isLoading: boolean;
  error: any;
  onSwitchToLogin: () => void;
}

export const SignupForm: React.FC<SignupFormProps> = ({
  onSubmit,
  isLoading,
  error,
  onSwitchToLogin,
}) => {
  const [credentials, setCredentials] = useState<SignupCredentials>({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(credentials);
  };

  const handleChange = (field: keyof SignupCredentials) => (value: string) => {
    setCredentials((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="auth-container">
      <h2>Create your account</h2>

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

        <Input
          type="password"
          placeholder="Confirm password"
          value={credentials.confirmPassword}
          onChange={handleChange("confirmPassword")}
          required
          disabled={isLoading}
        />

        <ErrorMessage error={error} />

        <Button type="submit" disabled={isLoading} loading={isLoading}>
          Sign up
        </Button>
      </form>

      <div className="auth-switch">
        <p>
          Already have an account?{" "}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="link-button"
          >
            Sign in
          </button>
        </p>
      </div>

      <div className="test-credentials">
        <h4>Test registration:</h4>
        <ul>
          <li>
            <strong>exists@example.com</strong> - Пользователь уже существует
          </li>
          <li>
            <strong>Любой email</strong> с несовпадающими паролями → Ошибка
            валидации
          </li>
        </ul>
      </div>
    </div>
  );
};
