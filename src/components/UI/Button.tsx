import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "outline";
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  type = "button",
  disabled = false,
  loading = false,
  variant = "primary",
  onClick,
}) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`auth-button ${variant} ${loading ? "loading" : ""}`}
    >
      {loading ? "Loading..." : children}
    </button>
  );
};
