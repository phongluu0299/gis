import type { ReactNode } from "react";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import type { AppFieldProps } from "./app-field.types";

type AppFieldFrameProps = AppFieldProps & {
  id: string;
  children: ReactNode;
  inline?: boolean;
  group?: boolean;
};

export function AppFieldFrame({
  id, label, description, error, required, disabled, fieldClassName,
  children, inline = false, group = false,
}: AppFieldFrameProps) {
  const labelContent = <>{label}{required && <span aria-hidden="true" className="ml-1 text-red-600">*</span>}</>;
  const feedback = <>
    {description && <FieldDescription id={`${id}-description`}>{description}</FieldDescription>}
    <FieldError id={`${id}-error`} errors={[error]} />
  </>;

  if (group) {
    return (
      <fieldset disabled={disabled} className={cn("min-w-0 space-y-2", fieldClassName)}>
        <legend className="mb-2 text-sm font-medium text-slate-700">{labelContent}</legend>
        {children}
        {feedback}
      </fieldset>
    );
  }

  return (
    <Field className={fieldClassName} data-invalid={!!error} data-disabled={disabled || undefined}>
      {inline ? (
        <div className="flex min-h-11 items-center gap-3">
          {children}
          <FieldLabel htmlFor={id}>{labelContent}</FieldLabel>
        </div>
      ) : <><FieldLabel htmlFor={id}>{labelContent}</FieldLabel>{children}</>}
      {feedback}
    </Field>
  );
}

