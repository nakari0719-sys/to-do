import { describe, expect, it } from "vitest";
import { addTodo, countTodos, deleteTodo, toggleTodo } from "./todoOperations";
import type { Todo } from "./todoSchema";

const task: Todo = { id: "1", title: "Learn React", completed: false };

describe("todo operations", () => {
  it("adds a todo without changing the original array", () => {
    const original: Todo[] = [];
    expect(addTodo(original, task)).toEqual([task]);
    expect(original).toEqual([]);
  });

  it("toggles only the matching todo", () => {
    expect(toggleTodo([task], "1")[0].completed).toBe(true);
    expect(toggleTodo([task], "missing")).toEqual([task]);
  });

  it("deletes only the matching todo", () => {
    expect(deleteTodo([task], "1")).toEqual([]);
    expect(deleteTodo([task], "missing")).toEqual([task]);
  });

  it("counts total, completed, and active todos", () => {
    const completed = { ...task, id: "2", completed: true };
    expect(countTodos([task, completed])).toEqual({
      total: 2,
      completed: 1,
      active: 1,
    });
  });
});
