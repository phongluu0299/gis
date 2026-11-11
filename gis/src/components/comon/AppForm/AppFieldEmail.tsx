import { AppFieldText, type AppFieldTextProps } from "./AppFieldText";

export type AppFieldEmailProps = Omit<AppFieldTextProps, "type">;

export function AppFieldEmail(props: AppFieldEmailProps) {
  return <AppFieldText {...props} type="email" />;
}
