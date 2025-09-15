import type { ReactNode } from "react";

export function Header({ children }: { children: ReactNode }) {
  return <header>
    <h1 className='text-primary'>{children}</h1>
  </header>
}
