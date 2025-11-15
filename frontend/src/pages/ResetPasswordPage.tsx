import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, useParams, Link } from "react-router-dom";
import { resetPasswordSchema, ResetPasswordInput } from "../schemas";
import { authService } from "../services/authService";
import styles from "./styles/Auth.module.css";

const ResetPasswordPage: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const resetPasswordMutation = useMutation({
    mutationFn: authService.resetPassword,
    onSuccess: () => {
      setServerError(null);
      alert("Password reset successfully! Please login with your new password.");
      navigate("/login");
    },
    onError: (error: any) => {
      setServerError(
        error.response?.data?.message || "Failed to reset password. Please try again."
      );
    },
  });

  const onSubmit = (data: ResetPasswordInput) => {
    if (!token) {
      setServerError("Invalid reset link");
      return;
    }
    setServerError(null);
    resetPasswordMutation.mutate({ ...data, resetToken: token });
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authBox}>
        <h1>Reset Password</h1>

        {serverError && <div className={styles.error}>{serverError}</div>}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.formGroup}>
            <label>New Password</label>
            <input
              type="password"
              placeholder="Enter your new password"
              {...register("newPassword")}
              className={errors.newPassword ? styles.inputError : ""}
            />
            {errors.newPassword && (
              <span className={styles.fieldError}>{errors.newPassword.message}</span>
            )}
          </div>

          <button
            type="submit"
            disabled={resetPasswordMutation.isPending}
            className={styles.submitBtn}
          >
            {resetPasswordMutation.isPending ? "Resetting..." : "Reset Password"}
          </button>
        </form>

        <p className={styles.switchAuth}>
          <Link to="/login">Back to login</Link>
        </p>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
