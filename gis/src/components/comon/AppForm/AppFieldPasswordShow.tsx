import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { AppFieldPasswordProps } from "./AppFieldPassword";
import { useAppField } from "./useAppField";
import { AppFieldFrame } from "./AppFieldFrame";

export type AppFieldPasswordShowProps = AppFieldPasswordProps;

export function AppFieldPasswordShow({
  label,
  description,
  error,
  fieldClassName,
  id,
  required,
  disabled,
  className,
  ...inputProps
}: AppFieldPasswordShowProps) {
  const [showPassword, setShowPassword] = useState(false);

  const field = useAppField({
    ...inputProps,
    id,
    description,
    error,
  });

  return (
    <AppFieldFrame
      {...field}
      {...{
        label,
        description,
        error,
        fieldClassName,
        required,
        disabled,
      }}
    >
      <div className="relative">
        <Input
          {...inputProps}
          {...field}
          type={showPassword ? "text" : "password"}
          required={required}
          disabled={disabled}
          aria-required={required || inputProps["aria-required"]}
          className={cn(
            "app-text-input-default h-11 bg-white pl-3 pr-12 text-sm text-slate-700 focus-visible:ring-2 focus-visible:ring-indigo-100",
            className,
          )}
        />

        <Button
          type="button"
          variant="ghost"
          size="xs"
          disabled={disabled}
          aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
          aria-controls={field.id}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => setShowPassword((previous) => !previous)}
          className="absolute right-1 top-1/2 size-9 -translate-y-1/2 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
        >
          {showPassword ? (
            <EyeOff className="size-4" aria-hidden="true" />
          ) : (
            <Eye className="size-4" aria-hidden="true" />
          )}
        </Button>
      </div>
    </AppFieldFrame>
  );
}