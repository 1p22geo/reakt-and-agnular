import type { ReactNode } from "react";

export function Main({ children }: { children: ReactNode }) {
  return <main className="d-flex p-2">
    {children}
  </main>
}
