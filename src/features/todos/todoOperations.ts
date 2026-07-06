import type { Todo } from "./todoSchema";

export const addTodo = (todos: Todo[], todo: Todo): Todo[] => {
  return [...todos, todo];
};

export const toggleTodo = (todos: Todo[], id: string): Todo[] => {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo,
  );
};

export const deleteTodo = (todos: Todo[], id: string): Todo[] => {
  return todos.filter((todo) => todo.id !== id);
};

export const countTodos = (todos: Todo[]) => {
  const completed = todos.filter((todo) => todo.completed).length;
  return {
    total: todos.length,
    completed,
    active: todos.length - completed,
  };
};
