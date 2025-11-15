import { z } from "zod";

// Auth Schemas
export const signupSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const resetPasswordSchema = z.object({
  resetToken: z.string().min(1, "Reset token is required"),
  newPassword: z.string().min(6, "Password must be at least 6 characters"),
});

// User Schema
export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
});

export const authResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  token: z.string(),
  user: userSchema,
});

// Todo Schemas
export const createTodoSchema = z.object({
  title: z.string().min(1, "Title is required").max(100),
  description: z.string().max(500).optional(),
});

export const updateTodoSchema = z.object({
  title: z.string().max(100).optional(),
  description: z.string().max(500).optional(),
  completed: z.boolean().optional(),
});

export const todoSchema = z.object({
  _id: z.string(),
  userId: z.string(),
  title: z.string(),
  description: z.string().optional(),
  completed: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const todosResponseSchema = z.object({
  success: z.boolean(),
  count: z.number(),
  todos: z.array(todoSchema),
});

export const singleTodoResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  todo: todoSchema,
});

// Type exports
export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;
export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;
export type Todo = z.infer<typeof todoSchema>;
export type TodosResponse = z.infer<typeof todosResponseSchema>;
