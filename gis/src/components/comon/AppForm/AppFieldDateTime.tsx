import { AppFieldText, type AppFieldTextProps } from "./AppFieldText";

export type AppFieldDateTimeProps = Omit<AppFieldTextProps, "type">;

export function AppFieldDateTime(props: AppFieldDateTimeProps) {
  return <AppFieldText {...props} type="datetime-local" />;
}
