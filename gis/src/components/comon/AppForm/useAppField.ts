import { useId, type AriaAttributes } from "react";
import type { AppFieldProps } from "./app-field.types";

// Giữ liên kết giữa control, label, mô tả, lỗi và aria-describedby từ nơi gọi.
export function useAppField({
  id, description, error,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
}: Pick<AppFieldProps, "id" | "description" | "error"> & AriaAttributes) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return {
    id: inputId,
    "aria-invalid": error ? true : invalid,
    "aria-describedby": [
      describedBy,
      description ? `${inputId}-description` : undefined,
      error?.message ? `${inputId}-error` : undefined,
    ].filter(Boolean).join(" ") || undefined,
  };
}

