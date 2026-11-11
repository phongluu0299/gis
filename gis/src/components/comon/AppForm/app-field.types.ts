import type { ReactNode } from "react";

export type AppFieldProps = {
  id?: string;
  label: ReactNode;
  description?: ReactNode;
  error?: { message?: string };
  fieldClassName?: string;
  required?: boolean;
  disabled?: boolean;
};

export type AppFieldOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

