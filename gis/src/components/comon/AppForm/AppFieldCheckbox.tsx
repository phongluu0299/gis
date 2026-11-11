import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { AppFieldFrame } from "./AppFieldFrame";
import type { AppFieldProps } from "./app-field.types";
import { useAppField } from "./useAppField";

export type AppFieldCheckboxProps = Omit<ComponentProps<"input">, "type"> & AppFieldProps;

export function AppFieldCheckbox({
  label, description, error, fieldClassName, id, required, disabled, className,
  ...inputProps
}: AppFieldCheckboxProps) {
  const field = useAppField({ ...inputProps, id, description, error });
  return (
    <AppFieldFrame {...field} {...{ label, description, error, fieldClassName, required, disabled }} inline>
      <input {...inputProps} {...field} type="checkbox" required={required} disabled={disabled}
        className={cn("app-choice-input rounded", className)} />
    </AppFieldFrame>
  );
}

