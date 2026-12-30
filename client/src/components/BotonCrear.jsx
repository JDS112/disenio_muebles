/* eslint-disable react/prop-types */
import Icono from "./Icono.jsx"

function BotonCrear({children, secundario, ...props}) {
  return (
    <button className={`${secundario ? "boton-suave" : "boton-accion"} max-sm:!px-3`} {...props}>
      <Icono nombre={secundario ? "cliente" : "mas"} className="h-4 w-4"/><span className="max-sm:sr-only">{children}</span>
    </button>
  )
}

export default BotonCrear
