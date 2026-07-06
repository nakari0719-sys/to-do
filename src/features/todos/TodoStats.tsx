import type { Messages } from "../../i18n/messages";

type Props = {
  text: Messages;
  counts: { total: number; completed: number; active: number };
};

export const TodoStats = ({ text, counts }: Props) => {
  const items = [
    [text.total, counts.total],
    [text.completed, counts.completed],
    [text.active, counts.active],
  ] as const;

  return (
    <dl className="my-5 grid grid-cols-3 gap-2">
      {items.map(([label, count]) => (
        <div
          key={label}
          className="rounded-xl bg-white px-3 py-3 text-center ring-1 ring-slate-200"
        >
          <dt className="text-xs font-bold text-slate-500 sm:text-sm">
            {label}
          </dt>
          <dd className="mt-1 text-2xl font-black text-slate-900">{count}</dd>
        </div>
      ))}
    </dl>
  );
};
