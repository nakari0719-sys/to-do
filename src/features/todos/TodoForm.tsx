import { useState, type FormEvent } from "react";
import type { Messages } from "../../i18n/messages";
import { MAX_TODO_TITLE_LENGTH } from "./todoSchema";
import { parseTodoTitle } from "./todoValidation";

type Props = {
  text: Messages;
  onAdd: (title: string) => void;
};

export const TodoForm = ({ text, onAdd }: Props) => {
  const [title, setTitle] = useState("");
  const [error, setError] = useState<"empty" | "tooLong" | null>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const result = parseTodoTitle(title);
    if (!result.success) {
      setError(result.reason);
      return;
    }
    onAdd(result.title);
    setTitle("");
    setError(null);
  };

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
    >
      <label
        htmlFor="new-todo"
        className="mb-2 block text-sm font-bold text-slate-700"
      >
        {text.inputLabel}
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="new-todo"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={MAX_TODO_TITLE_LENGTH}
          placeholder={text.inputPlaceholder}
          aria-invalid={error !== null}
          aria-describedby={error ? "todo-error todo-count" : "todo-count"}
          className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />
        <button className="rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white outline-none hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2">
          {text.add}
        </button>
      </div>
      <div className="mt-2 flex min-h-5 items-start justify-between gap-3">
        {error && (
          <p
            id="todo-error"
            role="alert"
            className="text-sm font-medium text-rose-600"
          >
            {error === "empty" ? text.emptyError : text.tooLongError}
          </p>
        )}
        <output
          id="todo-count"
          htmlFor="new-todo"
          className="ml-auto text-xs font-medium text-slate-400"
        >
          {title.length} / {MAX_TODO_TITLE_LENGTH}
        </output>
      </div>
    </form>
  );
};
