"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { useState, type ReactNode } from "react";
import { Toaster } from "sonner";

// next-themes renders an inline <script> that applies the theme before first paint. React 19
// warns when it renders a <script> on the client (it never executes there). The server-rendered
// copy is what actually runs, so on the client mark it as non-JS data to silence the warning;
// next-themes sets suppressHydrationWarning on it, so the differing `type` doesn't mismatch.
const themeScriptProps =
  typeof window === "undefined" ? undefined : ({ type: "application/json" } as const);

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            retry: 2,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem
        disableTransitionOnChange
        scriptProps={themeScriptProps}
      >
        {children}
        <Toaster
          position="top-right"
          closeButton
          toastOptions={{
            classNames: {
              toast: "border border-border bg-card text-card-foreground",
            },
          }}
        />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
