import type { AriaAttributes, Ref } from "react";
import Select, { type GroupBase, type Props, type SelectInstance } from "react-select";
import { cn } from "@/lib/utils";
import { AppFieldFrame } from "./AppFieldFrame";
import type { AppFieldOption, AppFieldProps } from "./app-field.types";
import { useAppField } from "./useAppField";

export type AppFieldComboboxProps<IsMulti extends boolean = false> =
  Omit<Props<AppFieldOption, IsMulti, GroupBase<AppFieldOption>>, "inputId" | "isDisabled" | "options"> &
  AppFieldProps & AriaAttributes & {
    options: readonly AppFieldOption[];
    ref?: Ref<SelectInstance<AppFieldOption, IsMulti>>;
  };

// Giá trị của react-select là option (hoặc mảng option); nối với form qua Controller.
export function AppFieldCombobox<IsMulti extends boolean = false>({
  label, description, error, fieldClassName, id, required, disabled, className,
  options, classNames, styles, placeholder = "Chọn...", ref, ...selectProps
}: AppFieldComboboxProps<IsMulti>) {
  const field = useAppField({ ...selectProps, id, description, error });
  return (
    <AppFieldFrame {...field} {...{ label, description, error, fieldClassName, required, disabled }}>
      <Select<AppFieldOption, IsMulti>
        {...selectProps}
        ref={ref}
        inputId={field.id}
        aria-invalid={field["aria-invalid"]}
        aria-describedby={field["aria-describedby"]}
        aria-required={required || selectProps["aria-required"]}
        required={required}
        isDisabled={disabled}
        options={options}
        placeholder={placeholder}
        isOptionDisabled={selectProps.isOptionDisabled ?? ((option) => !!option.disabled)}
        noOptionsMessage={selectProps.noOptionsMessage ?? (() => "Không tìm thấy kết quả.")}
        unstyled
        className={cn("w-full text-sm text-slate-700", className)}
        classNames={{
          control: ({ isFocused, isDisabled }) => cn(
            "app-form-control h-auto min-h-11 flex-wrap py-1",
            isFocused && "border-ring ring-2 ring-indigo-100",
            isDisabled && "cursor-not-allowed bg-slate-100 opacity-50",
            error && "border-destructive ring-2 ring-red-100",
          ),
          valueContainer: () => "gap-1",
          placeholder: () => "text-slate-400",
          input: () => "text-slate-700",
          indicatorsContainer: () => "gap-1 text-slate-400",
          dropdownIndicator: () => "p-1",
          clearIndicator: () => "p-1 hover:text-slate-700",
          menu: () => "z-50 mt-1 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-lg",
          menuList: () => "max-h-60",
          option: ({ isFocused, isSelected, isDisabled }) => cn(
            "my-0.5 cursor-pointer rounded-lg px-3 py-2 text-sm",
            isFocused && "bg-indigo-50 text-indigo-700",
            isSelected && "bg-indigo-100 text-indigo-800",
            isDisabled && "cursor-not-allowed opacity-40",
          ),
          multiValue: () => "gap-1 rounded-md bg-indigo-50 px-2 py-1 text-indigo-700",
          multiValueRemove: () => "rounded hover:bg-indigo-100",
          noOptionsMessage: () => "p-3 text-slate-500",
          ...classNames,
        }}
        styles={{
          control: (base) => ({ ...base, minHeight: 44 }),
          menuList: (base) => ({ ...base, maxHeight: 240 }),
          menuPortal: (base) => ({ ...base, zIndex: 1000 }),
          ...styles,
        }}
      />
    </AppFieldFrame>
  );
}
