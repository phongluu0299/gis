import { AppFieldCombobox, type AppFieldComboboxProps } from "./AppFieldCombobox";

export type AppFieldMultiSelectProps = Omit<AppFieldComboboxProps<true>, "isMulti">;

export function AppFieldMultiSelect(props: AppFieldMultiSelectProps) {
  return <AppFieldCombobox<true> {...props} isMulti />;
}
