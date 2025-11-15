import { Response } from "express";
import { validationResult } from "express-validator";
import Todo from "../models/Todo";
import { AuthRequest } from "../middleware/errorHandler";

export const createTodo = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const { title, description } = req.body;
    const userId = req.userId;

    const todo = await Todo.create({
      userId,
      title,
      description,
      completed: false,
    });

    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      todo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating todo",
      error: (error as Error).message,
    });
  }
};

export const getTodos = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;

    const todos = await Todo.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: todos.length,
      todos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching todos",
      error: (error as Error).message,
    });
  }
};

export const updateTodo = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const { id } = req.params;
    const { title, description, completed } = req.body;
    const userId = req.userId;

    // Find and verify ownership
    const todo = await Todo.findOne({ _id: id, userId });
    if (!todo) {
      res.status(404).json({
        success: false,
        message: "Todo not found or you do not have permission to update it",
      });
      return;
    }

    // Update fields if provided
    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (completed !== undefined) todo.completed = completed;

    await todo.save();

    res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      todo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating todo",
      error: (error as Error).message,
    });
  }
};

export const deleteTodo = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    // Find and delete
    const todo = await Todo.findOneAndDelete({ _id: id, userId });
    if (!todo) {
      res.status(404).json({
        success: false,
        message: "Todo not found or you do not have permission to delete it",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Todo deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting todo",
      error: (error as Error).message,
    });
  }
};

export const toggleTodoComplete = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const todo = await Todo.findOne({ _id: id, userId });
    if (!todo) {
      res.status(404).json({
        success: false,
        message: "Todo not found or you do not have permission to update it",
      });
      return;
    }

    todo.completed = !todo.completed;
    await todo.save();

    res.status(200).json({
      success: true,
      message: `Todo marked as ${todo.completed ? "completed" : "incomplete"}`,
      todo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error toggling todo status",
      error: (error as Error).message,
    });
  }
};
