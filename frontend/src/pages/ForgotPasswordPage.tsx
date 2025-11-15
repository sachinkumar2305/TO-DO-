import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { forgotPasswordSchema, ForgotPasswordInput } from "../schemas";
import { authService } from "../services/authService";
import styles from "./styles/Auth.module.css";

const ForgotPasswordPage: React.FC = () => {
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const forgotPasswordMutation = useMutation({
    mutationFn: authService.forgotPassword,
    onSuccess: (data) => {
      setServerError(null);
      setSuccessMessage(data.message);
    },
    onError: (error: any) => {
      setSuccessMessage(null);
      setServerError(
        error.response?.data?.message || "Failed to send reset email. Please try again."
      );
    },
  });

  const onSubmit = (data: ForgotPasswordInput) => {
    setServerError(null);
    setSuccessMessage(null);
    forgotPasswordMutation.mutate(data);
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authBox}>
        <h1>Forgot Password</h1>

        {serverError && <div className={styles.error}>{serverError}</div>}
        {successMessage && <div className={styles.success}>{successMessage}</div>}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.formGroup}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email address"
              {...register("email")}
              className={errors.email ? styles.inputError : ""}
            />
            {errors.email && (
              <span className={styles.fieldError}>{errors.email.message}</span>
            )}
          </div>

          <button
            type="submit"
            disabled={forgotPasswordMutation.isPending}
            className={styles.submitBtn}
          >
            {forgotPasswordMutation.isPending ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <p className={styles.switchAuth}>
          Remember your password? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
