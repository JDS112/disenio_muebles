/* eslint-disable react/prop-types */
import Icono from "./Icono.jsx"

function Vacio({icono, titulo, children}) {
  return (
    <div className="flex max-w-md flex-col items-start px-4 py-10 sm:px-6">
      <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-realce text-titulo"><Icono nombre={icono} className="h-8 w-8"/></span>
      <h2 className="mb-1 text-2xl font-semibold">{titulo}</h2>
      <p className="text-tenue">{children}</p>
    </div>
  )
}

export default Vacio
