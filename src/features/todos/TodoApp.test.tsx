import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { messages } from "../../i18n/messages";
import { TodoApp } from "./TodoApp";

describe("TodoApp", () => {
  it("adds, completes, and deletes a task", () => {
    render(<TodoApp text={messages.en} />);
    fireEvent.change(screen.getByLabelText("New task"), {
      target: { value: "Learn React" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Add" }));

    expect(screen.getByText("Learn React")).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("checkbox", { name: /Toggle completion/ }),
    );
    expect(screen.getByText("Learn React")).toHaveClass("line-through");

    fireEvent.click(screen.getByRole("button", { name: "Delete Learn React" }));
    expect(screen.getByText("No tasks yet")).toBeInTheDocument();
  });

  it("rejects a blank task", () => {
    render(<TodoApp text={messages.en} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a task.");
  });

  it("rejects a task longer than 100 characters", () => {
    render(<TodoApp text={messages.en} />);
    fireEvent.change(screen.getByLabelText("New task"), {
      target: { value: "a".repeat(101) },
    });
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Keep the task within 100 characters.",
    );
  });

  it("shows the current title length", () => {
    render(<TodoApp text={messages.en} />);
    expect(screen.getByText("0 / 100")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("New task"), {
      target: { value: "React" },
    });
    expect(screen.getByText("5 / 100")).toBeInTheDocument();
  });

  it("restores tasks from local storage", () => {
    localStorage.setItem(
      "todo-react-learning:todos",
      JSON.stringify([{ id: "1", title: "Stored task", completed: false }]),
    );

    render(<TodoApp text={messages.en} />);

    expect(screen.getByText("Stored task")).toBeInTheDocument();
  });
});
