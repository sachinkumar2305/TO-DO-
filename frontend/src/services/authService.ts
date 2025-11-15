import apiClient from "./apiClient";
import {
  SignupInput,
  LoginInput,
  ForgotPasswordInput,
  ResetPasswordInput,
  AuthResponse,
} from "../schemas";

export const authService = {
  signup: async (data: SignupInput): Promise<AuthResponse> => {
    const response = await apiClient.post("/auth/signup", data);
    return response.data;
  },

  login: async (data: LoginInput): Promise<AuthResponse> => {
    const response = await apiClient.post("/auth/login", data);
    return response.data;
  },

  forgotPassword: async (data: ForgotPasswordInput): Promise<{ success: boolean; message: string; resetToken?: string }> => {
    const response = await apiClient.post("/auth/forgot-password", data);
    return response.data;
  },

  resetPassword: async (data: ResetPasswordInput): Promise<{ success: boolean; message: string }> => {
    const response = await apiClient.post("/auth/reset-password", data);
    return response.data;
  },
};
