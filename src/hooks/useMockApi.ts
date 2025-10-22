import { useMutation, useQuery } from "@tanstack/react-query";
import {
  LoginCredentials,
  SignupCredentials,
  TwoFactorCredentials,
  AuthResponse,
  ApiError,
} from "../types/auth";

const mockLogin = async (
  credentials: LoginCredentials
): Promise<AuthResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (credentials.email === "error@example.com") {
    throw {
      message: "Internal server error",
      code: "INTERNAL_ERROR",
      status: 500,
    } as ApiError;
  }

  if (credentials.email === "invalid@example.com") {
    throw {
      message: "Invalid email or password",
      code: "INVALID_CREDENTIALS",
      status: 401,
    } as ApiError;
  }

  if (credentials.email === "2fa@example.com") {
    return {
      success: true,
      requires2FA: true,
      message: "Two-factor authentication required",
    };
  }

  if (credentials.email === "locked@example.com") {
    throw {
      message: "Account temporarily locked due to too many failed attempts",
      code: "ACCOUNT_LOCKED",
      status: 423,
    } as ApiError;
  }

  return {
    success: true,
    token: "mock-jwt-token",
    message: "Login successful",
  };
};

const mockSignup = async (
  credentials: SignupCredentials
): Promise<AuthResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (credentials.email === "exists@example.com") {
    throw {
      message: "User already exists",
      code: "USER_EXISTS",
      status: 409,
    } as ApiError;
  }

  if (credentials.password !== credentials.confirmPassword) {
    throw {
      message: "Passwords do not match",
      code: "PASSWORD_MISMATCH",
      status: 400,
    } as ApiError;
  }

  return {
    success: true,
    message: "Registration successful",
  };
};

const mockVerify2FA = async (
  credentials: TwoFactorCredentials
): Promise<AuthResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (credentials.code === "000000") {
    throw {
      message: "Invalid two-factor code",
      code: "INVALID_2FA_CODE",
      status: 401,
    } as ApiError;
  }

  if (credentials.code === "999999") {
    throw {
      message: "Two-factor authentication expired",
      code: "2FA_EXPIRED",
      status: 408,
    } as ApiError;
  }

  return {
    success: true,
    token: "mock-jwt-token-2fa",
    message: "Two-factor authentication successful",
  };
};

export const useMockLogin = () => {
  return useMutation<AuthResponse, ApiError, LoginCredentials>({
    mutationFn: mockLogin,
  });
};

export const useMockSignup = () => {
  return useMutation<AuthResponse, ApiError, SignupCredentials>({
    mutationFn: mockSignup,
  });
};

export const useMockVerify2FA = () => {
  return useMutation<AuthResponse, ApiError, TwoFactorCredentials>({
    mutationFn: mockVerify2FA,
  });
};
