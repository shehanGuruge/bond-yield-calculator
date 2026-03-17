

import { ZodError } from "zod";

export const mapZodErrors = <T extends Record<string, any>>(
  error: ZodError<T>
): Partial<Record<keyof T, string>> => {
  const errors: Record<string, string> = {};

  error.issues.forEach((issue) => {
    const field = issue.path[0];
    if (typeof field === "string" && !errors[field]) {
      errors[field] = issue.message;
    }
  });

  return errors as Partial<Record<keyof T, string>>;
};