import apiClient from "./apiClient";
import {
  CreateTodoInput,
  UpdateTodoInput,
  TodosResponse,
  singleTodoResponseSchema,
} from "../schemas";

export const todoService = {
  createTodo: async (data: CreateTodoInput) => {
    const response = await apiClient.post("/todos", data);
    return response.data;
  },

  getTodos: async (): Promise<TodosResponse> => {
    const response = await apiClient.get("/todos");
    return response.data;
  },

  updateTodo: async (id: string, data: UpdateTodoInput) => {
    const response = await apiClient.put(`/todos/${id}`, data);
    return response.data;
  },

  deleteTodo: async (id: string): Promise<{ success: boolean; message: string }> => {
    const response = await apiClient.delete(`/todos/${id}`);
    return response.data;
  },

  toggleTodo: async (id: string) => {
    const response = await apiClient.patch(`/todos/${id}/toggle`);
    return response.data;
  },
};
