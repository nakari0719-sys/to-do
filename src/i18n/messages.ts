export type Language = "ja" | "en";

export type Messages = {
  title: string;
  subtitle: string;
  inputLabel: string;
  inputPlaceholder: string;
  add: string;
  emptyError: string;
  tooLongError: string;
  emptyTitle: string;
  emptyDescription: string;
  total: string;
  completed: string;
  active: string;
  toggleTask: (title: string) => string;
  deleteTask: (title: string) => string;
};

export const messages: Record<Language, Messages> = {
  ja: {
    title: "今日のTODO",
    subtitle: "やることを整理して、ひとつずつ完了しましょう。",
    inputLabel: "新しいタスク",
    inputPlaceholder: "例：Reactの配列操作を復習する",
    add: "追加",
    emptyError: "タスクを入力してください。",
    tooLongError: "タスクは100文字以内で入力してください。",
    emptyTitle: "タスクはまだありません",
    emptyDescription: "上のフォームから最初のタスクを追加しましょう。",
    total: "すべて",
    completed: "完了",
    active: "未完了",
    toggleTask: (title) => `${title}の完了状態を切り替える`,
    deleteTask: (title) => `${title}を削除`,
  },
  en: {
    title: "Today's TODOs",
    subtitle: "Organize your tasks and complete them one by one.",
    inputLabel: "New task",
    inputPlaceholder: "e.g. Review React array operations",
    add: "Add",
    emptyError: "Enter a task.",
    tooLongError: "Keep the task within 100 characters.",
    emptyTitle: "No tasks yet",
    emptyDescription: "Add your first task using the form above.",
    total: "Total",
    completed: "Completed",
    active: "Active",
    toggleTask: (title) => `Toggle completion for ${title}`,
    deleteTask: (title) => `Delete ${title}`,
  },
};
