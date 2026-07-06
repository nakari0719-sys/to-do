import { useState, type FormEvent } from "react";
import type { Messages } from "../../i18n/messages";

type Props = {
  text: Messages;
  onAdd: (title: string) => void;
};

export function TodoForm({ text, onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError(true);
      return;
    }
    onAdd(trimmedTitle);
    setTitle("");
    setError(false);
  }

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
          placeholder={text.inputPlaceholder}
          aria-invalid={error}
          aria-describedby={error ? "todo-error" : undefined}
          className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />
        <button className="rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white outline-none hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2">
          {text.add}
        </button>
      </div>
      {error && (
        <p
          id="todo-error"
          role="alert"
          className="mt-2 text-sm font-medium text-rose-600"
        >
          {text.emptyError}
        </p>
      )}
    </form>
  );
}
