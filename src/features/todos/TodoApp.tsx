import type { Messages } from "../../i18n/messages";
import { TodoForm } from "./TodoForm";
import { TodoItem } from "./TodoItem";
import { TodoStats } from "./TodoStats";
import { useTodos } from "./useTodos";

export const TodoApp = ({ text }: { text: Messages }) => {
  const { todos, counts, add, toggle, remove } = useTodos();

  return (
    <>
      <TodoForm text={text} onAdd={add} />
      <TodoStats text={text} counts={counts} />
      {todos.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-300 px-6 py-12 text-center">
          <h2 className="text-lg font-bold text-slate-700">
            {text.emptyTitle}
          </h2>
          <p className="mt-2 text-sm text-slate-500">{text.emptyDescription}</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              text={text}
              onToggle={toggle}
              onDelete={remove}
            />
          ))}
        </ul>
      )}
    </>
  );
};
