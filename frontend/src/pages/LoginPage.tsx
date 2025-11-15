import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { loginSchema, LoginInput } from "../schemas";
import { authService } from "../services/authService";
import { useAuthStore } from "../stores/authStore";
import styles from "./styles/Auth.module.css";

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const setUser = useAuthStore((state) => state.setUser);
  const setToken = useAuthStore((state) => state.setToken);
  const [serverError, setServerError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      console.log("Login successful, data:", data);
      // Store in localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      // Update Zustand store
      setToken(data.token);
      setUser(data.user);
      // Navigate after state is updated
      navigate("/");
    },
    onError: (error: any) => {
      console.error("Login error:", error);
      setServerError(
        error.response?.data?.message || "Login failed. Please try again."
      );
    },
  });

  const onSubmit = (data: LoginInput) => {
    setServerError(null);
    loginMutation.mutate(data);
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authBox}>
        <h1>Login</h1>

        {serverError && <div className={styles.error}>{serverError}</div>}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.formGroup}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              className={errors.email ? styles.inputError : ""}
            />
            {errors.email && (
              <span className={styles.fieldError}>{errors.email.message}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password")}
              className={errors.password ? styles.inputError : ""}
            />
            {errors.password && (
              <span className={styles.fieldError}>{errors.password.message}</span>
            )}
          </div>

          <button
            type="submit"
            disabled={loginMutation.isPending}
            className={styles.submitBtn}
          >
            {loginMutation.isPending ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className={styles.switchAuth}>
          Don't have an account? <Link to="/signup">Sign up here</Link>
        </p>
        <p className={styles.switchAuth}>
          <Link to="/forgot-password">Forgot password?</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
