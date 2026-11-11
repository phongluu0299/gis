import type { RowData } from "@tanstack/react-table";

declare module "@tanstack/react-table" {
  interface ColumnMeta<TData extends RowData, TValue> {
    width?: string;
    format?: "number" | "percent";
    align?: "start" | "center" | "end";
    alignTd?: "start" | "center" | "end";
  }
}