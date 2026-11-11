import { AppFieldCheckbox, type AppFieldCheckboxProps } from "./AppFieldCheckbox";
import { cn } from "@/lib/utils";

export function AppFieldSwitch({ className, ...props }: AppFieldCheckboxProps) {
  return <AppFieldCheckbox {...props} role="switch" className={cn("app-switch-input rounded-full", className)} />;
}

