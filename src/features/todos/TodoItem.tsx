import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon, TrashIcon } from "@radix-ui/react-icons";
import { match } from "ts-pattern";
import type { Messages } from "../../i18n/messages";
import type { Todo } from "./todoSchema";

type Props = {
  todo: Todo;
  text: Messages;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export const TodoItem = ({ todo, text, onToggle, onDelete }: Props) => {
  const titleStyle = match(todo.completed)
    .with(true, () => "text-slate-400 line-through")
    .with(false, () => "text-slate-800")
    .exhaustive();

  return (
    <li className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <Checkbox.Root
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        aria-label={text.toggleTask(todo.title)}
        className="flex size-6 shrink-0 items-center justify-center rounded-md border-2 border-slate-300 text-white outline-none hover:border-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500 data-[state=checked]:border-indigo-600 data-[state=checked]:bg-indigo-600"
      >
        <Checkbox.Indicator>
          <CheckIcon />
        </Checkbox.Indicator>
      </Checkbox.Root>
      <span className={`min-w-0 flex-1 font-medium break-words ${titleStyle}`}>
        {todo.title}
      </span>
      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        aria-label={text.deleteTask(todo.title)}
        className="rounded-lg p-2 text-slate-400 outline-none hover:bg-rose-50 hover:text-rose-600 focus-visible:ring-2 focus-visible:ring-rose-500"
      >
        <TrashIcon className="size-5" />
      </button>
    </li>
  );
};
