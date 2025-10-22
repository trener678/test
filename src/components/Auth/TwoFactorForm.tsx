import React, { useState, useRef } from "react";
import { Button } from "../UI/Button";
import { ErrorMessage } from "../UI/ErrorMessage";

interface TwoFactorFormProps {
  onSubmit: (code: string) => void;
  isLoading: boolean;
  error: any;
  email: string;
  onBack: () => void;
}

export const TwoFactorForm: React.FC<TwoFactorFormProps> = ({
  onSubmit,
  isLoading,
  error,
  email,
  onBack,
}) => {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value[0];
    }

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }

    if (newCode.every((digit) => digit !== "") && index === 5) {
      handleSubmit(newCode.join(""));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (fullCode?: string) => {
    onSubmit(fullCode || code.join(""));
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    const newCode = pastedData.split("").slice(0, 6);

    while (newCode.length < 6) {
      newCode.push("");
    }

    setCode(newCode);

    const lastFilledIndex = newCode.findIndex((digit) => digit === "");
    const focusIndex =
      lastFilledIndex === -1 ? 5 : Math.max(0, lastFilledIndex - 1);
    inputsRef.current[focusIndex]?.focus();
  };

  return (
    <div className="auth-container">
      <h2>Two-Factor Authentication</h2>
      <p>Enter the code from the Google Authenticator app</p>
      <p className="email-notice">For: {email}</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="auth-form"
      >
        <div className="two-factor-inputs" onPaste={handlePaste}>
          {code.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              disabled={isLoading}
              className="two-factor-input"
              autoFocus={index === 0}
            />
          ))}
        </div>

        <ErrorMessage error={error} />

        <div className="button-group">
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
            disabled={isLoading}
          >
            Back
          </Button>
          <Button type="submit" disabled={isLoading} loading={isLoading}>
            Verify
          </Button>
        </div>
      </form>

      <div className="test-credentials">
        <h4>Test 2FA codes:</h4>
        <ul>
          <li>
            <strong>123456</strong> - Успешная аутентификация
          </li>
          <li>
            <strong>000000</strong> - Неверный код
          </li>
          <li>
            <strong>999999</strong> - Код устарел
          </li>
        </ul>
      </div>
    </div>
  );
};
