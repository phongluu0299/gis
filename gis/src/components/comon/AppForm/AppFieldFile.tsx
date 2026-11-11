import { AppFieldText, type AppFieldTextProps } from "./AppFieldText";
import { cn } from "@/lib/utils";

export type AppFieldFileProps = Omit<AppFieldTextProps, "type" | "value" | "defaultValue">;

export function AppFieldFile({ className, ...props }: AppFieldFileProps) {
  return <AppFieldText {...props} type="file" className={cn("app-file-input py-2 file:mr-3 file:rounded-md file:bg-indigo-50 file:px-3 file:text-indigo-700", className)} />;
}
