import type { ReactNode } from "react";
import Image from "./giga.jpg"

export function Card({ children, title }: { children: ReactNode, title: string }) {
  return <div className="card m-2" style={{ "width": "18rem" }}>
    <img className="card-img-top" src={Image} alt="Imag" />
    <div className="card-body">
      <h5 className="card-title">{title}</h5>
      <p className="card-text">{children}</p>
    </div>
  </div>
}
