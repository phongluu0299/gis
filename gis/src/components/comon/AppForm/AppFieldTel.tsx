import { AppFieldText, type AppFieldTextProps } from "./AppFieldText";

export type AppFieldTelProps = Omit<AppFieldTextProps, "type">;

export function AppFieldTel(props: AppFieldTelProps) {
  return <AppFieldText {...props} type="tel" />;
}
