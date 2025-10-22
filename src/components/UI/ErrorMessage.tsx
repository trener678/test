import React from "react";
import { ApiError } from "../../types/auth";

interface ErrorMessageProps {
  error: ApiError | null;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ error }) => {
  if (!error) return null;

  return (
    <div className="error-message">
      <strong>Error:</strong> {error.message} (Code: {error.code})
    </div>
  );
};
