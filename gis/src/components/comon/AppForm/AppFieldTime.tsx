import { AppFieldText, type AppFieldTextProps } from "./AppFieldText";

export type AppFieldTimeProps = Omit<AppFieldTextProps, "type">;

export function AppFieldTime(props: AppFieldTimeProps) {
  return <AppFieldText {...props} type="time" />;
}
