/* eslint-disable react/prop-types */
import Icono from "./Icono.jsx"

function AccionesFila({nombre, alEditar, alEliminar}) {
  return (
    <>
      <button className="boton-icono" aria-label={`Editar ${nombre}`} title="Editar" onClick={alEditar}><Icono nombre="editar"/></button>
      {alEliminar && <button className="boton-icono hover:!text-peligro-claro" aria-label={`Eliminar ${nombre}`} title="Eliminar" onClick={alEliminar}><Icono nombre="borrar"/></button>}
    </>
  )
}

export default AccionesFila
