import { Router } from "express";
import {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
  toggleTodoComplete,
} from "../controllers/todoController";
import authMiddleware from "../middleware/auth";
import {
  validateCreateTodo,
  validateUpdateTodo,
  validateTodoId,
} from "../validators";

const todoRouter = Router();

// All routes require authentication
todoRouter.use(authMiddleware);

todoRouter.post("/", validateCreateTodo, createTodo);
todoRouter.get("/", getTodos);
todoRouter.put("/:id", validateUpdateTodo, updateTodo);
todoRouter.delete("/:id", validateTodoId, deleteTodo);
todoRouter.patch("/:id/toggle", validateTodoId, toggleTodoComplete);

export default todoRouter;
