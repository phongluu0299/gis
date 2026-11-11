import { AppFieldText, type AppFieldTextProps } from "./AppFieldText";

export type AppFieldMonthProps = Omit<AppFieldTextProps, "type">;

export function AppFieldMonth(props: AppFieldMonthProps) {
  return <AppFieldText {...props} type="month" />;
}
