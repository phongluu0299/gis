import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "@/index.css";
import AppFormExample from "./AppFormExample";

const root = document.getElementById("root");
const queryClient = new QueryClient({ defaultOptions: { queries: { retry: 1 } } });
if (root) {
  createRoot(root).render(<StrictMode><QueryClientProvider client={queryClient}><AppFormExample /></QueryClientProvider></StrictMode>);
}
