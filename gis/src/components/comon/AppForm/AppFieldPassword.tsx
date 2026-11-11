import { AppFieldText, type AppFieldTextProps } from "./AppFieldText";

export type AppFieldPasswordProps = Omit<AppFieldTextProps, "type">;

export function AppFieldPassword(props: AppFieldPasswordProps) {
  return <AppFieldText {...props} type="password" />;
}
