import { useMemo, useState } from "react";
import { addTodo, countTodos, deleteTodo, toggleTodo } from "./todoOperations";
import type { Todo } from "./types";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);

  return {
    todos,
    counts: useMemo(() => countTodos(todos), [todos]),
    add(title: string) {
      const todo = { id: crypto.randomUUID(), title, completed: false };
      setTodos((current) => addTodo(current, todo));
    },
    toggle(id: string) {
      setTodos((current) => toggleTodo(current, id));
    },
    remove(id: string) {
      setTodos((current) => deleteTodo(current, id));
    },
  };
}
