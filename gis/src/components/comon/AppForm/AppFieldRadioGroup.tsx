import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { AppFieldFrame } from "./AppFieldFrame";
import type { AppFieldOption, AppFieldProps } from "./app-field.types";
import { useAppField } from "./useAppField";

export type AppFieldRadioGroupProps = Omit<ComponentProps<"input">, "type" | "value" | "defaultValue" | "checked" | "defaultChecked"> & AppFieldProps & {
  options: readonly AppFieldOption[];
  value?: string;
  defaultValue?: string;
  direction?: "horizontal" | "vertical";
};

export function AppFieldRadioGroup({
  label, description, error, fieldClassName, id, required, disabled, className,
  options, value, defaultValue, direction = "vertical", name, ...inputProps
}: AppFieldRadioGroupProps) {
  const field = useAppField({ ...inputProps, id, description, error });
  const generatedName = useId();
  return (
    <AppFieldFrame {...field} {...{ label, description, error, fieldClassName, required, disabled }} group>
      <div className={cn("flex gap-3", direction === "vertical" ? "flex-col" : "flex-wrap")}>
        {options.map((option, index) => (
          <label key={option.value} className="app-choice-label">
            <input {...inputProps} {...field} id={`${field.id}-${index}`} type="radio"
              name={name ?? generatedName} value={option.value} required={required}
              disabled={disabled || option.disabled}
              checked={value === undefined ? undefined : value === option.value}
              defaultChecked={value === undefined && defaultValue !== undefined ? defaultValue === option.value : undefined}
              className={cn("app-choice-input rounded-full", className)} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </AppFieldFrame>
  );
}

