import { describe, expect, it } from "vitest";
import { todoSchema, todosSchema } from "./todoSchema";

describe("todo schema", () => {
  const todo = { id: "1", title: "Learn React", completed: false };

  it("accepts a valid todo", () => {
    expect(todoSchema.parse(todo)).toEqual(todo);
    expect(todosSchema.parse([todo])).toEqual([todo]);
  });

  it("rejects invalid properties", () => {
    expect(todoSchema.safeParse({ ...todo, id: "" }).success).toBe(false);
    expect(todoSchema.safeParse({ ...todo, title: "" }).success).toBe(false);
    expect(
      todoSchema.safeParse({ ...todo, title: "a".repeat(101) }).success,
    ).toBe(false);
    expect(todoSchema.safeParse({ ...todo, completed: "no" }).success).toBe(
      false,
    );
  });
});
