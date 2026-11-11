import { AppFieldText, type AppFieldTextProps } from "./AppFieldText";

export type AppFieldNumberProps = Omit<AppFieldTextProps, "type">;

export function AppFieldNumber(props: AppFieldNumberProps) {
  return <AppFieldText {...props} type="number" />;
}
