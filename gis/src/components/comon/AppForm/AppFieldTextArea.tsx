import type { ComponentProps } from "react";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { AppFieldFrame } from "./AppFieldFrame";
import type { AppFieldProps } from "./app-field.types";
import { useAppField } from "./useAppField";

export type AppFieldTextAreaProps = ComponentProps<typeof Textarea> & AppFieldProps;

export function AppFieldTextArea({
  label, description, error, fieldClassName, id, required, disabled, className,
  ...inputProps
}: AppFieldTextAreaProps) {
  const field = useAppField({ ...inputProps, id, description, error });
  return (
    <AppFieldFrame {...field} {...{ label, description, error, fieldClassName, required, disabled }}>
      <Textarea
        {...inputProps}
        {...field}
        required={required}
        disabled={disabled}
        aria-required={required || inputProps["aria-required"]}
        className={cn("app-textarea-default min-h-28 resize-y bg-white px-3 py-3 text-sm text-slate-700 focus-visible:ring-2 focus-visible:ring-indigo-100", className)}
      />
    </AppFieldFrame>
  );
}
