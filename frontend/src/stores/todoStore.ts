import { create } from "zustand";
import { Todo } from "../schemas";

export interface TodoStore {
  todos: Todo[];
  isLoading: boolean;
  error: string | null;
  
  setTodos: (todos: Todo[]) => void;
  addTodo: (todo: Todo) => void;
  updateTodo: (todo: Todo) => void;
  deleteTodo: (id: string) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clear: () => void;
}

export const useTodoStore = create<TodoStore>((set) => ({
  todos: [],
  isLoading: false,
  error: null,

  setTodos: (todos) => set({ todos }),
  
  addTodo: (todo) => 
    set((state) => ({ todos: [todo, ...state.todos] })),
  
  updateTodo: (updatedTodo) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo._id === updatedTodo._id ? updatedTodo : todo
      ),
    })),
  
  deleteTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((todo) => todo._id !== id),
    })),
  
  setIsLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  
  clear: () => set({ todos: [], error: null }),
}));
