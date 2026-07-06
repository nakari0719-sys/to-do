import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("switches between Japanese and English", () => {
    localStorage.setItem(
      "todo-react-learning:todos",
      JSON.stringify([{ id: "1", title: "Study", completed: false }]),
    );
    render(<App />);

    expect(
      screen.getByRole("heading", { name: "今日のTODO" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "ja" }));
    expect(
      screen.getByRole("heading", { name: "今日のTODO" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("radio", { name: "en" }));
    expect(
      screen.getByRole("heading", { name: "Today's TODOs" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("checkbox", { name: "Toggle completion for Study" }),
    ).toBeInTheDocument();
  });
});
