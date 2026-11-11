import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { AppFieldFrame } from "./AppFieldFrame";
import type { AppFieldOption, AppFieldProps } from "./app-field.types";
import { useAppField } from "./useAppField";

export type AppFieldSelectProps = ComponentProps<"select"> & AppFieldProps & {
  options: readonly AppFieldOption[];
  placeholder?: string;
};

export function AppFieldSelect({
  label, description, error, fieldClassName, id, required, disabled, className,
  options, placeholder = "Chọn...", multiple, ...selectProps
}: AppFieldSelectProps) {
  const field = useAppField({ ...selectProps, id, description, error });
  return (
    <AppFieldFrame {...field} {...{ label, description, error, fieldClassName, required, disabled }}>
      <select {...selectProps} {...field} multiple={multiple} required={required} disabled={disabled}
        className={cn("app-form-control pr-8", multiple && "h-auto min-h-28 py-2", className)}>
        {!multiple && <option value="" disabled={required}>{placeholder}</option>}
        {options.map((option) => <option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>)}
      </select>
    </AppFieldFrame>
  );
}

