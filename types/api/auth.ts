export interface SendOtpRequest {
  email: string;
  model?: string;
  platform?: string;
  version?: string;
  os?: string;
  manufacturer?: string;
}

export interface SendOtpResponse {
  secret: string;
}

export interface OtpSignInRequest {
  code: number;
  identifier: string;
  secret: string;
  model?: string;
  platform?: string;
  version?: string;
  os?: string;
  manufacturer?: string;
}

export interface PasswordSignInRequest {
  email: string;
  password: string;
}

export interface SignInResponse {
  token: string;
}
