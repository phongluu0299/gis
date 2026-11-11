import { AppFieldText, type AppFieldTextProps } from "./AppFieldText";

export type AppFieldWeekProps = Omit<AppFieldTextProps, "type">;

export function AppFieldWeek(props: AppFieldWeekProps) {
  return <AppFieldText {...props} type="week" />;
}
