import { describe, expect, it } from "vitest";
import { parseTodoTitle } from "./todoValidation";

describe("todo title validation", () => {
  it("trims a valid title", () => {
    expect(parseTodoTitle("  Learn React  ")).toEqual({
      success: true,
      title: "Learn React",
    });
  });

  it("rejects an empty title", () => {
    expect(parseTodoTitle("   ")).toEqual({ success: false, reason: "empty" });
  });

  it("rejects a title over 100 characters", () => {
    expect(parseTodoTitle("a".repeat(101))).toEqual({
      success: false,
      reason: "tooLong",
    });
  });
});
