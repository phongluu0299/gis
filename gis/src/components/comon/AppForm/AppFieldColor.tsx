import { AppFieldText, type AppFieldTextProps } from "./AppFieldText";
import { cn } from "@/lib/utils";

export type AppFieldColorProps = Omit<AppFieldTextProps, "type">;

export function AppFieldColor({ className, ...props }: AppFieldColorProps) {
  return <AppFieldText {...props} type="color" className={cn("app-color-input p-1", className)} />;
}
