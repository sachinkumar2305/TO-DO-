import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { signupSchema, SignupInput } from "../schemas";
import { authService } from "../services/authService";
import { useAuthStore } from "../stores/authStore";
import styles from "./styles/Auth.module.css";

const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const setUser = useAuthStore((state) => state.setUser);
  const setToken = useAuthStore((state) => state.setToken);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
  });

  const signupMutation = useMutation({
    mutationFn: authService.signup,
    onSuccess: (data) => {
      console.log("Signup successful, data:", data);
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
      console.error("Signup error:", error);
      setServerError(
        error.response?.data?.message || "Signup failed. Please try again."
      );
    },
  });

  const onSubmit = (data: SignupInput) => {
    setServerError(null);
    signupMutation.mutate(data);
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authBox}>
        <h1>Create Account</h1>
        
        {serverError && <div className={styles.error}>{serverError}</div>}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.formGroup}>
            <label>First Name</label>
            <input
              type="text"
              placeholder="Enter your first name"
              {...register("firstName")}
              className={errors.firstName ? styles.inputError : ""}
            />
            {errors.firstName && (
              <span className={styles.fieldError}>{errors.firstName.message}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label>Last Name</label>
            <input
              type="text"
              placeholder="Enter your last name"
              {...register("lastName")}
              className={errors.lastName ? styles.inputError : ""}
            />
            {errors.lastName && (
              <span className={styles.fieldError}>{errors.lastName.message}</span>
            )}
          </div>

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
            disabled={signupMutation.isPending}
            className={styles.submitBtn}
          >
            {signupMutation.isPending ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p className={styles.switchAuth}>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
