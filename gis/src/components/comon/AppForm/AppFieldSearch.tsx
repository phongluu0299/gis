import { AppFieldText, type AppFieldTextProps } from "./AppFieldText";

export type AppFieldSearchProps = Omit<AppFieldTextProps, "type">;

export function AppFieldSearch(props: AppFieldSearchProps) {
  return <AppFieldText {...props} type="search" />;
}
