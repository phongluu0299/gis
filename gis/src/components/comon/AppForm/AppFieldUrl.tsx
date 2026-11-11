import { AppFieldText, type AppFieldTextProps } from "./AppFieldText";

export type AppFieldUrlProps = Omit<AppFieldTextProps, "type">;

export function AppFieldUrl(props: AppFieldUrlProps) {
  return <AppFieldText {...props} type="url" />;
}
