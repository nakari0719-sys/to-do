import { todoTitleSchema } from "./todoSchema";

export const parseTodoTitle = (value: string) => {
  const result = todoTitleSchema.safeParse(value);
  if (result.success) {
    return { success: true, title: result.data } as const;
  }

  const reason =
    result.error.issues[0].code === "too_big" ? "tooLong" : "empty";
  return { success: false, reason } as const;
};
