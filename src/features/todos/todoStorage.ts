import type { Todo } from "./todoSchema";
import { todosSchema } from "./todoSchema";

const STORAGE_KEY = "todo-react-learning:todos";

export const loadTodos = (): Todo[] => {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "[]",
    );
    const result = todosSchema.safeParse(value);
    return result.success ? result.data : [];
  } catch {
    return [];
  }
};

export const saveTodos = (todos: Todo[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // Keep the app usable when browser storage is unavailable or full.
  }
};
