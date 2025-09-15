import { useState, type ReactNode } from "react";
import Image from "./giga.jpg"

export function Card({ children, title }: { children: ReactNode, title: string }) {
  const [visible, setVisible] = useState(true)

  return visible ? <div className="card m-2 w-25">
    <img className="card-img-top" src={Image} alt="Imag" />
    <div className="card-body">
      <h5 className="card-title">{title}</h5>
      <p className="card-text">{children}</p>
      <a href="#" className="btn btn-outline-danger" onClick={e => setVisible(false)}>Close</a>
    </div>
  </div> : <></>
}
