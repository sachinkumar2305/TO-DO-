import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createTodoSchema, CreateTodoInput, Todo, updateTodoSchema } from "../schemas";
import { todoService } from "../services/todoService";
import { useAuthStore } from "../stores/authStore";
import { useTodoStore } from "../stores/todoStore";
import styles from "./styles/TodoPage.module.css";

const TodoPage: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const { todos, setTodos } = useTodoStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingData, setEditingData] = useState<Partial<Todo> | null>(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<CreateTodoInput>({
    resolver: zodResolver(createTodoSchema),
  });

  // Fetch todos
  const { isLoading, error } = useQuery({
    queryKey: ["todos"],
    queryFn: todoService.getTodos,
    onSuccess: (data: any) => {
      if (data?.todos) {
        setTodos(data.todos);
      }
    },
    onError: (err: any) => {
      console.error("Failed to fetch todos:", err);
    },
  });

  // Create todo mutation
  const createMutation = useMutation({
    mutationFn: todoService.createTodo,
    onSuccess: (data) => {
      useTodoStore.getState().addTodo(data.todo);
      reset();
    },
  });

  // Update todo mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      todoService.updateTodo(id, data),
    onSuccess: (data) => {
      useTodoStore.getState().updateTodo(data.todo);
      setEditingId(null);
      setEditingData(null);
    },
  });

  // Delete todo mutation
  const deleteMutation = useMutation({
    mutationFn: todoService.deleteTodo,
    onSuccess: (_, variables) => {
      useTodoStore.getState().deleteTodo(variables);
    },
  });

  // Toggle todo mutation
  const toggleMutation = useMutation({
    mutationFn: todoService.toggleTodo,
    onSuccess: (data) => {
      useTodoStore.getState().updateTodo(data.todo);
    },
  });

  const onSubmit = (data: CreateTodoInput) => {
    createMutation.mutate(data);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleEdit = (todo: Todo) => {
    setEditingId(todo._id);
    setEditingData(todo);
  };

  const handleSaveEdit = () => {
    if (editingId && editingData) {
      const updateData = {
        title: editingData.title,
        description: editingData.description,
      };
      updateMutation.mutate({ id: editingId, data: updateData });
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditingData(null);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1>My Todos</h1>
          <div className={styles.userInfo}>
            <span>{user?.firstName} {user?.lastName}</span>
            <button onClick={handleLogout} className={styles.logoutBtn}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.content}>
          {/* Add Todo Form */}
          <section className={styles.addTodoSection}>
            <h2>Add New Todo</h2>
            <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
              <div className={styles.formGroup}>
                <input
                  type="text"
                  placeholder="What needs to be done?"
                  {...register("title")}
                  className={errors.title ? styles.inputError : ""}
                />
                {errors.title && (
                  <span className={styles.fieldError}>{errors.title.message}</span>
                )}
              </div>

              <div className={styles.formGroup}>
                <textarea
                  placeholder="Add description (optional)"
                  {...register("description")}
                  rows={3}
                />
                {errors.description && (
                  <span className={styles.fieldError}>{errors.description.message}</span>
                )}
              </div>

              <button
                type="submit"
                disabled={createMutation.isPending}
                className={styles.addBtn}
              >
                {createMutation.isPending ? "Adding..." : "Add Todo"}
              </button>
            </form>
          </section>

          {/* Todos List */}
          <section className={styles.todosSection}>
            <h2>Your Todos ({todos.length})</h2>

            {isLoading && <p className={styles.loading}>Loading todos...</p>}
            {error && <p className={styles.error}>Failed to load todos</p>}

            {todos.length === 0 && !isLoading ? (
              <p className={styles.emptyMessage}>No todos yet. Add one to get started!</p>
            ) : (
              <div className={styles.todosList}>
                {todos.map((todo) => (
                  <div key={todo._id} className={`${styles.todoItem} ${todo.completed ? styles.completed : ""}`}>
                    {editingId === todo._id ? (
                      <div className={styles.editForm}>
                        <input
                          type="text"
                          value={editingData?.title || ""}
                          onChange={(e) =>
                            setEditingData({
                              ...editingData,
                              title: e.target.value,
                            } as Partial<Todo>)
                          }
                          className={styles.editInput}
                        />
                        <textarea
                          value={editingData?.description || ""}
                          onChange={(e) =>
                            setEditingData({
                              ...editingData,
                              description: e.target.value,
                            } as Partial<Todo>)
                          }
                          rows={2}
                          className={styles.editTextarea}
                        />
                        <div className={styles.editActions}>
                          <button
                            onClick={handleSaveEdit}
                            disabled={updateMutation.isPending}
                            className={styles.saveBtn}
                          >
                            {updateMutation.isPending ? "Saving..." : "Save"}
                          </button>
                          <button
                            onClick={handleCancel}
                            className={styles.cancelBtn}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className={styles.todoContent}>
                          <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleMutation.mutate(todo._id)}
                            className={styles.checkbox}
                          />
                          <div className={styles.todoText}>
                            <h3>{todo.title}</h3>
                            {todo.description && <p>{todo.description}</p>}
                          </div>
                        </div>
                        <div className={styles.actions}>
                          <button
                            onClick={() => handleEdit(todo)}
                            className={styles.editBtn}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteMutation.mutate(todo._id)}
                            disabled={deleteMutation.isPending}
                            className={styles.deleteBtn}
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Stats */}
          {todos.length > 0 && (
            <section className={styles.stats}>
              <div className={styles.statItem}>
                <span>Total: {todos.length}</span>
              </div>
              <div className={styles.statItem}>
                <span>Completed: {todos.filter((t) => t.completed).length}</span>
              </div>
              <div className={styles.statItem}>
                <span>Pending: {todos.filter((t) => !t.completed).length}</span>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
};

export default TodoPage;
