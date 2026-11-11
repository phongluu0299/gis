import { AppFieldText, type AppFieldTextProps } from "./AppFieldText";

export type AppFieldDateProps = Omit<AppFieldTextProps, "type">;

export function AppFieldDate(props: AppFieldDateProps) {
  return <AppFieldText {...props} type="date" />;
}
