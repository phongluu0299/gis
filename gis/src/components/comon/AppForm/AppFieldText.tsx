import type { ComponentProps } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { AppFieldFrame } from "./AppFieldFrame";
import type { AppFieldProps } from "./app-field.types";
import { useAppField } from "./useAppField";

export type AppFieldTextProps = ComponentProps<typeof Input> & AppFieldProps;

export function AppFieldText({
  label, description, error, fieldClassName, id, required, disabled, className,
  ...inputProps
}: AppFieldTextProps) {
  const field = useAppField({ ...inputProps, id, description, error });
  return (
    <AppFieldFrame {...field} {...{ label, description, error, fieldClassName, required, disabled }}>
      <Input
        type="text"
        {...inputProps}
        {...field}
        required={required}
        disabled={disabled}
        aria-required={required || inputProps["aria-required"]}
        className={cn("app-text-input-default h-11 bg-white px-3 text-sm text-slate-700 focus-visible:ring-2 focus-visible:ring-indigo-100", className)}
      />
    </AppFieldFrame>
  );
}
