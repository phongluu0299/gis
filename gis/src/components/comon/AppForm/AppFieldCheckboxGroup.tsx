import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { AppFieldFrame } from "./AppFieldFrame";
import type { AppFieldOption, AppFieldProps } from "./app-field.types";
import { useAppField } from "./useAppField";

export type AppFieldCheckboxGroupProps = Omit<ComponentProps<"input">, "type" | "value" | "defaultValue" | "checked" | "defaultChecked" | "onChange" | "required"> & Omit<AppFieldProps, "required"> & {
  options: readonly AppFieldOption[];
  value: readonly string[];
  onValueChange: (value: string[]) => void;
  required?: boolean;
  direction?: "horizontal" | "vertical";
};

// Dùng Controller: required nghĩa là chọn ít nhất một mục; validate ở form/schema.
export function AppFieldCheckboxGroup({
  label, description, error, fieldClassName, id, required, disabled, className,
  options, value, onValueChange, direction = "vertical", ref, ...inputProps
}: AppFieldCheckboxGroupProps) {
  const field = useAppField({ ...inputProps, id, description, error });
  return (
    <AppFieldFrame {...field} {...{ label, description, error, fieldClassName, required, disabled }} group>
      <div className={cn("flex gap-3", direction === "vertical" ? "flex-col" : "flex-wrap")}>
        {options.map((option, index) => (
          <label key={option.value} className="app-choice-label">
            <input {...inputProps} {...field} ref={index === 0 ? ref : undefined}
              id={`${field.id}-${index}`} type="checkbox" value={option.value}
              checked={value.includes(option.value)} disabled={disabled || option.disabled}
              onChange={(event) => onValueChange(event.target.checked
                ? [...value, option.value]
                : value.filter((item) => item !== option.value))}
              className={cn("app-choice-input rounded", className)} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </AppFieldFrame>
  );
}

