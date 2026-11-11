import { AppFieldText, type AppFieldTextProps } from "./AppFieldText";
import { cn } from "@/lib/utils";

export type AppFieldRangeProps = Omit<AppFieldTextProps, "type">;

export function AppFieldRange({ className, ...props }: AppFieldRangeProps) {
  return <AppFieldText {...props} type="range" className={cn("app-range-input border-0 bg-transparent px-0", className)} />;
}
