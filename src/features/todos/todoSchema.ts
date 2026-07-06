import { z } from "zod";

export const MAX_TODO_TITLE_LENGTH = 100;

export const todoTitleSchema = z
  .string()
  .trim()
  .min(1)
  .max(MAX_TODO_TITLE_LENGTH);

export const todoSchema = z.object({
  id: z.string().min(1),
  title: todoTitleSchema,
  completed: z.boolean(),
});

export const todosSchema = z.array(todoSchema);

export type Todo = z.infer<typeof todoSchema>;
