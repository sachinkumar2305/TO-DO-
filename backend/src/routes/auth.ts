import { Router } from "express";
import {
  signup,
  login,
  forgotPassword,
  resetPassword,
} from "../controllers/authController";
import {
  validateSignup,
  validateLogin,
  validateForgotPassword,
  validateResetPassword,
} from "../validators";

const authRouter = Router();

authRouter.post("/signup", validateSignup, signup);
authRouter.post("/login", validateLogin, login);
authRouter.post("/forgot-password", validateForgotPassword, forgotPassword);
authRouter.post("/reset-password", validateResetPassword, resetPassword);

export default authRouter;
