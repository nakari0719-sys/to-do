import { describe, expect, it, vi } from "vitest";
import { loadTodos, saveTodos } from "./todoStorage";

describe("todo storage", () => {
  it("saves and loads todos", () => {
    const todos = [{ id: "1", title: "Learn React", completed: false }];
    saveTodos(todos);
    expect(loadTodos()).toEqual(todos);
  });

  it("ignores invalid stored data", () => {
    localStorage.setItem("todo-react-learning:todos", '{"invalid":true}');
    expect(loadTodos()).toEqual([]);
  });

  it("returns an empty list when storage cannot be read", () => {
    vi.spyOn(localStorage, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    expect(loadTodos()).toEqual([]);
  });

  it("keeps working when storage cannot be written", () => {
    vi.spyOn(localStorage, "setItem").mockImplementation(() => {
      throw new Error("full");
    });
    expect(() =>
      saveTodos([{ id: "1", title: "Learn React", completed: false }]),
    ).not.toThrow();
  });
});
