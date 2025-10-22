export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  email: string;
  password: string;
  confirmPassword: string;
}

export interface TwoFactorCredentials {
  code: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  token?: string;
  requires2FA?: boolean;
}

export interface ApiError {
  message: string;
  code: string;
  status: number;
}
